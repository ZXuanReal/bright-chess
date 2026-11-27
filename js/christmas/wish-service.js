/* ==========================================================================
   MODULE: WishService
   Giao tiếp qua API cùng domain (/api/wishes -> Vercel Serverless -> Google Sheets),
   tránh hoàn toàn lỗi CORS trình duyệt, kiểm tra hợp lệ & chống XSS
   ========================================================================== */

(function () {
  const BLOCKED_INPUT_REGEX = /(<\s*script|javascript:|on\w+\s*=|<\s*iframe|(http|https):\/\/\S+)/i;
  let lastSubmitAt = 0;
  const CLIENT_COOLDOWN_MS = 15000;

  function escapeHtml(str) {
    if (typeof str !== "string") return "";
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function validateInput(senderName, message) {
    const cleanMsg = (message || "").replace(/<[^>]*>/g, "").trim();
    const cleanSender = (senderName || "").replace(/<[^>]*>/g, "").trim();

    if (BLOCKED_INPUT_REGEX.test(message || "") || BLOCKED_INPUT_REGEX.test(senderName || "")) {
      return { valid: false, error: "Nội dung không được chứa đường dẫn, mã HTML hoặc JavaScript." };
    }
    if (cleanMsg.length < 3) {
      return { valid: false, error: "Vui lòng nhập lời chúc có ít nhất 3 ký tự." };
    }
    if (cleanMsg.length > 150) {
      return { valid: false, error: "Lời chúc tối đa 150 ký tự để hiển thị đẹp trên quả châu." };
    }
    if (cleanSender.length > 40) {
      return { valid: false, error: "Tên người gửi tối đa 40 ký tự." };
    }

    return {
      valid: true,
      senderName: cleanSender,
      message: cleanMsg
    };
  }

  async function fetchWishes() {
    const res = await fetch("/api/wishes", {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store"
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || "Không thể tải danh sách lời chúc.");
    }
    return Array.isArray(data.wishes) ? data.wishes : [];
  }

  async function submitWish(senderName, message) {
    const now = Date.now();
    if (now - lastSubmitAt < CLIENT_COOLDOWN_MS) {
      const waitSec = Math.ceil((CLIENT_COOLDOWN_MS - (now - lastSubmitAt)) / 1000);
      throw new Error(`Vui lòng đợi ${waitSec} giây trước khi gửi thêm lời chúc.`);
    }

    const check = validateInput(senderName, message);
    if (!check.valid) {
      throw new Error(check.error);
    }

    const res = await fetch("/api/wishes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        senderName: check.senderName,
        message: check.message
      })
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.wish) {
      throw new Error(data.error || data.message || "Không thể gửi lời chúc. Vui lòng thử lại.");
    }

    lastSubmitAt = Date.now();
    return data;
  }

  window.BrightChessWishService = {
    escapeHtml,
    validateInput,
    fetchWishes,
    submitWish
  };
})();
