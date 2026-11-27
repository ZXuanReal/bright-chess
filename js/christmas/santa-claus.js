/* ==========================================================================
   MODULE: SantaClaus
   Nhân vật Ông già Noel sắc nét, đổ bóng chiều sâu, chớp mắt & vẫy tay chào
   ========================================================================== */

(function () {
  function renderHtml() {
    return `
      <div class="santa-stage-figure relative select-none pointer-events-none" aria-hidden="true">
        <div class="santa-aura"></div>
        <svg viewBox="0 0 220 250" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto drop-shadow-[0_14px_22px_rgba(0,0,0,0.32)]">
          <defs>
            <radialGradient id="santaSkinGrad" cx="45%" cy="38%" r="60%">
              <stop offset="0%" stop-color="#FFE2CC"/>
              <stop offset="65%" stop-color="#F6C5A4"/>
              <stop offset="100%" stop-color="#E4A782"/>
            </radialGradient>
            <linearGradient id="santaCoatGrad" x1="30%" y1="0%" x2="75%" y2="100%">
              <stop offset="0%" stop-color="#DF3B2B"/>
              <stop offset="55%" stop-color="#B9251A"/>
              <stop offset="100%" stop-color="#8B1810"/>
            </linearGradient>
            <linearGradient id="santaFurGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#FFFFFF"/>
              <stop offset="100%" stop-color="#E4ECE6"/>
            </linearGradient>
            <linearGradient id="santaGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#FFF0A8"/>
              <stop offset="50%" stop-color="#E5C158"/>
              <stop offset="100%" stop-color="#B98E24"/>
            </linearGradient>
            <linearGradient id="santaBootGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#37453C"/>
              <stop offset="100%" stop-color="#141C17"/>
            </linearGradient>
          </defs>

          <!-- Nền tuyết dưới chân -->
          <ellipse cx="110" cy="234" rx="68" ry="11" fill="#F8F7F2" fill-opacity="0.28"/>

          <!-- Đôi ủng da -->
          <rect x="70" y="202" width="32" height="28" rx="11" fill="url(#santaBootGrad)"/>
          <rect x="118" y="202" width="32" height="28" rx="11" fill="url(#santaBootGrad)"/>
          <ellipse cx="83" cy="224" rx="12" ry="3.5" fill="#FFFFFF" fill-opacity="0.14"/>
          <ellipse cx="131" cy="224" rx="12" ry="3.5" fill="#FFFFFF" fill-opacity="0.14"/>

          <!-- Cánh tay trái vẫy chào -->
          <g class="santa-waving-arm">
            <path d="M62 142C44 128 32 108 30 88" stroke="url(#santaCoatGrad)" stroke-width="22" stroke-linecap="round"/>
            <ellipse cx="30" cy="86" rx="13" ry="10" fill="url(#santaFurGrad)"/>
            <circle cx="29" cy="76" r="10.5" fill="#B9251A"/>
            <circle cx="23" cy="72" r="5" fill="#DF3B2B"/>
          </g>

          <!-- Thân áo đỏ có chiều sâu -->
          <rect x="56" y="120" width="108" height="92" rx="40" fill="url(#santaCoatGrad)"/>
          <!-- Bóng sáng nhẹ trên ngực áo -->
          <ellipse cx="92" cy="144" rx="22" ry="14" fill="#FF7E6E" fill-opacity="0.15"/>
          <!-- Viền lông trắng dọc thân -->
          <rect x="101" y="124" width="18" height="84" rx="9" fill="url(#santaFurGrad)"/>

          <!-- Thắt lưng da & khóa vàng ánh kim -->
          <rect x="56" y="168" width="108" height="15" fill="#18221B"/>
          <rect x="94" y="163" width="32" height="25" rx="6" fill="#24452B" stroke="url(#santaGoldGrad)" stroke-width="4.5"/>
          <rect x="103" y="172" width="14" height="7" rx="2" fill="url(#santaGoldGrad)"/>

          <!-- Viền lông gấu áo -->
          <rect x="52" y="198" width="116" height="16" rx="8" fill="url(#santaFurGrad)"/>

          <!-- Cánh tay phải cầm quân cờ Tốt vàng -->
          <path d="M158 142C174 152 182 166 178 178" stroke="url(#santaCoatGrad)" stroke-width="20" stroke-linecap="round"/>
          <circle cx="177" cy="180" r="11" fill="url(#santaFurGrad)"/>
          <circle cx="176" cy="184" r="9.5" fill="#B9251A"/>
          <!-- Quân cờ vàng Bright Chess -->
          <g transform="translate(167, 146)">
            <circle cx="10" cy="7" r="6.5" fill="url(#santaGoldGrad)"/>
            <path d="M4 26L7.5 13H12.5L16 26H4Z" fill="url(#santaGoldGrad)"/>
            <rect x="1.5" y="25.5" width="17" height="5" rx="2.5" fill="#B98E24"/>
            <circle cx="8.5" cy="5.5" r="2" fill="#FFF8D9" fill-opacity="0.8"/>
          </g>

          <!-- Khuôn mặt & Tai -->
          <circle cx="77" cy="90" r="8" fill="#F2B998"/>
          <circle cx="143" cy="90" r="8" fill="#F2B998"/>
          <circle cx="110" cy="88" r="34" fill="url(#santaSkinGrad)"/>

          <!-- Lông mày trắng -->
          <path d="M88 74C93 70 100 71 103 75" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M117 75C120 71 127 70 132 74" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round"/>

          <!-- Đôi mắt biểu cảm có hiệu ứng chớp mắt -->
          <g class="santa-eyes">
            <circle cx="96" cy="83" r="3.6" fill="#1F2922"/>
            <circle cx="97.2" cy="81.8" r="1.2" fill="#FFFFFF"/>
            <circle cx="124" cy="83" r="3.6" fill="#1F2922"/>
            <circle cx="125.2" cy="81.8" r="1.2" fill="#FFFFFF"/>
          </g>

          <!-- Má hồng ấm áp -->
          <ellipse cx="86" cy="93" rx="6.5" ry="4" fill="#E87D70" fill-opacity="0.45"/>
          <ellipse cx="134" cy="93" rx="6.5" ry="4" fill="#E87D70" fill-opacity="0.45"/>

          <!-- Mũi tròn có điểm sáng -->
          <circle cx="110" cy="91" r="6" fill="#D95D43"/>
          <circle cx="108" cy="89" r="2" fill="#FFB2A2" fill-opacity="0.75"/>

          <!-- Bộ râu trắng nhiều lớp mềm mại -->
          <path d="M74 96C72 126 88 148 110 148C132 148 148 126 146 96C136 105 124 108 110 108C96 108 84 105 74 96Z" fill="url(#santaFurGrad)"/>
          <path d="M84 102C84 122 96 138 110 138C124 138 136 122 136 102" fill="#FFFFFF" fill-opacity="0.65"/>
          <!-- Ria mép bồng bềnh & miệng cười -->
          <path d="M88 99C95 93 105 94 110 99C115 94 125 93 132 99C126 107 116 108 110 103C104 108 94 107 88 99Z" fill="#FFFFFF"/>
          <path d="M103 108C107 112 113 112 117 108" stroke="#B9251A" stroke-width="2.5" stroke-linecap="round"/>

          <!-- Mũ Noel đổ bóng & quả bông lông -->
          <path d="M74 70C76 38 98 18 128 22C148 24 162 40 166 60L146 68C138 56 118 54 74 70Z" fill="url(#santaCoatGrad)"/>
          <rect x="70" y="61" width="80" height="16" rx="8" fill="url(#santaFurGrad)"/>
          <circle cx="166" cy="60" r="10.5" fill="url(#santaFurGrad)"/>
        </svg>
      </div>
    `;
  }

  window.BrightChessSantaClaus = {
    renderHtml
  };
})();
