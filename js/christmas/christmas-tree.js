/* ==========================================================================
   MODULE: ChristmasTree
   Cây thông Noel chi tiết cao: 5 tầng tán lá thông tự nhiên, tuyết phủ nhẹ,
   ngôi sao phát sáng, dây đèn vàng, quả châu bóng sáng & hộp quà có nắp nơ
   ========================================================================== */

(function () {
  function getGrowthTier(wishCount) {
    if (wishCount >= 15) return 3;
    if (wishCount >= 5) return 2;
    return 1;
  }

  function renderTreeSvg(wishCount) {
    const tier = getGrowthTier(wishCount);

    const extraLights = tier >= 2 ? `
      <g class="tree-extra-lights">
        <circle cx="136" cy="118" r="4" fill="#FFF7C8" class="tree-light tree-light-delay-1"/>
        <circle cx="184" cy="124" r="4" fill="#FF7B6B" class="tree-light tree-light-delay-2"/>
        <circle cx="114" cy="176" r="4.4" fill="#FFF7C8" class="tree-light"/>
        <circle cx="206" cy="180" r="4.4" fill="#E5C158" class="tree-light tree-light-delay-3"/>
        <circle cx="92" cy="236" r="4.6" fill="#FF7B6B" class="tree-light tree-light-delay-1"/>
        <circle cx="164" cy="242" r="4.6" fill="#FFF7C8" class="tree-light tree-light-delay-2"/>
        <circle cx="230" cy="236" r="4.6" fill="#E5C158" class="tree-light"/>
        <circle cx="76" cy="296" r="5" fill="#E5C158" class="tree-light tree-light-delay-3"/>
        <circle cx="244" cy="298" r="5" fill="#FF7B6B" class="tree-light tree-light-delay-1"/>
      </g>
    ` : "";

    const extraGifts = `
      ${tier >= 2 ? `
        <g>
          <rect x="200" y="330" width="38" height="28" rx="3.5" fill="#276336"/>
          <rect x="198" y="325" width="42" height="7" rx="2" fill="#327A44"/>
          <rect x="216" y="325" width="6" height="33" fill="#E5C158"/>
          <rect x="200" y="341" width="38" height="5.5" fill="#E5C158"/>
          <path d="M212 325C212 318 219 318 219 325C219 318 226 318 226 325" stroke="#E5C158" stroke-width="2.5" fill="none"/>
        </g>
      ` : ""}
      ${tier >= 3 ? `
        <g>
          <rect x="122" y="336" width="32" height="22" rx="3.5" fill="#F8F7F2"/>
          <rect x="120" y="332" width="36" height="6" rx="2" fill="#FFFFFF"/>
          <rect x="135" y="332" width="5" height="26" fill="#C93B2B"/>
          <rect x="122" y="345" width="32" height="4.5" fill="#C93B2B"/>
        </g>
      ` : ""}
    `;

    const tier3Sparkles = tier >= 3 ? `
      <g class="tree-tier3-sparkles">
        <path d="M68 124L71 132L79 135L71 138L68 146L65 138L57 135L65 132L68 124Z" fill="#FFF6C4" class="tree-light"/>
        <path d="M254 152L257 160L265 163L257 166L254 174L251 166L243 163L251 160L254 152Z" fill="#FFF6C4" class="tree-light tree-light-delay-2"/>
        <path d="M46 244L49 252L57 255L49 258L46 266L43 258L35 255L43 252L46 244Z" fill="#E5C158" class="tree-light tree-light-delay-1"/>
        <path d="M276 256L279 264L287 267L279 270L276 278L273 270L265 267L273 264L276 256Z" fill="#E5C158" class="tree-light tree-light-delay-3"/>
      </g>
    ` : "";

    return `
      <svg viewBox="0 0 320 390" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto drop-shadow-[0_18px_28px_rgba(0,0,0,0.4)]">
        <defs>
          <linearGradient id="pineDeep" x1="25%" y1="0%" x2="75%" y2="100%">
            <stop offset="0%" stop-color="#276937"/>
            <stop offset="55%" stop-color="#184723"/>
            <stop offset="100%" stop-color="#0E2C15"/>
          </linearGradient>
          <linearGradient id="pineMid" x1="15%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stop-color="#38854B"/>
            <stop offset="100%" stop-color="#1B5228"/>
          </linearGradient>
          <linearGradient id="pineTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#4FA363"/>
            <stop offset="100%" stop-color="#256634"/>
          </linearGradient>
          <linearGradient id="trunkGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#3E2311"/>
            <stop offset="48%" stop-color="#6E4224"/>
            <stop offset="100%" stop-color="#351D0D"/>
          </linearGradient>
          <radialGradient id="starAuraGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFFBE0" stop-opacity="${tier >= 2 ? "0.95" : "0.8"}"/>
            <stop offset="45%" stop-color="#E5C158" stop-opacity="0.42"/>
            <stop offset="100%" stop-color="#E5C158" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="baubleRed" cx="32%" cy="28%" r="68%">
            <stop offset="0%" stop-color="#FFB2A8"/>
            <stop offset="45%" stop-color="#D42F22"/>
            <stop offset="100%" stop-color="#7D130B"/>
          </radialGradient>
          <radialGradient id="baubleGold" cx="32%" cy="28%" r="68%">
            <stop offset="0%" stop-color="#FFFBE0"/>
            <stop offset="48%" stop-color="#E5C158"/>
            <stop offset="100%" stop-color="#966C10"/>
          </radialGradient>
          <radialGradient id="baubleWhite" cx="32%" cy="28%" r="68%">
            <stop offset="0%" stop-color="#FFFFFF"/>
            <stop offset="60%" stop-color="#E4ECE6"/>
            <stop offset="100%" stop-color="#9EB0A4"/>
          </radialGradient>
        </defs>

        <!-- Hào quang ngôi sao đỉnh cây -->
        <circle cx="160" cy="34" r="${tier >= 3 ? 54 : tier >= 2 ? 46 : 40}" fill="url(#starAuraGrad)"/>

        <!-- Đồi tuyết dưới gốc cây -->
        <ellipse cx="160" cy="364" rx="138" ry="18" fill="#F8F7F2" fill-opacity="0.38"/>

        <!-- Thân cây gỗ chắc chắn -->
        <rect x="142" y="308" width="36" height="48" rx="6" fill="url(#trunkGrad)"/>
        <rect x="148" y="310" width="7" height="42" rx="3" fill="#8A5734" fill-opacity="0.45"/>

        <!-- TẦNG 5 (Dưới cùng - nhánh lá nhọn chi tiết) -->
        <path d="M160 202L24 308L52 306L42 318L76 314L72 325L108 319L112 328L160 323L208 328L212 319L248 325L244 314L278 318L268 306L296 308L160 202Z" fill="url(#pineDeep)"/>
        <path d="M160 206L46 302L76 308L108 306L134 314L160 310L186 314L212 306L244 308L274 302L160 206Z" fill="url(#pineMid)" fill-opacity="0.82"/>

        <!-- TẦNG 4 -->
        <path d="M160 158L44 256L68 254L60 265L92 262L90 272L124 267L128 274L160 270L192 274L196 267L230 272L228 262L260 265L252 254L276 256L160 158Z" fill="url(#pineDeep)"/>
        <path d="M160 162L62 250L92 255L124 253L160 260L196 253L228 255L258 250L160 162Z" fill="url(#pineMid)" fill-opacity="0.86"/>

        <!-- TẦNG 3 -->
        <path d="M160 114L64 202L86 200L80 210L110 207L110 216L138 212L160 217L182 212L210 216L210 207L240 210L234 200L256 202L160 114Z" fill="url(#pineDeep)"/>
        <path d="M160 118L80 197L110 201L136 199L160 205L184 199L210 201L240 197L160 118Z" fill="url(#pineTop)" fill-opacity="0.72"/>

        <!-- TẦNG 2 -->
        <path d="M160 76L84 152L104 150L100 159L126 157L128 164L160 161L192 164L194 157L220 159L216 150L236 152L160 76Z" fill="url(#pineDeep)"/>
        <path d="M160 80L98 147L124 151L160 154L196 151L222 147L160 80Z" fill="url(#pineTop)" fill-opacity="0.82"/>

        <!-- TẦNG 1 (Ngọn cây) -->
        <path d="M160 40L108 112L126 110L124 118L146 116L160 121L174 116L196 118L194 110L212 112L160 40Z" fill="url(#pineDeep)"/>
        <path d="M160 44L118 106L142 110L160 113L178 110L202 106L160 44Z" fill="url(#pineTop)" fill-opacity="0.9"/>

        <!-- Dây đèn vàng ấm quấn quanh các tầng -->
        <path d="M122 106C146 120 174 120 198 106" stroke="#F8DE88" stroke-width="2.4" stroke-linecap="round" stroke-opacity="0.92"/>
        <path d="M98 148C136 168 184 168 222 148" stroke="#F8DE88" stroke-width="2.6" stroke-linecap="round" stroke-opacity="0.92"/>
        <path d="M76 198C128 222 192 222 244 198" stroke="#F8DE88" stroke-width="2.8" stroke-linecap="round" stroke-opacity="0.92"/>
        <path d="M56 250C120 278 200 278 264 250" stroke="#F8DE88" stroke-width="3" stroke-linecap="round" stroke-opacity="0.92"/>
        <path d="M38 304C112 334 208 334 282 304" stroke="#F8DE88" stroke-width="3.2" stroke-linecap="round" stroke-opacity="0.92"/>

        <!-- Đèn nhỏ lấp lánh dọc dây -->
        <circle cx="144" cy="115" r="3.5" fill="#FFF7C8" class="tree-light"/>
        <circle cx="176" cy="115" r="3.5" fill="#FF7D6E" class="tree-light tree-light-delay-2"/>
        <circle cx="128" cy="160" r="3.8" fill="#FFF7C8" class="tree-light tree-light-delay-1"/>
        <circle cx="160" cy="163" r="3.8" fill="#E5C158" class="tree-light tree-light-delay-3"/>
        <circle cx="192" cy="160" r="3.8" fill="#FF7D6E" class="tree-light"/>
        <circle cx="108" cy="212" r="4.2" fill="#E5C158" class="tree-light tree-light-delay-2"/>
        <circle cx="160" cy="217" r="4.2" fill="#FFF7C8" class="tree-light tree-light-delay-1"/>
        <circle cx="212" cy="212" r="4.2" fill="#FF7D6E" class="tree-light tree-light-delay-3"/>
        <circle cx="94" cy="264" r="4.5" fill="#FFF7C8" class="tree-light"/>
        <circle cx="160" cy="270" r="4.5" fill="#E5C158" class="tree-light tree-light-delay-2"/>
        <circle cx="226" cy="264" r="4.5" fill="#FF7D6E" class="tree-light tree-light-delay-1"/>
        <circle cx="88" cy="316" r="4.6" fill="#E5C158" class="tree-light tree-light-delay-3"/>
        <circle cx="160" cy="322" r="4.6" fill="#FFF7C8" class="tree-light tree-light-delay-1"/>
        <circle cx="232" cy="316" r="4.6" fill="#FF7D6E" class="tree-light tree-light-delay-2"/>

        ${extraLights}
        ${tier3Sparkles}

        <!-- Ngôi sao vàng rực rỡ trên đỉnh -->
        <g class="tree-star">
          <path d="M160 6L168.5 24.5L188.8 27L173.8 41L177.8 61L160 51.2L142.2 61L146.2 41L131.2 27L151.5 24.5L160 6Z" fill="#E5C158"/>
          <path d="M160 12L166 25L180.5 26.8L169.8 36.6L172.6 50.8L160 44L147.4 50.8L150.2 36.6L139.5 26.8L154 25L160 12Z" fill="#FFF9D6"/>
        </g>

        <!-- Quả châu nền đỏ, vàng, trắng có móc vàng & điểm sáng -->
        <g>
          <rect x="145.5" y="84" width="5" height="3.5" rx="1" fill="#E5C158"/>
          <circle cx="148" cy="94" r="7" fill="url(#baubleRed)"/>
          <circle cx="145.5" cy="91.5" r="2" fill="#FFFFFF" fill-opacity="0.75"/>

          <rect x="193.5" y="176" width="5" height="3.5" rx="1" fill="#E5C158"/>
          <circle cx="196" cy="186" r="7.5" fill="url(#baubleGold)"/>
          <circle cx="193.5" cy="183.5" r="2.2" fill="#FFFFFF" fill-opacity="0.8"/>

          <rect x="115.5" y="226" width="5" height="3.5" rx="1" fill="#E5C158"/>
          <circle cx="118" cy="237" r="8" fill="url(#baubleRed)"/>
          <circle cx="115" cy="234" r="2.4" fill="#FFFFFF" fill-opacity="0.75"/>

          <rect x="219.5" y="266" width="5" height="3.5" rx="1" fill="#E5C158"/>
          <circle cx="222" cy="277" r="8" fill="url(#baubleGold)"/>
          <circle cx="219" cy="274" r="2.4" fill="#FFFFFF" fill-opacity="0.8"/>

          <rect x="93.5" y="276" width="5" height="3.5" rx="1" fill="#E5C158"/>
          <circle cx="96" cy="287" r="7.5" fill="url(#baubleWhite)"/>
          <circle cx="93.5" cy="284.5" r="2.2" fill="#FFFFFF" fill-opacity="0.9"/>
        </g>

        <!-- Hộp quà chi tiết có nắp & nơ xếp dưới gốc cây -->
        <g>
          <!-- Hộp quà đỏ lớn bên trái -->
          <rect x="44" y="325" width="46" height="34" rx="3.5" fill="#C93B2B"/>
          <rect x="41" y="320" width="52" height="7" rx="2" fill="#DF4837"/>
          <rect x="63" y="320" width="8" height="39" fill="#E5C158"/>
          <rect x="44" y="339" width="46" height="6.5" fill="#E5C158"/>
          <path d="M58 320C58 312 67 312 67 320C67 312 76 312 76 320" stroke="#E5C158" stroke-width="3" fill="none"/>

          <!-- Hộp quà vàng vừa bên trái -->
          <rect x="86" y="337" width="32" height="23" rx="3" fill="#E5C158"/>
          <rect x="84" y="333" width="36" height="6" rx="2" fill="#F3D67A"/>
          <rect x="99" y="333" width="6" height="27" fill="#C93B2B"/>
          <rect x="86" y="346" width="32" height="5" fill="#C93B2B"/>
          <path d="M95 333C95 327 102 327 102 333C102 327 109 327 109 333" stroke="#C93B2B" stroke-width="2.4" fill="none"/>

          <!-- Hộp quà đỏ/trắng bên phải -->
          <rect x="232" y="329" width="42" height="30" rx="3.5" fill="#D42F22"/>
          <rect x="229" y="324" width="48" height="7" rx="2" fill="#E64133"/>
          <rect x="250" y="324" width="6.5" height="35" fill="#F8F7F2"/>
          <rect x="232" y="341" width="42" height="6" fill="#F8F7F2"/>
          <path d="M245 324C245 317 253 317 253 324C253 317 261 317 261 324" stroke="#F8F7F2" stroke-width="2.6" fill="none"/>
        </g>

        ${extraGifts}
      </svg>
    `;
  }

  window.BrightChessChristmasTree = {
    renderTreeSvg,
    getGrowthTier
  };
})();
