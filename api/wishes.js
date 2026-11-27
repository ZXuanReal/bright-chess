/* ==========================================================================
   VERCEL SERVERLESS FUNCTION: GET & POST /api/wishes
   Proxy an toàn phía server đồng bộ Cây thông lời chúc với Google Apps Script
   ========================================================================== */

const DEFAULT_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwobo00NYFFBZjLdYs5DNioQnB1mlN5Ya9yaT04zZAfXu5KETzCYSe7A_FYxI8FQkuaIA/exec";

const BLOCKED_PATTERNS = [
  /<\s*script/i,
  /javascript:/i,
  /on\w+\s*=/i,
  /<\s*iframe/i,
  /(http|https):\/\/\S+/i,
  /\b(dm|vcl|vl|cc|clgt|địt|đm|lồn|cặc|ngu\s*như)\b/i
];

const rateLimitMap = new Map();
const COOLDOWN_MS = 15 * 1000;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 8;

function getScriptUrl() {
  return (process.env.GOOGLE_SCRIPT_URL || DEFAULT_SCRIPT_URL).trim();
}

function sanitizePlainText(input) {
  if (typeof input !== "string") return "";
  return input
    .replace(/<[^>]*>/g, "")
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function containsUnsafeOrBlocked(text) {
  return typeof text === "string" && BLOCKED_PATTERNS.some((p) => p.test(text));
}

function checkRateLimit(ip) {
  const now = Date.now();
  const entry = rateLimitMap.get(ip) || { lastSubmit: 0, timestamps: [] };
  entry.timestamps = entry.timestamps.filter((ts) => now - ts < WINDOW_MS);

  if (now - entry.lastSubmit < COOLDOWN_MS) {
    const waitSec = Math.ceil((COOLDOWN_MS - (now - entry.lastSubmit)) / 1000);
    return { allowed: false, reason: `Vui lòng đợi ${waitSec} giây trước khi gửi thêm lời chúc.` };
  }
  if (entry.timestamps.length >= MAX_PER_WINDOW) {
    return { allowed: false, reason: "Bạn đã gửi quá nhiều lời chúc trong thời gian ngắn. Vui lòng thử lại sau." };
  }

  entry.lastSubmit = now;
  entry.timestamps.push(now);
  rateLimitMap.set(ip, entry);
  return { allowed: true };
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const scriptUrl = getScriptUrl();

  if (req.method === "GET") {
    try {
      const sep = scriptUrl.includes("?") ? "&" : "?";
      const response = await fetch(`${scriptUrl}${sep}action=wishes`, {
        method: "GET",
        redirect: "follow"
      });
      const rawText = await response.text();
      let parsed = null;
      try {
        parsed = JSON.parse(rawText);
      } catch (_) {
        parsed = null;
      }

      if (!response.ok || !parsed || !Array.isArray(parsed.wishes)) {
        return res.status(502).json({
          result: "error",
          code: "APPS_SCRIPT_OUTDATED",
          error:
            "Google Apps Script chưa được cập nhật hàm doGet(?action=wishes). Hãy dán Code.gs mới nhất và chọn New version -> Deploy.",
          wishes: [],
          totalCount: 0
        });
      }

      return res.status(200).json({
        result: "success",
        wishes: parsed.wishes,
        totalCount: parsed.wishes.length
      });
    } catch (err) {
      return res.status(502).json({
        result: "error",
        error: "Không thể tải lời chúc từ Google Sheet.",
        wishes: [],
        totalCount: 0
      });
    }
  }

  if (req.method === "POST") {
    const forwarded = req.headers["x-forwarded-for"];
    const clientIp =
      (typeof forwarded === "string" ? forwarded.split(",")[0].trim() : "") ||
      req.socket?.remoteAddress ||
      "unknown";

    const rateCheck = checkRateLimit(clientIp);
    if (!rateCheck.allowed) {
      return res.status(429).json({ result: "error", error: rateCheck.reason });
    }

    let body = req.body;
    if (typeof body === "string") {
      try {
        body = JSON.parse(body);
      } catch (_) {
        return res.status(400).json({ result: "error", error: "Định dạng dữ liệu không hợp lệ." });
      }
    }
    body = body || {};

    const rawMessage = typeof body.message === "string" ? body.message : "";
    const rawSender = typeof body.senderName === "string" ? body.senderName : "";

    if (containsUnsafeOrBlocked(rawMessage) || containsUnsafeOrBlocked(rawSender)) {
      return res.status(400).json({
        result: "error",
        error: "Nội dung chứa ký tự không hợp lệ hoặc từ ngữ chưa phù hợp. Vui lòng kiểm tra lại."
      });
    }

    const cleanMessage = sanitizePlainText(rawMessage);
    const cleanSender = sanitizePlainText(rawSender).slice(0, 40);

    if (cleanMessage.length < 3 || cleanMessage.length > 150) {
      return res.status(400).json({
        result: "error",
        error: "Lời chúc cần có độ dài từ 3 đến 150 ký tự."
      });
    }

    try {
      const response = await fetch(scriptUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          action: "add_wish",
          senderName: cleanSender,
          message: cleanMessage
        }),
        redirect: "follow"
      });

      const rawText = await response.text();
      let parsed = null;
      try {
        parsed = JSON.parse(rawText);
      } catch (_) {
        parsed = null;
      }

      if (!response.ok || !parsed || parsed.result !== "success" || !parsed.wish) {
        return res.status(502).json({
          result: "error",
          error:
            (parsed && (parsed.error || parsed.message)) ||
            "Google Apps Script chưa được cập nhật bản hỗ trợ lời chúc. Hãy dán Code.gs mới và Deploy New version."
        });
      }

      return res.status(201).json({
        result: "success",
        wish: parsed.wish,
        totalCount: parsed.totalCount
      });
    } catch (err) {
      return res.status(502).json({
        result: "error",
        error: "Không thể kết nối đến Google Sheet để lưu lời chúc."
      });
    }
  }

  return res.status(405).json({ result: "error", error: "Method Not Allowed" });
};
