/* ==========================================================================
   MODULE: WishService
   Quản lý giao tiếp lưu trữ lời chúc Giáng Sinh (Google Apps Script / Local API),
   kiểm tra hợp lệ, chống XSS và đồng bộ tự động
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

  function getGoogleScriptUrl() {
    const url = window.BRIGHT_CHESS_DATA?.googleSheetConfig?.scriptUrl;
    if (
      typeof url === "string" &&
      url.startsWith("https://script.google.com/") &&
      !url.includes("YOUR_GOOGLE_APPS_SCRIPT")
    ) {
      return url.trim();
    }
    return "";
  }

  function isLocalhost() {
    const h = window.location.hostname;
    return h === "localhost" || h === "127.0.0.1" || h.startsWith("192.168.") || h.startsWith("10.");
  }

  async function fetchWishesFromLocalApi() {
    const res = await fetch("/api/wishes", {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store"
    });
    if (!res.ok) {
      throw new Error("Không thể tải danh sách lời chúc.");
    }
    const data = await res.json();
    return Array.isArray(data.wishes) ? data.wishes : [];
  }

  async function fetchWishes() {
    const scriptUrl = getGoogleScriptUrl();
    if (scriptUrl) {
      try {
        const sep = scriptUrl.includes("?") ? "&" : "?";
        const res = await fetch(`${scriptUrl}${sep}action=wishes`, {
          method: "GET",
          redirect: "follow"
        });
        if (res.ok) {
          const data = await res.json().catch(() => ({}));
          if (Array.isArray(data.wishes)) {
            return data.wishes;
          }
        }
      } catch (err) {
        // Fallback nếu chưa deploy bản Code.gs mới
      }
      if (isLocalhost()) {
        return fetchWishesFromLocalApi().catch(() => []);
      }
      return [];
    }

    return fetchWishesFromLocalApi();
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

    const scriptUrl = getGoogleScriptUrl();
    if (scriptUrl) {
      const res = await fetch(scriptUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          action: "add_wish",
          senderName: check.senderName,
          message: check.message
        }),
        redirect: "follow"
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok && data.result === "success" && data.wish) {
        lastSubmitAt = Date.now();
        return data;
      }

      if (data.result === "error") {
        throw new Error(data.error || data.message || "Không thể gửi lời chúc.");
      }

      // Nếu người dùng chưa re-deploy bản Code.gs mới trên Apps Script thì fallback về local API khi test trên máy
      if (isLocalhost()) {
        return submitWishToLocalApi(check.senderName, check.message);
      }
      throw new Error("Google Apps Script chưa được cập nhật phiên bản hỗ trợ lời chúc.");
    }

    return submitWishToLocalApi(check.senderName, check.message);
  }

  async function submitWishToLocalApi(senderName, message) {
    const res = await fetch("/api/wishes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ senderName, message })
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || "Không thể gửi lời chúc. Vui lòng thử lại.");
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
