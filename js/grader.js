/* Smart rounding-tolerant chemistry answer grader.
 * Pure functions exposed on window.ChemGrader (and module.exports if needed).
 */
(function () {
  const SUP_MAP = {
    "\u2070": "0", "\u00b9": "1", "\u00b2": "2", "\u00b3": "3",
    "\u2074": "4", "\u2075": "5", "\u2076": "6", "\u2077": "7",
    "\u2078": "8", "\u2079": "9", "\u207b": "-", "\u207a": "+",
  };

  function normalizeUnicode(str) {
    let s = String(str ?? "");
    // Replace Unicode minus signs
    s = s.replace(/[\u2212\u2013\u2014]/g, "-");
    // Replace multiplication symbols with *
    s = s.replace(/[\u00d7\u00b7]/g, "*");
    // Replace superscript sequences like 10¹¹ or 10⁻⁹ into 10^11 / 10^-9
    s = s.replace(/([\u2070\u00b9\u00b2\u00b3\u2074-\u2079\u207b\u207a]+)/g, (m) => {
      return "^" + Array.from(m).map((ch) => SUP_MAP[ch] || ch).join("");
    });
    return s.trim();
  }

  // Unit prefix conversion relative to targetUnit when user explicitly types a different SI prefix
  function getUnitFactor(parsedUnit, targetUnit) {
    if (!parsedUnit || !targetUnit) return 1;
    const norm = (u) => u.toLowerCase().replace(/\s+/g, "").replace(/[°]/g, "deg").replace(/\/.*/, "");
    const p = norm(parsedUnit);
    const t = norm(targetUnit);
    if (!p || !t || p === t) return 1;

    // Energy: J, kJ, MJ
    const energy = { j: 1, kj: 1e3, mj: 1e6 };
    if (p in energy && t in energy) return energy[p] / energy[t];

    // Volume: L, mL, dm3, m3, cm3
    const vol = { ml: 1e-3, cm3: 1e-3, l: 1, dm3: 1, m3: 1e3 };
    if (p in vol && t in vol) return vol[p] / vol[t];

    // Pressure: Pa, kPa, MPa, atm, mmHg, torr, bar, cmHg
    const pres = {
      pa: 1,
      kpa: 1e3,
      mpa: 1e6,
      bar: 1e5,
      atm: 101325,
      mmhg: 101325 / 760,
      torr: 101325 / 760,
      cmhg: 101325 / 76,
    };
    if (p in pres && t in pres) return pres[p] / pres[t];

    // Mass: g, kg, mg
    const mass = { mg: 1e-3, g: 1, kg: 1e3 };
    if (p in mass && t in mass) return mass[p] / mass[t];

    // Length: pm, nm, m, cm
    const len = { pm: 1e-12, nm: 1e-9, cm: 1e-2, m: 1 };
    if (p in len && t in len) return len[p] / len[t];

    return 1;
  }

  /**
   * Parses numeric user input supporting:
   * - commas & spaces ("1,646.8 L")
   * - Unicode minus ("−141.09")
   * - scientific notation ("5.8e11", "5.8 x 10^11", "5.8 * 10^11", "5.8×10¹¹", "10^-7")
   * - fractions ("3/2")
   * - percentages ("31.5%")
   * - trailing units ("29.35 kJ" converted when targetUnit is "J")
   */
  function parseNumericInput(raw, targetUnit) {
    let s = normalizeUnicode(raw);
    if (!s) return null;

    // Strip leading "x =" or "P =" style prefixes
    s = s.replace(/^[A-Za-zΔΠ][A-Za-z0-9_()°\s]*=\s*/, "");
    // Strip leading ≈ or ~
    s = s.replace(/^[≈~]+\s*/, "");
    // Strip commas inside digits (e.g. 204,880.7)
    s = s.replace(/(\d),(?=\d{3}(?:\D|$))/g, "$1");

    // Extract number pattern at start:
    // Case A: scientific notation with "x 10^exp" or "* 10^exp"
    let value = null;
    let rest = "";

    const sciMul = s.match(/^([+-]?(?:\d+\.?\d*|\.\d+))\s*(?:\*|x|X)\s*10\^?\s*\(?\s*([+-]?\d+)\s*\)?(.*)$/);
    const purePow10 = s.match(/^([+-]?)\s*10\^\s*\(?\s*([+-]?\d+)\s*\)?(.*)$/);
    const fracMatch = s.match(/^([+-]?(?:\d+\.?\d*|\.\d+))\s*\/\s*([+-]?(?:\d+\.?\d*|\.\d+))(.*)$/);
    const stdNum = s.match(/^([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)(.*)$/);

    if (sciMul) {
      value = parseFloat(sciMul[1]) * Math.pow(10, parseInt(sciMul[2], 10));
      rest = sciMul[3];
    } else if (purePow10) {
      const sign = purePow10[1] === "-" ? -1 : 1;
      value = sign * Math.pow(10, parseInt(purePow10[2], 10));
      rest = purePow10[3];
    } else if (fracMatch) {
      const num = parseFloat(fracMatch[1]);
      const den = parseFloat(fracMatch[2]);
      if (den === 0) return null;
      value = num / den;
      rest = fracMatch[3];
    } else if (stdNum) {
      value = parseFloat(stdNum[1]);
      rest = stdNum[2];
    } else {
      return null;
    }

    if (!Number.isFinite(value)) return null;

    // Extract optional trailing unit (ignore trailing punctuation)
    let parsedUnit = rest.trim().replace(/[.,;]+$/, "");
    // Don't treat trailing words like "atm" as error; convert prefix if applicable
    if (parsedUnit && targetUnit) {
      const factor = getUnitFactor(parsedUnit, targetUnit);
      value = value * factor;
    }

    return { value, parsedUnit: parsedUnit || null };
  }

  function isWithinTolerance(actual, expected, tol, absTol) {
    if (expected === 0) {
      const eps = absTol != null ? absTol : 1e-6;
      return Math.abs(actual) <= eps;
    }
    const relErr = Math.abs(actual - expected) / Math.abs(expected);
    if (relErr <= tol) return true;
    if (absTol != null && Math.abs(actual - expected) <= absTol) return true;
    return false;
  }

  function formatNumber(n) {
    if (n === 0) return "0";
    const abs = Math.abs(n);
    if (abs >= 1e6 || (abs > 0 && abs < 1e-3)) {
      return n.toExponential(2);
    }
    return Number(n.toPrecision(4)).toString();
  }

  function checkNumeric(raw, fieldSpec) {
    const parsed = parseNumericInput(raw, fieldSpec.unit);
    if (!parsed) {
      return {
        correct: false,
        empty: !String(raw ?? "").trim(),
        invalid: Boolean(String(raw ?? "").trim()),
        value: null,
        signNote: "",
        expectedDisplay: formatNumber(fieldSpec.accepted[0]) + (fieldSpec.unit ? " " + fieldSpec.unit : ""),
      };
    }

    const tol = fieldSpec.tolerance != null ? fieldSpec.tolerance : 0.02;
    const absTol = fieldSpec.absTolerance != null ? fieldSpec.absTolerance : null;
    const accepted = Array.isArray(fieldSpec.accepted) ? fieldSpec.accepted : [fieldSpec.accepted];

    // First check exact sign match
    for (const exp of accepted) {
      if (isWithinTolerance(parsed.value, exp, tol, absTol)) {
        return {
          correct: true,
          value: parsed.value,
          matched: exp,
          signNote: "",
          expectedDisplay: formatNumber(accepted[0]) + (fieldSpec.unit ? " " + fieldSpec.unit : ""),
        };
      }
    }

    // Check magnitude match when ignoreSign is enabled (e.g., heat evolved)
    if (fieldSpec.ignoreSign) {
      for (const exp of accepted) {
        if (exp !== 0 && isWithinTolerance(Math.abs(parsed.value), Math.abs(exp), tol, absTol)) {
          return {
            correct: true,
            value: parsed.value,
            matched: exp,
            signNote:
              fieldSpec.signNote ||
              "Magnitude is right. By sign convention, exothermic heat evolved is negative (q < 0).",
            expectedDisplay: formatNumber(accepted[0]) + (fieldSpec.unit ? " " + fieldSpec.unit : ""),
          };
        }
      }
    }

    return {
      correct: false,
      value: parsed.value,
      signNote: "",
      expectedDisplay: formatNumber(accepted[0]) + (fieldSpec.unit ? " " + fieldSpec.unit : ""),
    };
  }

  function checkField(raw, fieldSpec) {
    const itype = fieldSpec.inputType || "numeric";
    if (itype === "select") {
      const val = String(raw ?? "").trim();
      const target = String(fieldSpec.correct ?? "").trim();
      const ok = val.toLowerCase() === target.toLowerCase();
      return {
        correct: ok,
        empty: !val,
        expectedDisplay: target,
        signNote: "",
      };
    }
    if (itype === "text") {
      const norm = (x) => String(x ?? "").trim().toLowerCase().replace(/\s+/g, " ");
      const val = norm(raw);
      const list = (fieldSpec.acceptedStrings || []).map(norm);
      const ok = Boolean(val) && list.includes(val);
      return {
        correct: ok,
        empty: !val,
        expectedDisplay: (fieldSpec.acceptedStrings || [""])[0],
        signNote: "",
      };
    }
    return checkNumeric(raw, fieldSpec);
  }

  function gradeQuestion(question, userInput) {
    if (question.type === "mcq") {
      const chosen = String(userInput ?? "").trim().toLowerCase();
      const expected = String(question.correctOption ?? "").trim().toLowerCase();
      return {
        correct: Boolean(chosen) && chosen === expected,
        empty: !chosen,
        expectedDisplay: `(${expected})`,
      };
    }

    if (question.type === "numeric") {
      const res = checkNumeric(userInput, question.field);
      return res;
    }

    if (question.type === "multipart") {
      const inputObj = userInput && typeof userInput === "object" ? userInput : {};
      const fieldResults = {};
      let allCorrect = true;
      let anyFilled = false;
      for (const f of question.fields) {
        const val = inputObj[f.id] ?? "";
        if (String(val).trim() !== "") anyFilled = true;
        const r = checkField(val, f);
        fieldResults[f.id] = r;
        if (!r.correct) allCorrect = false;
      }
      return {
        correct: allCorrect,
        empty: !anyFilled,
        fieldResults,
      };
    }

    // selfcheck questions are graded manually by the student
    return { correct: false, selfCheck: true };
  }

  const api = {
    parseNumericInput,
    isWithinTolerance,
    checkNumeric,
    checkField,
    gradeQuestion,
    formatNumber,
  };

  window.ChemGrader = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})();
