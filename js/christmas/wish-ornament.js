/* ==========================================================================
   MODULE: WishOrnament
   Quả châu lời chúc tương tác trên cây thông (bay vào, phát sáng, đọc lời chúc)
   ========================================================================== */

(function () {
  // Tọa độ (% theo khung SVG cây thông 300x380) phân bố tự nhiên trên 4 tầng tán lá
  const ORNAMENT_SLOTS = [
    { x: 50, y: 27 },
    { x: 42, y: 36 }, { x: 58, y: 35 },
    { x: 36, y: 47 }, { x: 50, y: 45 }, { x: 64, y: 48 },
    { x: 31, y: 58 }, { x: 44, y: 56 }, { x: 57, y: 57 }, { x: 69, y: 59 },
    { x: 26, y: 69 }, { x: 38, y: 67 }, { x: 51, y: 68 }, { x: 63, y: 67 }, { x: 74, y: 70 },
    { x: 22, y: 79 }, { x: 33, y: 78 }, { x: 45, y: 79 }, { x: 56, y: 78 }, { x: 68, y: 79 }, { x: 78, y: 80 },
    { x: 48, y: 31 }, { x: 39, y: 42 }, { x: 61, y: 42 }, { x: 34, y: 53 }, { x: 66, y: 53 }, { x: 29, y: 74 }, { x: 71, y: 74 }
  ];

  const COLOR_MAP = {
    red: {
      bg: "radial-gradient(circle at 32% 28%, #FF9B8E 0%, #D93829 48%, #8F1B12 100%)",
      ring: "rgba(255, 160, 148, 0.7)",
      glow: "rgba(217, 56, 41, 0.65)"
    },
    gold: {
      bg: "radial-gradient(circle at 32% 28%, #FFF8D6 0%, #E5C158 50%, #A97E18 100%)",
      ring: "rgba(255, 240, 170, 0.8)",
      glow: "rgba(229, 193, 88, 0.75)"
    },
    green: {
      bg: "radial-gradient(circle at 32% 28%, #9FE3AE 0%, #3D7A49 52%, #1C4525 100%)",
      ring: "rgba(143, 209, 158, 0.75)",
      glow: "rgba(104, 182, 120, 0.65)"
    },
    white: {
      bg: "radial-gradient(circle at 32% 28%, #FFFFFF 0%, #E7EEE9 55%, #B8C7BD 100%)",
      ring: "rgba(255, 255, 255, 0.85)",
      glow: "rgba(248, 247, 242, 0.7)"
    }
  };

  function getSlotPosition(index) {
    if (index < ORNAMENT_SLOTS.length) {
      return ORNAMENT_SLOTS[index];
    }
    // Phân bố bổ sung theo góc vàng trong hình nón cây thông khi số lời chúc > 28
    const extraIdx = index - ORNAMENT_SLOTS.length;
    const rowProgress = ((extraIdx * 0.6180339) % 1);
    const y = 30 + rowProgress * 50; // 30% -> 80%
    const halfWidth = ((y - 16) / 68) * 28;
    const offset = (((extraIdx * 0.381966) % 1) * 2 - 1) * halfWidth;
    return {
      x: Number((50 + offset).toFixed(1)),
      y: Number(y.toFixed(1))
    };
  }

  function renderOrnamentHtml(wish, index, isNew) {
    const pos = getSlotPosition(index);
    const palette = COLOR_MAP[wish.color] || COLOR_MAP.gold;
    const escapeHtml = window.BrightChessWishService.escapeHtml;
    const senderLabel = wish.senderName
      ? escapeHtml(wish.senderName)
      : "Người bạn Bright Chess";

    return `
      <button
        type="button"
        data-wish-id="${escapeHtml(wish.id)}"
        class="wish-ornament-btn ${isNew ? "is-flying-in" : ""}"
        style="left: ${pos.x}%; top: ${pos.y}%; --ornament-glow: ${palette.glow};"
        aria-label="Lời chúc từ ${senderLabel}"
        title="Nhấn để đọc lời chúc từ ${senderLabel}"
      >
        <span class="wish-ornament-cap" aria-hidden="true"></span>
        <span
          class="wish-ornament-ball"
          style="background: ${palette.bg}; box-shadow: 0 3px 10px rgba(0,0,0,0.35), 0 0 10px ${palette.glow}, inset 0 0 0 1px ${palette.ring};"
        >
          <span class="wish-ornament-shine" aria-hidden="true"></span>
        </span>
      </button>
    `;
  }

  function formatWishDate(isoStr) {
    if (!isoStr) return "";
    try {
      const d = new Date(isoStr);
      return d.toLocaleString("vi-VN", {
        hour: "2-digit",
        minute: "2-digit",
        day: "2-digit",
        month: "2-digit"
      });
    } catch (e) {
      return "";
    }
  }

  function renderPopoverHtml(wish) {
    const escapeHtml = window.BrightChessWishService.escapeHtml;
    const sender = wish.senderName
      ? escapeHtml(wish.senderName)
      : "Một người bạn của Bright Chess";
    const message = escapeHtml(wish.message);
    const timeText = formatWishDate(wish.createdAt);

    return `
      <div class="wish-popover-card" role="dialog" aria-label="Chi tiết lời chúc Giáng Sinh">
        <div class="flex items-start justify-between gap-2 mb-2">
          <div class="flex items-center gap-2">
            <span class="w-6 h-6 rounded-full bg-[#E5C158] text-[#1F3B25] flex items-center justify-center text-xs font-bold shrink-0">🎄</span>
            <span class="text-xs font-bold text-[#E5C158]">${sender}</span>
          </div>
          <button
            type="button"
            data-close-wish-popover
            class="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 text-[#F8F7F2] text-xs flex items-center justify-center cursor-pointer"
            aria-label="Đóng lời chúc"
          >✕</button>
        </div>
        <p class="text-sm text-[#F8F7F2] leading-relaxed font-medium">“${message}”</p>
        ${timeText ? `<p class="text-[11px] text-[#E3EAE4]/70 mt-2 text-right">${timeText}</p>` : ""}
      </div>
    `;
  }

  window.BrightChessWishOrnament = {
    renderOrnamentHtml,
    renderPopoverHtml
  };
})();
