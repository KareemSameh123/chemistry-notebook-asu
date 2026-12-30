/* Renders the Practice Questions tab with jump strip, filters, grading, solution reveal, and Prev/Next nav */
(function () {
  const { esc, renderTable, renderDiagram } = window.ChemRenderHelpers;

  function typeLabel(type) {
    if (type === "mcq") return "Multiple choice";
    if (type === "numeric") return "Numeric answer";
    if (type === "multipart") return "Multi-part calculation";
    return "Sketch / written check";
  }

  function statusLabel(status) {
    if (status === "correct") return "Correct";
    if (status === "wrong") return "Incorrect";
    if (status === "review") return "Needs review";
    return "";
  }

  function matchesSection(q, section) {
    if (section === "mcq") return q.type === "mcq";
    if (section === "essay") return q.type !== "mcq"; // numeric, multipart, selfcheck
    return true;
  }

  function getSectionQuestions(lesson, section) {
    return (lesson.questions || []).filter((q) => matchesSection(q, section));
  }

  function getFilteredQuestions(sectionQs, filter) {
    if (filter === "fundamental") {
      return sectionQs.filter((q) => Boolean(q.fundamental));
    }
    if (filter === "unanswered") {
      return sectionQs.filter((q) => !window.ChemStorage.getResult(q.id));
    }
    if (filter === "wrong") {
      return sectionQs.filter((q) => {
        const r = window.ChemStorage.getResult(q.id);
        return r && (r.status === "wrong" || r.status === "review");
      });
    }
    return sectionQs;
  }

  function renderSolutionHTML(q, showSelfCheckButtons) {
    const steps = (q.solutionSteps || [])
      .map((s) => `<div>${esc(s)}</div>`)
      .join("");
    const tableHtml =
      q.solutionTable && q.solutionTable.headers
        ? renderTable(q.solutionTable.headers, q.solutionTable.rows, "solution-table")
        : "";
    const diagHtml = q.solutionDiagram
      ? renderDiagram(q.solutionDiagram, q.solutionDiagramCaption || "Solution diagram", "solution-diagram")
      : "";

    const selfButtons = showSelfCheckButtons
      ? `
        <div class="selfcheck-actions">
          <button type="button" class="btn btn-ok" data-selfcheck="correct">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            I got it right
          </button>
          <button type="button" class="btn btn-warn" data-selfcheck="review">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            Needs review
          </button>
        </div>
      `
      : "";

    return `
      <div class="solution-panel" id="solution-panel">
        <div class="solution-head">
          <span class="solution-title">Step-by-step solution</span>
        </div>
        ${q.answerSummary ? `<div class="solution-answer">${esc(q.answerSummary)}</div>` : ""}
        <div class="solution-steps">${steps}</div>
        ${tableHtml}
        ${diagHtml}
        ${selfButtons}
      </div>
    `;
  }

  window.ChemRenderQuiz = function (container, lesson, state, callbacks) {
    const allQs = lesson.questions || [];
    const isRetryView = Boolean(lesson._isRetryView);
    const section = state.section || "all"; // "all" | "essay" | "mcq"
    const filter = state.filter || "all";

    const essayCount = allQs.filter((q) => q.type !== "mcq").length;
    const mcqCount = allQs.filter((q) => q.type === "mcq").length;
    const lessonFundCount = allQs.filter((q) => Boolean(q.fundamental)).length;
    const sectionQs = getSectionQuestions(lesson, section);
    const secFundCount = sectionQs.filter((q) => Boolean(q.fundamental)).length;

    // Per-section status counts
    let secCorrect = 0;
    let secWrong = 0;
    let secReview = 0;
    for (const item of sectionQs) {
      const r = window.ChemStorage.getResult(item.id);
      if (!r) continue;
      if (r.status === "correct") secCorrect++;
      else if (r.status === "wrong") secWrong++;
      else if (r.status === "review") secReview++;
    }
    const secAnswered = secCorrect + secWrong + secReview;

    const filtered = getFilteredQuestions(sectionQs, filter);

    // Resolve current question inside filtered list
    let activeQ = filtered.find((q) => q.number === state.qNumber);
    if (!activeQ && filtered.length > 0) {
      activeQ = filtered[0];
      state.qNumber = activeQ.number;
      if (!isRetryView && typeof history !== "undefined" && history.replaceState) {
        history.replaceState(null, "", `#lesson/${lesson.id}/q/${activeQ.number}`);
      }
    }

    const sectionBarHtml = `
      <div class="quiz-section-bar">
        <div class="section-tabs" role="tablist" aria-label="Question type sections">
          <button type="button" class="section-tab ${section === "all" ? "active" : ""}" role="tab" aria-selected="${section === "all"}" data-section="all">
            All <span class="tab-count">${allQs.length}</span>
          </button>
          <button type="button" class="section-tab ${section === "essay" ? "active" : ""}" role="tab" aria-selected="${section === "essay"}" data-section="essay" ${essayCount === 0 ? "disabled" : ""}>
            Essay &amp; problems <span class="tab-count">${essayCount}</span>
          </button>
          <button type="button" class="section-tab ${section === "mcq" ? "active" : ""}" role="tab" aria-selected="${section === "mcq"}" data-section="mcq" ${mcqCount === 0 ? "disabled" : ""}>
            MCQ <span class="tab-count">${mcqCount}</span>
          </button>
        </div>
        <div class="quiz-counter">
          ${activeQ ? `Question ${activeQ.number} of ${allQs.length}` : `0 matching questions`}
          · <span style="color:var(--ok);">${secCorrect} correct</span>${secWrong + secReview > 0 ? ` · <span style="color:var(--err);">${secWrong + secReview} to retry</span>` : ""}
        </div>
      </div>
    `;

    const toolbarHtml = `
      <div class="quiz-toolbar">
        <div class="filter-pills" role="group" aria-label="Filter questions">
          <button type="button" class="filter-pill ${filter === "all" ? "active" : ""}" data-filter="all">All (${sectionQs.length})</button>
          ${lessonFundCount > 0 ? `<button type="button" class="filter-pill filter-pill-fundamental ${filter === "fundamental" ? "active" : ""}" data-filter="fundamental" ${secFundCount === 0 ? "disabled" : ""}><span class="filter-dot" aria-hidden="true"></span>Fundamental (${secFundCount})</button>` : ""}
          <button type="button" class="filter-pill ${filter === "unanswered" ? "active" : ""}" data-filter="unanswered">Unanswered (${sectionQs.length - secAnswered})</button>
          <button type="button" class="filter-pill ${filter === "wrong" ? "active" : ""}" data-filter="wrong">Retry wrong (${secWrong + secReview})</button>
        </div>
        ${!isRetryView && (secWrong + secReview > 0)
          ? `<button type="button" class="btn btn-sm" id="btn-retry-lesson-wrong">Retry wrong in lesson (${secWrong + secReview})</button>`
          : ""}
      </div>
    `;

    const jumpHtml = `
      <div class="jump-strip" aria-label="Jump to question">
        ${filtered
          .map((q) => {
            const r = window.ChemStorage.getResult(q.id);
            const cls = [
              "jump-num",
              q.fundamental ? "is-fundamental" : "",
              r ? `status-${r.status}` : "",
              activeQ && q.number === activeQ.number ? "active" : "",
            ]
              .filter(Boolean)
              .join(" ");
            const label = isRetryView && q._tag ? q._tag : q.number;
            const title = q.fundamental
              ? `Fundamental${q.fundamentalTag ? `: ${q.fundamentalTag}` : ""}`
              : `Question ${label}`;
            return `<button type="button" class="${cls}" data-jump="${q.number}" title="${esc(title)}" aria-label="${esc(title)}">${esc(label)}</button>`;
          })
          .join("")}
      </div>
    `;

    if (!activeQ) {
      container.innerHTML = `
        ${sectionBarHtml}
        ${toolbarHtml}
        <div class="empty-state">
          <h3>${filter === "wrong" ? "No wrong or review questions here" : "All questions answered"}</h3>
          <p>${filter === "wrong" ? "You have no flagged mistakes left in this section." : "Switch back to All to review any question."}</p>
          <button type="button" class="btn btn-primary" data-filter="all">Show all in section</button>
        </div>
      `;
      container.querySelectorAll("[data-section]").forEach((btn) => {
        btn.addEventListener("click", () => callbacks.onSectionChange(btn.dataset.section));
      });
      container.querySelectorAll("[data-filter]").forEach((btn) => {
        btn.addEventListener("click", () => callbacks.onFilterChange(btn.dataset.filter));
      });
      const emptyRetryBtn = container.querySelector("#btn-retry-lesson-wrong");
      if (emptyRetryBtn) {
        emptyRetryBtn.addEventListener("click", () => callbacks.onFilterChange("wrong"));
      }
      return;
    }

    const q = activeQ;
    const saved = window.ChemStorage.getResult(q.id);
    const localState = state.localAttempt && state.localAttempt.qid === q.id ? state.localAttempt : null;
    const displayTag = isRetryView && q._tag ? q._tag : `Q${q.number}`;

    // In retry view, initially entering lets you re-answer fresh (blank input, solution hidden, no stale red badge)
    const showingResult = localState
      ? localState.graded
      : Boolean(saved && q.type !== "selfcheck" && !isRetryView);
    const lastGrade = localState && localState.grade ? localState.grade : null;
    const currentStatus = localState
      ? localState.status
      : isRetryView
        ? null
        : saved ? saved.status : null;
    const savedInput = localState
      ? localState.input
      : isRetryView
        ? q.type === "multipart" ? {} : ""
        : saved ? saved.input : null;
    const showSolution = localState
      ? Boolean(localState.showSolution)
      : !isRetryView && (currentStatus === "wrong" || currentStatus === "review");

    // Build answer input HTML
    let answerHtml = "";
    if (q.type === "mcq") {
      const chosen = typeof savedInput === "string" ? savedInput : "";
      const optsHtml = (q.options || [])
        .map((opt) => {
          const isSel = chosen.toLowerCase() === opt.key.toLowerCase();
          const isCorrectOpt = opt.key.toLowerCase() === String(q.correctOption).toLowerCase();
          const cls = ["mcq-option"];
          if (showingResult) {
            if (isCorrectOpt) cls.push("is-correct");
            else if (isSel && !isCorrectOpt) cls.push("is-wrong");
          } else if (isSel) {
            cls.push("selected");
          }
          return `
            <button type="button" class="${cls.join(" ")}" data-mcq="${esc(opt.key)}" ${showingResult ? "disabled" : ""}>
              <span class="mcq-key">${esc(opt.key)}</span>
              <span class="mcq-label">${esc(opt.label)}</span>
            </button>
          `;
        })
        .join("");
      answerHtml = `<div class="mcq-list" role="radiogroup" aria-label="Answer options">${optsHtml}</div>`;
    } else if (q.type === "numeric") {
      const f = q.field || { label: "Answer", unit: "", accepted: [0], tolerance: 0.02 };
      const val = typeof savedInput === "string" ? savedInput : "";
      const rowState = showingResult
        ? currentStatus === "correct"
          ? "state-ok"
          : "state-err"
        : "";
      const tolPct = Math.round((f.tolerance != null ? f.tolerance : 0.02) * 100);
      answerHtml = `
        <div class="fields-grid">
          <div class="field-group">
            <label class="field-label" for="num-input-${esc(q.id)}">
              <span>${esc(f.label || "Answer")}</span>
              ${showingResult ? `<span class="field-result-mark ${currentStatus === "correct" ? "ok" : "err"}">${currentStatus === "correct" ? "Correct" : "Incorrect"}</span>` : ""}
            </label>
            <div class="input-row ${rowState}">
              <input id="num-input-${esc(q.id)}" class="num-input" type="text" autocomplete="off" placeholder="Enter value (e.g. 5.8e11 or -141.09)" value="${esc(val)}" data-field-single="1" ${showingResult ? "readonly" : ""}>
              ${f.unit ? `<span class="unit-tag">${esc(f.unit)}</span>` : ""}
            </div>
          </div>
        </div>
        <div class="field-helper">Rounding tolerance: ±${tolPct}% accepted. Supports scientific notation (<code>5.8e11</code> or <code>5.8 x 10^11</code>), commas, and fractions.</div>
      `;
    } else if (q.type === "multipart") {
      const inpObj = savedInput && typeof savedInput === "object" ? savedInput : {};
      const fres = lastGrade && lastGrade.fieldResults ? lastGrade.fieldResults : null;
      const fieldsHtml = (q.fields || [])
        .map((f) => {
          const val = inpObj[f.id] != null ? String(inpObj[f.id]) : "";
          let rState = "";
          let mark = "";
          if (showingResult) {
            let ok = false;
            if (fres && fres[f.id]) {
              ok = fres[f.id].correct;
            } else {
              ok = window.ChemGrader.checkField(val, f).correct;
            }
            rState = ok ? "state-ok" : "state-err";
            mark = `<span class="field-result-mark ${ok ? "ok" : "err"}">${ok ? "Correct" : "Incorrect"}</span>`;
          }
          if (f.inputType === "select") {
            const optEls = (f.options || [])
              .map((o) => `<option value="${esc(o)}" ${val === o ? "selected" : ""}>${esc(o)}</option>`)
              .join("");
            return `
              <div class="field-group">
                <label class="field-label" for="mp-${esc(f.id)}">
                  <span>${esc(f.label)}</span>
                  ${mark}
                </label>
                <div class="input-row ${rState}">
                  <select id="mp-${esc(f.id)}" class="select-input" data-field-id="${esc(f.id)}" ${showingResult ? "disabled" : ""}>
                    <option value="">Select…</option>
                    ${optEls}
                  </select>
                </div>
              </div>
            `;
          }
          return `
            <div class="field-group">
              <label class="field-label" for="mp-${esc(f.id)}">
                <span>${esc(f.label)}</span>
                ${mark}
              </label>
              <div class="input-row ${rState}">
                <input id="mp-${esc(f.id)}" class="num-input" type="text" autocomplete="off" placeholder="${f.inputType === "text" ? "Enter answer" : "Value"}" value="${esc(val)}" data-field-id="${esc(f.id)}" ${showingResult ? "readonly" : ""}>
                ${f.unit ? `<span class="unit-tag">${esc(f.unit)}</span>` : ""}
              </div>
            </div>
          `;
        })
        .join("");
      answerHtml = `
        <div class="fields-grid">${fieldsHtml}</div>
        <div class="field-helper">Each part is graded individually with ±2% rounding tolerance on numeric values.</div>
      `;
    } else {
      // selfcheck
      const padVal = typeof savedInput === "string" ? savedInput : "";
      answerHtml = `
        <label class="field-label" for="scratch-${esc(q.id)}" style="margin-bottom:6px;">Working space (optional scratchpad)</label>
        <textarea id="scratch-${esc(q.id)}" class="scratchpad" placeholder="${esc(q.selfCheckHint || "Sketch on paper or outline your answer here, then reveal the model solution to self-check.")}">${esc(padVal)}</textarea>
      `;
    }

    // Feedback banner
    let feedbackHtml = "";
    if (showingResult && currentStatus) {
      if (currentStatus === "correct") {
        let signMsg = "";
        if (lastGrade && lastGrade.signNote) {
          signMsg = `<div class="feedback-detail">${esc(lastGrade.signNote)}</div>`;
        } else if (lastGrade && lastGrade.fieldResults) {
          const notes = Object.values(lastGrade.fieldResults)
            .map((fr) => fr.signNote)
            .filter(Boolean);
          if (notes.length) {
            signMsg = `<div class="feedback-detail">${esc(notes[0])}</div>`;
          }
        }
        feedbackHtml = `
          <div class="feedback-banner ok" role="status">
            <div class="feedback-title">Correct</div>
            ${signMsg}
          </div>
        `;
      } else if (currentStatus === "wrong") {
        const expected =
          q.answerSummary ||
          (lastGrade && lastGrade.expectedDisplay ? lastGrade.expectedDisplay : "");
        feedbackHtml = `
          <div class="feedback-banner err" role="alert">
            <div class="feedback-title">Not quite right — review the step-by-step solution below</div>
            ${expected ? `<div class="feedback-detail">Expected answer: ${esc(expected)}</div>` : ""}
          </div>
        `;
      }
    }

    // Action buttons
    let actionsHtml = "";
    if (q.type === "selfcheck") {
      actionsHtml = `
        <button type="button" class="btn btn-primary" id="btn-reveal-sol">${showSolution ? "Hide solution" : "Reveal model answer & diagram"}</button>
      `;
    } else if (showingResult) {
      actionsHtml = `
        <button type="button" class="btn" id="btn-try-again">Try again</button>
        ${currentStatus !== "correct" ? `<button type="button" class="btn btn-ok" id="btn-mark-correct">Mark as correct</button>` : ""}
        ${!showSolution ? `<button type="button" class="btn btn-ghost" id="btn-reveal-sol">Show solution</button>` : ""}
      `;
    } else {
      actionsHtml = `
        <button type="button" class="btn btn-primary" id="btn-check">Check answer</button>
        ${currentStatus !== "correct" ? `<button type="button" class="btn btn-ok" id="btn-mark-correct">Mark as correct</button>` : ""}
        <button type="button" class="btn btn-ghost" id="btn-reveal-sol">${showSolution ? "Hide solution" : "Show solution"}</button>
      `;
    }

    // Prompt table & diagram
    const promptTableHtml =
      q.promptTable && q.promptTable.headers
        ? renderTable(q.promptTable.headers, q.promptTable.rows, "q-prompt-table")
        : "";
    const promptDiagHtml = q.diagram
      ? renderDiagram(q.diagram, q.diagramCaption || `Figure for Question ${q.number}`, "q-diagram")
      : "";

    // Prev / Next indices within filtered list
    const idx = filtered.findIndex((item) => item.number === q.number);
    const prevQ = idx > 0 ? filtered[idx - 1] : null;
    const nextQ = idx < filtered.length - 1 ? filtered[idx + 1] : null;
    const prevLabel = prevQ ? (isRetryView && prevQ._tag ? prevQ._tag : `Q${prevQ.number}`) : "";
    const nextLabel = nextQ ? (isRetryView && nextQ._tag ? nextQ._tag : `Q${nextQ.number}`) : "";

    container.innerHTML = `
      ${sectionBarHtml}
      ${toolbarHtml}
      ${jumpHtml}
      <article class="question-card" id="active-question-card">
        <div class="q-meta">
          <div class="q-meta-left">
            <span class="lesson-code">${esc(displayTag)}</span>
            ${q.fundamental ? `<span class="q-fundamental-badge" title="Core question covering a key exam idea">Fundamental${q.fundamentalTag ? ` · ${esc(q.fundamentalTag)}` : ""}</span>` : ""}
            <span class="q-type-label">${esc(typeLabel(q.type))}${isRetryView && q._lessonTitle ? ` · ${esc(q._lessonTitle)}` : ""}</span>
          </div>
          ${currentStatus ? `<span class="q-status-badge ${currentStatus}">${esc(statusLabel(currentStatus))}</span>` : ""}
        </div>
        <div class="q-prompt">${esc(q.prompt)}</div>
        ${promptTableHtml}
        ${promptDiagHtml}
        ${answerHtml}
        <div class="q-actions">${actionsHtml}</div>
        ${feedbackHtml}
        ${showSolution ? renderSolutionHTML(q, q.type === "selfcheck") : ""}
      </article>
      <div class="quiz-nav">
        <button type="button" class="btn" id="btn-prev-q" ${prevQ ? "" : "disabled"}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          Previous${prevLabel ? ` (${esc(prevLabel)})` : ""}
        </button>
        <div class="quiz-nav-hint">
          <span class="kbd">←</span><span class="kbd">→</span> navigate · <span class="kbd">Enter</span> check
        </div>
        <button type="button" class="btn ${nextQ ? "btn-primary" : ""}" id="btn-next-q" ${nextQ ? "" : "disabled"}>
          Next${nextLabel ? ` (${esc(nextLabel)})` : ""}
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
        </button>
      </div>
    `;

    // Wire section tabs (All / Essay & problems / MCQ)
    container.querySelectorAll("[data-section]").forEach((btn) => {
      btn.addEventListener("click", () => callbacks.onSectionChange(btn.dataset.section));
    });

    // Wire filter pills
    container.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => callbacks.onFilterChange(btn.dataset.filter));
    });

    // Wire per-lesson "Retry wrong in lesson" button (resets wrong/review flags so they can be re-answered fresh, and switches to Retry wrong)
    const retryLessonBtn = container.querySelector("#btn-retry-lesson-wrong");
    if (retryLessonBtn) {
      retryLessonBtn.addEventListener("click", () => {
        if (filter !== "wrong") {
          callbacks.onFilterChange("wrong");
        } else {
          // Already viewing wrong questions: clear the current one so user can re-attempt immediately
          window.ChemStorage.clearResult(q.id);
          state.localAttempt = {
            qid: q.id,
            input: q.type === "multipart" ? {} : "",
            graded: false,
            status: null,
            grade: null,
            showSolution: false,
          };
          callbacks.onProgressUpdate();
          callbacks.onRerender();
        }
      });
    }

    // Wire jump buttons
    container.querySelectorAll("[data-jump]").forEach((btn) => {
      btn.addEventListener("click", () => callbacks.onJump(parseInt(btn.dataset.jump, 10)));
    });

    // Helper to read current input from DOM / live state
    function readInput() {
      if (q.type === "mcq") {
        if (state.localAttempt && state.localAttempt.qid === q.id && state.localAttempt.input) {
          return state.localAttempt.input;
        }
        const sel = container.querySelector(".mcq-option.selected");
        if (sel) return sel.dataset.mcq || "";
        return typeof savedInput === "string" ? savedInput : "";
      }
      if (q.type === "numeric") {
        const el = container.querySelector("[data-field-single]");
        return el ? el.value : "";
      }
      if (q.type === "multipart") {
        const out = {};
        container.querySelectorAll("[data-field-id]").forEach((el) => {
          out[el.dataset.fieldId] = el.value;
        });
        return out;
      }
      const pad = container.querySelector(".scratchpad");
      return pad ? pad.value : "";
    }

    // Wire MCQ selection
    container.querySelectorAll("[data-mcq]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (showingResult) return;
        const val = btn.dataset.mcq;
        state.localAttempt = {
          qid: q.id,
          input: val,
          graded: false,
          status: null,
          grade: null,
          showSolution: showSolution,
        };
        container.querySelectorAll("[data-mcq]").forEach((b) => {
          b.classList.toggle("selected", b.dataset.mcq === val);
        });
      });
    });

    // Wire Check button
    function submitAnswer() {
      const input = readInput();
      const grade = window.ChemGrader.gradeQuestion(q, input);
      if (grade.empty) {
        const target = container.querySelector(".num-input, .select-input");
        if (target) target.focus();
        return;
      }
      const status = grade.correct ? "correct" : "wrong";
      window.ChemStorage.setResult(q.id, status, input);
      state.localAttempt = {
        qid: q.id,
        input,
        graded: true,
        status,
        grade,
        showSolution: status === "wrong", // Auto-reveal step-by-step solution on wrong answer!
      };
      callbacks.onProgressUpdate();
      callbacks.onRerender();
    }

    const checkBtn = container.querySelector("#btn-check");
    if (checkBtn) checkBtn.addEventListener("click", submitAnswer);

    // Enter key submits when focused inside an input (not textarea)
    container.querySelectorAll(".num-input, .select-input").forEach((el) => {
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !showingResult) {
          e.preventDefault();
          submitAnswer();
        }
      });
    });

    // Wire Try Again
    const tryAgainBtn = container.querySelector("#btn-try-again");
    if (tryAgainBtn) {
      tryAgainBtn.addEventListener("click", () => {
        window.ChemStorage.clearResult(q.id);
        state.localAttempt = {
          qid: q.id,
          input: q.type === "multipart" ? {} : "",
          graded: false,
          status: null,
          grade: null,
          showSolution: false,
        };
        callbacks.onProgressUpdate();
        callbacks.onRerender();
      });
    }

    // Wire manual "Mark as correct" override (for rounding/paper-work equivalence)
    const markCorrectBtn = container.querySelector("#btn-mark-correct");
    if (markCorrectBtn) {
      markCorrectBtn.addEventListener("click", () => {
        const input = readInput();
        window.ChemStorage.setResult(q.id, "correct", input);
        state.localAttempt = {
          qid: q.id,
          input,
          graded: true,
          status: "correct",
          grade: { correct: true, signNote: "Marked as correct manually." },
          showSolution: showSolution,
        };
        callbacks.onProgressUpdate();
        callbacks.onRerender();
      });
    }

    // Wire Show/Hide Solution
    const revealBtn = container.querySelector("#btn-reveal-sol");
    if (revealBtn) {
      revealBtn.addEventListener("click", () => {
        const input = readInput();
        state.localAttempt = {
          qid: q.id,
          input,
          graded: showingResult,
          status: currentStatus,
          grade: lastGrade,
          showSolution: !showSolution,
        };
        callbacks.onRerender();
      });
    }

    // Wire Self-check buttons
    container.querySelectorAll("[data-selfcheck]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const st = btn.dataset.selfcheck; // "correct" | "review"
        const padVal = readInput();
        window.ChemStorage.setResult(q.id, st, padVal);
        state.localAttempt = {
          qid: q.id,
          input: padVal,
          graded: true,
          status: st,
          grade: null,
          showSolution: true,
        };
        callbacks.onProgressUpdate();
        callbacks.onRerender();
      });
    });

    // Wire Prev / Next
    const prevBtn = container.querySelector("#btn-prev-q");
    const nextBtn = container.querySelector("#btn-next-q");
    if (prevBtn && prevQ) prevBtn.addEventListener("click", () => callbacks.onJump(prevQ.number));
    if (nextBtn && nextQ) nextBtn.addEventListener("click", () => callbacks.onJump(nextQ.number));

    // Expose prev/next and submit hook for global keyboard shortcuts
    state._prevNum = prevQ ? prevQ.number : null;
    state._nextNum = nextQ ? nextQ.number : null;
    state._submitActive = !showingResult && q.type !== "selfcheck" ? submitAnswer : null;
  };
})();
