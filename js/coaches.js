/* ==========================================================================
   BRIGHT CHESS - COACHES MODULE
   Component hóa giao diện Đội ngũ Huấn luyện viên:
   CoachGrid, CoachCard, CoachAvatar (with Fallback), CoachInfo,
   TeachingExperience, AchievementsList, MedalBadge, CoachesFilter
   ========================================================================== */

(function () {
  function escapeHtml(str) {
    if (typeof str !== "string") return "";
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Nhấn mạnh số năm kinh nghiệm & tên đơn vị giảng dạy mà không thay đổi nguyên văn dữ liệu
  function formatExperienceLine(text) {
    let html = escapeHtml(text);
    const highlights = [
      "4 năm kinh nghiệm",
      "2–3 năm kinh nghiệm",
      "2 năm kinh nghiệm",
      "3 năm kinh nghiệm",
      "eTeacher",
      "Trung tâm Kapla",
      "CLB Chess Master",
      "CLB Cờ vua Sài Gòn (CVSG)",
      "CVSG 1,5 năm",
      "trường Tiểu học",
      "Quản lý vận hành trung tâm"
    ];
    highlights.forEach((phrase) => {
      const escapedPhrase = escapeHtml(phrase);
      html = html.split(escapedPhrase).join(`<strong>${escapedPhrase}</strong>`);
    });
    return html;
  }

  function renderFallbackAvatarMarkup(coach) {
    const initials = escapeHtml(coach.initials || "BC");
    const watermark = escapeHtml(coach.watermark || "♔");
    const longCls = initials.length >= 4 ? " coach-avatar-initials--long" : "";
    return `
      <div class="coach-avatar-fallback" aria-hidden="true">
        <span class="coach-avatar-watermark">${watermark}</span>
        <span class="coach-avatar-initials${longCls}">${initials}</span>
      </div>
    `;
  }

  function renderCoachAvatar(coach) {
    const hasAvatarUrl = typeof coach.avatarUrl === "string" && coach.avatarUrl.trim() !== "";
    if (!hasAvatarUrl) {
      return `
        <div class="coach-avatar-box">
          ${renderFallbackAvatarMarkup(coach)}
        </div>
      `;
    }

    const alt = escapeHtml(`Chân dung HLV ${coach.name}`);
    const src = escapeHtml(coach.avatarUrl.trim());
    return `
      <div class="coach-avatar-box">
        <img
          src="${src}"
          alt="${alt}"
          class="coach-avatar-img"
          loading="lazy"
          data-coach-img="${escapeHtml(coach.id || "")}"
        />
      </div>
    `;
  }

  function renderCoachInfo(coach) {
    const badgeLabel =
      typeof coach.roleBadge === "string" && coach.roleBadge.trim() !== ""
        ? coach.roleBadge.trim()
        : coach.isFounder
        ? "FOUNDER"
        : "";
    const roleBadgeHtml = badgeLabel
      ? `<span class="coach-founder-badge"><span aria-hidden="true">★</span><span>${escapeHtml(badgeLabel)}</span></span>`
      : "";
    const subtitleHtml =
      typeof coach.subtitle === "string" && coach.subtitle.trim() !== ""
        ? `<p class="coach-subtitle">${escapeHtml(coach.subtitle.trim())}</p>`
        : "";

    return `
      <div class="coach-identity">
        ${roleBadgeHtml}
        <h3 class="coach-name">${escapeHtml(coach.name)}</h3>
        <p class="coach-position">${escapeHtml(coach.position)}</p>
        ${subtitleHtml}
      </div>
    `;
  }

  function renderTeachingExperience(experience) {
    if (!Array.isArray(experience) || experience.length === 0) {
      return "";
    }

    return `
      <section aria-label="Kinh nghiệm giảng dạy">
        <div class="coach-block-header">
          <i data-lucide="graduation-cap" class="w-5 h-5 text-[#214225] dark:text-[#F9D029] shrink-0" aria-hidden="true"></i>
          <h4 class="coach-block-title">Kinh nghiệm giảng dạy</h4>
        </div>
        <ul class="coach-exp-list">
          ${experience
            .map(
              (item) => `
            <li class="coach-exp-item">
              <span class="coach-exp-dot" aria-hidden="true"></span>
              <span>${formatExperienceLine(item)}</span>
            </li>
          `
            )
            .join("")}
        </ul>
      </section>
    `;
  }

  function renderMedalBadge(medal) {
    const raw = String(medal || "").trim();
    if (!raw) {
      return `
        <span class="coach-medal-badge coach-medal-badge--summary" aria-label="Thành tích nổi bật">
          <i data-lucide="award" class="w-3.5 h-3.5 shrink-0" aria-hidden="true"></i>
        </span>
      `;
    }

    const code = raw.toUpperCase();
    let modifier = "coach-medal-badge--gold";
    let label = "HCV";

    if (code === "HCB") {
      modifier = "coach-medal-badge--silver";
      label = "HCB";
    } else if (code === "HCĐ" || code === "HCD") {
      modifier = "coach-medal-badge--bronze";
      label = "HCĐ";
    }

    return `
      <span class="coach-medal-badge ${modifier}" aria-label="Huy chương ${label}">
        <i data-lucide="medal" class="w-3 h-3 shrink-0" aria-hidden="true"></i>
        <span>${label}</span>
      </span>
    `;
  }

  function renderAchievementsList(achievements) {
    if (!Array.isArray(achievements) || achievements.length === 0) {
      return "";
    }

    return `
      <section aria-label="Thành tích thi đấu nổi bật">
        <div class="coach-block-header">
          <i data-lucide="trophy" class="w-5 h-5 text-[#D97706] dark:text-[#F9D029] shrink-0" aria-hidden="true"></i>
          <h4 class="coach-block-title">Thành tích thi đấu</h4>
        </div>
        <ul class="coach-ach-list">
          ${achievements
            .map(
              (ach) => `
            <li class="coach-ach-item">
              ${renderMedalBadge(ach.medal)}
              <span>${escapeHtml(ach.text)}</span>
            </li>
          `
            )
            .join("")}
        </ul>
      </section>
    `;
  }

  function renderCoachCard(coach) {
    const cardCls = coach.isFounder ? "coach-card coach-card--founder" : "coach-card";
    const expHtml = renderTeachingExperience(coach.experience);
    const achHtml = renderAchievementsList(coach.achievements);

    return `
      <article class="${cardCls}">
        <div class="coach-profile-header">
          ${renderCoachAvatar(coach)}
          ${renderCoachInfo(coach)}
        </div>

        <hr class="coach-divider" />

        <div class="coach-body">
          ${expHtml}
          ${achHtml}
        </div>
      </article>
    `;
  }

  function getFilteredCoaches(coaches, filterKey) {
    if (filterKey === "national") {
      return coaches.filter((c) => Array.isArray(c.tags) && c.tags.includes("national"));
    }
    if (filterKey === "elementary") {
      return coaches.filter((c) => Array.isArray(c.tags) && c.tags.includes("elementary"));
    }
    return coaches;
  }

  function renderCoachesFilter(filterContainer, coaches, activeFilter, onSelectFilter) {
    if (!filterContainer) return;

    const totalCount = coaches.length;
    const nationalCount = getFilteredCoaches(coaches, "national").length;
    const elementaryCount = getFilteredCoaches(coaches, "elementary").length;

    const filters = [
      { key: "all", label: `Tất cả HLV (${totalCount})` },
      { key: "national", label: `Thành tích Quốc gia (${nationalCount})` },
      { key: "elementary", label: `Kinh nghiệm Sư phạm Tiểu học (${elementaryCount})` }
    ];

    filterContainer.innerHTML = filters
      .map((f) => {
        const isSelected = f.key === activeFilter;
        return `
          <button
            type="button"
            role="tab"
            aria-selected="${isSelected ? "true" : "false"}"
            data-coach-filter="${f.key}"
            class="coach-filter-pill"
          >
            ${escapeHtml(f.label)}
          </button>
        `;
      })
      .join("");

    filterContainer.querySelectorAll("[data-coach-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextFilter = btn.getAttribute("data-coach-filter");
        if (nextFilter && nextFilter !== activeFilter) {
          onSelectFilter(nextFilter);
        }
      });
    });
  }

  function attachAvatarErrorFallbacks(gridContainer, coaches) {
    gridContainer.querySelectorAll("img[data-coach-img]").forEach((img) => {
      img.addEventListener("error", () => {
        const id = img.getAttribute("data-coach-img");
        const coach = coaches.find((c) => c.id === id) || {};
        if (img.parentElement) {
          img.parentElement.innerHTML = renderFallbackAvatarMarkup(coach);
        }
      });
    });
  }

  function init(coaches, refreshIconsFn) {
    const gridContainer = document.getElementById("coaches-grid");
    const filterContainer = document.getElementById("coaches-filter-bar");
    if (!gridContainer || !Array.isArray(coaches)) return;

    let activeFilter = "all";

    const render = () => {
      renderCoachesFilter(filterContainer, coaches, activeFilter, (nextFilter) => {
        activeFilter = nextFilter;
        render();
      });

      const list = getFilteredCoaches(coaches, activeFilter);
      gridContainer.innerHTML = list.map(renderCoachCard).join("");
      attachAvatarErrorFallbacks(gridContainer, coaches);

      if (typeof refreshIconsFn === "function") {
        refreshIconsFn();
      }
    };

    render();
  }

  window.BrightChessCoaches = {
    init
  };
})();
