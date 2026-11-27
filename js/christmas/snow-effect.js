/* ==========================================================================
   MODULE: SnowEffect
   Hiệu ứng tuyết rơi tự nhiên, nhẹ, liên tục trên toàn website
   ========================================================================== */

(function () {
  const LAYER_ID = "seasonal-snow-layer";

  function mount(config) {
    unmount();
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const isMobile = window.innerWidth < 768;
    const count = isMobile
      ? (config?.snowCountMobile ?? 16)
      : (config?.snowCountDesktop ?? 34);

    const layer = document.createElement("div");
    layer.id = LAYER_ID;
    layer.className = "seasonal-snow-layer";
    layer.setAttribute("aria-hidden", "true");

    const glyphs = ["❄", "❅", "❆", "•"];
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < count; i++) {
      const flake = document.createElement("span");
      flake.className = "seasonal-snowflake";
      flake.textContent = glyphs[i % glyphs.length];

      const leftPercent = Math.random() * 100;
      const sizePx = i % 4 === 3 ? 5 + Math.random() * 4 : 9 + Math.random() * 7;
      const durationSec = 10 + Math.random() * 9;
      const delaySec = -Math.random() * durationSec;
      const opacity = 0.3 + Math.random() * 0.45;
      const swayPx = (Math.random() > 0.5 ? 1 : -1) * (12 + Math.random() * 20);

      flake.style.left = `${leftPercent.toFixed(2)}%`;
      flake.style.fontSize = `${sizePx.toFixed(1)}px`;
      flake.style.opacity = opacity.toFixed(2);
      flake.style.animationDuration = `${durationSec.toFixed(2)}s`;
      flake.style.animationDelay = `${delaySec.toFixed(2)}s`;
      flake.style.setProperty("--snow-sway", `${swayPx.toFixed(1)}px`);

      fragment.appendChild(flake);
    }

    layer.appendChild(fragment);
    document.body.appendChild(layer);
  }

  function unmount() {
    const existing = document.getElementById(LAYER_ID);
    if (existing) existing.remove();
  }

  window.BrightChessSnowEffect = {
    mount,
    unmount
  };
})();
