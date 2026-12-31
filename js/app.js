/* Main app controller: routing, sidebar, overview, theme toggle, formula drawer, lightbox, KaTeX */
(function () {
  const { esc } = window.ChemRenderHelpers;

  // KaTeX safe wrapper
  window.ChemRenderMath = function (el) {
    if (!el || typeof window.renderMathInElement !== "function") return;
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\(", right: "\\)", display: false },
          { left: "\\[", right: "\\]", display: true },
        ],
        throwOnError: false,
        strict: false,
        ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code"],
      });
    } catch (err) {
      console.warn("KaTeX render warning:", err);
    }
  };

  const state = {
    view: "home", // "home" | "lesson" | "retry"
    lessonId: null,
    tab: "explain", // "explain" | "quiz"
    qNumber: 1,
    section: "all", // "all" | "essay" | "mcq"
    filter: "all",
    localAttempt: null,
    retrySnapshot: null, // snapshotted list of wrong/review question refs while in #retry-wrong
    searchQuery: "",
    openChapters: new Set([1, 2, 3, 4, 5, 6, 7, 8, 9]),
    _prevNum: null,
    _nextNum: null,
  };

  function collectWrongQuestions() {
    const out = [];
    let idx = 1;
    for (const l of getAllLessons()) {
      for (const q of l.questions || []) {
        const r = window.ChemStorage.getResult(q.id);
        if (r && (r.status === "wrong" || r.status === "review")) {
          out.push(
            Object.assign({}, q, {
              number: idx,
              _origNumber: q.number,
              _lessonId: l.id,
              _lessonTitle: l.shortTitle || l.title,
              _tag: `${l.id} Q${q.number}`,
            })
          );
          idx++;
        }
      }
    }
    return out;
  }

  function getCurriculum() {
    return (window.CHEM_DATA && window.CHEM_DATA.chapters) || [];
  }

  function getLesson(lid) {
    return window.CHEM_DATA && window.CHEM_DATA.lessons ? window.CHEM_DATA.lessons[lid] : null;
  }

  function getAllLessons() {
    const out = [];
    for (const ch of getCurriculum()) {
      for (const lid of ch.lessons) {
        const l = getLesson(lid);
        if (l) out.push(l);
      }
    }
    return out;
  }

  // Theme handling
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
      btn.innerHTML =
        theme === "dark"
          ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`
          : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;
    }
  }

  // Sidebar rendering
  function renderSidebar() {
    const nav = document.getElementById("sidebar-nav");
    if (!nav) return;
    const q = state.searchQuery.trim().toLowerCase();
    const chapters = getCurriculum();

    let totalDone = 0;
    let totalWrong = 0;
    let totalQs = 0;

    for (const l of getAllLessons()) {
      const st = window.ChemStorage.getLessonStats(l);
      totalWrong += st.wrong + st.review;
    }

    const overviewHtml = `
      <button type="button" class="nav-overview ${state.view === "home" ? "active" : ""}" id="nav-home-btn" style="margin-bottom:4px;">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>
        Course overview
      </button>
      <button type="button" class="nav-overview ${state.view === "retry" ? "active" : ""}" id="nav-retry-btn">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>
        Retry all wrong
        <span class="nav-overview-count ${totalWrong === 0 ? "zero" : ""}">${totalWrong}</span>
      </button>
    `;

    const chHtml = chapters
      .map((ch) => {
        const lessonsInCh = ch.lessons
          .map((lid) => getLesson(lid))
          .filter(Boolean);

        let visibleLessons = lessonsInCh;
        if (q) {
          const directMatches = lessonsInCh.filter(
            (l) =>
              l.id.toLowerCase().includes(q) ||
              l.title.toLowerCase().includes(q) ||
              (l.shortTitle || "").toLowerCase().includes(q)
          );
          if (directMatches.length > 0) {
            visibleLessons = directMatches;
          } else if (`ch ${ch.number}`.includes(q) || `chapter ${ch.number}`.includes(q) || ch.title.toLowerCase().includes(q)) {
            visibleLessons = lessonsInCh;
          } else {
            visibleLessons = [];
          }
        }

        for (const l of lessonsInCh) {
          const st = window.ChemStorage.getLessonStats(l);
          totalDone += st.correct;
          totalQs += st.total;
        }

        if (q && visibleLessons.length === 0) return "";
        const isOpen = q ? true : state.openChapters.has(ch.number);

        return `
          <div class="nav-chapter ${isOpen ? "open" : ""}" data-ch="${ch.number}">
            <button type="button" class="chapter-toggle" data-toggle-ch="${ch.number}">
              <span class="chapter-toggle-left">
                <svg class="chapter-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                <span class="chapter-toggle-title">Ch ${ch.number} · ${esc(ch.shortTitle || ch.title)}</span>
              </span>
            </button>
            <div class="chapter-lessons">
              ${visibleLessons
                .map((l) => {
                  const st = window.ChemStorage.getLessonStats(l);
                  const pct = st.total > 0 ? Math.round((st.correct / st.total) * 100) : 0;
                  const isActive = state.view === "lesson" && state.lessonId === l.id;
                  return `
                    <button type="button" class="lesson-nav-btn ${isActive ? "active" : ""}" data-open-lesson="${esc(l.id)}">
                      <span class="lesson-nav-top">
                        <span class="lesson-code">${esc(l.id)}</span>
                        <span class="lesson-nav-name" title="${esc(l.title)}">${esc(l.shortTitle || l.title)}</span>
                        <span class="lesson-nav-count">${st.correct}/${st.total}</span>
                      </span>
                      <span class="lesson-progress-track">
                        <span class="lesson-progress-fill" style="width:${pct}%"></span>
                      </span>
                    </button>
                  `;
                })
                .join("")}
            </div>
          </div>
        `;
      })
      .join("");

    nav.innerHTML = overviewHtml + chHtml;

    const foot = document.getElementById("sidebar-progress-text");
    if (foot) foot.textContent = `${totalDone} / ${totalQs} mastered`;

    const homeBtn = nav.querySelector("#nav-home-btn");
    if (homeBtn) homeBtn.addEventListener("click", () => {
      closeMobileSidebar();
      navigate("#home");
    });

    const retryBtn = nav.querySelector("#nav-retry-btn");
    if (retryBtn) retryBtn.addEventListener("click", () => {
      closeMobileSidebar();
      state.retrySnapshot = null;
      state.section = "all";
      state.filter = "all";
      state.qNumber = 1;
      state.localAttempt = null;
      navigate("#retry-wrong");
    });

    nav.querySelectorAll("[data-toggle-ch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const num = parseInt(btn.dataset.toggleCh, 10);
        if (state.openChapters.has(num)) state.openChapters.delete(num);
        else state.openChapters.add(num);
        renderSidebar();
      });
    });

    nav.querySelectorAll("[data-open-lesson]").forEach((btn) => {
      btn.addEventListener("click", () => {
        closeMobileSidebar();
        navigate(`#lesson/${btn.dataset.openLesson}/explain`);
      });
    });
  }

  // Breadcrumb
  function renderBreadcrumb() {
    const bc = document.getElementById("breadcrumb");
    if (!bc) return;
    if (state.view === "home") {
      bc.innerHTML = `<span class="breadcrumb-current">Course Overview</span>`;
      return;
    }
    if (state.view === "retry") {
      bc.innerHTML = `<span>Practice</span><span class="breadcrumb-sep">›</span><span class="breadcrumb-current">Retry All Wrong</span>`;
      return;
    }
    const lesson = getLesson(state.lessonId);
    if (!lesson) {
      bc.innerHTML = `<span class="breadcrumb-current">Course Overview</span>`;
      return;
    }
    bc.innerHTML = `
      <span>Chapter ${lesson.chapter}</span>
      <span class="breadcrumb-sep">›</span>
      <span class="breadcrumb-current">Lesson ${esc(lesson.id)} · ${esc(lesson.shortTitle || lesson.title)}</span>
    `;
  }

  // Home / Overview screen
  function renderHome(main) {
    const lessons = getAllLessons();
    let totalQs = 0;
    let totalCorrect = 0;
    let totalWrong = 0;
    let totalAnswered = 0;
    let completedLessons = 0;

    for (const l of lessons) {
      const st = window.ChemStorage.getLessonStats(l);
      totalQs += st.total;
      totalCorrect += st.correct;
      totalWrong += st.wrong + st.review;
      totalAnswered += st.answered;
      if (st.total > 0 && st.correct === st.total) completedLessons++;
    }

    const accuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

    const chaptersHtml = getCurriculum()
      .map((ch) => {
        const chLessons = ch.lessons.map((lid) => getLesson(lid)).filter(Boolean);
        const chTotalQs = chLessons.reduce((acc, l) => acc + (l.questions ? l.questions.length : 0), 0);
        return `
          <section class="chapter-grid-section">
            <div class="chapter-section-head">
              <h2 class="chapter-section-title">Chapter ${ch.number} — ${esc(ch.title)}</h2>
              <span class="chapter-section-meta">${chLessons.length} lesson${chLessons.length === 1 ? "" : "s"} · ${chTotalQs} questions</span>
            </div>
            <div class="lesson-cards">
              ${chLessons
                .map((l) => {
                  const st = window.ChemStorage.getLessonStats(l);
                  const pct = st.total > 0 ? Math.round((st.correct / st.total) * 100) : 0;
                  const fundCount = (l.questions || []).filter((q) => Boolean(q.fundamental)).length;
                  return `
                    <article class="lesson-card">
                      <div>
                        <div class="lesson-card-head">
                          <span class="lesson-code">${esc(l.id)}</span>
                          <span class="chapter-section-meta">${fundCount > 0 ? `${fundCount} core · ` : ""}${st.total} Qs</span>
                        </div>
                        <h3 class="lesson-card-title">${esc(l.title)}</h3>
                      </div>
                      <p class="lesson-card-overview">${esc((l.explanation && l.explanation.overview) || "")}</p>
                      <div class="lesson-card-progress">
                        <span class="lesson-progress-track"><span class="lesson-progress-fill" style="width:${pct}%"></span></span>
                        <span>${st.correct}/${st.total}</span>
                      </div>
                      <div class="lesson-card-actions">
                        <button type="button" class="btn" data-go-explain="${esc(l.id)}">Explanation</button>
                        ${fundCount > 0 ? `<button type="button" class="btn" data-go-fund="${esc(l.id)}" title="Practice the ${fundCount} fundamental questions covering all ideas">Core (${fundCount})</button>` : ""}
                        <button type="button" class="btn btn-primary" data-go-quiz="${esc(l.id)}">Practice</button>
                      </div>
                    </article>
                  `;
                })
                .join("")}
            </div>
          </section>
        `;
      })
      .join("");

    main.innerHTML = `
      <header class="home-hero">
        <h1 class="home-title">Engineering Chemistry Workbook</h1>
        <p class="home-desc">Chapters 1–9 study guide and interactive problem bank. Read expanded explanations built from the lecture notes, then practice with rounding-tolerant checking and step-by-step solutions.</p>
      </header>
      <div class="stats-row">
        <div class="stat-card">
          <div class="stat-label">Questions mastered</div>
          <div class="stat-value">${totalCorrect}</div>
          <div class="stat-meta">of ${totalQs} total problems</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Accuracy</div>
          <div class="stat-value">${accuracy}%</div>
          <div class="stat-meta">${totalAnswered} attempted so far</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">To retry or review</div>
          <div class="stat-value">${totalWrong}</div>
          <div class="stat-meta">${totalWrong > 0 ? `<button type="button" class="btn btn-sm" id="home-retry-btn" style="margin-top:6px;">Retry all wrong (${totalWrong})</button>` : "wrong or flagged questions"}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Lessons complete</div>
          <div class="stat-value">${completedLessons}</div>
          <div class="stat-meta">of ${lessons.length} lessons</div>
        </div>
      </div>
      ${chaptersHtml}
      <div class="home-actions-bar">
        <span style="font-size:13px;color:var(--text-muted);">Progress is saved locally in your browser.</span>
        <button type="button" class="btn btn-sm" id="btn-reset-progress">Reset all progress</button>
      </div>
    `;

    main.querySelectorAll("[data-go-explain]").forEach((b) => {
      b.addEventListener("click", () => navigate(`#lesson/${b.dataset.goExplain}/explain`));
    });
    main.querySelectorAll("[data-go-quiz]").forEach((b) => {
      b.addEventListener("click", () => navigate(`#lesson/${b.dataset.goQuiz}/q/1`));
    });
    main.querySelectorAll("[data-go-fund]").forEach((b) => {
      b.addEventListener("click", () => {
        const lid = b.dataset.goFund;
        state.lessonId = lid;
        state.section = "all";
        state.filter = "fundamental";
        state.localAttempt = null;
        navigate(`#lesson/${lid}/q/1`);
      });
    });
    const homeRetryBtn = main.querySelector("#home-retry-btn");
    if (homeRetryBtn) {
      homeRetryBtn.addEventListener("click", () => {
        state.retrySnapshot = null;
        state.section = "all";
        state.filter = "all";
        state.qNumber = 1;
        state.localAttempt = null;
        navigate("#retry-wrong");
      });
    }
    const resetBtn = main.querySelector("#btn-reset-progress");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (window.confirm("Clear all saved answers and progress across all 15 lessons?")) {
          window.ChemStorage.resetAll();
          render();
        }
      });
    }
  }

  // Main render
  function render() {
    renderSidebar();
    renderBreadcrumb();

    const main = document.getElementById("main-content");
    if (!main) return;

    if (state.view === "home") {
      renderHome(main);
      window.ChemRenderMath(main);
      return;
    }

    if (state.view === "retry") {
      if (!state.retrySnapshot) {
        state.retrySnapshot = collectWrongQuestions();
      }
      const qList = state.retrySnapshot;
      const lessonSet = new Set(qList.map((x) => x._lessonId));
      const remaining = collectWrongQuestions().length;

      main.innerHTML = `
        <header class="lesson-header">
          <div class="lesson-kicker">
            <span class="lesson-code">Retry</span>
            <span>Across all chapters · ${remaining} remaining</span>
          </div>
          <h1 class="lesson-title">Retry all wrong questions</h1>
          <p class="lesson-overview">
            ${qList.length > 0
              ? `Work through ${qList.length} wrong or flagged question${qList.length === 1 ? "" : "s"} from ${lessonSet.size} lesson${lessonSet.size === 1 ? "" : "s"}. Each card lets you answer fresh immediately and updates your saved progress.`
              : "You have no wrong or flagged questions left across Chapters 1–9."}
          </p>
          ${qList.length > 0
            ? `<div style="display:flex;gap:8px;flex-wrap:wrap;">
                 <button type="button" class="btn btn-sm" id="btn-refresh-retry">Refresh list (${remaining} left)</button>
                 <button type="button" class="btn btn-sm" id="btn-clear-wrong">Clear all wrong flags</button>
               </div>`
            : `<button type="button" class="btn btn-primary" id="btn-back-home">Back to course overview</button>`}
        </header>
        <div id="lesson-body"></div>
      `;

      const backHome = main.querySelector("#btn-back-home");
      if (backHome) backHome.addEventListener("click", () => navigate("#home"));

      const refreshBtn = main.querySelector("#btn-refresh-retry");
      if (refreshBtn) {
        refreshBtn.addEventListener("click", () => {
          state.retrySnapshot = collectWrongQuestions();
          state.section = "all";
          state.filter = "all";
          state.qNumber = 1;
          state.localAttempt = null;
          render();
        });
      }

      const clearBtn = main.querySelector("#btn-clear-wrong");
      if (clearBtn) {
        clearBtn.addEventListener("click", () => {
          if (window.confirm("Reset all wrong and review flags back to unanswered? Your correct answers will stay saved.")) {
            for (const q of collectWrongQuestions()) {
              window.ChemStorage.clearResult(q.id);
            }
            state.retrySnapshot = [];
            state.localAttempt = null;
            render();
          }
        });
      }

      if (qList.length > 0) {
        const virtualLesson = {
          id: "retry",
          title: "Retry All Wrong",
          _isRetryView: true,
          questions: qList,
        };
        const bodyEl = main.querySelector("#lesson-body");
        window.ChemRenderQuiz(bodyEl, virtualLesson, state, {
          onSectionChange(newSection) {
            state.section = newSection;
            state.filter = "all";
            state.localAttempt = null;
            render();
          },
          onFilterChange(newFilter) {
            state.filter = newFilter;
            state.localAttempt = null;
            render();
          },
          onJump(num) {
            state.localAttempt = null;
            state.qNumber = num;
            render();
            window.scrollTo(0, 0);
          },
          onProgressUpdate() {
            renderSidebar();
          },
          onRerender() {
            render();
          },
        });
      }

      window.ChemRenderMath(main);
      bindZoomTriggers(main);
      return;
    }

    const lesson = getLesson(state.lessonId);
    if (!lesson) {
      state.view = "home";
      renderHome(main);
      return;
    }

    const qCount = (lesson.questions || []).length;
    main.innerHTML = `
      <header class="lesson-header">
        <div class="lesson-kicker">
          <span class="lesson-code">${esc(lesson.id)}</span>
          <span>Chapter ${lesson.chapter} · ${esc(lesson.chapterTitle)}</span>
          ${lesson.explanation && lesson.explanation.readingTime ? `<span>· ${esc(lesson.explanation.readingTime)} read</span>` : ""}
        </div>
        <h1 class="lesson-title">${esc(lesson.title)}</h1>
        <p class="lesson-overview">${esc((lesson.explanation && lesson.explanation.overview) || "")}</p>
        <div class="lesson-tabs" role="tablist" aria-label="Lesson views">
          <button type="button" class="lesson-tab ${state.tab === "explain" ? "active" : ""}" role="tab" aria-selected="${state.tab === "explain"}" id="tab-explain">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
            Lesson explanation
          </button>
          <button type="button" class="lesson-tab ${state.tab === "quiz" ? "active" : ""}" role="tab" aria-selected="${state.tab === "quiz"}" id="tab-quiz">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
            Practice questions
            <span class="tab-count">${qCount}</span>
          </button>
        </div>
      </header>
      <div id="lesson-body"></div>
    `;

    main.querySelector("#tab-explain").addEventListener("click", () => {
      navigate(`#lesson/${lesson.id}/explain`);
    });
    main.querySelector("#tab-quiz").addEventListener("click", () => {
      navigate(`#lesson/${lesson.id}/q/${state.qNumber || 1}`);
    });

    const bodyEl = main.querySelector("#lesson-body");
    if (state.tab === "explain") {
      window.ChemRenderLesson(bodyEl, lesson, () => {
        navigate(`#lesson/${lesson.id}/q/1`);
      });
    } else {
      window.ChemRenderQuiz(bodyEl, lesson, state, {
        onSectionChange(newSection) {
          state.section = newSection;
          state.filter = "all";
          state.localAttempt = null;
          render();
        },
        onFilterChange(newFilter) {
          state.filter = newFilter;
          state.localAttempt = null;
          render();
        },
        onJump(num) {
          state.localAttempt = null;
          navigate(`#lesson/${lesson.id}/q/${num}`);
        },
        onProgressUpdate() {
          renderSidebar();
        },
        onRerender() {
          render();
        },
      });
    }

    window.ChemRenderMath(main);
    bindZoomTriggers(main);
  }

  // Routing
  function parseHash(hash) {
    const h = (hash || "").replace(/^#/, "");
    if (!h || h === "home") {
      state.view = "home";
      return;
    }
    if (h === "retry-wrong") {
      state.view = "retry";
      return;
    }
    const mQuiz = h.match(/^lesson\/([\d.]+)\/q\/(\d+)$/);
    if (mQuiz && getLesson(mQuiz[1])) {
      if (state.lessonId !== mQuiz[1]) {
        state.section = "all";
        state.filter = "all";
      }
      state.view = "lesson";
      state.lessonId = mQuiz[1];
      state.tab = "quiz";
      state.qNumber = parseInt(mQuiz[2], 10);
      state.openChapters.add(getLesson(mQuiz[1]).chapter);
      return;
    }
    const mExp = h.match(/^lesson\/([\d.]+)(?:\/explain)?$/);
    if (mExp && getLesson(mExp[1])) {
      if (state.lessonId !== mExp[1]) {
        state.section = "all";
        state.filter = "all";
        state.qNumber = 1;
      }
      state.view = "lesson";
      state.lessonId = mExp[1];
      state.tab = "explain";
      state.openChapters.add(getLesson(mExp[1]).chapter);
      return;
    }
    state.view = "home";
  }

  function navigate(hash) {
    if (location.hash === hash) {
      parseHash(hash);
      render();
      window.scrollTo(0, 0);
    } else {
      location.hash = hash;
    }
    window.ChemStorage.setLastRoute(hash);
  }

  // Mobile sidebar
  function openMobileSidebar() {
    document.getElementById("sidebar").classList.add("open");
    document.getElementById("sidebar-backdrop").classList.add("open");
  }
  function closeMobileSidebar() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebar-backdrop").classList.remove("open");
  }

  // Formula Drawer
  function toggleDrawer(force) {
    const drawer = document.getElementById("formula-drawer");
    const bd = document.getElementById("drawer-backdrop");
    const isOpen = typeof force === "boolean" ? force : !drawer.classList.contains("open");
    drawer.classList.toggle("open", isOpen);
    bd.classList.toggle("open", isOpen);
    if (isOpen) {
      const lesson = state.view === "lesson" ? getLesson(state.lessonId) : null;
      window.ChemRenderFormulas(lesson ? `ch${lesson.chapter}` : "all");
    }
  }

  // Lightbox
  function openLightbox(src, caption) {
    const lb = document.getElementById("lightbox");
    const img = document.getElementById("lightbox-img");
    const cap = document.getElementById("lightbox-caption");
    img.src = src;
    img.alt = caption || "Diagram";
    cap.textContent = caption || "";
    window.ChemRenderMath(cap);
    lb.classList.add("open");
  }
  function closeLightbox() {
    document.getElementById("lightbox").classList.remove("open");
  }

  function bindZoomTriggers(root) {
    root.querySelectorAll("[data-zoom-src]").forEach((el) => {
      const handler = () => openLightbox(el.dataset.zoomSrc, el.dataset.zoomCaption);
      el.addEventListener("click", handler);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handler();
        }
      });
    });
  }

  // Init
  document.addEventListener("DOMContentLoaded", () => {
    applyTheme(window.ChemStorage.getTheme());

    document.getElementById("theme-toggle").addEventListener("click", () => {
      const next = window.ChemStorage.getTheme() === "dark" ? "light" : "dark";
      window.ChemStorage.setTheme(next);
      applyTheme(next);
    });

    document.getElementById("formula-btn").addEventListener("click", () => toggleDrawer());
    document.getElementById("drawer-close").addEventListener("click", () => toggleDrawer(false));
    document.getElementById("drawer-backdrop").addEventListener("click", () => toggleDrawer(false));

    document.getElementById("menu-btn").addEventListener("click", openMobileSidebar);
    document.getElementById("sidebar-close-btn").addEventListener("click", closeMobileSidebar);
    document.getElementById("sidebar-backdrop").addEventListener("click", closeMobileSidebar);

    document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
    document.getElementById("lightbox").addEventListener("click", (e) => {
      if (e.target.id === "lightbox") closeLightbox();
    });

    const searchInput = document.getElementById("sidebar-search");
    searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderSidebar();
    });

    function trackPageView() {
      if (typeof window.gtag !== "function") return;
      const hash = location.hash || "#home";
      let title = "Engineering Chemistry — Home";
      if (state.view === "retry") {
        title = "Retry Wrong Questions — Engineering Chemistry";
      } else if (state.view === "lesson" && state.lessonId) {
        const l = getLesson(state.lessonId);
        title = l ? `${l.id} ${l.shortTitle || l.title} (${state.tab}) — Engineering Chemistry` : `Lesson ${state.lessonId}`;
      }
      window.gtag("event", "page_view", {
        page_title: title,
        page_path: location.pathname + hash,
        page_location: location.href,
      });
    }

    window.addEventListener("hashchange", () => {
      state.localAttempt = null;
      parseHash(location.hash);
      render();
      trackPageView();
      window.scrollTo(0, 0);
    });

    // Global keyboard shortcuts
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeLightbox();
        toggleDrawer(false);
        closeMobileSidebar();
        return;
      }
      const tag = (e.target.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      if (e.key === "f" || e.key === "F") {
        e.preventDefault();
        toggleDrawer();
      } else if ((state.view === "lesson" && state.tab === "quiz") || state.view === "retry") {
        if (e.key === "Enter" && typeof state._submitActive === "function") {
          // Only trigger if focus isn't already on another button (like Next/Prev/Show solution)
          const isMcqOrBody = tag !== "button" || e.target.hasAttribute("data-mcq");
          if (isMcqOrBody) {
            e.preventDefault();
            state._submitActive();
          }
        } else if (e.key === "ArrowLeft" && state._prevNum != null) {
          state.localAttempt = null;
          if (state.view === "retry") {
            state.qNumber = state._prevNum;
            render();
          } else {
            navigate(`#lesson/${state.lessonId}/q/${state._prevNum}`);
          }
        } else if (e.key === "ArrowRight" && state._nextNum != null) {
          state.localAttempt = null;
          if (state.view === "retry") {
            state.qNumber = state._nextNum;
            render();
          } else {
            navigate(`#lesson/${state.lessonId}/q/${state._nextNum}`);
          }
        }
      }
    });

    // Initial route
    const initialHash = location.hash || "#home";
    parseHash(initialHash);
    render();
    trackPageView();
  });
})();
