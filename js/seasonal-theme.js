/* ==========================================================================
   BRIGHT CHESS - SEASONAL THEME ORCHESTRATOR
   Kết nối các module: SnowEffect, ChristmasTree, Snowman, WishOrnament, WishModal, WishService
   Hỗ trợ chuyển đổi chủ đề: "default", "christmas" (mở rộng: spring, summer, autumn)
   ========================================================================== */

(function () {
  const BACKDROP_ID = "seasonal-hero-backdrop";
  const LEFT_SNOWMAN_ID = "seasonal-left-snowman";
  const RIGHT_TREE_ID = "seasonal-right-tree";
  const SANTA_HAT_ID = "seasonal-santa-hat";

  let currentWishes = [];
  let newlyAddedWishId = null;
  let activePopoverWishId = null;
  let syncTimer = null;

  function mountHeroBackdrop() {
    const hero = document.getElementById("trang-chu");
    if (!hero || document.getElementById(BACKDROP_ID)) return;

    const backdrop = document.createElement("div");
    backdrop.id = BACKDROP_ID;
    backdrop.className = "seasonal-hero-backdrop";
    backdrop.setAttribute("aria-hidden", "true");

    backdrop.innerHTML = `
      <svg viewBox="0 0 1440 420" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg" class="seasonal-forest-silhouette">
        <defs>
          <linearGradient id="snowHillFront" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#FFFFFF"/>
            <stop offset="65%" stop-color="#EDF3EF"/>
            <stop offset="100%" stop-color="#D4E1D9"/>
          </linearGradient>
          <linearGradient id="snowHillBack" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#E7F0EA" stop-opacity="0.65"/>
            <stop offset="100%" stop-color="#C8DAD0" stop-opacity="0.32"/>
          </linearGradient>
          <filter id="pineForestBlur" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="2.6"/>
          </filter>
          <filter id="pineFarBlur" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="4.5"/>
          </filter>
        </defs>

        <!-- Rừng thông nhiều tầng tán lá mờ ảo phía xa (giống ảnh mẫu) -->
        <g filter="url(#pineFarBlur)" fill="#16321D" fill-opacity="0.55">
          <!-- Cụm thông xa bên trái -->
          <path d="M210 265L248 180L234 182L262 125L248 128L275 72L302 128L288 125L316 182L302 180L340 265Z"/>
          <path d="M315 275L345 205L334 206L358 158L346 160L368 118L390 160L378 158L402 206L391 205L421 275Z"/>
          <!-- Cụm thông xa bên phải -->
          <path d="M1015 275L1045 205L1034 206L1058 158L1046 160L1068 118L1090 160L1078 158L1102 206L1091 205L1121 275Z"/>
          <path d="M1105 265L1143 180L1129 182L1157 125L1143 128L1170 72L1197 128L1183 125L1211 182L1197 180L1235 265Z"/>
        </g>

        <g filter="url(#pineForestBlur)" fill="#183820" fill-opacity="0.72">
          <!-- Cây thông lớn bên trái -->
          <path d="M-20 260L32 165L12 168L54 96L36 99L78 24L120 99L102 96L144 168L124 165L176 260Z"/>
          <path d="M105 275L146 192L130 194L164 132L149 135L182 74L215 135L200 132L234 194L218 192L259 275Z"/>
          <!-- Cây thông lớn bên phải -->
          <path d="M1180 275L1221 192L1205 194L1239 132L1224 135L1257 74L1290 135L1275 132L1309 194L1293 192L1334 275Z"/>
          <path d="M1265 260L1317 165L1297 168L1339 96L1321 99L1363 24L1405 99L1387 96L1429 168L1409 165L1461 260Z"/>
        </g>

        <!-- Đồi tuyết lớp sau -->
        <path d="M0 198C210 155 420 245 720 245C1020 245 1230 155 1440 198V420H0V198Z" fill="url(#snowHillBack)"/>

        <!-- Đồi tuyết trắng mềm mại phía trước -->
        <path d="M0 220C220 175 430 272 720 272C1010 272 1220 175 1440 220V420H0V220Z" fill="url(#snowHillFront)"/>
      </svg>
    `;

    hero.insertBefore(backdrop, hero.firstChild);
  }

  function mountSantaHatOnTitle() {
    const h1 = document.querySelector("#trang-chu h1");
    if (!h1 || document.getElementById(SANTA_HAT_ID)) return;

    const firstNode = h1.firstChild;
    if (!firstNode || firstNode.nodeType !== Node.TEXT_NODE) return;

    const text = firstNode.textContent;
    const tIndex = text.indexOf("T");
    if (tIndex === -1) return;

    const before = document.createTextNode(text.slice(0, tIndex));
    const after = document.createTextNode(text.slice(tIndex + 1));

    const span = document.createElement("span");
    span.id = SANTA_HAT_ID;
    span.className = "santa-hat-on-t";
    span.innerHTML = `T<svg class="santa-hat-badge" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M14 42C16 20 32 10 50 14C56 15 60 22 58 29L48 33C42 26 30 27 14 42Z" fill="#D42F22"/>
      <rect x="8" y="38" width="42" height="10" rx="5" fill="#F8F7F2"/>
      <circle cx="57" cy="29" r="5.5" fill="#F8F7F2"/>
    </svg>`;

    h1.replaceChild(after, firstNode);
    h1.insertBefore(span, after);
    h1.insertBefore(before, span);
  }

  function removeSantaHatFromTitle() {
    const span = document.getElementById(SANTA_HAT_ID);
    if (!span || !span.parentNode) return;
    span.parentNode.replaceChild(document.createTextNode("T"), span);
    span.parentNode?.normalize?.();
  }

  function mountLeftSnowman() {
    const hero = document.getElementById("trang-chu");
    const santaApi = window.BrightChessSantaClaus;
    const snowmanApi = window.BrightChessSnowman;
    if (!hero || (!santaApi && !snowmanApi) || document.getElementById(LEFT_SNOWMAN_ID)) return;

    const wrap = document.createElement("div");
    wrap.id = LEFT_SNOWMAN_ID;
    wrap.className = "seasonal-left-snowman";
    wrap.innerHTML = `
      <div class="relative flex items-end -space-x-6 xl:-space-x-8">
        ${santaApi ? santaApi.renderHtml() : ""}
        ${snowmanApi ? snowmanApi.renderHtml() : ""}
        <!-- Các hộp quà dưới chân Ông già Noel & Người tuyết -->
        <svg class="left-gifts-cluster" viewBox="0 0 150 70" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <!-- Hộp quà đỏ lớn -->
          <rect x="8" y="24" width="48" height="38" rx="4" fill="#C93B2B"/>
          <rect x="5" y="18" width="54" height="8" rx="2.5" fill="#E04837"/>
          <rect x="28" y="18" width="8" height="44" fill="#E5C158"/>
          <rect x="8" y="39" width="48" height="7" fill="#E5C158"/>
          <path d="M22 18C22 10 32 10 32 18C32 10 42 10 42 18" stroke="#E5C158" stroke-width="3" fill="none"/>

          <!-- Hộp quà xanh lá vừa -->
          <rect x="52" y="34" width="38" height="30" rx="3.5" fill="#276336"/>
          <rect x="50" y="29" width="42" height="7" rx="2" fill="#327A44"/>
          <rect x="68" y="29" width="6" height="35" fill="#F8F7F2"/>
          <rect x="52" y="46" width="38" height="5.5" fill="#F8F7F2"/>
          <path d="M64 29C64 22 71 22 71 29C71 22 78 22 78 29" stroke="#F8F7F2" stroke-width="2.5" fill="none"/>

          <!-- Hộp quà vàng nhỏ phía trước -->
          <rect x="86" y="42" width="32" height="22" rx="3" fill="#E5C158"/>
          <rect x="84" y="38" width="36" height="6" rx="2" fill="#F5DA82"/>
          <rect x="99" y="38" width="6" height="26" fill="#C93B2B"/>
          <rect x="86" y="50" width="32" height="5" fill="#C93B2B"/>
          <path d="M95 38C95 32 102 32 102 38C102 32 109 32 109 38" stroke="#C93B2B" stroke-width="2.4" fill="none"/>
        </svg>
      </div>
    `;
    hero.appendChild(wrap);
  }

  function renderRightTree() {
    const hero = document.getElementById("trang-chu");
    if (!hero) return;

    let container = document.getElementById(RIGHT_TREE_ID);
    if (!container) {
      container = document.createElement("div");
      container.id = RIGHT_TREE_ID;
      container.className = "seasonal-right-tree";
      hero.appendChild(container);
    }

    const treeApi = window.BrightChessChristmasTree;
    const ornamentApi = window.BrightChessWishOrnament;
    const wishCount = currentWishes.length;
    const activeWish = currentWishes.find((w) => w.id === activePopoverWishId) || null;

    container.innerHTML = `
      <div
        id="interactive-christmas-tree"
        role="button"
        tabindex="0"
        aria-label="Nhấn vào cây thông Noel để gửi lời chúc Giáng Sinh"
        class="christmas-tree-canvas focus:outline-none"
      >
        ${treeApi.renderTreeSvg(wishCount)}
        <!-- Lớp quả châu lời chúc động -->
        <div class="absolute inset-0">
          ${currentWishes
            .map((wish, idx) =>
              ornamentApi.renderOrnamentHtml(wish, idx, wish.id === newlyAddedWishId)
            )
            .join("")}
        </div>

        <!-- Popover đọc lời chúc khi nhấn quả châu -->
        ${activeWish
          ? `<div class="wish-popover-slot">${ornamentApi.renderPopoverHtml(activeWish)}</div>`
          : ""}
      </div>
    `;

    const openWishModalFlow = () => {
      window.BrightChessWishModal.open((newWish) => {
        newlyAddedWishId = newWish.id;
        activePopoverWishId = newWish.id;
        currentWishes.push(newWish);
        renderRightTree();
        setTimeout(() => {
          newlyAddedWishId = null;
        }, 1200);
      });
    };

    const treeEl = container.querySelector("#interactive-christmas-tree");
    if (treeEl) {
      treeEl.addEventListener("click", openWishModalFlow);
      treeEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openWishModalFlow();
        }
      });
    }

    container.querySelectorAll("[data-wish-id]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = btn.getAttribute("data-wish-id");
        activePopoverWishId = activePopoverWishId === id ? null : id;
        renderRightTree();
      });
    });

    const closePopoverBtn = container.querySelector("[data-close-wish-popover]");
    if (closePopoverBtn) {
      closePopoverBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        activePopoverWishId = null;
        renderRightTree();
      });
    }
  }

  async function loadAndSyncWishes() {
    try {
      const wishes = await window.BrightChessWishService.fetchWishes();
      const prevIds = currentWishes.map((w) => w.id).join(",");
      const nextIds = wishes.map((w) => w.id).join(",");
      if (prevIds !== nextIds || currentWishes.length === 0) {
        currentWishes = wishes;
        renderRightTree();
      }
    } catch (err) {
      // Giữ trạng thái hiện tại nếu mất kết nối tạm thời
    }
  }

  function mountChristmasScene() {
    mountHeroBackdrop();
    mountSantaHatOnTitle();
    mountLeftSnowman();
    renderRightTree();
    loadAndSyncWishes();

    if (syncTimer) clearInterval(syncTimer);
    syncTimer = setInterval(loadAndSyncWishes, 15000);
  }

  function clearAllSeasonalElements() {
    if (syncTimer) {
      clearInterval(syncTimer);
      syncTimer = null;
    }
    window.BrightChessSnowEffect?.unmount();
    window.BrightChessChristmasMusic?.unmount();
    window.BrightChessWishModal?.destroy();
    removeSantaHatFromTitle();
    [BACKDROP_ID, LEFT_SNOWMAN_ID, RIGHT_TREE_ID].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.remove();
    });
  }

  const THEMES = {
    default: {
      name: "Mặc định Bright Chess",
      mount: function () {
        clearAllSeasonalElements();
      }
    },
    christmas: {
      name: "Giáng Sinh Ấm Áp & Christmas Wish Tree",
      mount: function (config) {
        clearAllSeasonalElements();
        window.BrightChessSnowEffect?.mount(config);
        window.BrightChessChristmasMusic?.mount(config?.music || {});
        mountChristmasScene();
      }
    },
    spring: {
      name: "Mùa Xuân",
      mount: function () {
        clearAllSeasonalElements();
      }
    },
    summer: {
      name: "Mùa Hè",
      mount: function () {
        clearAllSeasonalElements();
      }
    },
    autumn: {
      name: "Mùa Thu",
      mount: function () {
        clearAllSeasonalElements();
      }
    }
  };

  function applySeasonalTheme(themeKey) {
    const config = window.BRIGHT_CHESS_DATA?.seasonalTheme || {};
    const targetKey = themeKey && THEMES[themeKey] ? themeKey : "default";
    document.documentElement.setAttribute("data-seasonal-theme", targetKey);
    THEMES[targetKey].mount(config);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const config = window.BRIGHT_CHESS_DATA?.seasonalTheme || {};
    applySeasonalTheme(config.active || "default");
  });

  window.BrightChessSeasonal = {
    setTheme: function (themeKey) {
      applySeasonalTheme(themeKey);
    },
    getTheme: function () {
      return document.documentElement.getAttribute("data-seasonal-theme") || "default";
    },
    availableThemes: Object.keys(THEMES)
  };
})();
