const http = require("http");
const fs = require("fs");
const path = require("path");
const os = require("os");

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, "data");
const WISHES_FILE = path.join(DATA_DIR, "wishes.json");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".mp3": "audio/mpeg",
  ".ogg": "audio/ogg",
  ".wav": "audio/wav",
  ".m4a": "audio/mp4"
};

// Bảo đảm thư mục & tệp dữ liệu lời chúc tồn tại
function ensureWishesStore() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(WISHES_FILE)) {
    fs.writeFileSync(WISHES_FILE, JSON.stringify({ wishes: [] }, null, 2), "utf8");
  }
}

function readWishes() {
  ensureWishesStore();
  try {
    const raw = fs.readFileSync(WISHES_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed.wishes) ? parsed.wishes : [];
  } catch (err) {
    return [];
  }
}

function writeWishes(wishes) {
  ensureWishesStore();
  const tempFile = `${WISHES_FILE}.tmp`;
  fs.writeFileSync(tempFile, JSON.stringify({ wishes }, null, 2), "utf8");
  fs.renameSync(tempFile, WISHES_FILE);
}

// Bộ lọc kiểm duyệt & chống XSS / HTML / Script Injection
const BLOCKED_PATTERNS = [
  /<\s*script/i,
  /javascript:/i,
  /on\w+\s*=/i,
  /<\s*iframe/i,
  /(http|https):\/\/\S+/i,
  /\b(dm|vcl|vl|cc|clgt|địt|đm|lồn|cặc|ngu\s*như)\b/i
];

function sanitizePlainText(input) {
  if (typeof input !== "string") return "";
  return input
    .replace(/<[^>]*>/g, "") // Loại bỏ mọi thẻ HTML
    .replace(/[\u0000-\u001F\u007F]/g, " ") // Loại bỏ ký tự điều khiển
    .replace(/\s+/g, " ")
    .trim();
}

function containsUnsafeOrBlockedContent(text) {
  return BLOCKED_PATTERNS.some((pattern) => pattern.test(text));
}

// Giới hạn tần suất gửi theo IP (Chống spam)
const rateLimitMap = new Map();
const COOLDOWN_MS = 15 * 1000;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 8;

function checkRateLimit(ip) {
  const now = Date.now();
  const entry = rateLimitMap.get(ip) || { lastSubmit: 0, timestamps: [] };
  entry.timestamps = entry.timestamps.filter((ts) => now - ts < WINDOW_MS);

  if (now - entry.lastSubmit < COOLDOWN_MS) {
    const waitSec = Math.ceil((COOLDOWN_MS - (now - entry.lastSubmit)) / 1000);
    return { allowed: false, reason: `Vui lòng đợi ${waitSec} giây trước khi gửi thêm lời chúc.` };
  }
  if (entry.timestamps.length >= MAX_PER_WINDOW) {
    return { allowed: false, reason: "Bạn đã gửi quá nhiều lời chúc trong thời gian ngắn. Vui lòng thử lại sau ít phút." };
  }

  entry.lastSubmit = now;
  entry.timestamps.push(now);
  rateLimitMap.set(ip, entry);
  return { allowed: true };
}

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  res.end(JSON.stringify(payload));
}

const ORNAMENT_COLORS = ["red", "gold", "green", "white"];

function handleApiWishes(req, res) {
  if (req.method === "GET") {
    const allWishes = readWishes();
    const visibleWishes = allWishes.filter((w) => w.approved !== false);
    return sendJson(res, 200, {
      wishes: visibleWishes,
      totalCount: visibleWishes.length
    });
  }

  if (req.method === "POST") {
    const clientIp = req.socket.remoteAddress || "unknown";
    const rateCheck = checkRateLimit(clientIp);
    if (!rateCheck.allowed) {
      return sendJson(res, 429, { error: rateCheck.reason });
    }

    let body = "";
    let tooLarge = false;
    req.on("data", (chunk) => {
      body += chunk.toString("utf8");
      if (body.length > 4096) {
        tooLarge = true;
        req.destroy();
      }
    });

    req.on("end", () => {
      if (tooLarge) {
        return sendJson(res, 413, { error: "Dữ liệu gửi lên vượt quá giới hạn cho phép." });
      }

      let parsed;
      try {
        parsed = JSON.parse(body || "{}");
      } catch (e) {
        return sendJson(res, 400, { error: "Định dạng dữ liệu không hợp lệ." });
      }

      const rawMessage = typeof parsed.message === "string" ? parsed.message : "";
      const rawSender = typeof parsed.senderName === "string" ? parsed.senderName : "";

      if (containsUnsafeOrBlockedContent(rawMessage) || containsUnsafeOrBlockedContent(rawSender)) {
        return sendJson(res, 400, {
          error: "Nội dung chứa ký tự không hợp lệ hoặc từ ngữ chưa phù hợp. Vui lòng kiểm tra lại."
        });
      }

      const cleanMessage = sanitizePlainText(rawMessage);
      const cleanSender = sanitizePlainText(rawSender).slice(0, 40);

      if (cleanMessage.length < 3 || cleanMessage.length > 150) {
        return sendJson(res, 400, {
          error: "Lời chúc cần có độ dài từ 3 đến 150 ký tự."
        });
      }

      const wishes = readWishes();
      const color = ORNAMENT_COLORS.includes(parsed.color)
        ? parsed.color
        : ORNAMENT_COLORS[Math.floor(Math.random() * ORNAMENT_COLORS.length)];

      const newWish = {
        id: `wish_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        senderName: cleanSender,
        message: cleanMessage,
        color,
        approved: true,
        createdAt: new Date().toISOString()
      };

      wishes.push(newWish);
      writeWishes(wishes);

      const visibleWishes = wishes.filter((w) => w.approved !== false);
      return sendJson(res, 201, {
        wish: newWish,
        totalCount: visibleWishes.length
      });
    });
    return;
  }

  return sendJson(res, 405, { error: "Method Not Allowed" });
}

const registerHandler = require("./api/register");

function runVercelHandler(handler, req, res) {
  let rawBody = "";
  req.on("data", (chunk) => {
    rawBody += chunk.toString("utf8");
  });
  req.on("end", () => {
    req.body = rawBody;
    let statusCode = 200;
    const adaptedRes = {
      setHeader: (k, v) => res.setHeader(k, v),
      status: (code) => {
        statusCode = code;
        return adaptedRes;
      },
      json: (payload) => sendJson(res, statusCode, payload)
    };
    Promise.resolve(handler(req, adaptedRes)).catch((err) => {
      sendJson(res, 500, { result: "error", error: err.message || "Internal Server Error" });
    });
  });
}

ensureWishesStore();

const server = http.createServer((req, res) => {
  const safePath = decodeURIComponent(req.url.split("?")[0]);

  if (safePath === "/api/register") {
    return runVercelHandler(registerHandler, req, res);
  }

  if (safePath === "/api/wishes") {
    return handleApiWishes(req, res);
  }

  const relativePath = safePath === "/" ? "/index.html" : safePath;
  const filePath = path.join(ROOT, relativePath);

  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("404 Not Found");
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
      "Cache-Control": "no-cache"
    });
    res.end(content);
  });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Local (May tinh): http://localhost:${PORT}`);
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name]) {
      if (net.family === "IPv4" && !net.internal) {
        console.log(`LAN (Dien thoai cung Wi-Fi): http://${net.address}:${PORT}`);
      }
    }
  }
});
