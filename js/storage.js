/* localStorage persistence for progress, answers, theme, and last position */
(function () {
  const STORAGE_KEY = "chem_workbook_v1";

  const DEFAULT_STATE = {
    theme: "light",
    lastRoute: "home",
    results: {}, // { [questionId]: { status: "correct"|"wrong"|"review", input: any, updatedAt: number } }
  };

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone ? structuredClone(DEFAULT_STATE) : JSON.parse(JSON.stringify(DEFAULT_STATE));
      const parsed = JSON.parse(raw);
      return {
        theme: parsed.theme === "dark" ? "dark" : "light",
        lastRoute: typeof parsed.lastRoute === "string" ? parsed.lastRoute : "home",
        results: parsed.results && typeof parsed.results === "object" ? parsed.results : {},
      };
    } catch {
      return JSON.parse(JSON.stringify(DEFAULT_STATE));
    }
  }

  function save(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors in restricted contexts
    }
  }

  let cache = load();

  window.ChemStorage = {
    getState() {
      return cache;
    },
    getTheme() {
      return cache.theme;
    },
    setTheme(theme) {
      cache.theme = theme === "dark" ? "dark" : "light";
      save(cache);
    },
    getLastRoute() {
      return cache.lastRoute;
    },
    setLastRoute(route) {
      cache.lastRoute = route;
      save(cache);
    },
    getResult(qid) {
      return cache.results[qid] || null;
    },
    setResult(qid, status, input) {
      cache.results[qid] = { status, input, updatedAt: Date.now() };
      save(cache);
    },
    clearResult(qid) {
      delete cache.results[qid];
      save(cache);
    },
    resetAll() {
      cache.results = {};
      save(cache);
    },
    getLessonStats(lesson) {
      const qs = (lesson && lesson.questions) || [];
      let correct = 0;
      let wrong = 0;
      let review = 0;
      for (const q of qs) {
        const r = cache.results[q.id];
        if (!r) continue;
        if (r.status === "correct") correct++;
        else if (r.status === "wrong") wrong++;
        else if (r.status === "review") review++;
      }
      return {
        total: qs.length,
        correct,
        wrong,
        review,
        answered: correct + wrong + review,
      };
    },
  };
})();
