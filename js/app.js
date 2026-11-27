/* ==========================================================================
   TRUNG TÂM CỜ VUA BRIGHT CHESS - MAIN APPLICATION LOGIC
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const data = window.BRIGHT_CHESS_DATA;

  /* ------------------------------------------------------------------------
     1. KHỞI TẠO ICONS & CHẾ ĐỘ SÁNG / TỐI (DARK MODE)
     ------------------------------------------------------------------------ */
  const refreshIcons = () => {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  };

  const htmlEl = document.documentElement;
  const themeToggleBtns = document.querySelectorAll("[data-theme-toggle]");

  const applyTheme = (isDark) => {
    if (isDark) {
      htmlEl.classList.add("dark");
      localStorage.setItem("brightchess_theme", "dark");
    } else {
      htmlEl.classList.remove("dark");
      localStorage.setItem("brightchess_theme", "light");
    }
    themeToggleBtns.forEach((btn) => {
      const sunIcon = btn.querySelector(".icon-sun");
      const moonIcon = btn.querySelector(".icon-moon");
      const labelEl = btn.querySelector(".theme-label");
      if (sunIcon && moonIcon) {
        sunIcon.classList.toggle("hidden", !isDark);
        moonIcon.classList.toggle("hidden", isDark);
      }
      if (labelEl) {
        labelEl.textContent = isDark ? "Giao diện sáng" : "Giao diện tối";
      }
    });
  };

  const savedTheme = localStorage.getItem("brightchess_theme");
  applyTheme(savedTheme === "dark");

  themeToggleBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const isCurrentlyDark = htmlEl.classList.contains("dark");
      applyTheme(!isCurrentlyDark);
    });
  });

  /* ------------------------------------------------------------------------
     2. KIỂM TRA CẤU HÌNH BẬT/TẮT BẢNG XẾP HẠNG & TIN TỨC (FEATURE FLAG)
     ------------------------------------------------------------------------ */
  const isLeaderboardEnabled = Boolean(
    data && data.features && data.features.enableLeaderboardAndNews
  );
  const leaderboardNavItems = document.querySelectorAll("[data-nav-leaderboard]");
  leaderboardNavItems.forEach((item) => {
    if (isLeaderboardEnabled) {
      item.classList.remove("hidden");
      if (item.classList.contains("mobile-nav-link")) {
        item.classList.add("flex");
      }
    } else {
      item.classList.add("hidden");
      item.classList.remove("flex");
    }
  });

  /* ------------------------------------------------------------------------
     3. MENU DI ĐỘNG & HỆ THỐNG CHUYỂN TRANG (MULTI-VIEW NAVIGATION)
     Trang chủ hiển thị: Hero (#trang-chu) + Về chúng tôi (#ve-chung-toi) + Footer.
     Các mục: Khóa học (#khoa-hoc), Huấn luyện viên (#huan-luyen-vien),
     Đăng ký (#dang-ky), Liên hệ (#lien-he) hiển thị riêng khi người dùng chọn.
     (Mục #bang-xep-hang tạm ẩn theo cấu hình enableLeaderboardAndNews = false)
     ------------------------------------------------------------------------ */
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenuDrawer = document.getElementById("mobile-menu-drawer");
  const mobileMenuCloseBtn = document.getElementById("mobile-menu-close");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

  const toggleMobileMenu = (forceOpen) => {
    if (!mobileMenuDrawer) return;
    const isOpen =
      typeof forceOpen === "boolean"
        ? forceOpen
        : mobileMenuDrawer.classList.contains("hidden");
    mobileMenuDrawer.classList.toggle("hidden", !isOpen);
    document.body.classList.toggle("overflow-hidden", isOpen);
    if (mobileMenuBtn) {
      mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    }
    if (isOpen) {
      refreshIcons();
    }
  };

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      toggleMobileMenu();
    });
  }
  if (mobileMenuCloseBtn) {
    mobileMenuCloseBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      toggleMobileMenu(false);
    });
  }
  if (mobileMenuDrawer) {
    mobileMenuDrawer.addEventListener("click", (e) => {
      if (e.target === mobileMenuDrawer) {
        toggleMobileMenu(false);
      }
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileMenuDrawer && !mobileMenuDrawer.classList.contains("hidden")) {
      toggleMobileMenu(false);
    }
  });
  mobileNavLinks.forEach((link) => {
    link.addEventListener("click", () => toggleMobileMenu(false));
  });

  const pageSections = document.querySelectorAll("section[data-page-section]");
  const desktopNavLinks = document.querySelectorAll(".desktop-nav-link");
  let currentActiveView = "home";

  const highlightNavLink = (targetHash) => {
    desktopNavLinks.forEach((link) => {
      const href = link.getAttribute("href");
      const isMatch = href === targetHash;
      link.classList.toggle("text-[#E5C158]", isMatch);
      link.classList.toggle("font-bold", isMatch);
      link.classList.toggle("after:scale-x-100", isMatch);
      link.classList.toggle("after:scale-x-0", !isMatch);
    });
  };

  const navigateToTarget = (rawHash, updateHistory = true) => {
    let hash = rawHash && rawHash.startsWith("#") ? rawHash : "#trang-chu";
    let targetId = hash.slice(1);

    // Chặn truy cập trực tiếp vào #bang-xep-hang khi tính năng đang tạm ẩn
    if (targetId === "bang-xep-hang" && !isLeaderboardEnabled) {
      hash = "#trang-chu";
      targetId = "trang-chu";
      if (history.replaceState) {
        history.replaceState(null, "", "#trang-chu");
      }
    }

    const standaloneViews = [
      "khoa-hoc",
      "huan-luyen-vien",
      ...(isLeaderboardEnabled ? ["bang-xep-hang"] : []),
      "dang-ky",
      "lien-he"
    ];

    const targetView = standaloneViews.includes(targetId) ? targetId : "home";
    currentActiveView = targetView;

    pageSections.forEach((sec) => {
      const secView = sec.getAttribute("data-page-section");
      const shouldShow = secView === targetView;
      sec.classList.toggle("hidden", !shouldShow);
      if (shouldShow) {
        sec.querySelectorAll(".reveal-on-scroll").forEach((el) => {
          el.classList.add("revealed");
        });
      }
    });

    if (updateHistory && history.pushState) {
      history.pushState(null, "", hash);
    }

    if (targetView === "home") {
      if (targetId === "ve-chung-toi") {
        highlightNavLink("#ve-chung-toi");
        const aboutEl = document.getElementById("ve-chung-toi");
        if (aboutEl) {
          setTimeout(() => {
            aboutEl.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 30);
        }
      } else {
        highlightNavLink("#trang-chu");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } else {
      highlightNavLink(hash);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    refreshIcons();
  };

  // Bắt sự kiện click vào tất cả các liên kết nội bộ href="#..."
  document.addEventListener("click", (e) => {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;
    const href = anchor.getAttribute("href");
    if (!href || href === "#") return;
    e.preventDefault();
    toggleMobileMenu(false);

    // Nếu nút bấm có đính kèm gợi ý thông tin LEVEL cho form đăng ký
    const stageHint = anchor.getAttribute("data-select-stage");
    const notesInput = document.getElementById("trial-parent-notes");
    if (stageHint && notesInput && !notesInput.value.trim()) {
      notesInput.value = `Quan tâm lộ trình: ${stageHint}`;
    }

    navigateToTarget(href, true);
  });

  window.addEventListener("popstate", () => {
    navigateToTarget(window.location.hash || "#trang-chu", false);
  });

  const updateActiveNavOnScroll = () => {
    if (currentActiveView !== "home") return;
    const aboutSec = document.getElementById("ve-chung-toi");
    if (!aboutSec) return;
    const scrollPos = window.scrollY + 180;
    if (scrollPos >= aboutSec.offsetTop) {
      highlightNavLink("#ve-chung-toi");
    } else {
      highlightNavLink("#trang-chu");
    }
  };

  window.addEventListener("scroll", updateActiveNavOnScroll, { passive: true });

  if (window.location.hash && window.location.hash !== "#trang-chu") {
    navigateToTarget(window.location.hash, false);
  } else {
    navigateToTarget("#trang-chu", false);
  }

  /* ------------------------------------------------------------------------
     4. LỘ TRÌNH ĐÀO TẠO THEO LEVEL & 4 GIAI ĐOẠN (CHUẨN HÓA HỆ THỐNG LEVEL)
     ------------------------------------------------------------------------ */
  const stageTabsContainer = document.getElementById("roadmap-stage-tabs");
  const levelNodesContainer = document.getElementById("roadmap-level-nodes");
  const stageDetailContainer = document.getElementById("roadmap-stage-detail");

  let activeStageIndex = 0;
  let activeLevelCode = (data && data.roadmapStages && data.roadmapStages[0]?.levels[0]?.code) || "KID 1";

  const allLevels = [];
  if (data && data.roadmapStages) {
    data.roadmapStages.forEach((stage, sIdx) => {
      stage.levels.forEach((lvl) => {
        allLevels.push({
          ...lvl,
          stageIndex: sIdx,
          stageTitle: stage.nodeSubtitle || stage.title,
          stageBadge: stage.badge
        });
      });
    });
  }

  const renderRoadmap = () => {
    if (!stageTabsContainer || !levelNodesContainer || !stageDetailContainer) return;
    const currentStage = data.roadmapStages[activeStageIndex];

    // 1. Render thanh lựa chọn LEVEL (LEVEL 1 -> LEVEL 8, không dùng "CẤP X/10")
    levelNodesContainer.innerHTML = allLevels
      .map((item) => {
        const isCurrentLevel = item.code === activeLevelCode;
        const isInCurrentStage = item.stageIndex === activeStageIndex;
        return `
          <button
            type="button"
            data-level-code="${item.code}"
            data-stage-index="${item.stageIndex}"
            class="level-node-btn relative flex flex-col items-center justify-center px-2.5 py-2.5 rounded-xl border text-center cursor-pointer ${
              isCurrentLevel
                ? "active"
                : isInCurrentStage
                ? "in-active-stage text-[#1F3B25] dark:text-[#F8F7F2]"
                : "bg-white dark:bg-[#202E24] text-[#34463B] dark:text-[#E3EAE4] border-[#24452B]/12 dark:border-white/10 hover:border-[#E5C158]"
            }"
            title="${item.code}: ${item.name}"
          >
            <span class="text-xs sm:text-sm font-extrabold font-heading">${item.code}</span>
            <span class="text-[10px] opacity-80 font-medium mt-0.5 line-clamp-1">${item.stageTitle}</span>
          </button>
        `;
      })
      .join("");

    // 2. Render 4 Tab Lộ trình đào tạo (Vỡ lòng, Cơ bản, Trung cấp, Nâng cao & Thi đấu)
    stageTabsContainer.innerHTML = data.roadmapStages
      .map((stage, idx) => {
        const isActive = idx === activeStageIndex;
        return `
          <button
            type="button"
            data-stage-tab="${idx}"
            class="stage-tab-btn text-left p-4 sm:p-5 rounded-2xl border cursor-pointer flex flex-col justify-between ${
              isActive
                ? "active"
                : "bg-white dark:bg-[#202E24] text-[#1F3B25] dark:text-[#F8F7F2] border-[#24452B]/12 dark:border-white/10 hover:border-[#E5C158]/60"
            }"
          >
            <div>
              <div class="flex items-center justify-between gap-2 mb-2">
                <span class="text-xs font-bold px-2.5 py-1 rounded-lg ${
                  isActive
                    ? "bg-white/15 text-[#E5C158]"
                    : "bg-[#E5C158]/20 text-[#1F3B25] dark:text-[#E5C158]"
                }">
                  ${stage.badge}
                </span>
                <span class="text-xs font-bold ${
                  isActive ? "text-[#E5C158]" : "text-[#5C6F63] dark:text-[#B6C4B9]"
                }">
                  0${idx + 1}
                </span>
              </div>
              <h3 class="text-lg sm:text-xl font-extrabold font-heading tracking-tight">
                ${stage.title}
              </h3>
              <p class="text-xs mt-1 ${
                isActive
                  ? "text-[#E3EAE4]"
                  : "text-[#5C6F63] dark:text-[#B6C4B9]"
              }">
                ${stage.ageRecommendation}
              </p>
            </div>
            <div class="mt-3 pt-2.5 border-t ${
              isActive
                ? "border-white/15 text-[#E5C158]"
                : "border-[#24452B]/10 dark:border-white/10 text-[#24452B] dark:text-[#68B678]"
            } flex items-center justify-between text-xs font-bold">
              <span>Xem chương trình &amp; chuẩn đầu ra</span>
              <span>→</span>
            </div>
          </button>
        `;
      })
      .join("");

    // 3. Render Khung Chi tiết & Chuẩn đầu ra theo từng LEVEL
    stageDetailContainer.innerHTML = `
      <div class="academy-card p-6 sm:p-8 lg:p-10 border border-[#24452B]/12 dark:border-[#E5C158]/25">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <!-- Cột Trái: Chương trình học và kỹ năng cần đạt -->
          <div class="lg:col-span-7 space-y-5">
            <div class="flex flex-wrap items-center gap-2.5">
              <span class="px-3.5 py-1.5 rounded-full bg-[#24452B] text-[#E5C158] font-bold text-xs sm:text-sm">
                ${currentStage.title} (${currentStage.badge})
              </span>
              <span class="px-3.5 py-1.5 rounded-full bg-[#E5C158]/20 text-[#1F3B25] dark:text-[#E5C158] font-bold text-xs sm:text-sm">
                ${currentStage.ageRecommendation}
              </span>
            </div>

            <h3 class="text-2xl sm:text-3xl font-extrabold font-heading text-[#1F3B25] dark:text-[#F8F7F2] leading-tight">
              ${currentStage.summary}
            </h3>

            <p class="text-sm sm:text-base text-[#34463B] dark:text-[#E3EAE4] leading-relaxed">
              ${currentStage.description}
            </p>

            <div class="pt-2">
              <h4 class="text-sm sm:text-base font-bold font-heading text-[#1F3B25] dark:text-[#E5C158] mb-3 flex items-center gap-2">
                <i data-lucide="award" class="w-5 h-5 text-[#D95D43]"></i>
                <span>Chương trình học và kỹ năng cần đạt (${currentStage.title}):</span>
              </h4>
              <ul class="space-y-2.5">
                ${currentStage.outcomes
                  .map(
                    (outcome) => `
                  <li class="flex items-start gap-3 text-sm sm:text-base text-[#34463B] dark:text-[#E3EAE4]">
                    <span class="w-5 h-5 rounded-full bg-[#3D7A49]/15 text-[#24452B] dark:text-[#68B678] flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">✓</span>
                    <span>${outcome}</span>
                  </li>
                `
                  )
                  .join("")}
              </ul>
            </div>

            <div class="pt-4 flex flex-wrap items-center gap-4">
              <a
                href="#dang-ky"
                data-select-stage="${currentStage.title} (${currentStage.badge})"
                class="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#D95D43] hover:bg-[#B84230] text-[#F8F7F2] font-bold text-sm sm:text-base shadow-md shadow-[#D95D43]/15 transition cursor-pointer"
              >
                <span>Đăng ký học thử &amp; kiểm tra trình độ (${currentStage.ctaCode || currentStage.badge})</span>
                <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </a>
              <span class="text-xs sm:text-sm font-semibold text-[#5C6F63] dark:text-[#B6C4B9]">
                ⏱️ Thời lượng: <strong>${currentStage.duration}</strong>
              </span>
            </div>
          </div>

          <!-- Cột Phải: Chuẩn đầu ra theo từng LEVEL (Đã loại bỏ nhãn "24 buổi (3 tháng)") -->
          <div class="lg:col-span-5 space-y-4">
            <div class="p-4 rounded-xl bg-[#24452B] text-[#F8F7F2] flex items-center justify-between">
              <div>
                <p class="text-xs uppercase tracking-wider text-[#E5C158] font-bold">Lộ trình đào tạo theo LEVEL</p>
                <h4 class="text-lg font-extrabold font-heading">${
                  currentStage.ctaCode
                    ? `Chuẩn đầu ra theo chương trình ${currentStage.ctaCode}`
                    : `Chuẩn đầu ra theo từng LEVEL (${currentStage.badge})`
                }</h4>
              </div>
              <span class="px-3 py-1 rounded-lg bg-white/10 text-[#E5C158] font-bold text-xs shrink-0">
                Chuẩn FIDE
              </span>
            </div>

            <div class="space-y-3.5">
              ${currentStage.levels
                .map((lvl) => {
                  const isHighlighted = lvl.code === activeLevelCode;
                  return `
                  <div
                    data-card-level="${lvl.code}"
                    class="p-4 sm:p-5 rounded-2xl border transition cursor-pointer ${
                      isHighlighted
                        ? "bg-[#E5C158]/12 dark:bg-[#E5C158]/10 border-[#E5C158] shadow-sm"
                        : "bg-[#FAF9F5] dark:bg-[#18221B] border-[#24452B]/10 dark:border-white/10 hover:border-[#E5C158]/60"
                    }"
                  >
                    <div class="flex items-center justify-between gap-2 mb-2">
                      <span class="px-3 py-1 rounded-lg font-bold text-xs sm:text-sm ${
                        isHighlighted
                          ? "bg-[#24452B] text-[#E5C158]"
                          : "bg-[#24452B]/10 dark:bg-white/10 text-[#24452B] dark:text-[#E5C158]"
                      }">
                        ${lvl.code}
                      </span>
                      <span class="text-xs font-semibold text-[#3D7A49] dark:text-[#68B678]">
                        ${currentStage.title}
                      </span>
                    </div>
                    <h5 class="text-base sm:text-lg font-bold font-heading text-[#1F3B25] dark:text-[#F8F7F2] mb-1.5">
                      ${lvl.name}
                    </h5>
                    <p class="text-xs sm:text-sm text-[#34463B] dark:text-[#E3EAE4] leading-relaxed mb-2.5">
                      <strong>Nội dung học:</strong> ${lvl.focus}
                    </p>
                    <div class="pt-2.5 border-t border-[#24452B]/10 dark:border-white/10 text-xs text-[#24452B] dark:text-[#E5C158]">
                      <strong>Chuẩn đầu ra:</strong> ${lvl.outputStandard}
                    </div>
                  </div>
                `;
                })
                .join("")}
            </div>
          </div>
        </div>
      </div>
    `;

    // Sự kiện chọn Tab Giai đoạn
    stageTabsContainer.querySelectorAll("[data-stage-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.getAttribute("data-stage-tab"), 10);
        activeStageIndex = idx;
        activeLevelCode = data.roadmapStages[idx].levels[0].code;
        renderRoadmap();
      });
    });

    // Sự kiện chọn từng nút LEVEL trên thanh ngang
    levelNodesContainer.querySelectorAll("[data-level-code]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const code = btn.getAttribute("data-level-code");
        const sIdx = parseInt(btn.getAttribute("data-stage-index"), 10);
        activeStageIndex = sIdx;
        activeLevelCode = code;
        renderRoadmap();
      });
    });

    // Sự kiện chọn từng thẻ LEVEL bên phải
    stageDetailContainer.querySelectorAll("[data-card-level]").forEach((card) => {
      card.addEventListener("click", () => {
        activeLevelCode = card.getAttribute("data-card-level");
        renderRoadmap();
      });
    });

    refreshIcons();
  };

  renderRoadmap();

  /* ------------------------------------------------------------------------
     5. BỘ LỌC LỰA CHỌN KHÓA HỌC THEO 2 TIÊU CHÍ ĐỘC LẬP
        (Tiêu chí 1: Độ tuổi của học viên + Tiêu chí 2: Mức độ hiểu biết hiện tại)
     ------------------------------------------------------------------------ */
  const advisorAgeContainer = document.getElementById("advisor-age-options");
  const advisorKnowledgeContainer = document.getElementById("advisor-knowledge-options");
  const advisorResultBox = document.getElementById("advisor-result-box");

  let selectedAgeId = "age-4-6";
  let selectedKnowledgeId = "know-none";

  const getStageIndexById = (stageId) => {
    const idx = data.roadmapStages?.findIndex((s) => s.id === stageId);
    return idx !== undefined && idx >= 0 ? idx : 0;
  };

  const computeRecommendation = (ageId, knowledgeId) => {
    const ageObj =
      data.courseAdvisor?.ageGroups.find((a) => a.id === ageId) ||
      { label: "Từ 4 – 6 tuổi" };
    const knowObj =
      data.courseAdvisor?.knowledgeLevels.find((k) => k.id === knowledgeId) ||
      { label: "Chưa biết chơi cờ vua" };

    // Xác định Giai đoạn và LEVEL phù hợp dựa trên tổ hợp Độ tuổi + Mức độ hiểu biết
    if (knowledgeId === "know-none") {
      if (ageId === "age-4-6") {
        return {
          stageIndex: getStageIndexById("stage-1"),
          levelCode: "LEVEL 1",
          recommendedRange: "LEVEL 1",
          stageName: "Vỡ lòng",
          ageLabel: ageObj.label,
          knowledgeLabel: knowObj.label,
          reason:
            "Học viên từ 4 – 6 tuổi chưa biết chơi cờ sẽ bắt đầu từ LEVEL 1 để làm quen bàn cờ 64 ô, nhận diện quân cờ và cách đi quân qua phương pháp trực quan, sinh động."
        };
      }
      return {
        stageIndex: getStageIndexById("stage-1"),
        levelCode: "LEVEL 1",
        recommendedRange: "LEVEL 1 – LEVEL 2",
        stageName: "Vỡ lòng (tăng tốc theo độ tuổi)",
        ageLabel: ageObj.label,
        knowledgeLabel: knowObj.label,
        reason: `Học viên (${ageObj.label.toLowerCase()}) chưa biết chơi cờ sẽ khởi đầu từ LEVEL 1 – LEVEL 2 để nắm chắc luật đi quân và các luật đặc biệt, sau đó nhanh chóng chuyển tiếp lên khối Cơ bản (LEVEL 3).`
      };
    }

    if (knowledgeId === "know-basic-rules") {
      if (ageId === "age-4-6") {
        return {
          stageIndex: getStageIndexById("stage-1"),
          levelCode: "LEVEL 2",
          recommendedRange: "LEVEL 2",
          stageName: "Vỡ lòng",
          ageLabel: ageObj.label,
          knowledgeLabel: knowObj.label,
          reason:
            "Học viên từ 4 – 6 tuổi đã biết cách đi quân cơ bản sẽ phù hợp với LEVEL 2 để hoàn thiện các luật đặc biệt (nhập thành, phong cấp, bắt Tốt qua đường) và chiếu hết căn bản."
        };
      }
      return {
        stageIndex: getStageIndexById("stage-2"),
        levelCode: "LEVEL 3",
        recommendedRange: "LEVEL 3",
        stageName: "Cơ bản",
        ageLabel: ageObj.label,
        knowledgeLabel: knowObj.label,
        reason: `Học viên (${ageObj.label.toLowerCase()}) đã biết cách đi quân cơ bản sẽ phù hợp với LEVEL 3 để học nguyên tắc khai cuộc, giá trị điểm số quân cờ và luật thi đấu quốc tế FIDE.`
      };
    }

    if (knowledgeId === "know-foundation") {
      if (ageId === "age-4-6" || ageId === "age-6-9") {
        return {
          stageIndex: getStageIndexById("stage-2"),
          levelCode: "LEVEL 4",
          recommendedRange: "LEVEL 4 – LEVEL 5",
          stageName: "Cơ bản / Chuyển tiếp Trung cấp",
          ageLabel: ageObj.label,
          knowledgeLabel: knowObj.label,
          reason:
            "Học viên đã chơi được ván cờ hoàn chỉnh sẽ phù hợp với LEVEL 4 (hoặc kiểm tra đầu vào lên LEVEL 5) để rèn các đòn phối hợp chiến thuật nền tảng và kỹ năng tàn cuộc cơ bản."
        };
      }
      return {
        stageIndex: getStageIndexById("stage-3"),
        levelCode: "LEVEL 5",
        recommendedRange: "LEVEL 5 – LEVEL 6",
        stageName: "Trung cấp",
        ageLabel: ageObj.label,
        knowledgeLabel: knowObj.label,
        reason: `Học viên (${ageObj.label.toLowerCase()}) đã có kiến thức nền tảng sẽ phù hợp với LEVEL 5 – LEVEL 6 để rèn luyện hệ thống đòn chiến thuật trung cuộc, kỹ năng tính toán nước đi và lập kế hoạch.`
      };
    }

    // knowledgeId === "know-experienced"
    if (ageId === "age-4-6" || ageId === "age-6-9") {
      return {
        stageIndex: getStageIndexById("stage-3"),
        levelCode: "LEVEL 6",
        recommendedRange: "LEVEL 6 – LEVEL 7",
        stageName: "Trung cấp & Định hướng thi đấu",
        ageLabel: ageObj.label,
        knowledgeLabel: knowObj.label,
        reason:
          "Học viên nhỏ tuổi đã có kinh nghiệm chơi và nắm vững cơ bản sẽ phù hợp với LEVEL 6 (hoặc LEVEL 7 sau khi kiểm tra trình độ 1-1) để nâng cao tư duy chiến lược và kỹ năng thực chiến."
      };
    }

    return {
      stageIndex: getStageIndexById("stage-4"),
      levelCode: "LEVEL 7",
      recommendedRange: "LEVEL 7 – LEVEL 8",
      stageName: "Nâng cao & Thi đấu",
      ageLabel: ageObj.label,
      knowledgeLabel: knowObj.label,
      reason: `Học viên (${ageObj.label.toLowerCase()}) đã có kinh nghiệm chơi sẽ phù hợp với LEVEL 7 – LEVEL 8 để xây dựng hệ thống khai cuộc cá nhân hóa, phân tích ván đấu chuyên sâu và rèn bản lĩnh thi đấu giải.`
    };
  };

  const renderCourseAdvisor = (syncRoadmap = false) => {
    if (
      !advisorAgeContainer ||
      !advisorKnowledgeContainer ||
      !advisorResultBox ||
      !data.courseAdvisor
    ) {
      return;
    }

    const agePieceIcons = {
      "age-4-6": "♙",
      "age-6-9": "♘",
      "age-9-12": "♗",
      "age-12-plus": "♕"
    };

    // 1. Render nút chọn Độ tuổi
    advisorAgeContainer.innerHTML = data.courseAdvisor.ageGroups
      .map((age) => {
        const active = age.id === selectedAgeId;
        const piece = agePieceIcons[age.id] || "♟";
        return `
          <button
            type="button"
            data-pick-age="${age.id}"
            class="group px-3 py-3 rounded-xl border text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer text-center flex flex-col items-center gap-1 ${
              active
                ? "bg-[#24452B] text-[#E5C158] border-[#E5C158] shadow-md -translate-y-0.5 ring-2 ring-[#E5C158]/30"
                : "bg-white dark:bg-[#202E24] text-[#1F3B25] dark:text-[#F8F7F2] border-[#24452B]/15 dark:border-white/15 hover:border-[#E5C158] hover:-translate-y-0.5"
            }"
          >
            <span class="text-lg leading-none ${
              active ? "text-[#E5C158]" : "text-[#24452B]/70 dark:text-[#E5C158]/80 group-hover:scale-110 transition-transform"
            }" aria-hidden="true">${piece}</span>
            <span>${age.label}</span>
          </button>
        `;
      })
      .join("");

    // 2. Render nút chọn Mức độ hiểu biết hiện tại
    advisorKnowledgeContainer.innerHTML = data.courseAdvisor.knowledgeLevels
      .map((know) => {
        const active = know.id === selectedKnowledgeId;
        return `
          <button
            type="button"
            data-pick-knowledge="${know.id}"
            class="p-3.5 rounded-xl border text-left transition-all duration-200 cursor-pointer flex items-start gap-2.5 ${
              active
                ? "bg-[#24452B] text-[#F8F7F2] border-[#E5C158] shadow-md ring-2 ring-[#E5C158]/25"
                : "bg-white dark:bg-[#202E24] text-[#1F3B25] dark:text-[#F8F7F2] border-[#24452B]/15 dark:border-white/15 hover:border-[#E5C158] hover:bg-[#FAF9F5] dark:hover:bg-[#25362A]"
            }"
          >
            <span class="w-5 h-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold ${
              active
                ? "border-[#E5C158] bg-[#E5C158] text-[#1F3B25]"
                : "border-[#5C6F63]/60"
            }">
              ${active ? "✓" : ""}
            </span>
            <div>
              <span class="block text-xs sm:text-sm font-bold leading-snug ${
                active ? "text-[#E5C158]" : ""
              }">
                ${know.label}
              </span>
              <span class="block text-xs mt-1 leading-relaxed ${
                active ? "text-[#E3EAE4]/90" : "text-[#5C6F63] dark:text-[#B6C4B9]"
              }">
                ${know.shortDesc}
              </span>
            </div>
          </button>
        `;
      })
      .join("");

    // 3. Tính toán và hiển thị kết quả gợi ý
    const rec = computeRecommendation(selectedAgeId, selectedKnowledgeId);
    const levelNumberMatch = rec.levelCode.match(/\d+/);
    const activeLvlNum = levelNumberMatch ? parseInt(levelNumberMatch[0], 10) : 1;

    const progressBars = [1, 2, 3, 4, 5, 6, 7, 8]
      .map((n) => {
        const isCurrent = n === activeLvlNum;
        const isPassed = n < activeLvlNum;
        return `
          <div class="flex-1 flex flex-col items-center gap-1">
            <div class="w-full h-2 rounded-full transition-all ${
              isCurrent
                ? "bg-[#E5C158] shadow-sm shadow-[#E5C158]/50"
                : isPassed
                ? "bg-[#68B678]/80"
                : "bg-white/15"
            }"></div>
            <span class="text-[11px] font-bold ${
              isCurrent ? "text-[#E5C158]" : "text-[#E3EAE4]/60"
            }">L${n}</span>
          </div>
        `;
      })
      .join("");

    advisorResultBox.innerHTML = `
      <div class="relative overflow-hidden w-full p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-[#274A2E] via-[#24452B] to-[#1A3420] text-[#F8F7F2] border border-[#E5C158]/50 shadow-lg flex flex-col justify-between space-y-4">
        <div class="absolute -right-5 -bottom-6 text-[130px] text-white/[0.04] select-none pointer-events-none" aria-hidden="true">♛</div>

        <div class="relative space-y-3.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E5C158] text-[#1F3B25] text-xs font-extrabold">
              <span>✦</span>
              <span>Kết quả gợi ý lộ trình</span>
            </span>
            <span class="px-2.5 py-1 rounded-lg bg-white/10 text-xs text-[#E3EAE4] font-semibold">
              ${rec.ageLabel}
            </span>
          </div>

          <div>
            <p class="text-xs text-[#E5C158] font-bold uppercase tracking-wider">
              ${rec.stageName}
            </p>
            <h4 class="text-xl sm:text-2xl font-extrabold font-heading text-[#F8F7F2] mt-1">
              Khuyến nghị: <span class="text-[#E5C158]">${rec.recommendedRange}</span>
            </h4>
          </div>

          <!-- Thước đo tiến trình LEVEL trực quan -->
          <div class="p-3 rounded-xl bg-black/20 border border-white/10">
            <div class="flex items-center gap-1.5">
              ${progressBars}
            </div>
          </div>

          <p class="text-sm text-[#E3EAE4] leading-relaxed">
            ${rec.reason}
          </p>
        </div>

        <div class="relative pt-3 border-t border-white/15 flex flex-col sm:flex-row gap-2.5">
          <button
            type="button"
            id="advisor-scroll-to-detail"
            class="flex-1 py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-[#E5C158] border border-[#E5C158]/45 font-bold text-sm transition cursor-pointer"
          >
            Xem chi tiết ${rec.levelCode} ↓
          </button>
          <a
            href="#dang-ky"
            data-select-stage="${rec.recommendedRange} (${rec.ageLabel})"
            class="flex-1 py-2.5 px-4 rounded-xl bg-[#D95D43] hover:bg-[#B84230] text-[#F8F7F2] font-bold text-sm text-center shadow-sm transition"
          >
            Đăng ký kiểm tra trình độ →
          </a>
        </div>
      </div>
    `;

    if (syncRoadmap) {
      activeStageIndex = rec.stageIndex;
      activeLevelCode = rec.levelCode;
      renderRoadmap();
    }

    // Gắn sự kiện click cho các lựa chọn Độ tuổi
    advisorAgeContainer.querySelectorAll("[data-pick-age]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedAgeId = btn.getAttribute("data-pick-age");
        renderCourseAdvisor(true);
      });
    });

    // Gắn sự kiện click cho các lựa chọn Mức độ hiểu biết
    advisorKnowledgeContainer
      .querySelectorAll("[data-pick-knowledge]")
      .forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedKnowledgeId = btn.getAttribute("data-pick-knowledge");
          renderCourseAdvisor(true);
        });
      });

    // Nút cuộn xuống khung chi tiết LEVEL
    const scrollDetailBtn = document.getElementById("advisor-scroll-to-detail");
    if (scrollDetailBtn && stageDetailContainer) {
      scrollDetailBtn.addEventListener("click", () => {
        activeStageIndex = rec.stageIndex;
        activeLevelCode = rec.levelCode;
        renderRoadmap();
        stageDetailContainer.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    }
  };

  renderCourseAdvisor(false);

  /* ------------------------------------------------------------------------
     6. RENDER LỊCH HỌC TRONG TUẦN (KHU VỰC A) & LỊCH HỌC CUỐI TUẦN (KHU VỰC B)
     ------------------------------------------------------------------------ */
  const weekdayGrid = document.getElementById("weekday-schedule-grid");
  const weekendGrid = document.getElementById("weekend-schedule-grid");
  const weekdayBlock = document.getElementById("weekday-schedule-block");
  const weekendBlock = document.getElementById("weekend-schedule-block");
  const scheduleTabBtns = document.querySelectorAll("[data-schedule-tab]");
  const formParentNotes = document.getElementById("trial-parent-notes");

  const selectTimeSlotAndNavigate = (slotValue) => {
    navigateToTarget("#dang-ky", true);
    if (formParentNotes && slotValue) {
      const currentVal = formParentNotes.value.trim();
      const slotNote = `Đăng ký lịch học thử: ${slotValue}`;
      if (!currentVal) {
        formParentNotes.value = slotNote;
      } else if (!currentVal.includes(slotValue)) {
        formParentNotes.value = `${currentVal} | ${slotNote}`;
      }
      formParentNotes.classList.add("ring-2", "ring-[#E5C158]");
      setTimeout(() => {
        formParentNotes.classList.remove("ring-2", "ring-[#E5C158]");
      }, 2200);
    }
  };

  // A. Render Lịch học trong tuần (Thứ Hai – Thứ Sáu)
  if (weekdayGrid) {
    if (Array.isArray(data.weekdaySchedule) && data.weekdaySchedule.length > 0) {
      weekdayGrid.className = "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5";
      weekdayGrid.innerHTML = data.weekdaySchedule
        .map((item) => `
          <div class="academy-card p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <span class="text-xs font-bold text-[#3D7A49] dark:text-[#68B678]">${item.days}</span>
              <h5 class="text-base font-bold font-heading text-[#1F3B25] dark:text-[#F8F7F2] mt-0.5">${item.shiftName} (${item.duration})</h5>
              <div class="my-3 py-3 px-4 rounded-xl bg-[#24452B] text-[#F8F7F2] text-center">
                <span class="text-xs text-[#E5C158] font-semibold block">Khung giờ học</span>
                <span class="text-xl font-extrabold font-heading">${item.time}</span>
              </div>
              <p class="text-xs sm:text-sm text-[#34463B] dark:text-[#E3EAE4]"><strong>LEVEL:</strong> ${item.classesAvailable}</p>
            </div>
            <button
              type="button"
              data-pick-timeslot="${item.formValue}"
              class="mt-4 w-full py-2.5 px-4 rounded-xl bg-[#24452B] text-[#E5C158] font-bold text-xs sm:text-sm cursor-pointer"
            >
              Đăng ký ca học này
            </button>
          </div>
        `)
        .join("");
    } else {
      const info = data.weekdayScheduleInfo || {};
      weekdayGrid.innerHTML = `
        <div class="academy-card p-6 sm:p-7 border border-[#24452B]/12 dark:border-white/12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div class="space-y-2 max-w-3xl">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3D7A49]/15 text-[#24452B] dark:text-[#68B678] text-xs font-bold">
              <i data-lucide="calendar-clock" class="w-4 h-4"></i>
              <span>${info.statusLabel || "Xếp lớp theo trình độ LEVEL & đăng ký thực tế"}</span>
            </div>
            <h5 class="text-base sm:text-lg font-bold font-heading text-[#1F3B25] dark:text-[#F8F7F2]">
              Các lớp học từ thứ Hai đến thứ Sáu (Trực tiếp &amp; Trực tuyến)
            </h5>
            <p class="text-xs sm:text-sm text-[#34463B] dark:text-[#E3EAE4] leading-relaxed">
              ${info.description || ""}
            </p>
          </div>

          <div class="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            <button
              type="button"
              data-pick-timeslot="${info.formValue || "Lịch trong tuần (Thứ 2 - Thứ 6): Cần tư vấn khung giờ theo LEVEL"}"
              class="py-3 px-5 rounded-xl bg-[#24452B] hover:bg-[#1B3520] text-[#E5C158] font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Đăng ký lịch học trong tuần</span>
              <i data-lucide="arrow-right" class="w-4 h-4"></i>
            </button>
            <a
              href="https://zalo.me/0352562044"
              target="_blank"
              rel="noopener noreferrer"
              class="py-2.5 px-5 rounded-xl border border-[#24452B]/30 dark:border-white/25 text-[#1F3B25] dark:text-[#F8F7F2] hover:border-[#E5C158] font-semibold text-xs sm:text-sm text-center transition"
            >
              Hỏi lịch lớp qua Zalo: 035 256 2044
            </a>
          </div>
        </div>
      `;
    }

    weekdayGrid.querySelectorAll("[data-pick-timeslot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectTimeSlotAndNavigate(btn.getAttribute("data-pick-timeslot"));
      });
    });
  }

  // B. Render Lịch học cuối tuần (Thứ Bảy & Chủ Nhật)
  if (weekendGrid && data.weekendSchedule) {
    weekendGrid.innerHTML = data.weekendSchedule
      .map((item) => {
        const isMorning = item.period.toLowerCase().includes("sáng");
        return `
          <div class="academy-card p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden">
            <div class="absolute top-0 right-0 px-3 py-1 rounded-bl-xl text-[11px] font-bold ${
              item.status.includes("nhiều")
                ? "bg-[#E5C158] text-[#1F3B25]"
                : "bg-[#3D7A49]/15 text-[#24452B] dark:text-[#68B678]"
            }">
              ${item.status}
            </div>

            <div>
              <div class="flex items-center gap-2 mb-3">
                <span class="w-9 h-9 rounded-xl ${
                  isMorning
                    ? "bg-[#E5C158]/20 text-[#24452B] dark:text-[#E5C158]"
                    : "bg-[#D95D43]/15 text-[#D95D43]"
                } flex items-center justify-center font-bold">
                  <i data-lucide="${isMorning ? "sun" : "sunset"}" class="w-5 h-5"></i>
                </span>
                <div>
                  <span class="text-xs font-bold text-[#5C6F63] dark:text-[#B6C4B9]">
                    ${item.period} • ${item.days}
                  </span>
                  <h5 class="text-base font-bold font-heading text-[#1F3B25] dark:text-[#F8F7F2]">
                    ${item.shiftName} (${item.duration})
                  </h5>
                </div>
              </div>

              <div class="my-3 py-3 px-4 rounded-xl bg-[#24452B] text-[#F8F7F2] text-center">
                <span class="text-xs text-[#E5C158] font-semibold block">Khung giờ cố định</span>
                <span class="text-xl sm:text-2xl font-extrabold font-heading tracking-tight text-[#F8F7F2]">
                  ${item.time}
                </span>
              </div>

              <div class="space-y-1.5 text-xs sm:text-sm text-[#34463B] dark:text-[#E3EAE4]">
                <p class="flex items-center gap-2">
                  <i data-lucide="layers" class="w-4 h-4 text-[#D95D43] shrink-0"></i>
                  <span><strong>LEVEL mở lớp:</strong> ${item.classesAvailable}</span>
                </p>
                <p class="flex items-center gap-2">
                  <i data-lucide="monitor-smartphone" class="w-4 h-4 text-[#3D7A49] dark:text-[#68B678] shrink-0"></i>
                  <span><strong>Hình thức:</strong> ${item.mode}</span>
                </p>
              </div>
            </div>

            <button
              type="button"
              data-pick-timeslot="${item.formValue}"
              class="mt-5 w-full py-2.5 px-4 rounded-xl border border-[#24452B]/80 dark:border-[#E5C158]/80 text-[#24452B] dark:text-[#E5C158] hover:bg-[#24452B] hover:text-[#F8F7F2] dark:hover:bg-[#E5C158] dark:hover:text-[#1F3B25] font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Đăng ký học thử ${item.shiftName} (${item.time})</span>
              <i data-lucide="check-circle-2" class="w-4 h-4"></i>
            </button>
          </div>
        `;
      })
      .join("");

    weekendGrid.querySelectorAll("[data-pick-timeslot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectTimeSlotAndNavigate(btn.getAttribute("data-pick-timeslot"));
      });
    });
  }

  // Bộ lọc chuyển đổi nhanh giữa Lịch trong tuần & Lịch cuối tuần
  scheduleTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-schedule-tab");
      scheduleTabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("bg-[#24452B]", active);
        b.classList.toggle("text-[#E5C158]", active);
        b.classList.toggle("font-bold", active);
        b.classList.toggle("bg-white", !active);
        b.classList.toggle("dark:bg-[#202E24]", !active);
      });

      if (weekdayBlock && weekendBlock) {
        if (mode === "weekday") {
          weekdayBlock.classList.remove("hidden", "mb-10", "pb-10", "border-b");
          weekendBlock.classList.add("hidden");
        } else if (mode === "weekend") {
          weekdayBlock.classList.add("hidden");
          weekendBlock.classList.remove("hidden");
        } else {
          weekdayBlock.classList.remove("hidden");
          weekdayBlock.classList.add("mb-10", "pb-10", "border-b");
          weekendBlock.classList.remove("hidden");
        }
      }
    });
  });

  /* ------------------------------------------------------------------------
     7. RENDER ĐỘI NGŨ HUẤN LUYỆN VIÊN (COACHES)
     ------------------------------------------------------------------------ */
  const coachesGrid = document.getElementById("coaches-grid");
  if (coachesGrid && data.coaches) {
    coachesGrid.innerHTML = data.coaches
      .map((coach) => {
        return `
          <article class="academy-card overflow-hidden flex flex-col justify-between">
            <div>
              <!-- Header Banner #24452B -->
              <div class="relative bg-gradient-to-br from-[#274A2E] via-[#224128] to-[#1B3520] p-6 text-[#F8F7F2]">
                <div class="flex items-center gap-4">
                  <!-- Avatar Minh họa HLV -->
                  <div class="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#1B3520] border border-[#E5C158]/70 flex flex-col items-center justify-center shrink-0 shadow-md">
                    <span class="text-xl sm:text-2xl font-extrabold font-heading text-[#E5C158]">${
                      coach.avatarInitials
                    }</span>
                    <span class="text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#24452B] text-[#E5C158] font-bold mt-0.5">
                      HLV
                    </span>
                  </div>
                  <div>
                    <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E5C158] text-[#1F3B25] text-[11px] font-bold mb-1">
                      ★ ${coach.experience}
                    </span>
                    <h3 class="text-lg sm:text-xl font-bold font-heading text-[#F8F7F2]">
                      ${coach.name}
                    </h3>
                    <p class="text-xs text-[#E3EAE4]/90 mt-0.5">
                      ${coach.role}
                    </p>
                  </div>
                </div>
              </div>

              <!-- Nội dung Thành tích & Chuyên môn -->
              <div class="p-6 space-y-4">
                <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#24452B]/8 dark:bg-white/10 text-[#24452B] dark:text-[#E5C158] text-xs font-bold">
                  <i data-lucide="sparkles" class="w-4 h-4 text-[#D95D43] shrink-0"></i>
                  <span>Chuyên môn: ${coach.specialty}</span>
                </div>

                <div>
                  <h4 class="text-xs font-bold uppercase tracking-wider text-[#5C6F63] dark:text-[#B6C4B9] mb-2">
                    Danh hiệu &amp; thành tích nổi bật:
                  </h4>
                  <ul class="space-y-1.5">
                    ${coach.achievements
                      .map(
                        (ach) => `
                      <li class="flex items-start gap-2 text-xs sm:text-sm text-[#34463B] dark:text-[#E3EAE4]">
                        <span class="text-[#E5C158] font-bold">🏆</span>
                        <span>${ach}</span>
                      </li>
                    `
                      )
                      .join("")}
                  </ul>
                </div>
              </div>
            </div>

            <!-- Phương châm giảng dạy -->
            <div class="px-6 pb-6 pt-2">
              <div class="p-4 rounded-xl bg-[#FAF9F5] dark:bg-[#18221B] border-l-4 border-[#E5C158] text-xs sm:text-sm italic text-[#34463B] dark:text-[#E3EAE4]">
                ${coach.motto}
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  /* ------------------------------------------------------------------------
     8. BẢNG XẾP HẠNG HỌC VIÊN & TIN TỨC SỰ KIỆN
        (Giữ nguyên logic để sẵn sàng hoạt động khi bật enableLeaderboardAndNews)
     ------------------------------------------------------------------------ */
  const leaderboardBody = document.getElementById("leaderboard-tbody");
  const filterBtns = document.querySelectorAll("[data-leaderboard-filter]");
  let currentFilter = "all";

  const getRankBadgeHTML = (rank) => {
    if (rank === 1) {
      return `<span class="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#E5C158] text-[#1F3B25] font-bold shadow-sm">🥇 1</span>`;
    }
    if (rank === 2) {
      return `<span class="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-slate-200 text-slate-800 font-bold shadow-sm">🥈 2</span>`;
    }
    if (rank === 3) {
      return `<span class="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#D95D43]/15 text-[#B84230] dark:text-[#E5C158] font-bold shadow-sm">🥉 3</span>`;
    }
    return `<span class="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#24452B]/8 dark:bg-white/10 text-[#24452B] dark:text-[#F8F7F2] font-bold text-xs">#${rank}</span>`;
  };

  const renderLeaderboard = () => {
    if (!leaderboardBody || !data.leaderboard) return;
    const filtered =
      currentFilter === "all"
        ? data.leaderboard
        : data.leaderboard.filter((item) => item.category === currentFilter);

    leaderboardBody.innerHTML = filtered
      .map((student, index) => {
        const displayRank = currentFilter === "all" ? student.rank : index + 1;
        return `
          <tr class="border-b border-[#24452B]/8 dark:border-white/10 hover:bg-[#E5C158]/8 transition">
            <td class="py-3.5 px-3 sm:px-4 whitespace-nowrap">
              ${getRankBadgeHTML(displayRank)}
            </td>
            <td class="py-3.5 px-3 sm:px-4">
              <div class="font-bold text-sm sm:text-base text-[#1F3B25] dark:text-[#F8F7F2]">
                ${student.name}
              </div>
              <div class="text-xs text-[#5C6F63] dark:text-[#B6C4B9]">
                ${student.age} tuổi • Thắng ${student.winStreak}
              </div>
            </td>
            <td class="py-3.5 px-3 sm:px-4 whitespace-nowrap">
              <span class="px-2.5 py-1 rounded-lg bg-[#24452B] text-[#E5C158] font-bold text-xs">
                ${student.levelCode}
              </span>
            </td>
            <td class="py-3.5 px-3 sm:px-4">
              <div class="font-bold text-sm text-[#D95D43] dark:text-[#E5C158]">
                ${student.points} PTS
              </div>
              <div class="text-xs text-[#34463B] dark:text-[#E3EAE4] line-clamp-1">
                ${student.achievement}
              </div>
            </td>
          </tr>
        `;
      })
      .join("");
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.getAttribute("data-leaderboard-filter");
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("bg-[#24452B]", active);
        b.classList.toggle("text-[#E5C158]", active);
        b.classList.toggle("bg-white", !active);
        b.classList.toggle("dark:bg-[#202E24]", !active);
      });
      renderLeaderboard();
    });
  });

  renderLeaderboard();

  const newsContainer = document.getElementById("news-list-container");
  const newsModal = document.getElementById("news-reader-modal");
  const newsModalTitle = document.getElementById("news-modal-title");
  const newsModalMeta = document.getElementById("news-modal-meta");
  const newsModalBody = document.getElementById("news-modal-body");
  const newsModalCloseBtns = document.querySelectorAll("[data-close-news-modal]");

  if (newsContainer && data.newsArticles) {
    newsContainer.innerHTML = data.newsArticles
      .map((article) => {
        return `
          <article class="academy-card p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <span class="px-3 py-1 rounded-full text-xs font-bold bg-[#24452B] text-[#E5C158]">
                  ${article.tag}
                </span>
                <span class="text-xs font-semibold text-[#5C6F63] dark:text-[#B6C4B9]">
                  📅 ${article.date}
                </span>
              </div>

              <h4 class="text-base sm:text-lg font-bold font-heading text-[#1F3B25] dark:text-[#F8F7F2] leading-snug mb-2">
                ${article.title}
              </h4>

              <p class="text-xs sm:text-sm text-[#34463B] dark:text-[#E3EAE4] leading-relaxed">
                ${article.excerpt}
              </p>
            </div>

            <div class="mt-4 pt-3 border-t border-[#24452B]/10 dark:border-white/10 flex items-center justify-between">
              <span class="text-xs text-[#5C6F63] dark:text-[#B6C4B9]">⏱️ ${article.readTime}</span>
              <button
                type="button"
                data-open-article="${article.id}"
                class="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#D95D43] hover:text-[#B84230] dark:text-[#E5C158] cursor-pointer"
              >
                <span>Đọc chi tiết</span>
                <span>→</span>
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    newsContainer.querySelectorAll("[data-open-article]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-open-article");
        const found = data.newsArticles.find((a) => a.id === id);
        if (found && newsModal) {
          newsModalTitle.textContent = found.title;
          newsModalMeta.textContent = `${found.tag} • ${found.date}`;
          newsModalBody.innerHTML = found.content;
          newsModal.classList.remove("hidden");
          document.body.classList.add("overflow-hidden");
        }
      });
    });
  }

  newsModalCloseBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (newsModal) {
        newsModal.classList.add("hidden");
        document.body.classList.remove("overflow-hidden");
      }
    });
  });

  /* ------------------------------------------------------------------------
     9. XỬ LÝ FORM ĐĂNG KÝ HỌC THỬ & GỬI DỮ LIỆU VỀ GOOGLE SHEET (10 CỘT)
     ------------------------------------------------------------------------ */
  const trialForm = document.getElementById("trial-registration-form");
  const formSuccessBox = document.getElementById("trial-form-success");
  const formSuccessSummary = document.getElementById("trial-success-summary");
  const formResetBtn = document.getElementById("trial-form-reset");
  const formErrorMsg = document.getElementById("trial-form-error");
  const submitBtn = document.getElementById("trial-submit-btn");
  const submitLabel = document.getElementById("trial-submit-label");

  if (trialForm) {
    trialForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (formErrorMsg) formErrorMsg.classList.add("hidden");

      // Lấy dữ liệu từ form (nếu phụ huynh không nhập thì mặc định là "" để trống cột tương ứng)
      const childNameRaw = document.getElementById("trial-child-name")?.value || "";
      const childName = childNameRaw.trim() ? childNameRaw.trim().toUpperCase() : "";
      const birthYear = (document.getElementById("trial-birth-year")?.value || "").trim();
      const chessLevel = (document.getElementById("trial-chess-level")?.value || "").trim();
      const parentPhone = (document.getElementById("trial-phone")?.value || "").trim();
      const parentNotes = (document.getElementById("trial-parent-notes")?.value || "").trim();
      const childStatus = (document.getElementById("trial-child-status")?.value || "").trim();
      const parentQuestions = (document.getElementById("trial-parent-questions")?.value || "").trim();
      const confirmedCheckbox = document.getElementById("trial-confirmed");
      const isConfirmed = Boolean(confirmedCheckbox?.checked);
      const confirmed = isConfirmed ? "Đã kiểm tra và xác nhận" : "";
      const learningGoal = (document.getElementById("trial-learning-goal")?.value || "").trim();

      const cleanPhone = parentPhone.replace(/\s+/g, "");
      const phoneRegex = /^(0|\+84)[0-9]{8,10}$/;

      // Kiểm tra các trường bắt buộc
      if (!childName || !birthYear || !chessLevel || !parentPhone) {
        if (formErrorMsg) {
          formErrorMsg.textContent =
            "Vui lòng nhập đầy đủ: Họ và tên của bé, Năm sinh, Mức độ hiểu biết cờ vua và Số điện thoại (Zalo) của phụ huynh.";
          formErrorMsg.classList.remove("hidden");
        }
        return;
      }

      if (!phoneRegex.test(cleanPhone)) {
        if (formErrorMsg) {
          formErrorMsg.textContent =
            "Số điện thoại chưa đúng định dạng (ví dụ hợp lệ: 0912345678 hoặc 0352562044).";
          formErrorMsg.classList.remove("hidden");
        }
        return;
      }

      if (!isConfirmed) {
        if (formErrorMsg) {
          formErrorMsg.textContent =
            "Vui lòng tích vào ô “Phụ huynh kiểm tra kỹ thông tin trước khi gửi” để xác nhận.";
          formErrorMsg.classList.remove("hidden");
        }
        return;
      }

      // Dấu thời gian tự động lấy giờ hệ thống khi submit
      const timestamp = new Date().toLocaleString("vi-VN", {
        hour12: false
      });

      // Payload chuẩn ánh xạ chính xác 10 cột Google Sheet (Cột A -> Cột J)
      const sheetPayload = {
        timestamp,        // Cột A: Dấu thời gian
        childName,        // Cột B: HỌ VÀ TÊN CỦA BÉ
        birthYear,        // Cột C: NĂM SINH CỦA BÉ
        chessLevel,       // Cột D: MỨC ĐỘ HIỂU BIẾT VỀ CỜ VUA CỦA BÉ
        parentPhone,      // Cột E: SỐ ĐIỆN THOẠI CỦA PHỤ HUYNH (lưu ý có Zalo)
        parentNotes,      // Cột F: PHỤ HUYNH CÓ LƯU Ý GÌ VỀ BÉ MÀ TRUNG TÂM CẦN BIẾT KHÔNG
        childStatus,      // Cột G: TÌNH HÌNH CỦA BÉ (khả năng tiếp thu, tập trung, tính cách,...)
        parentQuestions,  // Cột H: PHỤ HUYNH CÓ THẮC MẮC CÓ THỂ ĐẶT CÂU HỎI ĐỂ TRUNG TÂM CÓ THỂ GIẢI ĐÁP
        confirmed,        // Cột I: PHỤ HUYNH KIỂM TRA KỸ THÔNG TIN TRƯỚC KHI GỬI
        learningGoal      // Cột J: MỤC TIÊU HỌC CỜ VUA CỦA BÉ (giải trí, phát triển tư duy, thi đấu...)
      };

      // Trạng thái đang gửi trên nút bấm
      if (submitBtn) submitBtn.disabled = true;
      if (submitLabel) submitLabel.textContent = "Đang gửi thông tin đăng ký...";

      // Gửi qua API cùng domain (/api/register -> Google Apps Script -> Google Sheet) để tránh lỗi CORS và kiểm tra phản hồi thực tế
      let serverSucceeded = false;
      let serverErrorMessage = "";

      try {
        const res = await fetch("/api/register", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(sheetPayload)
        });
        const result = await res.json().catch(() => ({}));
        if (res.ok && result.result === "success") {
          serverSucceeded = true;
        } else {
          serverErrorMessage =
            result.error ||
            result.message ||
            "Không thể lưu thông tin vào Google Sheet. Vui lòng thử lại hoặc nhắn Zalo 035 256 2044.";
        }
      } catch (err) {
        console.error("Lỗi khi gửi dữ liệu lên /api/register:", err);
        serverErrorMessage =
          "Lỗi kết nối máy chủ khi gửi phiếu đăng ký. Vui lòng thử lại sau ít giây hoặc liên hệ Zalo 035 256 2044.";
      }

      if (submitBtn) submitBtn.disabled = false;
      if (submitLabel) submitLabel.textContent = "Gửi đăng ký học thử miễn phí";

      if (!serverSucceeded) {
        if (formErrorMsg) {
          formErrorMsg.textContent = serverErrorMessage;
          formErrorMsg.classList.remove("hidden");
        }
        return;
      }

      // Lưu bản sao dự phòng vào localStorage của trình duyệt sau khi server xác nhận thành công
      try {
        const existing = JSON.parse(
          localStorage.getItem("brightchess_trial_registrations") || "[]"
        );
        existing.unshift(sheetPayload);
        localStorage.setItem(
          "brightchess_trial_registrations",
          JSON.stringify(existing.slice(0, 50))
        );
      } catch (_) {
        // ignore storage errors
      }

      if (formSuccessSummary) {
        formSuccessSummary.innerHTML = `
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-left text-xs sm:text-sm bg-white/10 p-4 rounded-xl border border-white/15">
            <div><span class="text-[#E5C158] font-semibold">Họ và tên bé:</span> <strong>${childName}</strong></div>
            <div><span class="text-[#E5C158] font-semibold">Năm sinh:</span> <strong>${birthYear}</strong></div>
            <div><span class="text-[#E5C158] font-semibold">SĐT / Zalo PH:</span> <strong>${parentPhone}</strong></div>
            <div><span class="text-[#E5C158] font-semibold">Mức độ hiện tại:</span> <strong>${chessLevel}</strong></div>
            ${learningGoal ? `<div class="sm:col-span-2"><span class="text-[#E5C158] font-semibold">Mục tiêu học:</span> <strong>${learningGoal}</strong></div>` : ""}
            ${childStatus ? `<div class="sm:col-span-2"><span class="text-[#E5C158] font-semibold">Tình hình của bé:</span> <strong>${childStatus}</strong></div>` : ""}
            ${parentNotes ? `<div class="sm:col-span-2"><span class="text-[#E5C158] font-semibold">Lưu ý của PH:</span> <strong>${parentNotes}</strong></div>` : ""}
            ${parentQuestions ? `<div class="sm:col-span-2"><span class="text-[#E5C158] font-semibold">Câu hỏi của PH:</span> <strong>${parentQuestions}</strong></div>` : ""}
          </div>
        `;
      }

      trialForm.classList.add("hidden");
      if (formSuccessBox) {
        formSuccessBox.classList.remove("hidden");
        formSuccessBox.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }

  if (formResetBtn && trialForm && formSuccessBox) {
    formResetBtn.addEventListener("click", () => {
      trialForm.reset();
      formSuccessBox.classList.add("hidden");
      trialForm.classList.remove("hidden");
    });
  }

  /* ------------------------------------------------------------------------
     10. HIỆU ỨNG CUỘN TRANG MƯỢT MÀ (SCROLL REVEAL)
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll(".reveal-on-scroll");
  if ("IntersectionObserver" in window && revealElements.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("revealed"));
  }

  refreshIcons();
});
