/* ==========================================================================
   VERCEL SERVERLESS FUNCTION: POST /api/register
   Proxy an toàn phía server gửi Phiếu Đăng Ký Học Thử sang Google Apps Script
   (Tránh hoàn toàn lỗi CORS trình duyệt và xác nhận phản hồi thực từ Google Sheet)
   ========================================================================== */

const DEFAULT_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwobo00NYFFBZjLdYs5DNioQnB1mlN5Ya9yaT04zZAfXu5KETzCYSe7A_FYxI8FQkuaIA/exec";

function getScriptUrl() {
  return (process.env.GOOGLE_SCRIPT_URL || DEFAULT_SCRIPT_URL).trim();
}

function cleanText(val, maxLen) {
  if (val === undefined || val === null) return "";
  const str = String(val).replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
  return maxLen ? str.slice(0, maxLen) : str;
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    return res.status(405).json({ result: "error", error: "Method Not Allowed" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch (_) {
      return res.status(400).json({ result: "error", error: "Dữ liệu gửi lên không hợp lệ." });
    }
  }
  body = body || {};

  const childName = cleanText(body.childName, 80).toUpperCase();
  const birthYear = cleanText(body.birthYear, 10);
  const chessLevel = cleanText(body.chessLevel, 120);
  const parentPhone = cleanText(body.parentPhone, 25);
  const parentNotes = cleanText(body.parentNotes, 500);
  const childStatus = cleanText(body.childStatus, 300);
  const parentQuestions = cleanText(body.parentQuestions, 500);
  const confirmed = cleanText(body.confirmed, 60);
  const learningGoal = cleanText(body.learningGoal, 200);

  if (!childName || !birthYear || !chessLevel || !parentPhone) {
    return res.status(400).json({
      result: "error",
      error: "Vui lòng điền đầy đủ Họ tên bé, Năm sinh, Mức độ cờ vua và Số điện thoại."
    });
  }

  const cleanPhone = parentPhone.replace(/\s+/g, "");
  if (!/^(0|\+84)[0-9]{8,10}$/.test(cleanPhone)) {
    return res.status(400).json({
      result: "error",
      error: "Số điện thoại chưa đúng định dạng (VD: 0912345678)."
    });
  }

  if (!confirmed) {
    return res.status(400).json({
      result: "error",
      error: "Vui lòng tick xác nhận đã kiểm tra thông tin trước khi gửi."
    });
  }

  const payload = {
    childName,
    birthYear,
    chessLevel,
    parentPhone,
    parentNotes,
    childStatus,
    parentQuestions,
    confirmed,
    learningGoal
  };

  try {
    const response = await fetch(getScriptUrl(), {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      redirect: "follow"
    });

    const rawText = await response.text();
    let parsed = null;
    try {
      parsed = JSON.parse(rawText);
    } catch (_) {
      parsed = null;
    }

    if (!response.ok || !parsed || parsed.result !== "success") {
      return res.status(502).json({
        result: "error",
        error:
          (parsed && (parsed.error || parsed.message)) ||
          "Google Sheet chưa phản hồi hợp lệ. Vui lòng kiểm tra cấu hình triển khai Google Apps Script (Anyone)."
      });
    }

    return res.status(200).json({
      result: "success",
      row: parsed.row || null,
      timestamp: parsed.timestamp || new Date().toISOString()
    });
  } catch (err) {
    return res.status(502).json({
      result: "error",
      error: "Không thể kết nối đến hệ thống Google Sheet. Vui lòng thử lại sau."
    });
  }
};
