/* Auto-generated chapter data module (includes workbook + audited source PDF questions) */
window.CHEM_DATA = window.CHEM_DATA || { lessons: {} };

window.CHEM_DATA.lessons["4.1"] = {
  "id": "4.1",
  "chapter": 4,
  "chapterTitle": "Thermochemistry & Rocket Propellants",
  "title": "Heat of Reaction, Formation, Combustion & Enthalpy Calculations",
  "shortTitle": "Enthalpy & Hess's Law",
  "questionCount": 51,
  "explanation": {
    "overview": "Thermochemistry tracks the heat absorbed or evolved during chemical reactions and phase changes using enthalpy ($\\Delta H$). By combining standard heats of formation ($\\Delta H_f^{\\circ}$), combustion stoichiometry, and Hess's Law, you can calculate the exact energy flow for any reaction without running it in the lab.",
    "readingTime": "10 min",
    "sections": [
      {
        "type": "prose",
        "heading": "Enthalpy Change ($\\Delta H$) & Exothermic vs. Endothermic Signs",
        "paragraphs": [
          "The enthalpy change of a reaction is defined as the difference between the total enthalpy of the products and that of the reactants: $\\Delta H = H_{\\text{products}} - H_{\\text{reactants}}$. All standard values ($\\Delta H^{\\circ}$) are measured at the standard state (normal conditions): $P = 1\\ \\text{atm}$ and $T = 25^{\\circ}\\text{C}$ ($298\\ \\text{K}$).",
          "When a reaction evolves (liberates, releases, or gives off) heat to the surroundings, $H_R > H_P$ so $\\Delta H < 0$ (exothermic). In a thermochemical equation, heat can appear on the product side as $A + B \\rightarrow C + D + x\\ \\text{kJ}$ (equivalently $\\Delta H = -x\\ \\text{kJ}$). When a reaction absorbs heat from the surroundings, $H_R < H_P$ so $\\Delta H > 0$ (endothermic), written as $A + B \\rightarrow C + D - x\\ \\text{kJ}$ (or $\\Delta H = +x\\ \\text{kJ}$).",
          "Phase changes follow the same physical logic: going to a less ordered state (melting/fusion, boiling/vaporization, sublimation) absorbs heat ($\\Delta H > 0$, endothermic), whereas going to a more ordered state (condensation, freezing, deposition) evolves heat ($\\Delta H < 0$, exothermic)."
        ]
      },
      {
        "type": "diagram",
        "src": "diagrams/image39.png",
        "caption": "Energy profile diagrams for exothermic ($\\Delta H < 0$, $H_R > H_P$) and endothermic ($\\Delta H > 0$, $H_R < H_P$) reactions."
      },
      {
        "type": "list",
        "heading": "Key Enthalpy Definitions & Mandatory Conditions",
        "intro": "Exam multiple-choice questions frequently test whether an equation strictly meets the definition of formation or combustion:",
        "items": [
          "Heat of Reaction ($\\Delta H_{\\text{rxn}}$): Heat evolved or absorbed when the exact stoichiometric moles written in the balanced equation react completely.",
          "Standard Heat of Formation ($\\Delta H_f^{\\circ}$): Heat evolved or absorbed when 1 mole of a substance is formed from its constituent elements only, with every species in its standard physical state at $25^{\\circ}\\text{C}$ and $1\\ \\text{atm}$ (e.g., $\\text{C(graphite)}$, $\\text{I}_2(s)$, $\\text{Br}_2(l)$, $\\text{H}_2\\text{O}(l)$, $\\text{O}_2(g)$, $\\text{N}_2(g)$). By definition, $\\Delta H_f^{\\circ}(\\text{element in standard state}) = 0$.",
          "Heat of Combustion ($\\Delta H_{\\text{comb}}$): Heat evolved when 1 mole of a substance is completely burned in excess oxygen ($\\text{O}_2$). Complete combustion of any hydrocarbon produces $\\text{CO}_2(g)$ and $\\text{H}_2\\text{O}(l)$ at $25^{\\circ}\\text{C}$ (incomplete combustion produces $\\text{CO}(g)$).",
          "Heat of Vaporization ($\\Delta H_{\\text{vap}}$) & Heat of Fusion ($\\Delta H_{\\text{fus}}$): Heat absorbed to evaporate 1 mole of liquid or melt 1 mole of solid, respectively. Reversing the phase change (condensation or freezing) flips the sign."
        ]
      },
      {
        "type": "table",
        "heading": "Valid vs. Invalid Standard Formation ($\\Delta H_f^{\\circ}$) Equations",
        "intro": "Always verify all three formation rules before saying an equation represents $\\Delta H_f^{\\circ}$:",
        "headers": [
          "Chemical Equation",
          "Represents $\\Delta H_f^{\\circ}$?",
          "Reason"
        ],
        "rows": [
          [
            "$\\text{C(graphite)} + \\text{O}_2(g) \\rightarrow \\text{CO}_2(g)$",
            "Yes",
            "1 mol product, elements only, standard states."
          ],
          [
            "$2\\text{C(graphite)} + 2\\text{O}_2(g) \\rightarrow 2\\text{CO}_2(g)$",
            "No",
            "Forms 2 moles of product instead of 1 mole."
          ],
          [
            "$\\text{CO}(g) + \\frac{1}{2}\\text{O}_2(g) \\rightarrow \\text{CO}_2(g)$",
            "No",
            "$\\text{CO}$ is a compound, not a constituent element (this is $\\Delta H_{\\text{comb}}(\\text{CO})$)."
          ],
          [
            "$\\text{C(diamond)} + \\text{O}_2(g) \\rightarrow \\text{CO}_2(g)$",
            "No",
            "Graphite, not diamond (or gas), is the standard state of carbon."
          ],
          [
            "$\\text{H}_2(g) + \\text{S}(s) + 2\\text{O}_2(g) \\rightarrow \\text{H}_2\\text{SO}_4(l)$",
            "Yes",
            "1 mol $\\text{H}_2\\text{SO}_4$ directly from standard elements."
          ],
          [
            "$\\text{I}_2(s) \\rightarrow \\text{I}_2(g)$",
            "Yes — $\\Delta H_f^{\\circ}(\\text{I}_2, g)$",
            "Starts from standard state $\\text{I}_2(s)$ to form 1 mol $\\text{I}_2(g)$."
          ],
          [
            "$\\text{H}^+(aq) + \\text{Cl}^-(aq) \\rightarrow \\text{HCl}(g)$",
            "No",
            "Reactants are ions, not standard elements ($\\text{H}_2(g)$ and $\\text{Cl}_2(g)$)."
          ]
        ]
      },
      {
        "type": "formula",
        "heading": "Master Enthalpy & Hydrocarbon Combustion Formulas",
        "latex": "\\Delta H_{\\text{rxn}}^{\\circ} = \\sum n_p\\,\\Delta H_f^{\\circ}(\\text{Products}) - \\sum n_r\\,\\Delta H_f^{\\circ}(\\text{Reactants})",
        "note": "Scale to any given sample amount with $q = n \\times \\Delta H_{\\text{rxn}}^{\\circ}$ (dividing by the reactant's stoichiometric coefficient if it is not 1). Complete hydrocarbon combustion balances as $\\text{C}_x\\text{H}_y + \\left(x + \\frac{y}{4}\\right)\\text{O}_2 \\rightarrow x\\,\\text{CO}_2 + \\frac{y}{2}\\,\\text{H}_2\\text{O}$."
      },
      {
        "type": "prose",
        "heading": "Hess's Law of Constant Heat Summation",
        "paragraphs": [
          "Because enthalpy is a state function, the total enthalpy change $\\Delta H$ of a reaction depends only on the initial reactants and final products—never on how many intermediate steps the reaction takes.",
          "To combine known thermochemical equations to build a target equation, apply two algebraic rules: (1) reversing an equation reverses the sign of $\\Delta H$; (2) multiplying (or dividing) an equation by a constant multiplies (or divides) $\\Delta H$ by the same constant. Add the adjusted equations so intermediate species cancel, and sum the adjusted $\\Delta H$ values."
        ]
      },
      {
        "type": "traps",
        "heading": "Common Exam Traps",
        "items": [
          {
            "title": "Physical state mismatch on $\\text{H}_2\\text{O}$",
            "detail": "$\\Delta H_f^{\\circ}(\\text{H}_2\\text{O}, l) = -285.8\\ \\text{kJ/mol}$, whereas $\\Delta H_f^{\\circ}(\\text{H}_2\\text{O}, g) = -241.8\\ \\text{kJ/mol}$. Always check whether products are liquid water or steam (especially in incomplete combustion or high-temperature reactions)."
          },
          {
            "title": "Forgetting stoichiometric coefficients in molar scaling",
            "detail": "If the equation writes $2\\text{C}_4\\text{H}_{10}(g) + 13\\text{O}_2(g) \\rightarrow 8\\text{CO}_2 + 10\\text{H}_2\\text{O}$ with $\\Delta H = -5{,}314\\ \\text{kJ}$, that heat corresponds to 2 moles of butane ($116\\ \\text{g}$), not 1 mole!"
          },
          {
            "title": "Using $22.4\\ \\text{L/mol}$ at $25^{\\circ}\\text{C}$",
            "detail": "Molar volume $22.4\\ \\text{L/mol}$ holds ONLY at STP ($0^{\\circ}\\text{C}, 1\\ \\text{atm}$). At $25^{\\circ}\\text{C}$ ($298\\ \\text{K}$), always compute moles or volume using $PV = nRT$ with $R = 0.082\\ \\text{L}\\cdot\\text{atm}/(\\text{mol}\\cdot\\text{K})$."
          },
          {
            "title": "Dropping efficiency factors or negative signs",
            "detail": "For a 90%-efficient burner, multiply the theoretical heat by $0.90$. And remember that heat evolved/liberated/released is negative ($q < 0$), so when solving for moles burned from $q = n\\,\\Delta H$, both $q$ and $\\Delta H$ carry negative signs (giving positive moles)."
          }
        ]
      },
      {
        "type": "example",
        "title": "Combustion Heat from Standard Enthalpies of Formation",
        "given": "Calculate the heat evolved when $1\\ \\text{m}^3$ ($1{,}000\\ \\text{L}$) of propane ($\\text{C}_3\\text{H}_8$) burns at STP with $90\\%$ combustion efficiency. $\\Delta H_f^{\\circ}$: $\\text{C}_3\\text{H}_8 = -103.8$, $\\text{CO}_2 = -393.5$, $\\text{H}_2\\text{O}(l) = -285.8\\ \\text{kJ/mol}$.",
        "steps": [
          "1. Balance complete combustion: $\\text{C}_3\\text{H}_8(g) + 5\\text{O}_2(g) \\rightarrow 3\\text{CO}_2(g) + 4\\text{H}_2\\text{O}(l)$.",
          "2. Compute molar combustion enthalpy (with $\\Delta H_f^{\\circ}(\\text{O}_2) = 0$): $\\Delta H_{\\text{comb}}^{\\circ} = [3(-393.5) + 4(-285.8)] - [-103.8 + 0] = -2{,}219.9\\ \\text{kJ/mol}$.",
          "3. Apply $90\\%$ efficiency: $\\Delta H_{\\text{eff}} = 0.90 \\times (-2{,}219.9) = -1{,}997.91\\ \\text{kJ/mol}$.",
          "4. Find moles at STP: $n = \\frac{1{,}000\\ \\text{L}}{22.4\\ \\text{L/mol}} = 44.643\\ \\text{mol}$.",
          "5. Scale to total heat released: $q = 44.643 \\times (-1{,}997.91) = -89{,}192\\ \\text{kJ}$."
        ],
        "answer": "$q = -89{,}192\\ \\text{kJ}$ ($89{,}192\\ \\text{kJ}$ released)"
      },
      {
        "type": "example",
        "title": "Finding $\\Delta H_f^{\\circ}$ Using Hess's Law",
        "given": "Given (1) $\\text{C}(s) + \\text{O}_2(g) \\rightarrow \\text{CO}_2(g)$, $\\Delta H_1 = -393.5\\ \\text{kJ}$ and (2) $\\text{CO}(g) + \\frac{1}{2}\\text{O}_2(g) \\rightarrow \\text{CO}_2(g)$, $\\Delta H_2 = -283.0\\ \\text{kJ}$. Find $\\Delta H_f^{\\circ}(\\text{CO}, g)$.",
        "steps": [
          "1. Target equation: $\\text{C}(s) + \\frac{1}{2}\\text{O}_2(g) \\rightarrow \\text{CO}(g)$.",
          "2. Keep Eq. (1) as written ($\\Delta H_1 = -393.5\\ \\text{kJ}$) and reverse Eq. (2) so $\\text{CO}(g)$ moves to the product side: $\\text{CO}_2(g) \\rightarrow \\text{CO}(g) + \\frac{1}{2}\\text{O}_2(g)$, $\\Delta H_2' = +283.0\\ \\text{kJ}$.",
          "3. Add both equations: $\\text{CO}_2(g)$ cancels and $\\frac{1}{2}\\text{O}_2(g)$ remains on the reactant side.",
          "4. Sum enthalpies: $\\Delta H_f^{\\circ}(\\text{CO}) = -393.5 + 283.0 = -110.5\\ \\text{kJ/mol}$."
        ],
        "answer": "$\\Delta H_f^{\\circ}(\\text{CO}, g) = -110.5\\ \\text{kJ/mol}$"
      }
    ]
  },
  "questions": [
    {
      "id": "4.1-q1",
      "number": 1,
      "type": "numeric",
      "prompt": "Calculate the heat evolved on complete combustion of $2.8 g$ of ethylene (${C}_{2}{H}_{4}$) at $25 ^{\\circ}\\text{C}$ and $1 atm$. [$\\Delta {H}_{f}^{\\circ}$: ${C}_{2}{H}_{4}=+52.3$, $C{O}_{2}=-393.5$, ${H}_{2}O(l)=-285.8 kJ/mol$; $C=12$, $H=1$]",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$q=-\\text{141.09} kJ$ ($\\text{141.09} kJ$ evolved)",
      "solutionSteps": [
        "$${C}_{2}{H}_{4}(g)+3{O}_{2}(g)\\rightarrow 2C{O}_{2}(g)+2{H}_{2}O(l)$$",
        "$$\\Delta {H}_{rxn}=[2(-393.5)+2(-285.8)]-[52.3+0]=-1,410.9 kJ/mol\\text{.}$$",
        "$$n({C}_{2}{H}_{4})=\\frac{2.8}{28}=0.1 mol\\text{.}$$",
        "$$q=0.1\\times (-1,410.9)=-141.09 kJ\\text{.}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Heat evolved (q)",
        "unit": "kJ",
        "accepted": [
          -141.09
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": true,
        "signNote": "Magnitude is right — by convention, exothermic heat evolved is written negative (q < 0)."
      }
    },
    {
      "id": "4.1-q2",
      "number": 2,
      "type": "numeric",
      "prompt": "Calculate the heat evolved when $96 g$ of $S{O}_{3}$ reacts with $BaO$ to form $BaS{O}_{4}$ at $298 K$: $BaO(s)+S{O}_{3}(g)\\rightarrow BaS{O}_{4}(s)$. [$\\Delta {H}_{f}^{\\circ}$: $BaO=-553.5$, $S{O}_{3}=-395.7$, $BaS{O}_{4}=-1,473.2 kJ/mol$; $S=32$, $O=16$]",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$q=-\\text{628.8} kJ$",
      "solutionSteps": [
        "$$\\Delta {H}_{rxn}=-1,473.2-(-553.5-395.7)=-524.0 kJ/mol\\text{.}$$",
        "$$n(S{O}_{3})=\\frac{96}{80}=1.2 mol\\text{.}$$",
        "$$q=1.2\\times (-524.0)=-628.8 kJ\\text{.}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Heat evolved (q)",
        "unit": "kJ",
        "accepted": [
          -628.8
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": true,
        "signNote": "Magnitude is right — by convention, exothermic heat evolved is written negative (q < 0)."
      }
    },
    {
      "id": "4.1-q3",
      "number": 3,
      "type": "numeric",
      "prompt": "What volume of methane ($C{H}_{4}$) at $25 ^{\\circ}\\text{C}$ and $1 atm$ must be burned to liberate $6\\times {10}^{4} kJ$ of heat? [$\\Delta {H}_{f}^{\\circ}$: $C{H}_{4}=-74.8$, $C{O}_{2}=-393.5$, ${H}_{2}O(l)=-285.8 kJ/mol$]",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$V(C{H}_{4})=\\text{1,646.8} L$",
      "solutionSteps": [
        "$$C{H}_{4}(g)+2{O}_{2}(g)\\rightarrow C{O}_{2}(g)+2{H}_{2}O(l)$$",
        "$$\\Delta {H}_{rxn}=[-393.5+2(-285.8)]-(-74.8)=-890.3 kJ/mol\\text{.}$$",
        "$$n(C{H}_{4})=\\frac{6\\times {10}^{4}}{890.3}=67.39 mol\\text{.}$$",
        "$$V=\\frac{nRT}{P}=\\frac{67.39\\times 0.082\\times 298}{1}=1,646.8 L\\text{.}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Volume of CH₄",
        "unit": "L",
        "accepted": [
          1646.8,
          1646.7
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      }
    },
    {
      "id": "4.1-q4",
      "number": 4,
      "type": "numeric",
      "prompt": "Calculate the heat released by burning $1 {m}^{3}$ of propane (${C}_{3}{H}_{8}$) at STP if the combustion efficiency is $90\\%$. [$\\Delta {H}_{f}^{\\circ}$: ${C}_{3}{H}_{8}=-103.8$, $C{O}_{2}=-393.5$, ${H}_{2}O(l)=-285.8 kJ/mol$]",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$q=-\\text{89,192} kJ$ ($\\text{90\\%}$ efficiency)",
      "solutionSteps": [
        "$${C}_{3}{H}_{8}(g)+5{O}_{2}(g)\\rightarrow 3C{O}_{2}(g)+4{H}_{2}O(l)$$",
        "$$\\Delta {H}_{rxn}=[3(-393.5)+4(-285.8)]-(-103.8)=-2,219.9 kJ/mol\\text{.}$$",
        "$$n=\\frac{1,000 L}{22.4 L/mol}=44.643 mol\\text{.}$$",
        "${q}_{100}$% $=44.643\\times (-2,219.9)=-99,103 kJ$.",
        "${q}_{90}$% $=0.90\\times (-99,103)=-89,192 kJ$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Heat released (q)",
        "unit": "kJ",
        "accepted": [
          -89192
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": true,
        "signNote": "Magnitude is right — by convention, exothermic heat evolved is written negative (q < 0)."
      }
    },
    {
      "id": "4.1-q5",
      "number": 5,
      "type": "multipart",
      "prompt": "When $1.00 g$ of liquid ethanol (${C}_{2}{H}_{5}OH$) is burned completely in ${O}_{2}$ at $25 ^{\\circ}\\text{C}$, $29.69 kJ$ of heat is evolved. Calculate: (1) Molar heat of combustion of ethanol; (2) $\\Delta {H}_{f}^{\\circ}$ of ${C}_{2}{H}_{5}OH(l)$. [$\\Delta {H}_{f}^{\\circ}$: $C{O}_{2}=-393.5$, ${H}_{2}O(l)=-285.8 kJ/mol$; $C=12$, $H=1$, $O=16$]",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(1) $\\Delta {H}_{comb}=-\\text{1,365.74} kJ/mol$; (2) $\\Delta {H}_{f}^{\\circ}({C}_{2}{H}_{5}OH)=-\\text{278.66} kJ/mol$",
      "solutionSteps": [
        "$$M({C}_{2}{H}_{5}OH)=46 g/mol \\Rightarrow \\Delta {H}_{comb}=46\\times (-29.69)=-1,365.74 kJ/mol\\text{.}$$",
        "$${C}_{2}{H}_{5}OH(l)+3{O}_{2}(g)\\rightarrow 2C{O}_{2}(g)+3{H}_{2}O(l)$$",
        "$$-1,365.74=[2(-393.5)+3(-285.8)]-\\Delta {H}_{f}^{\\circ}({C}_{2}{H}_{5}OH)$$",
        "$$-1,365.74=-1,644.4-\\Delta {H}_{f}^{\\circ} \\Rightarrow \\Delta {H}_{f}^{\\circ}({C}_{2}{H}_{5}OH)=-278.66 kJ/mol\\text{.}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "dH_comb",
          "label": "(1) Molar heat of combustion (ΔH_comb)",
          "unit": "kJ/mol",
          "inputType": "numeric",
          "accepted": [
            -1365.74
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": true,
          "signNote": "Magnitude is right — combustion is exothermic, so ΔH_comb is written negative."
        },
        {
          "id": "dHf",
          "label": "(2) Standard heat of formation ΔH_f°(C₂H₅OH, l)",
          "unit": "kJ/mol",
          "inputType": "numeric",
          "accepted": [
            -278.66
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        }
      ]
    },
    {
      "id": "4.1-q6",
      "number": 6,
      "type": "numeric",
      "prompt": "Given: $2{C}_{4}{H}_{10}(g)+13{O}_{2}(g)\\rightarrow 8C{O}_{2}(g)+10{H}_{2}O(l)$, $\\Delta H=-5,314 kJ$. How many grams of butane (${C}_{4}{H}_{10}$) must be burned to release $6,375 kJ$ of heat? ($C=12$, $H=1$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$m({C}_{4}{H}_{10})=\\text{139.2} g$",
      "solutionSteps": [
        "$M({C}_{4}{H}_{10})=58 g/mol$; $2 mol$ ($116 g$) releases $5,314 kJ$.",
        "$$m=\\left(\\frac{6,375}{5,314}\\right)\\times 116=139.17 g\\approx 139.2 g\\text{.}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Mass of butane (C₄H₁₀)",
        "unit": "g",
        "accepted": [
          139.2,
          139.17,
          139.16
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      }
    },
    {
      "id": "4.1-q7",
      "number": 7,
      "type": "numeric",
      "prompt": "Calculate the heat evolved when 1 gallon ($3.785 L$) of liquid octane (${C}_{8}{H}_{18}$, $d=0.7025 g/mL$) undergoes incomplete combustion to $CO(g)$ and ${H}_{2}O(g)$. [$\\Delta {H}_{f}^{\\circ}$: ${C}_{8}{H}_{18}(l)=-249.9$, $CO=-110.5$, ${H}_{2}O(g)=-241.8 kJ/mol$; $C=12$, $H=1$]",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$q=-\\text{65,548} kJ$ (per $\\text{2,659} g$ octane)",
      "solutionSteps": [
        "$${C}_{8}{H}_{18}(l)+\\left(\\frac{17}{2}\\right){O}_{2}(g)\\rightarrow 8CO(g)+9{H}_{2}O(g)$$",
        "$$\\Delta {H}_{rxn}=[8(-110.5)+9(-241.8)]-(-249.9)=-2,810.3 kJ/mol\\text{.}$$",
        "$$m(octane)=3,785 mL\\times 0.7025 g/mL=2,659.0 g \\Rightarrow n=\\frac{2,659.0}{114}=23.324 mol\\text{.}$$",
        "$$q=23.324\\times (-2,810.3)=-65,548 kJ\\text{.}$$",
        "(Note: original sheet stated density as \"$0.7025 g/L$\" instead of $g/mL$, yielding $2.659 g$ and $-65.5 kJ$.)"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Heat evolved (q)",
        "unit": "kJ",
        "accepted": [
          -65548
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": true,
        "signNote": "Magnitude is right — by convention, exothermic heat evolved is written negative (q < 0)."
      }
    },
    {
      "id": "4.1-q8",
      "number": 8,
      "type": "mcq",
      "prompt": "Which list contains ONLY exothermic processes?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(b) Condensation, freezing, combustion",
      "solutionSteps": [
        "Condensation, freezing, deposition, and combustion all evolve heat ($\\Delta H<0$)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Melting, boiling, sublimation"
        },
        {
          "key": "b",
          "label": "Condensation, freezing, combustion"
        },
        {
          "key": "c",
          "label": "Vaporization, condensation, fusion"
        },
        {
          "key": "d",
          "label": "Sublimation, evaporation, freezing"
        }
      ],
      "correctOption": "b"
    },
    {
      "id": "4.1-q9",
      "number": 9,
      "type": "mcq",
      "prompt": "Which chemical equation represents the standard enthalpy of formation ($\\Delta {H}_{f}^{\\circ}$) of $C{O}_{2}(g)$?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(b) $C(graphite)+{O}_{2}(g)\\rightarrow C{O}_{2}(g)$",
      "solutionSteps": [
        "Must form $1 mol$ of $C{O}_{2}$ from elements in their standard reference states (graphite is the standard state of carbon)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$CO(g)+\\frac{1}{2}{O}_{2}(g)\\rightarrow C{O}_{2}(g)$"
        },
        {
          "key": "b",
          "label": "$C(graphite)+{O}_{2}(g)\\rightarrow C{O}_{2}(g)$"
        },
        {
          "key": "c",
          "label": "$2C(graphite)+2{O}_{2}(g)\\rightarrow 2C{O}_{2}(g)$"
        },
        {
          "key": "d",
          "label": "$C(diamond)+{O}_{2}(g)\\rightarrow C{O}_{2}(g)$"
        }
      ],
      "correctOption": "b"
    },
    {
      "id": "4.1-q10",
      "number": 10,
      "type": "mcq",
      "prompt": "Which of the following reactions corresponds to $\\Delta {H}_{f}^{\\circ}$ of a compound at $25 ^{\\circ}\\text{C}$ and $1 atm$?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(c) $\\frac{1}{2}{N}_{2}(g)+\\frac{\\text{3}}{\\text{2}}{H}_{2}(g)\\rightarrow N{H}_{3}(g)$",
      "solutionSteps": [
        "At $25 ^{\\circ}\\text{C}$, ${H}_{2}O$ is liquid (not gas), ${I}_{2}$ is solid (not gas), and (d) forms $2 mol$ (not $1 mol$). Only (c) meets all three conditions."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "${H}_{2}(g)+\\frac{1}{2}{O}_{2}(g)\\rightarrow {H}_{2}O(g)$"
        },
        {
          "key": "b",
          "label": "$\\frac{1}{2}{H}_{2}(g)+\\frac{1}{2}{I}_{2}(g)\\rightarrow HI(g)$"
        },
        {
          "key": "c",
          "label": "$\\frac{1}{2}{N}_{2}(g)+\\frac{3}{2}{H}_{2}(g)\\rightarrow N{H}_{3}(g)$"
        },
        {
          "key": "d",
          "label": "$2C(s)+2{O}_{2}(g)\\rightarrow 2C{O}_{2}(g)$"
        }
      ],
      "correctOption": "c"
    },
    {
      "id": "4.1-q11",
      "number": 11,
      "type": "numeric",
      "prompt": "Given: ${Cl}_{2}(g)+2NaOH(aq)\\rightarrow NaOCl(aq)+NaCl(aq)+{H}_{2}O(l)$, $\\Delta H=-105 kJ$; $NaOCl(aq)=$ ?, $NaOH=-469.6$, $NaCl=-407.1$, ${H}_{2}O(l)=-285.8 kJ/mol$. Find $\\Delta {H}_{f}$ of $NaOCl(aq)$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$\\Delta {H}_{f}(NaOCl)=-\\text{351.3} kJ/mol$",
      "solutionSteps": [
        "$$-105=[\\Delta {H}_{f}(NaOCl)+(-407.1)+(-285.8)]-[0+2(-469.6)]$$",
        "$$-105=\\Delta {H}_{f}(NaOCl)-692.9+939.2=\\Delta {H}_{f}(NaOCl)+246.3$$",
        "$$\\Delta {H}_{f}(NaOCl)=-351.3 kJ/mol\\text{.}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "ΔH_f of NaOCl(aq)",
        "unit": "kJ/mol",
        "accepted": [
          -351.3
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      }
    },
    {
      "id": "4.1-q12",
      "number": 12,
      "type": "numeric",
      "prompt": "Given: $S(s)+{O}_{2}(g)\\rightarrow S{O}_{2}(g)$, $\\Delta H=-296.8 kJ$; $S{O}_{2}(g)+\\frac{1}{2}{O}_{2}(g)\\rightarrow S{O}_{3}(g)$, $\\Delta H=-98.9 kJ$. Find $\\Delta H$ for the decomposition of $1 mol$ of $S{O}_{3}(g)$ into $S(s)$ and ${O}_{2}(g)$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$\\Delta H=+\\text{395.7} kJ$",
      "solutionSteps": [
        "Add the two reactions: $S+\\frac{3}{2}$ ${O}_{2}\\rightarrow S{O}_{3}$, $\\Delta H=-395.7 kJ$.",
        "Reverse it for decomposition: $S{O}_{3}\\rightarrow S+\\frac{3}{2}$ ${O}_{2}$, $\\Delta H=+395.7 kJ$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "ΔH of decomposition",
        "unit": "kJ",
        "accepted": [
          395.7
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      }
    },
    {
      "id": "4.1-q13",
      "number": 13,
      "type": "selfcheck",
      "prompt": "Given: $X(s)\\rightarrow X(g)$, $\\Delta H=+a$; $X(g)+Y(g)\\rightarrow XY(g)$, $\\Delta H=-b$. Using Hess's law, find $\\Delta H$ for $X(s)+Y(g)\\rightarrow XY(g)$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$\\Delta H=a-b$",
      "solutionSteps": [
        "Adding both equations directly cancels $X(g)$ and gives $\\Delta H=a+(-b)=a-b$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "selfCheckHint": "Combine the two given equations using Hess's Law to write ΔH in terms of a and b, then reveal the model answer."
    },
    {
      "id": "4.1-q14",
      "number": 14,
      "type": "numeric",
      "prompt": "Given: $\\frac{1}{2}{N}_{2}(g)+{O}_{2}(g)\\rightarrow N{O}_{2}(g)$, $\\Delta H=+33.2 kJ$. Calculate $\\Delta H$ for the decomposition of 2 moles of $N{O}_{2}(g)$ into ${N}_{2}(g)$ and ${O}_{2}(g)$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$\\Delta H=-\\text{66.4} kJ$",
      "solutionSteps": [
        "Reverse and multiply by $2:2N{O}_{2}\\rightarrow {N}_{2}+2{O}_{2}$, $\\Delta H=2\\times (-33.2)=-66.4 kJ$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "ΔH for decomposing 2 mol NO₂",
        "unit": "kJ",
        "accepted": [
          -66.4
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      }
    },
    {
      "id": "4.1-q15",
      "number": 15,
      "type": "numeric",
      "prompt": "Given: ${N}_{2}{O}_{4}(g)\\rightarrow 2N{O}_{2}(g)$, $\\Delta H=+86 kJ/mol$. What is the heat change when $46 g$ of $N{O}_{2}(g)$ is converted to ${N}_{2}{O}_{4}(g)$? ($N=14$, $O=16$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$q=-\\text{43} kJ$",
      "solutionSteps": [
        "Reverse reaction: $2N{O}_{2}\\rightarrow {N}_{2}{O}_{4}$, $\\Delta H=-86 kJ$. $n(N{O}_{2})=\\frac{46}{46}=1 mol$.",
        "$$q=\\left(\\frac{1}{2}\\right)\\times (-86)=-43 kJ\\text{.}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Heat change (q)",
        "unit": "kJ",
        "accepted": [
          -43
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": true,
        "signNote": "Magnitude is right — by convention, exothermic heat evolved is written negative (q < 0)."
      }
    },
    {
      "id": "4.1-q16",
      "number": 16,
      "type": "numeric",
      "prompt": "Pentane combustion: ${C}_{5}{H}_{12}(l)+8{O}_{2}(g)\\rightarrow 5C{O}_{2}(g)+6{H}_{2}O(l)$, $\\Delta H=-3,509 kJ$. What mass of $C{O}_{2}$ is formed when $2.50\\times {10}^{3} kJ$ of heat is evolved? ($C=12$, $O=16$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$m(C{O}_{2})=\\text{156.7} g$",
      "solutionSteps": [
        "$5 mol$ $C{O}_{2}$ ($220 g$) per $3,509 kJ$ released.",
        "$$m(C{O}_{2})=\\left(\\frac{2,500}{3,509}\\right)\\times 220=156.74 g\\approx 156.7 g\\text{.}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Mass of CO₂ formed",
        "unit": "g",
        "accepted": [
          156.7,
          156.74
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      }
    },
    {
      "id": "4.1-q17",
      "number": 17,
      "type": "numeric",
      "prompt": "When $0.560 g$ of $Na(s)$ reacts with excess ${F}_{2}(g)$, $13.8 kJ$ of heat is evolved. Calculate $\\Delta {H}_{f}^{\\circ}$ of $NaF(s)$. ($Na=23$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$\\Delta {H}_{f}^{\\circ}(NaF)=-\\text{566.8} kJ/mol$",
      "solutionSteps": [
        "$$n(Na)=\\frac{0.560}{23}=0.02435 mol\\text{.}$$",
        "$$\\Delta {H}_{f}^{\\circ}=-\\frac{13.8}{0.02435}=-566.8 kJ/mol\\text{.}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "ΔH_f° of NaF(s)",
        "unit": "kJ/mol",
        "accepted": [
          -566.8
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      }
    },
    {
      "id": "4.1-q18",
      "number": 18,
      "type": "numeric",
      "prompt": "Calculate the heat evolved when $56 g$ of ${C}_{2}{H}_{4}$ is burned at $25 ^{\\circ}\\text{C}$ and $1 atm$. (Use $\\Delta {H}_{comb}({C}_{2}{H}_{4})=-1,410.9 kJ/mol$; $C=12$, $H=1$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$q=-\\text{2,821.8} kJ$",
      "solutionSteps": [
        "$$n=\\frac{56}{28}=2 mol \\Rightarrow q=2\\times (-1,410.9)=-2,821.8 kJ\\text{.}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Heat evolved (q)",
        "unit": "kJ",
        "accepted": [
          -2821.8
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": true,
        "signNote": "Magnitude is right — by convention, exothermic heat evolved is written negative (q < 0)."
      }
    },
    {
      "id": "4.1-q19",
      "number": 19,
      "type": "numeric",
      "prompt": "For methanol ($C{H}_{3}OH$): combustion of $4.000 mol$ $C{H}_{3}OH(l)$ gives $\\Delta H=-2,905.6 kJ$. If $\\Delta {H}_{vap}(C{H}_{3}OH)=+38.0 kJ/mol$, calculate the heat released by burning $4.000 mol$ of $C{H}_{3}OH(g)$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$\\Delta H=-\\text{3,057.6} kJ$",
      "solutionSteps": [
        "$4C{H}_{3}OH(g)\\rightarrow 4C{H}_{3}OH(l)$, $\\Delta H=-4\\times 38.0=-152.0 kJ$.",
        "Add to liquid combustion: $\\Delta H=-2,905.6+(-152.0)=-3,057.6 kJ$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Heat released (ΔH)",
        "unit": "kJ",
        "accepted": [
          -3057.6
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": true,
        "signNote": "Magnitude is right — by convention, exothermic heat evolved is written negative (q < 0)."
      }
    },
    {
      "id": "4.1-q20",
      "number": 20,
      "type": "numeric",
      "prompt": "Given $2N{O}_{2}(g)\\rightarrow {N}_{2}{O}_{4}(g)$, $\\Delta H=-57.2 kJ$, calculate the heat evolved when $40.0 L$ of $N{O}_{2}(g)$ at STP reacts completely.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$q=-\\text{51.1} kJ$",
      "solutionSteps": [
        "$$n(N{O}_{2})=\\frac{40.0}{22.4}=1.786 mol\\text{.}$$",
        "$$q=\\left(\\frac{1.786}{2}\\right)\\times (-57.2)=-51.07 kJ\\approx -51.1 kJ\\text{.}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Heat evolved (q)",
        "unit": "kJ",
        "accepted": [
          -51.1,
          -51.07
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": true,
        "signNote": "Magnitude is right — by convention, exothermic heat evolved is written negative (q < 0)."
      }
    },
    {
      "id": "4.1-q21",
      "number": 21,
      "type": "numeric",
      "prompt": "Calculate the heat evolved when $39 g$ of benzene (${C}_{6}{H}_{6}$, $M=78 g/mol$) is burned if $\\Delta {H}_{comb}({C}_{6}{H}_{6})=-3,267 kJ/mol$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$q=-\\text{1,633.5} kJ$",
      "solutionSteps": [
        "$$n=\\frac{39}{78}=0.5 mol \\Rightarrow q=0.5\\times (-3,267)=-1,633.5 kJ\\text{.}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Heat evolved (q)",
        "unit": "kJ",
        "accepted": [
          -1633.5
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": true,
        "signNote": "Magnitude is right — by convention, exothermic heat evolved is written negative (q < 0)."
      }
    },
    {
      "id": "4.1-q22",
      "number": 22,
      "type": "numeric",
      "prompt": "Calculate the enthalpy of formation of $O{H}^{-}(aq)$ from: ${H}_{2}(g)+\\frac{1}{2}{O}_{2}(g)\\rightarrow {H}_{2}O(l)$, $\\Delta H=-285.8 kJ$; ${H}^{+}(aq)+O{H}^{-}(aq)\\rightarrow {H}_{2}O(l)$, $\\Delta H=-55.8 kJ$; with $\\Delta {H}_{f}^{\\circ}({H}^{+})=0$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$\\Delta {H}_{f}^{\\circ}$($O{H}^{-}$, aq) $=-\\text{230.0} kJ/mol$",
      "solutionSteps": [
        "$$-55.8=-285.8-(0+\\Delta {H}_{f}^{\\circ}(O{H}^{-})) \\Rightarrow \\Delta {H}_{f}^{\\circ}(O{H}^{-})=-285.8+55.8=-230.0 kJ/mol\\text{.}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "ΔH_f° of OH⁻(aq)",
        "unit": "kJ/mol",
        "accepted": [
          -230.0
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      }
    },
    {
      "id": "4.1-q23",
      "number": 23,
      "type": "numeric",
      "prompt": "Calculate $\\Delta {H}_{f}^{\\circ}$ of ${N}_{2}{O}_{5}(g)$ using: $2NO(g)+{O}_{2}(g)\\rightarrow 2N{O}_{2}(g)$, $\\Delta H=-114.2 kJ$; $4N{O}_{2}(g)+{O}_{2}(g)\\rightarrow 2{N}_{2}{O}_{5}(g)$, $\\Delta H=-110.2 kJ$; ${N}_{2}(g)+{O}_{2}(g)\\rightarrow 2NO(g)$, $\\Delta H=+180.5 kJ$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$\\Delta {H}_{f}^{\\circ}$(${N}_{2}{O}_{5}$, g) $=+\\text{11.2} kJ/mol$",
      "solutionSteps": [
        "$2{N}_{2}+2{O}_{2}\\rightarrow 4NO$ ($2\\times 180.5=+361.0 kJ$); $4NO+2{O}_{2}\\rightarrow 4N{O}_{2}$ ($2\\times -114.2=-228.4 kJ$); $4N{O}_{2}+{O}_{2}\\rightarrow 2{N}_{2}{O}_{5}$ ($-110.2 kJ$).",
        "Add: $2{N}_{2}+5{O}_{2}\\rightarrow 2{N}_{2}{O}_{5}$, $\\Delta H=361.0-228.4-110.2=+22.4 kJ$.",
        "For $1 mol$: $\\Delta {H}_{f}^{\\circ}=+\\frac{22.4}{2}=+11.2 kJ/mol$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "ΔH_f° of N₂O₅(g)",
        "unit": "kJ/mol",
        "accepted": [
          11.2
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      }
    },
    {
      "id": "4.1-q24",
      "number": 24,
      "type": "numeric",
      "prompt": "Given $\\Delta {H}_{f}$(${H}_{2}O$, l) $=-285.8 kJ/mol$ and $\\Delta {H}_{fus}(ice)=+6.0 kJ/mol$, find the heat evolved when $100 g$ of ice is formed from its elements. ($H=1$, $O=16$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$q=-\\text{1,621.1} kJ$",
      "solutionSteps": [
        "$\\Delta {H}_{f}$(${H}_{2}O$, s) $=-285.8-6.0=-291.8 kJ/mol$.",
        "$$n=\\frac{100}{18}=5.556 mol \\Rightarrow q=5.556\\times (-291.8)=-1,621.1 kJ\\text{.}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Heat evolved (q)",
        "unit": "kJ",
        "accepted": [
          -1621.1
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": true,
        "signNote": "Magnitude is right — by convention, exothermic heat evolved is written negative (q < 0)."
      }
    },
    {
      "id": "4.1-q25",
      "number": 25,
      "type": "numeric",
      "prompt": "Given $C(s)+{O}_{2}(g)\\rightarrow C{O}_{2}(g)$, $\\Delta H=-393.5 kJ$ and $CO(g)+\\frac{1}{2}{O}_{2}(g)\\rightarrow C{O}_{2}(g)$, $\\Delta H=-283.0 kJ$, calculate $\\Delta {H}_{f}^{\\circ}$ of $CO(g)$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$\\Delta {H}_{f}^{\\circ}(CO)=-\\text{110.5} kJ/mol$",
      "solutionSteps": [
        "Eq1 − Eq2: $C(s)+\\frac{1}{2}{O}_{2}(g)\\rightarrow CO(g)$, $\\Delta H=-393.5-(-283.0)=-110.5 kJ/mol$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "ΔH_f° of CO(g)",
        "unit": "kJ/mol",
        "accepted": [
          -110.5
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      }
    },
    {
      "id": "4.1-q26",
      "number": 26,
      "type": "numeric",
      "prompt": "A person needs $2,870 kcal/day$. If cane sugar (${C}_{12}{H}_{22}{O}_{11}$, $M=342 g/mol$) has heat of combustion $-1,349 kcal/mol$, what mass of sugar is required per day?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$m=\\text{727.6} g$",
      "solutionSteps": [
        "$$n=\\frac{2,870}{1,349}=2.1275 mol \\Rightarrow m=2.1275\\times 342=727.6 g\\text{.}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Mass of cane sugar required",
        "unit": "g",
        "accepted": [
          727.6
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      }
    },
    {
      "id": "4.1-q27",
      "number": 27,
      "type": "numeric",
      "prompt": "To evaporate 2 moles of liquid water requires $88.0 kJ$ (${H}_{2}O(l)\\rightarrow {H}_{2}O(g)$, $\\Delta H=+44.0 kJ/mol$). Calculate $\\Delta H$ for condensing $90 g$ of steam. ($H=1$, $O=16$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$q=-\\text{220} kJ$",
      "solutionSteps": [
        "$$n=\\frac{90}{18}=5 mol \\Rightarrow q=5\\times (-44.0)=-220 kJ\\text{.}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Enthalpy change for condensing 90 g steam (q)",
        "unit": "kJ",
        "accepted": [
          -220
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": true,
        "signNote": "Magnitude is right — condensation evolves heat, so ΔH is negative (q < 0)."
      }
    },
    {
      "id": "4.1-q28",
      "number": 28,
      "type": "numeric",
      "prompt": "Given $2{Fe}_{2}{O}_{3}(s)+3C(s)\\rightarrow 4Fe(s)+3C{O}_{2}(g)$, $\\Delta H=+467.9 kJ$. Calculate the heat needed to produce $112 g$ of Fe. ($Fe=56$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$q=+\\text{233.95} kJ$",
      "solutionSteps": [
        "$n(Fe)=\\frac{112}{56}=2 mol$ (half of $4 mol$) ⇒ $q=\\frac{1}{2}\\times 467.9=+233.95 kJ$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Heat needed (q)",
        "unit": "kJ",
        "accepted": [
          233.95
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      }
    },
    {
      "id": "4.1-q29",
      "number": 29,
      "type": "mcq",
      "prompt": "Which of the following does NOT represent a standard enthalpy of formation reaction ($\\Delta {H}_{f}^{\\circ}$)?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(c) $\\text{2}NO(g)+{O}_{2}(g)\\rightarrow \\text{2}N{O}_{2}(g)$",
      "solutionSteps": [
        "$NO$ is a compound (not an element) and 2 moles of product are formed (not 1 mole)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$C(graphite)+{O}_{2}(g)\\rightarrow C{O}_{2}(g)$"
        },
        {
          "key": "b",
          "label": "${H}_{2}(g)+\\frac{1}{2}{O}_{2}(g)\\rightarrow {H}_{2}O(l)$"
        },
        {
          "key": "c",
          "label": "$2NO(g)+{O}_{2}(g)\\rightarrow 2N{O}_{2}(g)$"
        },
        {
          "key": "d",
          "label": "$\\frac{1}{2}{N}_{2}(g)+\\frac{3}{2}{H}_{2}(g)\\rightarrow N{H}_{3}(g)$"
        }
      ],
      "correctOption": "c"
    },
    {
      "id": "4.1-q30",
      "number": 30,
      "type": "numeric",
      "prompt": "$CaC{O}_{3}(s)\\rightarrow CaO(s)+C{O}_{2}(g)$, $\\Delta H=+178 kJ$. Calculate the heat absorbed when $66.8 g$ of $C{O}_{2}$ is formed. ($C=12$, $O=16$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$q=+\\text{270.2} kJ$",
      "solutionSteps": [
        "$$n(C{O}_{2})=\\frac{66.8}{44}=1.518 mol \\Rightarrow q=1.518\\times 178=+270.2 kJ\\text{.}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "Heat absorbed (q)",
        "unit": "kJ",
        "accepted": [
          270.2,
          270.24
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      }
    },
    {
      "id": "4.1-q31",
      "number": 31,
      "type": "numeric",
      "prompt": "$4N{H}_{3}(g)+5{O}_{2}(g)\\rightarrow 4NO(g)+6{H}_{2}O(g)$. Calculate $\\Delta {H}_{rxn}$. [$\\Delta {H}_{f}^{\\circ}$: $N{H}_{3}=-46.1$, $NO=+90.3$, ${H}_{2}O(g)=-241.8 kJ/mol$]",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "$\\Delta {H}_{rxn}=-\\text{905.2} kJ$",
      "solutionSteps": [
        "$$\\Delta {H}_{rxn}=[4(90.3)+6(-241.8)]-[4(-46.1)+0]=[361.2-1,450.8]-(-184.4)=-905.2 kJ\\text{.}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "field": {
        "label": "ΔH_rxn",
        "unit": "kJ",
        "accepted": [
          -905.2
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      }
    },
    {
      "id": "4.1-q32",
      "number": 32,
      "type": "mcq",
      "prompt": "The heat change for the reaction $\\text{C}(s) + 2\\text{S}(s) \\rightarrow \\text{CS}_2(l)$ is $104.2\\text{ kJ}$. It represents the heat of:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Formation"
        },
        {
          "key": "b",
          "label": "Combustion"
        },
        {
          "key": "c",
          "label": "Solution"
        },
        {
          "key": "d",
          "label": "Fusion"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) Formation",
      "solutionSteps": [
        "Source: Ch5 Part 2 PDF (p. 29, #1) & Final Revision 1 22_23.pdf (p. 3, Q2).",
        "$1\\text{ mol}$ of $\\text{CS}_2(l)$ is formed directly from its elements in their standard states."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "4.1-q33",
      "number": 33,
      "type": "mcq",
      "prompt": "The enthalpy of formation of $\\text{NH}_3$ is $-46\\text{ kJ/mol}$. The heat change for the gaseous reaction $2\\text{NH}_3 \\rightarrow \\text{N}_2 + 3\\text{H}_2$ is equal to ____ $\\text{kJ}$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$46$"
        },
        {
          "key": "b",
          "label": "$-23$"
        },
        {
          "key": "c",
          "label": "$92$"
        },
        {
          "key": "d",
          "label": "$-92$"
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) $92\\text{ kJ}$",
      "solutionSteps": [
        "Source: Ch5 Part 2 PDF (p. 29, #2) & Final Revision 1 22_23.pdf (p. 5, Q6).",
        "Reverse the formation reaction ($+46\\text{ kJ/mol}$) and multiply by $2$: $\\Delta H = 2 \\times (+46) = +92\\text{ kJ}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "4.1-q34",
      "number": 34,
      "type": "mcq",
      "prompt": "If the heat contents ($\\Delta H_f^{\\circ}$) of $\\text{CH}_4$, $\\text{C}_2\\text{H}_4$, and $\\text{C}_3\\text{H}_8$ are $-17.9$, $+12.5$, and $-24.8\\text{ kcal/mol}$ respectively, $\\Delta H$ for $\\text{CH}_4(g) + \\text{C}_2\\text{H}_4(g) \\rightleftharpoons \\text{C}_3\\text{H}_8(g)$ is ____ $\\text{kcal}$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$-19.4$"
        },
        {
          "key": "b",
          "label": "$55.2$"
        },
        {
          "key": "c",
          "label": "$-30.2$"
        },
        {
          "key": "d",
          "label": "$-55.2$"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) $-19.4\\text{ kcal}$",
      "solutionSteps": [
        "Source: Ch5 Part 2 PDF (p. 30, #4) & Final Revision 1 22_23.pdf (p. 6, Q8).",
        "$\\Delta H = \\Delta H_f(\\text{products}) - \\Delta H_f(\\text{reactants}) = -24.8 - (-17.9 + 12.5) = -24.8 - (-5.4) = -19.4\\text{ kcal}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "4.1-q35",
      "number": 35,
      "type": "mcq",
      "prompt": "The change in enthalpy of any standard formation reaction is:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "greater than the enthalpy of product"
        },
        {
          "key": "b",
          "label": "lower than the enthalpy of product"
        },
        {
          "key": "c",
          "label": "equal to the enthalpy of product"
        },
        {
          "key": "d",
          "label": "depends on the state of product"
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) equal to the enthalpy of product",
      "solutionSteps": [
        "Source: Ch5 Part 2 PDF (p. 37, #17) & Final Revision 1 22_23.pdf (p. 9, Q14).",
        "Standard enthalpies of formation of pure elements in their reference states are zero, so $\\Delta H_{\\text{rxn}} = H_f^{\\circ}(\\text{product}) - 0$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "4.1-q36",
      "number": 36,
      "type": "mcq",
      "prompt": "For $\\text{CO}(g) + 2\\text{H}_2(g) \\rightarrow \\text{CH}_3\\text{OH}(g)$, $\\Delta H = -91\\text{ kJ}$. Determine $\\Delta H$ if $\\text{CH}_3\\text{OH}(l)$ is formed instead of $\\text{CH}_3\\text{OH}(g)$. ($\\Delta H_{\\text{vap}}(\\text{CH}_3\\text{OH}) = 37\\text{ kJ/mol}$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$-128\\text{ kJ}$"
        },
        {
          "key": "b",
          "label": "$-54\\text{ kJ}$"
        },
        {
          "key": "c",
          "label": "$+128\\text{ kJ}$"
        },
        {
          "key": "d",
          "label": "$+54\\text{ kJ}$"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) $-128\\text{ kJ}$",
      "solutionSteps": [
        "Source: Ch5 Part 2 PDF (p. 37, #18) & Final Revision 1 22_23.pdf (p. 9, Q15).",
        "Add condensation $\\text{CH}_3\\text{OH}(g) \\rightarrow \\text{CH}_3\\text{OH}(l)$, $\\Delta H = -37\\text{ kJ}$: $-91 + (-37) = -128\\text{ kJ}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "4.1-q37",
      "number": 37,
      "type": "mcq",
      "prompt": "The enthalpy change under standard conditions for which of the reactions below equals $\\Delta H_f^{\\circ}$ of $\\text{NaOH}(s)$?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$\\text{Na}(s) + \\text{H}_2\\text{O}(l) \\rightarrow \\text{NaOH}(s) + \\frac{1}{2}\\text{H}_2(g)$"
        },
        {
          "key": "b",
          "label": "$\\text{Na}(s) + \\frac{1}{2}\\text{O}_2(g) + \\frac{1}{2}\\text{H}_2(g) \\rightarrow \\text{NaOH}(s)$"
        },
        {
          "key": "c",
          "label": "$\\text{Na}(s) + \\frac{1}{2}\\text{H}_2\\text{O}_2(l) \\rightarrow \\text{NaOH}(s)$"
        },
        {
          "key": "d",
          "label": "$\\text{Na}^+(aq) + \\text{OH}^-(aq) \\rightarrow \\text{NaOH}(s)$"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b)",
      "solutionSteps": [
        "Source: Ch5 Part 2 PDF (p. 38, #19) & Final Revision 1 22_23.pdf (p. 10, Q16).",
        "Only (b) forms $1\\text{ mol}$ of $\\text{NaOH}(s)$ strictly from elements in their standard reference states."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "4.1-q38",
      "number": 38,
      "type": "mcq",
      "prompt": "For $\\text{NH}_3(g) + \\frac{3}{4}\\text{O}_2(g) \\rightarrow \\frac{1}{2}\\text{N}_2(g) + 1.5\\text{H}_2\\text{O}(g)$, if $\\Delta H_f^{\\circ}(\\text{NH}_3(g)) = -46\\text{ kJ/mol}$ and $\\Delta H_f^{\\circ}(\\text{H}_2\\text{O}(g)) = -242\\text{ kJ/mol}$, what is $\\Delta H^{\\circ}$ for the reaction?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$-190\\text{ kJ/mol}$"
        },
        {
          "key": "b",
          "label": "$-1{,}640\\text{ kJ/mol}$"
        },
        {
          "key": "c",
          "label": "$-580\\text{ kJ/mol}$"
        },
        {
          "key": "d",
          "label": "$-317\\text{ kJ/mol}$"
        }
      ],
      "correctOption": "d",
      "answerSummary": "(d) $-317\\text{ kJ/mol}$",
      "solutionSteps": [
        "Source: Ch5 Part 2 PDF (p. 45, #34) & Final Revision 1 22_23.pdf (p. 17, Q29).",
        "$\\Delta H^{\\circ} = [1.5(-242) + 0] - [-46 + 0] = -363 + 46 = -317\\text{ kJ/mol}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "4.1-q39",
      "number": 39,
      "type": "mcq",
      "prompt": "Consider $4\\text{NO}_2(g) + \\text{O}_2(g) \\rightarrow 2\\text{N}_2\\text{O}_5(g)$, $\\Delta H = -111\\text{ kJ}$. If $\\text{N}_2\\text{O}_5(s)$ is formed instead of $\\text{N}_2\\text{O}_5(g)$ ($\\Delta H_{\\text{sub}} = 54\\text{ kJ/mol}$), the $\\Delta H$ value will be:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$-219\\text{ kJ}$"
        },
        {
          "key": "b",
          "label": "$-165\\text{ kJ}$"
        },
        {
          "key": "c",
          "label": "$54\\text{ kJ}$"
        },
        {
          "key": "d",
          "label": "$219\\text{ kJ}$"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) $-219\\text{ kJ}$",
      "solutionSteps": [
        "Source: Final Revision 1 22_23.pdf (p. 21, Q38).",
        "Deposition of $2\\text{ mol}$ $\\text{N}_2\\text{O}_5(g) \\rightarrow 2\\text{N}_2\\text{O}_5(s)$ has $\\Delta H = 2 \\times (-54) = -108\\text{ kJ}$.",
        "Total: $-111 + (-108) = -219\\text{ kJ}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "4.1-q40",
      "number": 40,
      "type": "mcq",
      "prompt": "Which of the following thermochemical equations represents the standard heat of combustion of butane gas?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$2\\text{C}_4\\text{H}_{10} + 13\\text{O}_2 \\rightarrow 8\\text{CO}_2 + 10\\text{H}_2\\text{O}$, $\\Delta H = -2{,}658\\text{ kJ/mol}$"
        },
        {
          "key": "b",
          "label": "$\\text{C}_4\\text{H}_{10} + 13\\text{O}_2 \\rightarrow 4\\text{CO}_2 + 5\\text{H}_2\\text{O}$, $\\Delta H = -1{,}329\\text{ kJ/mol}$"
        },
        {
          "key": "c",
          "label": "$\\text{C}_4\\text{H}_{10} + \\frac{13}{2}\\text{O}_2 \\rightarrow 4\\text{CO}_2 + 5\\text{H}_2\\text{O}$, $\\Delta H = -2{,}658\\text{ kJ/mol}$"
        },
        {
          "key": "d",
          "label": "$\\text{C}_4\\text{H}_{10} + 13\\text{O}_2 \\rightarrow 4\\text{CO}_2 + 5\\text{H}_2\\text{O}$, $\\Delta H = +2{,}658\\text{ kJ/mol}$"
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c)",
      "solutionSteps": [
        "Source: Final Revision 1 22_23.pdf (p. 26, Q47).",
        "Combustion requires exactly $1\\text{ mol}$ of fuel, a balanced equation ($\\frac{13}{2}\\text{O}_2$), and exothermic $\\Delta H < 0$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "4.1-q41",
      "number": 41,
      "type": "mcq",
      "prompt": "Given $2\\text{SO}_2(g) + \\text{O}_2(g) \\rightarrow 2\\text{SO}_3(g)$, $\\Delta H_{\\text{rxn}}^{\\circ} = -198\\text{ kJ}$, what is the standard enthalpy change for the decomposition of $1\\text{ mol}$ of $\\text{SO}_3(g)$ into $\\text{SO}_2(g)$ and $\\text{O}_2(g)$?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$198\\text{ kJ/mol}$"
        },
        {
          "key": "b",
          "label": "$-198\\text{ kJ/mol}$"
        },
        {
          "key": "c",
          "label": "$-99\\text{ kJ/mol}$"
        },
        {
          "key": "d",
          "label": "$99\\text{ kJ/mol}$"
        }
      ],
      "correctOption": "d",
      "answerSummary": "(d) $99\\text{ kJ/mol}$",
      "solutionSteps": [
        "Source: the rest of the weeks .pdf (p. 1, Q18).",
        "Reverse the equation ($+198\\text{ kJ}$ for $2\\text{ mol}$) and divide by $2$: $\\Delta H = +99\\text{ kJ/mol}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "4.1-q42",
      "number": 42,
      "type": "numeric",
      "prompt": "Liquid ethanol burns according to $\\text{C}_2\\text{H}_6\\text{O}(l) + 3\\text{O}_2(g) \\rightarrow 2\\text{CO}_2(g) + 3\\text{H}_2\\text{O}(g)$. Calculate $\\Delta H_{\\text{rxn}}^{\\circ}$ (in $\\text{kJ/mol}$) given $\\Delta H_f^{\\circ}$: $\\text{C}_2\\text{H}_6\\text{O}(l) = -277.7$, $\\text{CO}_2(g) = -393.5$, $\\text{H}_2\\text{O}(g) = -241.8\\text{ kJ/mol}$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "field": {
        "label": "Enthalpy change (ΔH°)",
        "unit": "kJ/mol",
        "accepted": [
          -1234.7
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": true,
        "signNote": "Magnitude is right — by convention, exothermic combustion has negative enthalpy (ΔH° = −1234.7 kJ/mol)."
      },
      "answerSummary": "$\\Delta H^{\\circ} = -1{,}234.7\\text{ kJ/mol}$",
      "solutionSteps": [
        "Source: the rest of the weeks .pdf (p. 3, Midterm Summer 2021).",
        "$\\Delta H^{\\circ} = [2(-393.5) + 3(-241.8)] - (-277.7) = (-787.0 - 725.4) + 277.7 = -1{,}234.7\\text{ kJ/mol}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "4.1-q43",
      "number": 43,
      "type": "mcq",
      "prompt": "How much heat is needed to form $40.0\\text{ L}$ of $\\text{NO}_2$ from its elements at STP? $\\text{N}_2 + 2\\text{O}_2 \\rightarrow 2\\text{NO}_2$, $\\Delta H_{\\text{rxn}} = +67\\text{ kJ}$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$119.6\\text{ kJ}$"
        },
        {
          "key": "b",
          "label": "$29.1\\text{ kJ}$"
        },
        {
          "key": "c",
          "label": "$59.8\\text{ kJ}$"
        },
        {
          "key": "d",
          "label": "$58.2\\text{ kJ}$"
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) $59.8\\text{ kJ}$",
      "solutionSteps": [
        "Source: the rest of the weeks .pdf (p. 3, Q13).",
        "$n(\\text{NO}_2) = \\frac{40.0}{22.4} = 1.786\\text{ mol}$.",
        "$q = 1.786 \\times \\frac{67}{2} = 59.8\\text{ kJ}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "4.1-q44",
      "number": 44,
      "type": "mcq",
      "prompt": "Given $2\\text{NO}_2(g) \\rightarrow 2\\text{NO}(g) + \\text{O}_2(g)$, $\\Delta H = +114\\text{ kJ}$, what is $\\Delta H$ for $\\text{NO}(g) + \\frac{1}{2}\\text{O}_2(g) \\rightarrow \\text{NO}_2(g)$?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$-114\\text{ kJ}$"
        },
        {
          "key": "b",
          "label": "$+57\\text{ kJ}$"
        },
        {
          "key": "c",
          "label": "$-57\\text{ kJ}$"
        },
        {
          "key": "d",
          "label": "$+114\\text{ kJ}$"
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) $-57\\text{ kJ}$",
      "solutionSteps": [
        "Source: m2.pdf (p. 9, Q9).",
        "Reverse the reaction ($-114\\text{ kJ}$) and divide by $2$: $\\Delta H = -57\\text{ kJ}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "4.1-q45",
      "number": 45,
      "type": "mcq",
      "prompt": "Given $2\\text{H}_2(g) + \\text{O}_2(g) \\rightarrow 2\\text{H}_2\\text{O}(g)$ ($\\Delta H = -483.6\\text{ kJ}$) and $2\\text{H}_2(g) + \\text{O}_2(g) \\rightarrow 2\\text{H}_2\\text{O}(l)$ ($\\Delta H = -571.6\\text{ kJ}$), what is the energy required to evaporate $2\\text{ mol}$ of liquid water?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$44.0\\text{ kJ}$"
        },
        {
          "key": "b",
          "label": "$527.6\\text{ kJ}$"
        },
        {
          "key": "c",
          "label": "$88.0\\text{ kJ}$"
        },
        {
          "key": "d",
          "label": "$1{,}055.2\\text{ kJ}$"
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) $88.0\\text{ kJ}$",
      "solutionSteps": [
        "Source: m2.pdf (p. 10, Q12).",
        "Eq 1 minus Eq 2 gives $2\\text{H}_2\\text{O}(l) \\rightarrow 2\\text{H}_2\\text{O}(g)$: $\\Delta H = -483.6 - (-571.6) = +88.0\\text{ kJ}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "4.1-q46",
      "number": 46,
      "type": "mcq",
      "prompt": "Given $\\text{C}(s) + \\text{O}_2(g) \\rightarrow \\text{CO}_2(g)$ ($\\Delta H = -393.5\\text{ kJ}$) and $2\\text{Fe}(s) + \\frac{3}{2}\\text{O}_2(g) \\rightarrow \\text{Fe}_2\\text{O}_3(s)$ ($\\Delta H = -824.2\\text{ kJ}$), calculate $\\Delta H$ for $2\\text{Fe}_2\\text{O}_3(s) + 3\\text{C}(s) \\rightarrow 4\\text{Fe}(s) + 3\\text{CO}_2(g)$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$-467.9\\text{ kJ}$"
        },
        {
          "key": "b",
          "label": "$+467.9\\text{ kJ}$"
        },
        {
          "key": "c",
          "label": "$+430.7\\text{ kJ}$"
        },
        {
          "key": "d",
          "label": "$-430.7\\text{ kJ}$"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) $+467.9\\text{ kJ}$",
      "solutionSteps": [
        "Source: m2.pdf (p. 11, Q13).",
        "Multiply Eq 1 by $3$: $3(-393.5) = -1{,}180.5\\text{ kJ}$. Reverse Eq 2 and multiply by $2$: $+1{,}648.4\\text{ kJ}$.",
        "Sum: $1{,}648.4 - 1{,}180.5 = +467.9\\text{ kJ}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "4.1-q47",
      "number": 47,
      "type": "numeric",
      "prompt": "Calculate $\\Delta H^{\\circ}_{\\text{combustion}}$ (in $\\text{kcal/mol}$) for the combustion of ammonia, $\\text{NH}_3(g)$, to give nitric oxide $\\text{NO}(g)$ and $\\text{H}_2\\text{O}(l)$. The standard enthalpies of formation $\\Delta H_f^{\\circ}$ are $-68.32\\ \\text{kcal/mol}$ for $\\text{H}_2\\text{O}(l)$, $-11.02\\ \\text{kcal/mol}$ for $\\text{NH}_3(g)$, and $+21.57\\ \\text{kcal/mol}$ for $\\text{NO}(g)$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "field": {
        "label": "$\\Delta H^{\\circ}_{\\text{combustion}}$",
        "unit": "kcal/mol",
        "accepted": [
          -69.9,
          -69.89
        ],
        "tolerance": 0.02
      },
      "answerSummary": "$\\Delta H^{\\circ}_{\\text{combustion}} = -69.9\\ \\text{kcal/mol}$",
      "solutionSteps": [
        "Write the balanced combustion equation for $1\\ \\text{mol}$ of $\\text{NH}_3(g)$: $\\text{NH}_3(g) + \\frac{5}{4}\\text{O}_2(g) \\rightarrow \\text{NO}(g) + \\frac{3}{2}\\text{H}_2\\text{O}(l)$.",
        "Apply $\\Delta H^{\\circ}_{\\text{rxn}} = \\Sigma\\Delta H_f^{\\circ}(\\text{Products}) - \\Sigma\\Delta H_f^{\\circ}(\\text{Reactants})$ with $\\Delta H_f^{\\circ}(\\text{O}_2(g)) = 0$:",
        "$\\Delta H^{\\circ}_{\\text{comb}} = \\left[1(21.57) + \\frac{3}{2}(-68.32)\\right] - \\left[1(-11.02) + 0\\right]$",
        "$\\Delta H^{\\circ}_{\\text{comb}} = (21.57 - 102.48) + 11.02 = -69.89\\ \\text{kcal/mol} \\approx -69.9\\ \\text{kcal/mol}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "4.1-q48",
      "number": 48,
      "type": "numeric",
      "prompt": "The thermite reaction involves aluminum and iron(III) oxide:\n$$2\\,\\text{Al}(s) + \\text{Fe}_2\\text{O}_3(s) \\rightarrow \\text{Al}_2\\text{O}_3(s) + 2\\,\\text{Fe}(l)$$\nThis reaction is highly exothermic and the liquid iron formed is used to weld metals. Explain why $\\text{Fe}(l)$ has a non-zero value for $\\Delta H_f^{\\circ}$, and calculate the heat released in kilojoules per gram of $\\text{Al}$ reacted with $\\text{Fe}_2\\text{O}_3$.\n($\\Delta H_f^{\\circ}$ for $\\text{Fe}(l) = +12.40\\ \\text{kJ/mol}$, $\\Delta H_f^{\\circ}$ for $\\text{Al}_2\\text{O}_3(s) = -1669.8\\ \\text{kJ/mol}$, $\\Delta H_f^{\\circ}$ for $\\text{Fe}_2\\text{O}_3(s) = -822.2\\ \\text{kJ/mol}$, $\\text{Al} = 27$.)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "field": {
        "label": "Heat released per gram of Al",
        "unit": "kJ/g",
        "accepted": [
          -15.24,
          -15.25
        ],
        "tolerance": 0.02,
        "ignoreSign": true,
        "signNote": "The reaction is exothermic ($\\Delta H = -15.24\\text{ kJ/g}$); $+15.24\\text{ kJ/g}$ is accepted as the magnitude of heat released."
      },
      "answerSummary": "$-15.25\\ \\text{kJ/g}$ of Al ($\\text{Fe}(l)$ is not iron's standard solid state at $25^{\\circ}\\text{C}$)",
      "solutionSteps": [
        "Why $\\Delta H_f^{\\circ}(\\text{Fe}(l)) \\neq 0$: An element has $\\Delta H_f^{\\circ} = 0$ only in its most stable standard physical state at $25^{\\circ}\\text{C}$ and $1\\ \\text{atm}$, which is solid iron $\\text{Fe}(s)$. Converting $\\text{Fe}(s) \\rightarrow \\text{Fe}(l)$ absorbs enthalpy ($+12.40\\ \\text{kJ/mol}$).",
        "Calculate $\\Delta H^{\\circ}_{\\text{rxn}}$ for the balanced equation ($2\\ \\text{mol Al}$):",
        "$\\Delta H^{\\circ}_{\\text{rxn}} = \\left[(-1669.8) + 2(12.40)\\right] - \\left[2(0) + (-822.2)\\right] = -1645.0 + 822.2 = -822.8\\ \\text{kJ}$.",
        "Mass of $2\\ \\text{mol Al} = 2 \\times 27 = 54\\ \\text{g}$ (or $53.96\\ \\text{g}$ using $26.98\\ \\text{g/mol}$).",
        "Heat per gram of Al $= \\frac{-822.8\\ \\text{kJ}}{54\\ \\text{g}} = -15.24\\ \\text{kJ/g}$ (or $-15.25\\ \\text{kJ/g}$ with $26.98\\ \\text{g/mol}$)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "4.1-q49",
      "number": 49,
      "type": "mcq",
      "prompt": "For which of the following reactions does $\\Delta H^{\\circ}_{\\text{rxn}} = \\Delta H^{\\circ}_f$?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$\\text{H}_2(g) + \\text{S}(s) + 2\\,\\text{O}_2(s) \\rightarrow \\text{H}_2\\text{SO}_4(l)$"
        },
        {
          "key": "b",
          "label": "$2\\,\\text{C}(s) + 2\\,\\text{H}_2(g) + \\text{O}_2(g) \\rightarrow \\text{CH}_3\\text{COOH}(l)$"
        },
        {
          "key": "c",
          "label": "$\\text{C}(\\text{diamond}) + \\text{O}_2(g) \\rightarrow \\text{CO}_2(g)$"
        },
        {
          "key": "d",
          "label": "$\\text{H}_2(g) + \\text{CuO}(s) \\rightarrow \\text{H}_2\\text{O}(l) + \\text{Cu}(s)$"
        },
        {
          "key": "e",
          "label": "$\\text{O}(g) + \\text{O}_2(g) \\rightarrow \\text{O}_3(g)$"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) $2\\,\\text{C}(s) + 2\\,\\text{H}_2(g) + \\text{O}_2(g) \\rightarrow \\text{CH}_3\\text{COOH}(l)$",
      "solutionSteps": [
        "For $\\Delta H^{\\circ}_{\\text{rxn}}$ to equal $\\Delta H^{\\circ}_f$, the reaction must form exactly $1\\ \\text{mol}$ of a single compound directly from its constituent elements in their most stable standard states at $25^{\\circ}\\text{C}$ and $1\\ \\text{atm}$.",
        "(a) Incorrect: oxygen is written as solid $\\text{O}_2(s)$ instead of gaseous $\\text{O}_2(g)$.",
        "(b) Correct: forms $1\\ \\text{mol}$ of $\\text{CH}_3\\text{COOH}(l)$ from standard-state elements $\\text{C}(s,\\text{graphite})$, $\\text{H}_2(g)$, and $\\text{O}_2(g)$.",
        "(c) Incorrect: $\\text{C}(\\text{diamond})$ is not the standard reference allotrope of carbon ($\\text{C}(\\text{graphite})$ is).",
        "(d) Incorrect: $\\text{CuO}(s)$ is a compound, not a pure element.",
        "(e) Incorrect: monatomic $\\text{O}(g)$ is not the standard state of oxygen ($\\text{O}_2(g)$ is)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "4.1-q50",
      "number": 50,
      "type": "numeric",
      "prompt": "Gaseous ozone is bubbled through a water–ice mixture at $0^{\\circ}\\text{C}$. As the $\\text{O}_3(g)$ decomposes to form $\\text{O}_2(g)$, the enthalpy of reaction is absorbed by the ice:\n$$2\\,\\text{O}_3(g) \\rightarrow 3\\,\\text{O}_2(g) \\qquad \\Delta_r H^{\\circ} = -285.4\\ \\text{kJ}$$\nGiven that the heat of fusion of ice is $6.0095\\ \\text{kJ}\\cdot\\text{mol}^{-1}$, determine the mass of ice that melts for each gram of $\\text{O}_3$ that decomposes. ($\\text{O} = 16$, $\\text{H} = 1$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "field": {
        "label": "Mass of ice melted",
        "unit": "g",
        "accepted": [
          8.905,
          8.91
        ],
        "tolerance": 0.02
      },
      "answerSummary": "$m_{\\text{ice}} = 8.91\\ \\text{g}$",
      "solutionSteps": [
        "Molar mass of ozone ($\\text{O}_3$) $= 3 \\times 16 = 48\\ \\text{g/mol}$, so $1.00\\ \\text{g}$ of $\\text{O}_3$ is $n(\\text{O}_3) = \\frac{1}{48} = 0.02083\\ \\text{mol}$.",
        "The balanced equation releases $285.4\\ \\text{kJ}$ per $2\\ \\text{mol O}_3$, i.e., $142.7\\ \\text{kJ}$ per mole of $\\text{O}_3$.",
        "Heat released by $1.00\\ \\text{g O}_3$: $q = 0.02083 \\times 142.7 = 2.973\\ \\text{kJ}$.",
        "Moles of ice melted: $n(\\text{ice}) = \\frac{q}{\\Delta H_{\\text{fus}}} = \\frac{2.973}{6.0095} = 0.4947\\ \\text{mol}$.",
        "Mass of ice melted ($M_{\\text{H}_2\\text{O}} = 18\\ \\text{g/mol}$): $m_{\\text{ice}} = 0.4947 \\times 18 = 8.91\\ \\text{g}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "4.1-q51",
      "number": 51,
      "type": "multipart",
      "prompt": "Until recently, methanol ($\\text{CH}_3\\text{OH}$) was used as fuel in high-performance engines in race cars. Compare the standard enthalpy of combustion per gram of liquid methanol with that per gram of gasoline (assumed to be pure liquid octane, $\\text{C}_8\\text{H}_{18}$).\nGiven: $\\Delta H_f^{\\circ}(\\text{CO}_2(g)) = -394\\ \\text{kJ/mol}$, $\\Delta H_f^{\\circ}(\\text{H}_2\\text{O}(l)) = -286\\ \\text{kJ/mol}$, $\\Delta H_f^{\\circ}(\\text{CH}_3\\text{OH}(l)) = -238.6\\ \\text{kJ/mol}$, $\\Delta H_f^{\\circ}(\\text{C}_8\\text{H}_{18}(l)) = -249.9\\ \\text{kJ/mol}$ ($\\text{C} = 12$, $\\text{H} = 1$, $\\text{O} = 16$).",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "fields": [
        {
          "id": "methanol",
          "label": "Methanol combustion heat per gram",
          "unit": "kJ/g",
          "inputType": "numeric",
          "accepted": [
            -22.73,
            -22.68
          ],
          "tolerance": 0.02,
          "ignoreSign": true,
          "signNote": "Combustion is exothermic ($-22.73\\text{ kJ/g}$); $+22.73\\text{ kJ/g}$ is accepted as magnitude."
        },
        {
          "id": "octane",
          "label": "Octane (gasoline) combustion heat per gram",
          "unit": "kJ/g",
          "inputType": "numeric",
          "accepted": [
            -48.04,
            -47.9
          ],
          "tolerance": 0.02,
          "ignoreSign": true,
          "signNote": "Combustion is exothermic ($-48.04\\text{ kJ/g}$); $+48.04\\text{ kJ/g}$ is accepted as magnitude."
        },
        {
          "id": "winner",
          "label": "Which fuel releases more energy per gram?",
          "inputType": "select",
          "options": [
            "Methanol (CH3OH)",
            "Gasoline / Octane (C8H18)"
          ],
          "correct": "Gasoline / Octane (C8H18)"
        }
      ],
      "answerSummary": "Methanol: $-22.73\\ \\text{kJ/g}$; Octane: $-48.04\\ \\text{kJ/g}$ (Gasoline/Octane releases more than twice the energy per gram)",
      "solutionSteps": [
        "Methanol combustion: $\\text{CH}_3\\text{OH}(l) + \\frac{3}{2}\\text{O}_2(g) \\rightarrow \\text{CO}_2(g) + 2\\,\\text{H}_2\\text{O}(l)$, with $M = 12 + 4 + 16 = 32\\ \\text{g/mol}$.",
        "$\\Delta H^{\\circ}_{\\text{comb}}(\\text{CH}_3\\text{OH}) = \\left[(-394) + 2(-286)\\right] - (-238.6) = -727.4\\ \\text{kJ/mol} \\Rightarrow \\frac{-727.4}{32} = -22.73\\ \\text{kJ/g}$.",
        "Octane combustion: $\\text{C}_8\\text{H}_{18}(l) + \\frac{25}{2}\\text{O}_2(g) \\rightarrow 8\\,\\text{CO}_2(g) + 9\\,\\text{H}_2\\text{O}(l)$, with $M = 8(12) + 18(1) = 114\\ \\text{g/mol}$.",
        "$\\Delta H^{\\circ}_{\\text{comb}}(\\text{C}_8\\text{H}_{18}) = \\left[8(-394) + 9(-286)\\right] - (-249.9) = -5{,}476.1\\ \\text{kJ/mol} \\Rightarrow \\frac{-5476.1}{114} = -48.04\\ \\text{kJ/g}$.",
        "Comparison: Gasoline (octane) releases more than twice as much heat per gram ($48.04\\ \\text{kJ/g}$ vs. $22.73\\ \\text{kJ/g}$)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    }
  ]
};

window.CHEM_DATA.lessons["4.2"] = {
  "id": "4.2",
  "chapter": 4,
  "chapterTitle": "Thermochemistry & Rocket Propellants",
  "title": "Solar Heating & Rocket Propellants",
  "shortTitle": "Solar Heating & Propellants",
  "questionCount": 3,
  "explanation": {
    "overview": "Enthalpy changes directly govern two engineering applications covered in Chapter 4: daytime/nighttime thermal storage in solar heating cells using Glauber's salt ($\\text{Na}_2\\text{SO}_4\\cdot 10\\text{H}_2\\text{O}$) and volumetric efficiency (specific impulse) of rocket propellants.",
    "readingTime": "6 min",
    "sections": [
      {
        "type": "prose",
        "heading": "Solar Heating — Sodium Sulphate Decahydrate Cell",
        "paragraphs": [
          "Solar energy can heat buildings even after sunset if a chemical heat-storage cell absorbs solar energy during the day and releases it at night. The classic system uses sodium sulphate decahydrate (Glauber's salt, $\\text{Na}_2\\text{SO}_4\\cdot 10\\text{H}_2\\text{O}$), which has a sharp reversible transition temperature at $32.4^{\\circ}\\text{C}$."
        ]
      },
      {
        "type": "table",
        "heading": "Daytime vs. Nighttime Solar Storage Cycle ($T_{\\text{transition}} = 32.4^{\\circ}\\text{C}$)",
        "headers": [
          "Time / Condition",
          "Chemical Process",
          "Enthalpy Sign",
          "Thermal Role"
        ],
        "rows": [
          [
            "Daytime ($T > 32.4^{\\circ}\\text{C}$)",
            "$\\text{Na}_2\\text{SO}_4\\cdot 10\\text{H}_2\\text{O}(s) \\rightarrow \\text{Na}_2\\text{SO}_4(s) + 10\\text{H}_2\\text{O}(l)$",
            "$\\Delta H = +81.1\\ \\text{kJ}$ (endothermic)",
            "Decomposes and absorbs/stores solar heat."
          ],
          [
            "Nighttime ($T < 32.4^{\\circ}\\text{C}$)",
            "$\\text{Na}_2\\text{SO}_4(s) + 10\\text{H}_2\\text{O}(l) \\rightarrow \\text{Na}_2\\text{SO}_4\\cdot 10\\text{H}_2\\text{O}(s)$",
            "$\\Delta H = -81.1\\ \\text{kJ}$ (exothermic)",
            "Re-crystallizes and evolves stored heat to warm the house."
          ]
        ]
      },
      {
        "type": "list",
        "heading": "Pros & Cons of Solar Heating",
        "items": [
          "Advantage: Clean, free, renewable heat source with no combustion emissions.",
          "Disadvantages: Requires a large roof/collector area, and performance depends heavily on daytime sun exposure."
        ]
      },
      {
        "type": "list",
        "heading": "Rocket Propellants (Fuel + Oxidizer)",
        "intro": "Because outer space contains no atmospheric $\\text{O}_2$, every rocket propellant must carry both a fuel and an oxidizer. An efficient propellant should satisfy four engineering criteria:",
        "items": [
          "Highly exothermic reaction — very large negative $\\Delta H_{\\text{rxn}}$ to release maximum thermal energy.",
          "Rapid reaction rate — instant thrust generation inside the combustion chamber.",
          "High density (small storage volume) — packs maximum chemical energy into compact tanks.",
          "Large increase in gaseous moles with low molecular weight products (e.g., $\\text{H}_2$, $\\text{H}_2\\text{O}(g)$, $\\text{N}_2$) — maximizes exhaust velocity and specific impulse."
        ]
      },
      {
        "type": "formula",
        "heading": "Propellant Efficiency (Specific Impulse)",
        "latex": "\\text{Specific Impulse (Efficiency)} = \\frac{|\\Delta H_{\\text{rxn}}|}{V_{\\text{total of propellant}}\\;(\\text{cm}^3)}",
        "note": "Calculate total propellant volume from the stoichiometric masses and densities of both fuel and oxidizer: $V_{\\text{total}} = \\sum \\frac{n_i M_i}{d_i}$ (or sum $n_i \\times V_{m,i}$ if molar volumes are given). A larger specific impulse ($\\text{kJ/cm}^3$) means more heat liberated per $\\text{cm}^3$ of tank space."
      },
      {
        "type": "traps",
        "heading": "Common Exam Traps",
        "items": [
          {
            "title": "Forgetting stoichiometric coefficients in total propellant volume",
            "detail": "In $\\text{N}_2\\text{H}_5\\text{OH}(l) + 2\\text{H}_2\\text{O}_2(l)$, there are 2 moles of $\\text{H}_2\\text{O}_2$ per mole of fuel — remember to multiply $V(\\text{H}_2\\text{O}_2)$ by 2 before adding!"
          },
          {
            "title": "Using product volume instead of reactant volume",
            "detail": "Specific impulse measures energy per $\\text{cm}^3$ of stored reactants (fuel + oxidizer), never the gaseous exhaust products."
          },
          {
            "title": "Mixing up work sign and $q_v$ vs. $\\Delta H$",
            "detail": "Rocket reactions convert compact liquids/solids into many moles of hot gas ($\\Delta n_{\\text{gas}} > 0$). That expansion means work is done BY the system ($w = +\\Delta n\\,RT > 0$), and $q_v = \\Delta H - \\Delta n\\,RT$ is even more negative than $\\Delta H$."
          }
        ]
      },
      {
        "type": "example",
        "title": "Calculating Specific Impulse of a Liquid Propellant",
        "given": "For $\\text{N}_2\\text{H}_5\\text{OH}(l) + 2\\text{H}_2\\text{O}_2(l) \\rightarrow \\text{N}_2(g) + 5\\text{H}_2\\text{O}(g)$, $\\Delta H_{\\text{rxn}} = -590.7\\ \\text{kJ/mol}$. Molar masses: $50$ and $34\\ \\text{g/mol}$; densities: $1.03$ and $1.41\\ \\text{g/cm}^3$. Find the specific impulse.",
        "steps": [
          "1. Volume of 1 mol fuel: $V(\\text{N}_2\\text{H}_5\\text{OH}) = \\frac{50}{1.03} = 48.54\\ \\text{cm}^3$.",
          "2. Volume of 2 mol oxidizer: $V(2\\ \\text{mol H}_2\\text{O}_2) = \\frac{2 \\times 34}{1.41} = 48.23\\ \\text{cm}^3$.",
          "3. Total propellant volume: $V_{\\text{total}} = 48.54 + 48.23 = 96.77\\ \\text{cm}^3$.",
          "4. Specific impulse: $\\frac{|-590.7|}{96.77} = 6.10\\ \\text{kJ/cm}^3$."
        ],
        "answer": "$6.10\\ \\text{kJ/cm}^3$"
      }
    ]
  },
  "questions": [
    {
      "id": "4.2-q1",
      "number": 1,
      "type": "multipart",
      "prompt": "Rocket propellant reaction: ${N}_{2}{H}_{5}OH(l)+2{H}_{2}{O}_{2}(l)\\rightarrow {N}_{2}(g)+5{H}_{2}O(g)$. Given: $\\Delta {H}_{f}^{\\circ}$: ${N}_{2}{H}_{5}OH=-242.7$, ${H}_{2}{O}_{2}=-187.8$, ${H}_{2}O(g)=-241.8 kJ/mol$; Densities: $d({N}_{2}{H}_{5}OH)=1.03 g/{cm}^{3}$, $d({H}_{2}{O}_{2})=1.41 g/{cm}^{3}$; $M({N}_{2}{H}_{5}OH)=50$, $M({H}_{2}{O}_{2})=34 g/mol$.\n(1) Calculate the efficiency (specific impulse) in $kJ/{cm}^{3}$ of propellant.\n(2) Calculate ${q}_{v}$ (at $25 ^{\\circ}\\text{C}$).\n(3) Is work done ON or BY the system, why, and calculate its value for $5 kg$ of ${N}_{2}{H}_{5}OH$ at $25 ^{\\circ}\\text{C}$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "(1) $\\text{6.10} kJ/{cm}^{3}$; (2) ${q}_{v}=-\\text{605.57} kJ/mol$; (3) Work BY system $=+\\text{1,486.5} kJ$",
      "solutionSteps": [
        "(1) $\\Delta {H}_{rxn}=5(-241.8)-[-242.7+2(-187.8)]=-1,209.0-(-618.3)=-590.7 kJ/mol$.",
        "$V({N}_{2}{H}_{5}OH)=\\frac{50}{1.03}=48.54 {cm}^{3}$; $V(2 mol {H}_{2}{O}_{2})=\\frac{2\\times 34}{1.41}=48.23 {cm}^{3}$.",
        "$${V}_{total}=48.54+48.23=96.77 {cm}^{3}\\text{.}$$",
        "Specific Impulse $=\\frac{590.7}{96.77}=6.10 kJ/{cm}^{3}$.",
        "(2) $\\Delta {n}_{gas}={n}_{products}(g)-{n}_{reactants}(g)=(1+5)-0=+6 mol$.",
        "$$\\Delta H={q}_{v}+\\Delta n RT \\Rightarrow {q}_{v}=-590.7-6(8.314\\times {10}^{-3})(298)=-590.7-14.87=-605.57 kJ/mol\\text{.}$$",
        "(3) Since $\\Delta n>0$ (gases produced, expansion), work is done BY the system (+ve).",
        "$$n(5 kg {N}_{2}{H}_{5}OH)=\\frac{5,000}{50}=100 mol\\text{.}$$",
        "$$W={n}_{rxn}\\cdot \\Delta n\\cdot RT=100\\times 6\\times 8.314\\times {10}^{-3}\\times 298=+1,486.5 kJ\\text{.}$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "isp",
          "label": "(1) Efficiency (specific impulse)",
          "unit": "kJ/cm³",
          "inputType": "numeric",
          "accepted": [
            6.1,
            6.104
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": true,
          "signNote": "Magnitude is right — specific impulse is reported as a positive energy per cm³ (|ΔH| / V)."
        },
        {
          "id": "qv",
          "label": "(2) Heat at constant volume (q_v)",
          "unit": "kJ/mol",
          "inputType": "numeric",
          "accepted": [
            -605.57
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        },
        {
          "id": "work_dir",
          "label": "(3a) Work direction",
          "unit": "",
          "inputType": "select",
          "options": [
            "Done BY the system (expansion)",
            "Done ON the system (compression)"
          ],
          "correct": "Done BY the system (expansion)"
        },
        {
          "id": "work_val",
          "label": "(3b) Work value for 5 kg N₂H₅OH",
          "unit": "kJ",
          "inputType": "numeric",
          "accepted": [
            1486.5
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": false,
          "signNote": ""
        }
      ]
    },
    {
      "id": "4.2-q2",
      "number": 2,
      "type": "multipart",
      "prompt": "Compare the efficiency (specific impulse, $kJ/{cm}^{3}$) of two rocket propellants:\n (A) ${N}_{2}{H}_{5}OH(l)+2{H}_{2}{O}_{2}(l)\\rightarrow {N}_{2}(g)+5{H}_{2}O(g)$ [molar vol: ${N}_{2}{H}_{5}OH=48.5 {cm}^{3}$, ${H}_{2}{O}_{2}=24.1 {cm}^{3}$, $\\Delta H=-590.7 kJ$]\n (B) $2LiB{H}_{4}(s)+KCl{O}_{4}(s)\\rightarrow {Li}_{2}O(s)+{B}_{2}{O}_{3}(s)+KCl(s)+4{H}_{2}(g)$ [molar vol: $LiB{H}_{4}=32.95 {cm}^{3}$, $KCl{O}_{4}=55 {cm}^{3}$, $\\Delta H=-1,480 kJ$].",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "answerSummary": "Propellant (B) is more efficient ($\\approx \\text{12.24} kJ/{cm}^{3}$ vs $\\text{6.11} kJ/{cm}^{3}$)",
      "solutionSteps": [
        "Propellant (A): ${V}_{total}=48.5+2(24.1)=96.7 {cm}^{3}$.",
        "Specific Impulse (A) $=\\frac{590.7}{96.7}=6.11 kJ/{cm}^{3}$.",
        "Propellant (B): ${V}_{total}=2(32.95)+55=120.9 {cm}^{3}$.",
        "Specific Impulse (B) $=\\frac{1,480}{120.9}=12.24 kJ/{cm}^{3}$.",
        "Conclusion: Propellant (B) has higher specific impulse (more heat liberated per ${cm}^{3}$ of propellant) and produces light gaseous products, making it more efficient."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null,
      "fields": [
        {
          "id": "isp_a",
          "label": "Specific impulse of Propellant (A)",
          "unit": "kJ/cm³",
          "inputType": "numeric",
          "accepted": [
            6.11,
            6.109
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": true,
          "signNote": "Specific impulse is expressed as a positive magnitude (|ΔH| / V)."
        },
        {
          "id": "isp_b",
          "label": "Specific impulse of Propellant (B)",
          "unit": "kJ/cm³",
          "inputType": "numeric",
          "accepted": [
            12.24
          ],
          "tolerance": 0.02,
          "absTolerance": null,
          "ignoreSign": true,
          "signNote": "Specific impulse is expressed as a positive magnitude (|ΔH| / V)."
        },
        {
          "id": "better",
          "label": "Which propellant is more efficient?",
          "unit": "",
          "inputType": "select",
          "options": [
            "Propellant (A)",
            "Propellant (B)"
          ],
          "correct": "Propellant (B)"
        }
      ]
    },
    {
      "id": "4.2-q3",
      "number": 3,
      "type": "mcq",
      "prompt": "The specific impulse (efficiency) of a rocket propellant is measured as:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "The enthalpy change per mole of propellant"
        },
        {
          "key": "b",
          "label": "The enthalpy change per gram of propellant"
        },
        {
          "key": "c",
          "label": "The specific volume of propellant"
        },
        {
          "key": "d",
          "label": "The enthalpy change per $\\text{cm}^3$ of propellant"
        }
      ],
      "correctOption": "d",
      "answerSummary": "(d) The enthalpy change per $\\text{cm}^3$ of propellant",
      "solutionSteps": [
        "Source: Ch5 Part 2 PDF (p. 41, #26).",
        "By course definition, $\\text{Specific Impulse} = \\frac{|\\Delta H_{\\text{rxn}}|}{\\text{Total Volume of Propellant (cm}^3\\text{)}}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    }
  ]
};
