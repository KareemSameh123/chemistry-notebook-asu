/* Renders the expanded Lesson Explanation tab */
(function () {
  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderTable(headers, rows, extraClass) {
    const thead = (headers || [])
      .map((h) => `<th>${esc(h)}</th>`)
      .join("");
    const tbody = (rows || [])
      .map(
        (r) =>
          `<tr>${r.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>`
      )
      .join("");
    return `<div class="data-table-wrap ${extraClass || ""}"><table class="data-table"><thead><tr>${thead}</tr></thead><tbody>${tbody}</tbody></table></div>`;
  }

  function renderDiagram(src, caption, extraClass) {
    if (!src) return "";
    return `
      <figure class="diagram-figure ${extraClass || ""}">
        <div class="diagram-matte" data-zoom-src="${esc(src)}" data-zoom-caption="${esc(caption || "")}" role="button" tabindex="0" aria-label="Zoom diagram: ${esc(caption || "Engineering diagram")}">
          <img src="${esc(src)}" alt="${esc(caption || "Engineering diagram")}" loading="lazy">
        </div>
        ${caption ? `<figcaption class="diagram-caption">${esc(caption)}</figcaption>` : ""}
      </figure>
    `;
  }

  function renderSection(sec) {
    if (!sec) return "";
    switch (sec.type) {
      case "prose": {
        const paras = (sec.paragraphs || [])
          .map((p) => `<p>${esc(p)}</p>`)
          .join("");
        return `
          <section class="exp-section">
            ${sec.heading ? `<h2 class="exp-heading">${esc(sec.heading)}</h2>` : ""}
            ${paras}
          </section>
        `;
      }
      case "list": {
        const items = (sec.items || [])
          .map((it) => `<li>${esc(it)}</li>`)
          .join("");
        return `
          <section class="exp-section">
            ${sec.heading ? `<h2 class="exp-heading">${esc(sec.heading)}</h2>` : ""}
            ${sec.intro ? `<p>${esc(sec.intro)}</p>` : ""}
            <ul class="exp-list">${items}</ul>
          </section>
        `;
      }
      case "formula": {
        const tex = sec.latex ? `$$${sec.latex}$$` : "";
        return `
          <section class="exp-section">
            ${sec.heading ? `<h2 class="exp-heading">${esc(sec.heading)}</h2>` : ""}
            <div class="exp-formula-box">
              <div>${esc(tex)}</div>
              ${sec.note ? `<div class="exp-formula-note">${esc(sec.note)}</div>` : ""}
            </div>
          </section>
        `;
      }
      case "table": {
        return `
          <section class="exp-section">
            ${sec.heading ? `<h2 class="exp-heading">${esc(sec.heading)}</h2>` : ""}
            ${sec.intro ? `<p>${esc(sec.intro)}</p>` : ""}
            ${renderTable(sec.headers, sec.rows)}
          </section>
        `;
      }
      case "diagram": {
        return renderDiagram(sec.src, sec.caption);
      }
      case "traps": {
        const items = (sec.items || [])
          .map(
            (t) =>
              `<div class="trap-item"><strong>${esc(t.title)}:</strong> ${esc(t.detail)}</div>`
          )
          .join("");
        return `
          <section class="exp-traps">
            <h2 class="exp-heading">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
              ${esc(sec.heading || "Common Exam Traps")}
            </h2>
            <div class="trap-list">${items}</div>
          </section>
        `;
      }
      case "example": {
        const steps = (sec.steps || [])
          .map((st) => `<div>${esc(st)}</div>`)
          .join("");
        return `
          <section class="exp-example">
            <span class="example-badge">Worked example</span>
            <h3 class="exp-heading" style="font-size:16px;margin-bottom:6px;">${esc(sec.title)}</h3>
            ${sec.given ? `<div class="example-given"><strong>Given:</strong> ${esc(sec.given)}</div>` : ""}
            <div class="example-steps">${steps}</div>
            ${sec.answer ? `<div class="example-answer">Answer: ${esc(sec.answer)}</div>` : ""}
          </section>
        `;
      }
      default:
        return "";
    }
  }

  window.ChemRenderLesson = function (container, lesson, onOpenQuiz) {
    const exp = lesson.explanation || {};
    const sectionsHtml = (exp.sections || []).map(renderSection).join("");
    const qCount = (lesson.questions || []).length;

    container.innerHTML = `
      <div class="explain-stack">
        ${sectionsHtml}
        <div class="explain-cta">
          <div>
            <div style="font-weight:600;font-size:15px;">Ready to test Lesson ${esc(lesson.id)}?</div>
            <div style="font-size:13px;color:var(--text-secondary);">Work through ${qCount} practice question${qCount === 1 ? "" : "s"} with rounding-tolerant checking and step-by-step solutions.</div>
          </div>
          <button type="button" class="btn btn-primary" id="start-quiz-cta">
            Practice questions (${qCount})
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </button>
        </div>
      </div>
    `;

    const cta = container.querySelector("#start-quiz-cta");
    if (cta) cta.addEventListener("click", onOpenQuiz);
  };

  window.ChemRenderHelpers = { esc, renderTable, renderDiagram };
})();
