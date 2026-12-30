/* Auto-generated chapter data module (includes workbook + audited source PDF questions) */
window.CHEM_DATA = window.CHEM_DATA || { lessons: {} };

window.CHEM_DATA.lessons["1.1"] = {
  "id": "1.1",
  "chapter": 1,
  "chapterTitle": "Gaseous State & Work",
  "title": "States of Matter, Factors Affecting Gas & Ideal Gas Law",
  "shortTitle": "Ideal Gas Law",
  "questionCount": 65,
  "explanation": {
    "overview": "Gases expand to fill any container, and their macroscopic state is completely described by four variables: pressure ($P$), volume ($V$), absolute temperature ($T$), and moles ($n$). Combining Boyle's, Charles's, Gay-Lussac's, and Avogadro's laws yields the Ideal Gas Law ($PV = nRT$), which connects directly to gas density, molar mass, molecule counts, chemical stoichiometry, and gases collected over water.",
    "readingTime": "12 min",
    "sections": [
      {
        "type": "prose",
        "heading": "Why Gases Behave This Way",
        "paragraphs": [
          "Matter exists in three primary states—gaseous, liquid, and solid—distinguished by how tightly molecules are held together. In a gas, molecules are far apart and in continuous rapid motion, so a gas has no fixed shape or volume and expands spontaneously to fill its container.",
          "Gas pressure ($P$) is not an abstract number: it results directly from the continual collisions of gas molecules with the walls of the container. Gas volume ($V$) is the space available for molecular motion. Absolute temperature ($T$) measures the thermal kinetic energy of the molecules and must always be expressed in Kelvin ($T(\\text{K}) = T(^{\\circ}\\text{C}) + 273$) because $0\\ \\text{K}$ ($-273^{\\circ}\\text{C}$) is the theoretical temperature at which an ideal gas's volume extrapolates to zero."
        ]
      },
      {
        "type": "table",
        "heading": "The Four State Variables, Units & Essential Conversions",
        "intro": "Every gas calculation starts by converting the given data into a single consistent set of units.",
        "headers": [
          "Factor",
          "Symbol",
          "Physical Meaning",
          "Units & Conversions"
        ],
        "rows": [
          [
            "1. Pressure",
            "$P$",
            "Force per unit area from collisions of gas molecules with container walls.",
            "$1\\ \\text{atm} = 101{,}325\\ \\text{Pa} = 101{,}325\\ \\text{N/m}^2 = 101.3\\ \\text{kPa} = 1.013\\ \\text{bar}$; $1\\ \\text{atm} = 760\\ \\text{mmHg} = 760\\ \\text{Torr} = 76\\ \\text{cmHg}$; $1\\ \\text{mmHg} = \\frac{101{,}325}{760}\\ \\text{Pa}$."
          ],
          [
            "2. Volume",
            "$V$",
            "Space available for motion of gas molecules.",
            "$1\\ \\text{m}^3 = 10^3\\ \\text{L} = 10^3\\ \\text{dm}^3 = 10^6\\ \\text{cm}^3$; $1\\ \\text{L} = 10^3\\ \\text{cm}^3 = 1{,}000\\ \\text{mL}$; $1\\ \\text{gal} = 3.785\\ \\text{L}$."
          ],
          [
            "3. Temperature",
            "$T$",
            "Absolute temperature controlling molecular kinetic energy.",
            "Kelvin ($\\text{K}$): $T(\\text{K}) = T(^{\\circ}\\text{C}) + 273$."
          ],
          [
            "4. Moles",
            "$n$",
            "Amount of substance ($1\\ \\text{kgmol} = 1{,}000\\ \\text{gmol}$; $1\\ \\text{kg} = 1{,}000\\ \\text{g}$).",
            "$n = \\frac{\\text{mass}}{\\text{molar mass}} = \\frac{m}{M}$. Molecular weight is in $\\text{amu}$ (sum of atomic weights); molar mass $M$ has the same number in $\\text{g/mol}$ (e.g. $\\text{H}_2\\text{O} = 18\\ \\text{g/mol}$, $\\text{NaCl} = 58.5\\ \\text{g/mol}$)."
          ]
        ]
      },
      {
        "type": "list",
        "heading": "Empirical Gas Laws & Combined Relation",
        "intro": "Holding two of the four variables constant reveals four simple proportionalities:",
        "items": [
          "Boyle's Law (constant $T, n$): $V \\propto \\frac{1}{P} \\implies P_1 V_1 = P_2 V_2$ (equivalently $PV = \\text{constant}$ and $\\frac{P_1}{P_2} = \\frac{V_2}{V_1}$).",
          "Charles's Law (constant $P, n$): $V \\propto T \\implies \\frac{V_1}{T_1} = \\frac{V_2}{T_2}$ (requires $T$ in Kelvin).",
          "Gay-Lussac's Law (constant $V, n$): $P \\propto T \\implies \\frac{P_1}{T_1} = \\frac{P_2}{T_2}$.",
          "Avogadro's Law (constant $T, P$): $V \\propto n \\implies \\frac{V_1}{n_1} = \\frac{V_2}{n_2}$ (equal volumes of any ideal gases at the same $T$ and $P$ contain equal numbers of moles and molecules).",
          "Combined Gas Law (constant $n$): $\\frac{P_1 V_1}{T_1} = \\frac{P_2 V_2}{T_2}$."
        ]
      },
      {
        "type": "diagram",
        "src": "diagrams/image1.png",
        "caption": "Graphical representations of Boyle's ($P$ vs $1/V$, $P$ vs $V$, $PV$ vs $P$), Charles's ($V$ vs $T$, $V/T$ vs $T$), Gay-Lussac's ($P$ vs $T$, $P/T$ vs $T$), and Avogadro's ($V$ vs $n$) laws."
      },
      {
        "type": "formula",
        "heading": "Proof & Statement of the Ideal Gas Law",
        "latex": "V \\propto \\frac{1}{P} \\cdot T \\cdot n \\;\\Longrightarrow\\; PV \\propto nT \\;\\Longrightarrow\\; PV = nRT",
        "note": "Combining Boyle's ($V \\propto 1/P$), Charles's ($V \\propto T$), and Avogadro's ($V \\propto n$) laws shows $PV$ is proportional to $nT$. Replacing the proportionality with the Universal Gas Constant $R$ gives $PV = nRT$."
      },
      {
        "type": "prose",
        "heading": "Determining the Universal Gas Constant ($R$) at STP",
        "paragraphs": [
          "The constant $R$ is determined experimentally at Standard Temperature and Pressure (STP): $P = 1\\ \\text{atm}$, $T = 0^{\\circ}\\text{C} = 273\\ \\text{K}$, where $n = 1\\ \\text{mol}$ of any ideal gas occupies $V = 22.4\\ \\text{L}$. (Do not confuse STP with Normal Temperature and Pressure, NTP, where $P = 1\\ \\text{atm}$ and $T = 25^{\\circ}\\text{C} = 298\\ \\text{K}$.)",
          "In atmosphere–liter units: $R = \\frac{PV}{nT} = \\frac{(1\\ \\text{atm})(22.4\\ \\text{L})}{(1\\ \\text{mol})(273\\ \\text{K})} = 0.082\\ \\text{atm}\\cdot\\text{L}/(\\text{mol}\\cdot\\text{K})$. In SI units ($1\\ \\text{atm} = 101{,}325\\ \\text{N/m}^2$ and $22.4\\ \\text{L} = 22.4 \\times 10^{-3}\\ \\text{m}^3$): $R = \\frac{(101{,}325\\ \\text{N/m}^2)(22.4 \\times 10^{-3}\\ \\text{m}^3)}{(1\\ \\text{mol})(273\\ \\text{K})} = 8.314\\ \\text{J}/(\\text{mol}\\cdot\\text{K}) = 8.314\\ \\text{N}\\cdot\\text{m}/(\\text{mol}\\cdot\\text{K})$."
        ]
      },
      {
        "type": "formula",
        "heading": "Density–Molar Mass Relation & Molecule Count",
        "latex": "PV = \\frac{m}{M}RT \\;\\Longrightarrow\\; P = d\\,\\frac{RT}{M} \\;\\Longleftrightarrow\\; d = \\frac{PM}{RT}, \\qquad N = n \\times N_A",
        "note": "Substituting $n = m/M$ into $PV = nRT$ and dividing by $V$ introduces density $d = m/V$. At constant $T$ and $M$, density is directly proportional to pressure ($d \\propto P$). To count individual molecules, multiply moles by Avogadro's number $N_A = 6.023 \\times 10^{23}\\ \\text{molecules/mol}$."
      },
      {
        "type": "table",
        "heading": "When to Use Which Formula (Decision Guide)",
        "headers": [
          "Problem Cue",
          "Formula to Use",
          "Unit Pairing"
        ],
        "rows": [
          [
            "Single state: find $P$, $V$, $T$, or $n$",
            "$PV = nRT$",
            "$R = 0.082$ with $(\\text{atm},\\ \\text{L})$; or $R = 8.314$ with $(\\text{Pa},\\ \\text{m}^3)$ or $(\\text{kPa},\\ \\text{L})$"
          ],
          [
            "Same fixed amount of gas ($n$ const) changes from state 1 to state 2",
            "$\\frac{P_1 V_1}{T_1} = \\frac{P_2 V_2}{T_2}$",
            "Any matching units for $P_1, P_2$ and $V_1, V_2$; $T$ must be in $\\text{K}$"
          ],
          [
            "Density $d$ given/asked, or identify unknown gas via molar mass $M$",
            "$d = \\frac{PM}{RT}$ or $M = \\frac{mRT}{PV}$",
            "$d$ in $\\text{g/L}$ when $P$ in $\\text{atm}$, $R = 0.082$, $M$ in $\\text{g/mol}$"
          ],
          [
            "Number of molecules $N$ asked or given",
            "$n = \\frac{PV}{RT}$, then $N = n \\times N_A$",
            "$N_A = 6.023 \\times 10^{23}\\ \\text{molecules/mol}$"
          ],
          [
            "Gas collected over water (water vapour pressure given)",
            "$P_{\\text{gas}} = P_{\\text{barometric}} - P_{\\text{vapour}}$",
            "Subtract in $\\text{mmHg}$ / $\\text{Torr}$ first, then divide by $760$ for $\\text{atm}$"
          ],
          [
            "Chemical reaction involving gases",
            "Balance $\\to$ moles $\\to$ mole ratio $\\to$ $PV = nRT$",
            "At identical $T$ and $P$, volume ratio equals mole ratio directly"
          ]
        ]
      },
      {
        "type": "list",
        "heading": "Four-Step Workflow for Gas Stoichiometry",
        "items": [
          "Step 1 — Write and balance the chemical equation carefully.",
          "Step 2 — Convert every known quantity (mass $m/M$, or gas state $PV/RT$) into moles. If a gas is collected over water and $P_{\\text{H}_2\\text{O}}$ is given, subtract $P_{\\text{H}_2\\text{O}}$ from total pressure first.",
          "Step 3 — Set up the stoichiometric mole ratio between the known substance and the target substance (check for a limiting reactant if quantities of two reactants are given).",
          "Step 4 — Convert the target moles into the requested mass ($m = nM$), volume ($V = nRT/P$), or partial pressure ($P = nRT/V_{\\text{total}}$)."
        ]
      },
      {
        "type": "traps",
        "heading": "Common Exam Traps",
        "items": [
          {
            "title": "Mismatching R with pressure and volume units",
            "detail": "Using $R = 0.082$ requires $P$ in $\\text{atm}$ and $V$ in $\\text{L}$. Using $R = 8.314$ requires $P$ in $\\text{Pa}$ and $V$ in $\\text{m}^3$ (or $P$ in $\\text{kPa}$ and $V$ in $\\text{L}$). Mixing $\\text{mmHg}$ or $\\text{cm}^3$ directly into $PV = nRT$ without converting is the #1 error."
          },
          {
            "title": "Forgetting to convert Celsius to Kelvin",
            "detail": "Always add $273$ before substituting into any gas law. Watch negative Celsius temperatures carefully (e.g., $-37^{\\circ}\\text{C} = -37 + 273 = 236\\ \\text{K}$)."
          },
          {
            "title": "Using atomic weight instead of diatomic molar mass",
            "detail": "Elemental gases $\\text{H}_2$ ($2$), $\\text{N}_2$ ($28$), $\\text{O}_2$ ($32$), $\\text{F}_2$ ($38$), and $\\text{Cl}_2$ ($71\\ \\text{g/mol}$) are diatomic—always double the atomic weight."
          },
          {
            "title": "Ignoring water vapour pressure on wet-gas problems",
            "detail": "When a gas is collected over water and water's vapour pressure is provided, the barometric pressure is $P_{\\text{gas}} + P_{\\text{H}_2\\text{O}}$. Always compute $P_{\\text{gas}} = P_{\\text{barometric}} - P_{\\text{H}_2\\text{O}}$ before finding $n$."
          }
        ]
      },
      {
        "type": "example",
        "title": "Counting Molecules in an Evacuated Tube (SI Units with R = 8.314)",
        "given": "A sealed glass tube of capacity $250\\ \\text{cm}^3$ is evacuated to $2.0 \\times 10^{-7}\\ \\text{mmHg}$ at $27^{\\circ}\\text{C}$. Find the number of gas molecules remaining.",
        "steps": [
          "Convert all quantities to SI units so we can use $R = 8.314\\ \\text{J}/(\\text{mol}\\cdot\\text{K})$:",
          "$V = 250\\ \\text{cm}^3 = 250 \\times 10^{-6}\\ \\text{m}^3$, $\\quad T = 27 + 273 = 300\\ \\text{K}$.",
          "$P = 2.0 \\times 10^{-7} \\times \\frac{101{,}325}{760} = 2.666 \\times 10^{-5}\\ \\text{Pa}$.",
          "Apply $PV = nRT$: $n = \\frac{(2.666 \\times 10^{-5})(250 \\times 10^{-6})}{8.314 \\times 300} = 2.673 \\times 10^{-12}\\ \\text{mol}$.",
          "Multiply by Avogadro's number: $N = n \\times N_A = (2.673 \\times 10^{-12})(6.023 \\times 10^{23}) = 1.61 \\times 10^{12}\\ \\text{molecules}$."
        ],
        "answer": "$1.61 \\times 10^{12}\\ \\text{molecules}$"
      },
      {
        "type": "example",
        "title": "Gas Collected Over Water + Reaction Stoichiometry",
        "given": "Thermal decomposition of $\\text{CaCO}_3(s) \\to \\text{CaO}(s) + \\text{CO}_2(g)$ produces $120\\ \\text{mL}$ of $\\text{CO}_2$ collected over water at $25^{\\circ}\\text{C}$ and barometric pressure $755\\ \\text{mmHg}$ ($P_{\\text{H}_2\\text{O}} = 23.8\\ \\text{mmHg}$; $M(\\text{CaCO}_3) = 100\\ \\text{g/mol}$). Find the mass of $\\text{CaCO}_3$ decomposed.",
        "steps": [
          "Subtract water vapour pressure: $P(\\text{CO}_2) = 755 - 23.8 = 731.2\\ \\text{mmHg} = \\frac{731.2}{760} = 0.9621\\ \\text{atm}$.",
          "Convert $V = 0.120\\ \\text{L}$ and $T = 25 + 273 = 298\\ \\text{K}$.",
          "Calculate moles of $\\text{CO}_2$: $n(\\text{CO}_2) = \\frac{PV}{RT} = \\frac{0.9621 \\times 0.120}{0.082 \\times 298} = 4.725 \\times 10^{-3}\\ \\text{mol}$.",
          "From the $1:1$ balanced equation, $n(\\text{CaCO}_3) = n(\\text{CO}_2) = 4.725 \\times 10^{-3}\\ \\text{mol}$.",
          "Mass decomposed: $m(\\text{CaCO}_3) = 4.725 \\times 10^{-3} \\times 100 = 0.473\\ \\text{g}$."
        ],
        "answer": "$0.473\\ \\text{g}$ of $\\text{CaCO}_3$"
      }
    ]
  },
  "questions": [
    {
      "id": "1.1-q1",
      "number": 1,
      "type": "numeric",
      "prompt": "At what pressure will $0.25$ mole of ${N}_{2}$ occupy $10\\ \\text{L}$ at $100^{\\circ}\\text{C}$?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$P=0.765\\ \\text{atm}$",
      "solutionSteps": [
        "Given: $n=0.25\\ \\text{mol}$, $V=10\\ \\text{L}$, $T=100+273=373\\ \\text{K}$, $R=0.082 \\text{atm}\\cdot\\text{L}/(\\text{mol}\\cdot\\text{K})$.",
        "$$PV=nRT \\Rightarrow P\\times 10=0.25\\times 0.082\\times 373$$",
        "$$P=\\frac{7.6465}{10}=0.765\\ \\text{atm}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Pressure $P$",
        "unit": "atm",
        "accepted": [
          0.765,
          0.76465
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      }
    },
    {
      "id": "1.1-q2",
      "number": 2,
      "type": "numeric",
      "prompt": "Calculate the number of molecules remaining in an electronic vacuum tube of capacity $180\\ \\text{cm}^3$ which has been evacuated and sealed off at $25^{\\circ}\\text{C}$ to a pressure of ${10}^{-7}\\ \\text{mmHg}$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$5.8\\times {10}^{11}\\ \\text{molecules}$",
      "solutionSteps": [
        "$V=180\\ \\text{cm}^3=180\\times {10}^{-6}\\ \\text{m}^3$; $T=25+273=298\\ \\text{K}$.",
        "$$P={10}^{-7}\\times \\left(\\frac{101,325}{760}\\right)=1.333\\times {10}^{-5}\\ \\text{Pa}$$",
        "$$PV=nRT \\Rightarrow 1.333\\times {10}^{-5}\\times 180\\times {10}^{-6}=n\\times 8.314\\times 298$$",
        "$$n=9.69\\times {10}^{-13}\\ \\text{mol}\\approx 9.7\\times {10}^{-13}\\ \\text{mol}$$",
        "No. of molecules $=n\\times {N}_{A}=9.7\\times {10}^{-13}\\times 6.023\\times {10}^{23}=5.8\\times {10}^{11}\\ \\text{molecules}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Number of molecules $N$",
        "unit": "molecules",
        "accepted": [
          580000000000.0,
          583000000000.0,
          584000000000.0
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      },
      "fundamental": true,
      "fundamentalTag": "Vacuum molecules & SI units"
    },
    {
      "id": "1.1-q3",
      "number": 3,
      "type": "numeric",
      "prompt": "$200\\ \\text{mL}$ of ${N}_{2}$ was collected over water at $35^{\\circ}\\text{C}$ and a pressure of $761.8\\ \\text{mmHg}$. Calculate the volume of ${N}_{2}$ if it was collected at a pressure of $747.5\\ \\text{mmHg}$ and $20^{\\circ}\\text{C}$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$V=0.193\\ \\text{L}$ ($193\\ \\text{mL}$)",
      "solutionSteps": [
        "State 1: ${V}_{1}=200\\ \\text{mL}=0.200\\ \\text{L}$, ${T}_{1}=35+273=308\\ \\text{K}$, ${P}_{1}=761.8\\ \\text{mmHg}$.",
        "$$PV=nRT \\Rightarrow \\left(\\frac{761.8}{760}\\right)\\times 0.200=n\\times 0.082\\times 308 \\Rightarrow n=7.934\\times {10}^{-3}\\ \\text{mol}$$",
        "State 2: ${P}_{2}=747.5\\ \\text{mmHg}$, ${T}_{2}=20+273=293\\ \\text{K}$.",
        "$$\\left(\\frac{747.5}{760}\\right)\\times {V}_{2}=7.934\\times {10}^{-3}\\times 0.082\\times 293 \\Rightarrow {V}_{2}=0.193\\ \\text{L}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Volume $V_2$",
        "unit": "L",
        "accepted": [
          0.193,
          0.1939
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      }
    },
    {
      "id": "1.1-q4",
      "number": 4,
      "type": "numeric",
      "prompt": "What is the volume occupied by $34\\ \\text{g}$ of $N{H}_{3}$ at STP? ($N=14$, $H=1$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$V=44.772\\ \\text{L}$",
      "solutionSteps": [
        "$$M(N{H}_{3})=14+3\\times 1=17\\ \\text{g/mol} \\Rightarrow n=\\frac{34}{17}=2\\ \\text{mol}$$",
        "At STP: $P=1\\ \\text{atm}$, $T=0^{\\circ}\\text{C}=273\\ \\text{K}$.",
        "$$PV=nRT \\Rightarrow 1\\times V=2\\times 0.082\\times 273=44.772\\ \\text{L}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Volume $V$",
        "unit": "L",
        "accepted": [
          44.772,
          44.8
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      }
    },
    {
      "id": "1.1-q5",
      "number": 5,
      "type": "numeric",
      "prompt": "What is the volume of ${H}_{2}$ that will be produced at $0.963\\ \\text{atm}$ and $28^{\\circ}\\text{C}$ from the reaction of $6\\ \\text{g}$ of Zn with excess $6 M$ hydrochloric acid? Assume hydrogen is an ideal gas under these conditions. ($Zn=65.4$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$V({H}_{2})=2.351\\ \\text{L}$",
      "solutionSteps": [
        "Balanced equation: $Zn+2HCl\\rightarrow Zn{Cl}_{2}+{H}_{2}$",
        "$1\\ \\text{mol}$ $Zn\\rightarrow 1\\ \\text{mol}$ ${H}_{2} \\Rightarrow n({H}_{2})=n(Zn)=\\frac{6}{65.4}=0.09174\\ \\text{mol}$.",
        "$T=28+273=301\\ \\text{K}$, $P=0.963\\ \\text{atm}$.",
        "$$PV=nRT \\Rightarrow 0.963\\times V=\\left(\\frac{6}{65.4}\\right)\\times 0.082\\times 301 \\Rightarrow V({H}_{2})=2.351\\ \\text{L}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Volume of $\\text{H}_2$",
        "unit": "L",
        "accepted": [
          2.351
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      }
    },
    {
      "id": "1.1-q6",
      "number": 6,
      "type": "numeric",
      "prompt": "Sodium azide is decomposed according to: $2Na{N}_{3}(s)\\rightarrow 2Na(s)+3{N}_{2}(g)$. Calculate the volume of ${N}_{2}$ generated at $80^{\\circ}\\text{C}$ and $823\\ \\text{mmHg}$ by the decomposition of $60\\ \\text{g}$ of $Na{N}_{3}$. ($Na=23$, $N=14$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$V({N}_{2})=36.99\\ \\text{L}$ ($\\approx 37.0\\ \\text{L}$)",
      "solutionSteps": [
        "$$M(Na{N}_{3})=23+3\\times 14=65\\ \\text{g/mol} \\Rightarrow n(Na{N}_{3})=\\frac{60}{65}=0.9231\\ \\text{mol}$$",
        "$2\\ \\text{mol}$ $Na{N}_{3}\\rightarrow 3\\ \\text{mol}$ ${N}_{2} \\Rightarrow n({N}_{2})=\\left(\\frac{3}{2}\\right)\\times 0.9231=1.3846\\ \\text{mol}$.",
        "$T=80+273=353\\ \\text{K}$, $P=\\frac{823}{760}\\ \\text{atm}$.",
        "$$PV=nRT \\Rightarrow \\left(\\frac{823}{760}\\right)\\times V=1.3846\\times 0.082\\times 353 \\Rightarrow V({N}_{2})=36.99\\ \\text{L}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Volume of $\\text{N}_2$",
        "unit": "L",
        "accepted": [
          36.99,
          36.994,
          37.0
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      },
      "fundamental": true,
      "fundamentalTag": "Stoichiometry to gas volume"
    },
    {
      "id": "1.1-q7",
      "number": 7,
      "type": "numeric",
      "prompt": "A sample of $KCl{O}_{3}$ was decomposed according to the equation: $2KCl{O}_{3}(s)\\rightarrow 2KCl(s)+3{O}_{2}(g)$. ${O}_{2}$ was collected over water at $22^{\\circ}\\text{C}$ at a pressure of $754\\ \\text{mmHg}$ and a volume of $0.65\\ \\text{L}$. Calculate the mass of the $KCl{O}_{3}$ sample. ($K=39$, $Cl=35.5$, $O=16$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$m(KCl{O}_{3})=2.18\\ \\text{g}$ (source, rounding $n$ to $0.017\\ \\text{mol}$: $2.082\\ \\text{g}$)",
      "solutionSteps": [
        "$T=22+273=295\\ \\text{K}$, $P=\\frac{754}{760}\\ \\text{atm}$, $V=0.65\\ \\text{L}$.",
        "$$PV=nRT \\Rightarrow \\left(\\frac{754}{760}\\right)\\times 0.65=n({O}_{2})\\times 0.082\\times 295 \\Rightarrow n({O}_{2})=0.02666\\ \\text{mol}$$",
        "$2\\ \\text{mol}$ $KCl{O}_{3}\\rightarrow 3\\ \\text{mol}$ ${O}_{2} \\Rightarrow n(KCl{O}_{3})=\\left(\\frac{2}{3}\\right)\\times 0.02666=0.01777\\ \\text{mol}$.",
        "$$M(KCl{O}_{3})=39+35.5+3\\times 16=122.5\\ \\text{g/mol}$$",
        "$$m(KCl{O}_{3})=0.01777\\times 122.5=2.18\\ \\text{g}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Mass of $\\text{KClO}_3$",
        "unit": "g",
        "accepted": [
          2.18,
          2.082
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      }
    },
    {
      "id": "1.1-q8",
      "number": 8,
      "type": "numeric",
      "prompt": "$81.2\\ \\text{mL}$ of ${O}_{2}$ is collected over water at $23^{\\circ}\\text{C}$ and barometric (total) pressure $751\\ \\text{mmHg}$. What must have been the mass of ${Ag}_{2}O$ decomposed? (The vapour pressure of water is $21.1\\ \\text{mmHg}$; $Ag=107.9$, $O=16$.)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$m({Ag}_{2}O)=1.489\\ \\text{g}$",
      "solutionSteps": [
        "Balanced equation: $2{Ag}_{2}O(s)\\rightarrow 4Ag(s)+{O}_{2}(g)$.",
        "$$P({O}_{2})={P}_{\\text{barometric}}-P({H}_{2}O)=751-21.1=729.9\\ \\text{mmHg}$$",
        "$V=81.2\\times {10}^{-3}\\ \\text{L}$, $T=23+273=296\\ \\text{K}$.",
        "$$\\left(\\frac{729.9}{760}\\right)\\times 81.2\\times {10}^{-3}=n({O}_{2})\\times 0.082\\times 296 \\Rightarrow n({O}_{2})=3.212\\times {10}^{-3}\\ \\text{mol}$$",
        "$2\\ \\text{mol}$ ${Ag}_{2}O\\rightarrow 1\\ \\text{mol}$ ${O}_{2} \\Rightarrow n({Ag}_{2}O)=2\\times 3.212\\times {10}^{-3}=6.424\\times {10}^{-3}\\ \\text{mol}$.",
        "$$M({Ag}_{2}O)=2\\times 107.9+16=231.8\\ \\text{g/mol} \\Rightarrow m=6.424\\times {10}^{-3}\\times 231.8=1.489\\ \\text{g}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Mass of $\\text{Ag}_2\\text{O}$",
        "unit": "g",
        "accepted": [
          1.489
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      },
      "fundamental": true,
      "fundamentalTag": "Gas over water + stoichiometry"
    },
    {
      "id": "1.1-q9",
      "number": 9,
      "type": "numeric",
      "prompt": "10 moles of an ideal gas has an initial pressure of $8\\ \\text{atm}$ and temperature $300\\ \\text{K}$. The gas is first expanded at $300\\ \\text{K}$ until the volume has been doubled. Next, the temperature is raised to $450\\ \\text{K}$ at constant volume. Finally, an additional 5 moles of the gas is added at constant volume. What is the final pressure of the gas?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "${P}_{2}=9\\ \\text{atm}$",
      "solutionSteps": [
        "Initial: ${n}_{1}=10\\ \\text{mol}$, ${P}_{1}=8\\ \\text{atm}$, ${T}_{1}=300\\ \\text{K}$.",
        "$${P}_{1}{V}_{1}={n}_{1}R{T}_{1} \\Rightarrow 8\\times {V}_{1}=10\\times 0.082\\times 300 \\Rightarrow {V}_{1}=30.75\\ \\text{L}$$",
        "After expansion: ${V}_{2}=2{V}_{1}=61.5\\ \\text{L}$.",
        "After heating & adding $5\\ \\text{mol}$: ${T}_{2}=450\\ \\text{K}$, ${n}_{2}=10+5=15\\ \\text{mol}$.",
        "$${P}_{2}{V}_{2}={n}_{2}R{T}_{2} \\Rightarrow {P}_{2}\\times 61.5=15\\times 0.082\\times 450 \\Rightarrow {P}_{2}=9\\ \\text{atm}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Final pressure $P_2$",
        "unit": "atm",
        "accepted": [
          9
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      },
      "fundamental": true,
      "fundamentalTag": "Multi-step P-V-T-n state change"
    },
    {
      "id": "1.1-q10",
      "number": 10,
      "type": "mcq",
      "prompt": "If the pressure of a gas is doubled and its temperature is tripled (at constant $n$), by what factor does its volume change?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(d) $\\frac{3}{2}$",
      "solutionSteps": [
        "Combined gas law: $\\frac{{P}_{1}{V}_{1}}{{T}_{1}}=\\frac{{P}_{2}{V}_{2}}{{T}_{2}}$.",
        "Given ${P}_{2}=2{P}_{1}$ and ${T}_{2}=3{T}_{1}$: $\\frac{{P}_{1}{V}_{1}}{{T}_{1}}=\\frac{(2{P}_{1}){V}_{2}}{3{T}_{1}} \\Rightarrow {V}_{2}=\\left(\\frac{3}{2}\\right) {V}_{1}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$\\frac{1}{2}$"
        },
        {
          "key": "b",
          "label": "$3$"
        },
        {
          "key": "c",
          "label": "$\\frac{2}{3}$"
        },
        {
          "key": "d",
          "label": "$\\frac{3}{2}$"
        }
      ],
      "correctOption": "d",
      "fundamental": true,
      "fundamentalTag": "Combined gas law factor change"
    },
    {
      "id": "1.1-q11",
      "number": 11,
      "type": "numeric",
      "prompt": "The volume of 4 grams of hydrogen gas (${H}_{2}$) at $127^{\\circ}\\text{C}$ and $415.5\\ \\text{kPa}$ equals ____ L. ($H=1$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$V=16\\ \\text{L}$",
      "solutionSteps": [
        "$m=4\\ \\text{g}$, $M({H}_{2})=2\\ \\text{g/mol} \\Rightarrow n=\\frac{4}{2}=2\\ \\text{mol}$.",
        "$T=127+273=400\\ \\text{K}$, $P=\\frac{415.5}{101.3}\\approx 4.10\\ \\text{atm}$.",
        "$$V=\\frac{nRT}{P}=\\frac{2\\times 0.082\\times 400}{4.10}=16\\ \\text{L}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Volume $V$",
        "unit": "L",
        "accepted": [
          16
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      }
    },
    {
      "id": "1.1-q12",
      "number": 12,
      "type": "numeric",
      "prompt": "What is the density of oxygen gas (${O}_{2}$) at STP ($0^{\\circ}\\text{C}$ and $1\\ \\text{atm}$) in $g/L$? ($O=16$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$d=1.429\\ \\text{g/L}$ ($\\approx 1.42\\ \\text{g/L}$)",
      "solutionSteps": [
        "$$d=\\frac{PM}{RT}=\\frac{1\\times 32}{0.082\\times 273}=1.429\\ \\text{g/L}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Density $d$",
        "unit": "g/L",
        "accepted": [
          1.429,
          1.42
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      }
    },
    {
      "id": "1.1-q13",
      "number": 13,
      "type": "mcq",
      "prompt": "Gas X occupies $21\\ \\text{L}$ at $30^{\\circ}\\text{C}$ and $1.5\\ \\text{atm}$. If the same mass of oxygen gas (${O}_{2}$) occupies $25\\ \\text{L}$ at STP, what is the identity of X? ($He=4$, $C=12$, $N=14$, $O=16$, $H=1$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(d) ${N}_{2}$",
      "solutionSteps": [
        "For ${O}_{2}$ at STP: $1\\times 25=\\left(\\frac{m}{32}\\right)\\times 0.082\\times 273 \\Rightarrow m=35.73\\ \\text{g}$.",
        "Same mass for gas X: $1.5\\times 21=\\left(\\frac{35.73}{{M}_{X}}\\right)\\times 0.082\\times 303 \\Rightarrow {M}_{X}=28\\ \\text{g/mol} \\Rightarrow X={N}_{2}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$C{O}_{2}$"
        },
        {
          "key": "b",
          "label": "He"
        },
        {
          "key": "c",
          "label": "$C{H}_{4}$"
        },
        {
          "key": "d",
          "label": "${N}_{2}$"
        }
      ],
      "correctOption": "d",
      "fundamental": true,
      "fundamentalTag": "Gas identity via equal mass"
    },
    {
      "id": "1.1-q14",
      "number": 14,
      "type": "mcq",
      "prompt": "What volume of $C{O}_{2}$ gas at $645\\ \\text{torr}$ and $800\\ \\text{K}$ could be produced by the reaction of $45\\ \\text{g}$ of $CaC{O}_{3}$ according to the equation: $CaC{O}_{3}(s)\\rightarrow CaO(s)+C{O}_{2}(g)$? ($Ca=40$, $C=12$, $O=16$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(d) $34.8\\ \\text{L}$",
      "solutionSteps": [
        "$$M(CaC{O}_{3})=40+12+3\\times 16=100\\ \\text{g/mol} \\Rightarrow n(CaC{O}_{3})=\\frac{45}{100}=0.45\\ \\text{mol}$$",
        "$1\\ \\text{mol}$ $CaC{O}_{3}\\rightarrow 1\\ \\text{mol}$ $C{O}_{2} \\Rightarrow n(C{O}_{2})=0.45\\ \\text{mol}$.",
        "$$V=\\frac{nRT}{P}=\\frac{0.45\\times 0.082\\times 800}{\\frac{645}{760}}=34.8\\ \\text{L}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$0.449\\ \\text{L}$"
        },
        {
          "key": "b",
          "label": "$22.4\\ \\text{L}$"
        },
        {
          "key": "c",
          "label": "$25.0\\ \\text{L}$"
        },
        {
          "key": "d",
          "label": "$34.8\\ \\text{L}$"
        },
        {
          "key": "e",
          "label": "$45.7\\ \\text{mL}$"
        }
      ],
      "correctOption": "d"
    },
    {
      "id": "1.1-q15",
      "number": 15,
      "type": "mcq",
      "prompt": "What volume of oxygen gas at $47^{\\circ}\\text{C}$ and $680\\ \\text{torr}$ will react completely with $2.50\\ \\text{L}$ of $NO$ gas at the same temperature and pressure? $2NO(g)+{O}_{2}(g)\\rightarrow 2N{O}_{2}(g)$",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(a) $1.25\\ \\text{L}$",
      "solutionSteps": [
        "At the same $T$ and $P$, volume is directly proportional to moles (Avogadro's law).",
        "$2\\ \\text{mol}$ $NO$ : $1\\ \\text{mol}$ ${O}_{2} \\Rightarrow 2.50\\ \\text{L}$ $NO$ : $V({O}_{2}) \\Rightarrow V({O}_{2})=\\frac{2.50}{2}=1.25\\ \\text{L}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$1.25\\ \\text{L}$"
        },
        {
          "key": "b",
          "label": "$2.5\\ \\text{L}$"
        },
        {
          "key": "c",
          "label": "$3\\ \\text{L}$"
        },
        {
          "key": "d",
          "label": "$1.1\\ \\text{L}$"
        }
      ],
      "correctOption": "a",
      "fundamental": true,
      "fundamentalTag": "Avogadro gas-volume reaction ratio"
    },
    {
      "id": "1.1-q16",
      "number": 16,
      "type": "mcq",
      "prompt": "A $C{O}_{2}$ gas sample occupies a volume of $3.5\\ \\text{L}$ with density $1.98\\ \\text{g/L}$. The number of $C{O}_{2}$ molecules is: ($C=12$, $O=16$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(a) $9.48\\times {10}^{22}\\ \\text{molecules}$",
      "solutionSteps": [
        "$$m=d\\times V=1.98\\times 3.5=6.93\\ \\text{g}$$",
        "$$n=\\frac{6.93}{44}=0.1575\\ \\text{mol}$$",
        "No. of molecules $=0.1575\\times 6.023\\times {10}^{23}=9.48\\times {10}^{22}\\ \\text{molecules}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$9.48\\times {10}^{22}$"
        },
        {
          "key": "b",
          "label": "$8.6\\times {10}^{22}$"
        },
        {
          "key": "c",
          "label": "$7.5\\times {10}^{23}$"
        },
        {
          "key": "d",
          "label": "$1.1\\times {10}^{23}$"
        }
      ],
      "correctOption": "a"
    },
    {
      "id": "1.1-q17",
      "number": 17,
      "type": "mcq",
      "prompt": "Nitric oxide ($NO$, $4.00\\ \\text{L}$ at $0.500\\ \\text{atm}$) and oxygen (${O}_{2}$, $2.00\\ \\text{L}$ at $1.00\\ \\text{atm}$) are initially separated. When the valve is opened, the reaction $2NO(g)+{O}_{2}(g)\\rightarrow 2N{O}_{2}(g)$ goes to completion at constant $25^{\\circ}\\text{C}$. Determine which gases remain and their partial pressures.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(d) ${O}_{2}$ ($0.166\\ \\text{atm}$) and $N{O}_{2}$ ($0.333\\ \\text{atm}$)",
      "solutionSteps": [
        "$n(NO)=\\frac{0.500\\times 4.00}{0.082\\times 298}=0.0818\\ \\text{mol}$ ($\\approx 0.08\\ \\text{mol}$).",
        "$n({O}_{2})=\\frac{1.00\\times 2.00}{0.082\\times 298}=0.0818\\ \\text{mol}$ ($\\approx 0.08\\ \\text{mol}$).",
        "$2\\ \\text{mol}$ $NO$ reacts with $1\\ \\text{mol}$ ${O}_{2}\\rightarrow 2\\ \\text{mol}$ $N{O}_{2}$. $NO$ is the limiting reactant.",
        "Consumed: $0.0818\\ \\text{mol}$ $NO$ and $0.0409\\ \\text{mol}$ ${O}_{2}$. Remaining: $0.0409\\ \\text{mol}$ ${O}_{2}$; Produced: $0.0818\\ \\text{mol}$ $N{O}_{2}$.",
        "Total volume ${V}_{t}=4.00+2.00=6.00\\ \\text{L}$.",
        "$P({O}_{2})=\\frac{0.0409\\times 0.082\\times 298}{6}=0.166\\ \\text{atm}$; $P(N{O}_{2})=\\frac{0.0818\\times 0.082\\times 298}{6}=0.333\\ \\text{atm}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$NO$, ${O}_{2}$, $N{O}_{2}$: $0.366$, $0.875$, $0.633\\ \\text{atm}$"
        },
        {
          "key": "b",
          "label": "$NO$, ${O}_{2}$: $0.255$, $0.587\\ \\text{atm}$"
        },
        {
          "key": "c",
          "label": "$NO$, $N{O}_{2}$: $0.459$, $0.658\\ \\text{atm}$"
        },
        {
          "key": "d",
          "label": "${O}_{2}$, $N{O}_{2}$: $0.166$, $0.333\\ \\text{atm}$"
        }
      ],
      "correctOption": "d",
      "fundamental": true,
      "fundamentalTag": "Limiting reactant gas mixture"
    },
    {
      "id": "1.1-q18",
      "number": 18,
      "type": "mcq",
      "prompt": "A $2.49\\ \\text{g}$ gas sample has a volume of $752\\ \\text{mL}$ at $1.98\\ \\text{atm}$ and $62^{\\circ}\\text{C}$. Which of the following could be the formula of the gas? ($N=14$, $O=16$, $H=1$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(b) $N{O}_{2}$",
      "solutionSteps": [
        "$$PV=\\left(\\frac{m}{M}\\right)RT \\Rightarrow 1.98\\times 0.752=\\left(\\frac{2.49}{M}\\right)\\times 0.082\\times (62+273)$$",
        "$M=\\frac{2.49\\times 0.082\\times 335}{1.98\\times 0.752}=45.9\\ \\text{g/mol}\\approx 46\\ \\text{g/mol}=N{O}_{2}$ ($14+32=46$)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$NO$"
        },
        {
          "key": "b",
          "label": "$N{O}_{2}$"
        },
        {
          "key": "c",
          "label": "$N{O}_{3}$"
        },
        {
          "key": "d",
          "label": "$N{H}_{3}$"
        }
      ],
      "correctOption": "b"
    },
    {
      "id": "1.1-q19",
      "number": 19,
      "type": "mcq",
      "prompt": "If both the volume and the pressure of a fixed amount of gas are doubled, how will the absolute temperature change?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(d) It will increase by four times its original value.",
      "solutionSteps": [
        "$\\frac{{P}_{1}{V}_{1}}{{T}_{1}}=\\frac{{P}_{2}{V}_{2}}{{T}_{2}}$. With ${P}_{2}=2{P}_{1}$ and ${V}_{2}=2{V}_{1}$: ${T}_{2}=4{T}_{1}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "It will increase by two times its original value."
        },
        {
          "key": "b",
          "label": "It will decrease to one fourth of its original value."
        },
        {
          "key": "c",
          "label": "It will stay the same as its original value."
        },
        {
          "key": "d",
          "label": "It will increase by four times its original value."
        }
      ],
      "correctOption": "d"
    },
    {
      "id": "1.1-q20",
      "number": 20,
      "type": "mcq",
      "prompt": "Which statement about gases is false?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(a) The density of a gas is constant as long as its temperature remains constant.",
      "solutionSteps": [
        "$d=\\frac{PM}{RT}$. Density also depends on pressure ($P$); doubling $P$ at constant $T$ doubles density."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "The density of a gas is constant as long as its temperature remains constant."
        },
        {
          "key": "b",
          "label": "Gases can be expanded without limit."
        },
        {
          "key": "c",
          "label": "Gases diffuse into each other and mix almost immediately when put into the same container."
        },
        {
          "key": "d",
          "label": "The molecular weight of a gaseous compound is a non-variable quantity."
        },
        {
          "key": "e",
          "label": "Pressure must be exerted on a sample of a gas in order to confine it."
        }
      ],
      "correctOption": "a",
      "fundamental": true,
      "fundamentalTag": "Gas density pressure-dependence trap"
    },
    {
      "id": "1.1-q21",
      "number": 21,
      "type": "mcq",
      "prompt": "A sample of hydrogen gas collected by displacement of water occupied $30.0\\ \\text{mL}$ at $24^{\\circ}\\text{C}$ when the barometric pressure was $736\\ \\text{torr}$. What volume would the hydrogen occupy if it were dry and at STP? (V.P. of water at $24.0^{\\circ}\\text{C}=22.4\\ \\text{torr}$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(d) $25.9\\ \\text{mL}$",
      "solutionSteps": [
        "$P(\\text{dry H}_2)=736-22.4=713.6\\ \\text{torr}$, ${T}_{1}=24+273=297\\ \\text{K}$, ${V}_{1}=30.0\\ \\text{mL}$.",
        "At STP: ${P}_{2}=760\\ \\text{torr}$, ${T}_{2}=273\\ \\text{K}$.",
        "$${V}_{2}=\\frac{{P}_{1}{V}_{1}{T}_{2}}{{P}_{2}{T}_{1}}=\\frac{713.6\\times 30.0\\times 273}{760\\times 297}=25.9\\ \\text{mL}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$32.4\\ \\text{mL}$"
        },
        {
          "key": "b",
          "label": "$21.6\\ \\text{mL}$"
        },
        {
          "key": "c",
          "label": "$36.8\\ \\text{mL}$"
        },
        {
          "key": "d",
          "label": "$25.9\\ \\text{mL}$"
        },
        {
          "key": "e",
          "label": "$27.6\\ \\text{mL}$"
        }
      ],
      "correctOption": "d",
      "fundamental": true,
      "fundamentalTag": "Gas over water to STP"
    },
    {
      "id": "1.1-q22",
      "number": 22,
      "type": "mcq",
      "prompt": "What pressure (in atm) would be exerted by a mixture of $1.4\\ \\text{g}$ of nitrogen gas (${N}_{2}$) and $4.8\\ \\text{g}$ of oxygen gas (${O}_{2}$) in a $200\\ \\text{mL}$ container at $57^{\\circ}\\text{C}$? ($N=14$, $O=16$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(d) $27\\ \\text{atm}$",
      "solutionSteps": [
        "$n({N}_{2})=\\frac{1.4}{28}=0.05\\ \\text{mol}$; $n({O}_{2})=\\frac{4.8}{32}=0.15\\ \\text{mol}$; ${n}_{t}=0.20\\ \\text{mol}$.",
        "$V=0.200\\ \\text{L}$, $T=57+273=330\\ \\text{K}$.",
        "$$P={n}_{t} \\frac{RT}{V}=\\frac{0.20\\times 0.082\\times 330}{0.200}=27.06\\ \\text{atm}\\approx 27\\ \\text{atm}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$4.7$"
        },
        {
          "key": "b",
          "label": "$34$"
        },
        {
          "key": "c",
          "label": "$47$"
        },
        {
          "key": "d",
          "label": "$27$"
        },
        {
          "key": "e",
          "label": "$0.030$"
        }
      ],
      "correctOption": "d"
    },
    {
      "id": "1.1-q23",
      "number": 23,
      "type": "mcq",
      "prompt": "Under conditions of fixed temperature and amount of gas, Boyle's law requires that: I. ${P}_{1}{V}_{1}={P}_{2}{V}_{2}$ II. $PV=$ constant III. $\\frac{{P}_{1}}{{P}_{2}}=\\frac{{V}_{2}}{{V}_{1}}$",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(d) I, II, and III",
      "solutionSteps": [
        "All three algebraic expressions are equivalent forms of Boyle's law ($P\\propto \\frac{1}{V}$ at constant $n$, $T$)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "I only"
        },
        {
          "key": "b",
          "label": "II only"
        },
        {
          "key": "c",
          "label": "III only"
        },
        {
          "key": "d",
          "label": "I, II, and III"
        },
        {
          "key": "e",
          "label": "Another combination"
        }
      ],
      "correctOption": "d"
    },
    {
      "id": "1.1-q24",
      "number": 24,
      "type": "mcq",
      "prompt": "What pressure (in atm) would be exerted by $76\\ \\text{g}$ of fluorine gas (${F}_{2}$) in a $1.50\\ \\text{L}$ vessel at $-37^{\\circ}\\text{C}$? ($F=19$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(a) $26\\ \\text{atm}$",
      "solutionSteps": [
        "$n=\\frac{76}{38}=2.0\\ \\text{mol}$, $V=1.50\\ \\text{L}$, $T=-37+273=236\\ \\text{K}$.",
        "$$P=\\frac{2.0\\times 0.082\\times 236}{1.50}=25.8\\ \\text{atm}\\approx 26\\ \\text{atm}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$26\\ \\text{atm}$"
        },
        {
          "key": "b",
          "label": "$4.1\\ \\text{atm}$"
        },
        {
          "key": "c",
          "label": "$19,600\\ \\text{atm}$"
        },
        {
          "key": "d",
          "label": "$84\\ \\text{atm}$"
        },
        {
          "key": "e",
          "label": "$8.2\\ \\text{atm}$"
        }
      ],
      "correctOption": "a"
    },
    {
      "id": "1.1-q25",
      "number": 25,
      "type": "mcq",
      "prompt": "What is the density of ammonia gas ($N{H}_{3}$) at $2.00\\ \\text{atm}$ pressure and a temperature of $25.0^{\\circ}\\text{C}$? ($N=14$, $H=1$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(c) $1.39\\ \\text{g/L}$",
      "solutionSteps": [
        "$M(N{H}_{3})=17\\ \\text{g/mol}$, $T=298\\ \\text{K}$.",
        "$$d=\\frac{PM}{RT}=\\frac{2.00\\times 17}{0.082\\times 298}=1.39\\ \\text{g/L}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$0.720\\ \\text{g/L}$"
        },
        {
          "key": "b",
          "label": "$0.980\\ \\text{g/L}$"
        },
        {
          "key": "c",
          "label": "$1.39\\ \\text{g/L}$"
        },
        {
          "key": "d",
          "label": "$16.6\\ \\text{g/L}$"
        },
        {
          "key": "e",
          "label": "$0.695\\ \\text{g/L}$"
        }
      ],
      "correctOption": "c"
    },
    {
      "id": "1.1-q26",
      "number": 26,
      "type": "mcq",
      "prompt": "A sample of carbon monoxide gas ($CO$) was collected in a $2.0\\ \\text{L}$ flask by displacing water at $28^{\\circ}\\text{C}$ and $810\\ \\text{mmHg}$. How many $CO$ molecules are in the flask? (V.P. of water at $28^{\\circ}\\text{C}=28.3\\ \\text{mmHg}$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(d) $5.02\\times {10}^{22}\\ \\text{molecules}$",
      "solutionSteps": [
        "$P(CO)=810-28.3=781.7\\ \\text{mmHg}=1.0286\\ \\text{atm}$, $V=2.0\\ \\text{L}$, $T=301\\ \\text{K}$.",
        "$$n=\\frac{PV}{RT}=\\frac{1.0286\\times 2.0}{0.082\\times 301}=0.08334\\ \\text{mol}$$",
        "No. of molecules $=0.08334\\times 6.023\\times {10}^{23}=5.02\\times {10}^{22}\\ \\text{molecules}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$5.4\\times {10}^{23}$"
        },
        {
          "key": "b",
          "label": "$3.8\\times {10}^{25}$"
        },
        {
          "key": "c",
          "label": "$5.6\\times {10}^{22}$"
        },
        {
          "key": "d",
          "label": "$5.02\\times {10}^{22}$"
        }
      ],
      "correctOption": "d"
    },
    {
      "id": "1.1-q27",
      "number": 27,
      "type": "mcq",
      "prompt": "A fixed-volume flask has $1.35\\ \\text{mol}$ of hydrogen gas at $1.05\\ \\text{atm}$ and $25^{\\circ}\\text{C}$. Nitrogen gas (${N}_{2}$) is then added at the same temperature until the pressure rises to $1.64\\ \\text{atm}$. What mass of ${N}_{2}$ was added? ($N=14$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(d) $21.2\\ \\text{g}$",
      "solutionSteps": [
        "At constant $V$ and $T$, $P\\propto n \\Rightarrow \\frac{{n}_{\\text{total}}}{n({H}_{2})}=\\frac{1.64}{1.05} \\Rightarrow {n}_{\\text{total}}=1.35\\times \\left(\\frac{1.64}{1.05}\\right)=2.1086\\ \\text{mol}$.",
        "$$n({N}_{2})=2.1086-1.35=0.7586\\ \\text{mol}$$",
        "$$m({N}_{2})=0.7586\\times 28=21.24 g\\approx 21.2\\ \\text{g}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$27.2\\ \\text{g}$"
        },
        {
          "key": "b",
          "label": "$28.4\\ \\text{g}$"
        },
        {
          "key": "c",
          "label": "$25.4\\ \\text{g}$"
        },
        {
          "key": "d",
          "label": "$21.2\\ \\text{g}$"
        }
      ],
      "correctOption": "d",
      "fundamental": true,
      "fundamentalTag": "Adding gas at constant V/T"
    },
    {
      "id": "1.1-q28",
      "number": 28,
      "type": "mcq",
      "prompt": "The mass of a stoppered flask is $40.1305\\ \\text{g}$. Filled with gas X at $0.974\\ \\text{atm}$ and $24.1^{\\circ}\\text{C}$, its mass is $40.2487\\ \\text{g}$. Filled with water ($d=0.9970\\ \\text{g/cm}^3$), its mass is $138.2410\\ \\text{g}$. Find the molar mass of gas X.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(c) $30.1\\ \\text{g/mol}$",
      "solutionSteps": [
        "$$m(X)=40.2487-40.1305=0.1182\\ \\text{g}$$",
        "$$m(\\text{water})=138.2410-40.1305=98.1105\\ \\text{g} \\Rightarrow V=\\frac{98.1105}{0.9970}=98.406\\ \\text{cm}^3=0.098406\\ \\text{L}$$",
        "$$T=24.1+273.15=297.25\\ \\text{K}$$",
        "$$M(X)=\\frac{mRT}{PV}=\\frac{0.1182\\times 0.08206\\times 297.25}{0.974\\times 0.098406}=30.08\\ \\text{g/mol}\\approx 30.1\\ \\text{g/mol}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$60.2\\ \\text{g/mol}$"
        },
        {
          "key": "b",
          "label": "$25.4\\ \\text{g/mol}$"
        },
        {
          "key": "c",
          "label": "$30.1\\ \\text{g/mol}$"
        },
        {
          "key": "d",
          "label": "$15.05\\ \\text{g/mol}$"
        }
      ],
      "correctOption": "c",
      "fundamental": true,
      "fundamentalTag": "Stoppered flask experimental molar mass"
    },
    {
      "id": "1.1-q29",
      "number": 29,
      "type": "mcq",
      "prompt": "Which of the following has the largest volume at STP: $2\\ \\text{g}$ of ${H}_{2}$, $28\\ \\text{g}$ of ${N}_{2}$, or $44\\ \\text{g}$ of $C{O}_{2}$?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(d) All gases have the same volume ($22.4\\ \\text{L}$)",
      "solutionSteps": [
        "$2\\ \\text{g}$ ${H}_{2}=1\\ \\text{mol}$; $28\\ \\text{g}$ ${N}_{2}=1\\ \\text{mol}$; $44\\ \\text{g}$ $C{O}_{2}=1\\ \\text{mol}$. Each occupies $22.4\\ \\text{L}$ at STP."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$2\\ \\text{g}$ of Hydrogen Gas"
        },
        {
          "key": "b",
          "label": "$28\\ \\text{g}$ of Nitrogen Gas"
        },
        {
          "key": "c",
          "label": "$44\\ \\text{g}$ of $C{O}_{2}$ gas"
        },
        {
          "key": "d",
          "label": "All gases have the same volume"
        }
      ],
      "correctOption": "d"
    },
    {
      "id": "1.1-q30",
      "number": 30,
      "type": "mcq",
      "prompt": "At constant temperature, if the pressure of an ideal gas is doubled, its density becomes:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(b) Double",
      "solutionSteps": [
        "$d=\\frac{PM}{RT}$. At constant $T$ and $M$, $d\\propto P$, so doubling $P$ doubles d."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Half"
        },
        {
          "key": "b",
          "label": "Double"
        },
        {
          "key": "c",
          "label": "Same"
        },
        {
          "key": "d",
          "label": "None"
        }
      ],
      "correctOption": "b"
    },
    {
      "id": "1.1-q31",
      "number": 31,
      "type": "mcq",
      "prompt": "Two flexible containers at the same $T$ and $P$ hold $14\\ \\text{g}$ of ${N}_{2}$ and $22\\ \\text{g}$ of $C{O}_{2}$ respectively. Which statement is true? ($N=14$, $C=12$, $O=16$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(a) The volume of the $C{O}_{2}$ container is the same as the volume of the ${N}_{2}$ container.",
      "solutionSteps": [
        "$n({N}_{2})=\\frac{14}{28}=0.5\\ \\text{mol}$; $n(C{O}_{2})=\\frac{22}{44}=0.5\\ \\text{mol}$. Equal moles at equal $T$ and $P$ occupy equal volumes."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "The volume of the $C{O}_{2}$ container is the same as the volume of the ${N}_{2}$ container."
        },
        {
          "key": "b",
          "label": "The number of molecules in the $C{O}_{2}$ container is greater than in the ${N}_{2}$ container."
        },
        {
          "key": "c",
          "label": "The average kinetic energy of $C{O}_{2}$ molecules is greater than that of ${N}_{2}$ molecules."
        },
        {
          "key": "d",
          "label": "The average speed of $C{O}_{2}$ molecules is greater than that of ${N}_{2}$ molecules."
        }
      ],
      "correctOption": "a",
      "fundamental": true,
      "fundamentalTag": "Equal moles & kinetic theory"
    },
    {
      "id": "1.1-q32",
      "number": 32,
      "type": "mcq",
      "prompt": "Which statement about gases is false?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(d) All gases are colorless and odorless at room temperature.",
      "solutionSteps": [
        "Some gases are colored and/or have strong odors (e.g., ${Cl}_{2}$ is greenish-yellow, $N{O}_{2}$ is reddish-brown, $N{H}_{3}$ and ${H}_{2}S$ have pungent odors)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Gases are highly compressible."
        },
        {
          "key": "b",
          "label": "Non-reacting gas mixtures are homogeneous."
        },
        {
          "key": "c",
          "label": "Gases expand spontaneously to fill the container they are placed in."
        },
        {
          "key": "d",
          "label": "All gases are colorless and odorless at room temperature."
        }
      ],
      "correctOption": "d"
    },
    {
      "id": "1.1-q33",
      "number": 33,
      "type": "mcq",
      "prompt": "${O}_{2}$ gas generated in a photosynthesis experiment is collected over water. Its volume at $22^{\\circ}\\text{C}$ and $758\\ \\text{torr}$ is $186\\ \\text{mL}$. (V.P. of water at $22^{\\circ}\\text{C}\\approx 19.8\\ \\text{torr}$.) The mass of ${O}_{2}$ obtained is:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(c) $0.238\\ \\text{g}$",
      "solutionSteps": [
        "$P({O}_{2})=758-19.8=738.2\\ \\text{torr}=0.9713\\ \\text{atm}$; $V=0.186\\ \\text{L}$; $T=295\\ \\text{K}$.",
        "$$n=\\frac{0.9713\\times 0.186}{0.082\\times 295}=0.00747\\ \\text{mol}$$",
        "$$m({O}_{2})=0.00747\\times 32=0.239 g\\approx 0.238\\ \\text{g}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$0.328\\ \\text{g}$"
        },
        {
          "key": "b",
          "label": "$0.823\\ \\text{g}$"
        },
        {
          "key": "c",
          "label": "$0.238\\ \\text{g}$"
        },
        {
          "key": "d",
          "label": "$0.388\\ \\text{g}$"
        }
      ],
      "correctOption": "c"
    },
    {
      "id": "1.1-q34",
      "number": 34,
      "type": "mcq",
      "prompt": "The pressure in kilopascals exerted by $1\\times {10}^{23}\\ \\text{molecules}$ of ${N}_{2}$ gas in a $305\\ \\text{mL}$ flask at $175^{\\circ}\\text{C}$ is:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(c) $2,030\\ \\text{kPa}$",
      "solutionSteps": [
        "$n=\\frac{1\\times {10}^{23}}{6.023\\times {10}^{23}}=0.1660\\ \\text{mol}$; $T=175+273=448\\ \\text{K}$; $V=0.305\\times {10}^{-3}\\ \\text{m}^3$.",
        "$$P=\\frac{nRT}{V}=\\frac{0.1660\\times 8.314\\times 448}{0.305\\times {10}^{-3}}=2.027\\times {10}^{6}\\ \\text{Pa}=2,027\\ \\text{kPa}\\approx 2,030\\ \\text{kPa}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$2.03\\ \\text{kPa}$"
        },
        {
          "key": "b",
          "label": "$3.02\\ \\text{kPa}$"
        },
        {
          "key": "c",
          "label": "$2,030\\ \\text{kPa}$"
        },
        {
          "key": "d",
          "label": "$3,020\\ \\text{kPa}$"
        }
      ],
      "correctOption": "c",
      "fundamental": true,
      "fundamentalTag": "Molecules to pressure in kPa"
    },
    {
      "id": "1.1-q35",
      "number": 35,
      "type": "mcq",
      "prompt": "At which temperature does the volume of an ideal gas theoretically reduce to zero?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(a) $0\\ \\text{K}$",
      "solutionSteps": [
        "From Charles's law ($V\\propto T$ in Kelvin), $V\\rightarrow 0$ as $T\\rightarrow 0\\ \\text{K}$ ($-273.15^{\\circ}\\text{C}$)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$0\\ \\text{K}$"
        },
        {
          "key": "b",
          "label": "$0^{\\circ}\\text{C}$"
        },
        {
          "key": "c",
          "label": "$273^{\\circ}\\text{C}$"
        },
        {
          "key": "d",
          "label": "$273\\ \\text{K}$"
        }
      ],
      "correctOption": "a"
    },
    {
      "id": "1.1-q36",
      "number": 36,
      "type": "multipart",
      "prompt": "Complete the following: (1) The weight of $1\\ \\text{L}$ of ${O}_{2}$ at STP is ____ g. (2) The density of ${Cl}_{2}$ gas at STP is approximately ____ $g/L$. (3) If $0.125\\ \\text{g}$ of a gas occupies $93.3\\ \\text{mL}$ at STP, its molar mass is ____ $g/mol$. (4) A $20\\ \\text{mL}$ biscuit has $\\frac{1}{4}$ empty space of $C{O}_{2}$ bubbles formed at $400^{\\circ}\\text{C}$ ($1\\ \\text{atm}$) from $NaHC{O}_{3}(s)+{H}^{+}\\rightarrow {Na}^{+}+{H}_{2}O+C{O}_{2}$; mass of $NaHC{O}_{3}=$ ____ g. ($Na=23$, $H=1$, $C=12$, $O=16$, $Cl=35.5$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(1) $1.429\\ \\text{g}$ (2) $3.17\\ \\text{g/L}$ (3) $30.0\\ \\text{g/mol}$ (4) $0.0076\\ \\text{g}$",
      "solutionSteps": [
        "(1) $n=\\frac{1}{22.4}=0.04464\\ \\text{mol} \\Rightarrow m=0.04464\\times 32=1.429\\ \\text{g}$.",
        "(2) $d=\\frac{PM}{RT}=\\frac{1\\times 71}{0.082\\times 273}=3.17\\ \\text{g/L}$.",
        "(3) $n=\\frac{0.0933}{22.4}=0.004165\\ \\text{mol} \\Rightarrow M=\\frac{0.125}{0.004165}=30.0\\ \\text{g/mol}$.",
        "(4) $V(C{O}_{2})=20\\times \\frac{1}{4}=5\\ \\text{mL}=0.005\\ \\text{L}$, $T=400+273=673\\ \\text{K}$. $n(C{O}_{2})=\\frac{1\\times 0.005}{0.082\\times 673}=9.06\\times {10}^{-5}\\ \\text{mol}$. $m(NaHC{O}_{3})=9.06\\times {10}^{-5}\\times 84=0.00761\\ \\text{g}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "p1",
          "label": "(1) Weight of $1\\ \\text{L}$ of $\\text{O}_2$ at STP",
          "unit": "g",
          "inputType": "numeric",
          "accepted": [
            1.429,
            1.4286
          ],
          "tolerance": 0.02
        },
        {
          "id": "p2",
          "label": "(2) Density of $\\text{Cl}_2$ at STP",
          "unit": "g/L",
          "inputType": "numeric",
          "accepted": [
            3.17
          ],
          "tolerance": 0.02
        },
        {
          "id": "p3",
          "label": "(3) Molar mass of gas",
          "unit": "g/mol",
          "inputType": "numeric",
          "accepted": [
            30.0
          ],
          "tolerance": 0.02
        },
        {
          "id": "p4",
          "label": "(4) Mass of $\\text{NaHCO}_3$",
          "unit": "g",
          "inputType": "numeric",
          "accepted": [
            0.0076,
            0.00761
          ],
          "tolerance": 0.02
        }
      ],
      "fundamental": true,
      "fundamentalTag": "STP density & biscuit stoichiometry"
    },
    {
      "id": "1.1-q37",
      "number": 37,
      "type": "mcq",
      "prompt": "The volume of a sample of nitrogen is $6.00\\text{ L}$ at $35^{\\circ}\\text{C}$ and $740\\text{ torr}$. What volume will it occupy at STP?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$6.59\\text{ L}$"
        },
        {
          "key": "b",
          "label": "$5.46\\text{ L}$"
        },
        {
          "key": "c",
          "label": "$6.95\\text{ L}$"
        },
        {
          "key": "d",
          "label": "$5.67\\text{ L}$"
        },
        {
          "key": "e",
          "label": "$5.18\\text{ L}$"
        }
      ],
      "correctOption": "e",
      "answerSummary": "(e) $5.18\\text{ L}$",
      "solutionSteps": [
        "Source: chemistry week 1 engineed.pdf (p. 1, Q5).",
        "Use the combined gas law: $\\frac{P_1 V_1}{T_1} = \\frac{P_2 V_2}{T_2}$.",
        "$T_1 = 35 + 273 = 308\\text{ K}$, $T_2 = 273\\text{ K}$, $P_2 = 760\\text{ torr}$.",
        "$V_2 = 6.00 \\times \\frac{740}{760} \\times \\frac{273}{308} = 5.18\\text{ L}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "1.1-q38",
      "number": 38,
      "type": "mcq",
      "prompt": "How many molecules of $\\text{N}_2$ gas can be present in a $2.5\\text{ L}$ flask at $50^{\\circ}\\text{C}$ and $650\\text{ mmHg}$?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$2.1 \\times 10^{-23}$ molecules"
        },
        {
          "key": "b",
          "label": "$4.9 \\times 10^{22}$ molecules"
        },
        {
          "key": "c",
          "label": "$3.6 \\times 10^{25}$ molecules"
        },
        {
          "key": "d",
          "label": "$3.1 \\times 10^{22}$ molecules"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) $4.9 \\times 10^{22}$ molecules",
      "solutionSteps": [
        "Source: chemistry week 1 engineed.pdf (p. 5, Q1).",
        "$P = \\frac{650}{760} = 0.8553\\text{ atm}$, $T = 50 + 273 = 323\\text{ K}$.",
        "$n = \\frac{PV}{RT} = \\frac{0.8553 \\times 2.5}{0.082 \\times 323} = 0.0807\\text{ mol}$.",
        "$N = n \\times N_A = 0.0807 \\times 6.023 \\times 10^{23} = 4.86 \\times 10^{22} \\approx 4.9 \\times 10^{22}$ molecules."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "1.1-q39",
      "number": 39,
      "type": "mcq",
      "prompt": "Four different gases occupy four different containers of equal volumes ($50\\text{ L}$ each) at $25^{\\circ}\\text{C}$ and $15\\text{ atm}$. Which gas will have the largest mass?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$\\text{CO}_2$"
        },
        {
          "key": "b",
          "label": "$\\text{O}_2$"
        },
        {
          "key": "c",
          "label": "$\\text{H}_2$"
        },
        {
          "key": "d",
          "label": "$\\text{N}_2$"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) $\\text{CO}_2$",
      "solutionSteps": [
        "Source: m 1.pdf (p. 35, Sec 1 Q1).",
        "At equal $P$, $V$, and $T$, all four containers hold the same number of moles $n = \\frac{PV}{RT}$.",
        "Since $m = n \\times M$, the gas with the largest molar mass ($\\text{CO}_2$: $44\\text{ g/mol}$) has the largest mass."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "1.1-q40",
      "number": 40,
      "type": "mcq",
      "prompt": "One way to increase the gas pressure in a container is to:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "decrease temperature"
        },
        {
          "key": "b",
          "label": "increase volume"
        },
        {
          "key": "c",
          "label": "increase number of moles"
        },
        {
          "key": "d",
          "label": "change its universal gas constant"
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) increase number of moles",
      "solutionSteps": [
        "Source: m 1.pdf (p. 35, Sec 1 Q2).",
        "From $P = \\frac{nRT}{V}$, pressure is directly proportional to $n$ and $T$ and inversely proportional to $V$ ($R$ is constant)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "1.1-q41",
      "number": 41,
      "type": "mcq",
      "prompt": "What volume of oxygen ($\\text{L}$) at $0^{\\circ}\\text{C}$ and $1.00\\text{ atm}$ contains the same number of moles as $0.5\\text{ L}$ of nitrogen measured at $27^{\\circ}\\text{C}$ and $1.5\\text{ atm}$?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$0.37$"
        },
        {
          "key": "b",
          "label": "$0.46$"
        },
        {
          "key": "c",
          "label": "$0.68$"
        },
        {
          "key": "d",
          "label": "$0.82$"
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) $0.68\\text{ L}$",
      "solutionSteps": [
        "Source: m 1.pdf (p. 35, Sec 1 Q3).",
        "Equal $n$ gives $\\frac{P_1 V_1}{T_1} = \\frac{P_2 V_2}{T_2}$.",
        "$V_2 = \\frac{1.5 \\times 0.5 \\times 273}{300 \\times 1.00} = 0.6825\\text{ L} \\approx 0.68\\text{ L}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "1.1-q42",
      "number": 42,
      "type": "mcq",
      "prompt": "A sample of a gas occupies $1.40 \\times 10^3\\text{ mL}$ at $25^{\\circ}\\text{C}$ and $760\\text{ mmHg}$. What volume will it occupy at the same temperature and $380\\text{ mmHg}$?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$2{,}800\\text{ mL}$"
        },
        {
          "key": "b",
          "label": "$2{,}100\\text{ mL}$"
        },
        {
          "key": "c",
          "label": "$1{,}400\\text{ mL}$"
        },
        {
          "key": "d",
          "label": "$1{,}050\\text{ mL}$"
        },
        {
          "key": "e",
          "label": "$700\\text{ mL}$"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) $2{,}800\\text{ mL}$",
      "solutionSteps": [
        "Source: m 1.pdf (p. 35, Sec 1 Q6).",
        "By Boyle's law at constant $T$: $V_2 = V_1 \\frac{P_1}{P_2} = 1{,}400 \\times \\frac{760}{380} = 2{,}800\\text{ mL}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "1.1-q43",
      "number": 43,
      "type": "mcq",
      "prompt": "A sample of nitrogen gas has a volume of $32.4\\text{ L}$ at $20^{\\circ}\\text{C}$. The gas is heated to $220^{\\circ}\\text{C}$ at constant pressure. What is the final volume of nitrogen?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$2.94\\text{ L}$"
        },
        {
          "key": "b",
          "label": "$19.3\\text{ L}$"
        },
        {
          "key": "c",
          "label": "$31.4\\text{ L}$"
        },
        {
          "key": "d",
          "label": "$54.5\\text{ L}$"
        },
        {
          "key": "e",
          "label": "$356\\text{ L}$"
        }
      ],
      "correctOption": "d",
      "answerSummary": "(d) $54.5\\text{ L}$",
      "solutionSteps": [
        "Source: m 1.pdf (p. 35, Sec 1 Q7).",
        "By Charles's law at constant $P$: $T_1 = 293\\text{ K}$, $T_2 = 493\\text{ K}$.",
        "$V_2 = 32.4 \\times \\frac{493}{293} = 54.52\\text{ L} \\approx 54.5\\text{ L}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "1.1-q44",
      "number": 44,
      "type": "mcq",
      "prompt": "If $30.0\\text{ L}$ of oxygen are cooled from $200^{\\circ}\\text{C}$ to $1^{\\circ}\\text{C}$ at constant pressure, what is the new volume of oxygen?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$0.150\\text{ L}$"
        },
        {
          "key": "b",
          "label": "$17.4\\text{ L}$"
        },
        {
          "key": "c",
          "label": "$23.0\\text{ L}$"
        },
        {
          "key": "d",
          "label": "$51.8\\text{ L}$"
        },
        {
          "key": "e",
          "label": "$6.00 \\times 10^3\\text{ L}$"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) $17.4\\text{ L}$",
      "solutionSteps": [
        "Source: m 1.pdf (p. 35, Sec 1 Q8).",
        "$T_1 = 473\\text{ K}$, $T_2 = 274\\text{ K}$.",
        "$V_2 = 30.0 \\times \\frac{274}{473} = 17.38\\text{ L} \\approx 17.4\\text{ L}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "1.1-q45",
      "number": 45,
      "type": "mcq",
      "prompt": "A sample of $\\text{N}_2$ gas occupies $2.40\\text{ L}$ at $20^{\\circ}\\text{C}$. If the container can expand at constant pressure, at what temperature will the $\\text{N}_2$ occupy $4.80\\text{ L}$?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$10^{\\circ}\\text{C}$"
        },
        {
          "key": "b",
          "label": "$40^{\\circ}\\text{C}$"
        },
        {
          "key": "c",
          "label": "$146^{\\circ}\\text{C}$"
        },
        {
          "key": "d",
          "label": "$313^{\\circ}\\text{C}$"
        },
        {
          "key": "e",
          "label": "$685^{\\circ}\\text{C}$"
        }
      ],
      "correctOption": "d",
      "answerSummary": "(d) $313^{\\circ}\\text{C}$",
      "solutionSteps": [
        "Source: m 1.pdf (p. 35, Sec 1 Q9).",
        "Volume doubles at constant $P$, so Kelvin temperature doubles: $T_2 = 2 \\times 293 = 586\\text{ K}$.",
        "$T_2(^{\\circ}\\text{C}) = 586 - 273 = 313^{\\circ}\\text{C}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fundamental": true,
      "fundamentalTag": "Charles law Kelvin trap"
    },
    {
      "id": "1.1-q46",
      "number": 46,
      "type": "mcq",
      "prompt": "The gas pressure in an aerosol can is $1.8\\text{ atm}$ at $25^{\\circ}\\text{C}$. If the gas behaves ideally, what pressure would develop if it were heated to $475^{\\circ}\\text{C}$ at constant volume?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$0.095\\text{ atm}$"
        },
        {
          "key": "b",
          "label": "$0.717\\text{ atm}$"
        },
        {
          "key": "c",
          "label": "$3.26\\text{ atm}$"
        },
        {
          "key": "d",
          "label": "$4.52\\text{ atm}$"
        },
        {
          "key": "e",
          "label": "$34.2\\text{ atm}$"
        }
      ],
      "correctOption": "d",
      "answerSummary": "(d) $4.52\\text{ atm}$",
      "solutionSteps": [
        "Source: m 1.pdf (p. 35, Sec 1 Q10).",
        "By Gay-Lussac's law: $T_1 = 298\\text{ K}$, $T_2 = 748\\text{ K}$.",
        "$P_2 = 1.8 \\times \\frac{748}{298} = 4.52\\text{ atm}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "1.1-q47",
      "number": 47,
      "type": "mcq",
      "prompt": "$0.820\\text{ mol}$ of hydrogen gas has a volume of $2.00\\text{ L}$ at a certain $T$ and $P$. What is the volume of $0.125\\text{ mol}$ of this gas at the same $T$ and $P$?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$0.0512\\text{ L}$"
        },
        {
          "key": "b",
          "label": "$0.250\\text{ L}$"
        },
        {
          "key": "c",
          "label": "$0.305\\text{ L}$"
        },
        {
          "key": "d",
          "label": "$4.01\\text{ L}$"
        },
        {
          "key": "e",
          "label": "$19.5\\text{ L}$"
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) $0.305\\text{ L}$",
      "solutionSteps": [
        "Source: m 1.pdf (p. 35, Sec 1 Q13).",
        "By Avogadro's law: $V_2 = V_1 \\frac{n_2}{n_1} = 2.00 \\times \\frac{0.125}{0.820} = 0.305\\text{ L}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "1.1-q48",
      "number": 48,
      "type": "mcq",
      "prompt": "Calculate the volume occupied by $35.2\\text{ g}$ of methane gas ($\\text{CH}_4$) at $25^{\\circ}\\text{C}$ and $1.0\\text{ atm}$. ($R = 0.0821\\text{ L}\\cdot\\text{atm}/(\\text{K}\\cdot\\text{mol})$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$0.0186\\text{ L}$"
        },
        {
          "key": "b",
          "label": "$4.5\\text{ L}$"
        },
        {
          "key": "c",
          "label": "$11.2\\text{ L}$"
        },
        {
          "key": "d",
          "label": "$49.2\\text{ L}$"
        },
        {
          "key": "e",
          "label": "$53.7\\text{ L}$"
        }
      ],
      "correctOption": "e",
      "answerSummary": "(e) $53.7\\text{ L}$",
      "solutionSteps": [
        "Source: m 1.pdf (p. 35, Sec 1 Q14).",
        "$n = \\frac{35.2}{16} = 2.20\\text{ mol}$, $T = 298\\text{ K}$.",
        "$V = \\frac{nRT}{P} = \\frac{2.20 \\times 0.0821 \\times 298}{1.0} = 53.8\\text{ L} \\approx 53.7\\text{ L}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "1.1-q49",
      "number": 49,
      "type": "mcq",
      "prompt": "Calculate the mass, in grams, of $2.74\\text{ L}$ of $\\text{CO}$ gas measured at $33^{\\circ}\\text{C}$ and $945\\text{ mmHg}$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$0.263\\text{ g}$"
        },
        {
          "key": "b",
          "label": "$2.46\\text{ g}$"
        },
        {
          "key": "c",
          "label": "$3.80\\text{ g}$"
        },
        {
          "key": "d",
          "label": "$35.2\\text{ g}$"
        },
        {
          "key": "e",
          "label": "$206\\text{ g}$"
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) $3.80\\text{ g}$",
      "solutionSteps": [
        "Source: m 1.pdf (p. 35, Sec 1 Q15).",
        "$P = \\frac{945}{760} = 1.243\\text{ atm}$, $T = 306\\text{ K}$, $M(\\text{CO}) = 28\\text{ g/mol}$.",
        "$n = \\frac{1.243 \\times 2.74}{0.082 \\times 306} = 0.1358\\text{ mol} \\Rightarrow m = 0.1358 \\times 28 = 3.80\\text{ g}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "1.1-q50",
      "number": 50,
      "type": "mcq",
      "prompt": "Calculate the density, in $\\text{g/L}$, of $\\text{CO}_2$ gas at $27^{\\circ}\\text{C}$ and $0.50\\text{ atm}$ pressure.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$0.89\\text{ g/L}$"
        },
        {
          "key": "b",
          "label": "$1.12\\text{ g/L}$"
        },
        {
          "key": "c",
          "label": "$9.93\\text{ g/L}$"
        },
        {
          "key": "d",
          "label": "$46.0\\text{ g/L}$"
        },
        {
          "key": "e",
          "label": "$2.17\\text{ kg/L}$"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) $0.89\\text{ g/L}$",
      "solutionSteps": [
        "Source: m 1.pdf (p. 35, Sec 1 Q16).",
        "$d = \\frac{PM}{RT} = \\frac{0.50 \\times 44}{0.082 \\times 300} = 0.894\\text{ g/L} \\approx 0.89\\text{ g/L}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "1.1-q51",
      "number": 51,
      "type": "mcq",
      "prompt": "Which of the following gases will have the greatest density at the same specified temperature and pressure? ($\\text{Cl}=35.5$, $\\text{F}=19$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$\\text{H}_2$"
        },
        {
          "key": "b",
          "label": "$\\text{CClF}_3$"
        },
        {
          "key": "c",
          "label": "$\\text{CO}_2$"
        },
        {
          "key": "d",
          "label": "$\\text{C}_2\\text{H}_6$"
        },
        {
          "key": "e",
          "label": "$\\text{CF}_4$"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) $\\text{CClF}_3$",
      "solutionSteps": [
        "Source: m 1.pdf (p. 35, Sec 1 Q17).",
        "Since $d = \\frac{PM}{RT}$, at equal $T$ and $P$ density is proportional to molar mass $M$.",
        "$M(\\text{CClF}_3) = 12 + 35.5 + 3(19) = 104.5\\text{ g/mol}$, which is the largest ($\\text{CF}_4 = 88$, $\\text{CO}_2 = 44$, $\\text{C}_2\\text{H}_6 = 30$, $\\text{H}_2 = 2$)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "1.1-q52",
      "number": 52,
      "type": "mcq",
      "prompt": "Determine the molar mass of Freon-11 gas if a sample weighing $0.597\\text{ g}$ occupies $100\\text{ cm}^3$ at $95^{\\circ}\\text{C}$ and $1{,}000\\text{ mmHg}$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$0.19\\text{ g/mol}$"
        },
        {
          "key": "b",
          "label": "$35.3\\text{ g/mol}$"
        },
        {
          "key": "c",
          "label": "$70.9\\text{ g/mol}$"
        },
        {
          "key": "d",
          "label": "$137\\text{ g/mol}$"
        },
        {
          "key": "e",
          "label": "$384\\text{ g/mol}$"
        }
      ],
      "correctOption": "d",
      "answerSummary": "(d) $137\\text{ g/mol}$",
      "solutionSteps": [
        "Source: m 1.pdf (p. 35, Sec 1 Q18).",
        "$V = 0.100\\text{ L}$, $P = \\frac{1000}{760} = 1.316\\text{ atm}$, $T = 368\\text{ K}$.",
        "$M = \\frac{mRT}{PV} = \\frac{0.597 \\times 0.082 \\times 368}{1.316 \\times 0.100} = 136.9\\text{ g/mol} \\approx 137\\text{ g/mol}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "1.1-q53",
      "number": 53,
      "type": "mcq",
      "prompt": "A sample of hydrogen gas was collected over water at $21^{\\circ}\\text{C}$ and $685\\text{ mmHg}$ in a $7.80\\text{ L}$ container. Calculate the mass of $\\text{H}_2(g)$ collected. (Vapour pressure of water $= 18.6\\text{ mmHg}$ at $21^{\\circ}\\text{C}$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$0.283\\text{ g}$"
        },
        {
          "key": "b",
          "label": "$0.572\\text{ g}$"
        },
        {
          "key": "c",
          "label": "$0.589\\text{ g}$"
        },
        {
          "key": "d",
          "label": "$7.14\\text{ g}$"
        },
        {
          "key": "e",
          "label": "$435\\text{ g}$"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) $0.572\\text{ g}$",
      "solutionSteps": [
        "Source: m 1.pdf (p. 35, Sec 1 Q20).",
        "$P(\\text{H}_2) = 685 - 18.6 = 666.4\\text{ mmHg} = 0.8768\\text{ atm}$, $T = 294\\text{ K}$.",
        "$n = \\frac{0.8768 \\times 7.80}{0.082 \\times 294} = 0.2837\\text{ mol} \\Rightarrow m = 0.2837 \\times 2 = 0.567\\text{ g} \\approx 0.572\\text{ g}$ (with $M = 2.016$)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "1.1-q54",
      "number": 54,
      "type": "mcq",
      "prompt": "True or False: If densities of two different gases are equal, the gases must be at the same $T$ and $P$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "True"
        },
        {
          "key": "b",
          "label": "False"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) False",
      "solutionSteps": [
        "Source: m 1.pdf (p. 36, Sec 2 T/F #1).",
        "$d = \\frac{PM}{RT}$. Different gases have different molar masses $M$, so they can share the same density at different $T$ and $P$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "1.1-q55",
      "number": 55,
      "type": "mcq",
      "prompt": "True or False: At standard conditions (STP), the volume of $1\\text{ kgmol}$ of an ideal gas equals $22{,}400\\text{ L}$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "True"
        },
        {
          "key": "b",
          "label": "False"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) True",
      "solutionSteps": [
        "Source: m 1.pdf (p. 36, Sec 2 T/F #4).",
        "$1\\text{ kgmol} = 1{,}000\\text{ mol}$, and at STP each mole occupies $22.4\\text{ L}$, giving $22{,}400\\text{ L}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fundamental": true,
      "fundamentalTag": "Kilogram-mole volume at STP"
    },
    {
      "id": "1.1-q56",
      "number": 56,
      "type": "mcq",
      "prompt": "True or False: The total pressure of a mixture of ideal gases is equal to the partial pressure of any individual gas in the mixture.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "True"
        },
        {
          "key": "b",
          "label": "False"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) False",
      "solutionSteps": [
        "Source: m 1.pdf (p. 36, Sec 2 T/F #5).",
        "By Dalton's law, $P_{\\text{total}}$ equals the sum of the partial pressures of all gases in the mixture."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "1.1-q57",
      "number": 57,
      "type": "mcq",
      "prompt": "True or False: The density of carbon at $27^{\\circ}\\text{C}$ and $1\\text{ atm}$ is equal to $0.5\\text{ g/L}$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "True"
        },
        {
          "key": "b",
          "label": "False"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) False",
      "solutionSteps": [
        "Source: m 1.pdf (p. 36, Sec 2 T/F #7).",
        "Carbon is a solid (graphite/diamond) at $27^{\\circ}\\text{C}$ and $1\\text{ atm}$, so the ideal gas density formula $d = \\frac{PM}{RT}$ does not apply."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fundamental": true,
      "fundamentalTag": "Solid-vs-gas density law trap"
    },
    {
      "id": "1.1-q58",
      "number": 58,
      "type": "mcq",
      "prompt": "True or False: The partial pressure of oxygen in atmospheric air at NTP ($1\\text{ atm}$) is approximately $0.2\\text{ atm}$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "True"
        },
        {
          "key": "b",
          "label": "False"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) True",
      "solutionSteps": [
        "Source: m 1.pdf (p. 36, Sec 2 T/F #9).",
        "Using the course air approximation ($20\\%$ $\\text{O}_2$), $P(\\text{O}_2) = 0.20 \\times 1\\text{ atm} = 0.2\\text{ atm}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "1.1-q59",
      "number": 59,
      "type": "mcq",
      "prompt": "True or False: Dalton's law is used to measure the density of a single gas at a certain temperature.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "True"
        },
        {
          "key": "b",
          "label": "False"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) False",
      "solutionSteps": [
        "Source: m 1.pdf (p. 36, Sec 2 T/F #10).",
        "Dalton's law relates partial pressures in a gas mixture ($P_t = \\sum P_i$); density of a gas comes from $d = \\frac{PM}{RT}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "1.1-q60",
      "number": 60,
      "type": "mcq",
      "prompt": "True or False: It is possible to determine the identity (type) of an unknown gas using the ideal gas law.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "True"
        },
        {
          "key": "b",
          "label": "False"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) True",
      "solutionSteps": [
        "Source: m 1.pdf (p. 36, Sec 2 T/F #11).",
        "Measuring $m$, $P$, $V$, and $T$ gives molar mass $M = \\frac{mRT}{PV}$, which identifies the gas."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "1.1-q61",
      "number": 61,
      "type": "numeric",
      "prompt": "At constant pressure, if the initial temperature of an ideal gas is $0^{\\circ}\\text{C}$ and its volume is doubled, what is the final temperature (in $^{\\circ}\\text{C}$)?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "field": {
        "label": "Final temperature",
        "unit": "°C",
        "accepted": [
          273
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      },
      "answerSummary": "$T_2 = 273^{\\circ}\\text{C}$",
      "solutionSteps": [
        "Source: m 1.pdf (p. 36, Sec 3 #4).",
        "Convert to Kelvin first: $T_1 = 0 + 273 = 273\\text{ K}$.",
        "By Charles's law ($V_2 = 2V_1$), $T_2 = 2 \\times 273 = 546\\text{ K} = 546 - 273 = 273^{\\circ}\\text{C}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "1.1-q62",
      "number": 62,
      "type": "multipart",
      "prompt": "(a) If $0.55\\ \\text{g}$ of a gas occupies $0.2\\ \\text{L}$ at $0.968\\ \\text{atm}$ and $298\\ \\text{K}$, what is the molecular mass of the gas?\n(b) Calculate the density of methane ($\\text{CH}_4$) gas in $\\text{g/L}$ at $25^{\\circ}\\text{C}$ and $0.978\\ \\text{atm}$ ($\\text{C} = 12$, $\\text{H} = 1$).",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "fields": [
        {
          "id": "molar_mass",
          "label": "(a) Molecular mass ($M$)",
          "unit": "g/mol",
          "inputType": "numeric",
          "accepted": [
            69.42,
            69.47
          ],
          "tolerance": 0.02
        },
        {
          "id": "density",
          "label": "(b) Density of $\\text{CH}_4$ ($d$)",
          "unit": "g/L",
          "inputType": "numeric",
          "accepted": [
            0.64,
            0.64
          ],
          "tolerance": 0.02
        }
      ],
      "answerSummary": "(a) $M = 69.4\\ \\text{g/mol}$; (b) $d = 0.640\\ \\text{g/L}$",
      "solutionSteps": [
        "(a) Use the ideal gas law $PV = \\frac{m}{M}RT$ rearranged for molecular mass: $M = \\frac{mRT}{PV}$.",
        "$M = \\frac{0.55 \\times 0.082 \\times 298}{0.968 \\times 0.2} = \\frac{13.44}{0.1936} = 69.42\\ \\text{g/mol}$ (using $R = 0.08206$ gives $69.47\\ \\text{g/mol}$).",
        "(b) Molar mass of $\\text{CH}_4$: $M = 12 + 4(1) = 16\\ \\text{g/mol}$; $T = 25 + 273 = 298\\ \\text{K}$.",
        "$d = \\frac{PM}{RT} = \\frac{0.978 \\times 16}{0.082 \\times 298} = \\frac{15.648}{24.436} = 0.640\\ \\text{g/L}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "1.1-q63",
      "number": 63,
      "type": "numeric",
      "prompt": "What volume of $\\text{N}_2$, measured at $98.0\\ \\text{kPa}$ and $26^{\\circ}\\text{C}$, is produced when $75.0\\ \\text{g}$ of $\\text{NaN}_3$ is decomposed?\n$$2\\,\\text{NaN}_3(s) \\xrightarrow{\\Delta} 2\\,\\text{Na}(l) + 3\\,\\text{N}_2(g)$$\n($\\text{Na} = 23$, $\\text{N} = 14$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "field": {
        "label": "Volume of $\\text{N}_2$ ($V$)",
        "unit": "L",
        "accepted": [
          43.9,
          43.87
        ],
        "tolerance": 0.02
      },
      "answerSummary": "$V = 43.9\\ \\text{L}$",
      "solutionSteps": [
        "Molar mass of $\\text{NaN}_3 = 23 + 3(14) = 65\\ \\text{g/mol}$.",
        "Moles of $\\text{NaN}_3$: $n(\\text{NaN}_3) = \\frac{75.0}{65} = 1.1538\\ \\text{mol}$.",
        "From the balanced equation ($2\\ \\text{mol NaN}_3 \\to 3\\ \\text{mol N}_2$): $n(\\text{N}_2) = \\frac{3}{2} \\times 1.1538 = 1.7308\\ \\text{mol}$.",
        "Convert conditions: $T = 26 + 273 = 299\\ \\text{K}$, and $P = \\frac{98.0\\ \\text{kPa}}{101.325\\ \\text{kPa/atm}} = 0.9672\\ \\text{atm}$ (note: the original sheet printed $98.0\\ \\text{kPa}$ with a faded 'k').",
        "$V = \\frac{nRT}{P} = \\frac{1.7308 \\times 0.082 \\times 299}{0.9672} = 43.9\\ \\text{L}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "1.1-q64",
      "number": 64,
      "type": "numeric",
      "prompt": "A student adds $4.00\\ \\text{g}$ of dry ice (solid $\\text{CO}_2$) to an empty balloon. What will be the volume of the balloon at STP after all the dry ice sublimes (converts to gaseous $\\text{CO}_2$)? ($\\text{C} = 12$, $\\text{O} = 16$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "field": {
        "label": "Volume at STP ($V$)",
        "unit": "L",
        "accepted": [
          2.04,
          2.036
        ],
        "tolerance": 0.02
      },
      "answerSummary": "$V = 2.04\\ \\text{L}$",
      "solutionSteps": [
        "Molar mass of $\\text{CO}_2 = 12 + 2(16) = 44\\ \\text{g/mol}$.",
        "Moles of $\\text{CO}_2$: $n = \\frac{4.00}{44} = 0.09091\\ \\text{mol}$.",
        "At STP ($1\\ \\text{atm}$, $273\\ \\text{K}$), $1\\ \\text{mol}$ of an ideal gas occupies $22.4\\ \\text{L}$: $V = 0.09091 \\times 22.4 = 2.04\\ \\text{L}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "1.1-q65",
      "number": 65,
      "type": "numeric",
      "prompt": "A piece of sodium metal reacts completely with water as follows:\n$$2\\,\\text{Na}(s) + 2\\,\\text{H}_2\\text{O}(l) \\rightarrow 2\\,\\text{NaOH}(aq) + \\text{H}_2(g)$$\nThe hydrogen gas generated is collected over water at $25.0^{\\circ}\\text{C}$. The volume of the gas is $246\\ \\text{mL}$ measured at $1.00\\ \\text{atm}$. Calculate the number of grams of sodium used in the reaction. (Vapor pressure of water at $25^{\\circ}\\text{C} = 0.0313\\ \\text{atm}$, $\\text{Na} = 23$.)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "field": {
        "label": "Mass of sodium ($m_{\\text{Na}}$)",
        "unit": "g",
        "accepted": [
          0.449,
          0.448
        ],
        "tolerance": 0.02
      },
      "answerSummary": "$m(\\text{Na}) = 0.449\\ \\text{g}$",
      "solutionSteps": [
        "Subtract the vapor pressure of water to obtain dry $\\text{H}_2$ pressure: $P_{\\text{H}_2} = P_{\\text{total}} - P_{\\text{H}_2\\text{O}} = 1.00 - 0.0313 = 0.9687\\ \\text{atm}$.",
        "Convert units: $V = 246\\ \\text{mL} = 0.246\\ \\text{L}$, $T = 25.0 + 273 = 298\\ \\text{K}$.",
        "Calculate moles of $\\text{H}_2$: $n(\\text{H}_2) = \\frac{P_{\\text{H}_2} V}{RT} = \\frac{0.9687 \\times 0.246}{0.082 \\times 298} = 9.752 \\times 10^{-3}\\ \\text{mol}$.",
        "From the balanced equation ($2\\ \\text{mol Na} : 1\\ \\text{mol H}_2$): $n(\\text{Na}) = 2 \\times 9.752 \\times 10^{-3} = 0.01950\\ \\text{mol}$.",
        "Mass of sodium: $m(\\text{Na}) = 0.01950 \\times 23 = 0.449\\ \\text{g}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    }
  ]
};

window.CHEM_DATA.lessons["1.2"] = {
  "id": "1.2",
  "chapter": 1,
  "chapterTitle": "Gaseous State & Work",
  "title": "Dalton's Law of Partial Pressures",
  "shortTitle": "Dalton's Law",
  "questionCount": 17,
  "explanation": {
    "overview": "When non-reacting ideal gases share the same container, each gas behaves as if the others were absent. Dalton's Law states that the total pressure is simply the sum of the individual partial pressures, and each partial pressure equals that gas's mole fraction multiplied by the total pressure.",
    "readingTime": "8 min",
    "sections": [
      {
        "type": "prose",
        "heading": "Why Partial Pressures Simply Add",
        "paragraphs": [
          "Ideal gas molecules occupy negligible volume and exert no attractive forces on one another. Consequently, when gases $A$, $B$, and $C$ are placed in the same vessel without reacting chemically, molecules of gas $A$ collide with the walls at the exact same rate they would if gas $A$ occupied the container alone at that temperature.",
          "The pressure each component would exert alone in the container is called its partial pressure ($P_A, P_B, P_C$). Because wall impacts from different gases simply add up, the total measured pressure is $P_t = P_A + P_B + P_C$."
        ]
      },
      {
        "type": "diagram",
        "src": "diagrams/image2.png",
        "caption": "Dalton's law: partial pressures add directly in a fixed volume at constant temperature."
      },
      {
        "type": "formula",
        "heading": "Dalton's Law, Mole Fraction & Proof of $P_A = X_A P_t$",
        "latex": "P_t = P_A + P_B + P_C, \\qquad X_A = \\frac{n_A}{n_t} = \\frac{P_A}{P_t}, \\qquad P_A = X_A P_t",
        "note": "Proof: If a container of volume $V$ holds gas $A$ alone, $P_A V = n_A RT$ (1). If the same container holds the full mixture, $P_t V = n_t RT$ (2). Dividing (1) by (2) cancels $V$, $R$, and $T$, yielding $\\frac{P_A}{P_t} = \\frac{n_A}{n_t} = X_A$, where $n_t = n_A + n_B + n_C$ and $X_A + X_B + X_C = 1$."
      },
      {
        "type": "table",
        "heading": "When to Use Which Dalton's Law Strategy (Decision Guide)",
        "headers": [
          "What You Are Given",
          "Best Step-by-Step Path",
          "Key Shortcut"
        ],
        "rows": [
          [
            "Masses of gases + total pressure $P_t$",
            "Find $n_i = m_i/M_i$ $\\to$ sum $n_t$ $\\to$ $X_i = n_i/n_t$ $\\to$ $P_i = X_i P_t$",
            "Last partial pressure is simply $P_t - \\sum P_{\\text{others}}$"
          ],
          [
            "Masses (or separate initial states) + container $V$ and $T$",
            "Find each $n_i$ $\\to$ sum $n_t$ $\\to$ $P_t = \\frac{n_t RT}{V}$ $\\to$ $P_i = X_i P_t$",
            "Or compute each $P_i = \\frac{n_i RT}{V}$ directly and sum for $P_t$"
          ],
          [
            "Two bulbs ($P_1, V_1$ and $P_2, V_2$) connected by a stopcock at constant $T$",
            "Apply Boyle's law to each gas expanding into $V_t = V_1 + V_2$",
            "$P_{A,\\text{final}} = \\frac{P_{A,i} V_A}{V_1 + V_2}$, $\\quad P_t = P_{A,\\text{final}} + P_{B,\\text{final}}$"
          ],
          [
            "Volume % composition (e.g., air: $80\\%\\ \\text{N}_2, 20\\%\\ \\text{O}_2$)",
            "Volume fraction equals mole fraction ($X_i$) by Avogadro's law",
            "Assume $V = 100\\ \\text{L}$ to find $n_t$, each $n_i = X_i n_t$, total mass, and $d = m_{\\text{total}}/100$"
          ],
          [
            "Decomposition producing several product gases (e.g., nitroglycerin)",
            "Find moles of reactant $\\to$ use equation ratios for each gas $n_i$ $\\to$ sum $n_t$",
            "Use $V_t = n_t RT / P_t$ and $P_i = (n_i/n_t) P_t$"
          ]
        ]
      },
      {
        "type": "traps",
        "heading": "Common Exam Traps",
        "items": [
          {
            "title": "Using mass fraction instead of mole fraction",
            "detail": "$X_A = n_A / n_t$ is strictly a ratio of moles, never grams! Equal masses of $\\text{O}_2$ ($M = 32$) and $\\text{HBr}$ ($M = 81$) do NOT give equal pressures—the lighter gas has more moles and exerts higher pressure."
          },
          {
            "title": "Forgetting that volume % equals mole % for ideal gases",
            "detail": "At constant $T$ and $P$, $V \\propto n$, so $80\\%\\ \\text{N}_2$ by volume directly means $X(\\text{N}_2) = 0.80$—you do not need to convert volume % via molar mass first."
          },
          {
            "title": "Using only one bulb's volume after opening a stopcock",
            "detail": "Once the valve opens between bulbs of volume $V_1$ and $V_2$, every gas fills the combined volume $V_t = V_1 + V_2$."
          },
          {
            "title": "Applying Dalton's law without checking for chemical reaction",
            "detail": "Dalton's law applies only to non-reacting gases. If gases react (such as $2\\text{NO} + \\text{O}_2 \\to 2\\text{NO}_2$), first determine the moles left after reaction, then compute partial pressures in the total volume."
          }
        ]
      },
      {
        "type": "example",
        "title": "Total & Partial Pressures of a Gas Mixture from Masses",
        "given": "A $5.0\\ \\text{L}$ cylinder at $27^{\\circ}\\text{C}$ contains $7.0\\ \\text{g}$ of $\\text{N}_2$ ($M = 28$) and $8.0\\ \\text{g}$ of $\\text{O}_2$ ($M = 32$). Find the total pressure and the partial pressure of each gas.",
        "steps": [
          "Convert masses to moles: $n(\\text{N}_2) = \\frac{7.0}{28} = 0.25\\ \\text{mol}$; $n(\\text{O}_2) = \\frac{8.0}{32} = 0.25\\ \\text{mol}$.",
          "Total moles: $n_t = 0.25 + 0.25 = 0.50\\ \\text{mol}$; $T = 27 + 273 = 300\\ \\text{K}$.",
          "Total pressure: $P_t = \\frac{n_t RT}{V} = \\frac{0.50 \\times 0.082 \\times 300}{5.0} = 2.46\\ \\text{atm}$.",
          "Mole fractions: $X(\\text{N}_2) = \\frac{0.25}{0.50} = 0.50$, $X(\\text{O}_2) = 0.50$.",
          "Partial pressures: $P(\\text{N}_2) = 0.50 \\times 2.46 = 1.23\\ \\text{atm}$; $P(\\text{O}_2) = 2.46 - 1.23 = 1.23\\ \\text{atm}$."
        ],
        "answer": "$P_t = 2.46\\ \\text{atm}$; $P(\\text{N}_2) = 1.23\\ \\text{atm}$, $P(\\text{O}_2) = 1.23\\ \\text{atm}$"
      },
      {
        "type": "example",
        "title": "Connected Bulbs (Stopcock Opened at Constant Temperature)",
        "given": "A $2.0\\ \\text{L}$ bulb of $\\text{He}$ at $1.5\\ \\text{atm}$ is connected via a stopcock to a $3.0\\ \\text{L}$ bulb of $\\text{N}_2$ at $2.5\\ \\text{atm}$ at constant $T$. Find each partial pressure and $P_t$ after opening the stopcock.",
        "steps": [
          "Total volume after opening: $V_t = 2.0 + 3.0 = 5.0\\ \\text{L}$.",
          "By Boyle's law for $\\text{He}$: $P(\\text{He}) = \\frac{1.5 \\times 2.0}{5.0} = 0.60\\ \\text{atm}$.",
          "By Boyle's law for $\\text{N}_2$: $P(\\text{N}_2) = \\frac{2.5 \\times 3.0}{5.0} = 1.50\\ \\text{atm}$.",
          "By Dalton's law: $P_t = 0.60 + 1.50 = 2.10\\ \\text{atm}$."
        ],
        "answer": "$P(\\text{He}) = 0.60\\ \\text{atm}$, $P(\\text{N}_2) = 1.50\\ \\text{atm}$, $P_t = 2.10\\ \\text{atm}$"
      }
    ]
  },
  "questions": [
    {
      "id": "1.2-q1",
      "number": 1,
      "type": "multipart",
      "prompt": "A mixture of $0.924\\ \\text{g}$ of ${N}_{2}O$ and $0.825\\ \\text{g}$ of $NO$ exerts a pressure of $1.32\\ \\text{atm}$. What is the partial pressure of each gas? ($N=14$, $O=16$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$P({N}_{2}O)=0.5657\\ \\text{atm}$, $P(NO)=0.7543\\ \\text{atm}$",
      "solutionSteps": [
        "$$n({N}_{2}O)=\\frac{0.924}{2\\times 14+16}=\\frac{0.924}{44}=0.021\\ \\text{mol}$$",
        "$n(NO)=\\frac{0.825}{14+16}=\\frac{0.825}{30}=0.0275\\ \\text{mol}$ (source rounds to $0.028\\ \\text{mol}$).",
        "$$X({N}_{2}O)=\\frac{0.021}{0.021+0.028}=0.4286$$",
        "$$P({N}_{2}O)=0.4286\\times 1.32=0.5657\\ \\text{atm}$$",
        "$$P(NO)={P}_{t}-P({N}_{2}O)=1.32-0.5657=0.7543\\ \\text{atm}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "p_n2o",
          "label": "Partial pressure $P(\\text{N}_2\\text{O})$",
          "unit": "atm",
          "inputType": "numeric",
          "accepted": [
            0.5657,
            0.5715
          ],
          "tolerance": 0.02
        },
        {
          "id": "p_no",
          "label": "Partial pressure $P(\\text{NO})$",
          "unit": "atm",
          "inputType": "numeric",
          "accepted": [
            0.7543,
            0.7485
          ],
          "tolerance": 0.02
        }
      ]
    },
    {
      "id": "1.2-q2",
      "number": 2,
      "type": "multipart",
      "prompt": "A volume of $0.54\\ \\text{L}$ of Ar measured at $72\\ \\text{cmHg}$ and $15^{\\circ}\\text{C}$ together with $2.32\\ \\text{g}$ of Ne (At. wt $=20$) are placed in a $2\\ \\text{L}$ flask. What will be the partial pressures of the two gases when the mixture is brought to $100^{\\circ}\\text{C}$?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$P(Ar)=0.335\\times {10}^{5}\\ \\text{Pa}$, $P(Ne)=1.799\\times {10}^{5}\\ \\text{Pa}$",
      "solutionSteps": [
        "For Ar: $V=0.54\\times {10}^{-3}\\ \\text{m}^3$, $T=15+273=288\\ \\text{K}$, $P=720\\times \\left(\\frac{101,325}{760}\\right)\\ \\text{Pa}$.",
        "$$n(Ar)=\\frac{PV}{RT}=\\frac{95,992\\times 0.54\\times {10}^{-3}}{8.314\\times 288}=0.0216\\ \\text{mol}$$",
        "For Ne: $n(Ne)=\\frac{2.32}{20}=0.116\\ \\text{mol}$. ${n}_{t}=0.0216+0.116=0.1376\\ \\text{mol}$.",
        "In $2\\ \\text{L}$ flask ($V=2\\times {10}^{-3}\\ \\text{m}^3$) at $T=373\\ \\text{K}$:",
        "$${P}_{t}={n}_{t} \\frac{RT}{V}=\\frac{0.1376\\times 8.314\\times 373}{2\\times {10}^{-3}}=2.134\\times {10}^{5}\\ \\text{Pa}$$",
        "$$X(Ar)=\\frac{0.0216}{0.1376} \\Rightarrow P(Ar)=\\left(\\frac{0.0216}{0.1376}\\right)\\times 2.134\\times {10}^{5}=0.335\\times {10}^{5}\\ \\text{Pa}$$",
        "$$P(Ne)=2.134\\times {10}^{5}-0.335\\times {10}^{5}=1.799\\times {10}^{5}\\ \\text{Pa}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "p_ar",
          "label": "Partial pressure $P(\\text{Ar})$",
          "unit": "Pa",
          "inputType": "numeric",
          "accepted": [
            33500.0,
            33560.0
          ],
          "tolerance": 0.02
        },
        {
          "id": "p_ne",
          "label": "Partial pressure $P(\\text{Ne})$",
          "unit": "Pa",
          "inputType": "numeric",
          "accepted": [
            179900.0
          ],
          "tolerance": 0.02
        }
      ],
      "fundamental": true,
      "fundamentalTag": "Mixing gases at different T/P"
    },
    {
      "id": "1.2-q3",
      "number": 3,
      "type": "numeric",
      "prompt": "The composition of air is approximately $80\\%$ ${N}_{2}$ and $20\\%$ ${O}_{2}$ by volume. Calculate the density of air at $20^{\\circ}\\text{C}$ and $1\\ \\text{atm}$ pressure. ($N=14$, $O=16$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$d(\\text{air})=1.199\\ \\text{g/L}$ ($\\approx 1.20\\ \\text{g/L}$)",
      "solutionSteps": [
        "Assume $V=100\\ \\text{L}$; $X({N}_{2})=0.8$, $X({O}_{2})=0.2$, $T=293\\ \\text{K}$, $P=1\\ \\text{atm}$.",
        "$${n}_{t}=\\frac{PV}{RT}=\\frac{1\\times 100}{0.082\\times 293}=4.162\\ \\text{mol}$$",
        "$$n({N}_{2})=0.8\\times 4.162=3.330\\ \\text{mol} \\Rightarrow m({N}_{2})=3.330\\times 28=93.23\\ \\text{g}$$",
        "$$n({O}_{2})=0.2\\times 4.162=0.832\\ \\text{mol} \\Rightarrow m({O}_{2})=0.832\\times 32=26.64\\ \\text{g}$$",
        "$$m(\\text{air})=93.23+26.64=119.87\\ \\text{g} \\Rightarrow d(\\text{air})=\\frac{119.87}{100}=1.199\\ \\text{g/L}$$",
        "(Note: source handwritten page wrote $3.008\\ \\text{mol}$ ${N}_{2}$ giving $1.188\\ \\text{g/L}$; exact calculation above gives $1.199\\ \\text{g/L}$.)"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Density of air $d$",
        "unit": "g/L",
        "accepted": [
          1.199,
          1.188,
          1.2
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      },
      "fundamental": true,
      "fundamentalTag": "Air density from composition"
    },
    {
      "id": "1.2-q4",
      "number": 4,
      "type": "multipart",
      "prompt": "The partial pressure of Ne is $0.225\\ \\text{atm}$ and of Ar is $0.750\\ \\text{atm}$ in a mixture of two gases. (1) What is the mole fraction of each gas? (2) If the mixture occupies $5.1\\ \\text{L}$ at $100^{\\circ}\\text{C}$, what is the total number of moles? (3) How many grams of each gas is present? ($Ne=20.2$, $Ar=39.9$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$X(Ne)=0.231$, $X(Ar)=0.769$; ${n}_{t}=0.163\\ \\text{mol}$; $m(Ne)=0.768\\ \\text{g}$, $m(Ar)=4.988\\ \\text{g}$",
      "solutionSteps": [
        "$${P}_{t}=0.225+0.750=0.975\\ \\text{atm}$$",
        "$X(Ne)=\\frac{0.225}{0.975}=0.231$; $X(Ar)=1-0.231=0.769$.",
        "$${n}_{t}=\\frac{{P}_{t} V}{RT}=\\frac{0.975\\times 5.1}{0.082\\times 373}=0.163\\ \\text{mol}$$",
        "$$n(Ne)=0.231\\times 0.163=0.038\\ \\text{mol} \\Rightarrow m(Ne)=0.038\\times 20.2=0.768\\ \\text{g}$$",
        "$$n(Ar)=0.163-0.038=0.125\\ \\text{mol} \\Rightarrow m(Ar)=0.125\\times 39.9=4.9875\\ \\text{g}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "x_ne",
          "label": "(1a) Mole fraction $X(\\text{Ne})$",
          "unit": "",
          "inputType": "numeric",
          "accepted": [
            0.231
          ],
          "tolerance": 0.02
        },
        {
          "id": "x_ar",
          "label": "(1b) Mole fraction $X(\\text{Ar})$",
          "unit": "",
          "inputType": "numeric",
          "accepted": [
            0.769
          ],
          "tolerance": 0.02
        },
        {
          "id": "n_t",
          "label": "(2) Total moles $n_t$",
          "unit": "mol",
          "inputType": "numeric",
          "accepted": [
            0.163,
            0.1626
          ],
          "tolerance": 0.02
        },
        {
          "id": "m_ne",
          "label": "(3a) Mass of $\\text{Ne}$",
          "unit": "g",
          "inputType": "numeric",
          "accepted": [
            0.768,
            0.758
          ],
          "tolerance": 0.02
        },
        {
          "id": "m_ar",
          "label": "(3b) Mass of $\\text{Ar}$",
          "unit": "g",
          "inputType": "numeric",
          "accepted": [
            4.988,
            4.9875,
            4.99
          ],
          "tolerance": 0.02
        }
      ],
      "fundamental": true,
      "fundamentalTag": "Reverse Dalton pressures to mass"
    },
    {
      "id": "1.2-q5",
      "number": 5,
      "type": "multipart",
      "prompt": "What is the total pressure exerted by a mixture of $4.05\\ \\text{g}$ ${N}_{2}$, $3.15\\ \\text{g}$ ${H}_{2}$, and $6.05\\ \\text{g}$ He when confined to a $6.10\\ \\text{L}$ container at $25^{\\circ}\\text{C}$? What are the partial pressures of ${H}_{2}$ and He? ($He=4$, $H=1$, $N=14$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "${P}_{t}=12.943\\ \\text{atm}$; $P({H}_{2})=6.309\\ \\text{atm}$; $P(He)=6.056\\ \\text{atm}$",
      "solutionSteps": [
        "$n({N}_{2})=\\frac{4.05}{28}=0.144\\ \\text{mol}$; $n({H}_{2})=\\frac{3.15}{2}=1.575\\ \\text{mol}$; $n(He)=\\frac{6.05}{4}=1.512\\ \\text{mol}$.",
        "$${n}_{t}=0.144+1.575+1.512=3.231\\ \\text{mol}$$",
        "$${P}_{t}=\\frac{3.231\\times 0.082\\times 298}{6.10}=12.943\\ \\text{atm}$$",
        "$$P({H}_{2})=\\left(\\frac{1.575}{3.231}\\right)\\times 12.943=6.309\\ \\text{atm}$$",
        "$$P(He)=\\left(\\frac{1.512}{3.231}\\right)\\times 12.943=6.056\\ \\text{atm}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "p_t",
          "label": "Total pressure $P_t$",
          "unit": "atm",
          "inputType": "numeric",
          "accepted": [
            12.943,
            12.95
          ],
          "tolerance": 0.02
        },
        {
          "id": "p_h2",
          "label": "Partial pressure $P(\\text{H}_2)$",
          "unit": "atm",
          "inputType": "numeric",
          "accepted": [
            6.309
          ],
          "tolerance": 0.02
        },
        {
          "id": "p_he",
          "label": "Partial pressure $P(\\text{He})$",
          "unit": "atm",
          "inputType": "numeric",
          "accepted": [
            6.056
          ],
          "tolerance": 0.02
        }
      ],
      "fundamental": true,
      "fundamentalTag": "3-gas mixture total/partial pressures"
    },
    {
      "id": "1.2-q6",
      "number": 6,
      "type": "multipart",
      "prompt": "Nitroglycerin decomposes: $4{C}_{3}{H}_{5}(N{O}_{3}{)}_{3}\\rightarrow 12C{O}_{2}+10{H}_{2}O+6{N}_{2}+{O}_{2}$. Calculate the total volume of gases when collected at $12\\ \\text{atm}$ and $25^{\\circ}\\text{C}$ from $260\\ \\text{g}$ of nitroglycerin ($M=227\\ \\text{g/mol}$), and the partial pressure of each gas.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "${V}_{t}=16.907\\ \\text{L}$; $P(C{O}_{2})=4.965$, $P({H}_{2}O)=4.137$, $P({N}_{2})=2.482$, $P({O}_{2})=0.416\\ \\text{atm}$",
      "solutionSteps": [
        "$$n(\\text{nitroglycerin})=\\frac{260}{227}=1.1454\\ \\text{mol}$$",
        "$n(C{O}_{2})=\\left(\\frac{12}{4}\\right)\\times 1.1454=3.436\\ \\text{mol}$; $n({H}_{2}O)=\\left(\\frac{10}{4}\\right)\\times 1.1454=2.863\\ \\text{mol}$.",
        "$n({N}_{2})=\\left(\\frac{6}{4}\\right)\\times 1.1454=1.718\\ \\text{mol}$; $n({O}_{2})=\\left(\\frac{1}{4}\\right)\\times 1.1454=0.286\\ \\text{mol}$.",
        "$${n}_{t}=3.436+2.863+1.718+0.286=8.303\\ \\text{mol}$$",
        "$${V}_{t}=\\frac{8.303\\times 0.082\\times 298}{12}=16.907\\ \\text{L}$$",
        "$P(C{O}_{2})=\\left(\\frac{3.436}{8.303}\\right)\\times 12=4.965\\ \\text{atm}$; $P({H}_{2}O)=\\left(\\frac{2.863}{8.303}\\right)\\times 12=4.137\\ \\text{atm}$.",
        "$P({N}_{2})=\\left(\\frac{1.718}{8.303}\\right)\\times 12=2.482\\ \\text{atm}$; $P({O}_{2})=12-(4.965+4.137+2.482)=0.416\\ \\text{atm}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "v_t",
          "label": "Total volume $V_t$",
          "unit": "L",
          "inputType": "numeric",
          "accepted": [
            16.907,
            16.91
          ],
          "tolerance": 0.02
        },
        {
          "id": "p_co2",
          "label": "$P(\\text{CO}_2)$",
          "unit": "atm",
          "inputType": "numeric",
          "accepted": [
            4.965,
            4.966
          ],
          "tolerance": 0.02
        },
        {
          "id": "p_h2o",
          "label": "$P(\\text{H}_2\\text{O})$",
          "unit": "atm",
          "inputType": "numeric",
          "accepted": [
            4.137,
            4.138
          ],
          "tolerance": 0.02
        },
        {
          "id": "p_n2",
          "label": "$P(\\text{N}_2)$",
          "unit": "atm",
          "inputType": "numeric",
          "accepted": [
            2.482,
            2.483
          ],
          "tolerance": 0.02
        },
        {
          "id": "p_o2",
          "label": "$P(\\text{O}_2)$",
          "unit": "atm",
          "inputType": "numeric",
          "accepted": [
            0.416,
            0.414
          ],
          "tolerance": 0.02
        }
      ],
      "fundamental": true,
      "fundamentalTag": "Decomposition stoichiometry + partial pressures"
    },
    {
      "id": "1.2-q7",
      "number": 7,
      "type": "multipart",
      "prompt": "A $75\\ \\text{L}$ sample of natural gas at $23.5^{\\circ}\\text{C}$ contains $C{H}_{4}$ at $505\\ \\text{Torr}$, ${C}_{2}{H}_{6}$ at $201\\ \\text{Torr}$, ${C}_{3}{H}_{8}$ at $43\\ \\text{Torr}$, and $10.5\\ \\text{g}$ of ${C}_{4}{H}_{10}$. Calculate the mole fraction of each component and the weights of $C{H}_{4}$ and ${C}_{2}{H}_{6}$. ($C=12$, $H=1$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$X(C{H}_{4})=0.636$, $X({C}_{2}{H}_{6})=0.253$, $X({C}_{3}{H}_{8})=0.054$, $X({C}_{4}{H}_{10})=0.056$; $m(C{H}_{4})=32.78\\ \\text{g}$, $m({C}_{2}{H}_{6})=24.45\\ \\text{g}$",
      "solutionSteps": [
        "$T=296.5\\ \\text{K}$; $n=\\frac{PV}{RT}$:",
        "$$n(C{H}_{4})=\\left(\\frac{505}{760}\\right)\\times \\frac{75}{0.082\\times 296.5}=2.049\\ \\text{mol}$$",
        "$$n({C}_{2}{H}_{6})=\\left(\\frac{201}{760}\\right)\\times \\frac{75}{0.082\\times 296.5}=0.815\\ \\text{mol}$$",
        "$$n({C}_{3}{H}_{8})=\\left(\\frac{43}{760}\\right)\\times \\frac{75}{0.082\\times 296.5}=0.174\\ \\text{mol}$$",
        "$$n({C}_{4}{H}_{10})=\\frac{10.5}{4\\times 12+10}=\\frac{10.5}{58}=0.181\\ \\text{mol}$$",
        "$${n}_{t}=2.049+0.815+0.174+0.181=3.219\\ \\text{mol}$$",
        "$X(C{H}_{4})=\\frac{2.049}{3.219}=0.636$; $X({C}_{2}{H}_{6})=\\frac{0.815}{3.219}=0.253$; $X({C}_{3}{H}_{8})=0.054$; $X({C}_{4}{H}_{10})=0.056$.",
        "$m(C{H}_{4})=2.049\\times 16=32.784\\ \\text{g}$; $m({C}_{2}{H}_{6})=0.815\\times 30=24.45\\ \\text{g}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "x_ch4",
          "label": "$X(\\text{CH}_4)$",
          "unit": "",
          "inputType": "numeric",
          "accepted": [
            0.636,
            0.637
          ],
          "tolerance": 0.02
        },
        {
          "id": "x_c2h6",
          "label": "$X(\\text{C}_2\\text{H}_6)$",
          "unit": "",
          "inputType": "numeric",
          "accepted": [
            0.253
          ],
          "tolerance": 0.02
        },
        {
          "id": "x_c3h8",
          "label": "$X(\\text{C}_3\\text{H}_8)$",
          "unit": "",
          "inputType": "numeric",
          "accepted": [
            0.054
          ],
          "tolerance": 0.02
        },
        {
          "id": "x_c4h10",
          "label": "$X(\\text{C}_4\\text{H}_{10})$",
          "unit": "",
          "inputType": "numeric",
          "accepted": [
            0.056
          ],
          "tolerance": 0.02
        },
        {
          "id": "m_ch4",
          "label": "Weight of $\\text{CH}_4$",
          "unit": "g",
          "inputType": "numeric",
          "accepted": [
            32.78,
            32.784
          ],
          "tolerance": 0.02
        },
        {
          "id": "m_c2h6",
          "label": "Weight of $\\text{C}_2\\text{H}_6$",
          "unit": "g",
          "inputType": "numeric",
          "accepted": [
            24.45
          ],
          "tolerance": 0.02
        }
      ]
    },
    {
      "id": "1.2-q8",
      "number": 8,
      "type": "mcq",
      "prompt": "If equal masses of ${O}_{2}(g)$ and $HBr(g)$ are in separate containers of equal volume and temperature, which statement is true? ($O=16$, $H=1$, $Br=80$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(a) The pressure in the ${O}_{2}$ container is greater than that in the $HBr$ container.",
      "solutionSteps": [
        "$n({O}_{2})=\\frac{m}{32}>n(HBr)=\\frac{m}{81}$. Since $V$ and $T$ are equal, $P\\propto n$, so $P({O}_{2})>P(HBr)$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "The pressure in the ${O}_{2}$ container is greater than that in the $HBr$ container."
        },
        {
          "key": "b",
          "label": "There are more $HBr$ molecules than ${O}_{2}$ molecules."
        },
        {
          "key": "c",
          "label": "The average velocity of ${O}_{2}$ molecules is less than that of $HBr$ molecules."
        },
        {
          "key": "d",
          "label": "The average K.E. of $HBr$ molecules is greater than that of ${O}_{2}$ molecules."
        },
        {
          "key": "e",
          "label": "The pressures of both gases are the same."
        }
      ],
      "correctOption": "a",
      "fundamental": true,
      "fundamentalTag": "Equal-mass O2 vs HBr comparison"
    },
    {
      "id": "1.2-q9",
      "number": 9,
      "type": "mcq",
      "prompt": "Three $1.0\\ \\text{L}$ flasks are completely filled with ${H}_{2}$, ${O}_{2}$, and Ne respectively at STP. Which statement is true?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(a) Each flask has the same number of gas molecules.",
      "solutionSteps": [
        "At STP, equal volumes contain equal numbers of moles (Avogadro's law), hence equal numbers of molecules."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Each flask has the same number of gas molecules."
        },
        {
          "key": "b",
          "label": "The velocity of the gas molecules is the same in each flask."
        },
        {
          "key": "c",
          "label": "The density of each gas is the same."
        },
        {
          "key": "d",
          "label": "There are twice as many ${O}_{2}$ and ${H}_{2}$ molecules as Ne."
        },
        {
          "key": "e",
          "label": "None of the above is true."
        }
      ],
      "correctOption": "a"
    },
    {
      "id": "1.2-q10",
      "number": 10,
      "type": "mcq",
      "prompt": "A mixture of $90.0\\ \\text{g}$ of $C{H}_{4}$ and $10.0\\ \\text{g}$ of Ar has a total pressure of $250\\ \\text{torr}$ at constant $T$ and $V$. The partial pressure of $C{H}_{4}$ in torr is: ($C=12$, $H=1$, $Ar=39.9$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(d) $239\\ \\text{torr}$",
      "solutionSteps": [
        "$n(C{H}_{4})=\\frac{90.0}{16}=5.625\\ \\text{mol}$; $n(Ar)=\\frac{10.0}{39.9}=0.2506\\ \\text{mol}$; ${n}_{t}=5.8756\\ \\text{mol}$.",
        "$$P(C{H}_{4})=\\left(\\frac{5.625}{5.8756}\\right)\\times 250=239.3\\ \\text{torr}\\approx 239\\ \\text{torr}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$143$"
        },
        {
          "key": "b",
          "label": "$100$"
        },
        {
          "key": "c",
          "label": "$10.7$"
        },
        {
          "key": "d",
          "label": "$239$"
        },
        {
          "key": "e",
          "label": "$26.6$"
        }
      ],
      "correctOption": "d"
    },
    {
      "id": "1.2-q11",
      "number": 11,
      "type": "mcq",
      "prompt": "Two bulbs connected by a stopcock contain He ($1.2\\ \\text{L}$, $0.63\\ \\text{atm}$) and Ne ($3.4\\ \\text{L}$, $2.8\\ \\text{atm}$) at $16^{\\circ}\\text{C}$. After the stopcock is opened at constant temperature, what are the partial pressures of He and Ne?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(a) He: $0.16\\ \\text{atm}$ and Ne: $2.07\\ \\text{atm}$",
      "solutionSteps": [
        "Total volume ${V}_{t}=1.2+3.4=4.6\\ \\text{L}$.",
        "By Boyle's law: $P(He)=\\frac{0.63\\times 1.2}{4.6}=0.164\\ \\text{atm}\\approx 0.16\\ \\text{atm}$.",
        "$$P(Ne)=\\frac{2.8\\times 3.4}{4.6}=2.07\\ \\text{atm}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "He: $0.16\\ \\text{atm}$ and Ne: $2.07\\ \\text{atm}$"
        },
        {
          "key": "b",
          "label": "He: $2.1\\ \\text{atm}$ and Ne: $0.19\\ \\text{atm}$"
        },
        {
          "key": "c",
          "label": "He: $4\\ \\text{atm}$ and Ne: $2.07\\ \\text{atm}$"
        },
        {
          "key": "d",
          "label": "He: $0.16\\ \\text{atm}$ and Ne: $0.5\\ \\text{atm}$"
        }
      ],
      "correctOption": "a",
      "fundamental": true,
      "fundamentalTag": "Stopcock two-bulb Boyle-Dalton mixing"
    },
    {
      "id": "1.2-q12",
      "number": 12,
      "type": "mcq",
      "prompt": "What is the total pressure, in atmospheres, of a $10.0\\ \\text{L}$ container that contains 10 moles of ${N}_{2}$ and 10 moles of ${O}_{2}$ at $300\\ \\text{K}$?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(b) $49.2\\ \\text{atm}$ (exam printed $49.3$ with $R=0.0821$)",
      "solutionSteps": [
        "$${n}_{t}=10+10=20\\ \\text{mol}$$",
        "$${P}_{t}={n}_{t} \\frac{RT}{V}=\\frac{20\\times 0.082\\times 300}{10}=49.2\\ \\text{atm}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$24.6\\ \\text{atm}$"
        },
        {
          "key": "b",
          "label": "$49.2\\ \\text{atm}$"
        },
        {
          "key": "c",
          "label": "$2,460\\ \\text{atm}$"
        },
        {
          "key": "d",
          "label": "$4,930\\ \\text{atm}$"
        }
      ],
      "correctOption": "b"
    },
    {
      "id": "1.2-q13",
      "number": 13,
      "type": "mcq",
      "prompt": "A container filled with fluorine gas (${F}_{2}$) and neon gas (Ne) has a total pressure of $8\\ \\text{atm}$. There are $50\\ \\text{g}$ of ${F}_{2}$ exerting a partial pressure of $5\\ \\text{atm}$. What is the mass of neon? ($F=19$, $Ne=20$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(c) $15.9\\ \\text{g}$",
      "solutionSteps": [
        "$n({F}_{2})=\\frac{50}{38}=1.316\\ \\text{mol}$. $P(Ne)=8-5=3\\ \\text{atm}$.",
        "$$\\frac{n(Ne)}{n({F}_{2})}=\\frac{P(Ne)}{P({F}_{2})}=\\frac{3}{5} \\Rightarrow n(Ne)=0.6\\times 1.316=0.7895\\ \\text{mol}$$",
        "$$m(Ne)=0.7895\\times 20=15.8 g\\approx 15.9\\ \\text{g}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$30\\ \\text{g}$"
        },
        {
          "key": "b",
          "label": "$7.6\\ \\text{g}$"
        },
        {
          "key": "c",
          "label": "$15.9\\ \\text{g}$"
        },
        {
          "key": "d",
          "label": "$26.6\\ \\text{g}$"
        }
      ],
      "correctOption": "c",
      "fundamental": true,
      "fundamentalTag": "Pressure ratio to unknown mass"
    },
    {
      "id": "1.2-q14",
      "number": 14,
      "type": "mcq",
      "prompt": "The total pressure of a gaseous mixture of $N{H}_{3}$ and ${N}_{2}$ is $1.5\\ \\text{kPa}$; after removing $N{H}_{3}$, the pressure of ${N}_{2}$ is $1.0\\ \\text{kPa}$. Assuming ideal behavior, the mole fraction (percentage) composition of the original mixture is:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(a) $\\text{67\\%}$ ${N}_{2}$, $\\text{33\\%}$ $N{H}_{3}$",
      "solutionSteps": [
        "$X({N}_{2})=\\frac{P({N}_{2})}{{P}_{t}}=\\frac{1.0}{1.5}=0.667$ ($67\\%$). $X(N{H}_{3})=1-0.667=0.333$ ($33\\%$)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$67\\%$ ${N}_{2}$, $33\\%$ $N{H}_{3}$"
        },
        {
          "key": "b",
          "label": "$50\\%$ ${N}_{2}$, $50\\%$ $N{H}_{3}$"
        },
        {
          "key": "c",
          "label": "$42\\%$ ${N}_{2}$, $58\\%$ $N{H}_{3}$"
        },
        {
          "key": "d",
          "label": "$25\\%$ ${N}_{2}$, $75\\%$ $N{H}_{3}$"
        }
      ],
      "correctOption": "a",
      "fundamental": true,
      "fundamentalTag": "Removing one gas for composition"
    },
    {
      "id": "1.2-q15",
      "number": 15,
      "type": "mcq",
      "prompt": "A mixture of three gases has a total pressure of $1,380\\ \\text{mmHg}$ at $298\\ \\text{K}$ and contains $1.27\\ \\text{mol}$ $C{O}_{2}$, $3.04\\ \\text{mol}$ $CO$, and $1.50\\ \\text{mol}$ Ar. What is the partial pressure of Ar?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(c) $356\\ \\text{mmHg}$",
      "solutionSteps": [
        "$${n}_{t}=1.27+3.04+1.50=5.81\\ \\text{mol}$$",
        "$X(Ar)=\\frac{1.50}{5.81}=0.2582$. $P(Ar)=0.2582\\times 1,380=356.3\\ \\text{mmHg}\\approx 356\\ \\text{mmHg}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$0.258\\ \\text{atm}$"
        },
        {
          "key": "b",
          "label": "$301\\ \\text{mmHg}$"
        },
        {
          "key": "c",
          "label": "$356\\ \\text{mmHg}$"
        },
        {
          "key": "d",
          "label": "$5,345\\ \\text{mmHg}$"
        },
        {
          "key": "e",
          "label": "$8,020\\ \\text{mmHg}$"
        }
      ],
      "correctOption": "c"
    },
    {
      "id": "1.2-q16",
      "number": 16,
      "type": "numeric",
      "prompt": "A mixture of neon and krypton occupies a $20\\text{ L}$ container. The partial pressure of neon is $0.4\\text{ atm}$ and the partial pressure of krypton is $1.2\\text{ atm}$. Calculate the mole fraction of neon.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "field": {
        "label": "Mole fraction of Ne",
        "unit": "",
        "accepted": [
          0.25
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      },
      "answerSummary": "$X(\\text{Ne}) = 0.25$",
      "solutionSteps": [
        "Source: m 1.pdf (p. 36, Sec 3 #2).",
        "$P_t = P(\\text{Ne}) + P(\\text{Kr}) = 0.4 + 1.2 = 1.6\\text{ atm}$.",
        "$X(\\text{Ne}) = \\frac{P(\\text{Ne})}{P_t} = \\frac{0.4}{1.6} = 0.25$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "1.2-q17",
      "number": 17,
      "type": "numeric",
      "prompt": "Assuming air contains $20\\%$ $\\text{O}_2$ at standard atmospheric pressure ($760\\text{ mmHg}$), what is the partial pressure of oxygen in air (in $\\text{mmHg}$)?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "field": {
        "label": "Partial pressure of O₂",
        "unit": "mmHg",
        "accepted": [
          152,
          159.6
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      },
      "answerSummary": "$P(\\text{O}_2) = 152\\text{ mmHg}$",
      "solutionSteps": [
        "Source: m 1.pdf (p. 36, Sec 3 #7).",
        "$P(\\text{O}_2) = X(\\text{O}_2) \\times P_t = 0.20 \\times 760 = 152\\text{ mmHg}$ (with $21\\%$ $\\text{O}_2$: $159.6\\text{ mmHg}$)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    }
  ]
};

window.CHEM_DATA.lessons["1.3"] = {
  "id": "1.3",
  "chapter": 1,
  "chapterTitle": "Gaseous State & Work",
  "title": "The Critical State & Liquefaction of Gases",
  "shortTitle": "Critical State & Liquefaction",
  "questionCount": 5,
  "explanation": {
    "overview": "Liquefying a gas requires bringing molecules close enough and slow enough for intermolecular attractions to bind them into a liquid. No amount of pressure can liquefy a gas above its critical temperature ($T_c$), so industrial liquefaction relies on Joule–Thomson throttling cooling repeated inside the Linde process.",
    "readingTime": "6 min",
    "sections": [
      {
        "type": "prose",
        "heading": "Physical Basis of Gas Liquefaction",
        "paragraphs": [
          "In a gas, molecules have high kinetic energy and move far apart; in a liquid, intermolecular attractive forces hold them closely together. Therefore, converting a gas into a liquid requires conditions that strengthen intermolecular attraction: (1) increasing pressure to push molecules closer together, and (2) decreasing temperature to reduce molecular kinetic energy.",
          "Pressure alone cannot always liquefy a gas. If the temperature is too high, thermal motion overwhelms intermolecular attractions at every pressure. You must first cool the gas down to or below its critical temperature ($T_c$), which in practice is achieved by applying the Joule–Thomson cooling effect."
        ]
      },
      {
        "type": "list",
        "heading": "Critical State Definitions",
        "items": [
          "Critical Temperature of a Gas ($T_c$): The highest temperature at which a gas can be liquefied by applying pressure. Above $T_c$, the gas cannot be liquefied no matter how high the pressure is.",
          "Critical Temperature of a Liquid ($T_c$): Equivalently, the highest temperature at which the liquid phase can exist.",
          "Critical Point ($T_c, P_c$): The highest temperature and highest pressure at which gas and liquid phases can coexist in equilibrium; beyond this point, the boundary between liquid and gas disappears.",
          "Intermolecular Strength & Ease of Liquefaction: A higher (warmer / less negative) $T_c$ indicates stronger intermolecular attractions and a greater tendency to liquefy (e.g., $\\text{O}_2$ at $-118^{\\circ}\\text{C}$ liquefies more readily than $\\text{N}_2$ at $-146^{\\circ}\\text{C}$, $\\text{H}_2$ at $-240^{\\circ}\\text{C}$, or $\\text{He}$ at $-268^{\\circ}\\text{C}$)."
        ]
      },
      {
        "type": "prose",
        "heading": "The Joule–Thomson Effect (Throttling Cooling)",
        "paragraphs": [
          "When a gas is forced through a narrow throttling valve or porous plug from a region of high pressure ($P_1$) to a region of low pressure ($P_2 < P_1$) inside a thermally insulated system, a temperature drop (cooling effect) is observed. This phenomenon is the Joule–Thomson effect.",
          "Why does the gas cool? As the gas expands to lower pressure, molecules move farther apart and must do internal work against their mutual attractive forces. Because the chamber is thermally insulated from its surroundings (no heat enters from outside, $q = 0$), the only available source of energy is the molecules' own thermal motion. Consequently, molecular kinetic energy decreases and the temperature drops ($T_2 < T_1$)."
        ]
      },
      {
        "type": "diagram",
        "src": "diagrams/image3.png",
        "caption": "Joule–Thomson effect: thermally insulated expansion through a throttling valve lowers kinetic energy and temperature."
      },
      {
        "type": "prose",
        "heading": "The Linde Process for Industrial Liquefaction",
        "paragraphs": [
          "A single expansion through a throttling valve usually does not drop the temperature all the way to $T_c$. The Linde process achieves cryogenic liquefaction by recycling the cooled gas in four continuous stages:",
          "First, a compressor pressurizes the gas to high pressure ($\\approx 200\\ \\text{atm}$). Second, the hot compressed gas passes through a cooling coil to remove the heat of compression. Third, it flows through a heat exchanger where returning cold gas pre-cools the incoming high-pressure stream. Fourth, it expands through an expansion (throttling) valve down to $1\\ \\text{atm}$, experiencing Joule–Thomson cooling. Repeating this cycle lowers the temperature step by step until $T \\le T_c$ and the gas liquefies."
        ]
      },
      {
        "type": "diagram",
        "src": "diagrams/image4.png",
        "caption": "Linde process schematic: compression ($200\\ \\text{atm}$), cooling coil, heat exchanger, and Joule–Thomson expansion valve ($1\\ \\text{atm}$)."
      },
      {
        "type": "table",
        "heading": "Concept & Decision Reference (Critical State & Liquefaction)",
        "headers": [
          "Concept / Stage",
          "Physical Role",
          "Exam Takeaway"
        ],
        "rows": [
          [
            "Basis of liquefaction",
            "Increase $P$ + decrease $T$ down to $T_c$",
            "Increases intermolecular attractive forces relative to kinetic energy"
          ],
          [
            "Temperature $T > T_c$",
            "Thermal K.E. beats all intermolecular attractions",
            "Gas CANNOT be liquefied by pressure alone"
          ],
          [
            "Higher $T_c$ (e.g. $-118^{\\circ}\\text{C}$ vs $-268^{\\circ}\\text{C}$)",
            "Stronger intermolecular forces",
            "Highest tendency (easiest) to liquefy"
          ],
          [
            "Joule–Thomson valve",
            "Insulated expansion from high $P$ to low $P$",
            "K.E. converts to overcoming attractions $\\implies$ cooling effect"
          ],
          [
            "Linde process cycle",
            "Compressor ($200\\ \\text{atm}$) $\\to$ cooling coil $\\to$ heat exchanger $\\to$ valve ($1\\ \\text{atm}$)",
            "Regenerative recycling cools gas progressively until $T \\le T_c$"
          ]
        ]
      },
      {
        "type": "traps",
        "heading": "Common Exam Traps",
        "items": [
          {
            "title": "Misreading negative critical temperatures",
            "detail": "Among $-118^{\\circ}\\text{C}$, $-146^{\\circ}\\text{C}$, $-240^{\\circ}\\text{C}$, and $-268^{\\circ}\\text{C}$, the HIGHEST temperature is $-118^{\\circ}\\text{C}$ (closest to zero), NOT $-268^{\\circ}\\text{C}$. Higher $T_c$ always means easier liquefaction."
          },
          {
            "title": "Reversing 'above' and 'below' in the definition of $T_c$",
            "detail": "$T_c$ is the temperature ABOVE which a gas cannot be liquefied (and the highest temperature AT which liquid and gas can coexist)."
          },
          {
            "title": "Forgetting thermal insulation in the Joule–Thomson effect",
            "detail": "The chamber must be thermally insulated ($q = 0$) so the gas cannot draw heat from the surroundings and must draw energy from its own kinetic energy instead."
          }
        ]
      },
      {
        "type": "example",
        "title": "Predicting Which Gases Can Be Liquefied at Room Temperature",
        "given": "Critical temperatures: $\\text{NH}_3$ ($132^{\\circ}\\text{C}$), $\\text{CO}_2$ ($31^{\\circ}\\text{C}$), $\\text{O}_2$ ($-118^{\\circ}\\text{C}$), and $\\text{He}$ ($-268^{\\circ}\\text{C}$). Which can be liquefied by pressure alone at $25^{\\circ}\\text{C}$, and which is easiest to liquefy overall?",
        "steps": [
          "A gas can be liquefied by pressure alone only if its current temperature $T \\le T_c$.",
          "At $T = 25^{\\circ}\\text{C}$: $\\text{NH}_3$ ($25 < 132$) and $\\text{CO}_2$ ($25 < 31$) are below their $T_c$, so both can be liquefied simply by compressing them.",
          "$\\text{O}_2$ ($25 > -118$) and $\\text{He}$ ($25 > -268$) are far above their $T_c$, so they must be cooled below $T_c$ (via Linde / Joule–Thomson cooling) before pressure can liquefy them.",
          "Overall ranking from easiest to hardest to liquefy follows descending $T_c$: $\\text{NH}_3 > \\text{CO}_2 > \\text{O}_2 > \\text{He}$."
        ],
        "answer": "$\\text{NH}_3$ and $\\text{CO}_2$ can be liquefied at $25^{\\circ}\\text{C}$ by pressure alone; $\\text{NH}_3$ is easiest to liquefy overall."
      }
    ]
  },
  "questions": [
    {
      "id": "1.3-q1",
      "number": 1,
      "type": "mcq",
      "prompt": "The critical point occurs at:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(a) Highest temperature and pressure at which gas and liquid can coexist.",
      "solutionSteps": [
        "Above the critical temperature Tc (and critical pressure Pc), the gas and liquid phases become indistinguishable and a gas cannot be liquefied by pressure alone."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Highest temperature and pressure at which gas and liquid can coexist."
        },
        {
          "key": "b",
          "label": "Lowest temperature and pressure at which gas and liquid can coexist."
        },
        {
          "key": "c",
          "label": "Highest temperature and lowest pressure at which gas and liquid can coexist."
        },
        {
          "key": "d",
          "label": "Lowest temperature and highest pressure at which gas and liquid can coexist."
        }
      ],
      "correctOption": "a",
      "fundamental": true,
      "fundamentalTag": "Critical point phase coexistence"
    },
    {
      "id": "1.3-q2",
      "number": 2,
      "type": "mcq",
      "prompt": "On a phase diagram, the critical temperature is:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(c) The temperature above which the gas cannot be liquefied.",
      "solutionSteps": [
        "By definition, Tc is the highest temperature at which a gas can be liquefied by applying pressure."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "The temperature required to melt a solid."
        },
        {
          "key": "b",
          "label": "The temperature at which all three states are in equilibrium."
        },
        {
          "key": "c",
          "label": "The temperature above which the gas cannot be liquefied."
        },
        {
          "key": "d",
          "label": "The temperature below which the gas cannot be liquefied."
        }
      ],
      "correctOption": "c",
      "fundamental": true,
      "fundamentalTag": "Critical temperature definition"
    },
    {
      "id": "1.3-q3",
      "number": 3,
      "type": "mcq",
      "prompt": "Which gas has the highest tendency to liquefy given their critical temperatures?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(a) ${O}_{2}$ with Tc $=-118^{\\circ}\\text{C}$",
      "solutionSteps": [
        "The higher the critical temperature Tc, the stronger the intermolecular forces and the easier the gas is to liquefy ($-118^{\\circ}\\text{C}$ is the highest)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "${O}_{2}$ with Tc $=-118^{\\circ}\\text{C}$"
        },
        {
          "key": "b",
          "label": "${H}_{2}$ with Tc $=-240^{\\circ}\\text{C}$"
        },
        {
          "key": "c",
          "label": "${N}_{2}$ with Tc $=-146^{\\circ}\\text{C}$"
        },
        {
          "key": "d",
          "label": "He with Tc $=-268^{\\circ}\\text{C}$"
        }
      ],
      "correctOption": "a",
      "fundamental": true,
      "fundamentalTag": "Comparing Tc for liquefaction"
    },
    {
      "id": "1.3-q4",
      "number": 4,
      "type": "mcq",
      "prompt": "Seema visited a natural gas compression unit and found that the gas can be liquefied under specific conditions of temperature and pressure. While sharing her experience with friends, she got confused. Help her identify the correct set of conditions:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Temperature below freezing point, high pressure"
        },
        {
          "key": "b",
          "label": "Temperature above critical point, high pressure"
        },
        {
          "key": "c",
          "label": "Temperature below inversion point, low pressure"
        },
        {
          "key": "d",
          "label": "Temperature below critical point, high pressure"
        }
      ],
      "correctOption": "d",
      "answerSummary": "(d) Temperature below critical point, high pressure",
      "solutionSteps": [
        "A gas can only be liquefied by compression when its temperature is cooled below its critical temperature ($T < T_c$).",
        "Once $T < T_c$, applying high pressure brings molecules close enough for intermolecular attractions to condense the gas into a liquid.",
        "Above $T_c$ (option b), no amount of pressure can liquefy the gas; low pressure (option c) favors the vapor phase."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "1.3-q5",
      "number": 5,
      "type": "mcq",
      "fundamental": true,
      "fundamentalTag": "Liquefaction from numerical Tc & Pc",
      "prompt": "The critical temperature and pressure of a gas are $340\\ \\text{K}$ and $42\\ \\text{atm}$, respectively. The gas can be liquefied at:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$340\\ \\text{K}$ and $45\\ \\text{atm}$"
        },
        {
          "key": "b",
          "label": "$340\\ \\text{K}$ and $40\\ \\text{atm}$"
        },
        {
          "key": "c",
          "label": "$350\\ \\text{K}$ and $100\\ \\text{atm}$"
        },
        {
          "key": "d",
          "label": "$320\\ \\text{K}$ and $42\\ \\text{atm}$"
        }
      ],
      "correctOption": "d",
      "answerSummary": "(d) $320\\ \\text{K}$ and $42\\ \\text{atm}$",
      "solutionSteps": [
        "To condense a gas into a distinct liquid phase, the temperature must be below the critical temperature ($T < T_c = 340\\ \\text{K}$) and the pressure must be at least the vapor pressure at that temperature.",
        "At $350\\ \\text{K}$ (option c), $T > T_c$, so liquefaction is impossible at any pressure.",
        "At $340\\ \\text{K}$ and $40\\ \\text{atm}$ (option b), $P < P_c$ at $T_c$, so it remains a gas. At $340\\ \\text{K}$ and $45\\ \\text{atm}$ (option a), $T = T_c$ and $P > P_c$ places it at the supercritical boundary rather than a distinct liquid.",
        "At $320\\ \\text{K}$ ($< 340\\ \\text{K}$), the vapor pressure is lower than $P_c = 42\\ \\text{atm}$, so applying $42\\ \\text{atm}$ clearly liquefies the gas — option (d)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    }
  ]
};

window.CHEM_DATA.lessons["1.4"] = {
  "id": "1.4",
  "chapter": 1,
  "chapterTitle": "Gaseous State & Work",
  "title": "Reversible & Irreversible Work",
  "shortTitle": "Reversible & Irreversible Work",
  "questionCount": 26,
  "explanation": {
    "overview": "When a gas expands or is compressed against an external pressure, it exchanges mechanical pressure–volume work ($W = P\\,\\Delta V$). Because work equals the area under the process path on a $P$–$V$ diagram, a gradual reversible expansion yields the maximum possible work while a sudden single-step irreversible expansion yields the minimum work—and the reverse holds when compressing a gas.",
    "readingTime": "12 min",
    "sections": [
      {
        "type": "prose",
        "heading": "Physical Intuition & Proof of $W = P \\cdot \\Delta V$",
        "paragraphs": [
          "In mechanics, work is force times displacement: $W = F \\cdot \\Delta h$. Picture a gas trapped inside a cylinder of cross-sectional area $A$ beneath a movable piston. When the gas expands from height $h_1$ to height $h_2$, the volume change is $\\Delta V = V_2 - V_1 = A h_2 - A h_1 = A(h_2 - h_1) = A \\cdot \\Delta h$.",
          "Since pressure is force per unit area ($P = F/A$), multiplying both sides of $\\Delta V = A \\cdot \\Delta h$ by $P$ gives $P \\cdot \\Delta V = (F/A)(A \\cdot \\Delta h) = F \\cdot \\Delta h = W$. For a single sudden change against a constant final external pressure $P_f$, the work done is therefore $W = P_f \\cdot \\Delta V$."
        ]
      },
      {
        "type": "diagram",
        "src": "diagrams/image5.png",
        "caption": "Piston–cylinder expansion showing $\\Delta V = A \\cdot \\Delta h$ and $W = P \\cdot \\Delta V = F \\cdot \\Delta h$."
      },
      {
        "type": "prose",
        "heading": "Why More Steps Yield More Expansion Work",
        "paragraphs": [
          "Suppose an ideal gas expands isothermally from $P_1 = 1{,}000\\ \\text{kPa}, V_1 = 1\\ \\text{dm}^3$ to $P_2 = 100\\ \\text{kPa}, V_2 = 10\\ \\text{dm}^3$. If we drop the external pressure suddenly in one step to $100\\ \\text{kPa}$, the work is $W = 100(10 - 1) = 900\\ \\text{J}$.",
          "Now do the exact same expansion in two steps: first drop $P$ from $1{,}000\\ \\text{kPa}$ to $500\\ \\text{kPa}$ (by Boyle's law, $V$ expands from $1$ to $2\\ \\text{dm}^3$), giving $W_1 = 500(2 - 1) = 500\\ \\text{J}$; then drop $P$ from $500\\ \\text{kPa}$ to $100\\ \\text{kPa}$ ($V$ expands from $2$ to $10\\ \\text{dm}^3$), giving $W_2 = 100(10 - 2) = 800\\ \\text{J}$. Total work jumps to $W_T = 500 + 800 = 1{,}300\\ \\text{J}$! As the number of steps increases, the shaded area under the $P$–$V$ path grows—reaching its absolute maximum in the limit of infinite infinitesimal steps (a reversible expansion)."
        ]
      },
      {
        "type": "diagram",
        "src": "diagrams/image6.png",
        "caption": "Single-step ($900\\ \\text{J}$) vs. two-step ($1{,}300\\ \\text{J}$) expansion work comparison on a $P$–$V$ plot."
      },
      {
        "type": "formula",
        "heading": "Derivations of Reversible ($W_{\\text{rev}}$) & Irreversible ($W_{\\text{irr}}$) Work",
        "latex": "W_{\\text{rev}} = \\int_{V_1}^{V_2} P\\,dV = nRT\\ln\\left(\\frac{V_2}{V_1}\\right) = 2.3\\,nRT\\log\\left(\\frac{V_2}{V_1}\\right) = 2.3\\,nRT\\log\\left(\\frac{P_1}{P_2}\\right)",
        "note": "For reversible isothermal expansion, $P = nRT/V$ varies continuously, so integrating $dW = nRT\\,dV/V$ gives $nRT\\ln(V_2/V_1) = 2.3\\,nRT\\log(V_2/V_1)$ (and since $V \\propto 1/P$, $V_2/V_1 = P_1/P_2$). For single-step irreversible expansion, $W_{\\text{irr}} = P_f(V_f - V_i) = P_f\\left(\\frac{nRT}{P_f} - \\frac{nRT}{P_i}\\right) = nRT\\left(1 - \\frac{P_f}{P_i}\\right)$."
      },
      {
        "type": "table",
        "heading": "Comparison: Reversible vs. Irreversible Work",
        "headers": [
          "Property",
          "Reversible Work ($W_{\\text{rev}}$)",
          "Irreversible Work ($W_{\\text{irr}}$)"
        ],
        "rows": [
          [
            "Pressure change",
            "Increases or decreases gradually",
            "Increases or decreases suddenly"
          ],
          [
            "Number of steps",
            "Infinite small steps (variable $P$)",
            "Single step (constant external $P_f$)"
          ],
          [
            "$P$–$V$ diagram shape",
            "Smooth curved isotherm ($A \\to B$)",
            "Stepped L-shaped path ($A \\to C \\to B$)"
          ],
          [
            "Magnitude (Extrema)",
            "Max work in expansion; Min work required in compression",
            "Min work in expansion"
          ],
          [
            "Formula (Joules with $R = 8.314$)",
            "$W_{\\text{rev}} = 2.3\\,nRT\\log\\left(\\frac{V_2}{V_1}\\right) = 2.3\\,nRT\\log\\left(\\frac{P_1}{P_2}\\right)$",
            "$W_{\\text{irr}} = P_f(V_f - V_i) = nRT\\left(1 - \\frac{P_f}{P_i}\\right)$"
          ]
        ]
      },
      {
        "type": "diagram",
        "src": "diagrams/image7.png",
        "caption": "P–V indicator diagrams for reversible (left, smooth curve = max area) and irreversible (right, sudden drop = rectangular area) isothermal expansion."
      },
      {
        "type": "table",
        "heading": "When to Use Which Work Formula (Exam Decision Guide)",
        "headers": [
          "Problem Cue / Keyword",
          "Formula to Use",
          "Critical Detail"
        ],
        "rows": [
          [
            "Gradual change, reversible, smooth $P$–$V$ curve, water evaporating over piston, Max expansion, or Min compression",
            "$W_{\\text{rev}} = 2.3\\,nRT\\log\\left(\\frac{\\text{large}}{\\text{small}}\\right)$",
            "Always use $R = 8.314\\ \\text{J}/(\\text{mol}\\cdot\\text{K})$; $\\text{large}/\\text{small}$ directly yields positive magnitude for both expansion and compression"
          ],
          [
            "Sudden release, single step, stepped $P$–$V$ path, or Min expansion",
            "$W_{\\text{irr}} = nRT\\left(1 - \\frac{P_f}{P_i}\\right)$",
            "Pressure ratio $P_f/P_i$ is dimensionless (any matching pressure units work)"
          ],
          [
            "Multi-stage release ($P_1 \\to P_2 \\to P_3 \\to \\dots$)",
            "$W_T = \\sum nRT\\left(1 - \\frac{P_{k+1}}{P_k}\\right)$",
            "Compute each stage separately with its own initial and final $P$, then sum"
          ],
          [
            "Explosion, broken valve, leakage, or gas escape to air",
            "$W_{\\text{irr}} = nRT\\left(1 - \\frac{P_f}{P_i}\\right)$",
            "Final opposing pressure is atmospheric: $P_f = 1\\ \\text{atm}$ ($101{,}325\\ \\text{Pa}$)"
          ],
          [
            "Constant external pressure $P_{\\text{ext}}$ with $V_i, V_f$ given",
            "$W_{\\text{irr}} = P_{\\text{ext}}(V_f - V_i)$",
            "Use $(\\text{Pa}, \\text{m}^3)$, or $(\\text{kPa}, \\text{L})$, or multiply $\\text{L}\\cdot\\text{atm}$ by $101.325$ (or $101.3$)"
          ],
          [
            "Expansion against a vacuum",
            "$W = 0$",
            "External opposing pressure $P_{\\text{ext}} = 0 \\implies W = 0$"
          ],
          [
            "$P$–$V$ diagram given with $P_1, V_1, P_2, V_2$ but no $n$ or $T$",
            "Replace $nRT = \\left(\\frac{P_1 V_1}{0.082}\\right) \\times 8.314$",
            "Since $P_1 V_1 = n(0.082)T$, $T$ cancels cleanly!"
          ]
        ]
      },
      {
        "type": "prose",
        "heading": "Sign Convention & Path vs. State Functions",
        "paragraphs": [
          "In this course's First Law convention ($\\Delta E = q - w$), work done BY the system (expansion) is positive ($+w$), whereas work done ON the system (compression) is negative ($-w$). When an exam asks for the 'minimum work that must be expended on compression', you compute the positive magnitude using $W_{\\text{rev}} = 2.3\\,nRT\\log(\\text{large}/\\text{small})$ (which equals $-2.3\\,nRT\\log(V_2/V_1)$).",
          "Finally, remember a core thermodynamic distinction: work ($W$) is a path function—changing the path from point $A$ to point $B$ (curved reversible vs. stepped irreversible) changes $W$. By contrast, internal energy ($E$) is a state function, so $\\Delta E$ between any two states depends ONLY on the initial and final states, regardless of the path taken."
        ]
      },
      {
        "type": "traps",
        "heading": "Common Exam Traps",
        "items": [
          {
            "title": "Plugging $R = 0.082$ into work formulas",
            "detail": "Always use $R = 8.314\\ \\text{J}/(\\text{mol}\\cdot\\text{K})$ inside $W_{\\text{rev}}$ and $W_{\\text{irr}}$ to get Joules. Use $R = 0.082$ ONLY in a preliminary $PV = nRT$ calculation to find $n$ or $P_i$ from $\\text{atm}$ and $\\text{L}$."
          },
          {
            "title": "Confusing Max and Min between expansion and compression",
            "detail": "During expansion, $W_{\\text{rev}}$ is MAXIMUM and $W_{\\text{irr}}$ is MINIMUM. During compression, $W_{\\text{rev}}$ is the MINIMUM work required!"
          },
          {
            "title": "Forgetting $P_f = 1\\ \\text{atm}$ on escape / explosion / leakage problems",
            "detail": "Whenever a valve breaks, a pipe leaks, or a cylinder explodes into open air, the opposing external pressure is $P_f = 1\\ \\text{atm}$. If a cylinder vents partially (say $10\\ \\text{atm} \\to 5\\ \\text{atm}$), only the escaped moles ($n_i - n_f$) do work against $P_f = 1\\ \\text{atm}$ from $P_i = 10\\ \\text{atm}$."
          },
          {
            "title": "Leaving $W = P_f \\Delta V$ in $\\text{L}\\cdot\\text{atm}$ instead of Joules",
            "detail": "Multiplying $\\text{atm} \\times \\text{L}$ gives $\\text{L}\\cdot\\text{atm}$, not Joules! Convert via $1\\ \\text{L}\\cdot\\text{atm} = 101.325\\ \\text{J}$ (or use $P$ in $\\text{Pa}$ and $V$ in $\\text{m}^3$)."
          }
        ]
      },
      {
        "type": "example",
        "title": "Maximum vs. Minimum Isothermal Expansion Work",
        "given": "$2.0\\ \\text{mol}$ of an ideal gas at $27^{\\circ}\\text{C}$ expands isothermally from $8\\ \\text{atm}$ to $2\\ \\text{atm}$. Calculate the maximum and minimum work done by the gas.",
        "steps": [
          "Since pressure decreases ($8 \\to 2\\ \\text{atm}$), the process is expansion. $T = 27 + 273 = 300\\ \\text{K}$, $R = 8.314\\ \\text{J}/(\\text{mol}\\cdot\\text{K})$.",
          "Maximum work (reversible): $W_{\\text{rev}} = 2.3\\,nRT\\log\\left(\\frac{P_1}{P_2}\\right) = 2.3 \\times 2.0 \\times 8.314 \\times 300 \\times \\log\\left(\\frac{8}{2}\\right) = 6{,}907.6\\ \\text{J}$.",
          "Minimum work (single-step irreversible): $W_{\\text{irr}} = nRT\\left(1 - \\frac{P_f}{P_i}\\right) = 2.0 \\times 8.314 \\times 300 \\times \\left(1 - \\frac{2}{8}\\right) = 3{,}741.3\\ \\text{J}$."
        ],
        "answer": "$W_{\\text{max}} = 6{,}907.6\\ \\text{J}$; $W_{\\text{min}} = 3{,}741.3\\ \\text{J}$"
      },
      {
        "type": "example",
        "title": "Calculating Work from a P–V Diagram Without Knowing n or T",
        "given": "An ideal gas expands isothermally along a smooth curve from $(P_1 = 4\\ \\text{atm}, V_1 = 5\\ \\text{L})$ to $(P_2 = 1\\ \\text{atm}, V_2 = 20\\ \\text{L})$. Find both $W_{\\text{rev}}$ and $W_{\\text{irr}}$ in Joules.",
        "steps": [
          "From $P_1 V_1 = nRT$ (with $R = 0.082$): $nT = \\frac{P_1 V_1}{0.082} = \\frac{4 \\times 5}{0.082} = 243.90\\ \\text{mol}\\cdot\\text{K}$.",
          "Multiply by $R = 8.314\\ \\text{J}/(\\text{mol}\\cdot\\text{K})$: $nRT = 243.90 \\times 8.314 = 2{,}027.8\\ \\text{J}$ (equivalently $P_1 V_1 \\times 101.39\\ \\text{J}/(\\text{L}\\cdot\\text{atm})$).",
          "Reversible work (smooth curve): $W_{\\text{rev}} = 2.3\\,(nRT)\\log\\left(\\frac{4}{1}\\right) = 2.3 \\times 2{,}027.8 \\times 0.6021 = 2{,}808.0\\ \\text{J}$.",
          "Irreversible work (sudden drop): $W_{\\text{irr}} = (nRT)\\left(1 - \\frac{1}{4}\\right) = 2{,}027.8 \\times 0.75 = 1{,}520.9\\ \\text{J}$."
        ],
        "answer": "$W_{\\text{rev}} = 2{,}808.0\\ \\text{J}$; $W_{\\text{irr}} = 1{,}520.9\\ \\text{J}$"
      }
    ]
  },
  "questions": [
    {
      "id": "1.4-q1",
      "number": 1,
      "type": "multipart",
      "prompt": "Choose the correct answer for each: (1) The work done during compression of a gas is (constant / max / min) and equals ($2.3 nRT \\log\\left(\\frac{{V}_{2}}{{V}_{1}}\\right)$ / $2.3 nRT \\log\\left(\\frac{\\text{large}}{\\text{small}}\\right)$ / $P\\cdot \\Delta V$). (2) In case of expansion, the max work is (reversible / irreversible / constant). (3) If water over a piston gradually evaporates, the work done by the gas below the piston is (reversible / irreversible / constant).",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(1) Min (${W}_{\\text{rev}}$, magnitude $2.3 nRT \\log\\left(\\frac{\\text{large}}{\\text{small}}\\right)$); (2) Reversible; (3) Reversible",
      "solutionSteps": [
        "(1) Compression requires minimum work when performed reversibly (gradually).",
        "(2) Expansion produces maximum work when performed reversibly over infinite steps.",
        "(3) Gradual evaporation reduces external pressure continuously in infinite small steps → reversible work."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "p1a",
          "label": "(1a) Work during compression is…",
          "unit": "",
          "inputType": "select",
          "options": [
            "Constant",
            "Max",
            "Min"
          ],
          "correct": "Min"
        },
        {
          "id": "p1b",
          "label": "(1b) Compression work magnitude formula",
          "unit": "",
          "inputType": "select",
          "options": [
            "2.3 nRT log(V2/V1)",
            "2.3 nRT log(large/small)",
            "P · ΔV"
          ],
          "correct": "2.3 nRT log(large/small)"
        },
        {
          "id": "p2",
          "label": "(2) In expansion, max work is…",
          "unit": "",
          "inputType": "select",
          "options": [
            "Reversible",
            "Irreversible",
            "Constant"
          ],
          "correct": "Reversible"
        },
        {
          "id": "p3",
          "label": "(3) Gradual water evaporation over piston gives…",
          "unit": "",
          "inputType": "select",
          "options": [
            "Reversible",
            "Irreversible",
            "Constant"
          ],
          "correct": "Reversible"
        }
      ],
      "fundamental": true,
      "fundamentalTag": "Max/min work & evaporation rules"
    },
    {
      "id": "1.4-q2",
      "number": 2,
      "type": "numeric",
      "prompt": "Calculate the minimum work that must be expended on the compression of $1\\ \\text{kg}$ of $N{H}_{3}$ gas from ${10}^{4}\\ \\text{m}^3$ to ${10}^{3}\\ \\text{m}^3$ at $50^{\\circ}\\text{C}$. ($N=14$, $H=1$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "${W}_{\\text{rev}}=363,321.8\\ \\text{J}$ ($\\approx 363.3\\ \\text{kJ}$)",
      "solutionSteps": [
        "Compression ⇒ Min work $={W}_{\\text{rev}}=2.3 nRT \\log\\left(\\frac{{V}_{\\text{large}}}{{V}_{\\text{small}}}\\right)$.",
        "$n=\\frac{1,000}{17}=58.82\\ \\text{mol}$; $T=50+273=323\\ \\text{K}$.",
        "$${W}_{\\text{rev}}=2.3\\times \\left(\\frac{1,000}{17}\\right)\\times 8.314\\times 323\\times \\log\\left(\\frac{{10}^{4}}{{10}^{3}}\\right)=363,321.8\\ \\text{J}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Minimum work expended ($W_{\\text{rev}}$)",
        "unit": "J",
        "accepted": [
          363321.8,
          363730
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": true,
        "signNote": "Magnitude is right. Work expended on compression is positive in magnitude ($363{,}321.8\\ \\text{J}$); a negative sign reflects the signed convention for work done ON the gas."
      },
      "fundamental": true,
      "fundamentalTag": "Reversible compression minimum work"
    },
    {
      "id": "1.4-q3",
      "number": 3,
      "type": "multipart",
      "prompt": "$10\\ \\text{g}$ of ${H}_{2}$ gas is held in a cylinder by a piston at $10\\ \\text{atm}$. The piston is released to $2\\ \\text{atm}$ at $25^{\\circ}\\text{C}$. Calculate the minimum and maximum work for the gas. ($H=1$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "${W}_{\\text{max}} ({W}_{\\text{rev}})=19,915.1\\ \\text{J}$; ${W}_{\\text{min}} ({W}_{\\text{irr}})=9,910.3\\ \\text{J}$",
      "solutionSteps": [
        "Expansion ($10\\rightarrow 2\\ \\text{atm}$); $n=\\frac{10}{2}=5\\ \\text{mol}$; $T=298\\ \\text{K}$.",
        "Max $={W}_{\\text{rev}}=2.3\\times 5\\times 8.314\\times 298\\times \\log\\left(\\frac{10}{2}\\right)=19,915.1\\ \\text{J}$.",
        "Min $={W}_{\\text{irr}}=5\\times 8.314\\times 298\\times \\left(1-\\frac{2}{10}\\right)=9,910.3\\ \\text{J}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "w_min",
          "label": "Minimum work ($W_{\\text{irr}}$)",
          "unit": "J",
          "inputType": "numeric",
          "accepted": [
            9910.3,
            9910.288
          ],
          "tolerance": 0.02
        },
        {
          "id": "w_max",
          "label": "Maximum work ($W_{\\text{rev}}$)",
          "unit": "J",
          "inputType": "numeric",
          "accepted": [
            19915.1,
            19915.107,
            19937.5
          ],
          "tolerance": 0.02
        }
      ],
      "fundamental": true,
      "fundamentalTag": "Expansion min vs max work"
    },
    {
      "id": "1.4-q4",
      "number": 4,
      "type": "numeric",
      "prompt": "A cylinder contains $88\\ \\text{g}$ of $C{O}_{2}$ gas at $10\\ \\text{atm}$. If the valve is broken, calculate the work done during expansion of the gas at $27^{\\circ}\\text{C}$. ($C=12$, $O=16$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "${W}_{\\text{irr}}=4,489.56\\ \\text{J}$",
      "solutionSteps": [
        "Broken valve ⇒ irreversible expansion against atmospheric pressure ${P}_{f}=1\\ \\text{atm}$.",
        "$n=\\frac{88}{44}=2\\ \\text{mol}$; $T=300\\ \\text{K}$.",
        "$${W}_{\\text{irr}}=nRT\\left(1-\\frac{{P}_{f}}{{P}_{i}}\\right)=2\\times 8.314\\times 300\\times \\left(1-\\frac{1}{10}\\right)=4,489.56\\ \\text{J}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Work done ($W_{\\text{irr}}$)",
        "unit": "J",
        "accepted": [
          4489.56
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      }
    },
    {
      "id": "1.4-q5",
      "number": 5,
      "type": "numeric",
      "prompt": "A pipe contains $4\\ \\text{L}$ of compressed gas at pressure $12\\ \\text{atm}$. If a hole causes leakage of the gas at $25^{\\circ}\\text{C}$, calculate the work done by the gas during its leakage.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "${W}_{\\text{irr}}=4,451.37\\ \\text{J}$",
      "solutionSteps": [
        "Leakage ⇒ ${W}_{\\text{irr}}$, ${P}_{f}=1\\ \\text{atm}$. $T=298\\ \\text{K}$.",
        "$PV=nRT \\Rightarrow 12\\times 4=n\\times 0.082\\times 298 \\Rightarrow n=1.964\\ \\text{mol}$ ($\\approx 1.96\\ \\text{mol}$).",
        "$${W}_{\\text{irr}}=1.96\\times 8.314\\times 298\\times \\left(1-\\frac{1}{12}\\right)=4,451.37\\ \\text{J}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Work done ($W_{\\text{irr}}$)",
        "unit": "J",
        "accepted": [
          4451.37,
          4461.1
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      }
    },
    {
      "id": "1.4-q6",
      "number": 6,
      "type": "numeric",
      "prompt": "A cylinder with volume $1\\ \\text{L}$ containing $128\\ \\text{g}$ of ${O}_{2}$ explodes at constant temperature $27^{\\circ}\\text{C}$ against atmospheric pressure $1.013\\times {10}^{5}\\ \\text{N/m}^2$. Calculate the work done due to the explosion. ($O=16$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "${W}_{\\text{irr}}=9,875.4\\ \\text{J}$",
      "solutionSteps": [
        "Explosion ⇒ ${W}_{\\text{irr}}$, ${P}_{f}=1\\ \\text{atm}$. $n=\\frac{128}{32}=4\\ \\text{mol}$; $T=300\\ \\text{K}$.",
        "$${P}_{i}\\times 1=4\\times 0.082\\times 300 \\Rightarrow {P}_{i}=98.4\\ \\text{atm}$$",
        "$${W}_{\\text{irr}}=4\\times 8.314\\times 300\\times \\left(1-\\frac{1}{98.4}\\right)=9,875.4\\ \\text{J}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Work done ($W_{\\text{irr}}$)",
        "unit": "J",
        "accepted": [
          9875.4,
          9875.409
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      },
      "fundamental": true,
      "fundamentalTag": "Explosion work & initial pressure"
    },
    {
      "id": "1.4-q7",
      "number": 7,
      "type": "numeric",
      "prompt": "Imagine an explosion occurs in a cylinder of volume $1\\ \\text{L}$ containing $64\\ \\text{g}$ of ${O}_{2}$ gas at $27^{\\circ}\\text{C}$ (atmospheric pressure $=101,325\\ \\text{Pa}$). Calculate the work done by the gas during expansion. ($O=16$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "${W}_{\\text{irr}}=4,887.01\\ \\text{J}$",
      "solutionSteps": [
        "Explosion ⇒ ${W}_{\\text{irr}}$, ${P}_{f}=1\\ \\text{atm}$. $n=\\frac{64}{32}=2\\ \\text{mol}$; $T=300\\ \\text{K}$.",
        "$${P}_{i}\\times 1=2\\times 0.082\\times 300 \\Rightarrow {P}_{i}=49.2\\ \\text{atm}$$",
        "$${W}_{\\text{irr}}=2\\times 8.314\\times 300\\times \\left(1-\\frac{1}{49.2}\\right)=4,887.01\\ \\text{J}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Work done ($W_{\\text{irr}}$)",
        "unit": "J",
        "accepted": [
          4887.01
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      }
    },
    {
      "id": "1.4-q8",
      "number": 8,
      "type": "numeric",
      "prompt": "A sample of an ideal gas expands from $1\\ \\text{L}$ to $10\\ \\text{L}$ at $273\\ \\text{K}$ against a constant external pressure of $1\\ \\text{atm}$. What is the work done by the system on the surroundings?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "${W}_{\\text{irr}}=911.925\\ \\text{J}$",
      "solutionSteps": [
        "Constant external pressure ⇒ ${W}_{\\text{irr}}={P}_{f}({V}_{f}-{V}_{i})$.",
        "${P}_{f}=101,325\\ \\text{Pa}$; $\\Delta V=(10-1)\\times {10}^{-3}\\ \\text{m}^3=9\\times {10}^{-3}\\ \\text{m}^3$.",
        "$${W}_{\\text{irr}}=101,325\\times 9\\times {10}^{-3}=911.925\\ \\text{J}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Work done ($W_{\\text{irr}}$)",
        "unit": "J",
        "accepted": [
          911.925,
          911.7
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      }
    },
    {
      "id": "1.4-q9",
      "number": 9,
      "type": "numeric",
      "prompt": "The volume of gas in a piston–cylinder apparatus equals $1\\ \\text{L}$. Water over the piston evaporates completely, and the volume becomes $10\\ \\text{L}$ (final $P=1\\ \\text{atm}$). Calculate the work done during this process at $0^{\\circ}\\text{C}$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "${W}_{\\text{rev}}=2,296.95\\ \\text{J}$ ($\\approx 2,330\\ \\text{J}$ unrounded)",
      "solutionSteps": [
        "Water evaporates gradually ⇒ reversible expansion (${W}_{\\text{rev}}$).",
        "$PV=nRT \\Rightarrow 1\\times 10=n\\times 0.082\\times 273 \\Rightarrow n=0.4467\\ \\text{mol}$ (source uses $0.44\\ \\text{mol}$).",
        "$${W}_{\\text{rev}}=2.3\\times 0.44\\times 8.314\\times 273\\times \\log\\left(\\frac{10}{1}\\right)=2,296.95\\ \\text{J}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Work done ($W_{\\text{rev}}$)",
        "unit": "J",
        "accepted": [
          2296.95,
          2330,
          2331.9
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      },
      "fundamental": true,
      "fundamentalTag": "Gradual evaporation reversible expansion"
    },
    {
      "id": "1.4-q10",
      "number": 10,
      "type": "multipart",
      "prompt": "A valve on a $150\\ \\text{L}$ cylinder containing compressed ${O}_{2}$ is opened for a few minutes. Initial pressure was $10\\ \\text{atm}$ and final pressure was $5\\ \\text{atm}$ at $27^{\\circ}\\text{C}$. ($O=16$). Calculate: (1) Weight of escaped gas; (2) Work done by the escaped amount of gas.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(1) $m=975.68\\ \\text{g}$; (2) ${W}_{\\text{irr}}=68,443.3\\ \\text{J}$",
      "solutionSteps": [
        "${n}_{i}=\\frac{10\\times 150}{0.082\\times 300}=60.97\\ \\text{mol}$; ${n}_{f}=\\frac{5\\times 150}{0.082\\times 300}=30.48\\ \\text{mol}$.",
        "$${n}_{\\text{escaped}}=60.97-30.48=30.49\\ \\text{mol} \\Rightarrow m=30.49\\times 32=975.68\\ \\text{g}$$",
        "Escape ⇒ ${W}_{\\text{irr}}$ with ${P}_{f}=1\\ \\text{atm}$, ${P}_{i}=10\\ \\text{atm}$:",
        "$${W}_{\\text{irr}}=30.49\\times 8.314\\times 300\\times \\left(1-\\frac{1}{10}\\right)=68,443.3\\ \\text{J}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "m_esc",
          "label": "(1) Weight of escaped $\\text{O}_2$",
          "unit": "g",
          "inputType": "numeric",
          "accepted": [
            975.68,
            975.61
          ],
          "tolerance": 0.02
        },
        {
          "id": "w_irr",
          "label": "(2) Work done by escaped gas ($W_{\\text{irr}}$)",
          "unit": "J",
          "inputType": "numeric",
          "accepted": [
            68443.3,
            68438.4
          ],
          "tolerance": 0.02
        }
      ],
      "fundamental": true,
      "fundamentalTag": "Escaped cylinder gas mass/work"
    },
    {
      "id": "1.4-q11",
      "number": 11,
      "type": "multipart",
      "prompt": "One mole of an ideal gas at $25^{\\circ}\\text{C}$ is held in a cylinder at ${10}^{7}\\ \\text{N/m}^2$. The piston pressure is released in three stages: first to $5\\times {10}^{6}$, then to ${10}^{6}$, then to ${10}^{5}\\ \\text{N/m}^2$. Calculate: (1) Total irreversible work; (2) Compare with isothermal reversible expansion from ${10}^{7}$ to ${10}^{5}\\ \\text{N/m}^2$ at $25^{\\circ}\\text{C}$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "${W}_{T}$ (3 stages) $=5,450.63\\ \\text{J}$; ${W}_{\\text{rev}}=11,396.83\\ \\text{J}$",
      "solutionSteps": [
        "Stage 1: $1\\times 8.314\\times 298\\times \\left(1-\\frac{5\\times {10}^{6}}{{10}^{7}}\\right)=1,238.79\\ \\text{J}$.",
        "Stage 2: $1\\times 8.314\\times 298\\times \\left(1-\\frac{{10}^{6}}{5\\times {10}^{6}}\\right)=1,982.06\\ \\text{J}$.",
        "Stage 3: $1\\times 8.314\\times 298\\times \\left(1-\\frac{{10}^{5}}{{10}^{6}}\\right)=2,229.81\\ \\text{J}$.",
        "Total ${W}_{3}$-stage $=1,238.79+1,982.06+2,229.81=5,450.66\\ \\text{J}$ (source: $5,450.63\\ \\text{J}$).",
        "$${W}_{\\text{rev}}=2.3\\times 1\\times 8.314\\times 298\\times \\log\\left(\\frac{{10}^{7}}{{10}^{5}}\\right)=11,396.83\\ \\text{J}$$",
        "Comparison: ${W}_{\\text{rev}}$ (∞ steps) $>{W}_{3}$-stage $>{W}_{1}$-step. As the number of steps increases, work increases."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "w_3stage",
          "label": "(1) Total 3-stage irreversible work ($W_{3\\text{-stage}}$)",
          "unit": "J",
          "inputType": "numeric",
          "accepted": [
            5450.63,
            5450.66
          ],
          "tolerance": 0.02
        },
        {
          "id": "w_rev",
          "label": "(2) Isothermal reversible work ($W_{\\text{rev}}$)",
          "unit": "J",
          "inputType": "numeric",
          "accepted": [
            11396.83,
            11409.6
          ],
          "tolerance": 0.02
        }
      ]
    },
    {
      "id": "1.4-q12",
      "number": 12,
      "type": "multipart",
      "prompt": "One mole of an ideal gas at $25^{\\circ}\\text{C}$ is held at $1,000\\ \\text{kPa}$. Calculate the work done if pressure is released: (1) Suddenly to $100\\ \\text{kPa}$; (2) To $500\\ \\text{kPa}$ then $100\\ \\text{kPa}$; (3) Gradually to $100\\ \\text{kPa}$; (4) Compare these results.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(1) $2,229.81\\ \\text{J}$; (2) $3,220.83\\ \\text{J}$; (3) $5,698.42\\ \\text{J}$; (4) ${W}_{\\text{rev}}>{W}_{2}$-step $>{W}_{1}$-step",
      "solutionSteps": [
        "(1) ${W}_{\\text{irr}}=1\\times 8.314\\times 298\\times \\left(1-\\frac{100}{1000}\\right)=2,229.81\\ \\text{J}$.",
        "(2) ${W}_{1}=1\\times 8.314\\times 298\\times \\left(1-\\frac{500}{1000}\\right)=1,238.78\\ \\text{J}$; ${W}_{2}=1\\times 8.314\\times 298\\times \\left(1-\\frac{100}{500}\\right)=1,982.05\\ \\text{J}$; ${W}_{T}=3,220.83\\ \\text{J}$.",
        "(3) ${W}_{\\text{rev}}=2.3\\times 1\\times 8.314\\times 298\\times \\log\\left(\\frac{1000}{100}\\right)=5,698.42\\ \\text{J}$.",
        "(4) ${W}_{\\text{rev}}>{W}_{2}$-step $>{W}_{\\text{irr}}$ (more steps → greater work done)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "w1",
          "label": "(1) Sudden 1-step work ($W_{\\text{irr}}$)",
          "unit": "J",
          "inputType": "numeric",
          "accepted": [
            2229.81
          ],
          "tolerance": 0.02
        },
        {
          "id": "w2",
          "label": "(2) 2-step total work ($W_{2\\text{-step}}$)",
          "unit": "J",
          "inputType": "numeric",
          "accepted": [
            3220.83
          ],
          "tolerance": 0.02
        },
        {
          "id": "w3",
          "label": "(3) Gradual reversible work ($W_{\\text{rev}}$)",
          "unit": "J",
          "inputType": "numeric",
          "accepted": [
            5698.42,
            5704.8
          ],
          "tolerance": 0.02
        },
        {
          "id": "cmp",
          "label": "(4) Comparison of results",
          "unit": "",
          "inputType": "select",
          "options": [
            "W_rev > W_2-step > W_1-step",
            "W_1-step > W_2-step > W_rev",
            "All three are equal"
          ],
          "correct": "W_rev > W_2-step > W_1-step"
        }
      ],
      "fundamental": true,
      "fundamentalTag": "Single, multi-stage & reversible work"
    },
    {
      "id": "1.4-q13",
      "number": 13,
      "type": "multipart",
      "prompt": "As shown in the figure, the pressure decreases along the curved path (AB) at constant temperature: (1) What type of work is this and why? (2) Calculate its value. (3) Is it max or min? (4) Calculate the other type of work.",
      "promptTable": null,
      "diagram": "diagrams/image8.png",
      "diagramCaption": "P–V path diagram for Question 13: smooth isothermal curve $A \\to B$ ($6\\ \\text{atm}, 3\\ \\text{L} \\to 2\\ \\text{atm}, 9\\ \\text{L}$).",
      "answerSummary": "(1) Reversible (gradual); (2) $2,002.74\\ \\text{J}$; (3) Max work; (4) ${W}_{\\text{irr}}=1,216.68\\ \\text{J}$",
      "solutionSteps": [
        "(1) Reversible work (${W}_{\\text{rev}}$), because the pressure decreases gradually along a smooth curve.",
        "(2) From ${P}_{1}{V}_{1}=nRT$: $nT=\\frac{6\\times 3}{0.082}$. ${W}_{\\text{rev}}=2.3\\times \\left[\\frac{3\\times 6}{0.082\\times T}\\right]\\times 8.314\\times T\\times \\log\\left(\\frac{6}{2}\\right)=2,002.74\\ \\text{J}$.",
        "(3) Since this is expansion along a reversible curve, ${W}_{\\text{rev}}$ is the MAXIMUM work.",
        "(4) Other type $={W}_{\\text{irr}}=\\left[\\frac{3\\times 6}{0.082\\times T}\\right]\\times 8.314\\times T\\times \\left(1-\\frac{2}{6}\\right)=1,216.68\\ \\text{J}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "type_w",
          "label": "(1) Type of work",
          "unit": "",
          "inputType": "select",
          "options": [
            "Reversible",
            "Irreversible"
          ],
          "correct": "Reversible"
        },
        {
          "id": "val_w",
          "label": "(2) Value of this work ($W_{\\text{rev}}$)",
          "unit": "J",
          "inputType": "numeric",
          "accepted": [
            2002.74,
            2005.0
          ],
          "tolerance": 0.02
        },
        {
          "id": "extrema",
          "label": "(3) Is it max or min?",
          "unit": "",
          "inputType": "select",
          "options": [
            "Max",
            "Min"
          ],
          "correct": "Max"
        },
        {
          "id": "other_w",
          "label": "(4) Other type of work ($W_{\\text{irr}}$)",
          "unit": "J",
          "inputType": "numeric",
          "accepted": [
            1216.68
          ],
          "tolerance": 0.02
        }
      ],
      "fundamental": true,
      "fundamentalTag": "Curved P-V diagram reversible work"
    },
    {
      "id": "1.4-q14",
      "number": 14,
      "type": "multipart",
      "prompt": "As shown in the figure, the pressure decreases along the stepped path ($A\\rightarrow C\\rightarrow B$) at constant temperature: (1) What type of work is this and why? (2) Calculate its value. (3) Is it max or min? (4) Calculate the other type of work.",
      "promptTable": null,
      "diagram": "diagrams/image9.png",
      "diagramCaption": "P–V path diagram for Question 14: stepped path $A \\to C \\to B$ ($6\\ \\text{atm}, 3\\ \\text{L} \\to 2\\ \\text{atm}, 9\\ \\text{L}$).",
      "answerSummary": "(1) Irreversible (sudden); (2) $1,216.68\\ \\text{J}$; (3) Min work; (4) ${W}_{\\text{rev}}=2,002.74\\ \\text{J}$",
      "solutionSteps": [
        "(1) Irreversible work (${W}_{\\text{irr}}$), because pressure drops suddenly in a single step.",
        "(2) ${W}_{\\text{irr}}=\\left[\\frac{3\\times 6}{0.082\\times T}\\right]\\times 8.314\\times T\\times \\left(1-\\frac{2}{6}\\right)=1,216.68\\ \\text{J}$.",
        "(3) For expansion, ${W}_{\\text{irr}}$ is the MINIMUM work.",
        "(4) Other type $={W}_{\\text{rev}}=2.3\\times \\left[\\frac{3\\times 6}{0.082\\times T}\\right]\\times 8.314\\times T\\times \\log\\left(\\frac{6}{2}\\right)=2,002.74\\ \\text{J}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "type_w",
          "label": "(1) Type of work",
          "unit": "",
          "inputType": "select",
          "options": [
            "Reversible",
            "Irreversible"
          ],
          "correct": "Irreversible"
        },
        {
          "id": "val_w",
          "label": "(2) Value of this work ($W_{\\text{irr}}$)",
          "unit": "J",
          "inputType": "numeric",
          "accepted": [
            1216.68
          ],
          "tolerance": 0.02
        },
        {
          "id": "extrema",
          "label": "(3) Is it max or min?",
          "unit": "",
          "inputType": "select",
          "options": [
            "Max",
            "Min"
          ],
          "correct": "Min"
        },
        {
          "id": "other_w",
          "label": "(4) Other type of work ($W_{\\text{rev}}$)",
          "unit": "J",
          "inputType": "numeric",
          "accepted": [
            2002.74,
            2005.0
          ],
          "tolerance": 0.02
        }
      ],
      "fundamental": true,
      "fundamentalTag": "Stepped P-V diagram irreversible work"
    },
    {
      "id": "1.4-q15",
      "number": 15,
      "type": "mcq",
      "prompt": "10 moles of an ideal gas expands into a vacuum spontaneously. The work done is:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(b) $0$",
      "solutionSteps": [
        "In a vacuum, external pressure ${P}_{f}=0 \\Rightarrow W={P}_{f}\\cdot \\Delta V=0$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$10\\ \\text{J}$"
        },
        {
          "key": "b",
          "label": "$0$"
        },
        {
          "key": "c",
          "label": "∞"
        },
        {
          "key": "d",
          "label": "$5\\ \\text{J}$"
        }
      ],
      "correctOption": "b"
    },
    {
      "id": "1.4-q16",
      "number": 16,
      "type": "mcq",
      "prompt": "One kilogram of ethylene gas (${C}_{2}{H}_{4}$) is compressed from ${10}^{-3}\\ \\text{m}^3$ to ${10}^{-4}\\ \\text{m}^3$ at a constant temperature of $27^{\\circ}\\text{C}$. Calculate the minimum work that must be expended. ($C=12$, $H=1$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(a) $204,880.7\\ \\text{J}$",
      "solutionSteps": [
        "$M({C}_{2}{H}_{4})=28\\ \\text{g/mol} \\Rightarrow n=\\frac{1,000}{28}=35.714\\ \\text{mol}$; $T=300\\ \\text{K}$.",
        "$${W}_{\\text{rev}}=2.3\\times \\left(\\frac{1,000}{28}\\right)\\times 8.314\\times 300\\times \\log\\left(\\frac{{10}^{-3}}{{10}^{-4}}\\right)=204,880.7\\ \\text{J}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$204,880.7\\ \\text{J}$"
        },
        {
          "key": "b",
          "label": "$304,880.7\\ \\text{J}$"
        },
        {
          "key": "c",
          "label": "$404,880.7\\ \\text{J}$"
        },
        {
          "key": "d",
          "label": "$504,880.7\\ \\text{J}$"
        },
        {
          "key": "e",
          "label": "$104,880.7\\ \\text{J}$"
        }
      ],
      "correctOption": "a"
    },
    {
      "id": "1.4-q17",
      "number": 17,
      "type": "mcq",
      "prompt": "Calculate the minimum work done during isothermal expansion of $10\\ \\text{L}$ of a monoatomic ideal gas at $0^{\\circ}\\text{C}$ from $10\\ \\text{atm}$ to $1\\ \\text{atm}$. ($1\\ \\text{L}\\cdot\\text{atm}=101.3\\ \\text{J}$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(c) $9,117\\ \\text{J}$",
      "solutionSteps": [
        "${V}_{1}=10\\ \\text{L}$, ${P}_{1}=10\\ \\text{atm}$, ${P}_{2}=1\\ \\text{atm} \\Rightarrow {V}_{2}=100\\ \\text{L}$ (Boyle's law).",
        "$${W}_{\\text{irr}}={P}_{f}({V}_{2}-{V}_{1})=1\\times (100-10)=90\\ \\text{L}\\cdot\\text{atm}=90\\times 101.3=9,117\\ \\text{J}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$8,117\\ \\text{J}$"
        },
        {
          "key": "b",
          "label": "$90\\ \\text{J}$"
        },
        {
          "key": "c",
          "label": "$9,117\\ \\text{J}$"
        },
        {
          "key": "d",
          "label": "$7,119\\ \\text{J}$"
        }
      ],
      "correctOption": "c"
    },
    {
      "id": "1.4-q18",
      "number": 18,
      "type": "mcq",
      "prompt": "A valve on a $50\\ \\text{L}$ cylinder containing compressed ${O}_{2}$ is opened for a few minutes. Initial $P=10\\ \\text{atm}$, final $P=5\\ \\text{atm}$ at $25^{\\circ}\\text{C}$ ($O=16$). What is the work done by the escaped amount of gas?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(b) $22,811\\ \\text{J}$",
      "solutionSteps": [
        "$${n}_{\\text{escaped}}=\\frac{(10-5)\\times 50}{0.082\\times 298}=10.231\\ \\text{mol}$$",
        "$${W}_{\\text{irr}}=10.231\\times 8.314\\times 298\\times \\left(1-\\frac{1}{10}\\right)=22,812 J\\approx 22,811\\ \\text{J}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$25,910\\ \\text{J}$"
        },
        {
          "key": "b",
          "label": "$22,811\\ \\text{J}$"
        },
        {
          "key": "c",
          "label": "$28,110\\ \\text{J}$"
        },
        {
          "key": "d",
          "label": "$52,019\\ \\text{J}$"
        }
      ],
      "correctOption": "b"
    },
    {
      "id": "1.4-q19",
      "number": 19,
      "type": "multipart",
      "prompt": "Suppose $0.1$ mole of $He(g)$ at $25^{\\circ}\\text{C}$ is held in a cylinder of $1.02\\ \\text{L}$. If the pressure is released to $1.2\\ \\text{atm}$, calculate the minimum and maximum work (in J) associated with the isothermal expansion. ($R=0.082 \\text{L}\\cdot\\text{atm}/(\\text{mol}\\cdot\\text{K})$, $R=8.3 \\text{J}/(\\text{mol}\\cdot\\text{K})$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "${W}_{\\text{min}}=123.5\\ \\text{J}$; ${W}_{\\text{max}}=170.8\\ \\text{J}$",
      "solutionSteps": [
        "$${P}_{i}=\\frac{nRT}{V}=\\frac{0.1\\times 0.082\\times 298}{1.02}=2.396\\ \\text{atm}$$",
        "$${W}_{\\text{min}}={W}_{\\text{irr}}=0.1\\times 8.3\\times 298\\times \\left(1-\\frac{1.2}{2.396}\\right)=123.5\\ \\text{J}$$",
        "$${W}_{\\text{max}}={W}_{\\text{rev}}=2.3\\times 0.1\\times 8.3\\times 298\\times \\log\\left(\\frac{2.396}{1.2}\\right)=170.8\\ \\text{J}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "w_min",
          "label": "Minimum work ($W_{\\text{irr}}$)",
          "unit": "J",
          "inputType": "numeric",
          "accepted": [
            123.5,
            123.7
          ],
          "tolerance": 0.02
        },
        {
          "id": "w_max",
          "label": "Maximum work ($W_{\\text{rev}}$)",
          "unit": "J",
          "inputType": "numeric",
          "accepted": [
            170.8,
            171.1
          ],
          "tolerance": 0.02
        }
      ]
    },
    {
      "id": "1.4-q20",
      "number": 20,
      "type": "multipart",
      "prompt": "A certain gas expands from $2.0\\ \\text{L}$ to $6.0\\ \\text{L}$ at constant temperature. Calculate the work done by the gas if it expands: (a) against a vacuum; (b) against a constant pressure of $1.2\\ \\text{atm}$. ($1\\ \\text{L}\\cdot\\text{atm}=101.3\\ \\text{J}$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(a) $0\\ \\text{J}$; (b) $486.2\\ \\text{J}$",
      "solutionSteps": [
        "(a) Vacuum: ${P}_{\\text{ext}}=0 \\Rightarrow W=0$.",
        "(b) $W={P}_{\\text{ext}} \\Delta V=1.2\\times (6.0-2.0)=4.8\\ \\text{L}\\cdot\\text{atm}=4.8\\times 101.3=486.2\\ \\text{J}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "wa",
          "label": "(a) Against a vacuum",
          "unit": "J",
          "inputType": "numeric",
          "accepted": [
            0
          ],
          "tolerance": 0.02,
          "absTolerance": 1e-06
        },
        {
          "id": "wb",
          "label": "(b) Against constant $1.2\\ \\text{atm}$",
          "unit": "J",
          "inputType": "numeric",
          "accepted": [
            486.2,
            486.24,
            486.36
          ],
          "tolerance": 0.02
        }
      ],
      "fundamental": true,
      "fundamentalTag": "Vacuum & constant-pressure work"
    },
    {
      "id": "1.4-q21",
      "number": 21,
      "type": "multipart",
      "prompt": "As shown in the figure, $P$ decreases along path AB ($6\\ \\text{atm}$, $5 L\\rightarrow 3\\ \\text{atm}$, $10\\ \\text{L}$) at constant $T$. Calculate W done by the gas. What type of expansion is this and why? Is W max or min? Calculate the other type of work. ($1\\ \\text{L}\\cdot\\text{atm}=101.33\\ \\text{J}$)",
      "promptTable": null,
      "diagram": "diagrams/image10.png",
      "diagramCaption": "P–V path diagram for Question 21: stepped path $A \\to C \\to B$ ($6\\ \\text{atm}, 5\\ \\text{L} \\to 3\\ \\text{atm}, 10\\ \\text{L}$).",
      "answerSummary": "Irreversible (sudden step); Min; ${W}_{\\text{irr}}=1,519.95\\ \\text{J}$; Other ${W}_{\\text{rev}}=2,107.2\\ \\text{J}$",
      "solutionSteps": [
        "Path $A\\rightarrow C\\rightarrow B$ is a sudden pressure drop → Irreversible work (Minimum for expansion).",
        "$${W}_{\\text{irr}}={P}_{f} \\Delta V=3\\times (10-5)=15\\ \\text{L}\\cdot\\text{atm}=15\\times 101.33=1,519.95\\ \\text{J}$$",
        "Other type $(W_{\\text{rev}}) =PV \\ln\\left(\\frac{{V}_{2}}{{V}_{1}}\\right)=30\\times 101.33\\times \\ln\\left(\\frac{10}{5}\\right)=2,107.2\\ \\text{J}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "type_w",
          "label": "Type of expansion",
          "unit": "",
          "inputType": "select",
          "options": [
            "Reversible",
            "Irreversible"
          ],
          "correct": "Irreversible"
        },
        {
          "id": "val_w",
          "label": "Work done along path ($W_{\\text{irr}}$)",
          "unit": "J",
          "inputType": "numeric",
          "accepted": [
            1519.95,
            1519.5
          ],
          "tolerance": 0.02
        },
        {
          "id": "extrema",
          "label": "Is $W$ max or min?",
          "unit": "",
          "inputType": "select",
          "options": [
            "Max",
            "Min"
          ],
          "correct": "Min"
        },
        {
          "id": "other_w",
          "label": "Other type of work ($W_{\\text{rev}}$)",
          "unit": "J",
          "inputType": "numeric",
          "accepted": [
            2107.2,
            2104.8
          ],
          "tolerance": 0.02
        }
      ]
    },
    {
      "id": "1.4-q22",
      "number": 22,
      "type": "mcq",
      "prompt": "Work done by a system is taken to be:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(c) Positive (in the $\\Delta E=q-w$ convention taught in this course)",
      "solutionSteps": [
        "In this course's First Law convention ($\\Delta E=q-w$): work done BY the system is +ve; work done ON the system is −ve."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Zero"
        },
        {
          "key": "b",
          "label": "Varies according to situation"
        },
        {
          "key": "c",
          "label": "Positive"
        },
        {
          "key": "d",
          "label": "Negative"
        }
      ],
      "correctOption": "c",
      "fundamental": true,
      "fundamentalTag": "Work sign convention by system"
    },
    {
      "id": "1.4-q23",
      "number": 23,
      "type": "mcq",
      "prompt": "A gas is compressed from $30\\ \\text{L}$ to $20\\ \\text{L}$ against a constant opposing pressure of $0.5\\ \\text{atm}$. What is the magnitude of the work involved? Is work done by or on the gas?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(a) $506.6\\ \\text{J}$ on the gas",
      "solutionSteps": [
        "$|W| ={P}_{\\text{ext}}$ $|\\Delta V|=0.5\\times 10=5.0\\ \\text{L}\\cdot\\text{atm}=5.0\\times 101.325=506.6\\ \\text{J}$. Volume decreased ⇒ compression ⇒ work done ON the gas."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$506.6\\ \\text{J}$ on the gas"
        },
        {
          "key": "b",
          "label": "$1,013.2\\ \\text{J}$ on the gas"
        },
        {
          "key": "c",
          "label": "$506.6\\ \\text{J}$ by the gas"
        },
        {
          "key": "d",
          "label": "$1,013.2\\ \\text{J}$ by the gas"
        }
      ],
      "correctOption": "a"
    },
    {
      "id": "1.4-q24",
      "number": 24,
      "type": "mcq",
      "prompt": "An ideal gas can be taken from point k to point N along three different paths: $k\\rightarrow L\\rightarrow N$, $k\\rightarrow N$, and $k\\rightarrow M\\rightarrow N$. Which statement is true?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(d) The same change in internal energy occurs during each process.",
      "solutionSteps": [
        "Internal energy (E) is a state function: $\\Delta E$ depends only on initial and final states (k and N), not the path. Work (W) is a path function."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "The same work is done during each process."
        },
        {
          "key": "b",
          "label": "There is no change in internal energy during the process $k\\rightarrow L\\rightarrow N$."
        },
        {
          "key": "c",
          "label": "There is no work done in the process $k\\rightarrow N$."
        },
        {
          "key": "d",
          "label": "The same change in internal energy occurs during each process."
        }
      ],
      "correctOption": "d",
      "fundamental": true,
      "fundamentalTag": "Internal energy vs work path"
    },
    {
      "id": "1.4-q25",
      "number": 25,
      "type": "multipart",
      "prompt": "As shown in the figure, the pressure ($P$) decreases along the path $A \\rightarrow B$ and the gas expands along $B \\rightarrow C$. Calculate the work done by the gas at constant temperature (in $\\text{J}$), and state whether the calculated work is the maximum or minimum work.",
      "promptTable": null,
      "diagram": "diagrams/pv-assign1-q1.svg",
      "diagramCaption": "Stepped $P$–$V$ expansion path $A(10\\ \\text{atm}, 4\\ \\text{L}) \\rightarrow B(5\\ \\text{atm}, 4\\ \\text{L}) \\rightarrow C(5\\ \\text{atm}, 8\\ \\text{L})$.",
      "fields": [
        {
          "id": "work",
          "label": "Work done ($W$)",
          "unit": "J",
          "inputType": "numeric",
          "accepted": [
            2026.5,
            2027.8,
            2026
          ],
          "tolerance": 0.02
        },
        {
          "id": "kind",
          "label": "Maximum or minimum work?",
          "inputType": "select",
          "options": [
            "Maximum work",
            "Minimum work"
          ],
          "correct": "Minimum work"
        }
      ],
      "answerSummary": "$W = 2{,}026.5\\ \\text{J}$ — Minimum work (single-step irreversible expansion)",
      "solutionSteps": [
        "Along $A \\rightarrow B$, volume is constant ($V = 4\\ \\text{L}$), so $W_{AB} = 0$.",
        "Along $B \\rightarrow C$, the gas expands against a constant final external pressure $P_f = 5\\ \\text{atm}$ from $4\\ \\text{L}$ to $8\\ \\text{L}$:",
        "$W_{\\text{irr}} = P_f (V_f - V_i) = 5\\ \\text{atm} \\times (8 - 4)\\ \\text{L} = 20\\ \\text{atm}\\cdot\\text{L}$.",
        "Convert to Joules ($1\\ \\text{atm}\\cdot\\text{L} = 101.325\\ \\text{J}$): $W = 20 \\times 101.325 = 2{,}026.5\\ \\text{J}$.",
        "Because this is a single-step irreversible expansion (rectangular area under $B \\rightarrow C$, smaller than the area under the reversible isotherm curve $A \\rightarrow C$), it is the minimum work."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "1.4-q26",
      "number": 26,
      "type": "numeric",
      "prompt": "Calculate the maximum work done when $5\\ \\text{mol}$ of an ideal gas at $293\\ \\text{K}$ is expanded isothermally from an initial pressure of $0.4\\ \\text{kPa}$ to a final pressure of $0.1\\ \\text{kPa}$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "field": {
        "label": "Maximum work ($W_{\\text{rev}}$)",
        "unit": "J",
        "accepted": [
          16866,
          16885
        ],
        "tolerance": 0.02
      },
      "answerSummary": "$W_{\\text{rev}} = 16{,}866\\ \\text{J}$ ($16.87\\ \\text{kJ}$)",
      "solutionSteps": [
        "Maximum work in an isothermal expansion is the reversible work: $W_{\\text{rev}} = 2.3\\,nRT\\log\\left(\\frac{P_1}{P_2}\\right)$.",
        "Substitute $n = 5\\ \\text{mol}$, $R = 8.314\\ \\text{J/(mol}\\cdot\\text{K)}$, $T = 293\\ \\text{K}$, $P_1 = 0.4\\ \\text{kPa}$, and $P_2 = 0.1\\ \\text{kPa}$:",
        "$W_{\\text{rev}} = 2.3 \\times 5 \\times 8.314 \\times 293 \\times \\log\\left(\\frac{0.4}{0.1}\\right) = 28{,}014 \\times \\log(4) = 16{,}866\\ \\text{J}$ (using $\\ln(4)$ gives $16{,}885\\ \\text{J}$)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    }
  ]
};
