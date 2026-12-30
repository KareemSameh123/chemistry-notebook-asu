/* Auto-generated chapter data module (includes workbook + audited source PDF questions) */
window.CHEM_DATA = window.CHEM_DATA || { lessons: {} };

window.CHEM_DATA.lessons["5.1"] = {
  "id": "5.1",
  "chapter": 5,
  "chapterTitle": "Thermodynamics",
  "title": "The First Law of Thermodynamics",
  "shortTitle": "First Law",
  "questionCount": 23,
  "explanation": {
    "overview": "The First Law of Thermodynamics is conservation of energy applied to chemical systems: heat ($q$) and work ($w$) are the two ways energy crosses a system boundary to change its internal energy ($\\Delta E$). Mastering this course's sign convention ($\\Delta E = q - w$) and recognizing constant-volume vs. constant-pressure keywords lets you convert effortlessly between $q_v$ ($\\Delta E$) and $q_p$ ($\\Delta H$).",
    "readingTime": "9 min",
    "sections": [
      {
        "type": "prose",
        "heading": "Statement, Proof & Course Sign Convention",
        "paragraphs": [
          "The First Law states that (1) heat and work are forms of energy, (2) energy can neither be created nor destroyed, and (3) energy can only be transformed from one form to another. If a system starts with internal energy $E_i = \\text{KE} + \\text{PE}$, absorbs heat $q$, and performs work $w$ on its surroundings, its final internal energy is $E_f = E_i + q - w$, giving $\\Delta E = q - w$.",
          "Watch the course sign convention carefully: Heat $q$ is positive ($+$) when absorbed by the system (endothermic) and negative ($-$) when evolved/given off (exothermic). Work $w$ is positive ($+$) when work is done BY the system (expansion, $\\Delta V > 0$) and negative ($-$) when work is done ON the system (compression, $\\Delta V < 0$).",
          "Systems are classified by what crosses their boundary: an open system exchanges both matter and energy; a closed system exchanges energy only; an adiabatic system allows no heat transfer ($q = 0$); and an isolated system exchanges neither matter nor energy ($q = 0$, $w = 0$, $\\Delta E = 0$)."
        ]
      },
      {
        "type": "formula",
        "heading": "First Law & Ideal-Gas $\\Delta H$–$\\Delta E$ Relationship",
        "latex": "\\Delta E = q - w \\qquad\\qquad \\Delta H = \\Delta E + P\\Delta V = \\Delta E + \\Delta n_{\\text{gas}}\\,RT",
        "note": "For reactions involving ideal gases at constant $T$ and $P$, $w = P(V_2 - V_1) = (n_2 - n_1)RT = \\Delta n_{\\text{gas}}\\,RT$. Use $R = 8.314 \\times 10^{-3}\\ \\text{kJ}/(\\text{mol}\\cdot\\text{K})$ when $\\Delta H$ and $\\Delta E$ are in kJ, or $R = 8.314\\ \\text{J}/(\\text{mol}\\cdot\\text{K})$ when working in Joules."
      },
      {
        "type": "table",
        "heading": "Bomb Calorimeter vs. Open Container — Decision Table",
        "intro": "Scan the problem statement for these exact keywords to choose the right formula immediately:",
        "headers": [
          "Condition / Process",
          "Formula",
          "Exam Keywords & Meaning"
        ],
        "rows": [
          [
            "General process",
            "$\\Delta E = q - w$",
            "Any process with heat and work specified."
          ],
          [
            "Constant volume ($\\Delta V = 0$)",
            "$w = 0 \\Rightarrow \\Delta E = q_v$",
            "\"Bomb calorimeter\", \"closed vessel\", \"rigid container\", \"at constant volume\"."
          ],
          [
            "Constant pressure",
            "$\\Delta H = \\Delta E + P\\Delta V = q_p$",
            "\"Open container\", \"open air\", \"atmospheric pressure\", or nothing specified (default!)."
          ],
          [
            "Gases involved",
            "$\\Delta H = \\Delta E + \\Delta n_{\\text{gas}}\\,RT$, $w = \\Delta n_{\\text{gas}}\\,RT$",
            "Count gaseous moles ONLY ($\\Delta n = n_p(g) - n_r(g)$); ignore solids and liquids."
          ],
          [
            "Isothermal ideal gas ($\\Delta T = 0$)",
            "$\\Delta E = 0 \\Rightarrow q = w$",
            "Constant temperature expansion/compression; sudden drop uses $W_{\\text{irr}} = nRT\\left(1 - \\frac{P_f}{P_i}\\right)$."
          ],
          [
            "Expansion into vacuum ($P_{\\text{ext}} = 0$)",
            "$w = 0 \\Rightarrow \\Delta E = q$",
            "\"Vacuum\" or \"free expansion\" (zero opposing pressure)."
          ]
        ]
      },
      {
        "type": "prose",
        "heading": "Counting $\\Delta n_{\\text{gas}}$ & Predicting Work Direction",
        "paragraphs": [
          "Because solids and liquids occupy negligible volume compared to gases, cross them out before computing $\\Delta n_{\\text{gas}}$. For example, in $3A(g) + 2B(l) \\rightarrow 4C(s) + 2D(g)$, only $A$ and $D$ are gases, so $\\Delta n_{\\text{gas}} = 2 - 3 = -1\\ \\text{mol}$.",
          "The sign of $\\Delta n_{\\text{gas}}$ immediately tells you the work direction: if $\\Delta n_{\\text{gas}} > 0$ (more gas produced), the system expands and work is done BY the system ($w > 0$); if $\\Delta n_{\\text{gas}} < 0$ (gas consumed), the system contracts and work is done ON the system ($w < 0$)."
        ]
      },
      {
        "type": "traps",
        "heading": "Common Exam Traps",
        "items": [
          {
            "title": "Sign flip in $\\Delta E = q - w$",
            "detail": "If a system gives off $89\\ \\text{J}$ ($q = -89$) and has $531\\ \\text{J}$ of work done on it ($w = -531$), then $\\Delta E = -89 - (-531) = +442\\ \\text{J}$. Never forget the double negative!"
          },
          {
            "title": "Including liquid water in $\\Delta n_{\\text{gas}}$",
            "detail": "At $25^{\\circ}\\text{C}$, hydrocarbon combustion forms $\\text{H}_2\\text{O}(l)$ (liquid!). For $\\text{C}_2\\text{H}_4(g) + 3\\text{O}_2(g) \\rightarrow 2\\text{CO}_2(g) + 2\\text{H}_2\\text{O}(l)$, $\\Delta n_{\\text{gas}} = 2 - (1 + 3) = -2$, NOT $0$."
          },
          {
            "title": "Wrong value of $R$ (kJ vs. J vs. L·atm)",
            "detail": "Use $R = 0.082\\ \\text{L}\\cdot\\text{atm}/(\\text{mol}\\cdot\\text{K})$ ONLY in $PV = nRT$ to find moles or volume. In $\\Delta H = \\Delta E + \\Delta n\\,RT$, use $R = 8.314 \\times 10^{-3}\\ \\text{kJ}/(\\text{mol}\\cdot\\text{K})$ when $\\Delta H$ is in kJ."
          },
          {
            "title": "Applying $\\Delta H$ directly to a bomb calorimeter",
            "detail": "A bomb calorimeter measures $q_v = \\Delta E$, NOT $\\Delta H$! Always convert between $\\Delta H$ and $\\Delta E$ using $\\Delta H = \\Delta E + \\Delta n\\,RT$ (per mole) before scaling to the given sample size."
          }
        ]
      },
      {
        "type": "example",
        "title": "Bomb Calorimeter Measurement to Standard Enthalpy of Formation",
        "given": "$4\\ \\text{L}$ of $\\text{H}_2(g)$ burns in a bomb calorimeter at $2\\ \\text{atm}$ and $27^{\\circ}\\text{C}$, evolving $91.73\\ \\text{kJ}$ of heat. Find $\\Delta H_f^{\\circ}(\\text{H}_2\\text{O}, l)$.",
        "steps": [
          "1. Find moles of $\\text{H}_2$: $T = 27 + 273 = 300\\ \\text{K}$, so $n = \\frac{PV}{RT} = \\frac{2 \\times 4}{0.082 \\times 300} = 0.3252\\ \\text{mol}$.",
          "2. Bomb calorimeter $\\Rightarrow$ constant volume ($q_v = \\Delta E$): $\\Delta E = \\frac{-91.73}{0.3252} = -282.07\\ \\text{kJ/mol}$.",
          "3. Write formation equation & gas mole change: $\\text{H}_2(g) + \\frac{1}{2}\\text{O}_2(g) \\rightarrow \\text{H}_2\\text{O}(l) \\Rightarrow \\Delta n_{\\text{gas}} = 0 - 1.5 = -1.5\\ \\text{mol}$.",
          "4. Convert $\\Delta E$ to $\\Delta H$: $\\Delta H = \\Delta E + \\Delta n\\,RT = -282.07 + (-1.5)(8.314 \\times 10^{-3})(300) = -285.8\\ \\text{kJ/mol}$."
        ],
        "answer": "$\\Delta H_f^{\\circ}(\\text{H}_2\\text{O}, l) = -285.8\\ \\text{kJ/mol}$"
      },
      {
        "type": "example",
        "title": "Isothermal Sudden Expansion of an Ideal Gas",
        "given": "$1\\ \\text{mol}$ of an ideal gas at $2\\ \\text{atm}$ and $300\\ \\text{K}$ expands isothermally when external pressure is suddenly dropped to $1\\ \\text{atm}$. Find $\\Delta E$, $w$, and $q$.",
        "steps": [
          "1. Isothermal ideal gas ($\\Delta T = 0$) $\\Rightarrow \\Delta E = 0$, so $q = w$.",
          "2. Sudden pressure drop $\\Rightarrow$ irreversible work: $W_{\\text{irr}} = nRT\\left(1 - \\frac{P_f}{P_i}\\right) = 1 \\times 8.314 \\times 300 \\times \\left(1 - \\frac{1}{2}\\right) = +1{,}247.1\\ \\text{J}$.",
          "3. Therefore $q = w = +1{,}247.1\\ \\text{J}$ (heat absorbed equals work done by the expanding gas)."
        ],
        "answer": "$\\Delta E = 0$, $w = q = +1{,}247.1\\ \\text{J}$"
      }
    ]
  },
  "questions": [
    {
      "id": "5.1-q1",
      "number": 1,
      "type": "numeric",
      "prompt": "A system gives off $89 J$ of heat while $531 J$ of work is done on it. Calculate the change in internal energy $\\Delta E$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$\\Delta E=+\\text{442} J$",
      "solutionSteps": [
        "Gives off heat ⇒ $q=-89 J$. Work done ON system ⇒ $w=-531 J$.",
        "$$\\Delta E=q-w=-89-(-531)=+442 J\\text{.}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Change in internal energy (ΔE)",
        "unit": "J",
        "accepted": [
          442
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      }
    },
    {
      "id": "5.1-q2",
      "number": 2,
      "type": "numeric",
      "prompt": "For the reaction $O{F}_{2}(g)+{H}_{2}O(g)\\rightarrow {O}_{2}(g)+2HF(g)$, $\\Delta {H}^{\\circ}=-318.4 kJ/mol$ at $25 ^{\\circ}\\text{C}$. Calculate $\\Delta {E}^{\\circ}$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$\\Delta {E}^{\\circ}=-\\text{320.88} kJ/mol$",
      "solutionSteps": [
        "$$\\Delta n={n}_{products}(g)-{n}_{reactants}(g)=(1+2)-(1+1)=+1 mol\\text{.}$$",
        "$$\\Delta H=\\Delta E+\\Delta n RT \\Rightarrow \\Delta E=-318.4-(1)(8.314\\times {10}^{-3})(298)=-320.88 kJ/mol\\text{.}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Standard internal energy change (ΔE°)",
        "unit": "kJ/mol",
        "accepted": [
          -320.88
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      }
    },
    {
      "id": "5.1-q3",
      "number": 3,
      "type": "numeric",
      "prompt": "$4 L$ of ${H}_{2}$ gas is burned in a bomb calorimeter at $2 atm$ and $27 ^{\\circ}\\text{C}$, evolving $91.73 kJ$ of heat. Calculate $\\Delta {H}_{f}^{\\circ}$(${H}_{2}O$, l).",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$\\Delta {H}_{f}^{\\circ}$(${H}_{2}O$, l) $=-\\text{285.8} kJ/mol$",
      "solutionSteps": [
        "$$n({H}_{2})=\\frac{PV}{RT}=\\frac{2\\times 4}{0.082\\times 300}=0.3252 mol\\text{.}$$",
        "Bomb calorimeter ⇒ ${q}_{v}=\\Delta E=-\\frac{91.73}{0.3252}=-282.07 kJ/mol$.",
        "$${H}_{2}(g)+\\frac{1}{2}{O}_{2}(g)\\rightarrow {H}_{2}O(l) \\Rightarrow \\Delta n=0-1.5=-1.5 mol\\text{.}$$",
        "$$\\Delta H=\\Delta E+\\Delta n RT=-282.07+(-1.5)(8.314\\times {10}^{-3})(300)=-285.8 kJ/mol\\text{.}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "ΔH_f°(H₂O, l)",
        "unit": "kJ/mol",
        "accepted": [
          -285.8,
          -285.81
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      }
    },
    {
      "id": "5.1-q4",
      "number": 4,
      "type": "numeric",
      "prompt": "$4 L$ of ethylene gas (${C}_{2}{H}_{4}$) is burned in a bomb calorimeter at $1.5 atm$ and $25 ^{\\circ}\\text{C}$. Calculate the heat evolved. [$\\Delta {H}_{f}^{\\circ}$: ${C}_{2}{H}_{4}=+52.3$, $C{O}_{2}=-393.5$, ${H}_{2}O(l)=-285.8 kJ/mol$]",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "${q}_{v}=-\\text{345.2} kJ$",
      "solutionSteps": [
        "${C}_{2}{H}_{4}(g)+3{O}_{2}(g)\\rightarrow 2C{O}_{2}(g)+2{H}_{2}O(l)$; $\\Delta H=[2(-393.5)+2(-285.8)]-52.3=-1,410.9 kJ/mol$.",
        "$$\\Delta n=2-(1+3)=-2 mol\\text{.}$$",
        "$$\\Delta E={q}_{v}=\\Delta H-\\Delta n RT=-1,410.9-(-2)(8.314\\times {10}^{-3})(298)=-1,405.94 kJ/mol\\text{.}$$",
        "$$n({C}_{2}{H}_{4})=\\frac{1.5\\times 4}{0.082\\times 298}=0.2455 mol\\text{.}$$",
        "Heat evolved $=0.2455\\times (-1,405.94)=-345.2 kJ$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Heat evolved in bomb calorimeter (q_v)",
        "unit": "kJ",
        "accepted": [
          -345.2
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": true,
        "signNote": "Magnitude is right — by convention, exothermic heat evolved is written negative (q < 0)."
      }
    },
    {
      "id": "5.1-q5",
      "number": 5,
      "type": "multipart",
      "prompt": "What volume of butane (${C}_{4}{H}_{10}$) in a bomb calorimeter at $25 ^{\\circ}\\text{C}$ and $1,140 mmHg$ is needed to liberate $5\\times {10}^{4} kJ$ of heat? Is work done ON or BY the system, why, and what is its value? [$\\Delta {H}_{f}^{\\circ}$: ${C}_{4}{H}_{10}=-124.7$, $C{O}_{2}=-393.5$, ${H}_{2}O(l)=-285.8 kJ/mol$]",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$V=\\text{283.8} L$; Work done ON system $=-\\text{151.1} kJ$",
      "solutionSteps": [
        "$${C}_{4}{H}_{10}(g)+6.5{O}_{2}(g)\\rightarrow 4C{O}_{2}(g)+5{H}_{2}O(l)\\text{.}$$",
        "$$\\Delta H=[4(-393.5)+5(-285.8)]-(-124.7)=-2,878.3 kJ/mol\\text{.}$$",
        "$$\\Delta n=4-7.5=-3.5 mol \\Rightarrow \\Delta E=-2,878.3-(-3.5)(8.314\\times {10}^{-3})(298)=-2,869.6 kJ/mol\\text{.}$$",
        "$$n({C}_{4}{H}_{10})=\\frac{5\\times {10}^{4}}{2,869.6}=17.424 mol\\text{.}$$",
        "$$V=\\frac{17.424\\times 0.082\\times 298}{\\frac{1,140}{760}}=283.8 L\\text{.}$$",
        "Since $\\Delta n<0$ (compression), work is done ON the system: $W=17.424\\times (-3.5)(8.314\\times {10}^{-3})(298)=-151.1 kJ$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "vol",
          "label": "(1) Volume of butane (C₄H₁₀)",
          "unit": "L",
          "inputType": "numeric",
          "accepted": [
            283.8,
            283.94
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "work_dir",
          "label": "(2) Work direction",
          "unit": "",
          "inputType": "select",
          "options": [
            "Done ON the system (compression)",
            "Done BY the system (expansion)"
          ],
          "correct": "Done ON the system (compression)"
        },
        {
          "id": "work_val",
          "label": "(3) Work value (W)",
          "unit": "kJ",
          "inputType": "numeric",
          "accepted": [
            -151.1,
            -8.671
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        }
      ]
    },
    {
      "id": "5.1-q6",
      "number": 6,
      "type": "multipart",
      "prompt": "Given $\\Delta {H}_{comb}({C}_{2}{H}_{4})=-1,410.18 kJ/mol$ at $25 ^{\\circ}\\text{C}$, calculate: (1) ${q}_{v}$ per mole; (2) heat evolved when $2.8 g$ of ${C}_{2}{H}_{4}$ is burned in a bomb calorimeter. ($C=12$, $H=1$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(1) ${q}_{v}=-\\text{1,405.22} kJ/mol$; $(\\text{2})-\\text{140.52} kJ$",
      "solutionSteps": [
        "${C}_{2}{H}_{4}(g)+3{O}_{2}(g)\\rightarrow 2C{O}_{2}(g)+2{H}_{2}O(l)$; $\\Delta n=-2 mol$.",
        "$${q}_{v}=\\Delta E=-1,410.18-(-2)(8.314\\times {10}^{-3})(298)=-1,405.22 kJ/mol\\text{.}$$",
        "$$n=\\frac{2.8}{28}=0.1 mol \\Rightarrow q=0.1\\times (-1,405.22)=-140.52 kJ\\text{.}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "qv_mol",
          "label": "(1) Constant-volume heat per mole (q_v)",
          "unit": "kJ/mol",
          "inputType": "numeric",
          "accepted": [
            -1405.22
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "q_28g",
          "label": "(2) Heat evolved for 2.8 g C₂H₄",
          "unit": "kJ",
          "inputType": "numeric",
          "accepted": [
            -140.52
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": true,
          "signNote": "Magnitude is right — by convention, exothermic heat evolved is written negative (q < 0)."
        }
      ]
    },
    {
      "id": "5.1-q7",
      "number": 7,
      "type": "multipart",
      "prompt": "Propane combustion: ${C}_{3}{H}_{8}(g)+5{O}_{2}(g)\\rightarrow 3C{O}_{2}(g)+4{H}_{2}O(l)$ at $25 ^{\\circ}\\text{C}$, $1 atm$. [$\\Delta {H}_{f}^{\\circ}$: ${C}_{3}{H}_{8}=-103.8$, $C{O}_{2}=-393.5$, ${H}_{2}O(l)=-285.8 kJ/mol$]. Calculate heat evolved for: (1) $2 L$ burned in open air; (2) $5 g$ burned in a bomb calorimeter; (3) Work done ON or BY system and its value for (2). ($C=12$, $H=1$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$(\\text{1})-\\text{181.6} kJ$; $(\\text{2})-\\text{251.4} kJ$; (3) Work ON system $=-\\text{0.84} kJ$",
      "solutionSteps": [
        "$$\\Delta H=[3(-393.5)+4(-285.8)]-(-103.8)=-2,219.9 kJ/mol\\text{.}$$",
        "(1) Open air (const $P$): $n=\\frac{1\\times 2}{0.082\\times 298}=0.0818 mol \\Rightarrow {q}_{p}=0.0818\\times (-2,219.9)=-181.7 kJ$.",
        "(2) Bomb calorimeter (const $V$): $\\Delta n=3-6=-3 mol \\Rightarrow \\Delta E=-2,219.9-(-3)(8.314\\times {10}^{-3})(298)=-2,212.5 kJ/mol$. $n=\\frac{5}{44}=0.1136 mol \\Rightarrow {q}_{v}=-251.4 kJ$.",
        "(3) $\\Delta n<0$ ⇒ work ON system: $W=0.1136\\times (-3)(8.314\\times {10}^{-3})(298)=-0.845 kJ$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "q_open",
          "label": "(1) Heat evolved for 2 L in open air (q_p)",
          "unit": "kJ",
          "inputType": "numeric",
          "accepted": [
            -181.6,
            -181.7
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": true,
          "signNote": "Magnitude is right — by convention, exothermic heat evolved is written negative (q < 0)."
        },
        {
          "id": "q_bomb",
          "label": "(2) Heat evolved for 5 g in bomb calorimeter (q_v)",
          "unit": "kJ",
          "inputType": "numeric",
          "accepted": [
            -251.4
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": true,
          "signNote": "Magnitude is right — by convention, exothermic heat evolved is written negative (q < 0)."
        },
        {
          "id": "work_dir",
          "label": "(3a) Work direction",
          "unit": "",
          "inputType": "select",
          "options": [
            "Done ON the system (compression)",
            "Done BY the system (expansion)"
          ],
          "correct": "Done ON the system (compression)"
        },
        {
          "id": "work_val",
          "label": "(3b) Work value for (2)",
          "unit": "kJ",
          "inputType": "numeric",
          "accepted": [
            -0.845,
            -0.84,
            -7.433
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        }
      ]
    },
    {
      "id": "5.1-q8",
      "number": 8,
      "type": "multipart",
      "prompt": "A vapour volume of $1.17 L$ forms when liquid $C{H}_{3}CN$ absorbs $1.00 kJ$ of heat at its normal boiling point ($81.6 ^{\\circ}\\text{C}$). Calculate: (1) $\\Delta {H}_{vap}$; (2) ${q}_{v}$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(1) $\\Delta {H}_{vap}=\\text{24.85} kJ/mol$; (2) ${q}_{v}=\\text{21.90} kJ/mol$",
      "solutionSteps": [
        "$$n=\\frac{1\\times 1.17}{0.082\\times 354.6}=0.04024 mol \\Rightarrow \\Delta {H}_{vap}=\\frac{1.00}{0.04024}=24.85 kJ/mol\\text{.}$$",
        "$C{H}_{3}CN(l)\\rightarrow C{H}_{3}CN(g)$: $\\Delta n=+1 mol \\Rightarrow {q}_{v}=\\Delta E=24.85-(1)(8.314\\times {10}^{-3})(354.6)=21.90 kJ/mol$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "dh_vap",
          "label": "(1) Enthalpy of vaporization (ΔH_vap)",
          "unit": "kJ/mol",
          "inputType": "numeric",
          "accepted": [
            24.85
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "qv",
          "label": "(2) Constant-volume heat (q_v = ΔE)",
          "unit": "kJ/mol",
          "inputType": "numeric",
          "accepted": [
            21.9
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        }
      ]
    },
    {
      "id": "5.1-q9",
      "number": 9,
      "type": "multipart",
      "prompt": "When $1.00 g$ of liquid ethanol (${C}_{2}{H}_{5}OH$) is burned in a bomb calorimeter at $25 ^{\\circ}\\text{C}$, $29.62 kJ$ of heat is evolved. Calculate $\\Delta E$, $\\Delta {H}_{comb}$, and $\\Delta {H}_{f}^{\\circ}$(${C}_{2}{H}_{5}OH$, l). [$\\Delta {H}_{f}^{\\circ}$: $C{O}_{2}=-393.5$, ${H}_{2}O(l)=-285.8 kJ/mol$; $C=12$, $H=1$, $O=16$]",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$\\Delta E=-\\text{1,362.5} kJ/mol$; $\\Delta {H}_{comb}=-\\text{1,365.0} kJ/mol$; $\\Delta {H}_{f}^{\\circ}=-\\text{279.4} kJ/mol$",
      "solutionSteps": [
        "$$M=46 g/mol \\Rightarrow \\Delta E={q}_{v}=46\\times (-29.62)=-1,362.52 kJ/mol\\text{.}$$",
        "${C}_{2}{H}_{5}OH(l)+3{O}_{2}(g)\\rightarrow 2C{O}_{2}(g)+3{H}_{2}O(l)$; $\\Delta n=2-3=-1 mol$.",
        "$$\\Delta {H}_{comb}=\\Delta E+\\Delta n RT=-1,362.52+(-1)(8.314\\times {10}^{-3})(298)=-1,365.00 kJ/mol\\text{.}$$",
        "$$-1,365.00=[2(-393.5)+3(-285.8)]-\\Delta {H}_{f}^{\\circ} \\Rightarrow \\Delta {H}_{f}^{\\circ}=-279.4 kJ/mol\\text{.}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "dE",
          "label": "(1) Internal energy change (ΔE)",
          "unit": "kJ/mol",
          "inputType": "numeric",
          "accepted": [
            -1362.52,
            -1362.5
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "dH_comb",
          "label": "(2) Molar heat of combustion (ΔH_comb)",
          "unit": "kJ/mol",
          "inputType": "numeric",
          "accepted": [
            -1365.0
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "dHf",
          "label": "(3) ΔH_f°(C₂H₅OH, l)",
          "unit": "kJ/mol",
          "inputType": "numeric",
          "accepted": [
            -279.4,
            -278.75
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        }
      ]
    },
    {
      "id": "5.1-q10",
      "number": 10,
      "type": "multipart",
      "prompt": "$50 g$ of Fe reacts with excess $HCl$: $Fe(s)+2HCl(aq)\\rightarrow Fe{Cl}_{2}(aq)+{H}_{2}(g)$. Calculate the work done if the reaction occurs in: (a) a closed vessel; (b) an open beaker at $25 ^{\\circ}\\text{C}$; (c) a vacuum. ($Fe=56$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(a) 0; (b) $+\\text{2,212.1} J$ (by system); (c) 0",
      "solutionSteps": [
        "$$n(Fe)=\\frac{50}{56}=0.8929 mol \\Rightarrow n({H}_{2})=0.8929 mol\\text{.}$$",
        "(a) Closed vessel (const $V$): $\\Delta V=0 \\Rightarrow w=0$.",
        "(b) Open beaker: $w=\\Delta n RT=0.8929\\times 8.314\\times 298=+2,212.1 J$.",
        "(c) Vacuum: ${P}_{ext}=0 \\Rightarrow w=0$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "w_closed",
          "label": "(a) Work in closed vessel",
          "unit": "J",
          "inputType": "numeric",
          "accepted": [
            0
          ],
          "tolerance": 0.02,
          "absTolerance": 1e-06,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "w_open",
          "label": "(b) Work in open beaker at 25 °C",
          "unit": "J",
          "inputType": "numeric",
          "accepted": [
            2212.1,
            2217
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "w_vac",
          "label": "(c) Work in vacuum",
          "unit": "J",
          "inputType": "numeric",
          "accepted": [
            0
          ],
          "tolerance": 0.02,
          "absTolerance": 1e-06,
          "ignoreSign": false,
          "signNote": ""
        }
      ]
    },
    {
      "id": "5.1-q11",
      "number": 11,
      "type": "multipart",
      "prompt": "One mole of an ideal gas at $2 atm$ and $300 K$ undergoes an isothermal expansion when pressure is suddenly reduced to $1 atm$. Calculate $q$, $w$, and $\\Delta E$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$\\Delta E=\\text{0}$; $w=q=+\\text{1,247.1} J$",
      "solutionSteps": [
        "Isothermal ideal gas ($\\Delta T=0$) ⇒ $\\Delta E=0 \\Rightarrow q=w$.",
        "Sudden drop ⇒ ${W}_{irr}=nRT\\left(1-\\frac{{P}_{f}}{{P}_{i}}\\right)=1\\times 8.314\\times 300\\times \\left(1-\\frac{1}{2}\\right)=+1,247.1 J$.",
        "Hence $q=+1,247.1 J$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "q",
          "label": "Heat transferred (q)",
          "unit": "J",
          "inputType": "numeric",
          "accepted": [
            1247.1
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "w",
          "label": "Work done (w)",
          "unit": "J",
          "inputType": "numeric",
          "accepted": [
            1247.1
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "dE",
          "label": "Internal energy change (ΔE)",
          "unit": "J",
          "inputType": "numeric",
          "accepted": [
            0
          ],
          "tolerance": 0.02,
          "absTolerance": 1e-06,
          "ignoreSign": false,
          "signNote": ""
        }
      ]
    },
    {
      "id": "5.1-q12",
      "number": 12,
      "type": "numeric",
      "prompt": "How many liters of $C{H}_{4}(g)$ measured at $24 ^{\\circ}\\text{C}$ and $768 mmHg$ must be burned to supply the heat required to vaporize $3.78 L$ of water ($d=1 g/mL$) at $100 ^{\\circ}\\text{C}$? [$\\Delta {H}_{comb}(C{H}_{4})=-890.3 kJ/mol$, $\\Delta {H}_{vap}({H}_{2}O)=40.7 kJ/mol$]",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$V(C{H}_{4})=\\text{231.5} L$",
      "solutionSteps": [
        "$$m({H}_{2}O)=3,780 g \\Rightarrow n({H}_{2}O)=\\frac{3,780}{18}=210 mol\\text{.}$$",
        "Heat needed $=210\\times 40.7=8,547 kJ$.",
        "$$n(C{H}_{4})=\\frac{8,547}{890.3}=9.600 mol\\text{.}$$",
        "$$V(C{H}_{4})=\\frac{9.600\\times 0.082\\times 297}{\\frac{768}{760}}=231.4 L\\text{.}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Volume of CH₄ required",
        "unit": "L",
        "accepted": [
          231.5,
          231.4
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      }
    },
    {
      "id": "5.1-q13",
      "number": 13,
      "type": "numeric",
      "prompt": "The heat of combustion of methane ($C{H}_{4}$) at constant volume is $-885.4 kJ/mol$ at $25 ^{\\circ}\\text{C}$. Calculate its enthalpy of combustion ($\\Delta H$) at constant pressure.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$\\Delta H=-\\text{890.36} kJ/mol$",
      "solutionSteps": [
        "$C{H}_{4}(g)+2{O}_{2}(g)\\rightarrow C{O}_{2}(g)+2{H}_{2}O(l)$; $\\Delta n=1-3=-2 mol$.",
        "$$\\Delta H=\\Delta E+\\Delta n RT=-885.4+(-2)(8.314\\times {10}^{-3})(298)=-890.36 kJ/mol\\text{.}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Enthalpy of combustion (ΔH)",
        "unit": "kJ/mol",
        "accepted": [
          -890.36
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      }
    },
    {
      "id": "5.1-q14",
      "number": 14,
      "type": "numeric",
      "prompt": "If $\\Delta E=303.4 cal$ and the system absorbs $q=200 cal$ of heat, calculate the work done.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$w=-\\text{103.4} cal$ (work done ON the system)",
      "solutionSteps": [
        "$$\\Delta E=q-w \\Rightarrow 303.4=200-w \\Rightarrow w=-103.4 cal\\text{.}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Work done (w)",
        "unit": "cal",
        "accepted": [
          -103.4
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      }
    },
    {
      "id": "5.1-q15",
      "number": 15,
      "type": "mcq",
      "prompt": "For a constant volume process, ____ by the system is used only to increase the internal energy.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "heat absorbed"
        },
        {
          "key": "b",
          "label": "work done"
        },
        {
          "key": "c",
          "label": "both (a) and (b)"
        },
        {
          "key": "d",
          "label": "neither (a) nor (b)"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) heat absorbed",
      "solutionSteps": [
        "Source: Ch5 Part 2 PDF (p. 30, #3) & Final Revision 1 22_23.pdf (p. 5, Q7).",
        "At constant volume, $w = P\\Delta V = 0$, so $\\Delta E = q_v$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "5.1-q16",
      "number": 16,
      "type": "mcq",
      "prompt": "Enthalpy $H$ is defined as:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$H = E - PV$"
        },
        {
          "key": "b",
          "label": "$H = E - TS$"
        },
        {
          "key": "c",
          "label": "$H = E + PV$"
        },
        {
          "key": "d",
          "label": "none of these"
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) $H = E + PV$",
      "solutionSteps": [
        "Source: Ch5 Part 2 PDF (p. 30, #5) & Final Revision 1 22_23.pdf (p. 7, Q10).",
        "By definition, $H = E + PV$ (equivalently $H - E = PV$)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "5.1-q17",
      "number": 17,
      "type": "mcq",
      "prompt": "Pick out the correct statement:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Like internal energy and enthalpy, standard entropy $S^{\\circ}$ for elements is zero."
        },
        {
          "key": "b",
          "label": "Melting of ice involves an increase in enthalpy and a decrease in randomness."
        },
        {
          "key": "c",
          "label": "The internal energy of an ideal gas depends only on its pressure."
        },
        {
          "key": "d",
          "label": "Maximum work is done under reversible expansion conditions."
        }
      ],
      "correctOption": "d",
      "answerSummary": "(d) Maximum work is done under reversible expansion conditions.",
      "solutionSteps": [
        "Source: Final Revision 1 22_23.pdf (p. 7, Q11).",
        "Elements have $S^{\\circ} \\neq 0$; melting increases randomness; ideal gas $E$ depends on $T$ only. Reversible expansion gives maximum work."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "5.1-q18",
      "number": 18,
      "type": "mcq",
      "prompt": "A closed system is cooled reversibly from $100^{\\circ}\\text{C}$ to $50^{\\circ}\\text{C}$. If no work is done on the system:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Its internal energy decreases and entropy increases"
        },
        {
          "key": "b",
          "label": "$E$ and $S$ both decrease"
        },
        {
          "key": "c",
          "label": "$E$ decreases but $S$ is constant"
        },
        {
          "key": "d",
          "label": "$E$ is constant but $S$ decreases"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) $E$ and $S$ both decrease",
      "solutionSteps": [
        "Source: Ch5 Part 2 PDF (p. 33, #9) & Final Revision 1 22_23.pdf (p. 4, Q5). (Note: revision PDF circled C erroneously.)",
        "Cooling removes heat ($q < 0$) with no work, so $\\Delta E = q < 0$ and $\\Delta S = \\int dq_{\\text{rev}}/T < 0$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "5.1-q19",
      "number": 19,
      "type": "mcq",
      "prompt": "$11\\text{ kgmol}$ of an ideal gas expands into a vacuum spontaneously. The work done is:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$4\\text{ J}$"
        },
        {
          "key": "b",
          "label": "$\\infty$"
        },
        {
          "key": "c",
          "label": "Zero"
        },
        {
          "key": "d",
          "label": "$8\\text{ J}$"
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) Zero",
      "solutionSteps": [
        "Source: Ch5 Part 2 PDF (p. 33, #10).",
        "In a vacuum, external pressure $P_{\\text{ext}} = 0$, so $w = P_{\\text{ext}}\\Delta V = 0$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "5.1-q20",
      "number": 20,
      "type": "mcq",
      "prompt": "The first law of thermodynamics can be written as:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "The entropy of a pure crystalline substance is zero at $0\\text{ K}$."
        },
        {
          "key": "b",
          "label": "$\\Delta H = \\Delta H_f(\\text{Products}) - \\Delta H_f(\\text{Reactants})$"
        },
        {
          "key": "c",
          "label": "For any spontaneous process, total entropy increases."
        },
        {
          "key": "d",
          "label": "$\\Delta E = q - w$"
        }
      ],
      "correctOption": "d",
      "answerSummary": "(d) $\\Delta E = q - w$",
      "solutionSteps": [
        "Source: Ch5 Part 2 PDF (p. 39, #22) & Final Revision 1 22_23.pdf (p. 12, Q20).",
        "In this course's sign convention ($w > 0$ done BY the system), the First Law is $\\Delta E = q - w$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "5.1-q21",
      "number": 21,
      "type": "mcq",
      "prompt": "Combustion of propane in a constant-pressure calorimeter raises the calorimeter temperature: $\\text{C}_3\\text{H}_8(g) + 5\\text{O}_2(g) \\rightarrow 3\\text{CO}_2(g) + 4\\text{H}_2\\text{O}(l)$. Which statements apply? I. It cannot be treated as endothermic since heat is released. II. Heat equals $\\Delta E$. III. $\\Delta H < \\Delta E$ since work is negative. IV. System entropy decreases.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "I, III and IV"
        },
        {
          "key": "b",
          "label": "II, III and IV"
        },
        {
          "key": "c",
          "label": "III and IV"
        },
        {
          "key": "d",
          "label": "II only"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) I, III and IV",
      "solutionSteps": [
        "Source: Ch5 Part 2 PDF (pp. 40–41, #24 & erratum p. 46) & Final Revision 1 22_23.pdf (p. 13, Q22).",
        "I is true (exothermic, cannot be endothermic). II is false ($q_p = \\Delta H$, not $\\Delta E$). III is true ($\\Delta n_g = 3 - 6 = -3 < 0 \\Rightarrow \\Delta H = \\Delta E + \\Delta n_g RT < \\Delta E$). IV is true (fewer gas moles)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "5.1-q22",
      "number": 22,
      "type": "mcq",
      "prompt": "For $\\text{C}_2\\text{H}_5\\text{OH}(l) + 3\\text{O}_2(g) \\rightarrow 2\\text{CO}_2(g) + 3\\text{H}_2\\text{O}(g)$ at $298\\text{ K}$, $\\Delta H$ is given by:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$\\Delta E + RT$"
        },
        {
          "key": "b",
          "label": "$\\Delta E - 2RT$"
        },
        {
          "key": "c",
          "label": "$\\Delta E + 2RT$"
        },
        {
          "key": "d",
          "label": "$2RT - \\Delta E$"
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) $\\Delta E + 2RT$",
      "solutionSteps": [
        "Source: Ch5 Part 2 PDF (p. 43, #31), Final Revision 1 22_23.pdf (p. 16, Q27), & m 3.pdf (p. 11, Q40).",
        "Gas moles only: $\\Delta n_g = (2 + 3) - 3 = +2$. Thus $\\Delta H = \\Delta E + 2RT$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "5.1-q23",
      "number": 23,
      "type": "multipart",
      "prompt": "The combustion of $1\\ \\text{g}$ of $\\text{C}_6\\text{H}_{12}(l)$ in a bomb calorimeter evolves $46.48\\ \\text{kJ}$ of heat at $25^{\\circ}\\text{C}$. Calculate:\n(a) $q_v$ (in $\\text{kJ/mol}$)\n(b) $\\Delta H^{\\circ}$ of this reaction (in $\\text{kJ/mol}$)\n(c) $\\Delta H_f^{\\circ}$ of $\\text{C}_6\\text{H}_{12}(l)$ (in $\\text{kJ/mol}$)\n($\\Delta H_f^{\\circ}(\\text{CO}_2(g)) = -393.5\\ \\text{kJ/mol}$, $\\Delta H_f^{\\circ}(\\text{H}_2\\text{O}(l)) = -285.8\\ \\text{kJ/mol}$, $\\text{C} = 12$, $\\text{H} = 1$, $\\text{O} = 16$.)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "fields": [
        {
          "id": "qv",
          "label": "(a) $q_v$ ($\\Delta E$)",
          "unit": "kJ/mol",
          "inputType": "numeric",
          "accepted": [
            -3904.3,
            -3912
          ],
          "tolerance": 0.02,
          "ignoreSign": true,
          "signNote": "Heat is evolved ($q_v = -3904.3\\text{ to }-3912\\text{ kJ/mol}$); magnitude is accepted."
        },
        {
          "id": "dh",
          "label": "(b) $\\Delta H^{\\circ}$ of reaction",
          "unit": "kJ/mol",
          "inputType": "numeric",
          "accepted": [
            -3911.8,
            -3919
          ],
          "tolerance": 0.02,
          "ignoreSign": true,
          "signNote": "Combustion is exothermic ($\\Delta H^{\\circ} = -3911.8\\text{ to }-3919\\text{ kJ/mol}$); magnitude is accepted."
        },
        {
          "id": "dhf",
          "label": "(c) $\\Delta H_f^{\\circ}$ of $\\text{C}_6\\text{H}_{12}(l)$",
          "unit": "kJ/mol",
          "inputType": "numeric",
          "accepted": [
            -164.05,
            -157
          ],
          "tolerance": 0.02
        }
      ],
      "answerSummary": "$q_v = -3{,}904.3\\ \\text{kJ/mol}$ ($-3{,}912$ with $M=84.16$); $\\Delta H^{\\circ} = -3{,}911.8\\ \\text{kJ/mol}$ ($-3{,}919$); $\\Delta H_f^{\\circ} = -164.1\\ \\text{kJ/mol}$ ($-157$)",
      "solutionSteps": [
        "Balanced combustion reaction: $\\text{C}_6\\text{H}_{12}(l) + 9\\,\\text{O}_2(g) \\rightarrow 6\\,\\text{CO}_2(g) + 6\\,\\text{H}_2\\text{O}(l)$, so $\\Delta n_g = 6 - 9 = -3\\ \\text{mol}$.",
        "(a) Using integer atomic masses $M(\\text{C}_6\\text{H}_{12}) = 6(12) + 12(1) = 84\\ \\text{g/mol}$: $q_v = \\Delta E = -46.48 \\times 84 = -3{,}904.3\\ \\text{kJ/mol}$ (using exact $M = 84.16\\ \\text{g/mol}$ gives $-3{,}912\\ \\text{kJ/mol}$).",
        "(b) $\\Delta H^{\\circ} = \\Delta E + \\Delta n_g RT = -3{,}904.3 + (-3)(0.008314)(298) = -3{,}904.3 - 7.43 = -3{,}911.8\\ \\text{kJ/mol}$ (or $-3{,}919\\ \\text{kJ/mol}$ using $M = 84.16$).",
        "(c) $\\Delta H^{\\circ}_{\\text{rxn}} = 6\\,\\Delta H_f^{\\circ}(\\text{CO}_2) + 6\\,\\Delta H_f^{\\circ}(\\text{H}_2\\text{O}) - \\Delta H_f^{\\circ}(\\text{C}_6\\text{H}_{12})$:",
        "$6(-393.5) + 6(-285.8) = -2{,}361.0 - 1{,}714.8 = -4{,}075.8\\ \\text{kJ/mol}$.",
        "$\\Delta H_f^{\\circ}(\\text{C}_6\\text{H}_{12}(l)) = -4{,}075.8 - (-3{,}911.8) = -164.0\\ \\text{kJ/mol}$ (or $-156.6 \\approx -157\\ \\text{kJ/mol}$ using $M = 84.16$; both answers are accepted)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    }
  ]
};

window.CHEM_DATA.lessons["5.2"] = {
  "id": "5.2",
  "chapter": 5,
  "chapterTitle": "Thermodynamics",
  "title": "Second & Third Laws of Thermodynamics (Entropy, Gibbs Free Energy & Equilibrium)",
  "shortTitle": "Entropy, Gibbs & Equilibrium",
  "questionCount": 75,
  "explanation": {
    "overview": "The First Law tells us energy is conserved, but it cannot predict which direction a reaction will run on its own. The Second and Third Laws introduce entropy ($S$) and Gibbs free energy ($\\Delta G$), connecting spontaneity, phase-change temperatures, vapour pressure, reaction quotient ($Q$), and the equilibrium constant ($K_p$).",
    "readingTime": "11 min",
    "sections": [
      {
        "type": "prose",
        "heading": "The Second Law & Entropy ($S$)",
        "paragraphs": [
          "Entropy ($S$) measures the degree of molecular randomness or disorder. Because intermolecular forces are weakest in gases and strongest in solids, entropy always follows the hierarchy $S_{\\text{gas}} \\gg S_{\\text{liquid}} > S_{\\text{solid}}$. Any process that creates more moles of gas ($\\Delta n_{\\text{gas}} > 0$), melts a solid, vaporizes a liquid, or dissolves a solid increases system entropy ($\\Delta S_{\\text{sys}} > 0$).",
          "The Second Law of Thermodynamics states that every spontaneous process (one that occurs naturally without external intervention) increases the total entropy of the universe: $\\Delta S_{\\text{Total}} = \\Delta S_{\\text{sys}} + \\Delta S_{\\text{surr}} > 0$, where $\\Delta S_{\\text{surr}} = -\\frac{\\Delta H_{\\text{sys}}}{T}$. If $\\Delta S_{\\text{Total}} < 0$, the process is non-spontaneous; if $\\Delta S_{\\text{Total}} = 0$, the system is at equilibrium."
        ]
      },
      {
        "type": "table",
        "heading": "Why Water Freezes Below $0^{\\circ}\\text{C}$ Even Though $\\Delta S_{\\text{sys}} < 0$",
        "intro": "For $\\text{H}_2\\text{O}(l) \\rightarrow \\text{H}_2\\text{O}(s)$, ordering liquid molecules into ice always makes $\\Delta S_{\\text{sys}}$ negative—yet the heat released warms the surroundings ($\\Delta S_{\\text{surr}} > 0$). Below $0^{\\circ}\\text{C}$, the surroundings' gain outweighs the system's loss:",
        "headers": [
          "Temperature",
          "$\\Delta S_{\\text{sys}}$ ($\\text{J}/(\\text{K}\\cdot\\text{mol})$)",
          "$\\Delta S_{\\text{surr}}$ ($\\text{J}/(\\text{K}\\cdot\\text{mol})$)",
          "$\\Delta S_{\\text{Total}}$ ($\\text{J}/(\\text{K}\\cdot\\text{mol})$)",
          "Process Status"
        ],
        "rows": [
          [
            "$+1^{\\circ}\\text{C}$ ($274\\ \\text{K}$)",
            "$-22.13$",
            "$+22.05$",
            "$-0.08$",
            "Non-spontaneous"
          ],
          [
            "$0^{\\circ}\\text{C}$ ($273\\ \\text{K}$)",
            "$-21.99$",
            "$+21.99$",
            "$0.00$",
            "Equilibrium"
          ],
          [
            "$-1^{\\circ}\\text{C}$ ($272\\ \\text{K}$)",
            "$-21.85$",
            "$+21.93$",
            "$+0.08$",
            "Spontaneous"
          ]
        ]
      },
      {
        "type": "formula",
        "heading": "Gibbs Free Energy ($\\Delta G$) & Equilibrium Temperature",
        "latex": "\\Delta G = \\Delta H - T\\Delta S_{\\text{sys}} = -T\\Delta S_{\\text{Total}} \\qquad\\qquad T_{\\text{eq}} = \\frac{\\Delta H}{\\Delta S_{\\text{sys}}}\\;\\;(\\text{at }\\Delta G = 0)",
        "note": "Derived by multiplying $\\Delta S_T = \\Delta S_{\\text{sys}} - \\frac{\\Delta H}{T}$ by $(-T)$. Because $\\Delta G = -T\\Delta S_T$: $\\Delta G < 0$ is spontaneous, $\\Delta G > 0$ is non-spontaneous, and $\\Delta G = 0$ is equilibrium (including normal melting, boiling, and sublimation points). Over moderate temperature ranges, $\\Delta H^{\\circ}$ and $\\Delta S^{\\circ}$ are treated as constant while $\\Delta G^{\\circ}$ changes linearly with $T$."
      },
      {
        "type": "table",
        "heading": "Spontaneity Matrix — Effect of $\\Delta H$ and $\\Delta S_{\\text{sys}}$ Signs",
        "headers": [
          "$\\Delta H$",
          "$\\Delta S_{\\text{sys}}$",
          "$\\Delta G = \\Delta H - T\\Delta S_{\\text{sys}}$",
          "Spontaneity Outcome"
        ],
        "rows": [
          [
            "$-$ (exothermic)",
            "$+$ (more disorder)",
            "Always negative ($-$)",
            "Spontaneous at ALL temperatures"
          ],
          [
            "$+$ (endothermic)",
            "$-$ (less disorder)",
            "Always positive ($+$)",
            "Non-spontaneous at ALL temperatures"
          ],
          [
            "$-$ (exothermic)",
            "$-$ (less disorder)",
            "$-$ at low $T$; $+$ at high $T$",
            "Spontaneous at LOW temperatures ($T < T_{\\text{eq}}$)"
          ],
          [
            "$+$ (endothermic)",
            "$+$ (more disorder)",
            "$+$ at low $T$; $-$ at high $T$",
            "Spontaneous at HIGH temperatures ($T > T_{\\text{eq}}$)"
          ]
        ]
      },
      {
        "type": "prose",
        "heading": "The Third Law & Standard Absolute Entropies",
        "paragraphs": [
          "The Third Law of Thermodynamics states that the entropy of a perfect pure crystalline substance at absolute zero ($0\\ \\text{K}$) is zero ($S = 0$). Because every substance above $0\\ \\text{K}$ has thermal motion, every element and compound has a positive absolute entropy at $25^{\\circ}\\text{C}$.",
          "Critical distinction: For elements in their standard states at $25^{\\circ}\\text{C}$ and $1\\ \\text{atm}$, $\\Delta H_f^{\\circ} = 0$ and $\\Delta G_f^{\\circ} = 0$, BUT $S^{\\circ} \\neq 0$! Therefore, when calculating $\\Delta S_{\\text{rxn}}^{\\circ} = \\sum n_p S^{\\circ}(\\text{Products}) - \\sum n_r S^{\\circ}(\\text{Reactants})$, you must include the $S^{\\circ}$ values of elements like $\\text{H}_2(g)$ and $\\text{O}_2(g)$."
        ]
      },
      {
        "type": "formula",
        "heading": "Connecting $\\Delta G$, $\\Delta G^{\\circ}$, Reaction Quotient ($Q$) & Equilibrium Constant ($K_p$)",
        "latex": "\\Delta G = \\Delta G^{\\circ} + 2.3\\,RT\\log Q \\qquad\\qquad \\Delta G^{\\circ} = -2.3\\,RT\\log K_p\\;\\;(= -RT\\ln K_p)",
        "note": "In the activity quotient $Q$ (or $K_p$): pure solids and pure liquids have activity $a = 1$, gases use partial pressure in atm, and solutions use molarity ($M$). For any liquid/solid vaporization $X(l\\text{ or }s) \\rightleftharpoons X(g)$, $K_p = P_X(\\text{atm})$ directly gives the equilibrium vapour pressure! Comparing $Q$ to $K_p$: if $Q < K_p$, then $\\Delta G < 0$ (proceeds forward $\\rightarrow$); if $Q > K_p$, then $\\Delta G > 0$ (proceeds reverse $\\leftarrow$); if $Q = K_p$, then $\\Delta G = 0$ (equilibrium)."
      },
      {
        "type": "traps",
        "heading": "Common Exam Traps",
        "items": [
          {
            "title": "kJ vs. J unit mismatch on $\\Delta S$",
            "detail": "$\\Delta H$ and $\\Delta G$ are usually in kJ/mol, while $\\Delta S$ is in J/(K·mol) — off by a factor of $1{,}000$! Always convert $\\Delta S$ to $\\text{kJ}/(\\text{K}\\cdot\\text{mol})$ (divide by $1{,}000$) or $\\Delta H$ to $\\text{J/mol}$ (multiply by $1{,}000$) before computing $\\Delta G = \\Delta H - T\\Delta S$ or $T_{\\text{eq}} = \\Delta H / \\Delta S$."
          },
          {
            "title": "Forgetting to convert $^{\\circ}\\text{C}$ to Kelvin",
            "detail": "Every $T$ in $\\Delta G = \\Delta H - T\\Delta S$, $\\Delta S = \\Delta H / T$, and $\\Delta G^{\\circ} = -2.3RT\\log K_p$ MUST be in Kelvin: $T(\\text{K}) = t(^{\\circ}\\text{C}) + 273$."
          },
          {
            "title": "Setting $S^{\\circ}(\\text{element}) = 0$",
            "detail": "Students routinely drop $\\text{O}_2(g)$ or $\\text{H}_2(g)$ when computing $\\Delta S_{\\text{rxn}}^{\\circ}$ by habit from $\\Delta H_f^{\\circ}$. Remember: $\\Delta H_f^{\\circ}(\\text{elem}) = 0$ and $\\Delta G_f^{\\circ}(\\text{elem}) = 0$, but $S^{\\circ}(\\text{elem}) > 0$!"
          },
          {
            "title": "Confusing $\\Delta G = 0$ with $\\Delta G^{\\circ} = 0$",
            "detail": "At equilibrium, $\\Delta G = 0$ ALWAYS, while $\\Delta G^{\\circ} = -2.3RT\\log K_p$ is only zero when $K_p = 1$ (such as at a normal boiling, melting, or sublimation point at $1\\ \\text{atm}$)."
          }
        ]
      },
      {
        "type": "example",
        "title": "Boiling Point, $\\Delta G^{\\circ}$, $K_p$, and Vapour Pressure from Thermal Data",
        "given": "For methanol vaporization $\\text{CH}_3\\text{OH}(l) \\rightleftharpoons \\text{CH}_3\\text{OH}(g)$: $\\Delta H^{\\circ} = +37.4\\ \\text{kJ/mol}$ and $\\Delta S^{\\circ} = +111\\ \\text{J}/(\\text{K}\\cdot\\text{mol})$. Find $\\Delta G^{\\circ}$ at $25^{\\circ}\\text{C}$, the vapour pressure at $25^{\\circ}\\text{C}$, and the normal boiling point.",
        "steps": [
          "1. Convert $\\Delta S^{\\circ}$ to kJ and $T$ to K: $\\Delta S^{\\circ} = 0.111\\ \\text{kJ}/(\\text{K}\\cdot\\text{mol})$, $T = 298\\ \\text{K}$.",
          "2. $\\Delta G^{\\circ}(298\\ \\text{K}) = 37.4 - 298(0.111) = +4.32\\ \\text{kJ/mol}$.",
          "3. Find $K_p$ and vapour pressure: $\\log K_p = -\\frac{4{,}322}{2.3 \\times 8.314 \\times 298} = -0.758 \\Rightarrow K_p = P(\\text{CH}_3\\text{OH}) = 0.174\\ \\text{atm}$.",
          "4. At the normal boiling point ($P = 1\\ \\text{atm}$, equilibrium), $\\Delta G^{\\circ} = 0 \\Rightarrow T_b = \\frac{\\Delta H^{\\circ}}{\\Delta S^{\\circ}} = \\frac{37{,}400}{111} = 336.9\\ \\text{K}$ ($63.9^{\\circ}\\text{C}$)."
        ],
        "answer": "$\\Delta G^{\\circ} = +4.32\\ \\text{kJ/mol}$, $P_{\\text{vap}} = 0.174\\ \\text{atm}$, $T_b = 336.9\\ \\text{K}$"
      },
      {
        "type": "example",
        "title": "Predicting Reaction Direction under Non-Standard Pressures",
        "given": "For $\\text{N}_2\\text{O}_4(g) \\rightleftharpoons 2\\text{NO}_2(g)$, $K_p = 0.113$ at $25^{\\circ}\\text{C}$. Calculate $\\Delta G^{\\circ}$ and $\\Delta G$ when $P(\\text{NO}_2) = 0.122\\ \\text{atm}$ and $P(\\text{N}_2\\text{O}_4) = 0.453\\ \\text{atm}$.",
        "steps": [
          "1. $\\Delta G^{\\circ} = -2.3\\,RT\\log K_p = -2.3(8.314)(298)\\log(0.113) = +5{,}396\\ \\text{J/mol} = +5.40\\ \\text{kJ/mol}$.",
          "2. Compute reaction quotient: $Q = \\frac{P(\\text{NO}_2)^2}{P(\\text{N}_2\\text{O}_4)} = \\frac{(0.122)^2}{0.453} = 0.0329$.",
          "3. $\\Delta G = \\Delta G^{\\circ} + 2.3\\,RT\\log Q = 5{,}396 + 2.3(8.314)(298)\\log(0.0329) = 5{,}396 - 8{,}453 = -3{,}057\\ \\text{J/mol} = -3.06\\ \\text{kJ/mol}$.",
          "4. Because $\\Delta G < 0$ (equivalently $Q < K_p$), the reaction proceeds spontaneously in the forward direction ($\\rightarrow$)."
        ],
        "answer": "$\\Delta G^{\\circ} = +5.40\\ \\text{kJ/mol}$; $\\Delta G = -3.06\\ \\text{kJ/mol}$ (forward)"
      }
    ]
  },
  "questions": [
    {
      "id": "5.2-q1",
      "number": 1,
      "type": "numeric",
      "prompt": "$HI$ has a normal boiling point of $-35.4 ^{\\circ}\\text{C}$ and $\\Delta {H}_{vap}^{\\circ}=21.16 kJ/mol$. Calculate $\\Delta {S}_{vap}^{\\circ}$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$\\Delta {S}_{vap}^{\\circ}=+\\text{89.06} J/(K\\cdot mol)$",
      "solutionSteps": [
        "At n.B.P. (equilibrium): $\\Delta {G}^{\\circ}=0 \\Rightarrow \\Delta {S}^{\\circ}=\\frac{\\Delta {H}_{vap}^{\\circ}}{{T}_{b}}$.",
        "$${T}_{b}=-35.4+273=237.6 K\\text{.}$$",
        "$$\\Delta {S}^{\\circ}=\\frac{21,160}{237.6}=+89.06 J/(K\\cdot mol)\\text{.}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Standard entropy of vaporization (ΔS_vap°)",
        "unit": "J/(K·mol)",
        "accepted": [
          89.06,
          89
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      }
    },
    {
      "id": "5.2-q2",
      "number": 2,
      "type": "multipart",
      "prompt": "For $N{H}_{4}Cl(s)\\rightarrow N{H}_{3}(g)+HCl(g)$: $\\Delta {S}^{\\circ}=285 J/(K\\cdot mol)$, $\\Delta {H}^{\\circ}=177 kJ/mol$ and $\\Delta {G}^{\\circ}=91.9 kJ/mol$ at $25 ^{\\circ}\\text{C}$. (1) Is the reaction spontaneous at $25 ^{\\circ}\\text{C}$? (2) Calculate $\\Delta {G}^{\\circ}$ at $500 ^{\\circ}\\text{C}$. (3) Is it spontaneous at $500 ^{\\circ}\\text{C}$? Give the reason.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(1) Non-spontaneous; (2) $\\Delta {G}^{\\circ}(\\text{500} ^{\\circ}\\text{C})=-\\text{43.3} kJ/mol$; (3) Spontaneous",
      "solutionSteps": [
        "(1) At $25 ^{\\circ}\\text{C}$ $\\Delta {G}^{\\circ}=+91.9 kJ/mol>0$ ($\\Delta {S}_{T}^{\\circ}<0$) ⇒ Non-spontaneous.",
        "(2) $\\Delta {H}^{\\circ}$ and $\\Delta {S}^{\\circ}$ do not change with $T$: $\\Delta {G}^{\\circ}(773 K)=177-773(0.285)=-43.3 kJ/mol$.",
        "(3) $\\Delta {G}^{\\circ}<0$ ($\\Delta {S}_{T}^{\\circ}>0$) ⇒ Spontaneous at $500 ^{\\circ}\\text{C}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "spont_25",
          "label": "(1) Spontaneity at 25 °C",
          "unit": "",
          "inputType": "select",
          "options": [
            "Spontaneous",
            "Non-spontaneous"
          ],
          "correct": "Non-spontaneous"
        },
        {
          "id": "dG_500",
          "label": "(2) ΔG° at 500 °C",
          "unit": "kJ/mol",
          "inputType": "numeric",
          "accepted": [
            -43.3,
            -43.31
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "spont_500",
          "label": "(3) Spontaneity at 500 °C",
          "unit": "",
          "inputType": "select",
          "options": [
            "Spontaneous",
            "Non-spontaneous"
          ],
          "correct": "Spontaneous"
        }
      ]
    },
    {
      "id": "5.2-q3",
      "number": 3,
      "type": "multipart",
      "prompt": "For ${C}_{2}{H}_{4}(g)+{H}_{2}(g)\\rightarrow {C}_{2}{H}_{6}(g)$, $\\Delta {H}^{\\circ}=-136.98 kJ/mol$. [$\\Delta {G}_{f}^{\\circ}$: ${C}_{2}{H}_{6}=-32.89$, ${C}_{2}{H}_{4}=68.12 kJ/mol$; ${S}^{\\circ}$: ${C}_{2}{H}_{6}=229.5$, ${C}_{2}{H}_{4}=219.5 J/(K\\cdot mol)$] (1) Calculate $\\Delta {G}^{\\circ}$, $\\Delta {S}^{\\circ}$ and $\\Delta {S}_{T}^{\\circ}$ at $25 ^{\\circ}\\text{C}$. (2) Is the reaction spontaneous at $25 ^{\\circ}\\text{C}$? Why? (3) Calculate ${S}^{\\circ}$ of ${H}_{2}$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(1) $\\Delta {G}^{\\circ}=-\\text{101.01} kJ/mol$; $\\Delta {S}^{\\circ}=-\\text{120.7} J/(K\\cdot mol)$; $\\Delta {S}_{T}^{\\circ}=+\\text{339} J/(K\\cdot mol)$; (2) Spontaneous; (3) ${S}^{\\circ}({H}_{2})=\\text{130.7} J/(K\\cdot mol)$",
      "solutionSteps": [
        "$\\Delta {G}^{\\circ}=-32.89-68.12=-101.01 kJ/mol$; $\\Delta {S}^{\\circ}=\\frac{\\Delta {H}^{\\circ}-\\Delta {G}^{\\circ}}{T}=\\frac{-136,980+101,010}{298}=-120.7 J/(K\\cdot mol)$.",
        "$\\Delta {S}_{T}^{\\circ}=-\\frac{\\Delta {G}^{\\circ}}{T}=\\frac{101,010}{298}=+339 J/(K\\cdot mol)$. $\\Delta {G}^{\\circ}<0$ and $\\Delta {S}_{T}^{\\circ}>0$ ⇒ Spontaneous.",
        "$$-120.7=229.5-(219.5+{S}^{\\circ}({H}_{2})) \\Rightarrow {S}^{\\circ}({H}_{2})=130.7 J/(K\\cdot mol)\\text{.}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "dG",
          "label": "(1a) ΔG° at 25 °C",
          "unit": "kJ/mol",
          "inputType": "numeric",
          "accepted": [
            -101.01
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "dS",
          "label": "(1b) ΔS° (system) at 25 °C",
          "unit": "J/(K·mol)",
          "inputType": "numeric",
          "accepted": [
            -120.7
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "dST",
          "label": "(1c) ΔS_T° (total) at 25 °C",
          "unit": "J/(K·mol)",
          "inputType": "numeric",
          "accepted": [
            339,
            338.96
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "spont",
          "label": "(2) Spontaneity at 25 °C",
          "unit": "",
          "inputType": "select",
          "options": [
            "Spontaneous",
            "Non-spontaneous"
          ],
          "correct": "Spontaneous"
        },
        {
          "id": "S_H2",
          "label": "(3) Standard entropy S°(H₂)",
          "unit": "J/(K·mol)",
          "inputType": "numeric",
          "accepted": [
            130.7
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        }
      ]
    },
    {
      "id": "5.2-q4",
      "number": 4,
      "type": "multipart",
      "prompt": "For ${C}_{6}{H}_{5}N{H}_{2}(l)\\rightarrow {C}_{6}{H}_{5}N{H}_{2}(g)$ (aniline): [${S}^{\\circ}$: liquid $=191.3$, gas $=319.2 J/(K\\cdot mol)$; $\\Delta {H}_{f}^{\\circ}$: liquid $=31.6$, gas $=86.86 kJ/mol$] Calculate: (1) $\\Delta {H}_{vap}$; (2) normal boiling point; (3) $\\Delta {G}^{\\circ}$ at $25 ^{\\circ}\\text{C}$; (4) ${K}_{p}$ at $25 ^{\\circ}\\text{C}$; (5) vapour pressure at $25 ^{\\circ}\\text{C}$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(1) $\\text{55.26} kJ/mol$; (2) $\\text{432.1} K$ ($\\text{159.1} ^{\\circ}\\text{C}$); $(\\text{3})+\\text{17.15} kJ/mol$; (4) $\\text{9.80}\\times {10}^{-4}$; (5) $\\text{9.80}\\times {10}^{-4} atm$",
      "solutionSteps": [
        "$\\Delta {H}_{vap}=86.86-31.6=55.26 kJ/mol$; $\\Delta {S}^{\\circ}=319.2-191.3=127.9 J/(K\\cdot mol)$; ${T}_{b}=\\frac{55,260}{127.9}=432.1 K$.",
        "$$\\Delta {G}^{\\circ}(298 K)=55,260-298(127.9)=+17,145.8 J/mol\\text{.}$$",
        "$$\\log {K}_{p}=-\\frac{17,145.8}{2.3\\times 8.314\\times 298}=-3.009 \\Rightarrow {K}_{p}=P(aniline)=9.80\\times {10}^{-4} atm\\text{.}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "dH_vap",
          "label": "(1) ΔH_vap",
          "unit": "kJ/mol",
          "inputType": "numeric",
          "accepted": [
            55.26
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "Tb",
          "label": "(2) Normal boiling point (T_b)",
          "unit": "K",
          "inputType": "numeric",
          "accepted": [
            432.1,
            432.06
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "dG",
          "label": "(3) ΔG° at 25 °C",
          "unit": "kJ/mol",
          "inputType": "numeric",
          "accepted": [
            17.15,
            17.146
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "Kp",
          "label": "(4) K_p at 25 °C",
          "unit": "",
          "inputType": "numeric",
          "accepted": [
            0.00098,
            0.0009797,
            0.000988
          ],
          "tolerance": 0.05,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "vp",
          "label": "(5) Vapour pressure at 25 °C",
          "unit": "atm",
          "inputType": "numeric",
          "accepted": [
            0.00098,
            0.0009797,
            0.000988
          ],
          "tolerance": 0.05,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        }
      ]
    },
    {
      "id": "5.2-q5",
      "number": 5,
      "type": "multipart",
      "prompt": "Rubidium has a heat of vaporization of $69 kJ/mol$ at its normal boiling point ($686 ^{\\circ}\\text{C}$). For $Rb(l)\\rightleftharpoons Rb(g)$ at $1 atm$ calculate: (1) $\\Delta {S}^{\\circ}$; (2) $\\Delta {G}^{\\circ}$ at $25 ^{\\circ}\\text{C}$; (3) ${K}_{p}$ at $25 ^{\\circ}\\text{C}$; (4) vapour pressure at $25 ^{\\circ}\\text{C}$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$(\\text{1})+\\text{71.95} J/(K\\cdot mol)$; $(\\text{2})+\\text{47.56} kJ/mol$; (3) $\\text{4.5}\\times {10}^{-9}$; (4) $\\text{4.5}\\times {10}^{-9} atm$",
      "solutionSteps": [
        "${T}_{b}=686+273=959 K$; $\\Delta {S}^{\\circ}=\\frac{69,000}{959}=+71.95 J/(K\\cdot mol)$.",
        "$\\Delta {G}^{\\circ}(298 K)=69-298(0.07195)=+47.56 kJ/mol$; $\\log {K}_{p}=-\\frac{47,560}{2.3\\times 8.314\\times 298}=-8.346 \\Rightarrow {K}_{p}=P(Rb)=4.5\\times {10}^{-9} atm$.",
        "(Source rounds $\\Delta {S}^{\\circ}$ to $0.071 kJ/(K\\cdot mol)$ and gets $47.84 kJ/mol$ and $4.02\\times {10}^{-9} atm$.)"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "dS",
          "label": "(1) ΔS°",
          "unit": "J/(K·mol)",
          "inputType": "numeric",
          "accepted": [
            71.95,
            71.0
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "dG",
          "label": "(2) ΔG° at 25 °C",
          "unit": "kJ/mol",
          "inputType": "numeric",
          "accepted": [
            47.56,
            47.84
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "Kp",
          "label": "(3) K_p at 25 °C",
          "unit": "",
          "inputType": "numeric",
          "accepted": [
            4.5e-09,
            4.02e-09,
            4.63e-09
          ],
          "tolerance": 0.05,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "vp",
          "label": "(4) Vapour pressure at 25 °C",
          "unit": "atm",
          "inputType": "numeric",
          "accepted": [
            4.5e-09,
            4.02e-09,
            4.63e-09
          ],
          "tolerance": 0.05,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        }
      ]
    },
    {
      "id": "5.2-q6",
      "number": 6,
      "type": "multipart",
      "prompt": "Solid naphthalene sublimes in an evacuated flask. [$\\Delta {H}_{f}^{\\circ}$: ${C}_{10}{H}_{8}(s)=79.8$, ${C}_{10}{H}_{8}(g)=150.6 kJ/mol$; $\\Delta {G}_{f}^{\\circ}$: (s) $=202.6$, (g) $=224 kJ/mol$; ${S}^{\\circ}(g)=333.2 J/(K\\cdot mol)$] Calculate: (1) normal sublimation point; (2) equilibrium vapour pressure at $25 ^{\\circ}\\text{C}$ in mmHg; (3) ${S}^{\\circ}$ of ${C}_{10}{H}_{8}(s)$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(1) $\\text{427.1} K$ ($\\text{154.1} ^{\\circ}\\text{C}$); (2) $\\text{0.133} mmHg$; (3) ${S}^{\\circ}(s)=\\text{167.4} J/(K\\cdot mol)$",
      "solutionSteps": [
        "$\\Delta {H}^{\\circ}=150.6-79.8=70.8 kJ$; $\\Delta {G}^{\\circ}=224-202.6=21.4 kJ$; $\\Delta {S}^{\\circ}=\\frac{70,800-21,400}{298}=165.8 J/(K\\cdot mol)$; $T=\\frac{70,800}{165.8}=427.1 K$.",
        "$\\log {K}_{p}=-\\frac{21,400}{2.3\\times 8.314\\times 298}=-3.755 \\Rightarrow P=1.76\\times {10}^{-4} atm=0.133 mmHg$. ${S}^{\\circ}(s)=333.2-165.8=167.4 J/(K\\cdot mol)$.",
        "(The lecture subtracts to $70.2$ instead of $70.8 kJ$ and gets $430.67 K$ and $170.2 J/(K\\cdot mol)$.)"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "Ts",
          "label": "(1) Normal sublimation point",
          "unit": "K",
          "inputType": "numeric",
          "accepted": [
            427.1,
            430.67
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "vp",
          "label": "(2) Equilibrium vapour pressure at 25 °C",
          "unit": "mmHg",
          "inputType": "numeric",
          "accepted": [
            0.133,
            0.1334,
            0.135
          ],
          "tolerance": 0.05,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "S_solid",
          "label": "(3) S° of solid naphthalene C₁₀H₈(s)",
          "unit": "J/(K·mol)",
          "inputType": "numeric",
          "accepted": [
            167.4,
            170.2
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        }
      ]
    },
    {
      "id": "5.2-q7",
      "number": 7,
      "type": "multipart",
      "prompt": "Predict the normal boiling point of triethyl borane (${C}_{6}{H}_{15}B$) and its vapour pressure at $25 ^{\\circ}\\text{C}$. [$\\Delta {H}_{f}^{\\circ}$: liquid $=-194.6$, gas $=-157.7 kJ/mol$; $\\Delta {G}_{f}^{\\circ}$: liquid $=9.4$, gas $=16.1 kJ/mol$; $\\Delta {H}^{\\circ}$ and $\\Delta {S}^{\\circ}$ do not change with $T$]",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "${T}_{b}=\\text{364} K$ ($\\text{91} ^{\\circ}\\text{C}$); $P(\\text{25} ^{\\circ}\\text{C})=\\text{0.067} atm$",
      "solutionSteps": [
        "$\\Delta {H}^{\\circ}=-157.7+194.6=36.9 kJ$; $\\Delta {G}^{\\circ}=16.1-9.4=6.7 kJ$; $\\Delta {S}^{\\circ}=\\frac{36,900-6,700}{298}=101.3 J/(K\\cdot mol)$; ${T}_{b}=\\frac{36,900}{101.3}=364 K$.",
        "$\\log {K}_{p}=-\\frac{6,700}{2.3\\times 8.314\\times 298}=-1.176 \\Rightarrow {K}_{p}=P=0.067 atm$. (Source rounds $\\Delta {S}^{\\circ}$ to $0.1 kJ/(K\\cdot mol)$: $369 K$, $0.06 atm$.)"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "Tb",
          "label": "(1) Normal boiling point (T_b)",
          "unit": "K",
          "inputType": "numeric",
          "accepted": [
            364,
            369
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "vp",
          "label": "(2) Vapour pressure at 25 °C",
          "unit": "atm",
          "inputType": "numeric",
          "accepted": [
            0.067,
            0.06
          ],
          "tolerance": 0.05,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        }
      ]
    },
    {
      "id": "5.2-q8",
      "number": 8,
      "type": "multipart",
      "prompt": "For $2NO(g)+{Cl}_{2}(g)\\rightleftharpoons 2NOCl(g)$: $\\Delta {H}^{\\circ}=-77.1 kJ/mol$, $\\Delta {S}^{\\circ}=-121.3 J/(K\\cdot mol)$ (both constant with $T$). Calculate: (1) the temperature at which ${K}_{eq}=1.00\\times {10}^{3}$; (2) $\\Delta {G}^{\\circ}$ at $25 ^{\\circ}\\text{C}$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(1) $T=\\text{431.5} K$ ($\\text{158.5} ^{\\circ}\\text{C}$); (2) $\\Delta {G}^{\\circ}(\\text{25} ^{\\circ}\\text{C})=-\\text{40.95} kJ/mol$",
      "solutionSteps": [
        "(1) $\\Delta {H}^{\\circ}-T\\Delta {S}^{\\circ}=-2.3 RT \\log {K}_{eq} \\Rightarrow -77,100+121.3 T=-2.3(8.314)(3) T=-57.37 T$.",
        "$$178.67 T=77,100 \\Rightarrow T=431.5 K\\text{.}$$",
        "(2) $\\Delta {G}^{\\circ}=-77.1-298(-0.1213)=-40.95 kJ/mol$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "T",
          "label": "(1) Temperature where K_eq = 1.00 × 10³",
          "unit": "K",
          "inputType": "numeric",
          "accepted": [
            431.5,
            431
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "dG",
          "label": "(2) ΔG° at 25 °C",
          "unit": "kJ/mol",
          "inputType": "numeric",
          "accepted": [
            -40.95,
            -40.9
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        }
      ]
    },
    {
      "id": "5.2-q9",
      "number": 9,
      "type": "multipart",
      "prompt": "For $CaC{O}_{3}(s)\\rightleftharpoons CaO(s)+C{O}_{2}(g)$: [$\\Delta {H}_{f}^{\\circ}$: $CaC{O}_{3}=-1,206.9$, $CaO=-635.6$, $C{O}_{2}=-393.5 kJ/mol$; ${S}^{\\circ}$: $92.9$, $39.8$, $213.8 J/(K\\cdot mol)$] (a) Calculate $\\Delta {G}^{\\circ}$ at $25 ^{\\circ}\\text{C}$. Is the reaction spontaneous? (b) What is the minimum temperature at which it proceeds towards the product? (c) Check your answer at the new temperature.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(a) $\\Delta {G}^{\\circ}=+\\text{129.9} kJ$ (non-spontaneous); (b) just above $\\text{1,106.4} K$ ($\\text{833.4} ^{\\circ}\\text{C}$); (c) $\\Delta {G}^{\\circ}<\\text{0}$",
      "solutionSteps": [
        "$\\Delta {H}^{\\circ}=(-635.6-393.5)+1,206.9=+177.8 kJ$; $\\Delta {S}^{\\circ}=(39.8+213.8)-92.9=+160.7 J/K$; $\\Delta {G}^{\\circ}(298 K)=177.8-298(0.1607)=+129.9 kJ>0$.",
        "(b) At equilibrium $T=\\frac{177,800}{160.7}=1,106.4 K$, so take $T\\approx 1,107.4 K$.",
        "(c) $\\Delta {G}^{\\circ}(1,107.4 K)=177,800-1,107.4(160.7)=-159 J<0$ ⇒ Spontaneous."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "dG",
          "label": "(a1) ΔG° at 25 °C",
          "unit": "kJ",
          "inputType": "numeric",
          "accepted": [
            129.9,
            129.91
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "spont",
          "label": "(a2) Spontaneity at 25 °C",
          "unit": "",
          "inputType": "select",
          "options": [
            "Spontaneous",
            "Non-spontaneous"
          ],
          "correct": "Non-spontaneous"
        },
        {
          "id": "Tmin",
          "label": "(b) Minimum temperature (T_min)",
          "unit": "K",
          "inputType": "numeric",
          "accepted": [
            1106.4,
            1107.4
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        }
      ]
    },
    {
      "id": "5.2-q10",
      "number": 10,
      "type": "multipart",
      "prompt": "For the vaporization of water, ${H}_{2}O(l)\\rightleftharpoons {H}_{2}O(g)$, $\\Delta {G}^{\\circ}$ at $25 ^{\\circ}\\text{C}=8.58 kJ$. Calculate: (1) ${K}_{p}$ at $25 ^{\\circ}\\text{C}$; (2) the vapour pressure of water at $25 ^{\\circ}\\text{C}$; (3) $\\Delta {H}_{vap}$ of water.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(1) ${K}_{p}=\\text{0.0312}$; (2) $P({H}_{2}O)=\\text{0.0312} atm$ ($\\text{23.7} mmHg$); (3) $\\Delta {H}_{vap}=\\text{42.68} kJ/mol$",
      "solutionSteps": [
        "$$\\log {K}_{p}=-\\frac{8,580}{2.3\\times 8.314\\times 298}=-1.506 \\Rightarrow {K}_{p}=P({H}_{2}O)=0.0312 atm\\text{.}$$",
        "$\\log\\left(\\frac{{P}_{2}}{{P}_{1}}\\right)=\\frac{\\left(\\frac{\\Delta H}{2.3R}\\right)({T}_{2}-{T}_{1})}{{T}_{1}{T}_{2}}$: $\\log\\left(\\frac{1}{0.0312}\\right)=\\frac{\\left(\\frac{\\Delta H}{19.12}\\right)(373-298)}{373\\times 298} \\Rightarrow \\Delta H=42,677 J/mol$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "Kp",
          "label": "(1) K_p at 25 °C",
          "unit": "",
          "inputType": "numeric",
          "accepted": [
            0.0312,
            0.0313
          ],
          "tolerance": 0.03,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "vp",
          "label": "(2) Vapour pressure of water at 25 °C",
          "unit": "atm",
          "inputType": "numeric",
          "accepted": [
            0.0312,
            0.0313
          ],
          "tolerance": 0.03,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "dH_vap",
          "label": "(3) ΔH_vap of water",
          "unit": "kJ/mol",
          "inputType": "numeric",
          "accepted": [
            42.68,
            42.677
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        }
      ]
    },
    {
      "id": "5.2-q11",
      "number": 11,
      "type": "multipart",
      "prompt": "The equilibrium constant ${K}_{p}$ for ${N}_{2}{O}_{4}(g)\\rightleftharpoons 2N{O}_{2}(g)$ is $0.113$ at $25 ^{\\circ}\\text{C}$. Calculate: (a) $\\Delta {G}^{\\circ}$ for the reaction; (b) $\\Delta G$ when $P(N{O}_{2})=0.122 atm$ and $P({N}_{2}{O}_{4})=0.453 atm$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(a) $\\Delta {G}^{\\circ}=+\\text{5.40} kJ/mol$; (b) $\\Delta G=-\\text{3.06} kJ/mol$ (proceeds forward, →)",
      "solutionSteps": [
        "(a) $\\Delta {G}^{\\circ}=-2.3 RT \\log {K}_{p}=-2.3(8.314)(298) \\log(0.113)=+5,396 J/mol$.",
        "(b) $Q=\\frac{P{(N{O}_{2})}^{2}}{P({N}_{2}{O}_{4})}=\\frac{{(0.122)}^{2}}{0.453}=0.0329$; $\\Delta G=5,396+2.3(8.314)(298) \\log(0.0329)=5,396-8,453=-3,057 J/mol<0$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "dG0",
          "label": "(a) ΔG° at 25 °C",
          "unit": "kJ/mol",
          "inputType": "numeric",
          "accepted": [
            5.4,
            5.396,
            5.402
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "dG",
          "label": "(b) ΔG under given partial pressures",
          "unit": "kJ/mol",
          "inputType": "numeric",
          "accepted": [
            -3.06,
            -3.057,
            -3.064
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        }
      ]
    },
    {
      "id": "5.2-q12",
      "number": 12,
      "type": "multipart",
      "prompt": "Calculate $\\Delta {S}_{T}^{\\circ}$ at $25 ^{\\circ}\\text{C}$ by TWO different methods for ${N}_{2}(g)+3{H}_{2}(g)\\rightarrow 2N{H}_{3}(g)$, $\\Delta {H}^{\\circ}=-92.6 kJ$. [${S}^{\\circ}$: $N{H}_{3}=193$, ${N}_{2}=192$, ${H}_{2}=131 J/(K\\cdot mol)$]",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$\\Delta {S}_{T}^{\\circ}=+\\text{111.7} J/K$ (spontaneous at $\\text{25} ^{\\circ}\\text{C}$)",
      "solutionSteps": [
        "$\\Delta {S}_{sys}^{\\circ}=2(193)-[192+3(131)]=-199 J/K$. Method 1: $\\Delta {S}_{surr}^{\\circ}=-\\frac{\\Delta {H}^{\\circ}}{T}=\\frac{92,600}{298}=+310.7 J/K \\Rightarrow \\Delta {S}_{T}^{\\circ}=-199+310.7=+111.7 J/K$.",
        "Method 2: $\\Delta {G}^{\\circ}=-92,600-298(-199)=-33,298 J \\Rightarrow \\Delta {S}_{T}^{\\circ}=-\\frac{\\Delta {G}^{\\circ}}{T}=\\frac{33,298}{298}=+111.7 J/K$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "dS_sys",
          "label": "System entropy change (ΔS_sys°)",
          "unit": "J/K",
          "inputType": "numeric",
          "accepted": [
            -199
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "dS_surr",
          "label": "Surroundings entropy change (ΔS_surr°)",
          "unit": "J/K",
          "inputType": "numeric",
          "accepted": [
            310.7,
            310.74
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "dS_T",
          "label": "Total entropy change (ΔS_T°)",
          "unit": "J/K",
          "inputType": "numeric",
          "accepted": [
            111.7,
            111.74
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        }
      ]
    },
    {
      "id": "5.2-q13",
      "number": 13,
      "type": "multipart",
      "prompt": "When liquid water at $0 ^{\\circ}\\text{C}$ and $1 atm$ is converted to ice, $6.01 kJ/mol$ of heat is released to the surroundings. If the surroundings are at $-2 ^{\\circ}\\text{C}$ throughout, calculate $\\Delta G$ for freezing one mole of water. Is the process spontaneous?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$\\Delta G=-\\text{44.0} J/mol<\\text{0}$ (spontaneous)",
      "solutionSteps": [
        "$\\Delta {S}_{sys}=-\\frac{6,010}{273}=-22.015 J/(K\\cdot mol)$; $\\Delta {S}_{surr}=+\\frac{6,010}{271}=+22.177 J/(K\\cdot mol)$.",
        "$\\Delta {S}_{T}=-22.015+22.177=+0.162 J/(K\\cdot mol)>0$; $\\Delta G=-T\\Delta {S}_{T}=-271\\times 0.1624=-44.0 J/mol$.",
        "(Source rounds $\\Delta {S}_{T}$ to $0.167$ and gets $-45.26 J/mol$.) $\\Delta G<0$, $\\Delta H<0$, $\\Delta {S}_{T}>0$ ⇒ Spontaneous."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "dG",
          "label": "Gibbs free energy change (ΔG)",
          "unit": "J/mol",
          "inputType": "numeric",
          "accepted": [
            -44.0,
            -45.26
          ],
          "tolerance": 0.03,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "spont",
          "label": "Is freezing spontaneous?",
          "unit": "",
          "inputType": "select",
          "options": [
            "Spontaneous",
            "Non-spontaneous"
          ],
          "correct": "Spontaneous"
        }
      ]
    },
    {
      "id": "5.2-q14",
      "number": 14,
      "type": "multipart",
      "prompt": "At $0 ^{\\circ}\\text{C}$ ice has density $0.917 g/{cm}^{3}$ and entropy $37.95 J/(K\\cdot mol)$; liquid water has density $0.9998 g/{cm}^{3}$ and entropy $59.94 J/(K\\cdot mol)$. Calculate $\\Delta {S}^{\\circ}$, $\\Delta {H}^{\\circ}$ and $\\Delta {E}^{\\circ}$ for converting one mole of ice to liquid water at the normal melting point. ($1 mol=18 g$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$\\Delta {S}^{\\circ}=+\\text{21.99} J/(K\\cdot mol)$; $\\Delta {H}^{\\circ}=+\\text{6,003.3} J/mol$; $\\Delta {E}^{\\circ}=+\\text{6,003.4} J/mol$",
      "solutionSteps": [
        "$\\Delta {S}^{\\circ}=59.94-37.95=+21.99 J/(K\\cdot mol)$. At the melting point $\\Delta {G}^{\\circ}=0 \\Rightarrow \\Delta {H}^{\\circ}=273\\times 21.99=+6,003.27 J/mol$.",
        "$\\Delta V=\\frac{18}{0.9998}-\\frac{18}{0.917}=-1.63 {cm}^{3} \\Rightarrow P\\Delta V=101,325\\times (-1.63\\times {10}^{-6})=-0.165 J$; $\\Delta {E}^{\\circ}=6,003.27+0.165=+6,003.44 J/mol$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "dS",
          "label": "Entropy change (ΔS°)",
          "unit": "J/(K·mol)",
          "inputType": "numeric",
          "accepted": [
            21.99
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "dH",
          "label": "Enthalpy change (ΔH°)",
          "unit": "J/mol",
          "inputType": "numeric",
          "accepted": [
            6003.3,
            6003.27
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "dE",
          "label": "Internal energy change (ΔE°)",
          "unit": "J/mol",
          "inputType": "numeric",
          "accepted": [
            6003.4,
            6003.44
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        }
      ]
    },
    {
      "id": "5.2-q15",
      "number": 15,
      "type": "multipart",
      "prompt": "The molar heats of fusion and vaporization of benzene are $10.9$ and $31.0 kJ/mol$. At $1 atm$ benzene melts at $5.5 ^{\\circ}\\text{C}$ and boils at $80.1 ^{\\circ}\\text{C}$. Calculate $\\Delta S$ for solid → liquid and for liquid → vapour. Comment on the results.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$\\Delta {S}_{fus}=+\\text{39.14} J/(K\\cdot mol)$; $\\Delta {S}_{vap}=+\\text{87.79} J/(K\\cdot mol)$",
      "solutionSteps": [
        "$$\\Delta {S}_{fus}=\\frac{10,900}{5.5+273}=+39.14 J/(K\\cdot mol)\\text{.}$$",
        "$\\Delta {S}_{vap}=\\frac{31,000}{80.1+273}=+87.79 J/(K\\cdot mol)$. $\\Delta {S}_{vap}>\\Delta {S}_{fus}$ because ${S}_{gas}\\gg {S}_{liquid}>{S}_{solid}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "dS_fus",
          "label": "ΔS_fus (solid → liquid)",
          "unit": "J/(K·mol)",
          "inputType": "numeric",
          "accepted": [
            39.14
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "dS_vap",
          "label": "ΔS_vap (liquid → vapour)",
          "unit": "J/(K·mol)",
          "inputType": "numeric",
          "accepted": [
            87.79
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        }
      ]
    },
    {
      "id": "5.2-q16",
      "number": 16,
      "type": "numeric",
      "prompt": "Calculate ${K}_{p}$ and the partial pressure of $C{O}_{2}$ due to the decomposition of barium carbonate at $25 ^{\\circ}\\text{C}$: $BaC{O}_{3}(s)\\rightleftharpoons BaO(s)+C{O}_{2}(g)$. [$\\Delta {G}_{f}^{\\circ}$: $BaO=-528.4$, $C{O}_{2}=-394.38$, $BaC{O}_{3}=-1,138.9 kJ/mol$]",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "${K}_{p}=P(C{O}_{2})\\approx \\text{1}\\times {10}^{-38} atm$",
      "solutionSteps": [
        "$$\\Delta {G}^{\\circ}=-528.4-394.38-(-1,138.9)=+216.1 kJ/mol\\text{.}$$",
        "$$\\log {K}_{p}=-\\frac{216,100}{2.3\\times 8.314\\times 298}=-37.9 \\Rightarrow {K}_{p}=P(C{O}_{2})\\approx 1\\times {10}^{-38} atm\\text{.}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "K_p = P(CO₂) at 25 °C",
        "unit": "atm",
        "accepted": [
          1e-38,
          1.19e-38,
          1.31e-38
        ],
        "tolerance": 0.25,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      }
    },
    {
      "id": "5.2-q17",
      "number": 17,
      "type": "multipart",
      "prompt": "For $C{H}_{3}OH(l)\\rightleftharpoons C{H}_{3}OH(g)$, $\\Delta {H}^{\\circ}=+37.4 kJ$ and $\\Delta {S}^{\\circ}=111 J/K$ at $25 ^{\\circ}\\text{C}$ and $1 atm$. Calculate: (a) $\\Delta {G}^{\\circ}$ at $25 ^{\\circ}\\text{C}$; (b) ${K}_{p}$ at $25 ^{\\circ}\\text{C}$; (c) vapour pressure at $25 ^{\\circ}\\text{C}$; (d) normal boiling point.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(a) $+\\text{4.32} kJ$; (b) $\\text{0.174}$; (c) $\\text{0.174} atm$; (d) $\\text{336.9} K$ ($\\approx \\text{64} ^{\\circ}\\text{C}$)",
      "solutionSteps": [
        "$\\Delta {G}^{\\circ}=37.4-298(0.111)=+4.322 kJ$; $\\log {K}_{p}=-\\frac{4,322}{2.3\\times 8.314\\times 298}=-0.758 \\Rightarrow {K}_{p}=P=0.174 atm$; ${T}_{b}=\\frac{37,400}{111}=336.9 K$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "dG",
          "label": "(a) ΔG° at 25 °C",
          "unit": "kJ",
          "inputType": "numeric",
          "accepted": [
            4.32,
            4.322
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "Kp",
          "label": "(b) K_p at 25 °C",
          "unit": "",
          "inputType": "numeric",
          "accepted": [
            0.174,
            0.175
          ],
          "tolerance": 0.03,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "vp",
          "label": "(c) Vapour pressure at 25 °C",
          "unit": "atm",
          "inputType": "numeric",
          "accepted": [
            0.174,
            0.175
          ],
          "tolerance": 0.03,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "Tb",
          "label": "(d) Normal boiling point (T_b)",
          "unit": "K",
          "inputType": "numeric",
          "accepted": [
            336.9,
            337
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        }
      ]
    },
    {
      "id": "5.2-q18",
      "number": 18,
      "type": "numeric",
      "prompt": "For $2NaHC{O}_{3}(s)\\rightleftharpoons {Na}_{2}C{O}_{3}(s)+C{O}_{2}(g)+{H}_{2}O(g)$: $\\Delta {H}^{\\circ}=128.9 kJ/mol$ and $\\Delta {G}^{\\circ}=33.1 kJ/mol$ at $25 ^{\\circ}\\text{C}$. Above what minimum temperature does the reaction become spontaneous under standard conditions?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "${T}_{min}\\approx \\text{401} K$ (source, rounding $\\Delta {S}^{\\circ}$ to $\\text{0.32} kJ/K$: $\\text{403} K$)",
      "solutionSteps": [
        "$\\Delta {S}^{\\circ}=\\frac{128.9-33.1}{298}=0.3215 kJ/K$; ${T}_{min}=\\frac{128.9}{0.3215}=401 K$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Minimum temperature for spontaneity (T_min)",
        "unit": "K",
        "accepted": [
          401,
          403
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      }
    },
    {
      "id": "5.2-q19",
      "number": 19,
      "type": "multipart",
      "prompt": "For the combustion of ethanol vapour, ${C}_{2}{H}_{5}OH(g)+3{O}_{2}(g)\\rightarrow 2C{O}_{2}(g)+3{H}_{2}O(g)$: [$\\Delta {H}_{f}^{\\circ}$: ${C}_{2}{H}_{5}OH=-234.8$, ${H}_{2}O=-241.8$, $C{O}_{2}=-393.5 kJ/mol$; $\\Delta {G}_{f}^{\\circ}$: $-167.9$, $-228.6$, $-394.4 kJ/mol$ at $25 ^{\\circ}\\text{C}$] Calculate $\\Delta {G}^{\\circ}$ at $750 ^{\\circ}\\text{C}$. How does spontaneity change with temperature?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$\\Delta {G}^{\\circ}(\\text{750} ^{\\circ}\\text{C})=-\\text{1,377.5} kJ$ (spontaneous)",
      "solutionSteps": [
        "$\\Delta {H}^{\\circ}=2(-393.5)+3(-241.8)+234.8=-1,277.6 kJ$; $\\Delta {G}^{\\circ}(298 K)=2(-394.4)+3(-228.6)+167.9=-1,306.7 kJ$; $\\Delta {S}^{\\circ}=\\frac{-1,277.6+1,306.7}{298}=+0.0977 kJ/K$.",
        "$\\Delta {G}^{\\circ}(1,023 K)=-1,277.6-1,023(0.0977)=-1,377.5 kJ<0$. $\\Delta {H}^{\\circ}<0$ and $\\Delta {S}^{\\circ}>0$ ⇒ spontaneous at all $T$; $\\Delta {G}^{\\circ}$ becomes more negative as $T$ rises."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "dG_750",
          "label": "ΔG° at 750 °C (1,023 K)",
          "unit": "kJ",
          "inputType": "numeric",
          "accepted": [
            -1377.5
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "trend",
          "label": "How spontaneity changes with temperature",
          "unit": "",
          "inputType": "select",
          "options": [
            "Spontaneous at all T; more spontaneous as T increases",
            "Spontaneous at all T; less spontaneous as T increases",
            "Spontaneous only at high T",
            "Non-spontaneous at all T"
          ],
          "correct": "Spontaneous at all T; more spontaneous as T increases"
        }
      ]
    },
    {
      "id": "5.2-q20",
      "number": 20,
      "type": "mcq",
      "prompt": "The second law of thermodynamics states that for any spontaneous process:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(b) $\\Delta {S}_{Total}$ (universe) $>\\text{0}$",
      "solutionSteps": [
        "Total entropy of system + surroundings always increases in a spontaneous process."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$\\Delta {S}_{sys}>0$"
        },
        {
          "key": "b",
          "label": "$\\Delta {S}_{Total}$ (universe) $>0$"
        },
        {
          "key": "c",
          "label": "$\\Delta H<0$"
        },
        {
          "key": "d",
          "label": "$\\Delta G>0$"
        }
      ],
      "correctOption": "b"
    },
    {
      "id": "5.2-q21",
      "number": 21,
      "type": "mcq",
      "prompt": "Which state of matter has the highest entropy?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(c) Gas",
      "solutionSteps": [
        "$${S}_{gas}\\gg {S}_{liquid}>{S}_{solid}\\text{.}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Solid"
        },
        {
          "key": "b",
          "label": "Liquid"
        },
        {
          "key": "c",
          "label": "Gas"
        },
        {
          "key": "d",
          "label": "Crystal"
        }
      ],
      "correctOption": "c"
    },
    {
      "id": "5.2-q22",
      "number": 22,
      "type": "mcq",
      "prompt": "According to the third law of thermodynamics, the entropy of a perfect pure crystalline substance at $0 K$ is:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(b) Zero",
      "solutionSteps": [
        "At absolute zero ($0 K$), molecular disorder in a perfect crystal vanishes ($S=0$)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Maximum"
        },
        {
          "key": "b",
          "label": "Zero"
        },
        {
          "key": "c",
          "label": "Negative"
        },
        {
          "key": "d",
          "label": "Constant $>0$"
        }
      ],
      "correctOption": "b"
    },
    {
      "id": "5.2-q23",
      "number": 23,
      "type": "mcq",
      "prompt": "For an element in its standard state at $25 ^{\\circ}\\text{C}$ and $1 atm$, which of the following is TRUE?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(b) $\\Delta {H}_{f}^{\\circ}=\\text{0}$, $\\Delta {G}_{f}^{\\circ}=\\text{0}$, ${S}^{\\circ}\\neq \\text{0}$",
      "solutionSteps": [
        "Standard elements have zero $\\Delta {H}_{f}^{\\circ}$ and $\\Delta {G}_{f}^{\\circ}$ by definition, but nonzero positive absolute entropy ${S}^{\\circ}$ at $298 K$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$\\Delta {H}_{f}^{\\circ}=0$, $\\Delta {G}_{f}^{\\circ}=0$, ${S}^{\\circ}=0$"
        },
        {
          "key": "b",
          "label": "$\\Delta {H}_{f}^{\\circ}=0$, $\\Delta {G}_{f}^{\\circ}=0$, ${S}^{\\circ}\\neq 0$"
        },
        {
          "key": "c",
          "label": "$\\Delta {H}_{f}^{\\circ}\\neq 0$, $\\Delta {G}_{f}^{\\circ}=0$, ${S}^{\\circ}=0$"
        },
        {
          "key": "d",
          "label": "$\\Delta {H}_{f}^{\\circ}=0$, $\\Delta {G}_{f}^{\\circ}\\neq 0$, ${S}^{\\circ}=0$"
        }
      ],
      "correctOption": "b"
    },
    {
      "id": "5.2-q24",
      "number": 24,
      "type": "mcq",
      "prompt": "A reaction is spontaneous at ALL temperatures when:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(c) $\\Delta H<\\text{0}$ and $\\Delta S>\\text{0}$",
      "solutionSteps": [
        "$\\Delta G=\\Delta H-T\\Delta S$ is always negative for all $T>0$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$\\Delta H>0$ and $\\Delta S>0$"
        },
        {
          "key": "b",
          "label": "$\\Delta H<0$ and $\\Delta S<0$"
        },
        {
          "key": "c",
          "label": "$\\Delta H<0$ and $\\Delta S>0$"
        },
        {
          "key": "d",
          "label": "$\\Delta H>0$ and $\\Delta S<0$"
        }
      ],
      "correctOption": "c"
    },
    {
      "id": "5.2-q25",
      "number": 25,
      "type": "mcq",
      "prompt": "A reaction is non-spontaneous at ALL temperatures when:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(a) $\\Delta H>\\text{0}$ and $\\Delta S<\\text{0}$",
      "solutionSteps": [
        "$\\Delta G=\\Delta H-T\\Delta S$ is always positive for all $T>0$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$\\Delta H>0$ and $\\Delta S<0$"
        },
        {
          "key": "b",
          "label": "$\\Delta H<0$ and $\\Delta S>0$"
        },
        {
          "key": "c",
          "label": "$\\Delta H<0$ and $\\Delta S<0$"
        },
        {
          "key": "d",
          "label": "$\\Delta H>0$ and $\\Delta S>0$"
        }
      ],
      "correctOption": "a"
    },
    {
      "id": "5.2-q26",
      "number": 26,
      "type": "mcq",
      "prompt": "Which reaction has the LARGEST positive $\\Delta {S}^{\\circ}$?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(c) $CaC{O}_{3}(s)\\rightarrow CaO(s)+C{O}_{2}(g)$",
      "solutionSteps": [
        "It produces gas from a solid ($\\Delta {n}_{gas}=+1$), whereas all others have $\\Delta {n}_{gas}<0$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "${N}_{2}(g)+3{H}_{2}(g)\\rightarrow 2N{H}_{3}(g)$"
        },
        {
          "key": "b",
          "label": "${H}_{2}O(g)\\rightarrow {H}_{2}O(l)$"
        },
        {
          "key": "c",
          "label": "$CaC{O}_{3}(s)\\rightarrow CaO(s)+C{O}_{2}(g)$"
        },
        {
          "key": "d",
          "label": "$2{H}_{2}(g)+{O}_{2}(g)\\rightarrow 2{H}_{2}O(l)$"
        }
      ],
      "correctOption": "c"
    },
    {
      "id": "5.2-q27",
      "number": 27,
      "type": "mcq",
      "prompt": "At equilibrium, which condition holds?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(a) $\\Delta G=\\text{0}$ and $\\Delta {S}_{Total}=\\text{0}$",
      "solutionSteps": [
        "At equilibrium, $\\Delta G=0$ (NOT $\\Delta {G}^{\\circ}=0$ in general) and $\\Delta {S}_{Total}=0$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$\\Delta G=0$ and $\\Delta {S}_{Total}=0$"
        },
        {
          "key": "b",
          "label": "$\\Delta {G}^{\\circ}=0$ and $\\Delta H=0$"
        },
        {
          "key": "c",
          "label": "$\\Delta {S}_{sys}=0$"
        },
        {
          "key": "d",
          "label": "${K}_{p}=0$"
        }
      ],
      "correctOption": "a"
    },
    {
      "id": "5.2-q28",
      "number": 28,
      "type": "mcq",
      "prompt": "Which relationship correctly connects $\\Delta {G}^{\\circ}$ and the equilibrium constant ${K}_{p}$?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(b) $\\Delta {G}^{\\circ}=-RT \\ln {K}_{p}$ ($=-\\text{2.3} RT \\log {K}_{p}$)",
      "solutionSteps": [
        "If ${K}_{p}>1$, $\\Delta {G}^{\\circ}<0$ (products favored). If ${K}_{p}<1$, $\\Delta {G}^{\\circ}>0$ (reactants favored)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$\\Delta {G}^{\\circ}=+RT \\ln {K}_{p}$"
        },
        {
          "key": "b",
          "label": "$\\Delta {G}^{\\circ}=-RT \\ln {K}_{p}$"
        },
        {
          "key": "c",
          "label": "$\\Delta {G}^{\\circ}=-R \\ln {K}_{p}$"
        },
        {
          "key": "d",
          "label": "$\\Delta {G}^{\\circ}=T \\frac{\\Delta S}{{K}_{p}}$"
        }
      ],
      "correctOption": "b"
    },
    {
      "id": "5.2-q29",
      "number": 29,
      "type": "mcq",
      "prompt": "Which of the following can be treated as approximately independent of temperature over moderate ranges?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(b) $\\Delta H$ and $\\Delta S$",
      "solutionSteps": [
        "$\\Delta {H}^{\\circ}$ and $\\Delta {S}^{\\circ}$ vary little with $T$ and can be treated as roughly constant, whereas $\\Delta {G}^{\\circ}=\\Delta {H}^{\\circ}-T\\Delta {S}^{\\circ}$ changes linearly with $T$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$\\Delta G$ only"
        },
        {
          "key": "b",
          "label": "$\\Delta H$ and $\\Delta S$"
        },
        {
          "key": "c",
          "label": "${K}_{p}$ only"
        },
        {
          "key": "d",
          "label": "$\\Delta {S}_{surr}$ only"
        }
      ],
      "correctOption": "b"
    },
    {
      "id": "5.2-q30",
      "number": 30,
      "type": "mcq",
      "prompt": "A rocket propellant should have:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(b) Large negative $\\Delta H$, small volume, low M.wt gaseous products, high specific impulse",
      "solutionSteps": [
        "High energy per unit volume (specific impulse $=\\frac{|\\Delta H|}{V}$) and light gases maximize thrust."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "High $\\Delta H$ (negative), large volume, high M.wt products"
        },
        {
          "key": "b",
          "label": "Large negative $\\Delta H$, small volume (high density), low M.wt gaseous products, high specific impulse"
        },
        {
          "key": "c",
          "label": "Positive $\\Delta H$ and low density"
        },
        {
          "key": "d",
          "label": "High melting point solid products only"
        }
      ],
      "correctOption": "b"
    },
    {
      "id": "5.2-q31",
      "number": 31,
      "type": "mcq",
      "prompt": "Two blocks of iron, one at $400 K$ and the other at $300 K$, are connected by an iron rod. What is $\\Delta S$ for this isolated system when $100 J$ has been reversibly transferred from the hot block to the cold block?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(c) $\\text{0.08} J/K$",
      "solutionSteps": [
        "$\\Delta S=-\\frac{100}{400}+\\frac{100}{300}=-0.25+0.333=+0.083 J/K>0$ ⇒ heat flows spontaneously from hot to cold."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$0.25 J/K$"
        },
        {
          "key": "b",
          "label": "$0.58 J/K$"
        },
        {
          "key": "c",
          "label": "$0.08 J/K$"
        },
        {
          "key": "d",
          "label": "$0.33 J/K$"
        }
      ],
      "correctOption": "c"
    },
    {
      "id": "5.2-q32",
      "number": 32,
      "type": "mcq",
      "prompt": "For ${H}_{2}O(l)\\rightarrow {H}_{2}O(g)$ at $100 ^{\\circ}\\text{C}$ and $1 atm$:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(a) $\\Delta {S}_{sys}>\\text{0}$, $\\Delta {S}_{surr}<\\text{0}$, $\\Delta {S}_{Total}=\\text{0}$",
      "solutionSteps": [
        "Vaporization absorbs heat ($\\Delta {S}_{sys}>0$, $\\Delta {S}_{surr}<0$) and is at equilibrium at $100 ^{\\circ}\\text{C}$, $1 atm$ ($\\Delta {S}_{Total}=0$)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$\\Delta {S}_{sys}>0$, $\\Delta {S}_{surr}<0$, $\\Delta {S}_{Total}=0$"
        },
        {
          "key": "b",
          "label": "$\\Delta {S}_{sys}>0$, $\\Delta {S}_{surr}>0$, $\\Delta {S}_{Total}>0$"
        },
        {
          "key": "c",
          "label": "$\\Delta {S}_{sys}<0$, $\\Delta {S}_{surr}>0$, $\\Delta {S}_{Total}=0$"
        },
        {
          "key": "d",
          "label": "$\\Delta {S}_{sys}=0$, $\\Delta {S}_{surr}=0$, $\\Delta {S}_{Total}=0$"
        }
      ],
      "correctOption": "a"
    },
    {
      "id": "5.2-q33",
      "number": 33,
      "type": "mcq",
      "prompt": "$18 g$ of ice is converted into water at $0 ^{\\circ}\\text{C}$ and $1 atm$. The entropies of ${H}_{2}O(s)$ and ${H}_{2}O(l)$ are $38.2$ and $60.0 J/(K\\cdot mol)$. The enthalpy of this conversion is:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(c) $\\text{5,951.4} J/mol$",
      "solutionSteps": [
        "At the melting point $\\Delta G=0 \\Rightarrow \\Delta H=T\\Delta S=273\\times (60.0-38.2)=+5,951.4 J/mol$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$595.14 J/mol$"
        },
        {
          "key": "b",
          "label": "$-595.14 J/mol$"
        },
        {
          "key": "c",
          "label": "$5,951.4 J/mol$"
        },
        {
          "key": "d",
          "label": "None of these"
        }
      ],
      "correctOption": "c"
    },
    {
      "id": "5.2-q34",
      "number": 34,
      "type": "mcq",
      "prompt": "$\\Delta {H}_{vap}$ for ethanol is $38.7 kJ/mol$ at its boiling point ($78 ^{\\circ}\\text{C}$). What is $\\Delta {S}_{surr}$ when $1.00$ mole of ethanol is boiled?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(a) $-\\text{110} J/(K\\cdot mol)$",
      "solutionSteps": [
        "$$\\Delta {S}_{surr}=-\\frac{\\Delta {H}_{vap}}{T}=-\\frac{38,700}{78+273}=-110.3 J/(K\\cdot mol)\\text{.}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$-110 J/(K\\cdot mol)$"
        },
        {
          "key": "b",
          "label": "Zero"
        },
        {
          "key": "c",
          "label": "$-101 J/(K\\cdot mol)$"
        },
        {
          "key": "d",
          "label": "$+110 J/(K\\cdot mol)$"
        }
      ],
      "correctOption": "a"
    },
    {
      "id": "5.2-q35",
      "number": 35,
      "type": "mcq",
      "prompt": "For which reaction is it MOST difficult to predict the sign of $\\Delta {S}^{\\circ}$ by inspection?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(b) ${H}_{2}(g)+{Cl}_{2}(g)\\rightarrow \\text{2}HCl(g)$",
      "solutionSteps": [
        "$\\Delta {n}_{gas}=2-2=0$ (same number of gaseous moles on both sides)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$2S{O}_{2}(g)+{O}_{2}(g)\\rightarrow 2S{O}_{3}(g)$"
        },
        {
          "key": "b",
          "label": "${H}_{2}(g)+{Cl}_{2}(g)\\rightarrow 2HCl(g)$"
        },
        {
          "key": "c",
          "label": "$N{H}_{4}Cl(s)\\rightarrow N{H}_{3}(g)+HCl(g)$"
        },
        {
          "key": "d",
          "label": "${H}_{2}O(g)\\rightarrow {H}_{2}O(l)$"
        }
      ],
      "correctOption": "b"
    },
    {
      "id": "5.2-q36",
      "number": 36,
      "type": "mcq",
      "prompt": "A reaction has $\\Delta {H}^{\\circ}=+35.5 kJ$ and $\\Delta {S}^{\\circ}=+83.6 J/K$. This reaction is:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(c) Spontaneous above $\\text{425} K$",
      "solutionSteps": [
        "$\\Delta H>0$, $\\Delta S>0$ ⇒ spontaneous above ${T}_{eq}=\\frac{35,500}{83.6}=424.6 K\\approx 425 K$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Spontaneous at all $T$"
        },
        {
          "key": "b",
          "label": "Non-spontaneous at all $T$"
        },
        {
          "key": "c",
          "label": "Spontaneous above $425 K$"
        },
        {
          "key": "d",
          "label": "Spontaneous below $425 K$"
        }
      ],
      "correctOption": "c"
    },
    {
      "id": "5.2-q37",
      "number": 37,
      "type": "mcq",
      "prompt": "The values of $\\Delta H$ and $\\Delta S$ of a certain reaction are $-400 kJ/mol$ and $-20 kJ/(mol\\cdot K)$. The temperature below which the reaction is spontaneous is:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(c) $\\text{20} K$",
      "solutionSteps": [
        "${T}_{eq}=\\frac{\\Delta H}{\\Delta S}=-\\frac{400}{-20}=20 K$; with $\\Delta H<0$ and $\\Delta S<0$ the reaction is spontaneous below it."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$100 K$"
        },
        {
          "key": "b",
          "label": "$20 ^{\\circ}\\text{C}$"
        },
        {
          "key": "c",
          "label": "$20 K$"
        },
        {
          "key": "d",
          "label": "$120 ^{\\circ}\\text{C}$"
        }
      ],
      "correctOption": "c"
    },
    {
      "id": "5.2-q38",
      "number": 38,
      "type": "mcq",
      "prompt": "The entropy change in the isothermal reversible expansion of 2 moles of an ideal gas from $10 {dm}^{3}$ to $100 {dm}^{3}$ at $27 ^{\\circ}\\text{C}$ is:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(b) $\\text{38.3} J/K$",
      "solutionSteps": [
        "$$\\Delta S=nR \\ln\\left(\\frac{{V}_{2}}{{V}_{1}}\\right)=2\\times 8.314\\times \\ln\\left(\\frac{100}{10}\\right)=38.3 J/K\\text{.}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$42.3 J/K$"
        },
        {
          "key": "b",
          "label": "$38.3 J/K$"
        },
        {
          "key": "c",
          "label": "$35.8 J/K$"
        },
        {
          "key": "d",
          "label": "$32.3 J/K$"
        }
      ],
      "correctOption": "b"
    },
    {
      "id": "5.2-q39",
      "number": 39,
      "type": "mcq",
      "prompt": "If a process has $\\Delta H>0$ and $\\Delta S>0$, and occurs at temperature $T>{T}_{e}$ (equilibrium temp), then:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(a) $\\Delta G<\\text{0}$ (spontaneous)",
      "solutionSteps": [
        "Above ${T}_{e}$, the $T\\Delta S$ term exceeds $\\Delta H$, making $\\Delta G=\\Delta H-T\\Delta S<0$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$\\Delta G<0$ (spontaneous)"
        },
        {
          "key": "b",
          "label": "$\\Delta G>0$ (non-spontaneous)"
        },
        {
          "key": "c",
          "label": "$\\Delta G=0$"
        },
        {
          "key": "d",
          "label": "$\\Delta H$ becomes negative"
        }
      ],
      "correctOption": "a"
    },
    {
      "id": "5.2-q40",
      "number": 40,
      "type": "mcq",
      "prompt": "The standard entropies of ${X}_{2}$, ${Y}_{2}$ and $X{Y}_{3}$ are 60, 40 and $50 J/(K\\cdot mol)$. For $\\frac{1}{2}{X}_{2}(g)+\\frac{3}{2}{Y}_{2}(g)\\rightleftharpoons X{Y}_{3}(g)$, $\\Delta H=-30 kJ$. The reaction is at equilibrium at:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(c) $\\text{750} K$",
      "solutionSteps": [
        "$$\\Delta S=50-\\left(\\frac{1}{2}\\times 60+\\frac{3}{2}\\times 40\\right)=-40 J/K \\Rightarrow T=\\frac{\\Delta H}{\\Delta S}=-\\frac{30,000}{-40}=750 K\\text{.}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$1,250 K$"
        },
        {
          "key": "b",
          "label": "$500 K$"
        },
        {
          "key": "c",
          "label": "$750 K$"
        },
        {
          "key": "d",
          "label": "$1,000 K$"
        }
      ],
      "correctOption": "c"
    },
    {
      "id": "5.2-q41",
      "number": 41,
      "type": "mcq",
      "prompt": "For $C{H}_{3}OH(l)\\rightarrow C{H}_{3}OH(g)$, $\\Delta {H}^{\\circ}=37.4 kJ$ and $\\Delta {S}^{\\circ}=111 J/K$ at $25 ^{\\circ}\\text{C}$ and $1 atm$ (constant with $T$). The normal boiling point of $C{H}_{3}OH(l)$ is:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(b) $\\text{337} K$",
      "solutionSteps": [
        "$${T}_{b}=\\frac{\\Delta {H}^{\\circ}}{\\Delta {S}^{\\circ}}=\\frac{37,400}{111}=336.9 K\\approx 337 K\\text{.}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$400 K$"
        },
        {
          "key": "b",
          "label": "$337 K$"
        },
        {
          "key": "c",
          "label": "$537 K$"
        },
        {
          "key": "d",
          "label": "$600 K$"
        }
      ],
      "correctOption": "b"
    },
    {
      "id": "5.2-q42",
      "number": 42,
      "type": "mcq",
      "prompt": "If an endothermic dissolving process happens spontaneously at room temperature, what must be true?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(b) $\\Delta S>\\text{0}$ and $T\\Delta S>\\Delta H$",
      "solutionSteps": [
        "For $\\Delta G=\\Delta H-T\\Delta S<0$ with $\\Delta H>0$, $T\\Delta S$ must be positive and larger in magnitude than $\\Delta H$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$\\Delta S<0$"
        },
        {
          "key": "b",
          "label": "$\\Delta S>0$ and $T\\Delta S>\\Delta H$"
        },
        {
          "key": "c",
          "label": "$\\Delta G>0$"
        },
        {
          "key": "d",
          "label": "$\\Delta H=0$"
        }
      ],
      "correctOption": "b"
    },
    {
      "id": "5.2-q43",
      "number": 43,
      "type": "mcq",
      "prompt": "${K}_{p}$ at $25 ^{\\circ}\\text{C}$ for $2S{O}_{2}(g)+{O}_{2}(g)\\rightarrow 2S{O}_{3}(g)$ is ($\\Delta {G}_{f}^{\\circ}$: $S{O}_{2}=-300.4$, $S{O}_{3}=-370.4 kJ/mol$):",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(a) $\\text{3.3}\\times {10}^{24}$",
      "solutionSteps": [
        "$\\Delta {G}^{\\circ}=2(-370.4)-2(-300.4)=-140 kJ$; $\\ln {K}_{p}=\\frac{140,000}{8.314\\times 298}=56.5 \\Rightarrow {K}_{p}\\approx 3.5\\times {10}^{24}$ (closest: $3.3\\times {10}^{24}$)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$3.3\\times {10}^{24}$"
        },
        {
          "key": "b",
          "label": "$4.4\\times {10}^{24}$"
        },
        {
          "key": "c",
          "label": "$5.5\\times {10}^{24}$"
        },
        {
          "key": "d",
          "label": "$6.6\\times {10}^{24}$"
        }
      ],
      "correctOption": "a"
    },
    {
      "id": "5.2-q44",
      "number": 44,
      "type": "mcq",
      "prompt": "Galena roasting: $2PbS(s)+3{O}_{2}(g)\\rightarrow 2PbO(s)+2S{O}_{2}(g)$. Find $\\Delta {G}^{\\circ}$ at $850 ^{\\circ}\\text{C}$. [$\\Delta {H}_{f}^{\\circ}$: $PbS=-94.3$, $PbO=-217.86$, $S{O}_{2}=-296.4 kJ/mol$; ${S}^{\\circ}$: $PbS=91.2$, ${O}_{2}=205.0$, $PbO=69.45$, $S{O}_{2}=248.5 J/(K\\cdot mol)$]",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(c) $-\\text{658.55} kJ$",
      "solutionSteps": [
        "$\\Delta {H}^{\\circ}=2(-217.86)+2(-296.4)-2(-94.3)=-839.92 kJ$; $\\Delta {S}^{\\circ}=2(69.45)+2(248.5)-2(91.2)-3(205.0)=-161.5 J/K$; $\\Delta {G}^{\\circ}=-839.92-1,123(-0.1615)=-658.55 kJ$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$+620 kJ$"
        },
        {
          "key": "b",
          "label": "$+640 kJ$"
        },
        {
          "key": "c",
          "label": "$-658.55 kJ$"
        },
        {
          "key": "d",
          "label": "$-680 kJ$"
        }
      ],
      "correctOption": "c"
    },
    {
      "id": "5.2-q45",
      "number": 45,
      "type": "mcq",
      "prompt": "An equilibrium mixture at $727 ^{\\circ}\\text{C}$ contains $0.276 mol$ ${H}_{2}$, $0.276 mol$ $C{O}_{2}$, $0.244 mol$ $CO$ and $0.244 mol$ ${H}_{2}O(g)$. For $C{O}_{2}(g)+{H}_{2}(g)\\rightleftharpoons CO(g)+{H}_{2}O(g)$, $\\Delta {G}^{\\circ}$ at $727 ^{\\circ}\\text{C}$ and the direction of the reaction under standard conditions are:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(c) backward (see the note on the value)",
      "solutionSteps": [
        "${K}_{p}=\\frac{{(0.244)}^{2}}{{(0.276)}^{2}}=0.782$; $\\Delta {G}^{\\circ}=-2.3(8.314)(1,000) \\log(0.782)=+2.05 kJ>0$ ⇒ backward, so only (c) can be correct. Note: the $+3.46 kJ$ in option (c) corresponds to $0.224 mol$ of $CO$ and ${H}_{2}O$ (${K}_{p}=0.659$), so the exam's $0.244$ looks like a misprint."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$-3.46 kJ$; forward"
        },
        {
          "key": "b",
          "label": "$+4.36 kJ$; forward"
        },
        {
          "key": "c",
          "label": "$+3.46 kJ$; backward"
        },
        {
          "key": "d",
          "label": "$-4.36 kJ$; backward"
        }
      ],
      "correctOption": "c"
    },
    {
      "id": "5.2-q46",
      "number": 46,
      "type": "mcq",
      "prompt": "For $\\frac{1}{2}{N}_{2}(g)+\\frac{3}{2}{H}_{2}(g)\\rightleftharpoons N{H}_{3}(g)$, $\\Delta {G}^{\\circ}=-16.5 kJ$ at $25 ^{\\circ}\\text{C}$. What is ${K}_{p}$?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(a) $\\text{7.8}\\times {10}^{2}$",
      "solutionSteps": [
        "$\\log {K}_{p}=+\\frac{16,500}{2.3\\times 8.314\\times 298}=+2.895 \\Rightarrow {K}_{p}=7.85\\times {10}^{2}$ ($\\approx 785$)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$7.8\\times {10}^{2}$"
        },
        {
          "key": "b",
          "label": "$1.3\\times {10}^{-3}$"
        },
        {
          "key": "c",
          "label": "$1.0$"
        },
        {
          "key": "d",
          "label": "$6.6\\times {10}^{-3}$"
        }
      ],
      "correctOption": "a"
    },
    {
      "id": "5.2-q47",
      "number": 47,
      "type": "mcq",
      "prompt": "Determine ${K}_{p}$ at $25 ^{\\circ}\\text{C}$ for ${N}_{2}(g)+3{H}_{2}(g)\\rightleftharpoons 2N{H}_{3}(g)$, given $\\Delta {G}_{f}^{\\circ}$($N{H}_{3}$, g) $=-16.6 kJ/mol$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(d) $\\text{6.7}\\times {10}^{5}$",
      "solutionSteps": [
        "$\\Delta {G}^{\\circ}=2(-16.6)=-33.2 kJ$; $\\log {K}_{p}=\\frac{33,200}{2.3\\times 8.314\\times 298}=5.826 \\Rightarrow {K}_{p}=6.7\\times {10}^{5}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$1.6\\times {10}^{83}$"
        },
        {
          "key": "b",
          "label": "$4.7\\times {10}^{5}$"
        },
        {
          "key": "c",
          "label": "$2.5\\times {10}^{-42}$"
        },
        {
          "key": "d",
          "label": "$6.7\\times {10}^{5}$"
        }
      ],
      "correctOption": "d"
    },
    {
      "id": "5.2-q48",
      "number": 48,
      "type": "mcq",
      "prompt": "When a reaction quotient $Q<{K}_{p}$, then:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(a) $\\Delta G<\\text{0}$, proceeds forward (→)",
      "solutionSteps": [
        "$\\Delta G=RT \\ln\\left(\\frac{Q}{{K}_{p}}\\right)$. Since $\\frac{Q}{{K}_{p}}<1$, $\\ln\\left(\\frac{Q}{{K}_{p}}\\right)<0 \\Rightarrow \\Delta G<0$ (spontaneous forward)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$\\Delta G<0$, proceeds forward (→)"
        },
        {
          "key": "b",
          "label": "$\\Delta G>0$, proceeds reverse (←)"
        },
        {
          "key": "c",
          "label": "$\\Delta G=0$, at equilibrium"
        },
        {
          "key": "d",
          "label": "$\\Delta {G}^{\\circ}=0$"
        }
      ],
      "correctOption": "a"
    },
    {
      "id": "5.2-q49",
      "number": 49,
      "type": "mcq",
      "prompt": "If a solid is converted directly to vapour (sublimation), the signs of $\\Delta H$ and $\\Delta S$ are:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(a) $\\Delta H>\\text{0}$, $\\Delta S>\\text{0}$",
      "solutionSteps": [
        "Heat is absorbed ($+\\Delta H$) and disorder increases dramatically ($+\\Delta S$)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$\\Delta H>0$, $\\Delta S>0$"
        },
        {
          "key": "b",
          "label": "$\\Delta H<0$, $\\Delta S<0$"
        },
        {
          "key": "c",
          "label": "$\\Delta H>0$, $\\Delta S<0$"
        },
        {
          "key": "d",
          "label": "$\\Delta H<0$, $\\Delta S>0$"
        }
      ],
      "correctOption": "a"
    },
    {
      "id": "5.2-q50",
      "number": 50,
      "type": "mcq",
      "prompt": "For $\\text{HgO}(s) \\rightarrow \\text{Hg}(l) + \\frac{1}{2}\\text{O}_2(g)$, $\\Delta H^{\\circ} = 90.84\\text{ kJ/mol}$. Estimate the minimum temperature at which it becomes spontaneous under standard conditions. [$S^{\\circ}$ in $\\text{J}/(\\text{K}\\cdot\\text{mol})$: $\\text{Hg} = 76.02$, $\\text{O}_2 = 205$, $\\text{HgO} = 70.29$]",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$108\\text{ K}$"
        },
        {
          "key": "b",
          "label": "$430\\text{ K}$"
        },
        {
          "key": "c",
          "label": "$840\\text{ K}$"
        },
        {
          "key": "d",
          "label": "$775\\text{ K}$"
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) $840\\text{ K}$",
      "solutionSteps": [
        "Source: Ch5 Part 2 PDF (p. 31, #6) & Final Revision 1 22_23.pdf (p. 2, Q1).",
        "$\\Delta S^{\\circ} = [76.02 + 0.5(205)] - 70.29 = 108.23\\text{ J}/(\\text{K}\\cdot\\text{mol})$.",
        "$T_{\\text{eq}} = \\frac{90{,}840}{108.23} = 839.3\\text{ K} \\approx 840\\text{ K}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "5.2-q51",
      "number": 51,
      "type": "mcq",
      "prompt": "At standard conditions: $\\text{N}_2 + 2\\text{O}_2 \\rightleftharpoons 2\\text{NO}_2$ ($\\Delta G^{\\circ} = 100\\text{ kJ/mol}$); $\\text{NO} + \\frac{1}{2}\\text{O}_2 \\rightleftharpoons \\text{NO}_2$ ($\\Delta G^{\\circ} = -35\\text{ kJ/mol}$). What is $\\Delta G_f^{\\circ}$ of $\\text{NO}$ (in $\\text{kJ/mol}$)?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$15$"
        },
        {
          "key": "b",
          "label": "$85$"
        },
        {
          "key": "c",
          "label": "$30$"
        },
        {
          "key": "d",
          "label": "$170$"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) $85\\text{ kJ/mol}$",
      "solutionSteps": [
        "Source: Ch5 Part 2 PDF (p. 32, #7) & Final Revision 1 22_23.pdf (p. 3, Q3).",
        "From Eq 1: $\\Delta G_f^{\\circ}(\\text{NO}_2) = \\frac{100}{2} = +50\\text{ kJ/mol}$.",
        "From Eq 2: $-35 = 50 - \\Delta G_f^{\\circ}(\\text{NO}) \\Rightarrow \\Delta G_f^{\\circ}(\\text{NO}) = +85\\text{ kJ/mol}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "5.2-q52",
      "number": 52,
      "type": "mcq",
      "prompt": "Which statement is true about Gibbs free energy?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "It decreases in all spontaneous (irreversible) processes."
        },
        {
          "key": "b",
          "label": "Its change during a spontaneous process is negative."
        },
        {
          "key": "c",
          "label": "It remains unchanged in a reversible process at constant $T$ and $P$."
        },
        {
          "key": "d",
          "label": "All of (a), (b), and (c)"
        }
      ],
      "correctOption": "d",
      "answerSummary": "(d) All of (a), (b), and (c)",
      "solutionSteps": [
        "Source: Ch5 Part 2 PDF (p. 33, unnumbered) & Final Revision 1 22_23.pdf (p. 6, Q9).",
        "At constant $T, P$: $\\Delta G < 0$ for spontaneous processes and $\\Delta G = 0$ at reversible equilibrium."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "5.2-q53",
      "number": 53,
      "type": "mcq",
      "prompt": "Would the decomposition of $\\text{H}_2\\text{O}(g)$ into its elements proceed spontaneously under standard conditions? ($\\Delta G_f^{\\circ}(\\text{H}_2\\text{O}, g) = -229\\text{ kJ/mol}$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Yes, because entropy increases."
        },
        {
          "key": "b",
          "label": "Yes, because $\\text{H}_2\\text{O}$ doesn't exist as a gas at $25^{\\circ}\\text{C}$."
        },
        {
          "key": "c",
          "label": "No, because the reaction is endothermic."
        },
        {
          "key": "d",
          "label": "No, because $\\Delta G^{\\circ}$ for the decomposition is positive."
        }
      ],
      "correctOption": "d",
      "answerSummary": "(d) No, because $\\Delta G^{\\circ}$ for the decomposition is positive.",
      "solutionSteps": [
        "Source: Ch5 Part 2 PDF (p. 34, #11).",
        "For decomposition $\\text{H}_2\\text{O}(g) \\rightarrow \\text{H}_2(g) + \\frac{1}{2}\\text{O}_2(g)$, $\\Delta G^{\\circ} = +229\\text{ kJ/mol} > 0$, so it is non-spontaneous."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "5.2-q54",
      "number": 54,
      "type": "mcq",
      "prompt": "When ice melts at its normal melting point ($273.16\\text{ K}$ and $1\\text{ atm}$), $\\text{H}_2\\text{O}(s) \\rightarrow \\text{H}_2\\text{O}(l)$, which signs are true?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$\\Delta H < 0, \\Delta S > 0, \\Delta V > 0$"
        },
        {
          "key": "b",
          "label": "$\\Delta H < 0, \\Delta S < 0, \\Delta V > 0$"
        },
        {
          "key": "c",
          "label": "$\\Delta H > 0, \\Delta S < 0, \\Delta V < 0$"
        },
        {
          "key": "d",
          "label": "$\\Delta H > 0, \\Delta S > 0, \\Delta V > 0$"
        },
        {
          "key": "e",
          "label": "$\\Delta H > 0, \\Delta S > 0, \\Delta V < 0$"
        }
      ],
      "correctOption": "e",
      "answerSummary": "(e) $\\Delta H > 0, \\Delta S > 0, \\Delta V < 0$",
      "solutionSteps": [
        "Source: Ch5 Part 2 PDF (p. 34, #12).",
        "Melting absorbs heat ($\\Delta H > 0$) and increases disorder ($\\Delta S > 0$). Liquid water is denser than ice, so volume shrinks ($\\Delta V < 0$)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "5.2-q55",
      "number": 55,
      "type": "mcq",
      "prompt": "Which of the following reactions shows a decrease in entropy?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$\\text{C}(s) + 2\\text{H}_2(g) \\rightarrow \\text{CH}_4(g)$"
        },
        {
          "key": "b",
          "label": "$\\text{N}_2\\text{O}(g) \\rightarrow \\text{N}_2(g) + \\frac{1}{2}\\text{O}_2(g)$"
        },
        {
          "key": "c",
          "label": "$2\\text{NI}_3(s) \\rightarrow \\text{N}_2(g) + 3\\text{I}_2(g)$"
        },
        {
          "key": "d",
          "label": "$2\\text{O}_3(g) \\rightarrow 3\\text{O}_2(g)$"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) $\\text{C}(s) + 2\\text{H}_2(g) \\rightarrow \\text{CH}_4(g)$",
      "solutionSteps": [
        "Source: Ch5 Part 2 PDF (p. 35, #13).",
        "Only (a) decreases gas moles: $\\Delta n_g = 1 - 2 = -1 < 0$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "5.2-q56",
      "number": 56,
      "type": "mcq",
      "prompt": "Liquid water is placed in an open container at constant $T = 230\\text{ K}$ ($-43^{\\circ}\\text{C}$), where it freezes spontaneously. Which parameters hold? I. $\\Delta G < 0$  II. $\\Delta H < 0$  III. $\\Delta S < 0$",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "I only"
        },
        {
          "key": "b",
          "label": "III only"
        },
        {
          "key": "c",
          "label": "I and III only"
        },
        {
          "key": "d",
          "label": "II and III only"
        },
        {
          "key": "e",
          "label": "I, II and III"
        }
      ],
      "correctOption": "e",
      "answerSummary": "(e) I, II and III",
      "solutionSteps": [
        "Source: Ch5 Part 2 PDF (p. 35, #14).",
        "Freezing at $-43^{\\circ}\\text{C}$ is spontaneous ($\\Delta G < 0$), exothermic ($\\Delta H < 0$), and more ordered ($\\Delta S_{\\text{sys}} < 0$)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "5.2-q57",
      "number": 57,
      "type": "mcq",
      "prompt": "Which of the following systems has the lowest entropy?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "water at $80^{\\circ}\\text{C}$"
        },
        {
          "key": "b",
          "label": "water at $100^{\\circ}\\text{C}$"
        },
        {
          "key": "c",
          "label": "steam at $100^{\\circ}\\text{C}$"
        },
        {
          "key": "d",
          "label": "solid container at $80^{\\circ}\\text{C}$"
        }
      ],
      "correctOption": "d",
      "answerSummary": "(d) solid container at $80^{\\circ}\\text{C}$",
      "solutionSteps": [
        "Source: Ch5 Part 2 PDF (p. 36, #15).",
        "$S_{\\text{gas}} \\gg S_{\\text{liquid}} > S_{\\text{solid}}$, so the solid at lower temperature has the lowest entropy."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "5.2-q58",
      "number": 58,
      "type": "mcq",
      "prompt": "Solid ammonium nitrate ($\\text{NH}_4\\text{NO}_3$) dissolves spontaneously in water, dropping the water temperature from $25^{\\circ}\\text{C}$ to $20^{\\circ}\\text{C}$. What conclusion holds for $\\Delta H$ and $\\Delta S$?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$\\Delta H < 0$ and $\\Delta S > 0$"
        },
        {
          "key": "b",
          "label": "$\\Delta H > 0$ and $\\Delta S > 0$"
        },
        {
          "key": "c",
          "label": "$\\Delta H > 0$ and $\\Delta S < 0$"
        },
        {
          "key": "d",
          "label": "$\\Delta H < 0$ and $\\Delta S < 0$"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) $\\Delta H > 0$ and $\\Delta S > 0$",
      "solutionSteps": [
        "Source: Ch5 Part 2 PDF (p. 36, #16) & Final Revision 1 22_23.pdf (p. 8, Q13). (Note: the source PDFs erroneously circled A.)",
        "Temperature drops $\\implies$ endothermic dissolving ($\\Delta H > 0$). Dissolving a solid crystal increases disorder ($\\Delta S > 0$), driving spontaneity."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "5.2-q59",
      "number": 59,
      "type": "mcq",
      "prompt": "The equilibrium constant for a reaction is $5 \\times 10^8$ at $25^{\\circ}\\text{C}$. What is $\\Delta G^{\\circ}$?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$22\\text{ kJ/mol}$"
        },
        {
          "key": "b",
          "label": "$-4.2\\text{ kJ/mol}$"
        },
        {
          "key": "c",
          "label": "$-50\\text{ kJ/mol}$"
        },
        {
          "key": "d",
          "label": "$-22\\text{ kJ/mol}$"
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) $-50\\text{ kJ/mol}$",
      "solutionSteps": [
        "Source: Ch5 Part 2 PDF (p. 38, #20) & Final Revision 1 22_23.pdf (p. 10, Q17).",
        "$\\Delta G^{\\circ} = -2.3\\,RT\\log K_p = -2.3(8.314)(298)\\log(5 \\times 10^8) = -49{,}567\\text{ J/mol} \\approx -50\\text{ kJ/mol}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "5.2-q60",
      "number": 60,
      "type": "mcq",
      "prompt": "The thermodynamic quantity that expresses the degree of disorder in a system is:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Enthalpy"
        },
        {
          "key": "b",
          "label": "Internal energy"
        },
        {
          "key": "c",
          "label": "Entropy"
        },
        {
          "key": "d",
          "label": "Gibbs free energy"
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) Entropy",
      "solutionSteps": [
        "Source: Ch5 Part 2 PDF (p. 39, #21) & Final Revision 1 22_23.pdf (p. 11, Q19).",
        "Entropy ($S$) measures randomness or molecular disorder."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "5.2-q61",
      "number": 61,
      "type": "mcq",
      "prompt": "Which reactions have a negative entropy change? I. $2\\text{H}_2(g) + \\text{O}_2(g) \\rightarrow 2\\text{H}_2\\text{O}(l)$  II. $2\\text{NH}_3(g) \\rightarrow \\text{N}_2(g) + 3\\text{H}_2(g)$  III. $\\text{Ca}(s) + \\text{Cl}_2(g) \\rightarrow \\text{CaCl}_2(s)$",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "I, II and III"
        },
        {
          "key": "b",
          "label": "I and III"
        },
        {
          "key": "c",
          "label": "II and III"
        },
        {
          "key": "d",
          "label": "I only"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) I and III",
      "solutionSteps": [
        "Source: Ch5 Part 2 PDF (pp. 39–40, #23) & Final Revision 1 22_23.pdf (p. 12, Q21).",
        "I: $\\Delta n_g = -3 < 0$. II: $\\Delta n_g = +2 > 0$. III: $\\Delta n_g = -1 < 0$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "5.2-q62",
      "number": 62,
      "type": "mcq",
      "prompt": "Which combination is true when sodium chloride melts?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$\\Delta H > 0$ and $\\Delta S > 0$"
        },
        {
          "key": "b",
          "label": "$\\Delta H > 0$ and $\\Delta S < 0$"
        },
        {
          "key": "c",
          "label": "$\\Delta H < 0$ and $\\Delta S < 0$"
        },
        {
          "key": "d",
          "label": "$\\Delta H < 0$ and $\\Delta S > 0$"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) $\\Delta H > 0$ and $\\Delta S > 0$",
      "solutionSteps": [
        "Source: Ch5 Part 2 PDF (p. 41, #25) & Final Revision 1 22_23.pdf (p. 14, Q23).",
        "Melting absorbs heat ($\\Delta H > 0$) and converts an ordered solid lattice into a disordered liquid ($\\Delta S > 0$)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "5.2-q63",
      "number": 63,
      "type": "mcq",
      "prompt": "Which process produces a decrease in the entropy of the system?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Boiling water to form steam"
        },
        {
          "key": "b",
          "label": "Dissolving solid $\\text{KCl}$ in water"
        },
        {
          "key": "c",
          "label": "Melting ice to form water"
        },
        {
          "key": "d",
          "label": "Freezing water to form ice"
        }
      ],
      "correctOption": "d",
      "answerSummary": "(d) Freezing water to form ice",
      "solutionSteps": [
        "Source: Ch5 Part 2 PDF (p. 42, #27) & Final Revision 1 22_23.pdf (p. 14, Q24).",
        "Liquid $\\rightarrow$ solid reduces disorder ($\\Delta S_{\\text{sys}} < 0$)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "5.2-q64",
      "number": 64,
      "type": "mcq",
      "prompt": "In a spontaneous, exothermic dissolving process, which values have a negative sign? I. $\\Delta G$  II. $\\Delta H$  III. $\\Delta T$",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "I only"
        },
        {
          "key": "b",
          "label": "I and II only"
        },
        {
          "key": "c",
          "label": "II and III only"
        },
        {
          "key": "d",
          "label": "I, II and III"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) I and II only",
      "solutionSteps": [
        "Source: Ch5 Part 2 PDF (p. 43, #30) & Final Revision 1 22_23.pdf (p. 15, Q26). (Note: the source PDFs erroneously circled D.)",
        "Spontaneous $\\implies \\Delta G < 0$; exothermic $\\implies \\Delta H < 0$. Heat released warms the solution, so $\\Delta T > 0$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "5.2-q65",
      "number": 65,
      "type": "mcq",
      "prompt": "The expression $\\Delta G = \\Delta H - T\\Delta S$:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "can only prove isothermal expansion of an ideal gas is spontaneous"
        },
        {
          "key": "b",
          "label": "can be used to determine the direction of a chemical reaction"
        },
        {
          "key": "c",
          "label": "cannot be used at constant pressure"
        },
        {
          "key": "d",
          "label": "does not apply to phase changes"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) can be used to determine the direction of a chemical reaction",
      "solutionSteps": [
        "Source: Ch5 Part 2 PDF (p. 44, #32).",
        "The sign of $\\Delta G$ tells whether a reaction proceeds forward ($\\Delta G < 0$), reverse ($\\Delta G > 0$), or is at equilibrium ($\\Delta G = 0$)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "5.2-q66",
      "number": 66,
      "type": "mcq",
      "prompt": "The normal boiling point of methanol is $64.7^{\\circ}\\text{C}$ and $\\Delta H_{\\text{vap}} = 71.8\\text{ kJ/mol}$ (given exam value). What is $\\Delta S$ when $2.15\\text{ mol}$ of $\\text{CH}_3\\text{OH}$ vaporize at $64.7^{\\circ}\\text{C}$?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$239\\text{ J/K}$"
        },
        {
          "key": "b",
          "label": "$52.1 \\times 10^7\\text{ J/K}$"
        },
        {
          "key": "c",
          "label": "$457\\text{ J/K}$"
        },
        {
          "key": "d",
          "label": "$2.39 \\times 10^3\\text{ J/K}$"
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) $457\\text{ J/K}$",
      "solutionSteps": [
        "Source: Ch5 Part 2 PDF (pp. 44–45, #33).",
        "$T_b = 64.7 + 273 = 337.7\\text{ K}$.",
        "$\\Delta S = \\frac{2.15 \\times 71{,}800}{337.7} = 457.1\\text{ J/K} \\approx 457\\text{ J/K}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "5.2-q67",
      "number": 67,
      "type": "mcq",
      "prompt": "When water freezes in a glass beaker, choose the correct statement:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$\\Delta S_{\\text{sys}}$ decreases, $\\Delta S_{\\text{surr}}$ remains the same"
        },
        {
          "key": "b",
          "label": "$\\Delta S_{\\text{sys}}$ increases, $\\Delta S_{\\text{surr}}$ decreases"
        },
        {
          "key": "c",
          "label": "$\\Delta S_{\\text{sys}}$ decreases, $\\Delta S_{\\text{surr}}$ increases"
        },
        {
          "key": "d",
          "label": "$\\Delta S_{\\text{sys}}$ and $\\Delta S_{\\text{surr}}$ both decrease"
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) $\\Delta S_{\\text{sys}}$ decreases, $\\Delta S_{\\text{surr}}$ increases",
      "solutionSteps": [
        "Source: Final Revision 1 22_23.pdf (p. 26, Q48) & the rest of the weeks .pdf (p. 4, Q38).",
        "Freezing orders water molecules ($\\Delta S_{\\text{sys}} < 0$) and releases heat to the surroundings ($\\Delta S_{\\text{surr}} > 0$)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "5.2-q68",
      "number": 68,
      "type": "mcq",
      "prompt": "For sublimation of naphthalene $[\\text{C}_{10}\\text{H}_8(s) \\rightarrow \\text{C}_{10}\\text{H}_8(g)]$ at $25^{\\circ}\\text{C}$, $\\Delta S^{\\circ} = 168.7\\text{ J}/(\\text{K}\\cdot\\text{mol})$ and $\\Delta H^{\\circ} = 73.6\\text{ kJ/mol}$. Determine $\\Delta G^{\\circ}$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$23.3\\text{ kJ/mol}$"
        },
        {
          "key": "b",
          "label": "$436\\text{ kJ/mol}$"
        },
        {
          "key": "c",
          "label": "$69.4\\text{ kJ/mol}$"
        },
        {
          "key": "d",
          "label": "$123.8\\text{ kJ/mol}$"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) $23.3\\text{ kJ/mol}$",
      "solutionSteps": [
        "Source: Final Revision 1 22_23.pdf (p. 29, Q53) & the rest of the weeks .pdf (p. 6, Q43).",
        "Convert $\\Delta S^{\\circ}$ to $\\text{kJ}/(\\text{K}\\cdot\\text{mol})$: $0.1687$.",
        "$\\Delta G^{\\circ} = 73.6 - 298(0.1687) = 23.33\\text{ kJ/mol} \\approx 23.3\\text{ kJ/mol}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "5.2-q69",
      "number": 69,
      "type": "mcq",
      "prompt": "State A converts to B via path $A \\rightarrow C \\rightarrow D \\rightarrow B$. Given $\\Delta S(A \\rightarrow C) = 50\\text{ e.u.}$, $\\Delta S(C \\rightarrow D) = 30\\text{ e.u.}$, and $\\Delta S(B \\rightarrow D) = 20\\text{ e.u.}$, find $\\Delta S(A \\rightarrow B)$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$-60\\text{ e.u.}$"
        },
        {
          "key": "b",
          "label": "$-100\\text{ e.u.}$"
        },
        {
          "key": "c",
          "label": "$+100\\text{ e.u.}$"
        },
        {
          "key": "d",
          "label": "$+60\\text{ e.u.}$"
        }
      ],
      "correctOption": "d",
      "answerSummary": "(d) $+60\\text{ e.u.}$",
      "solutionSteps": [
        "Source: the rest of the weeks .pdf (p. 4, Q11).",
        "Reverse $B \\rightarrow D$ to get $\\Delta S(D \\rightarrow B) = -20\\text{ e.u.}$",
        "Entropy is a state function: $\\Delta S(A \\rightarrow B) = 50 + 30 + (-20) = +60\\text{ e.u.}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "5.2-q70",
      "number": 70,
      "type": "mcq",
      "prompt": "Which one of the following is a non-spontaneous process?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Obtaining fresh water from seawater"
        },
        {
          "key": "b",
          "label": "Evaporation of water from clothes during drying"
        },
        {
          "key": "c",
          "label": "Water flowing downhill"
        },
        {
          "key": "d",
          "label": "Expansion of a gas into a vacuum"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) Obtaining fresh water from seawater",
      "solutionSteps": [
        "Source: the rest of the weeks .pdf (p. 5, Q15).",
        "Desalination requires continuous external work (reverse osmosis with $P_{\\text{ext}} > \\Pi$)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "5.2-q71",
      "number": 71,
      "type": "mcq",
      "prompt": "Which reaction is non-spontaneous at ALL temperatures?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$\\text{CO}_2(s) \\rightarrow \\text{CO}_2(g)$, $\\Delta H = +25.1\\text{ kJ}$"
        },
        {
          "key": "b",
          "label": "$\\text{H}_2\\text{O}(g) + \\frac{1}{2}\\text{O}_2(g) \\rightarrow \\text{H}_2\\text{O}_2(g)$, $\\Delta H = +105.5\\text{ kJ}$"
        },
        {
          "key": "c",
          "label": "$2\\text{NF}_2(g) \\rightarrow \\text{N}_2\\text{F}_4(g)$, $\\Delta H = -85.0\\text{ kJ}$"
        },
        {
          "key": "d",
          "label": "$2\\text{NCl}_3(g) \\rightarrow \\text{Cl}_2(g) + \\text{N}_2(g)$, $\\Delta H = -460\\text{ kJ}$"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b)",
      "solutionSteps": [
        "Source: the rest of the weeks .pdf (p. 7, Q18).",
        "Non-spontaneous at all $T$ requires $\\Delta H > 0$ AND $\\Delta S < 0$. Reaction (b) has $\\Delta H = +105.5 > 0$ and $\\Delta n_g = -0.5 < 0$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "5.2-q72",
      "number": 72,
      "type": "mcq",
      "prompt": "Which reaction is spontaneous at ALL temperatures?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$2\\text{NH}_4\\text{NO}_3(s) \\rightarrow 2\\text{N}_2(g) + 4\\text{H}_2\\text{O}(g) + \\text{O}_2(g)$, $\\Delta H = -236\\text{ kJ}$"
        },
        {
          "key": "b",
          "label": "$\\text{H}_2\\text{O}(g) + \\frac{1}{2}\\text{O}_2(g) \\rightarrow \\text{H}_2\\text{O}_2(g)$, $\\Delta H = +105.5\\text{ kJ}$"
        },
        {
          "key": "c",
          "label": "$2\\text{NF}_2(g) \\rightarrow \\text{N}_2\\text{F}_4(g)$, $\\Delta H = -85.0\\text{ kJ}$"
        },
        {
          "key": "d",
          "label": "$\\text{CO}_2(s) \\rightarrow \\text{CO}_2(g)$, $\\Delta H = +25.1\\text{ kJ}$"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a)",
      "solutionSteps": [
        "Source: the rest of the weeks .pdf (p. 7, Q16).",
        "Spontaneous at all $T$ requires $\\Delta H < 0$ AND $\\Delta S > 0$. Reaction (a) has $\\Delta H = -236 < 0$ and $\\Delta n_g = +7 > 0$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "5.2-q73",
      "number": 73,
      "type": "mcq",
      "prompt": "For $\\text{CuS}(s) + \\text{H}_2(g) \\rightleftharpoons \\text{H}_2\\text{S}(g) + \\text{Cu}(s)$ at $298\\text{ K}$ and $1\\text{ atm}$, predict spontaneity and find $K_p$. ($\\Delta G_f^{\\circ}$: $\\text{CuS} = -53.6$, $\\text{H}_2\\text{S} = -33.6\\text{ kJ/mol}$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Non-spontaneous, $K_p = 3.047 \\times 10^{-4}$"
        },
        {
          "key": "b",
          "label": "Spontaneous, $K_p = 3.047 \\times 10^{-4}$"
        },
        {
          "key": "c",
          "label": "Non-spontaneous, $K_p = -3.047 \\times 10^{-4}$"
        },
        {
          "key": "d",
          "label": "Spontaneous, $K_p = 4.037 \\times 10^{-4}$"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) Non-spontaneous, $K_p = 3.047 \\times 10^{-4}$",
      "solutionSteps": [
        "Source: the rest of the weeks .pdf (p. 8, Q33).",
        "$\\Delta G^{\\circ} = -33.6 - (-53.6) = +20.0\\text{ kJ/mol} > 0 \\implies$ non-spontaneous.",
        "$\\log K_p = -\\frac{20{,}000}{2.3 \\times 8.314 \\times 298} = -3.510 \\Rightarrow K_p = 3.09 \\times 10^{-4} \\approx 3.047 \\times 10^{-4}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "5.2-q74",
      "number": 74,
      "type": "mcq",
      "prompt": "A vessel holds $\\text{H}_2$, $\\text{N}_2$, and $\\text{NH}_3$, each at $0.100\\text{ bar}$ and $298.15\\text{ K}$. Find $\\Delta G$ for $\\text{N}_2(g) + 3\\text{H}_2(g) \\rightarrow 2\\text{NH}_3(g)$ and predict the direction. ($\\Delta G_f^{\\circ}(\\text{NH}_3, g) = -16.45\\text{ kJ/mol}$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$\\Delta G = -12.5\\text{ kJ/mol}$, right to left"
        },
        {
          "key": "b",
          "label": "$\\Delta G = -21.5\\text{ kJ/mol}$, left to right"
        },
        {
          "key": "c",
          "label": "$\\Delta G = +21.5\\text{ kJ/mol}$, left to right"
        },
        {
          "key": "d",
          "label": "$\\Delta G = +12.5\\text{ kJ/mol}$, right to left"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) $\\Delta G = -21.5\\text{ kJ/mol}$, left to right",
      "solutionSteps": [
        "Source: the rest of the weeks .pdf (p. 8, Q32).",
        "$\\Delta G^{\\circ} = 2(-16.45) = -32.90\\text{ kJ/mol}$.",
        "$Q = \\frac{0.100^2}{0.100 \\times 0.100^3} = 100$.",
        "$\\Delta G = -32.90 + 8.314 \\times 10^{-3}(298.15)\\ln(100) = -21.5\\text{ kJ/mol} < 0 \\implies$ forward (left to right)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "5.2-q75",
      "number": 75,
      "type": "multipart",
      "prompt": "For $2\\text{H}_2\\text{O}(l) \\rightleftharpoons 2\\text{H}_2(g) + \\text{O}_2(g)$ at $25^{\\circ}\\text{C}$, given $\\Delta G_f^{\\circ}(\\text{H}_2\\text{O}, l) = -237.2\\text{ kJ/mol}$: (1) calculate $\\Delta G^{\\circ}$; (2) calculate $K_p$; (3) choose which direction is favored.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "fields": [
        {
          "id": "dg",
          "label": "ΔG°",
          "unit": "kJ/mol",
          "inputType": "numeric",
          "accepted": [
            474.4
          ],
          "tolerance": 0.02
        },
        {
          "id": "kp",
          "label": "Equilibrium constant Kp",
          "unit": "",
          "inputType": "numeric",
          "accepted": [
            7e-84,
            7.6e-84,
            5.7e-84
          ],
          "tolerance": 0.25
        },
        {
          "id": "dir",
          "label": "Favored direction",
          "inputType": "select",
          "options": [
            "Forward (products)",
            "Backward (reactants)"
          ],
          "correct": "Backward (reactants)"
        }
      ],
      "answerSummary": "(1) $\\Delta G^{\\circ} = +474.4\\text{ kJ/mol}$; (2) $K_p \\approx 7 \\times 10^{-84}$; (3) Backward (reactants favored)",
      "solutionSteps": [
        "Source: m 3.pdf (p. 10).",
        "$\\Delta G^{\\circ} = 0 - 2(-237.2) = +474.4\\text{ kJ/mol} > 0$.",
        "$\\log K_p = -\\frac{474{,}400}{2.3 \\times 8.314 \\times 298} = -83.25 \\Rightarrow K_p \\approx 5.7 \\times 10^{-84}$ (using $\\ln$: $7.6 \\times 10^{-84}$)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    }
  ]
};
