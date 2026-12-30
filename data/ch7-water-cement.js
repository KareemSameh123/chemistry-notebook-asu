window.CHEM_DATA = window.CHEM_DATA || { lessons: {} };
window.CHEM_DATA.lessons["7.1"] = {
  "id": "7.1",
  "chapter": 7,
  "chapterTitle": "Water Treatment & Cement",
  "title": "Water Hardness, Softening & Alkalinity",
  "shortTitle": "Water Hardness & Alkalinity",
  "questionCount": 7,
  "explanation": {
    "overview": "Water hardness is caused by dissolved $\\text{Ca}^{2+}$ and $\\text{Mg}^{2+}$ salts, which form boiler scale and consume soap. Learn how to separate temporary from permanent hardness, soften water using zeolite or ion-exchange resins, quantify hardness with EDTA, and identify alkaline ions ($\\text{OH}^-$, $\\text{CO}_3^{2-}$, $\\text{HCO}_3^-$) from dual-indicator titrations.",
    "readingTime": "10 min",
    "sections": [
      {
        "type": "prose",
        "heading": "Temporary vs. Permanent Hardness",
        "paragraphs": [
          "Hard water contains dissolved calcium ($\\text{Ca}^{2+}$) and magnesium ($\\text{Mg}^{2+}$) ions. Depending on the accompanying anions, hardness falls into two categories:",
          "1. Temporary (Carbonate) Hardness is caused by dissolved bicarbonates, $\\text{Ca(HCO}_3)_2$ and $\\text{Mg(HCO}_3)_2$. It is called temporary because it can be removed simply by boiling, which decomposes the soluble bicarbonates into insoluble precipitates: $\\text{Ca(HCO}_3)_2(aq) \\xrightarrow{\\Delta} \\text{CaCO}_3(s)\\downarrow + \\text{H}_2\\text{O} + \\text{CO}_2\\uparrow$ and $\\text{Mg(HCO}_3)_2(aq) \\xrightarrow{\\Delta} \\text{Mg(OH)}_2(s)\\downarrow + 2\\,\\text{CO}_2\\uparrow$.",
          "2. Permanent (Non-Carbonate) Hardness is caused by chlorides and sulphates ($\\text{CaCl}_2$, $\\text{MgCl}_2$, $\\text{CaSO}_4$, $\\text{MgSO}_4$). Boiling cannot precipitate these salts, so chemical softening is required. Always remember: $\\text{Total Hardness} = \\text{Temporary (CH)} + \\text{Permanent (NCH)}$; after boiling and filtering, only Permanent Hardness remains."
        ]
      },
      {
        "type": "table",
        "heading": "Water Softening: Zeolite vs. Ion-Exchange Resin (Demineralization)",
        "headers": [
          "Feature",
          "Zeolite Method ($\\text{Na}_2\\text{Z}$)",
          "Ion-Exchange Resin (Demineralization)"
        ],
        "rows": [
          [
            "Active medium",
            "Hydrated sodium aluminosilicate: $\\text{Na}_2\\text{O}\\cdot\\text{Al}_2\\text{O}_3\\cdot m\\text{SiO}_2\\cdot n\\text{H}_2\\text{O}$ (written $\\text{Na}_2\\text{Z}$)",
            "Two columns in series: Cation exchanger ($\\text{RH}_2$) followed by Anion exchanger ($\\text{R(OH)}_2$)"
          ],
          [
            "What it removes",
            "Cations only ($\\text{Ca}^{2+}$, $\\text{Mg}^{2+}$ replaced by $\\text{Na}^+$)",
            "Both cations ($\\rightarrow \\text{H}^+$) and anions ($\\rightarrow \\text{OH}^-$); $\\text{H}^+ + \\text{OH}^- \\rightarrow \\text{H}_2\\text{O}$"
          ],
          [
            "Regeneration chemical",
            "Concentrated $\\text{NaCl}$ brine (bed loses $\\text{Ca}^{2+}/\\text{Mg}^{2+}$ and gains $\\text{Na}^+$)",
            "$\\text{HCl}$ for the cation bed; $\\text{NaOH}$ for the anion bed"
          ],
          [
            "Output water quality",
            "Soft water (still contains dissolved $\\text{Na}^+$ salts)",
            "Completely demineralized (deionized) water"
          ]
        ]
      },
      {
        "type": "list",
        "heading": "Softening & Regeneration Equations",
        "items": [
          "Zeolite softening: $\\text{Na}_2\\text{Z} + \\text{Ca}^{2+}\\text{ (or Mg}^{2+}\\text{)} \\rightarrow \\text{CaZ (or MgZ)} + 2\\,\\text{Na}^+$",
          "Zeolite regeneration (brine): $\\text{CaZ} + 2\\,\\text{NaCl} \\rightarrow \\text{Na}_2\\text{Z} + \\text{CaCl}_2$ (same for $\\text{MgZ}$)",
          "Resin cation exchange: $\\text{RH}_2 + \\text{Ca}^{2+}\\text{ (or Mg}^{2+}\\text{)} \\rightarrow \\text{RCa (or RMg)} + 2\\,\\text{H}^+$",
          "Resin cation regeneration: $\\text{RCa} + 2\\,\\text{HCl} \\rightarrow \\text{RH}_2 + \\text{CaCl}_2$",
          "Resin anion exchange: $\\text{R(OH)}_2 + \\text{SO}_4^{2-}\\text{ (or }2\\,\\text{Cl}^-\\text{)} \\rightarrow \\text{RSO}_4\\text{ (or RCl}_2\\text{)} + 2\\,\\text{OH}^-$",
          "Resin anion regeneration: $\\text{RSO}_4 + 2\\,\\text{NaOH} \\rightarrow \\text{R(OH)}_2 + \\text{Na}_2\\text{SO}_4$"
        ]
      },
      {
        "type": "diagram",
        "src": "diagrams/image43.png",
        "caption": "Ion-exchange softening column schematic showing Ca²⁺/Mg²⁺ removal and NaCl (or HCl/NaOH) regeneration."
      },
      {
        "type": "prose",
        "heading": "Determining Hardness by EDTA Titration (Why $\\text{CaCO}_3$ Units?)",
        "paragraphs": [
          "Hardness is measured by titrating a water sample against a standard EDTA solution using Eriochrome Black T (EBT) indicator, which shifts from wine-red (metal–EBT complex) to sky blue at the endpoint once EDTA binds all $\\text{Ca}^{2+}$ and $\\text{Mg}^{2+}$.",
          "Both hardness and alkalinity are universally expressed in $\\text{ppm}$ ($= \\text{mg/L}$) as $\\text{CaCO}_3$ equivalent for two reasons: (1) $\\text{CaCO}_3$ has a convenient molar mass of $M = 100\\ \\text{g/mol}$ (and equivalent weight $= 50$), making unit conversions clean, and (2) $\\text{CaCO}_3$ is insoluble in water (the standard scale precipitate).",
          "Watch the concentration unit of the titrant carefully: Molarity ($M$) gives $\\text{mol/L}$, which multiplies by the molar mass ($100$) and $1{,}000\\ \\text{mg/g}$; Normality ($N$) gives $\\text{eq/L}$, which multiplies by the equivalent weight ($50$) and $1{,}000\\ \\text{mg/g}$."
        ]
      },
      {
        "type": "formula",
        "heading": "Hardness & Alkalinity Formulas (in ppm = mg/L as $\\text{CaCO}_3$)",
        "latex": "\\text{Hardness (M)} = \\frac{M_{\\text{EDTA}} \\times V_{\\text{EDTA}} \\times 100 \\times 1{,}000}{V_{\\text{sample}}}, \\quad \\text{Hardness (N)} = \\frac{N_{\\text{EDTA}} \\times V_{\\text{EDTA}} \\times 50 \\times 1{,}000}{V_{\\text{sample}}}, \\quad \\text{Alkalinity} = \\frac{N_{\\text{acid}} \\times V_{\\text{acid}} \\times 50 \\times 1{,}000}{V_{\\text{sample}}}",
        "note": "All volumes ($V_{\\text{EDTA}}$, $V_{\\text{acid}}$, $V_{\\text{sample}}$) are in mL. Note that Carbonate Hardness (CH) can also be measured directly by titrating an unboiled sample with standard acid using methyl orange."
      },
      {
        "type": "prose",
        "heading": "Alkalinity of Water & How to Read Titration Volumes ($P$ vs. $T$)",
        "paragraphs": [
          "Alkalinity measures the total acid-neutralizing ions in water: hydroxide ($\\text{OH}^-$), carbonate ($\\text{CO}_3^{2-}$), and bicarbonate ($\\text{HCO}_3^-$). Five combinations can exist: $\\text{OH}^-$ alone, $\\text{CO}_3^{2-}$ alone, $\\text{HCO}_3^-$ alone, $\\text{OH}^- + \\text{CO}_3^{2-}$, or $\\text{CO}_3^{2-} + \\text{HCO}_3^-$. Notice that $\\text{OH}^-$ and $\\text{HCO}_3^-$ can never coexist in significant amounts because they immediately react: $\\text{OH}^- + \\text{HCO}_3^- \\rightarrow \\text{CO}_3^{2-} + \\text{H}_2\\text{O}$.",
          "We identify the ions by titrating with strong acid ($\\text{HCl}$ or $\\text{H}_2\\text{SO}_4$) using two indicators: Phenolphthalein ($P$, endpoint $\\text{pH} \\approx 8.3$) neutralizes all $\\text{OH}^-$ plus exactly half of the $\\text{CO}_3^{2-}$ (converting $\\text{CO}_3^{2-} \\rightarrow \\text{HCO}_3^-$), so $P \\equiv \\text{OH}^- + \\frac{1}{2}\\text{CO}_3^{2-}$. Methyl Orange (or Bromocresol Green–Methyl Red, $T$, endpoint $\\text{pH} \\approx 4.5$) neutralizes everything, so $T \\equiv \\text{OH}^- + \\text{CO}_3^{2-} + \\text{HCO}_3^-$.",
          "How to read the titration volumes without error: Read the wording carefully! (A) Separate experiments (\"200 mL required 20 mL with M.O.; another 200 mL required 8 mL with Ph.Ph.\"): each titration starts fresh from zero, so $V_P = 8\\ \\text{mL}$ and $V_T = 20\\ \\text{mL}$ directly. (B) Sequential titration in the same flask (\"required 20 mL to Ph.Ph. endpoint, and an additional 2.5 mL / 4 mL MORE to M.O. endpoint\"): the M.O. titration continues from where Ph.Ph. stopped, so you MUST add them to get the total acid volume: $V_T = V_P + V_{\\text{additional}}$!"
        ]
      },
      {
        "type": "table",
        "heading": "Alkalinity Case Decision Table ($P$ = Ph.Ph., $T$ = Total M.O.)",
        "headers": [
          "Condition",
          "Ions Present",
          "$\\text{OH}^-$ (ppm)",
          "$\\text{CO}_3^{2-}$ (ppm)",
          "$\\text{HCO}_3^-$ (ppm)"
        ],
        "rows": [
          [
            "$P = 0$",
            "$\\text{HCO}_3^-$ only",
            "$0$",
            "$0$",
            "$T$"
          ],
          [
            "$P = T$",
            "$\\text{OH}^-$ only",
            "$T$",
            "$0$",
            "$0$"
          ],
          [
            "$P = \\frac{1}{2}T$",
            "$\\text{CO}_3^{2-}$ only",
            "$0$",
            "$2P$ ($= T$)",
            "$0$"
          ],
          [
            "$P > \\frac{1}{2}T$",
            "$\\text{OH}^-$ and $\\text{CO}_3^{2-}$",
            "$2P - T$",
            "$2(T - P)$",
            "$0$"
          ],
          [
            "$P < \\frac{1}{2}T$",
            "$\\text{CO}_3^{2-}$ and $\\text{HCO}_3^-$",
            "$0$",
            "$2P$",
            "$T - 2P$"
          ]
        ]
      },
      {
        "type": "traps",
        "heading": "Common Exam Traps",
        "items": [
          {
            "title": "Mixing up Molarity ($\\times 100$) and Normality ($\\times 50$) in the same problem",
            "detail": "Exam problems frequently give EDTA as $0.01\\ M$ for the raw sample and $0.02\\ N$ for the boiled sample (just like Q1!). Always check whether the unit is $M$ (use $100$) or $N$ (use $50$)."
          },
          {
            "title": "Forgetting to add $V_P + V_{\\text{additional}}$ in sequential titrations",
            "detail": "Watch for keywords like \"an additional 2.5 mL\" or \"4 mL MORE\". Those are incremental volumes added after the phenolphthalein endpoint, NOT total $V_T$."
          },
          {
            "title": "Misreading $N/50$ acid normality",
            "detail": "$\\frac{N}{50}$ simply means $N = \\frac{1}{50} = 0.02\\ N$ (and $\\frac{N}{100} = 0.01\\ N$)."
          },
          {
            "title": "Assuming $\\text{OH}^-$ and $\\text{HCO}_3^-$ can appear together",
            "detail": "They neutralize each other into $\\text{CO}_3^{2-} + \\text{H}_2\\text{O}$. Any single water sample has at most two alkalinity ions: either $\\text{OH}^- + \\text{CO}_3^{2-}$ ($P > \\frac{1}{2}T$) or $\\text{CO}_3^{2-} + \\text{HCO}_3^-$ ($P < \\frac{1}{2}T$)."
          },
          {
            "title": "Confusing boiled EDTA result with acid M.O. result",
            "detail": "Titrating a BOILED sample with EDTA gives Permanent Hardness (NCH), whereas titrating an UNBOILED sample with acid to the methyl orange endpoint gives Carbonate/Temporary Hardness (CH)."
          }
        ]
      },
      {
        "type": "example",
        "title": "Total, Permanent & Temporary Hardness (Mixed $M$ and $N$)",
        "given": "$50\\ \\text{mL}$ of raw water required $12\\ \\text{mL}$ of $0.01\\ M$ EDTA (EBT). Another $50\\ \\text{mL}$ was boiled, filtered, and cooled, requiring $10\\ \\text{mL}$ of $0.01\\ N$ EDTA. Find total, permanent, and temporary hardness in $\\text{mg/L}$ as $\\text{CaCO}_3$.",
        "steps": [
          "1. Total Hardness (Molarity formula, $\\times 100$): $\\text{TH} = \\frac{0.01 \\times 12 \\times 100 \\times 1{,}000}{50} = 240\\ \\text{mg/L}$.",
          "2. Permanent Hardness after boiling (Normality formula, $\\times 50$): $\\text{PH} = \\frac{0.01 \\times 10 \\times 50 \\times 1{,}000}{50} = 100\\ \\text{mg/L}$.",
          "3. Temporary Hardness $= \\text{TH} - \\text{PH} = 240 - 100 = 140\\ \\text{mg/L}$."
        ],
        "answer": "Total $= 240\\ \\text{mg/L}$; Permanent $= 100\\ \\text{mg/L}$; Temporary $= 140\\ \\text{mg/L}$"
      },
      {
        "type": "example",
        "title": "Sequential Alkalinity Titration ($P > \\frac{1}{2}T$)",
        "given": "$100\\ \\text{mL}$ of water required $14\\ \\text{mL}$ of $0.02\\ N$ $\\text{HCl}$ to the phenolphthalein endpoint, and an additional $6\\ \\text{mL}$ of the same acid to reach the methyl orange endpoint. Identify the ions and their concentrations in ppm as $\\text{CaCO}_3$.",
        "steps": [
          "1. Read volumes carefully (same flask, sequential): $V_P = 14\\ \\text{mL}$, $V_T = 14 + 6 = 20\\ \\text{mL}$.",
          "2. Convert to ppm as $\\text{CaCO}_3$: $P = \\frac{0.02 \\times 14 \\times 50 \\times 1{,}000}{100} = 140\\ \\text{ppm}$; $T = \\frac{0.02 \\times 20 \\times 50 \\times 1{,}000}{100} = 200\\ \\text{ppm}$.",
          "3. Compare $P$ and $\\frac{1}{2}T$: $P = 140 > \\frac{1}{2}(200) = 100$, so the ions are $\\text{OH}^-$ and $\\text{CO}_3^{2-}$.",
          "4. Calculate each ion: $\\text{OH}^- = 2P - T = 280 - 200 = 80\\ \\text{ppm}$; $\\text{CO}_3^{2-} = 2(T - P) = 2(200 - 140) = 120\\ \\text{ppm}$ (check: $80 + 120 = 200 = T$)."
        ],
        "answer": "$\\text{OH}^- = 80\\ \\text{ppm}$; $\\text{CO}_3^{2-} = 120\\ \\text{ppm}$"
      }
    ]
  },
  "questions": [
    {
      "id": "7.1-q1",
      "number": 1,
      "type": "multipart",
      "prompt": "$100\\ \\text{mL}$ of a water sample required $15\\ \\text{mL}$ of $0.01\\ M$ EDTA using EBT as indicator. In another experiment $100\\ \\text{mL}$ of the same sample was boiled and filtered; the cold solution required $8\\ \\text{mL}$ of $0.02\\ N$ EDTA using EBT. Calculate the total, permanent, and carbonate (temporary) hardness in $\\text{mg/L}$ as $\\text{CaCO}_3$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "fields": [
        {
          "id": "total",
          "label": "Total hardness",
          "unit": "mg/L as CaCO₃",
          "accepted": [
            150
          ],
          "tolerance": 0.02
        },
        {
          "id": "perm",
          "label": "Permanent hardness",
          "unit": "mg/L as CaCO₃",
          "accepted": [
            80
          ],
          "tolerance": 0.02
        },
        {
          "id": "temp",
          "label": "Temporary (carbonate) hardness",
          "unit": "mg/L as CaCO₃",
          "accepted": [
            70
          ],
          "tolerance": 0.02
        }
      ],
      "answerSummary": "Total $= 150\\ \\text{mg/L}$; Permanent $= 80\\ \\text{mg/L}$; Temporary $= 70\\ \\text{mg/L}$",
      "solutionSteps": [
        "Total Hardness (Molarity formula): $= \\frac{0.01 \\times 15 \\times 100 \\times 1{,}000}{100} = 150\\ \\text{mg/L}$ as $\\text{CaCO}_3$.",
        "Permanent Hardness (after boiling, Normality formula): $= \\frac{0.02 \\times 8 \\times 50 \\times 1{,}000}{100} = 80\\ \\text{mg/L}$ as $\\text{CaCO}_3$.",
        "Temporary (Carbonate) Hardness $= 150 - 80 = 70\\ \\text{mg/L}$ as $\\text{CaCO}_3$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "7.1-q2",
      "number": 2,
      "type": "multipart",
      "prompt": "$100\\ \\text{mL}$ of a water sample required $15\\ \\text{mL}$ of $0.01\\ M$ EDTA using EBT as indicator. In another experiment $100\\ \\text{mL}$ of the same sample required $7\\ \\text{mL}$ of $0.02\\ N$ $\\text{H}_2\\text{SO}_4$ using methyl orange. Calculate the total, carbonate (CH), and non-carbonate (NCH) hardness.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "fields": [
        {
          "id": "total",
          "label": "Total hardness",
          "unit": "mg/L as CaCO₃",
          "accepted": [
            150
          ],
          "tolerance": 0.02
        },
        {
          "id": "ch",
          "label": "Carbonate hardness (CH)",
          "unit": "mg/L as CaCO₃",
          "accepted": [
            70
          ],
          "tolerance": 0.02
        },
        {
          "id": "nch",
          "label": "Non-carbonate hardness (NCH)",
          "unit": "mg/L as CaCO₃",
          "accepted": [
            80
          ],
          "tolerance": 0.02
        }
      ],
      "answerSummary": "Total $= 150\\ \\text{mg/L}$; Carbonate (temporary) $= 70\\ \\text{mg/L}$; Non-carbonate (permanent) $= 80\\ \\text{mg/L}$",
      "solutionSteps": [
        "Total Hardness $= \\frac{0.01 \\times 15 \\times 100 \\times 1{,}000}{100} = 150\\ \\text{mg/L}$.",
        "Carbonate Hardness ($= \\text{M.O.}$ alkalinity) $= \\frac{0.02 \\times 7 \\times 50 \\times 1{,}000}{100} = 70\\ \\text{mg/L}$.",
        "Non-carbonate Hardness $= 150 - 70 = 80\\ \\text{mg/L}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "7.1-q3",
      "number": 3,
      "type": "multipart",
      "prompt": "$200\\ \\text{mL}$ of a water sample required $20\\ \\text{mL}$ of $\\frac{N}{50}$ $\\text{HCl}$ using methyl orange. Another $200\\ \\text{mL}$ of the same sample required $8\\ \\text{mL}$ of $\\frac{N}{50}$ $\\text{HCl}$ using phenolphthalein. Identify the ions causing alkalinity and express each in $\\text{mg/L}$ as $\\text{CaCO}_3$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "fields": [
        {
          "id": "ions",
          "label": "Alkalinity ions present",
          "inputType": "select",
          "options": [
            "OH⁻ only",
            "CO₃²⁻ only",
            "HCO₃⁻ only",
            "OH⁻ and CO₃²⁻",
            "CO₃²⁻ and HCO₃⁻"
          ],
          "correct": "CO₃²⁻ and HCO₃⁻"
        },
        {
          "id": "oh",
          "label": "$\\text{OH}^-$ concentration (enter 0 if absent)",
          "unit": "mg/L as CaCO₃",
          "accepted": [
            0
          ],
          "tolerance": 0.02
        },
        {
          "id": "co3",
          "label": "$\\text{CO}_3^{2-}$ concentration (enter 0 if absent)",
          "unit": "mg/L as CaCO₃",
          "accepted": [
            80
          ],
          "tolerance": 0.02
        },
        {
          "id": "hco3",
          "label": "$\\text{HCO}_3^-$ concentration (enter 0 if absent)",
          "unit": "mg/L as CaCO₃",
          "accepted": [
            20
          ],
          "tolerance": 0.02
        }
      ],
      "answerSummary": "$\\text{CO}_3^{2-} = 80\\ \\text{ppm}$; $\\text{HCO}_3^- = 20\\ \\text{ppm}$ ($P < \\frac{1}{2}T$)",
      "solutionSteps": [
        "Separate $200\\ \\text{mL}$ samples with $\\frac{N}{50} = 0.02\\ N$ $\\text{HCl}$: $V_P = 8\\ \\text{mL}$ and $V_T = 20\\ \\text{mL}$.",
        "$P = \\frac{0.02 \\times 8 \\times 50 \\times 1{,}000}{200} = 40\\ \\text{ppm}$; $T = \\frac{0.02 \\times 20 \\times 50 \\times 1{,}000}{200} = 100\\ \\text{ppm}$.",
        "Since $P\\ (40) < \\frac{1}{2}T\\ (50)$, the ions present are $\\text{CO}_3^{2-}$ and $\\text{HCO}_3^-$ ($\\text{OH}^- = 0$).",
        "$\\text{CO}_3^{2-} = 2P = 80\\ \\text{ppm}$; $\\text{HCO}_3^- = T - 2P = 100 - 80 = 20\\ \\text{ppm}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "7.1-q4",
      "number": 4,
      "type": "multipart",
      "prompt": "$100\\ \\text{mL}$ of a water sample required $20\\ \\text{mL}$ of $0.02\\ N$ $\\text{HCl}$ to reach the phenolphthalein endpoint, and an additional $2.5\\ \\text{mL}$ to reach the methyl orange endpoint. Determine the ions and their concentrations in ppm as $\\text{CaCO}_3$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "fields": [
        {
          "id": "ions",
          "label": "Alkalinity ions present",
          "inputType": "select",
          "options": [
            "OH⁻ only",
            "CO₃²⁻ only",
            "HCO₃⁻ only",
            "OH⁻ and CO₃²⁻",
            "CO₃²⁻ and HCO₃⁻"
          ],
          "correct": "OH⁻ and CO₃²⁻"
        },
        {
          "id": "oh",
          "label": "$\\text{OH}^-$ concentration (enter 0 if absent)",
          "unit": "ppm as CaCO₃",
          "accepted": [
            175
          ],
          "tolerance": 0.02
        },
        {
          "id": "co3",
          "label": "$\\text{CO}_3^{2-}$ concentration (enter 0 if absent)",
          "unit": "ppm as CaCO₃",
          "accepted": [
            50
          ],
          "tolerance": 0.02
        },
        {
          "id": "hco3",
          "label": "$\\text{HCO}_3^-$ concentration (enter 0 if absent)",
          "unit": "ppm as CaCO₃",
          "accepted": [
            0
          ],
          "tolerance": 0.02
        }
      ],
      "answerSummary": "$\\text{OH}^- = 175\\ \\text{ppm}$; $\\text{CO}_3^{2-} = 50\\ \\text{ppm}$ ($P > \\frac{1}{2}T$)",
      "solutionSteps": [
        "$P = \\frac{0.02 \\times 20 \\times 50 \\times 1{,}000}{100} = 200\\ \\text{ppm}$.",
        "Sequential titration on the same flask: $T_{\\text{vol}} = 20 + 2.5 = 22.5\\ \\text{mL} \\Rightarrow T = \\frac{0.02 \\times 22.5 \\times 50 \\times 1{,}000}{100} = 225\\ \\text{ppm}$.",
        "Since $P\\ (200) > \\frac{1}{2}T\\ (112.5)$, the ions present are $\\text{OH}^-$ and $\\text{CO}_3^{2-}$ ($\\text{HCO}_3^- = 0$).",
        "$\\text{OH}^- = 2P - T = 400 - 225 = 175\\ \\text{ppm}$; $\\text{CO}_3^{2-} = 2(T - P) = 2(225 - 200) = 50\\ \\text{ppm}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "7.1-q5",
      "number": 5,
      "type": "multipart",
      "prompt": "$200\\ \\text{mL}$ of water gave NO colour with phenolphthalein, and required $20\\ \\text{mL}$ of $0.02\\ N$ $\\text{H}_2\\text{SO}_4$ with methyl orange. Identify the alkalinity ion and calculate its concentration in ppm.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "fields": [
        {
          "id": "ions",
          "label": "Alkalinity ion present",
          "inputType": "select",
          "options": [
            "OH⁻ only",
            "CO₃²⁻ only",
            "HCO₃⁻ only",
            "OH⁻ and CO₃²⁻",
            "CO₃²⁻ and HCO₃⁻"
          ],
          "correct": "HCO₃⁻ only"
        },
        {
          "id": "conc",
          "label": "Concentration",
          "unit": "ppm as CaCO₃",
          "accepted": [
            100
          ],
          "tolerance": 0.02
        }
      ],
      "answerSummary": "$\\text{HCO}_3^-$ only $= 100\\ \\text{ppm}$ ($P = 0$)",
      "solutionSteps": [
        "No colour with phenolphthalein means $P = 0$, so alkalinity is due to $\\text{HCO}_3^-$ only.",
        "$\\text{HCO}_3^- = T = \\frac{0.02 \\times 20 \\times 50 \\times 1{,}000}{200} = 100\\ \\text{ppm}$ as $\\text{CaCO}_3$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "7.1-q6",
      "number": 6,
      "type": "multipart",
      "prompt": "$500\\ \\text{mL}$ of a water sample required $8\\ \\text{mL}$ of $0.01\\ N$ $\\text{HCl}$ to the phenolphthalein endpoint and $4\\ \\text{mL}$ MORE to the methyl orange endpoint. Which ions cause alkalinity and what are their concentrations?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "fields": [
        {
          "id": "ions",
          "label": "Alkalinity ions present",
          "inputType": "select",
          "options": [
            "OH⁻ only",
            "CO₃²⁻ only",
            "HCO₃⁻ only",
            "OH⁻ and CO₃²⁻",
            "CO₃²⁻ and HCO₃⁻"
          ],
          "correct": "OH⁻ and CO₃²⁻"
        },
        {
          "id": "oh",
          "label": "$\\text{OH}^-$ concentration (enter 0 if absent)",
          "unit": "ppm as CaCO₃",
          "accepted": [
            4
          ],
          "tolerance": 0.02
        },
        {
          "id": "co3",
          "label": "$\\text{CO}_3^{2-}$ concentration (enter 0 if absent)",
          "unit": "ppm as CaCO₃",
          "accepted": [
            8
          ],
          "tolerance": 0.02
        },
        {
          "id": "hco3",
          "label": "$\\text{HCO}_3^-$ concentration (enter 0 if absent)",
          "unit": "ppm as CaCO₃",
          "accepted": [
            0
          ],
          "tolerance": 0.02
        }
      ],
      "answerSummary": "$\\text{OH}^- = 4\\ \\text{ppm}$; $\\text{CO}_3^{2-} = 8\\ \\text{ppm}$ ($P > \\frac{1}{2}T$)",
      "solutionSteps": [
        "$P = \\frac{0.01 \\times 8 \\times 50 \\times 1{,}000}{500} = 8\\ \\text{ppm}$.",
        "Sequential titration: $T_{\\text{vol}} = 8 + 4 = 12\\ \\text{mL} \\Rightarrow T = \\frac{0.01 \\times 12 \\times 50 \\times 1{,}000}{500} = 12\\ \\text{ppm}$.",
        "Since $P\\ (8) > \\frac{1}{2}T\\ (6)$, ions present are $\\text{OH}^-$ and $\\text{CO}_3^{2-}$ ($\\text{HCO}_3^- = 0$).",
        "$\\text{OH}^- = 2P - T = 16 - 12 = 4\\ \\text{ppm}$; $\\text{CO}_3^{2-} = 2(T - P) = 2(12 - 8) = 8\\ \\text{ppm}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "7.1-q7",
      "number": 7,
      "type": "mcq",
      "prompt": "When a zeolite water softener bed becomes exhausted (saturated with $\\text{Ca}^{2+}$ and $\\text{Mg}^{2+}$), how is it regenerated?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "By boiling with pure water"
        },
        {
          "key": "b",
          "label": "By flushing with concentrated $\\text{NaCl}$ brine solution"
        },
        {
          "key": "c",
          "label": "By treating with $\\text{CaCO}_3$"
        },
        {
          "key": "d",
          "label": "By exposing to sunlight"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) By flushing with concentrated $\\text{NaCl}$ brine solution",
      "solutionSteps": [
        "$\\text{CaZ} + 2\\,\\text{NaCl} \\rightarrow \\text{Na}_2\\text{Z} + \\text{CaCl}_2$ (and $\\text{MgZ} + 2\\,\\text{NaCl} \\rightarrow \\text{Na}_2\\text{Z} + \\text{MgCl}_2$). The zeolite loses hardness ions and regains sodium ions."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    }
  ]
};
window.CHEM_DATA.lessons["7.2"] = {
  "id": "7.2",
  "chapter": 7,
  "chapterTitle": "Water Treatment & Cement",
  "title": "Chemistry of Portland Cement",
  "shortTitle": "Portland Cement",
  "questionCount": 14,
  "explanation": {
    "overview": "Portland cement is manufactured by firing calcium-rich and silica-rich raw materials through a rotary kiln up to $1{,}450\\ ^\\circ\\text{C}$ to form clinker nodules, then grinding the cooled clinker with $4\\text{–}5\\%$ gypsum. Understanding each clinker phase explains why cement sets in hours ($\\text{C}_3\\text{A}$ hydration) and hardens into high-strength concrete over days and months ($\\text{C}_3\\text{S}$ hydrolysis and $\\text{C}_2\\text{S}$).",
    "readingTime": "8 min",
    "sections": [
      {
        "type": "list",
        "heading": "Raw Materials & Additives",
        "intro": "Portland cement manufacture starts by grinding and blending three groups of ingredients:",
        "items": [
          "Calcium-rich (calcareous) materials: limestone ($\\text{CaCO}_3$), chalk, or marl.",
          "Silica-rich (argillaceous) materials: clay, shale, or silica sand ($\\text{SiO}_2$).",
          "Fluxing oxides ($\\text{Al}_2\\text{O}_3$ and $\\text{Fe}_2\\text{O}_3$): lower the kiln clinkering temperature from $\\sim 2{,}000\\ ^\\circ\\text{C}$ down to $1{,}450\\ ^\\circ\\text{C}$, saving enormous fuel energy.",
          "Gypsum ($\\text{CaSO}_4\\cdot 2\\text{H}_2\\text{O}$, $4\\text{–}5\\%$): added AFTER the clinker cools to regulate setting time and prevent violent flash setting of $\\text{C}_3\\text{A}$.",
          "Calcium nitrite ($\\text{Ca(NO}_2)_2$): corrosion inhibitor added to protect reinforcing steel rebar inside concrete from chloride-induced rusting."
        ]
      },
      {
        "type": "table",
        "heading": "Rotary Kiln Temperature Zones & Process Steps",
        "intro": "After grinding and mixing, the raw feed travels down an inclined rotating furnace through four progressive temperature zones, followed by air cooling and gypsum grinding:",
        "headers": [
          "Stage / Zone",
          "Temperature",
          "What Happens"
        ],
        "rows": [
          [
            "1. Drying / Preheating",
            "$< 400\\ ^\\circ\\text{C}$",
            "Free moisture evaporates and raw meal warms up."
          ],
          [
            "2. Calcination",
            "$400\\text{–}1{,}200\\ ^\\circ\\text{C}$",
            "Limestone decomposes: $\\text{CaCO}_3 \\rightarrow \\text{CaO} + \\text{CO}_2\\uparrow$; clay dehydrates."
          ],
          [
            "3. Reaction / Sintering",
            "$1{,}200\\text{–}1{,}400\\ ^\\circ\\text{C}$",
            "$\\text{CaO}$ begins combining with $\\text{SiO}_2$, $\\text{Al}_2\\text{O}_3$, and $\\text{Fe}_2\\text{O}_3$."
          ],
          [
            "4. Clinkering",
            "$1{,}400\\text{–}1{,}450\\ ^\\circ\\text{C}$",
            "Partial melting occurs; nodules of clinker phases ($\\text{C}_3\\text{S}$, $\\text{C}_2\\text{S}$, $\\text{C}_3\\text{A}$, $\\text{C}_4\\text{AF}$) form."
          ],
          [
            "5. Cooling & Finishing",
            "Cold-air cooler",
            "Hot clinker is cooled with cold air, blended with $4\\text{–}5\\%$ gypsum, and ground into fine Portland cement."
          ]
        ]
      },
      {
        "type": "diagram",
        "src": "diagrams/image44.png",
        "caption": "Portland cement manufacturing process through the rotary kiln furnace, cold-air cooler, and gypsum grinding stage."
      },
      {
        "type": "table",
        "heading": "Clinker Compounds, Cement Shorthand & Roles",
        "intro": "Cement chemists use one-letter oxide shorthand: $C = \\text{CaO}$, $S = \\text{SiO}_2$, $A = \\text{Al}_2\\text{O}_3$, $F = \\text{Fe}_2\\text{O}_3$, and $M = \\text{MgO}$ (magnesium oxide, a minor clinker constituent).",
        "headers": [
          "Shorthand",
          "Chemical Name",
          "Formula",
          "Primary Role in Cement"
        ],
        "rows": [
          [
            "$\\text{C}_3\\text{S}$",
            "Tricalcium silicate",
            "$3\\text{CaO}\\cdot\\text{SiO}_2$",
            "Main strength: drives initial strength ($7\\text{–}8\\ \\text{days}$) and contributes to final strength via hydrolysis."
          ],
          [
            "$\\text{C}_2\\text{S}$",
            "Dicalcium silicate",
            "$2\\text{CaO}\\cdot\\text{SiO}_2$",
            "Slow hardening: builds long-term / final strength (up to $\\sim 1\\ \\text{year}$) together with $\\text{C}_3\\text{S}$."
          ],
          [
            "$\\text{C}_3\\text{A}$",
            "Tricalcium aluminate",
            "$3\\text{CaO}\\cdot\\text{Al}_2\\text{O}_3$",
            "Fastest hydration with water; drives initial setting (would cause flash set without gypsum)."
          ],
          [
            "$\\text{C}_4\\text{AF}$",
            "Tetracalcium aluminoferrite",
            "$4\\text{CaO}\\cdot\\text{Al}_2\\text{O}_3\\cdot\\text{Fe}_2\\text{O}_3$",
            "Lowers clinkering temperature (flux); minor strength contribution."
          ],
          [
            "$M$",
            "Magnesium oxide",
            "$\\text{MgO}$",
            "Minor oxide present in clinker from raw limestone."
          ],
          [
            "Gypsum (additive)",
            "Calcium sulphate dihydrate",
            "$\\text{CaSO}_4\\cdot 2\\text{H}_2\\text{O}$ ($4\\text{–}5\\%$)",
            "Not a clinker phase; added after cooling to retard $\\text{C}_3\\text{A}$ hydration and control setting time."
          ]
        ]
      },
      {
        "type": "prose",
        "heading": "Mechanism of Setting vs. Hardening (Hydration vs. Hydrolysis)",
        "paragraphs": [
          "When Portland cement is mixed with water, stiffening (setting) and strength development (hardening) occur through two distinct chemical mechanisms:",
          "Hydration (water absorption) occurs for $\\text{C}_3\\text{A}$. It reacts fastest with water to form crystalline tricalcium aluminate hexahydrate ($3\\text{CaO}\\cdot\\text{Al}_2\\text{O}_3\\cdot 6\\text{H}_2\\text{O}$), which is responsible for initial setting. Because this reaction is very rapid and exothermic, $4\\text{–}5\\%$ gypsum is always ground with the cooled clinker to slow it down and prevent flash setting.",
          "Hydrolysis (decomposition by water) occurs for $\\text{C}_3\\text{S}$. Water breaks down tricalcium silicate into a dense hydrated dicalcium silicate gel ($2\\text{CaO}\\cdot\\text{SiO}_2\\cdot 2\\text{H}_2\\text{O}$) plus calcium hydroxide ($\\text{Ca(OH)}_2$), which is responsible for hardening and the primary strength of concrete."
        ]
      },
      {
        "type": "formula",
        "heading": "Key Setting & Hardening Reactions",
        "latex": "\\begin{aligned} \\text{Setting (Hydration of }\\text{C}_3\\text{A):} &\\quad 3\\text{CaO}\\cdot\\text{Al}_2\\text{O}_3 + 6\\,\\text{H}_2\\text{O} \\longrightarrow 3\\text{CaO}\\cdot\\text{Al}_2\\text{O}_3\\cdot 6\\text{H}_2\\text{O} \\\\ \\text{Hardening (Hydrolysis of }\\text{C}_3\\text{S):} &\\quad 3\\text{CaO}\\cdot\\text{SiO}_2 + n\\,\\text{H}_2\\text{O} \\longrightarrow 2\\text{CaO}\\cdot\\text{SiO}_2\\cdot 2\\text{H}_2\\text{O} + \\text{Ca(OH)}_2 + (n-3)\\,\\text{H}_2\\text{O} \\end{aligned}",
        "note": "Memorize which process belongs to which phase: Hydration = $\\text{C}_3\\text{A}$ = Setting; Hydrolysis = $\\text{C}_3\\text{S}$ = Hardening (main strength)."
      },
      {
        "type": "list",
        "heading": "The Four Microstructural Stages of Setting & Hardening",
        "items": [
          "Stage 1 — At the beginning: Dispersion of cement (clinker) grains in water.",
          "Stage 2 — After a few minutes: Cement begins reacting with water, forming a small amount of hydration product coating each grain.",
          "Stage 3 — After a few hours (Setting): Hydration products grow outward and join up between neighboring grains, causing the paste to stiffen.",
          "Stage 4 — After a few days (Hardening): Hydration products become dense and interlocking, filling the pore space and developing high mechanical strength."
        ]
      },
      {
        "type": "diagram",
        "src": "diagrams/image45.png",
        "caption": "Four microstructural stages of Portland cement setting (few hours) and hardening (few days)."
      },
      {
        "type": "traps",
        "heading": "Common Exam Traps",
        "items": [
          {
            "title": "Calling gypsum a clinker compound",
            "detail": "Gypsum ($\\text{CaSO}_4\\cdot 2\\text{H}_2\\text{O}$) is NOT formed inside the rotary kiln; it is added ($4\\text{–}5\\%$) AFTER the clinker leaves the cooler."
          },
          {
            "title": "Swapping Hydration ($\\text{C}_3\\text{A}$) and Hydrolysis ($\\text{C}_3\\text{S}$)",
            "detail": "Hydration absorbs water into $\\text{C}_3\\text{A}$ (drives initial setting). Hydrolysis splits $\\text{C}_3\\text{S}$ with water into hydrated $\\text{C}_2\\text{S}$ + $\\text{Ca(OH)}_2$ (drives hardening/strength)."
          },
          {
            "title": "Mixing up \"few hours\" vs. \"few days\"",
            "detail": "A few hours = Setting (products join up, paste stiffens). A few days = Hardening (dense gel builds high strength)."
          },
          {
            "title": "Confusing fluxing oxides with corrosion inhibitors",
            "detail": "$\\text{Al}_2\\text{O}_3$ and $\\text{Fe}_2\\text{O}_3$ lower the kiln temperature ($2{,}000 \\to 1{,}450\\ ^\\circ\\text{C}$), whereas calcium nitrite $\\text{Ca(NO}_2)_2$ protects embedded steel rebar from corrosion."
          }
        ]
      },
      {
        "type": "example",
        "title": "Diagnosing Cement Chemistry & Additive Problems",
        "given": "A construction batch of fresh cement paste stiffens violently inside the mixer within 10 minutes before it can be poured, and the finished marine bridge pier later shows rust staining around its steel rebar. Identify: (a) which clinker compound caused the rapid stiffening, (b) what missing post-kiln additive prevents it, and (c) which additive should be specified to protect the steel rebar.",
        "steps": [
          "1. Rapid stiffening right after water addition (flash set) is caused by the fastest-hydrating clinker phase: tricalcium aluminate, $\\text{C}_3\\text{A}$ ($3\\text{CaO}\\cdot\\text{Al}_2\\text{O}_3$).",
          "2. Adding $4\\text{–}5\\%$ gypsum ($\\text{CaSO}_4\\cdot 2\\text{H}_2\\text{O}$) during final clinker grinding retards $\\text{C}_3\\text{A}$ hydration and prevents flash setting.",
          "3. To protect reinforcing steel inside marine concrete against chloride-induced corrosion, specify calcium nitrite, $\\text{Ca(NO}_2)_2$, as a corrosion inhibitor."
        ],
        "answer": "(a) $\\text{C}_3\\text{A}$; (b) $4\\text{–}5\\%$ gypsum ($\\text{CaSO}_4\\cdot 2\\text{H}_2\\text{O}$); (c) calcium nitrite, $\\text{Ca(NO}_2)_2$"
      }
    ]
  },
  "questions": [
    {
      "id": "7.2-q1",
      "number": 1,
      "type": "mcq",
      "prompt": "Which of the following is NOT a raw material for Portland cement manufacturing?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Limestone"
        },
        {
          "key": "b",
          "label": "Clay"
        },
        {
          "key": "c",
          "label": "Shale"
        },
        {
          "key": "d",
          "label": "Diorite"
        }
      ],
      "correctOption": "d",
      "answerSummary": "(d) Diorite",
      "solutionSteps": [
        "Portland cement requires calcium-rich (limestone, chalk) and silica/alumina-rich (clay, shale, sand) raw materials—not diorite."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "7.2-q2",
      "number": 2,
      "type": "mcq",
      "prompt": "Which of the following is NOT a clinker compound?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$\\text{C}_3\\text{S}$"
        },
        {
          "key": "b",
          "label": "$\\text{C}_2\\text{S}$"
        },
        {
          "key": "c",
          "label": "$\\text{C}_3\\text{A}$"
        },
        {
          "key": "d",
          "label": "Gypsum ($\\text{CaSO}_4\\cdot 2\\text{H}_2\\text{O}$)"
        }
      ],
      "correctOption": "d",
      "answerSummary": "(d) Gypsum ($\\text{CaSO}_4\\cdot 2\\text{H}_2\\text{O}$)",
      "solutionSteps": [
        "Gypsum is NOT formed inside the rotary kiln; it is added ($4\\text{–}5\\%$) and ground AFTER the clinker cools."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "7.2-q3",
      "number": 3,
      "type": "mcq",
      "prompt": "Which oxides act as fluxing agents to lower the clinkering temperature in the rotary kiln?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$\\text{SiO}_2$ and $\\text{CaO}$"
        },
        {
          "key": "b",
          "label": "$\\text{Al}_2\\text{O}_3$ and $\\text{Fe}_2\\text{O}_3$"
        },
        {
          "key": "c",
          "label": "$\\text{MgO}$ and $\\text{Na}_2\\text{O}$"
        },
        {
          "key": "d",
          "label": "$\\text{SO}_3$ and $\\text{CO}_2$"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) $\\text{Al}_2\\text{O}_3$ and $\\text{Fe}_2\\text{O}_3$",
      "solutionSteps": [
        "Alumina ($\\text{Al}_2\\text{O}_3$) and ferric oxide ($\\text{Fe}_2\\text{O}_3$) act as fluxes that lower the required sintering/clinkering temperature from $\\sim 2{,}000\\ ^\\circ\\text{C}$ to $1{,}450\\ ^\\circ\\text{C}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "7.2-q4",
      "number": 4,
      "type": "selfcheck",
      "prompt": "Fill in the clinker shorthand symbols and chemical names: (a) $3\\text{CaO}\\cdot\\text{SiO}_2$ (b) $2\\text{CaO}\\cdot\\text{SiO}_2$ (c) $3\\text{CaO}\\cdot\\text{Al}_2\\text{O}_3$ (d) $4\\text{CaO}\\cdot\\text{Al}_2\\text{O}_3\\cdot\\text{Fe}_2\\text{O}_3$",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "selfCheckHint": "Write the shorthand symbol and full chemical name for each of (a)–(d), then reveal the model table to check.",
      "answerSummary": "(a) $\\text{C}_3\\text{S}$ (Tricalcium silicate); (b) $\\text{C}_2\\text{S}$ (Dicalcium silicate); (c) $\\text{C}_3\\text{A}$ (Tricalcium aluminate); (d) $\\text{C}_4\\text{AF}$ (Tetracalcium aluminoferrite)",
      "solutionSteps": [
        "Standard cement oxide notation: $C = \\text{CaO}$, $S = \\text{SiO}_2$, $A = \\text{Al}_2\\text{O}_3$, $F = \\text{Fe}_2\\text{O}_3$.",
        "Compare each symbol and chemical name against the summary table below."
      ],
      "solutionTable": {
        "headers": [
          "Part",
          "Formula",
          "Shorthand",
          "Chemical Name"
        ],
        "rows": [
          [
            "(a)",
            "$3\\text{CaO}\\cdot\\text{SiO}_2$",
            "$\\text{C}_3\\text{S}$",
            "Tricalcium silicate"
          ],
          [
            "(b)",
            "$2\\text{CaO}\\cdot\\text{SiO}_2$",
            "$\\text{C}_2\\text{S}$",
            "Dicalcium silicate"
          ],
          [
            "(c)",
            "$3\\text{CaO}\\cdot\\text{Al}_2\\text{O}_3$",
            "$\\text{C}_3\\text{A}$",
            "Tricalcium aluminate"
          ],
          [
            "(d)",
            "$4\\text{CaO}\\cdot\\text{Al}_2\\text{O}_3\\cdot\\text{Fe}_2\\text{O}_3$",
            "$\\text{C}_4\\text{AF}$",
            "Tetracalcium aluminoferrite"
          ]
        ]
      },
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "7.2-q5",
      "number": 5,
      "type": "mcq",
      "prompt": "Which clinker compound is primarily responsible for the initial setting of cement?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$\\text{C}_2\\text{S}$"
        },
        {
          "key": "b",
          "label": "$\\text{C}_3\\text{S}$"
        },
        {
          "key": "c",
          "label": "$\\text{C}_3\\text{A}$"
        },
        {
          "key": "d",
          "label": "$\\text{C}_4\\text{AF}$"
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) $\\text{C}_3\\text{A}$ (Tricalcium aluminate)",
      "solutionSteps": [
        "$\\text{C}_3\\text{A}$ hydrates most rapidly upon mixing with water and drives initial setting."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "7.2-q6",
      "number": 6,
      "type": "mcq",
      "prompt": "Which clinker compounds are responsible for the strength (hardening) of Portland cement?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$\\text{C}_3\\text{S}$ and $\\text{C}_2\\text{S}$"
        },
        {
          "key": "b",
          "label": "$\\text{C}_3\\text{A}$ and gypsum"
        },
        {
          "key": "c",
          "label": "$\\text{C}_4\\text{AF}$ only"
        },
        {
          "key": "d",
          "label": "$\\text{CaCO}_3$ and $\\text{Fe}_2\\text{O}_3$"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) $\\text{C}_3\\text{S}$ and $\\text{C}_2\\text{S}$",
      "solutionSteps": [
        "$\\text{C}_3\\text{S}$ provides early and main strength ($7\\text{–}8\\ \\text{days}$); $\\text{C}_2\\text{S}$ contributes slow, long-term strength (up to $\\sim 1\\ \\text{year}$)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "7.2-q7",
      "number": 7,
      "type": "mcq",
      "prompt": "The main strength of Portland cement comes mainly from:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Tricalcium silicate ($\\text{C}_3\\text{S}$)"
        },
        {
          "key": "b",
          "label": "Tricalcium aluminate ($\\text{C}_3\\text{A}$)"
        },
        {
          "key": "c",
          "label": "Gypsum"
        },
        {
          "key": "d",
          "label": "Limestone"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) Tricalcium silicate ($\\text{C}_3\\text{S}$)",
      "solutionSteps": [
        "$\\text{C}_3\\text{S}$ is the primary strength-generating constituent of hydrated cement paste."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "7.2-q8",
      "number": 8,
      "type": "mcq",
      "prompt": "The reaction $3\\text{CaO}\\cdot\\text{SiO}_2 + n\\,\\text{H}_2\\text{O} \\rightarrow 2\\text{CaO}\\cdot\\text{SiO}_2\\cdot 2\\text{H}_2\\text{O} + \\text{Ca(OH)}_2 + (n-3)\\,\\text{H}_2\\text{O}$ represents:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Hydration of $\\text{C}_3\\text{A}$"
        },
        {
          "key": "b",
          "label": "Hydrolysis of $\\text{C}_3\\text{S}$"
        },
        {
          "key": "c",
          "label": "Calcination of limestone"
        },
        {
          "key": "d",
          "label": "Carbonation"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) Hydrolysis of $\\text{C}_3\\text{S}$",
      "solutionSteps": [
        "$\\text{C}_3\\text{S}$ is decomposed by water (hydrolysis) into hydrated dicalcium silicate (providing strength) and $\\text{Ca(OH)}_2$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "7.2-q9",
      "number": 9,
      "type": "mcq",
      "prompt": "Which compound undergoes the fastest hydration reaction when water is added to cement?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$\\text{C}_2\\text{S}$"
        },
        {
          "key": "b",
          "label": "$\\text{C}_3\\text{S}$"
        },
        {
          "key": "c",
          "label": "$\\text{C}_3\\text{A}$"
        },
        {
          "key": "d",
          "label": "$\\text{C}_4\\text{AF}$"
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) $\\text{C}_3\\text{A}$",
      "solutionSteps": [
        "$\\text{C}_3\\text{A}$ reacts almost immediately with water; gypsum is added to retard it and avoid flash setting."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "7.2-q10",
      "number": 10,
      "type": "mcq",
      "prompt": "The stage occurring after a \"few hours\" when hydration products join up is called:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Dispersion"
        },
        {
          "key": "b",
          "label": "Setting"
        },
        {
          "key": "c",
          "label": "Hardening"
        },
        {
          "key": "d",
          "label": "Sintering"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) Setting",
      "solutionSteps": [
        "After a few hours, hydration products grow and bridge between clinker grains—this stiffening stage is Setting."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "7.2-q11",
      "number": 11,
      "type": "mcq",
      "prompt": "The stage occurring after a \"few days\" when a dense gel develops high strength is called:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Dispersion"
        },
        {
          "key": "b",
          "label": "Setting"
        },
        {
          "key": "c",
          "label": "Hardening"
        },
        {
          "key": "d",
          "label": "Flash set"
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) Hardening",
      "solutionSteps": [
        "After a few days, a dense interlocking gel fills the spaces between grains and builds high strength—this stage is Hardening."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "7.2-q12",
      "number": 12,
      "type": "mcq",
      "prompt": "Why is $4\\text{–}5\\%$ gypsum added to cooled clinker?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "To accelerate flash setting"
        },
        {
          "key": "b",
          "label": "To prevent flash setting by retarding the hydration rate of $\\text{C}_3\\text{A}$"
        },
        {
          "key": "c",
          "label": "To lower kiln temperature"
        },
        {
          "key": "d",
          "label": "To increase alkalinity"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) To prevent flash setting by retarding the hydration rate of $\\text{C}_3\\text{A}$",
      "solutionSteps": [
        "Without gypsum, $\\text{C}_3\\text{A}$ hydrates violently and the cement sets almost instantly (flash set), leaving no working time to pour."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "7.2-q13",
      "number": 13,
      "type": "mcq",
      "prompt": "Which additive acts as a corrosion inhibitor for reinforcing steel inside concrete?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Gypsum ($\\text{CaSO}_4\\cdot 2\\text{H}_2\\text{O}$)"
        },
        {
          "key": "b",
          "label": "Calcium nitrite, $\\text{Ca(NO}_2)_2$"
        },
        {
          "key": "c",
          "label": "Silica sand"
        },
        {
          "key": "d",
          "label": "Ferric oxide"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) Calcium nitrite, $\\text{Ca(NO}_2)_2$",
      "solutionSteps": [
        "Calcium nitrite, $\\text{Ca(NO}_2)_2$, passivates steel rebar against chloride-induced corrosion in reinforced concrete."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "7.2-q14",
      "number": 14,
      "type": "selfcheck",
      "prompt": "Explain the mechanism of setting and hardening of Portland cement with chemical equations and a labelled sketch of the four stages.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "selfCheckHint": "Write the C₃A hydration equation, the C₃S hydrolysis equation, and sketch the four stages (at beginning, few minutes, few hours, few days), then reveal the model answer.",
      "answerSummary": "Hydration of $\\text{C}_3\\text{A}$ (setting) + Hydrolysis of $\\text{C}_3\\text{S}$ (hardening); four microstructural stages shown below.",
      "solutionSteps": [
        "1. Initial setting (hydration of $\\text{C}_3\\text{A}$): $3\\text{CaO}\\cdot\\text{Al}_2\\text{O}_3 + 6\\,\\text{H}_2\\text{O} \\rightarrow 3\\text{CaO}\\cdot\\text{Al}_2\\text{O}_3\\cdot 6\\text{H}_2\\text{O}$ (or $\\text{C}_3\\text{A} + 6\\,\\text{H}_2\\text{O} \\rightarrow \\text{C}_3\\text{A}\\cdot 6\\text{H}_2\\text{O}$), controlled by $4\\text{–}5\\%$ gypsum to prevent flash setting.",
        "2. Hardening (hydrolysis of $\\text{C}_3\\text{S}$): $3\\text{CaO}\\cdot\\text{SiO}_2 + n\\,\\text{H}_2\\text{O} \\rightarrow 2\\text{CaO}\\cdot\\text{SiO}_2\\cdot 2\\text{H}_2\\text{O} + \\text{Ca(OH)}_2 + (n-3)\\,\\text{H}_2\\text{O}$ (main strength).",
        "3. Four stages: (1) At the beginning — dispersion of clinker grains in water; (2) Few minutes — small amount of hydration products form around grains; (3) Few hours — products increase and join up (Setting); (4) Few days — dense interlocking gel forms (Hardening)."
      ],
      "solutionTable": null,
      "solutionDiagram": "diagrams/image45.png",
      "solutionDiagramCaption": "Solution diagram for Q14: four stages of Portland cement setting and hardening."
    }
  ]
};
