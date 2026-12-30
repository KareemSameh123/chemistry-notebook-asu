window.CHEM_DATA = window.CHEM_DATA || { lessons: {} };
window.CHEM_DATA.lessons["6.1"] = {
  "id": "6.1",
  "chapter": 6,
  "chapterTitle": "Solutions (Solid–Liquid)",
  "title": "Colligative Properties & Osmosis",
  "shortTitle": "Colligative Properties & Osmosis",
  "questionCount": 34,
  "explanation": {
    "overview": "Adding a non-volatile solid solute to a volatile liquid solvent lowers its vapour pressure, raises its boiling point, lowers its freezing point, and generates osmotic pressure. These four colligative properties depend strictly on the total number of dissolved solute particles (scaled by the Van't Hoff factor $i$ for electrolytes), never on their chemical identity.",
    "readingTime": "11 min",
    "sections": [
      {
        "type": "prose",
        "heading": "What Are Colligative Properties? (Solid–Liquid Solutions)",
        "paragraphs": [
          "Consider a solid–liquid solution formed by dissolving a non-volatile solid solute ($B$, such as sugar, urea, or a salt) in a volatile liquid solvent ($A$, such as water or benzene). Because solute particles occupy part of the liquid surface, fewer solvent molecules can escape into the vapour phase at any given temperature.",
          "As the amount of dissolved solute increases, four linked physical changes occur—collectively called colligative properties: (1) lowering of vapour pressure, (2) elevation of boiling point, (3) depression of freezing point, and (4) osmosis / osmotic pressure. Every one of these depends only on the number of solute particles present per unit solvent or solution, not on the chemical identity of the solute."
        ]
      },
      {
        "type": "diagram",
        "src": "diagrams/image40.png",
        "caption": "Adding a non-volatile solute (B) reduces the surface fraction of volatile solvent molecules (A), lowering equilibrium vapour pressure."
      },
      {
        "type": "prose",
        "heading": "1. Lowering of Vapour Pressure (Raoult's Law)",
        "paragraphs": [
          "For a solution of volatile solvent $A$ and non-volatile solid solute $B$, the total vapour pressure is $P_t = P_A + P_B = X_A P_A^{\\circ} + X_B P_B^{\\circ}$. Since the solid solute is non-volatile, $P_B^{\\circ} = 0$, so $P_B = 0$ and the solution's vapour pressure comes purely from the solvent: $P_t = X_A P_A^{\\circ}$.",
          "Substituting $X_A = 1 - X_B$ gives $P_t = (1 - X_B)P_A^{\\circ} = P_A^{\\circ} - X_B P_A^{\\circ}$. Rearranging yields the vapour-pressure lowering: $\\Delta P = P_A^{\\circ} - P_t = X_B P_A^{\\circ}$. Because $X_B > 0$, we always have $P_t < P_A^{\\circ}$, and $\\Delta P$ is directly proportional to the solute mole fraction $X_B$."
        ]
      },
      {
        "type": "prose",
        "heading": "2 & 3. Boiling Point Elevation and Freezing Point Depression",
        "paragraphs": [
          "A liquid boils when its vapour pressure reaches the external atmospheric pressure ($1\\ \\text{atm}$). Because the solution's vapour-pressure curve lies below the pure solvent's curve at every temperature, you must heat the solution to a higher temperature before its vapour pressure hits $1\\ \\text{atm}$. Thus $t_b(\\text{soln}) > t_b(\\text{solvent})$, giving boiling point elevation $\\Delta t_b = t_b(\\text{soln}) - t_b(\\text{solvent}) = i\\,K_b\\,m > 0$.",
          "At the low-temperature end of the phase diagram, the depressed solution vapour-pressure curve intersects the solid solvent sublimation curve at a lower temperature than the pure solvent does. Thus $t_f(\\text{soln}) < t_f(\\text{solvent})$, giving freezing point depression $\\Delta t_f = t_f(\\text{soln}) - t_f(\\text{solvent}) = i\\,K_f\\,m < 0$. In this course's sign convention, $K_f$ is negative (e.g., for water, $K_f = -1.86\\ ^\\circ\\text{C}\\cdot\\text{kg/mol}$ and $K_b \\approx 0.52\\ ^\\circ\\text{C}\\cdot\\text{kg/mol}$, with pure $t_f = 0\\ ^\\circ\\text{C}$ and $t_b = 100\\ ^\\circ\\text{C}$)."
        ]
      },
      {
        "type": "diagram",
        "src": "diagrams/image41.png",
        "caption": "Vapour pressure vs. temperature curve illustrating freezing-point depression (Δt_f) and boiling-point elevation (Δt_b)."
      },
      {
        "type": "prose",
        "heading": "4. Osmosis, Osmotic Pressure & Reverse Osmosis",
        "paragraphs": [
          "Osmosis is the spontaneous passage of solvent molecules through a semi-permeable membrane from a dilute solution (or pure solvent) into a more concentrated solution. The membrane lets only solvent molecules pass, blocking solute particles. As solvent flows into the concentrated compartment, the liquid column rises by height $h$, generating a hydrostatic pressure $P = \\rho g h$ that opposes further flow.",
          "Osmotic pressure ($\\Pi$) is the exact external pressure needed to stop osmosis completely. It is directly proportional to molarity ($M = n/V$) and absolute temperature ($T$ in Kelvin): $\\Pi = i\\,M\\,R\\,T$ (or $\\Pi V = i\\,n\\,R\\,T$), with $R = 0.082\\ \\text{atm}\\cdot\\text{L}/(\\text{mol}\\cdot\\text{K})$. Because even tiny molarities produce measurable $\\Pi$, osmotic pressure is ideal for determining the molar mass of large macromolecules like proteins.",
          "Reverse osmosis occurs when an external pressure greater than the osmotic pressure ($P_{\\text{ext}} > \\Pi$) is applied to the concentrated side, forcing solvent molecules backward from the concentrated solution into the dilute side. This is the industrial method used for desalination of seawater."
        ]
      },
      {
        "type": "diagram",
        "src": "diagrams/image42.png",
        "caption": "Osmosis (spontaneous flow from dilute to concentrated) vs. Reverse Osmosis (seawater desalination using P_ext > Π)."
      },
      {
        "type": "table",
        "heading": "Master Formula Summary for Solid–Liquid Colligative Properties",
        "headers": [
          "Colligative Property",
          "Non-Electrolyte ($i = 1$)",
          "Electrolyte (with $i$)"
        ],
        "rows": [
          [
            "1. Vapour pressure lowering",
            "$P_t = X_A P_A^{\\circ}$, $\\ \\Delta P = P_A^{\\circ} - P_t = X_B P_A^{\\circ}$",
            "$X_B = \\frac{i\\,n_B}{n_A + i\\,n_B}$, $\\ X_A = \\frac{n_A}{n_A + i\\,n_B}$"
          ],
          [
            "2. Boiling point elevation",
            "$\\Delta t_b = t_b(\\text{soln}) - t_b(\\text{solvent}) = K_b\\,m$",
            "$\\Delta t_b = i\\,K_b\\,m$"
          ],
          [
            "3. Freezing point depression",
            "$\\Delta t_f = t_f(\\text{soln}) - t_f(\\text{solvent}) = K_f\\,m$ ($K_f < 0$)",
            "$\\Delta t_f = i\\,K_f\\,m$"
          ],
          [
            "4. Osmotic pressure ($\\Pi$)",
            "$\\Pi = M\\,R\\,T \\Rightarrow \\Pi V = n\\,R\\,T$",
            "$\\Pi = i\\,M\\,R\\,T \\Rightarrow \\Pi V = i\\,n\\,R\\,T$"
          ]
        ]
      },
      {
        "type": "formula",
        "heading": "Molality ($m$) vs. Molarity ($M$)",
        "latex": "m = \\frac{\\text{moles of solute}}{\\text{kg of solvent}} = \\left(\\frac{W_s}{M_s}\\right)\\times\\left(\\frac{1{,}000}{W_L}\\right), \\qquad M = \\frac{\\text{moles of solute}}{\\text{L of solution}} = \\frac{n_{\\text{solute}}}{V_{\\text{soln}}(\\text{L})}",
        "note": "Here $W_s$ is the solute mass (g), $M_s$ is the solute molar mass (g/mol), and $W_L$ is the mass of pure solvent ONLY (g). Use molality $m$ for $\\Delta t_b$ and $\\Delta t_f$, and molarity $M$ for $\\Pi$. To convert $M \\to m$ when given solution density $d$: take $1\\ \\text{L}$ of solution ($\\text{mass} = 1{,}000\\,d$), subtract the solute mass ($n\\,M_s$) to get the solvent mass in grams, then divide $n$ by solvent kg."
      },
      {
        "type": "table",
        "heading": "Van't Hoff Factor ($i$) & Real-Solution Ion Pairing",
        "intro": "The Van't Hoff factor $i$ is the number of independent solute particles (ions or molecules) present in solution per formula unit dissolved. For complete dissociation of a salt $\\text{ACl}_x \\rightarrow \\text{A}^{x+} + x\\,\\text{Cl}^-$, the ideal value is $i_{\\text{ideal}} = 1 + x$. In real aqueous solutions—especially with multiply charged ions like $\\text{Mg}^{2+}$ and $\\text{SO}_4^{2-}$—oppositely charged ions momentarily attract into ion pairs, so the measured experimental $i$ is slightly less than the theoretical integer.",
        "headers": [
          "Solute Type & Examples",
          "Dissociation Equation",
          "Theoretical $i$",
          "Notes"
        ],
        "rows": [
          [
            "Non-electrolytes (sucrose, glucose, urea, ethylene glycol, naphthalene)",
            "No dissociation",
            "$1$",
            "Molecular solutes remain intact ($i = 1$)."
          ],
          [
            "$1:1$ electrolytes ($\\text{NaCl}$, $\\text{NaOH}$, $\\text{NaNO}_3$, $\\text{KBr}$)",
            "$\\text{NaCl} \\rightarrow \\text{Na}^+ + \\text{Cl}^-$",
            "$2$",
            "Experimental $i \\approx 1.75\\text{–}1.9$ at moderate conc."
          ],
          [
            "$2:2$ electrolytes ($\\text{MgSO}_4$, $\\text{NiSO}_4$)",
            "$\\text{MgSO}_4 \\rightarrow \\text{Mg}^{2+} + \\text{SO}_4^{2-}$",
            "$2$",
            "Strong ion pairing lowers $i$ to $\\approx 1.2\\text{–}1.3$."
          ],
          [
            "$1:2$ / $2:1$ electrolytes ($\\text{CaCl}_2$, $\\text{Na}_2\\text{SO}_4$, $\\text{K}_2\\text{CO}_3$)",
            "$\\text{CaCl}_2 \\rightarrow \\text{Ca}^{2+} + 2\\,\\text{Cl}^-$",
            "$3$",
            "3 ions per formula unit."
          ],
          [
            "$1:3$ electrolytes ($\\text{Al(OH)}_3$, $\\text{CrCl}_3$, $\\text{ACl}_3$)",
            "$\\text{CrCl}_3 \\rightarrow \\text{Cr}^{3+} + 3\\,\\text{Cl}^-$",
            "$4$",
            "Experimental $i \\approx 3.2\\text{–}3.7$."
          ],
          [
            "$2:3$ electrolytes ($\\text{Al}_2(\\text{SO}_4)_3$)",
            "$\\text{Al}_2(\\text{SO}_4)_3 \\rightarrow 2\\,\\text{Al}^{3+} + 3\\,\\text{SO}_4^{2-}$",
            "$5$",
            "Highest particle count at equal molarity."
          ]
        ]
      },
      {
        "type": "traps",
        "heading": "Common Exam Traps",
        "items": [
          {
            "title": "Solvent mass vs. solution mass in molality",
            "detail": "In $m = (W_s/M_s)(1{,}000/W_L)$, $W_L$ is the mass of the pure solvent alone—never the total mass of the solution. When given solution density and molarity, subtract solute mass from total solution mass first."
          },
          {
            "title": "Sign convention for $K_f$",
            "detail": "With $K_f < 0$ (e.g., $-1.86\\ ^\\circ\\text{C}\\cdot\\text{kg/mol}$), $\\Delta t_f = t_f(\\text{soln}) - t_f(\\text{solvent})$ is negative. For non-aqueous solvents like benzene ($t_f^{\\circ} = 5.5\\ ^\\circ\\text{C}$), remember to subtract $t_f^{\\circ}$ rather than $0\\ ^\\circ\\text{C}$."
          },
          {
            "title": "Forgetting the Van't Hoff factor $i$ in Raoult's law",
            "detail": "For an electrolyte like $\\text{K}_2\\text{CO}_3$ ($i=3$), multiply solute moles by $i$ in the mole-fraction denominator too: $X_A = n_A / (n_A + i\\,n_B)$."
          },
          {
            "title": "Kelvin temperature in osmotic pressure",
            "detail": "Always convert $T$ to Kelvin ($T = t(^\\circ\\text{C}) + 273$) before plugging into $\\Pi = iMRT$ with $R = 0.082\\ \\text{atm}\\cdot\\text{L}/(\\text{mol}\\cdot\\text{K})$."
          },
          {
            "title": "Reversing osmosis direction",
            "detail": "Natural osmosis moves SOLVENT from dilute to concentrated; reverse osmosis requires $P_{\\text{ext}} > \\Pi$ to push solvent from concentrated (seawater) back to dilute (fresh water)."
          }
        ]
      },
      {
        "type": "example",
        "title": "Finding $i$ and Formula of an Unknown Salt from Freezing Point",
        "given": "$2.22\\ \\text{g}$ of a salt $\\text{MCl}_x$ ($M = 111\\ \\text{g/mol}$) is dissolved in $200\\ \\text{g}$ of water. The solution freezes at $-0.52\\ ^\\circ\\text{C}$ ($K_f = -1.86\\ ^\\circ\\text{C}\\cdot\\text{kg/mol}$). Find (a) the experimental Van't Hoff factor $i$, and (b) the integer value of $x$.",
        "steps": [
          "1. Calculate molality: $m = \\left(\\frac{2.22}{111}\\right)\\times\\left(\\frac{1{,}000}{200}\\right) = 0.020\\times 5 = 0.10\\ \\text{mol/kg}$.",
          "2. Apply freezing-point depression: $\\Delta t_f = t_f(\\text{soln}) - 0 = -0.52\\ ^\\circ\\text{C} = i\\,K_f\\,m = i(-1.86)(0.10)$.",
          "3. Solve for $i$: $i = \\frac{-0.52}{-0.186} = 2.80$.",
          "4. Relate $i$ to the formula $\\text{MCl}_x \\rightarrow \\text{M}^{x+} + x\\,\\text{Cl}^-$, which yields $1 + x$ ions. Since experimental $i = 2.80$ is slightly below the ideal integer $3$ due to ion pairing, $1 + x = 3 \\Rightarrow x = 2$ (so the salt is $\\text{MCl}_2$)."
        ],
        "answer": "$i = 2.80$, $x = 2$ ($\\text{MCl}_2$)"
      },
      {
        "type": "example",
        "title": "Linking Osmotic Pressure, Density, and Boiling Point",
        "given": "An aqueous urea solution ($M = 60\\ \\text{g/mol}$, non-electrolyte) has an osmotic pressure $\\Pi = 6.11\\ \\text{atm}$ at $25\\ ^\\circ\\text{C}$ and a density of $1.02\\ \\text{g/mL}$. Find its boiling point ($K_b = 0.52\\ ^\\circ\\text{C}\\cdot\\text{kg/mol}$).",
        "steps": [
          "1. Convert temperature to Kelvin: $T = 25 + 273 = 298\\ \\text{K}$.",
          "2. Find molarity from $\\Pi = MRT$: $M = \\frac{6.11}{0.082 \\times 298} = 0.250\\ \\text{mol/L}$.",
          "3. Take $1\\ \\text{L}$ of solution: total mass $= 1{,}000\\ \\text{mL} \\times 1.02\\ \\text{g/mL} = 1{,}020\\ \\text{g}$. Mass of urea $= 0.250\\ \\text{mol} \\times 60\\ \\text{g/mol} = 15.0\\ \\text{g}$.",
          "4. Mass of water (solvent) $= 1{,}020 - 15.0 = 1{,}005\\ \\text{g} = 1.005\\ \\text{kg}$, so molality $m = \\frac{0.250}{1.005} = 0.249\\ \\text{mol/kg}$.",
          "5. Compute boiling point: $\\Delta t_b = K_b m = 0.52 \\times 0.249 = +0.129\\ ^\\circ\\text{C} \\Rightarrow t_b = 100 + 0.129 = 100.13\\ ^\\circ\\text{C}$."
        ],
        "answer": "$t_b = 100.13\\ ^\\circ\\text{C}$"
      }
    ]
  },
  "questions": [
    {
      "id": "6.1-q1",
      "number": 1,
      "type": "numeric",
      "prompt": "A sugar solution is made by mixing $180\\ \\text{g}$ of sucrose ($M = 342\\ \\text{g/mol}$) with $700\\ \\text{g}$ of water. If the vapour pressure of pure water is $0.122\\ \\text{atm}$ at $50\\ ^\\circ\\text{C}$, calculate the vapour pressure of the solution.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "field": {
        "label": "Vapour pressure of solution ($P_t$)",
        "unit": "atm",
        "accepted": [
          0.1204,
          0.12
        ],
        "tolerance": 0.02
      },
      "answerSummary": "$P_t = 0.12\\ \\text{atm}$ ($0.1204\\ \\text{atm}$)",
      "solutionSteps": [
        "$n_B\\text{ (sucrose)} = \\frac{180}{342} = 0.526\\ \\text{mol}$; $n_A\\text{ (water)} = \\frac{700}{18} = 38.89\\ \\text{mol}$.",
        "$X_A = \\frac{38.89}{38.89 + 0.526} = 0.9866$.",
        "$P_t = X_A \\cdot P_A^{\\circ} = 0.9866 \\times 0.122 = 0.1204 \\approx 0.12\\ \\text{atm}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "6.1-q2",
      "number": 2,
      "type": "multipart",
      "fundamental": true,
      "fundamentalTag": "Raoult's law multi-solute",
      "prompt": "The vapour pressure of water at $20\\ ^\\circ\\text{C}$ is $17.5\\ \\text{mmHg}$. For a solution containing $0.25\\ \\text{mol}$ of cane sugar ($\\text{C}_{12}\\text{H}_{22}\\text{O}_{11}$) and $75\\ \\text{g}$ of urea, $\\text{CO(NH}_2)_2$ ($M = 60$), per kg of water, calculate the vapour pressure and the lowering of vapour pressure.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "fields": [
        {
          "id": "pt",
          "label": "Vapour pressure of solution ($P_t$)",
          "unit": "mmHg",
          "accepted": [
            17.04
          ],
          "tolerance": 0.02
        },
        {
          "id": "dp",
          "label": "Lowering of vapour pressure ($\\Delta P$)",
          "unit": "mmHg",
          "accepted": [
            0.46
          ],
          "tolerance": 0.02,
          "absTolerance": 0.02
        }
      ],
      "answerSummary": "$P_t = 17.04\\ \\text{mmHg}$; $\\Delta P = 0.46\\ \\text{mmHg}$",
      "solutionSteps": [
        "Both cane sugar and urea are non-electrolytes ($i = 1$). Total solute moles: $n_B = 0.25 + \\frac{75}{60} = 0.25 + 1.25 = 1.50\\ \\text{mol}$.",
        "Solvent moles (per $1{,}000\\ \\text{g}$ water): $n_A = \\frac{1{,}000}{18} = 55.56\\ \\text{mol}$.",
        "$X_A = \\frac{55.56}{55.56 + 1.50} = \\frac{55.56}{57.06} = 0.9737 \\Rightarrow P_t = 0.9737 \\times 17.5 = 17.04\\ \\text{mmHg}$.",
        "$\\Delta P = P_A^{\\circ} - P_t = 17.5 - 17.04 = 0.46\\ \\text{mmHg}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "6.1-q3",
      "number": 3,
      "type": "multipart",
      "fundamental": true,
      "fundamentalTag": "Electrolyte bp/fp & V.P.-T curve",
      "prompt": "A solution is prepared from $3\\ \\text{g}$ of $\\text{NaOH}$ ($M = 40\\ \\text{g/mol}$) and $75\\ \\text{g}$ of water. If the Van't Hoff factor is $1.83$ ($K_f = -1.86$, $K_b = 0.521\\ ^\\circ\\text{C}\\cdot\\text{kg/mol}$): (1) calculate the boiling point and freezing point; (2) what kind of solution is it? (3) draw the vapour pressure–temperature curve showing your results.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "fields": [
        {
          "id": "tb",
          "label": "(1a) Boiling point ($t_b$)",
          "unit": "°C",
          "accepted": [
            100.953,
            100.95
          ],
          "tolerance": 0.02
        },
        {
          "id": "tf",
          "label": "(1b) Freezing point ($t_f$)",
          "unit": "°C",
          "accepted": [
            -3.404,
            -3.4
          ],
          "tolerance": 0.02
        },
        {
          "id": "kind",
          "label": "(2) Kind of solution",
          "inputType": "select",
          "options": [
            "Solid in liquid",
            "Liquid in liquid",
            "Gas in liquid",
            "Solid in solid"
          ],
          "correct": "Solid in liquid"
        }
      ],
      "answerSummary": "(1) $t_b = 100.953\\ ^\\circ\\text{C}$; $t_f = -3.404\\ ^\\circ\\text{C}$; (2) Solid in liquid; (3) See labelled vapour pressure–temperature diagram below.",
      "solutionSteps": [
        "Molality: $m = \\left(\\frac{3}{40}\\right) \\times \\left(\\frac{1{,}000}{75}\\right) = 1.00\\ \\text{mol/kg}$, with $i = 1.83$.",
        "(1a) $\\Delta t_b = i\\,K_b\\,m = 1.83 \\times 0.521 \\times 1.00 = +0.953\\ ^\\circ\\text{C} \\Rightarrow t_b = 100 + 0.953 = 100.953\\ ^\\circ\\text{C}$.",
        "(1b) $\\Delta t_f = i\\,K_f\\,m = 1.83 \\times (-1.86) \\times 1.00 = -3.404\\ ^\\circ\\text{C} \\Rightarrow t_f = 0 - 3.404 = -3.404\\ ^\\circ\\text{C}$.",
        "(2) Solid in liquid (non-volatile solid $\\text{NaOH}$ dissolved in liquid water).",
        "(3) Check your sketched vapour pressure–temperature curve against the labelled solution diagram below."
      ],
      "solutionTable": null,
      "solutionDiagram": "diagrams/image46.png",
      "solutionDiagramCaption": "Solution diagram for Q3: vapour pressure vs. temperature curve showing t_f = −3.404 °C and t_b = 100.953 °C."
    },
    {
      "id": "6.1-q4",
      "number": 4,
      "type": "numeric",
      "prompt": "A solution of $2\\ \\text{g}$ of $\\text{CaCl}_2$ ($M = 111\\ \\text{g/mol}$) in $98\\ \\text{g}$ of water freezes at $-0.88\\ ^\\circ\\text{C}$. What is the Van't Hoff factor for this solution? ($K_f = -1.86\\ ^\\circ\\text{C}\\cdot\\text{kg/mol}$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "field": {
        "label": "Van't Hoff factor ($i$)",
        "unit": "",
        "accepted": [
          2.573,
          2.57
        ],
        "tolerance": 0.02
      },
      "answerSummary": "$i = 2.57$",
      "solutionSteps": [
        "$m = \\left(\\frac{2}{111}\\right) \\times \\left(\\frac{1{,}000}{98}\\right) = 0.1839\\ \\text{mol/kg}$.",
        "$\\Delta t_f = -0.88 - 0 = -0.88\\ ^\\circ\\text{C}$.",
        "$-0.88 = i \\times (-1.86) \\times 0.1839 \\Rightarrow i = 2.573 \\approx 2.57$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "6.1-q5",
      "number": 5,
      "type": "numeric",
      "prompt": "$0.85\\ \\text{g}$ of toluene lowers the freezing point of $100\\ \\text{g}$ of benzene by $0.47\\ ^\\circ\\text{C}$. Calculate the molar mass of toluene. ($K_f$ of benzene $= -5.12\\ ^\\circ\\text{C}\\cdot\\text{kg/mol}$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "field": {
        "label": "Molar mass of toluene ($M$)",
        "unit": "g/mol",
        "accepted": [
          92.6,
          93.4
        ],
        "tolerance": 0.02
      },
      "answerSummary": "$M(\\text{toluene}) = 92.6\\ \\text{g/mol}$ (source rounding: $93.4\\ \\text{g/mol}$)",
      "solutionSteps": [
        "$\\Delta t_f = K_f \\cdot m \\Rightarrow -0.47 = -5.12\\,m \\Rightarrow m = 0.0918\\ \\text{mol/kg}$.",
        "$0.0918 = \\left(\\frac{0.85}{M}\\right) \\times \\left(\\frac{1{,}000}{100}\\right) \\Rightarrow M = 92.6\\ \\text{g/mol}$.",
        "(Note: rounding $m$ early to $0.091\\ \\text{mol/kg}$ gives the source variant $93.4\\ \\text{g/mol}$; both are accepted.)"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "6.1-q6",
      "number": 6,
      "type": "numeric",
      "prompt": "$0.30\\ \\text{g}$ of an unknown non-electrolyte dissolved in $30\\ \\text{g}$ of $\\text{CCl}_4$ elevates its boiling point by $0.392\\ ^\\circ\\text{C}$ ($K_b = 5.02\\ ^\\circ\\text{C}\\cdot\\text{kg/mol}$). Calculate the molar mass of the unknown.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "field": {
        "label": "Molar mass of unknown ($M_s$)",
        "unit": "g/mol",
        "accepted": [
          128.1,
          128.06
        ],
        "tolerance": 0.02
      },
      "answerSummary": "$M_s = 128.1\\ \\text{g/mol}$",
      "solutionSteps": [
        "$\\Delta t_b = K_b \\cdot \\left(\\frac{W_s}{M_s}\\right) \\cdot \\left(\\frac{1{,}000}{W_L}\\right) \\Rightarrow 0.392 = 5.02 \\times \\left(\\frac{0.30}{M_s}\\right) \\times \\left(\\frac{1{,}000}{30}\\right)$.",
        "$M_s = \\frac{5.02 \\times 10}{0.392} = 128.1\\ \\text{g/mol}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "6.1-q7",
      "number": 7,
      "type": "numeric",
      "fundamental": true,
      "fundamentalTag": "Molar mass from fp & density",
      "prompt": "$1.45\\ \\text{g}$ of an unknown non-electrolyte dissolved in $25\\ \\text{mL}$ of benzene ($d = 0.879\\ \\text{g/mL}$, $K_f = -5.12\\ ^\\circ\\text{C}\\cdot\\text{kg/mol}$, $\\text{F.P.} = 5.5\\ ^\\circ\\text{C}$) gives a solution that freezes at $4.25\\ ^\\circ\\text{C}$. Find the molar mass of the solute.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "field": {
        "label": "Molar mass of solute ($M_s$)",
        "unit": "g/mol",
        "accepted": [
          270.3,
          270.27
        ],
        "tolerance": 0.02
      },
      "answerSummary": "$M_s = 270.3\\ \\text{g/mol}$",
      "solutionSteps": [
        "Solvent mass: $W_L = 25 \\times 0.879 = 21.975\\ \\text{g}$; $\\Delta t_f = 4.25 - 5.5 = -1.25\\ ^\\circ\\text{C}$.",
        "$-1.25 = -5.12 \\times \\left(\\frac{1.45}{M_s}\\right) \\times \\left(\\frac{1{,}000}{21.975}\\right) \\Rightarrow M_s = \\frac{5.12 \\times 1.45 \\times 1{,}000}{1.25 \\times 21.975} = 270.3\\ \\text{g/mol}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "6.1-q8",
      "number": 8,
      "type": "numeric",
      "prompt": "Calculate the vapour pressure of a $1.00\\ m$ aqueous solution of a non-volatile non-electrolyte at $50\\ ^\\circ\\text{C}$. ($P^{\\circ}$ of water at $50\\ ^\\circ\\text{C} = 0.122\\ \\text{atm}$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "field": {
        "label": "Vapour pressure of solution ($P_t$)",
        "unit": "atm",
        "accepted": [
          0.1198,
          0.12
        ],
        "tolerance": 0.02
      },
      "answerSummary": "$P_t = 0.12\\ \\text{atm}$ ($0.1198\\ \\text{atm}$)",
      "solutionSteps": [
        "$1.00\\ m$ means $1.00\\ \\text{mol}$ of solute in $1{,}000\\ \\text{g}$ of water ($n_A = \\frac{1{,}000}{18} = 55.56\\ \\text{mol}$).",
        "$X_A = \\frac{55.56}{55.56 + 1.00} = 0.9823$.",
        "$P_t = X_A \\cdot P_A^{\\circ} = 0.9823 \\times 0.122 = 0.1198 \\approx 0.12\\ \\text{atm}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "6.1-q9",
      "number": 9,
      "type": "numeric",
      "fundamental": true,
      "fundamentalTag": "Reverse Raoult's law solute mass",
      "prompt": "What mass of sucrose ($M = 342\\ \\text{g/mol}$) must be dissolved in $552\\ \\text{g}$ of water to give a solution whose vapour pressure is $2\\ \\text{mmHg}$ less than that of pure water at $20\\ ^\\circ\\text{C}$? ($P^{\\circ} = 17.5\\ \\text{mmHg}$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "field": {
        "label": "Mass of sucrose",
        "unit": "g",
        "accepted": [
          1353,
          1348.8,
          1353.3
        ],
        "tolerance": 0.02
      },
      "answerSummary": "$m(\\text{sucrose}) = 1{,}353\\ \\text{g}$ (source rounding: $1{,}348.8\\ \\text{g}$)",
      "solutionSteps": [
        "$\\frac{\\Delta P}{P^{\\circ}} = X_B \\Rightarrow \\frac{2}{17.5} = 0.1143 = \\frac{n_B}{n_B + 552/18}$.",
        "$n_A = \\frac{552}{18} = 30.67\\ \\text{mol} \\Rightarrow n_B = \\frac{0.1143 \\times 30.67}{1 - 0.1143} = 3.957\\ \\text{mol}$.",
        "$m = 3.957 \\times 342 = 1{,}353\\ \\text{g}$. (Rounding $X_B$ early to $0.114$ gives $1{,}348.8\\ \\text{g}$; both are accepted.)"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "6.1-q10",
      "number": 10,
      "type": "numeric",
      "fundamental": true,
      "fundamentalTag": "Boiling to freezing point shortcut",
      "prompt": "An aqueous solution boils at $102.5\\ ^\\circ\\text{C}$. What is its freezing point? ($K_b = 0.521$, $K_f = -1.86\\ ^\\circ\\text{C}\\cdot\\text{kg/mol}$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "field": {
        "label": "Freezing point ($t_f$)",
        "unit": "°C",
        "accepted": [
          -8.93,
          -8.925
        ],
        "tolerance": 0.02
      },
      "answerSummary": "$t_f = -8.93\\ ^\\circ\\text{C}$",
      "solutionSteps": [
        "$\\Delta t_b = 102.5 - 100 = 2.5\\ ^\\circ\\text{C} \\Rightarrow i \\cdot m = \\frac{2.5}{0.521} = 4.798\\ \\text{mol/kg}$.",
        "$\\Delta t_f = (i \\cdot m) \\cdot K_f = 4.798 \\times (-1.86) = -8.925\\ ^\\circ\\text{C} \\Rightarrow t_f \\approx -8.93\\ ^\\circ\\text{C}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "6.1-q11",
      "number": 11,
      "type": "multipart",
      "prompt": "$1.19\\ \\text{g}$ of $\\text{NaNO}_3$ ($M = 85\\ \\text{g/mol}$) is dissolved in $100\\ \\text{g}$ of water ($\\approx 0.1\\ \\text{L}$) at $27\\ ^\\circ\\text{C}$. The solution boils at $100.13\\ ^\\circ\\text{C}$ ($K_b = 0.53\\ ^\\circ\\text{C}\\cdot\\text{kg/mol}$). Calculate the Van't Hoff factor and the osmotic pressure ($\\Pi$) of the solution.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "fields": [
        {
          "id": "i",
          "label": "Van't Hoff factor ($i$)",
          "unit": "",
          "accepted": [
            1.75,
            1.752
          ],
          "tolerance": 0.02
        },
        {
          "id": "pi",
          "label": "Osmotic pressure ($\\Pi$)",
          "unit": "atm",
          "accepted": [
            6.03,
            6.027
          ],
          "tolerance": 0.02
        }
      ],
      "answerSummary": "$i = 1.75$; $\\Pi = 6.03\\ \\text{atm}$",
      "solutionSteps": [
        "$m = \\left(\\frac{1.19}{85}\\right) \\times \\left(\\frac{1{,}000}{100}\\right) = 0.14\\ \\text{mol/kg}$.",
        "$\\Delta t_b = 100.13 - 100 = 0.13 = i \\times 0.53 \\times 0.14 \\Rightarrow i = 1.75$.",
        "$M \\approx \\frac{0.014\\ \\text{mol}}{0.1\\ \\text{L}} = 0.14\\ \\text{mol/L}$, $T = 27 + 273 = 300\\ \\text{K}$.",
        "$\\Pi = i\\,M\\,R\\,T = 1.75 \\times 0.14 \\times 0.082 \\times 300 = 6.03\\ \\text{atm}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "6.1-q12",
      "number": 12,
      "type": "numeric",
      "prompt": "The osmotic pressure of a $0.01\\ M$ solution of $\\text{MgSO}_4$ at $25\\ ^\\circ\\text{C}$ is $0.318\\ \\text{atm}$. Calculate the Van't Hoff factor ($i$).",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "field": {
        "label": "Van't Hoff factor ($i$)",
        "unit": "",
        "accepted": [
          1.3,
          1.3
        ],
        "tolerance": 0.02
      },
      "answerSummary": "$i = 1.3$",
      "solutionSteps": [
        "$T = 25 + 273 = 298\\ \\text{K}$.",
        "$\\Pi = i\\,M\\,R\\,T \\Rightarrow 0.318 = i \\times 0.01 \\times 0.082 \\times 298 \\Rightarrow i = 1.30$ (less than the theoretical $2$ because of ion pairing)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "6.1-q13",
      "number": 13,
      "type": "multipart",
      "fundamental": true,
      "fundamentalTag": "Salt formula AClx from Van't Hoff i",
      "prompt": "$1.335\\ \\text{g}$ of salt $\\text{ACl}_x$ ($M = 133.5\\ \\text{g/mol}$) is dissolved in $100\\ \\text{g}$ of water and the solution freezes at $-0.69\\ ^\\circ\\text{C}$ ($K_f = -1.86$). Find: (1) Van't Hoff factor $i$; (2) value of $x$; (3) osmotic pressure at $25\\ ^\\circ\\text{C}$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "fields": [
        {
          "id": "i",
          "label": "(1) Van't Hoff factor ($i$)",
          "unit": "",
          "accepted": [
            3.7,
            3.71
          ],
          "tolerance": 0.02
        },
        {
          "id": "x",
          "label": "(2) Integer value of $x$",
          "unit": "",
          "accepted": [
            3
          ],
          "tolerance": 0.01
        },
        {
          "id": "pi",
          "label": "(3) Osmotic pressure ($\\Pi$) at $25\\ ^\\circ\\text{C}$",
          "unit": "atm",
          "accepted": [
            9.04,
            9.065
          ],
          "tolerance": 0.02
        }
      ],
      "answerSummary": "(1) $i = 3.7$; (2) $x = 3$ ($\\text{ACl}_3$); (3) $\\Pi = 9.04\\ \\text{atm}$",
      "solutionSteps": [
        "$m = \\left(\\frac{1.335}{133.5}\\right) \\times \\left(\\frac{1{,}000}{100}\\right) = 0.10\\ \\text{mol/kg}$.",
        "(1) $\\Delta t_f = -0.69 = i \\times (-1.86) \\times 0.10 \\Rightarrow i = 3.7$.",
        "(2) $\\text{ACl}_x \\rightarrow \\text{A}^{x+} + x\\,\\text{Cl}^-$ produces $(1 + x)$ ions $\\approx 3.7 \\Rightarrow x \\approx 2.7 \\Rightarrow x = 3$ (formula $\\text{ACl}_3$, ideal $i = 4$).",
        "(3) With $M \\approx 0.10\\ \\text{mol/L}$ and $T = 298\\ \\text{K}$: $\\Pi = i\\,M\\,R\\,T = 3.7 \\times 0.10 \\times 0.082 \\times 298 = 9.04\\ \\text{atm}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "6.1-q14",
      "number": 14,
      "type": "numeric",
      "fundamental": true,
      "fundamentalTag": "Binary mixture % via osmotic pressure",
      "prompt": "A $10.2\\ \\text{g}$ mixture of $\\text{NaCl}$ ($M = 58.5$) and sucrose ($M = 342$) is dissolved in enough water to make $250\\ \\text{mL}$ of solution. The osmotic pressure of the solution is $7.32\\ \\text{atm}$ at $23\\ ^\\circ\\text{C}$. Find the mass % of $\\text{NaCl}$ in the mixture.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "field": {
        "label": "Mass % of $\\text{NaCl}$",
        "unit": "%",
        "accepted": [
          31.5,
          31.1,
          14.3
        ],
        "tolerance": 0.02
      },
      "answerSummary": "% $\\text{NaCl} = 31.5\\%$ (source rounding: $31.1\\%$; with $i=2$ dissociation: $14.3\\%$)",
      "solutionSteps": [
        "$T = 23 + 273 = 296\\ \\text{K}$; $\\Pi V = nRT \\Rightarrow n = \\frac{7.32 \\times 0.250}{0.082 \\times 296} = 0.0754\\ \\text{mol}$.",
        "Let mass of $\\text{NaCl} = x$ and mass of sucrose $= 10.2 - x$. Following the workbook source (counting $\\text{NaCl}$ as $1$ particle per formula unit):",
        "$\\frac{x}{58.5} + \\frac{10.2 - x}{342} = 0.0754 \\Rightarrow 0.01417\\,x = 0.04558 \\Rightarrow x = 3.216\\ \\text{g}$.",
        "$\\text{\\% NaCl} = \\left(\\frac{3.216}{10.2}\\right) \\times 100\\% = 31.5\\%$ (source rounds to $31.1\\%$).",
        "(Note: if complete dissociation of $\\text{NaCl}$ with $i = 2$ is included, $\\frac{2x}{58.5} + \\frac{10.2 - x}{342} = 0.0754 \\Rightarrow x = 1.46\\ \\text{g}$, or $14.3\\%$. All three values are accepted.)"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "6.1-q15",
      "number": 15,
      "type": "multipart",
      "fundamental": true,
      "fundamentalTag": "Osmotic pressure + density -> bp/fp",
      "prompt": "An aqueous glucose solution ($M = 180\\ \\text{g/mol}$) has an osmotic pressure of $10.50\\ \\text{atm}$ at $298\\ \\text{K}$. The density of the solution is $1.16\\ \\text{g/mL}$. Calculate its boiling point and freezing point. ($K_b = 0.512$, $K_f = -1.86$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "fields": [
        {
          "id": "tb",
          "label": "Boiling point ($t_b$)",
          "unit": "°C",
          "accepted": [
            100.203,
            100.2
          ],
          "tolerance": 0.02
        },
        {
          "id": "tf",
          "label": "Freezing point ($t_f$)",
          "unit": "°C",
          "accepted": [
            -0.738,
            -0.74
          ],
          "tolerance": 0.02
        }
      ],
      "answerSummary": "$t_b = 100.203\\ ^\\circ\\text{C}$; $t_f = -0.738\\ ^\\circ\\text{C}$",
      "solutionSteps": [
        "Take $1\\ \\text{L}$ of solution: $n = \\frac{\\Pi V}{RT} = \\frac{10.50 \\times 1}{0.082 \\times 298} = 0.4297\\ \\text{mol} = 0.4297 \\times 180 = 77.3\\ \\text{g}$ glucose.",
        "Mass of $1\\ \\text{L}$ solution $= 1{,}000 \\times 1.16 = 1{,}160\\ \\text{g} \\Rightarrow$ mass of water $= 1{,}160 - 77.3 = 1{,}082.7\\ \\text{g}$.",
        "Molality: $m = \\frac{0.4297}{1.0827} = 0.3969\\ \\text{mol/kg}$.",
        "$\\Delta t_b = 0.512 \\times 0.3969 = +0.203\\ ^\\circ\\text{C} \\Rightarrow t_b = 100.203\\ ^\\circ\\text{C}$.",
        "$\\Delta t_f = -1.86 \\times 0.3969 = -0.738\\ ^\\circ\\text{C} \\Rightarrow t_f = -0.738\\ ^\\circ\\text{C}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "6.1-q16",
      "number": 16,
      "type": "numeric",
      "prompt": "Calculate the freezing point of a car radiator solution containing $724\\ \\text{g}$ of ethylene glycol ($\\text{C}_2\\text{H}_6\\text{O}_2$, $M = 62.07\\ \\text{g/mol}$, non-electrolyte) in $2{,}603\\ \\text{g}$ of water ($K_f = -1.86\\ ^\\circ\\text{C}\\cdot\\text{kg/mol}$).",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "field": {
        "label": "Freezing point ($t_f$)",
        "unit": "°C",
        "accepted": [
          -8.33,
          -8.335
        ],
        "tolerance": 0.02
      },
      "answerSummary": "$t_f = -8.33\\ ^\\circ\\text{C}$",
      "solutionSteps": [
        "$m = \\left(\\frac{724}{62.07}\\right) \\times \\left(\\frac{1{,}000}{2{,}603}\\right) = 4.481\\ \\text{mol/kg}$.",
        "$\\Delta t_f = -1.86 \\times 4.481 = -8.33\\ ^\\circ\\text{C} \\Rightarrow t_f = -8.33\\ ^\\circ\\text{C}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "6.1-q17",
      "number": 17,
      "type": "numeric",
      "fundamental": true,
      "fundamentalTag": "Two-beaker vapour pressure equilibrium",
      "prompt": "Two open beakers are placed in a closed container. Beaker A has $0.15\\ \\text{mol}$ of naphthalene in $100\\ \\text{g}$ of benzene; Beaker B has $31\\ \\text{g}$ of an unknown non-volatile non-electrolyte in $100\\ \\text{g}$ of benzene. At equilibrium Beaker A has lost $7.0\\ \\text{g}$ of benzene. Find the molar mass of the unknown.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "field": {
        "label": "Molar mass of unknown ($M$)",
        "unit": "g/mol",
        "accepted": [
          179.6,
          180
        ],
        "tolerance": 0.02
      },
      "answerSummary": "$M_{\\text{unknown}} \\approx 180\\ \\text{g/mol}$ ($179.6\\ \\text{g/mol}$)",
      "solutionSteps": [
        "Benzene evaporates from Beaker A and condenses into Beaker B until both solutions have equal vapour pressure (hence equal mole fraction / molality).",
        "At equilibrium, Beaker A has $100 - 7.0 = 93\\ \\text{g}$ benzene and Beaker B has $100 + 7.0 = 107\\ \\text{g}$ benzene.",
        "$\\frac{0.15}{93} = \\frac{n_B}{107} \\Rightarrow n_B = 0.1726\\ \\text{mol} \\Rightarrow M = \\frac{31}{0.1726} = 179.6 \\approx 180\\ \\text{g/mol}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "6.1-q18",
      "number": 18,
      "type": "multipart",
      "fundamental": true,
      "fundamentalTag": "Macromolecule molar mass via osmosis",
      "prompt": "$1.50\\ \\text{g}$ of the blood protein hemocyanin is dissolved in $0.250\\ \\text{L}$ of water at $4\\ ^\\circ\\text{C}$. Its osmotic pressure is $0.00342\\ \\text{atm}$. Calculate: (1) Molar mass of hemocyanin; (2) Molarity; (3) Freezing point of the solution (assume $m \\approx M$, $K_f = -1.86\\ ^\\circ\\text{C}\\cdot\\text{kg/mol}$).",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "fields": [
        {
          "id": "mm",
          "label": "(1) Molar mass of hemocyanin",
          "unit": "g/mol",
          "accepted": [
            39850,
            39870
          ],
          "tolerance": 0.02
        },
        {
          "id": "molarity",
          "label": "(2) Molarity ($M$)",
          "unit": "mol/L",
          "accepted": [
            0.0001506,
            0.0001505
          ],
          "tolerance": 0.02
        },
        {
          "id": "tf",
          "label": "(3) Freezing point ($t_f$)",
          "unit": "°C",
          "accepted": [
            -0.00028
          ],
          "tolerance": 0.02
        }
      ],
      "answerSummary": "(1) $M = 39{,}850\\ \\text{g/mol}$; (2) $1.506 \\times 10^{-4}\\ M$; (3) $t_f = -2.80 \\times 10^{-4}\\ ^\\circ\\text{C}$",
      "solutionSteps": [
        "$T = 4 + 273 = 277\\ \\text{K}$.",
        "(2) $M_{\\text{conc}} = \\frac{\\Pi}{RT} = \\frac{0.00342}{0.082 \\times 277} = 1.506 \\times 10^{-4}\\ \\text{mol/L}$.",
        "Moles of protein: $n = M_{\\text{conc}} \\times V = 1.506 \\times 10^{-4} \\times 0.250 = 3.764 \\times 10^{-5}\\ \\text{mol}$.",
        "(1) Molar mass $= \\frac{1.50}{3.764 \\times 10^{-5}} = 39{,}850\\ \\text{g/mol}$.",
        "(3) $\\Delta t_f = -1.86 \\times 1.506 \\times 10^{-4} = -2.80 \\times 10^{-4}\\ ^\\circ\\text{C} \\Rightarrow t_f = -2.80 \\times 10^{-4}\\ ^\\circ\\text{C}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "6.1-q19",
      "number": 19,
      "type": "multipart",
      "fundamental": true,
      "fundamentalTag": "Electrolyte i in Raoult's law",
      "prompt": "$2.0\\ \\text{g}$ of $\\text{NiSO}_4$ ($M = 154.7\\ \\text{g/mol}$) is dissolved in $198\\ \\text{g}$ of water and the solution freezes at $-0.15\\ ^\\circ\\text{C}$ ($K_f = -1.86$). Calculate the Van't Hoff factor ($i$). Also, what is the vapour pressure at $45\\ ^\\circ\\text{C}$ ($P^{\\circ} = 71.93\\ \\text{mmHg}$) of a $1.50\\ m$ aqueous solution of $\\text{K}_2\\text{CO}_3$ (complete dissociation, $i = 3$)?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "fields": [
        {
          "id": "i",
          "label": "Van't Hoff factor $i$ of $\\text{NiSO}_4$",
          "unit": "",
          "accepted": [
            1.24,
            1.235
          ],
          "tolerance": 0.02
        },
        {
          "id": "psoln",
          "label": "Vapour pressure of $1.50\\ m$ $\\text{K}_2\\text{CO}_3$ solution",
          "unit": "mmHg",
          "accepted": [
            66.54
          ],
          "tolerance": 0.02
        }
      ],
      "answerSummary": "$i(\\text{NiSO}_4) = 1.24$; $P_{\\text{soln}}(\\text{K}_2\\text{CO}_3) = 66.54\\ \\text{mmHg}$",
      "solutionSteps": [
        "Part 1: $m = \\left(\\frac{2.0}{154.7}\\right) \\times \\left(\\frac{1{,}000}{198}\\right) = 0.0653\\ \\text{mol/kg}$; $-0.15 = i(-1.86)(0.0653) \\Rightarrow i = 1.24$.",
        "Part 2: $1.50\\ m$ $\\text{K}_2\\text{CO}_3$ gives $i \\cdot n_B = 3 \\times 1.50 = 4.50\\ \\text{mol}$ of particles in $n_A = \\frac{1{,}000}{18} = 55.56\\ \\text{mol}$ of $\\text{H}_2\\text{O}$.",
        "$X_A = \\frac{55.56}{55.56 + 4.50} = 0.9251 \\Rightarrow P_{\\text{soln}} = 0.9251 \\times 71.93 = 66.54\\ \\text{mmHg}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "6.1-q20",
      "number": 20,
      "type": "mcq",
      "prompt": "What is the Van't Hoff factor of $\\text{CrCl}_3$ if $0.15\\ m$ $\\text{CrCl}_3(aq)$ freezes at $-0.91\\ ^\\circ\\text{C}$? ($K_f = -1.86\\ ^\\circ\\text{C}\\cdot\\text{kg/mol}$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$4$"
        },
        {
          "key": "b",
          "label": "$11.7$"
        },
        {
          "key": "c",
          "label": "$3.26$"
        },
        {
          "key": "d",
          "label": "$1$"
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) $3.26$",
      "solutionSteps": [
        "$\\Delta t_f = i\\,K_f\\,m \\Rightarrow -0.91 = i \\times (-1.86) \\times 0.15 \\Rightarrow i = 3.26$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "6.1-q21",
      "number": 21,
      "type": "mcq",
      "prompt": "The evaporation of an aqueous solution of sugar causes its molarity to:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Decrease"
        },
        {
          "key": "b",
          "label": "Remain unchanged"
        },
        {
          "key": "c",
          "label": "Increase"
        },
        {
          "key": "d",
          "label": "Either (a) or (b), depending on the concentration"
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) Increase",
      "solutionSteps": [
        "Only water evaporates; the same moles of non-volatile sugar remain in a smaller solution volume, so the molarity $M = n/V$ increases."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "6.1-q22",
      "number": 22,
      "type": "mcq",
      "fundamental": true,
      "fundamentalTag": "Equimolar non-electrolytes concept",
      "prompt": "Equimolar aqueous solutions of urea, glucose, and sucrose have:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Different boiling point elevations"
        },
        {
          "key": "b",
          "label": "The same boiling point elevation"
        },
        {
          "key": "c",
          "label": "Zero vapour pressure"
        },
        {
          "key": "d",
          "label": "Different osmotic pressures"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) The same boiling point elevation",
      "solutionSteps": [
        "All three are non-electrolytes ($i = 1$); colligative properties depend only on particle concentration, not solute identity."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "6.1-q23",
      "number": 23,
      "type": "mcq",
      "prompt": "$1\\ \\text{kmol}$ of solute dissolved in $2{,}000\\ \\text{kg}$ of water has a molality of:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$0.5\\ \\text{mol/kg}$"
        },
        {
          "key": "b",
          "label": "$2.0\\ \\text{mol/kg}$"
        },
        {
          "key": "c",
          "label": "$500\\ \\text{mol/kg}$"
        },
        {
          "key": "d",
          "label": "$1.0\\ \\text{mol/kg}$"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) $0.5\\ \\text{mol/kg}$",
      "solutionSteps": [
        "$1\\ \\text{kmol} = 1{,}000\\ \\text{mol} \\Rightarrow m = \\frac{1{,}000\\ \\text{mol}}{2{,}000\\ \\text{kg}} = 0.5\\ \\text{mol/kg}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "6.1-q24",
      "number": 24,
      "type": "mcq",
      "fundamental": true,
      "fundamentalTag": "Reverse osmosis desalination",
      "prompt": "Desalination of seawater is carried out industrially by:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Osmosis"
        },
        {
          "key": "b",
          "label": "Reverse osmosis ($P_{\\text{ext}} > \\Pi$)"
        },
        {
          "key": "c",
          "label": "Sublimation"
        },
        {
          "key": "d",
          "label": "Free expansion"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) Reverse osmosis ($P_{\\text{ext}} > \\Pi$)",
      "solutionSteps": [
        "Applying external pressure greater than osmotic pressure forces pure water from concentrated seawater through a semi-permeable membrane."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "6.1-q25",
      "number": 25,
      "type": "mcq",
      "fundamental": true,
      "fundamentalTag": "Pure vapour pressure factors",
      "prompt": "The vapour pressure of a pure liquid solvent depends on:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Surface area"
        },
        {
          "key": "b",
          "label": "Identity of the solvent and temperature"
        },
        {
          "key": "c",
          "label": "Container volume"
        },
        {
          "key": "d",
          "label": "Mass of liquid"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) Identity of the solvent and temperature",
      "solutionSteps": [
        "Equilibrium vapour pressure depends only on intermolecular forces (solvent identity) and temperature."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "6.1-q26",
      "number": 26,
      "type": "mcq",
      "prompt": "Calculate the mole fraction of $\\text{CH}_3\\text{OH}$ in a $5.2\\ m$ aqueous solution of methanol ($M = 32\\ \\text{g/mol}$; $\\text{H}_2\\text{O} = 18\\ \\text{g/mol}$).",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$0.1$"
        },
        {
          "key": "b",
          "label": "$0.19$"
        },
        {
          "key": "c",
          "label": "$0.086$"
        },
        {
          "key": "d",
          "label": "$0.094$"
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) $0.086$",
      "solutionSteps": [
        "$n(\\text{CH}_3\\text{OH}) = 5.2\\ \\text{mol}$; $n(\\text{H}_2\\text{O}) = \\frac{1{,}000}{18} = 55.56\\ \\text{mol}$.",
        "$X(\\text{CH}_3\\text{OH}) = \\frac{5.2}{5.2 + 55.56} = 0.0856 \\approx 0.086$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "6.1-q27",
      "number": 27,
      "type": "mcq",
      "fundamental": true,
      "fundamentalTag": "Osmosis solvent flow direction",
      "prompt": "Osmosis is defined as the spontaneous flow of ____ through a semi-permeable membrane from ____ to ____ solution.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Solute; concentrated; dilute"
        },
        {
          "key": "b",
          "label": "Solvent; dilute; concentrated"
        },
        {
          "key": "c",
          "label": "Solvent; concentrated; dilute"
        },
        {
          "key": "d",
          "label": "Solute; dilute; concentrated"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) Solvent; dilute; concentrated",
      "solutionSteps": [
        "Only solvent molecules pass through a semi-permeable membrane, moving spontaneously from the dilute side toward higher solute concentration."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "6.1-q28",
      "number": 28,
      "type": "mcq",
      "prompt": "What is the osmotic pressure of a solution prepared from $13.7\\ \\text{g}$ of $\\text{NaCl}$ (completely ionized) and enough water to make $0.500\\ \\text{L}$ of solution at $18\\ ^\\circ\\text{C}$? ($\\text{Na} = 23$, $\\text{Cl} = 35.5$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$0.55\\ \\text{atm}$"
        },
        {
          "key": "b",
          "label": "$1.10\\ \\text{atm}$"
        },
        {
          "key": "c",
          "label": "$22.4\\ \\text{atm}$"
        },
        {
          "key": "d",
          "label": "$17.9\\ \\text{atm}$"
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) $22.4\\ \\text{atm}$",
      "solutionSteps": [
        "$n = \\frac{13.7}{58.5} = 0.2342\\ \\text{mol}$, $i = 2$, $T = 18 + 273 = 291\\ \\text{K}$.",
        "$\\Pi = i\\,\\frac{n}{V}\\,RT = 2 \\times \\frac{0.2342}{0.500} \\times 0.082 \\times 291 = 22.35 \\approx 22.4\\ \\text{atm}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "6.1-q29",
      "number": 29,
      "type": "mcq",
      "fundamental": true,
      "fundamentalTag": "Ranking electrolytes by Van't Hoff i",
      "prompt": "Which of the following aqueous solutions has the highest osmotic pressure at $25\\ ^\\circ\\text{C}$?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$0.2\\ M$ $\\text{KBr}$"
        },
        {
          "key": "b",
          "label": "$0.2\\ M$ $\\text{Al}_2(\\text{SO}_4)_3$"
        },
        {
          "key": "c",
          "label": "$0.2\\ M$ $\\text{NaCl}$"
        },
        {
          "key": "d",
          "label": "$0.2\\ M$ $\\text{Na}_2\\text{SO}_4$"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) $0.2\\ M$ $\\text{Al}_2(\\text{SO}_4)_3$",
      "solutionSteps": [
        "At equal molarity and temperature, $\\Pi \\propto i$. $\\text{Al}_2(\\text{SO}_4)_3 \\rightarrow 2\\,\\text{Al}^{3+} + 3\\,\\text{SO}_4^{2-}$ gives $i = 5$, the largest number of ions (compared with $i = 2$ for $\\text{KBr}$ and $\\text{NaCl}$, and $i = 3$ for $\\text{Na}_2\\text{SO}_4$)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "6.1-q30",
      "number": 30,
      "type": "mcq",
      "prompt": "The boiling point of a solution of $2.40\\ \\text{g}$ of biphenyl ($\\text{C}_{12}\\text{H}_{10}$, $M = 154$) in $75.0\\ \\text{g}$ of benzene is $80.62\\ ^\\circ\\text{C}$. The normal boiling point of benzene is $80.10\\ ^\\circ\\text{C}$. What is the molal boiling point constant ($^\\circ\\text{C}/m$) for benzene?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$2.3$"
        },
        {
          "key": "b",
          "label": "$2.5$"
        },
        {
          "key": "c",
          "label": "$2.2$"
        },
        {
          "key": "d",
          "label": "$2.7$"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) $2.5$",
      "solutionSteps": [
        "$m = \\left(\\frac{2.40}{154}\\right) \\times \\left(\\frac{1{,}000}{75.0}\\right) = 0.2078\\ \\text{mol/kg}$; $\\Delta t_b = 80.62 - 80.10 = 0.52\\ ^\\circ\\text{C}$.",
        "$K_b = \\frac{\\Delta t_b}{m} = \\frac{0.52}{0.2078} = 2.50\\ ^\\circ\\text{C}/m$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "6.1-q31",
      "number": 31,
      "type": "mcq",
      "prompt": "When a non-volatile solute is added to a volatile solvent, the lowering of vapour pressure ($\\Delta P$) is directly proportional to:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Mole fraction of solute ($X_B$)"
        },
        {
          "key": "b",
          "label": "Mole fraction of solvent ($X_A$)"
        },
        {
          "key": "c",
          "label": "External pressure"
        },
        {
          "key": "d",
          "label": "Container height"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) Mole fraction of solute ($X_B$)",
      "solutionSteps": [
        "By Raoult's law for a non-volatile solute: $\\Delta P = P_A^{\\circ} - P_t = X_B \\cdot P_A^{\\circ}$, so $\\Delta P \\propto X_B$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "6.1-q32",
      "number": 32,
      "type": "mcq",
      "prompt": "Adding a non-volatile solute to a pure liquid causes:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "V.P. ↑, B.P. ↓, F.P. ↑"
        },
        {
          "key": "b",
          "label": "V.P. ↓, B.P. ↑, F.P. ↓"
        },
        {
          "key": "c",
          "label": "V.P. ↓, B.P. ↓, F.P. ↓"
        },
        {
          "key": "d",
          "label": "V.P. ↑, B.P. ↑, F.P. ↑"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) V.P. ↓, B.P. ↑, F.P. ↓",
      "solutionSteps": [
        "Lowering of vapour pressure elevates the boiling point and depresses the freezing point."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "6.1-q33",
      "number": 33,
      "type": "mcq",
      "prompt": "Osmotic pressure ($\\Pi$) of a dilute non-electrolyte solution at constant temperature is directly proportional to:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Molarity ($M$)"
        },
        {
          "key": "b",
          "label": "Vapour pressure"
        },
        {
          "key": "c",
          "label": "Surface area"
        },
        {
          "key": "d",
          "label": "Density"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) Molarity ($M$)",
      "solutionSteps": [
        "$\\Pi = M\\,R\\,T$, so at constant temperature $\\Pi$ is directly proportional to molarity $M$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "6.1-q34",
      "number": 34,
      "type": "mcq",
      "prompt": "The vapour pressure of a solvent decreases by $10\\ \\text{mmHg}$ when a non-volatile solute is added with mole fraction $X_B = 0.2$. What mole fraction $X_B$ is required for a decrease of $20\\ \\text{mmHg}$?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$0.1$"
        },
        {
          "key": "b",
          "label": "$0.2$"
        },
        {
          "key": "c",
          "label": "$0.4$"
        },
        {
          "key": "d",
          "label": "$0.8$"
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) $0.4$",
      "solutionSteps": [
        "$\\Delta P = X_B \\cdot P_A^{\\circ}$. Since $\\Delta P$ doubles ($10 \\rightarrow 20\\ \\text{mmHg}$), $X_B$ doubles from $0.2$ to $0.4$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    }
  ]
};
