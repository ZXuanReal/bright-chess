/* ==========================================================================
   MODULE: Snowman
   Nhân vật Người tuyết 3D mềm mại: mũ chóp nghiêng gắn lá nhựa ruồi, khăn sọc đỏ trắng
   ========================================================================== */

(function () {
  function renderHtml() {
    return `
      <div class="snowman-stage-figure relative select-none pointer-events-none" aria-hidden="true">
        <svg viewBox="0 0 180 215" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto drop-shadow-[0_14px_20px_rgba(0,0,0,0.3)]">
          <defs>
            <radialGradient id="snowSphere" cx="38%" cy="30%" r="68%">
              <stop offset="0%" stop-color="#FFFFFF"/>
              <stop offset="68%" stop-color="#EDF3EF"/>
              <stop offset="100%" stop-color="#C6D4CB"/>
            </radialGradient>
            <linearGradient id="topHatGrad" x1="20%" y1="0%" x2="85%" y2="100%">
              <stop offset="0%" stop-color="#3E4942"/>
              <stop offset="55%" stop-color="#1E2721"/>
              <stop offset="100%" stop-color="#0F1511"/>
            </linearGradient>
            <linearGradient id="hatBandGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#B9251A"/>
              <stop offset="50%" stop-color="#E64133"/>
              <stop offset="100%" stop-color="#9E1B12"/>
            </linearGradient>
            <linearGradient id="carrotGrad" x1="0%" y1="0%" x2="100%" y2="50%">
              <stop offset="0%" stop-color="#FF974D"/>
              <stop offset="100%" stop-color="#D9571A"/>
            </linearGradient>
          </defs>

          <!-- Bóng tuyết mềm dưới thân -->
          <ellipse cx="90" cy="198" rx="58" ry="10" fill="#D5E3DA" fill-opacity="0.45"/>

          <!-- Tay cành cây tự nhiên -->
          <path d="M52 132L20 108M29 115L18 98M26 112L12 117" stroke="#6E4426" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M128 132L160 108M151 115L162 98M154 112L168 117" stroke="#6E4426" stroke-width="4.5" stroke-linecap="round"/>

          <!-- Thân tròn 3D -->
          <ellipse cx="90" cy="154" rx="46" ry="42" fill="url(#snowSphere)"/>

          <!-- 3 cúc áo than đen bóng -->
          <circle cx="90" cy="136" r="4" fill="#1F2922"/>
          <circle cx="88.8" cy="134.8" r="1.2" fill="#FFFFFF" fill-opacity="0.5"/>
          <circle cx="90" cy="152" r="4.2" fill="#1F2922"/>
          <circle cx="88.8" cy="150.8" r="1.2" fill="#FFFFFF" fill-opacity="0.5"/>
          <circle cx="90" cy="168" r="4.2" fill="#1F2922"/>
          <circle cx="88.8" cy="166.8" r="1.2" fill="#FFFFFF" fill-opacity="0.5"/>

          <!-- Đầu tròn 3D -->
          <circle cx="90" cy="86" r="31" fill="url(#snowSphere)"/>

          <!-- Má hồng ửng nhẹ -->
          <ellipse cx="72" cy="92" rx="6.5" ry="4" fill="#F2948A" fill-opacity="0.45"/>
          <ellipse cx="108" cy="92" rx="6.5" ry="4" fill="#F2948A" fill-opacity="0.45"/>

          <!-- Mắt đen lấp lánh & Nụ cười -->
          <circle cx="79" cy="81" r="3.4" fill="#1A221D"/>
          <circle cx="80.2" cy="79.6" r="1.2" fill="#FFFFFF"/>
          <circle cx="101" cy="81" r="3.4" fill="#1A221D"/>
          <circle cx="102.2" cy="79.6" r="1.2" fill="#FFFFFF"/>
          <path d="M79 98C84 104 96 104 101 98" stroke="#1F2922" stroke-width="2.4" stroke-linecap="round"/>

          <!-- Mũi cà rốt -->
          <path d="M90 85L114 89L90 93Z" fill="url(#carrotGrad)"/>

          <!-- Khăn choàng sọc đỏ trắng & tua rua -->
          <path d="M60 110C72 117 108 117 120 110L117 123C104 129 76 129 63 123L60 110Z" fill="#D42F22"/>
          <!-- Sọc trắng trên cổ khăn -->
          <path d="M70 113L73 125M84 115L86 127M98 115L96 127M111 113L108 125" stroke="#F8F7F2" stroke-width="4.2" stroke-linecap="round"/>
          <!-- Đuôi khăn buông xuống sọc đỏ trắng -->
          <path d="M69 122L64 156L81 158L84 124Z" fill="#D42F22"/>
          <path d="M68 131L83 133M66 141L82 143M65 150L81 152" stroke="#F8F7F2" stroke-width="4" stroke-linecap="round"/>
          <!-- Tua rua đuôi khăn -->
          <path d="M65 158V163M70 158V164M75 159V164M80 159V163" stroke="#D42F22" stroke-width="2" stroke-linecap="round"/>

          <!-- Mũ chóp nghiêng nhẹ gắn lá nhựa ruồi & quả đỏ -->
          <g transform="rotate(-8 90 58)">
            <ellipse cx="90" cy="59" rx="34" ry="7" fill="url(#topHatGrad)"/>
            <rect x="66" y="24" width="48" height="34" rx="6" fill="url(#topHatGrad)"/>
            <rect x="66" y="47" width="48" height="8" fill="url(#hatBandGrad)"/>
            <ellipse cx="82" cy="34" rx="8" ry="12" fill="#FFFFFF" fill-opacity="0.08"/>
            <!-- Lá nhựa ruồi & quả mọng đỏ -->
            <path d="M68 48C59 44 56 36 62 33C66 38 69 42 68 48Z" fill="#3D8A49"/>
            <path d="M70 48C64 53 56 51 57 45C62 45 66 46 70 48Z" fill="#2E6B38"/>
            <circle cx="67" cy="48" r="3" fill="#D42F22"/>
            <circle cx="71" cy="51" r="2.8" fill="#E64133"/>
          </g>
        </svg>
      </div>
    `;
  }

  window.BrightChessSnowman = {
    renderHtml
  };
})();
