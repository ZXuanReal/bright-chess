/* ==========================================================================
   MODULE: WishModal
   Popup gửi lời chúc Giáng Sinh với gợi ý nhanh & kiểm tra dữ liệu thực tế
   ========================================================================== */

(function () {
  const MODAL_ID = "seasonal-wish-modal";

  const SUGGESTED_WISHES = [
    "Chúc các bạn nhỏ Bright Chess Giáng Sinh an lành, vui vẻ và tự tin chinh phục những nước cờ hay!",
    "Chúc Trung tâm Cờ vua Bright Chess một mùa Giáng Sinh ấm áp và ngày càng nhiều học viên tài năng!",
    "Chúc thầy cô và các bạn học viên Giáng Sinh hạnh phúc, luôn bình tĩnh và bản lĩnh trên mọi bàn cờ!",
    "Chúc bé có một mùa Noel thật nhiều niềm vui, chăm ngoan và đạt nhiều tiến bộ vượt bậc!"
  ];

  let onSuccessCallback = null;

  function ensureModalElement() {
    let modal = document.getElementById(MODAL_ID);
    if (modal) return modal;

    modal = document.createElement("div");
    modal.id = MODAL_ID;
    modal.className = "fixed inset-0 z-50 hidden items-center justify-center p-4 bg-black/65 backdrop-blur-sm";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "wish-modal-title");

    modal.innerHTML = `
      <div class="relative w-full max-w-lg rounded-3xl bg-[#FAF9F5] dark:bg-[#18221B] text-[#1F3B25] dark:text-[#F8F7F2] border-2 border-[#E5C158]/60 shadow-2xl p-6 sm:p-7">
        <!-- Header -->
        <div class="flex items-start justify-between gap-3 pb-4 border-b border-[#24452B]/12 dark:border-white/12">
          <div class="flex items-center gap-3">
            <span class="w-11 h-11 rounded-2xl bg-[#C93B2B] text-[#F8F7F2] flex items-center justify-center text-xl shadow-sm shrink-0">🎄</span>
            <div>
              <h3 id="wish-modal-title" class="text-lg sm:text-xl font-extrabold font-heading text-[#1F3B25] dark:text-[#E5C158]">
                GỬI LỜI CHÚC GIÁNG SINH
              </h3>
              <p class="text-xs text-[#5C6F63] dark:text-[#B6C4B9]">
                Lời chúc của bạn sẽ trở thành một quả châu sáng lung linh trên cây thông Bright Chess
              </p>
            </div>
          </div>
          <button
            type="button"
            data-close-wish-modal
            class="w-9 h-9 rounded-xl bg-[#24452B]/10 dark:bg-white/10 hover:bg-[#C93B2B] hover:text-white flex items-center justify-center text-sm font-bold transition cursor-pointer shrink-0"
            aria-label="Đóng cửa sổ gửi lời chúc"
          >✕</button>
        </div>

        <!-- Form -->
        <form id="christmas-wish-form" class="mt-5 space-y-4">
          <div>
            <label for="wish-sender-input" class="block text-xs sm:text-sm font-bold mb-1.5">
              Tên người gửi <span class="font-normal text-[#5C6F63] dark:text-[#B6C4B9]">(không bắt buộc)</span>
            </label>
            <input
              id="wish-sender-input"
              type="text"
              maxlength="40"
              placeholder="VD: Phụ huynh bé Minh Khôi, Cô Lan..."
              class="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#202E24] border border-[#24452B]/20 dark:border-white/15 focus:border-[#E5C158] focus:outline-none text-sm"
            />
          </div>

          <div>
            <div class="flex items-center justify-between mb-1.5">
              <label for="wish-message-input" class="block text-xs sm:text-sm font-bold">
                Nội dung lời chúc <span class="text-[#C93B2B]">*</span>
              </label>
              <span id="wish-char-counter" class="text-xs font-semibold text-[#5C6F63] dark:text-[#B6C4B9]">0/150</span>
            </div>
            <textarea
              id="wish-message-input"
              rows="3"
              maxlength="150"
              required
              placeholder="Nhập lời chúc Giáng Sinh ấm áp gửi tới Bright Chess và các bạn nhỏ..."
              class="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#202E24] border border-[#24452B]/20 dark:border-white/15 focus:border-[#E5C158] focus:outline-none text-sm resize-none"
            ></textarea>
          </div>

          <!-- Lời chúc gợi ý chọn nhanh -->
          <div>
            <p class="text-xs font-bold text-[#3D7A49] dark:text-[#E5C158] mb-2">
              ✨ Gợi ý lời chúc nhanh (chạm để chọn):
            </p>
            <div class="flex flex-wrap gap-1.5">
              ${SUGGESTED_WISHES.map((text, idx) => `
                <button
                  type="button"
                  data-wish-suggestion="${idx}"
                  class="text-left px-3 py-1.5 rounded-xl bg-[#24452B]/8 dark:bg-white/8 hover:bg-[#E5C158]/25 border border-[#24452B]/12 dark:border-white/12 text-xs font-medium transition cursor-pointer line-clamp-1"
                  title="${text}"
                >
                  “${text.slice(0, 48)}...”
                </button>
              `).join("")}
            </div>
          </div>

          <div id="wish-form-error" class="hidden p-3 rounded-xl bg-[#C93B2B]/12 border border-[#C93B2B]/35 text-[#B84230] dark:text-[#FF9E92] text-xs font-semibold"></div>

          <div class="pt-2 flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              data-close-wish-modal
              class="sm:w-1/3 py-3 px-4 rounded-xl border border-[#24452B]/20 dark:border-white/20 font-bold text-sm hover:bg-black/5 dark:hover:bg-white/5 transition cursor-pointer"
            >
              Đóng
            </button>
            <button
              type="submit"
              id="wish-submit-btn"
              class="sm:w-2/3 py-3 px-5 rounded-xl bg-[#C93B2B] hover:bg-[#A92B1E] text-[#F8F7F2] font-bold text-sm shadow-md transition cursor-pointer flex items-center justify-center gap-2"
            >
              <span>🎄 Gắn lời chúc lên cây thông</span>
            </button>
          </div>
        </form>
      </div>
    `;

    document.body.appendChild(modal);

    // Gắn sự kiện đóng modal
    modal.querySelectorAll("[data-close-wish-modal]").forEach((btn) => {
      btn.addEventListener("click", close);
    });
    modal.addEventListener("click", (e) => {
      if (e.target === modal) close();
    });

    // Đếm ký tự real-time
    const msgInput = modal.querySelector("#wish-message-input");
    const counter = modal.querySelector("#wish-char-counter");
    msgInput.addEventListener("input", () => {
      counter.textContent = `${msgInput.value.length}/150`;
    });

    // Chọn gợi ý nhanh
    modal.querySelectorAll("[data-wish-suggestion]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.getAttribute("data-wish-suggestion"), 10);
        if (!Number.isNaN(idx) && SUGGESTED_WISHES[idx]) {
          msgInput.value = SUGGESTED_WISHES[idx].slice(0, 150);
          counter.textContent = `${msgInput.value.length}/150`;
          msgInput.focus();
        }
      });
    });

    // Gửi lời chúc lên backend
    const form = modal.querySelector("#christmas-wish-form");
    const senderInput = modal.querySelector("#wish-sender-input");
    const errorBox = modal.querySelector("#wish-form-error");
    const submitBtn = modal.querySelector("#wish-submit-btn");

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      errorBox.classList.add("hidden");
      errorBox.textContent = "";

      const origText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = "<span>Đang gắn lên cây thông...</span>";

      try {
        const result = await window.BrightChessWishService.submitWish(
          senderInput.value,
          msgInput.value
        );
        form.reset();
        counter.textContent = "0/150";
        close();
        if (typeof onSuccessCallback === "function") {
          onSuccessCallback(result.wish, result.totalCount);
        }
      } catch (err) {
        errorBox.textContent = err.message || "Có lỗi xảy ra, vui lòng thử lại.";
        errorBox.classList.remove("hidden");
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = origText;
      }
    });

    return modal;
  }

  function open(onSuccess) {
    onSuccessCallback = onSuccess || null;
    const modal = ensureModalElement();
    const errorBox = modal.querySelector("#wish-form-error");
    if (errorBox) {
      errorBox.classList.add("hidden");
      errorBox.textContent = "";
    }
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    const msgInput = modal.querySelector("#wish-message-input");
    if (msgInput) setTimeout(() => msgInput.focus(), 60);
  }

  function close() {
    const modal = document.getElementById(MODAL_ID);
    if (!modal) return;
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }

  function destroy() {
    const modal = document.getElementById(MODAL_ID);
    if (modal) modal.remove();
  }

  window.BrightChessWishModal = {
    open,
    close,
    destroy
  };
})();
