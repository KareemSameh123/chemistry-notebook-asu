/* Auto-generated chapter data module (includes workbook + audited source PDF questions) */
window.CHEM_DATA = window.CHEM_DATA || { lessons: {} };

window.CHEM_DATA.lessons["2.1"] = {
  "id": "2.1",
  "chapter": 2,
  "chapterTitle": "Liquid State & Phase Diagrams",
  "title": "General Properties of Liquids & Clausius–Clapeyron Equation",
  "shortTitle": "Liquids & Clausius–Clapeyron",
  "questionCount": 35,
  "explanation": {
    "overview": "Liquids sit between the ordered rigidity of solids and the complete freedom of gases. This lesson explains how surface molecules escape into vapour, how equilibrium vapour pressure sets the boiling point of any liquid, and how the Clapeyron and Clausius–Clapeyron equations let you calculate vapour pressures, boiling temperatures, and heats of vaporization quantitatively.",
    "readingTime": "10 min",
    "sections": [
      {
        "type": "prose",
        "heading": "Evaporation & Why Liquids Cool Down",
        "paragraphs": [
          "Evaporation is the process in which matter changes from the liquid state to the vapour state at any temperature below the boiling point. Because only the fastest, highest-energy molecules escape, the average kinetic energy of the remaining liquid drops — which is why evaporation causes cooling.",
          "Two strict conditions must be met for a molecule to evaporate: (1) the molecule must occupy a position on the surface of the liquid, and (2) the molecule must possess kinetic energy in excess of a threshold value large enough to overcome the intermolecular attractive forces pulling it back into the liquid.",
          "Two main factors speed up the rate of evaporation: increasing the exposed surface area (putting more molecules at the surface simultaneously) and increasing the temperature (raising the kinetic energy distribution so a larger fraction of surface molecules can break free)."
        ]
      },
      {
        "type": "diagram",
        "src": "diagrams/image11.png",
        "caption": "Effect of surface area on the rate of evaporation: the wider container exposes more surface molecules at once, increasing evaporation rate."
      },
      {
        "type": "prose",
        "heading": "Vapour Pressure & Dynamic Equilibrium",
        "paragraphs": [
          "Picture placing a liquid into a closed, evacuated vessel connected to a manometer. At the very beginning, the space above the liquid is a vacuum, so the vapour pressure is zero. As molecules evaporate into the empty space, vapour accumulates and the measured pressure climbs.",
          "Once enough vapour molecules bounce around above the liquid, some collide with the liquid surface and return to the liquid phase (condensation). Eventually the system reaches dynamic equilibrium, where the rate of evaporation exactly equals the rate of condensation. At this point the net amount of vapour stays constant, and the constant pressure exerted by the vapour in equilibrium with its liquid is called the Vapour Pressure (V.P.) of the liquid.",
          "Crucial distinction: equilibrium vapour pressure depends ONLY on temperature and the strength of intermolecular forces (nature of the liquid) — never on the container volume or the liquid's surface area."
        ]
      },
      {
        "type": "diagram",
        "src": "diagrams/image12.png",
        "caption": "Establishment of dynamic equilibrium and constant equilibrium vapour pressure inside a closed vessel."
      },
      {
        "type": "list",
        "heading": "Essential Definitions & Saturation States",
        "intro": "Know these exact definitions — several exam MCQs test the subtle difference between boiling point and normal boiling point, or between evaporation and boiling.",
        "items": [
          "Latent Heat of Evaporation ($L$ or $\\Delta H_{\\text{vap}}$): the amount of heat required to evaporate one mole of liquid at constant temperature.",
          "Boiling Point (B.P.): the temperature at which the vapour pressure of a liquid equals the external pressure acting on it (equivalently, where vapour exists in dynamic equilibrium with liquid at a given external pressure).",
          "Normal Boiling Point (n.B.P.): the temperature at which the vapour pressure of a liquid equals standard atmospheric pressure ($1\\ \\text{atm} = 760\\ \\text{Torr} = 760\\ \\text{mmHg}$).",
          "Freezing Point (F.P.): the temperature at which solid exists in equilibrium with liquid at a certain external pressure (Normal Freezing Point, n.F.P., is at $1\\ \\text{atm}$).",
          "Volatile Compound: a liquid with weak intermolecular forces that evaporates quickly, has a very high vapour pressure, reaches external pressure quickly, and therefore has a low boiling point.",
          "Subcooled (compressed) liquid: liquid below its boiling temperature — not about to vaporize. Saturated liquid: liquid right at its boiling point — about to vaporize.",
          "Saturated L–V mixture: liquid and vapour coexisting in equilibrium during constant-temperature boiling. Saturated vapour: vapour right at its condensation point — about to condense. Superheated vapour: vapour heated above its boiling temperature — not about to condense."
        ]
      },
      {
        "type": "diagram",
        "src": "diagrams/image13.png",
        "caption": "T–V heating curve for water at constant pressure, showing subcooled liquid, saturated liquid–vapour plateau, and superheated vapour."
      },
      {
        "type": "list",
        "heading": "Key Proportionalities & Core Rules",
        "items": [
          "Rate of evaporation $\\propto T$ (and increases with surface area).",
          "Equilibrium Vapour Pressure $\\propto T$ (higher temperature always gives higher V.P.).",
          "Boiling Point $\\propto \\dfrac{1}{\\text{Vapour Pressure}}$ (at the same temperature, a more volatile liquid has higher V.P. and lower B.P.).",
          "Boiling Point $\\propto \\text{External Pressure}$ (lowering external pressure below $1\\ \\text{atm}$ lowers B.P., e.g. water boils at $80^{\\circ}\\text{C}$; raising external pressure above $1\\ \\text{atm}$ raises B.P., e.g. $120^{\\circ}\\text{C}$ in a pressure cooker).",
          "Evaporation vs. Boiling: evaporation happens at the surface at ANY temperature; boiling occurs throughout the bulk ONLY when $\\text{V.P.} = P_{\\text{ext}}$ (at constant $T$ and $P$, appearing as a single point on a phase diagram).",
          "Many boiling points, ONE normal boiling point: a liquid has infinitely many boiling points depending on $P_{\\text{ext}}$, but only one n.B.P. (defined strictly at $1\\ \\text{atm}$).",
          "Hess relation for phase enthalpies: since sublimation ($s \\to g$) equals melting ($s \\to l$) followed by vaporization ($l \\to g$), $\\Delta H_{\\text{sub}} = \\Delta H_{\\text{fus}} + \\Delta H_{\\text{vap}}$."
        ]
      },
      {
        "type": "prose",
        "heading": "Derivation: From Clapeyron to Clausius–Clapeyron",
        "paragraphs": [
          "The general Clapeyron equation connects the slope of any two-phase coexistence curve ($dP/dT$) to the latent heat $L$, the absolute temperature $T$, and the volume change $\\Delta V = V_{\\text{final}} - V_{\\text{initial}}$:",
          "To apply it specifically to evaporation ($\\text{liquid} \\to \\text{vapour}$), we make three key assumptions: (1) the liquid volume is negligible compared with the vapour volume ($\\Delta V = V_{\\text{vap}} - V_{\\text{liq}} \\approx V_{\\text{vap}}$), (2) the vapour obeys the ideal gas law ($V_{\\text{vap}} = nRT/P$), and (3) the molar latent heat $L = \\Delta H_{\\text{vap}}$ is constant over the limited temperature range.",
          "Substituting $\\Delta V = nRT/P$ gives $\\dfrac{dP}{dT} = \\dfrac{LP}{nRT^2}$. Separating variables yields $\\dfrac{dP}{P} = \\dfrac{L}{nR}\\,\\dfrac{dT}{T^2}$. Integrating from $(P_1, T_1)$ to $(P_2, T_2)$ produces $\\ln\\left(\\dfrac{P_2}{P_1}\\right) = \\dfrac{L}{nR}\\left(\\dfrac{1}{T_1} - \\dfrac{1}{T_2}\\right) = \\dfrac{L}{nR}\\left(\\dfrac{T_2 - T_1}{T_1 T_2}\\right)$. Finally, substituting $\\ln x = 2.3\\log x$ and setting $n = 1\\ \\text{mol}$ ($L = \\Delta H$) gives the working course equation."
        ]
      },
      {
        "type": "formula",
        "heading": "Clapeyron & Integrated Clausius–Clapeyron Equations",
        "latex": "\\frac{dP}{dT} = \\frac{L}{T \\cdot \\Delta V} \\qquad \\Longrightarrow \\qquad \\log\\left(\\frac{P_2}{P_1}\\right) = \\left[\\frac{\\Delta H}{2.3\\,R}\\right]\\left[\\frac{T_2 - T_1}{T_1 \\cdot T_2}\\right]",
        "note": "Use R = 8.314 J/(mol·K), ΔH in Joules/mol (multiply kJ/mol by 1000!), and T₁, T₂ in Kelvin (T(K) = T(°C) + 273). P₁ and P₂ may be in any consistent pressure unit (both atm, or both mmHg/Torr) because they appear as a ratio. For n moles total heat ΔH_total, replace R with nR."
      },
      {
        "type": "table",
        "heading": "Sign of dP/dT Across All Phase Transformations",
        "intro": "In the Clapeyron equation $dP/dT = L/(T\\cdot\\Delta V)$, absolute temperature $T$ is always positive. Heat absorbed (melting, evaporation, sublimation) has $L > 0$; heat evolved (freezing, condensation, deposition) has $L < 0$. Notice that for every normal transformation, $L$ and $\\Delta V$ share the same sign, giving $dP/dT > 0$ — EXCEPT for the ice $\\rightleftharpoons$ water system, where ice is less dense than liquid water ($V_{\\text{ice}} > V_{\\text{water}}$).",
        "headers": [
          "Phase Transformation",
          "Sign of L",
          "Sign of ΔV",
          "Sign of dP/dT",
          "Apply Clapeyron? (Course Rule)"
        ],
        "rows": [
          [
            "Liquid → Vapour (Evaporation)",
            "+ve (absorbs heat)",
            "+ve (V_vap > V_liq)",
            "+ve",
            "Yes"
          ],
          [
            "Vapour → Liquid (Condensation)",
            "−ve (evolves heat)",
            "−ve (V_liq < V_vap)",
            "+ve",
            "Yes"
          ],
          [
            "Solid → Liquid (Fusion, normal)",
            "+ve (absorbs heat)",
            "+ve (V_liq > V_sol)",
            "+ve",
            "Yes"
          ],
          [
            "Liquid → Solid (Freezing, normal)",
            "−ve (evolves heat)",
            "−ve (V_sol < V_liq)",
            "+ve",
            "Yes"
          ],
          [
            "Solid ⇌ Vapour (Sublimation / Deposition)",
            "+ve / −ve",
            "+ve / −ve",
            "+ve",
            "Yes"
          ],
          [
            "Ice → Water (Melting of ice — EXCEPTION)",
            "+ve (absorbs heat)",
            "−ve (V_water < V_ice)",
            "−ve",
            "No"
          ],
          [
            "Water → Ice (Freezing of water — EXCEPTION)",
            "−ve (evolves heat)",
            "+ve (V_ice > V_water)",
            "−ve",
            "No"
          ]
        ]
      },
      {
        "type": "traps",
        "heading": "Common Exam Traps",
        "items": [
          {
            "title": "Forgetting to convert ΔH from kJ/mol to J/mol",
            "detail": "Because $R = 8.314\\ \\text{J/(mol}\\cdot\\text{K)}$ is in Joules, plugging $\\Delta H = 40.7$ instead of $40{,}700\\ \\text{J/mol}$ makes your answer off by a factor of 1000."
          },
          {
            "title": "Using Celsius instead of Kelvin in Clausius–Clapeyron",
            "detail": "Even though $T_2 - T_1$ has the same difference in $^\\circ\\text{C}$ and $\\text{K}$, the denominator $T_1 \\cdot T_2$ MUST be in Kelvin ($T_{\\text{K}} = T_{^\\circ\\text{C}} + 273$)."
          },
          {
            "title": "Confusing evaporation rate with equilibrium vapour pressure",
            "detail": "Widening a container increases the rate of evaporation, but at constant temperature the equilibrium vapour pressure depends ONLY on $T$ and intermolecular forces — not surface area."
          },
          {
            "title": "Dropping the negative sign on condensation / deposition heat",
            "detail": "Evaporation and sublimation absorb heat ($q > 0$, endothermic), whereas condensation and deposition evolve heat ($q < 0$, exothermic). Also watch for the ice $\\rightleftharpoons$ water exception: ONLY melting of ice and freezing of water give $dP/dT < 0$ (evaporation and sublimation of water/ice still have $dP/dT > 0$!)."
          }
        ]
      },
      {
        "type": "example",
        "title": "Finding ΔH_vap and Heat to Evaporate a Given Mass",
        "given": "Normal boiling point of chloroform ($\\text{CHCl}_3$) is $334\\ \\text{K}$; at $328\\ \\text{K}$ its vapour pressure is $0.824\\ \\text{atm}$. Find $\\Delta H_{\\text{vap}}$ and the heat needed to evaporate $12\\ \\text{g}$ of $\\text{CHCl}_3$ ($\\text{C}=12, \\text{H}=1, \\text{Cl}=35.5$).",
        "steps": [
          "Identify the two states: normal B.P. means $P_2 = 1\\ \\text{atm}$ at $T_2 = 334\\ \\text{K}$; given $P_1 = 0.824\\ \\text{atm}$ at $T_1 = 328\\ \\text{K}$.",
          "Apply Clausius–Clapeyron: $\\log\\left(\\dfrac{1}{0.824}\\right) = \\left[\\dfrac{\\Delta H}{2.3 \\times 8.314}\\right]\\left[\\dfrac{334 - 328}{328 \\times 334}\\right]$.",
          "Evaluate: $0.08407 = \\dfrac{\\Delta H}{19.122} \\times 5.477 \\times 10^{-5} \\Rightarrow \\Delta H_{\\text{vap}} = 29{,}353.7\\ \\text{J/mol} \\approx 29.35\\ \\text{kJ/mol}$.",
          "Molar mass $M(\\text{CHCl}_3) = 12 + 1 + 3(35.5) = 119.5\\ \\text{g/mol}$, so $n = 12 / 119.5 = 0.1004\\ \\text{mol}$.",
          "Heat required: $q = n \\times \\Delta H_{\\text{vap}} = 0.1004 \\times 29{,}353.7 = 2{,}947.65\\ \\text{J}$."
        ],
        "answer": "ΔH_vap = 29,353.7 J/mol (29.35 kJ/mol); q = 2,947.7 J"
      },
      {
        "type": "example",
        "title": "Calculating Boiling Point at Reduced Pressure",
        "given": "Water has $\\Delta H_{\\text{vap}} = 40.7\\ \\text{kJ/mol}$ and normal boiling point $100^{\\circ}\\text{C}$ ($373\\ \\text{K}$). Find its boiling point at $0.695\\ \\text{atm}$.",
        "steps": [
          "Convert units: $\\Delta H_{\\text{vap}} = 40{,}700\\ \\text{J/mol}$, $P_2 = 1\\ \\text{atm}$, $T_2 = 373\\ \\text{K}$, $P_1 = 0.695\\ \\text{atm}$.",
          "Substitute into Clausius–Clapeyron: $\\log\\left(\\dfrac{1}{0.695}\\right) = \\left[\\dfrac{40{,}700}{2.3 \\times 8.314}\\right]\\left(\\dfrac{1}{T_1} - \\dfrac{1}{373}\\right)$.",
          "$0.1580 = 2128.4\\left(\\dfrac{1}{T_1} - 0.002681\\right) \\Rightarrow \\dfrac{1}{T_1} = 0.002681 + 0.0000742 = 0.002755\\ \\text{K}^{-1}$.",
          "Invert: $T_1 = 363\\ \\text{K} = 90^{\\circ}\\text{C}$."
        ],
        "answer": "T₁ = 363 K (90 °C)"
      }
    ]
  },
  "questions": [
    {
      "id": "2.1-q1",
      "number": 1,
      "type": "numeric",
      "prompt": "The normal boiling point of chloroform ($\\text{CHCl}_3$) is $334\\ \\text{K}$. At $328\\ \\text{K}$ its vapour pressure is $0.824\\ \\text{atm}$. What is the enthalpy of vaporization of $\\text{CHCl}_3$ for this temperature range?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "field": {
        "label": "Enthalpy of vaporization ΔH_vap",
        "unit": "J/mol",
        "accepted": [
          29353.67,
          29386.66
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      },
      "answerSummary": "$\\Delta H_{\\text{vap}} = 29{,}353.67\\ \\text{J/mol}$ ($\\approx 29.35\\ \\text{kJ/mol}$)",
      "solutionSteps": [
        "Normal boiling point means $P_2 = 1\\ \\text{atm}$ at $T_2 = 334\\ \\text{K}$; also given $P_1 = 0.824\\ \\text{atm}$ at $T_1 = 328\\ \\text{K}$, and $R = 8.314\\ \\text{J/(mol}\\cdot\\text{K)}$.",
        "$$\\log\\left(\\frac{1}{0.824}\\right) = \\left[\\frac{\\Delta H}{2.3 \\times 8.314}\\right]\\left[\\frac{334 - 328}{328 \\times 334}\\right]$$",
        "$$0.08407 = \\left(\\frac{\\Delta H}{19.122}\\right) \\times (5.477 \\times 10^{-5}) \\Rightarrow \\Delta H = 29{,}353.7\\ \\text{J/mol} \\approx 29.35\\ \\text{kJ/mol}.$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.1-q2",
      "number": 2,
      "type": "numeric",
      "prompt": "The vapour pressure of carbon disulfide ($\\text{CS}_2$) is $0.526\\ \\text{atm}$ at $301\\ \\text{K}$ ($28^{\\circ}\\text{C}$). What is the vapour pressure of $\\text{CS}_2$ at $273\\ \\text{K}$ ($0^{\\circ}\\text{C}$)? ($\\Delta H_{\\text{vap}} = 27.6\\ \\text{kJ/mol}$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "field": {
        "label": "Vapour pressure at 273 K (P₁)",
        "unit": "atm",
        "accepted": [
          0.17,
          0.1695,
          0.1697
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      },
      "answerSummary": "$P_1 = 0.170\\ \\text{atm}$",
      "solutionSteps": [
        "Given: $P_2 = 0.526\\ \\text{atm}$, $T_2 = 301\\ \\text{K}$, $T_1 = 273\\ \\text{K}$, $\\Delta H = 27.6 \\times 10^3\\ \\text{J/mol}$.",
        "$$\\log\\left(\\frac{0.526}{P_1}\\right) = \\left[\\frac{27{,}600}{2.3 \\times 8.314}\\right]\\left[\\frac{301 - 273}{273 \\times 301}\\right] = 0.4917.$$",
        "$$\\frac{0.526}{P_1} = 10^{0.4917} = 3.102 \\Rightarrow P_1 = 0.170\\ \\text{atm}.$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.1-q3",
      "number": 3,
      "type": "numeric",
      "fundamental": true,
      "fundamentalTag": "Clausius-Clapeyron finding boiling T",
      "prompt": "What is the boiling point of water at a pressure of $0.695\\ \\text{atm}$? ($\\Delta H_{\\text{vap}}$ of water $= 40.7\\ \\text{kJ/mol}$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "field": {
        "label": "Boiling point T₁ (in K)",
        "unit": "K",
        "accepted": [
          363,
          362.95
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      },
      "answerSummary": "$T_1 = 363\\ \\text{K}$ ($90^{\\circ}\\text{C}$)",
      "solutionSteps": [
        "Use water's normal boiling point as reference: $P_2 = 1\\ \\text{atm}$, $T_2 = 373\\ \\text{K}$. Given $P_1 = 0.695\\ \\text{atm}$, $\\Delta H = 40{,}700\\ \\text{J/mol}$.",
        "$$\\log\\left(\\frac{1}{0.695}\\right) = \\left[\\frac{40{,}700}{2.3 \\times 8.314}\\right]\\left[\\frac{373 - T_1}{373\\,T_1}\\right]$$",
        "$$0.1580 = 2{,}128.4\\left(\\frac{1}{T_1} - \\frac{1}{373}\\right) \\Rightarrow \\frac{1}{T_1} = 0.002755 \\Rightarrow T_1 = 363\\ \\text{K}\\ (90^{\\circ}\\text{C}).$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.1-q4",
      "number": 4,
      "type": "numeric",
      "fundamental": true,
      "fundamentalTag": "Superheated steam boiling pressure",
      "prompt": "It is desired to produce superheated steam at $120^{\\circ}\\text{C}$. Under what pressure must water be boiled to achieve this? ($\\text{n.B.P.} = 100^{\\circ}\\text{C}$, $\\Delta H_{\\text{vap}} = 39.7\\ \\text{kJ/mol}$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "field": {
        "label": "Required boiling pressure P₂",
        "unit": "atm",
        "accepted": [
          1.92,
          1.918
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      },
      "answerSummary": "$P_2 = 1.92\\ \\text{atm}$",
      "solutionSteps": [
        "Given: $P_1 = 1\\ \\text{atm}$, $T_1 = 100 + 273 = 373\\ \\text{K}$, $T_2 = 120 + 273 = 393\\ \\text{K}$, $\\Delta H = 39{,}700\\ \\text{J/mol}$.",
        "$$\\log\\left(\\frac{P_2}{1}\\right) = \\left[\\frac{39{,}700}{2.3 \\times 8.314}\\right]\\left[\\frac{393 - 373}{373 \\times 393}\\right] = 0.2830.$$",
        "$$P_2 = 10^{0.2830} = 1.92\\ \\text{atm}.$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.1-q5",
      "number": 5,
      "type": "numeric",
      "fundamental": true,
      "fundamentalTag": "V.P. ratio to vaporization enthalpy",
      "prompt": "Estimate the molar heat of vaporization of a liquid whose vapour pressure doubles when the temperature is raised from $85^{\\circ}\\text{C}$ to $95^{\\circ}\\text{C}$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "field": {
        "label": "Molar heat of vaporization ΔH_vap",
        "unit": "J/mol",
        "accepted": [
          75836.5,
          75921.8
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      },
      "answerSummary": "$\\Delta H = 75{,}836.5\\ \\text{J/mol}$ ($\\approx 75.8\\ \\text{kJ/mol}$)",
      "solutionSteps": [
        "Since vapour pressure doubles, $P_2 = 2P_1$ (so $P_2 / P_1 = 2$). Temperatures: $T_1 = 85 + 273 = 358\\ \\text{K}$, $T_2 = 95 + 273 = 368\\ \\text{K}$.",
        "$$\\log(2) = \\left[\\frac{\\Delta H}{2.3 \\times 8.314}\\right]\\left[\\frac{368 - 358}{358 \\times 368}\\right]$$",
        "$$0.3010 = \\left(\\frac{\\Delta H}{19.122}\\right) \\times (7.590 \\times 10^{-5}) \\Rightarrow \\Delta H = 75{,}836.5\\ \\text{J/mol} \\approx 75.8\\ \\text{kJ/mol}.$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.1-q6",
      "number": 6,
      "type": "multipart",
      "fundamental": true,
      "fundamentalTag": "Comparing n.B.P. of two liquids",
      "prompt": "Two substances A and B have the same vapour pressure of $0.132\\ \\text{atm}$ at $15^{\\circ}\\text{C}$. A has a heat of vaporization of $25{,}000\\ \\text{J/mol}$, whereas B has $35{,}000\\ \\text{J/mol}$. Calculate their normal boiling points and determine which of them has a higher normal boiling point.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "fields": [
        {
          "id": "ta",
          "label": "Normal boiling point of A (T_A)",
          "unit": "K",
          "inputType": "numeric",
          "accepted": [
            357.2,
            357.3
          ],
          "tolerance": 0.02
        },
        {
          "id": "tb",
          "label": "Normal boiling point of B (T_B)",
          "unit": "K",
          "inputType": "numeric",
          "accepted": [
            334.3,
            334.25
          ],
          "tolerance": 0.02
        },
        {
          "id": "higher",
          "label": "Which substance has the higher normal boiling point?",
          "unit": "",
          "inputType": "select",
          "options": [
            "Substance A",
            "Substance B",
            "Both equal"
          ],
          "correct": "Substance A"
        }
      ],
      "answerSummary": "Boiling point of A $>$ Boiling point of B ($T_A = 357.2\\ \\text{K}$, $T_B = 334.3\\ \\text{K}$)",
      "solutionSteps": [
        "At $T_1 = 15 + 273 = 288\\ \\text{K}$, both have $P_1 = 0.132\\ \\text{atm}$. At the normal boiling point, $P_2 = 1\\ \\text{atm}$.",
        "For A ($\\Delta H = 25{,}000\\ \\text{J/mol}$): $$\\log\\left(\\frac{1}{0.132}\\right) = \\left[\\frac{25{,}000}{2.3 \\times 8.314}\\right]\\left[\\frac{T_2 - 288}{288\\,T_2}\\right] \\Rightarrow T_A = 357.2\\ \\text{K}.$$",
        "For B ($\\Delta H = 35{,}000\\ \\text{J/mol}$): $$\\log\\left(\\frac{1}{0.132}\\right) = \\left[\\frac{35{,}000}{2.3 \\times 8.314}\\right]\\left[\\frac{T_2 - 288}{288\\,T_2}\\right] \\Rightarrow T_B = 334.3\\ \\text{K}.$$",
        "Because B has a larger $\\Delta H_{\\text{vap}}$, its vapour pressure rises more steeply with temperature from the same starting point ($0.132\\ \\text{atm}$ at $288\\ \\text{K}$), so B reaches $1\\ \\text{atm}$ sooner. Thus $\\text{B.P.}(A) > \\text{B.P.}(B)$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.1-q7",
      "number": 7,
      "type": "multipart",
      "fundamental": true,
      "fundamentalTag": "Two-step C-C & critical point",
      "prompt": "Benzaldehyde has a normal boiling point of $179^{\\circ}\\text{C}$ and a critical point at $422^{\\circ}\\text{C}$ and $45.9\\ \\text{atm}$. Estimate its enthalpy of vaporization $\\Delta H_{\\text{vap}}$ and its vapour pressure at $100^{\\circ}\\text{C}$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "fields": [
        {
          "id": "dh",
          "label": "Step 1: Estimated ΔH_vap",
          "unit": "J/mol",
          "inputType": "numeric",
          "accepted": [
            41037.9,
            41080.6,
            41126.8
          ],
          "tolerance": 0.02
        },
        {
          "id": "p100",
          "label": "Step 2: Vapour pressure at 100 °C",
          "unit": "atm",
          "inputType": "numeric",
          "accepted": [
            0.0987,
            0.0985
          ],
          "tolerance": 0.03
        }
      ],
      "answerSummary": "$\\Delta H = 41{,}037.9\\ \\text{J/mol}$; $P(100^{\\circ}\\text{C}) = 0.0987\\ \\text{atm}$",
      "solutionSteps": [
        "Convert temperatures to Kelvin: n.B.P. $T = 179 + 273 = 452\\ \\text{K}$ ($P = 1\\ \\text{atm}$); Critical point $T = 422 + 273 = 695\\ \\text{K}$ ($P = 45.9\\ \\text{atm}$); Target $T = 100 + 273 = 373\\ \\text{K}$.",
        "Step 1 — Use $(1\\ \\text{atm}, 452\\ \\text{K}) \\to (45.9\\ \\text{atm}, 695\\ \\text{K})$ to find $\\Delta H_{\\text{vap}}$: $$\\log\\left(\\frac{45.9}{1}\\right) = \\left[\\frac{\\Delta H}{2.3 \\times 8.314}\\right]\\left[\\frac{695 - 452}{452 \\times 695}\\right] \\Rightarrow \\Delta H = 41{,}037.9\\ \\text{J/mol}.$$",
        "Step 2 — Use $(P_1, 373\\ \\text{K}) \\to (1\\ \\text{atm}, 452\\ \\text{K})$: $$\\log\\left(\\frac{1}{P_1}\\right) = \\left[\\frac{41{,}037.9}{2.3 \\times 8.314}\\right]\\left[\\frac{452 - 373}{373 \\times 452}\\right] = 1.0055 \\Rightarrow P_1 = 0.0987\\ \\text{atm}.$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.1-q8",
      "number": 8,
      "type": "multipart",
      "prompt": "The normal boiling point of $\\text{CHCl}_3$ is $334\\ \\text{K}$. At $328\\ \\text{K}$ its vapour pressure is $0.824\\ \\text{atm}$. (1) What is $\\Delta H_{\\text{vap}}$? (2) Calculate the amount of heat required to evaporate $12\\ \\text{g}$ of $\\text{CHCl}_3$. ($\\text{C} = 12$, $\\text{H} = 1$, $\\text{Cl} = 35.5$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "fields": [
        {
          "id": "dh",
          "label": "(1) Enthalpy of vaporization ΔH_vap",
          "unit": "J/mol",
          "inputType": "numeric",
          "accepted": [
            29353.7,
            29386.66
          ],
          "tolerance": 0.02
        },
        {
          "id": "q",
          "label": "(2) Heat required to evaporate 12 g",
          "unit": "J",
          "inputType": "numeric",
          "accepted": [
            2947.65,
            2950.96
          ],
          "tolerance": 0.02
        }
      ],
      "answerSummary": "(1) $\\Delta H = 29{,}353.7\\ \\text{J/mol}$; (2) $q = 2{,}947.65\\ \\text{J}$",
      "solutionSteps": [
        "(1) From Clausius–Clapeyron (same as Q1): $P_2 = 1\\ \\text{atm}$, $T_2 = 334\\ \\text{K}$, $P_1 = 0.824\\ \\text{atm}$, $T_1 = 328\\ \\text{K} \\Rightarrow \\Delta H = 29{,}353.67\\ \\text{J/mol}$.",
        "(2) Molar mass $M(\\text{CHCl}_3) = 12 + 1 + 3 \\times 35.5 = 119.5\\ \\text{g/mol}$.",
        "$$q = n \\times \\Delta H = \\left(\\frac{12}{119.5}\\right) \\times 29{,}353.67 = 2{,}947.65\\ \\text{J}.$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.1-q9",
      "number": 9,
      "type": "numeric",
      "prompt": "How much heat is released when $125\\ \\text{g}$ of steam is condensed at $100^{\\circ}\\text{C}$? The heat of vaporization of water is $44\\ \\text{kJ/mol}$ at $100^{\\circ}\\text{C}$. ($\\text{H} = 1$, $\\text{O} = 16$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "field": {
        "label": "Heat released on condensation (q)",
        "unit": "kJ",
        "accepted": [
          -305.5,
          -305.56
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": true,
        "signNote": "Your magnitude (305.5 kJ) is right! Because condensation is exothermic (heat evolved), thermodynamic sign convention writes q = −305.5 kJ."
      },
      "answerSummary": "$q = -305.5\\ \\text{kJ}$ ($305.5\\ \\text{kJ}$ released)",
      "solutionSteps": [
        "Molar mass of water $= 2(1) + 16 = 18\\ \\text{g/mol}$, so $$n = \\frac{125}{18} = 6.944\\ \\text{mol}.$$",
        "Heat required to evaporate $125\\ \\text{g}$ water: $q_{\\text{vap}} = 6.944 \\times 44 = +305.5\\ \\text{kJ}$.",
        "Condensation is the reverse (exothermic) process, so heat evolved is $q = -305.5\\ \\text{kJ}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.1-q10",
      "number": 10,
      "type": "numeric",
      "fundamental": true,
      "fundamentalTag": "C-C enthalpy & condensation heat",
      "prompt": "If the boiling point of water at $0.695\\ \\text{atm}$ is $363\\ \\text{K}$, calculate the amount of heat evolved from condensing $180\\ \\text{g}$ of steam. ($\\text{H} = 1$, $\\text{O} = 16$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "field": {
        "label": "Heat evolved on condensation (q)",
        "unit": "J",
        "accepted": [
          -409121.4,
          -409581.2
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": true,
        "signNote": "Your magnitude (409,121 J = 409.1 kJ) is right! Condensation evolves heat, so by sign convention q = −409,121.4 J (−409.1 kJ)."
      },
      "answerSummary": "$q = -409{,}121.4\\ \\text{J}$ ($\\approx -409.1\\ \\text{kJ}$)",
      "solutionSteps": [
        "First find $\\Delta H_{\\text{vap}}$ using water's normal boiling point ($P_2 = 1\\ \\text{atm}$, $T_2 = 373\\ \\text{K}$) and the given point ($P_1 = 0.695\\ \\text{atm}$, $T_1 = 363\\ \\text{K}$):",
        "$$\\log\\left(\\frac{1}{0.695}\\right) = \\left[\\frac{\\Delta H}{2.3 \\times 8.314}\\right]\\left[\\frac{373 - 363}{373 \\times 363}\\right] \\Rightarrow \\Delta H = 40{,}912.14\\ \\text{J/mol}.$$",
        "Moles of steam: $n = \\dfrac{180}{18} = 10\\ \\text{mol}$.",
        "Heat evolved by condensation (exothermic): $$q_{\\text{cond}} = -10 \\times 40{,}912.14 = -409{,}121.4\\ \\text{J} \\approx -409.1\\ \\text{kJ}.$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.1-q11",
      "number": 11,
      "type": "numeric",
      "fundamental": true,
      "fundamentalTag": "PV = nRT with vaporization heat",
      "prompt": "The enthalpy of vaporization of benzene ($\\text{C}_6\\text{H}_6$) is $33.9\\ \\text{kJ/mol}$ at $298\\ \\text{K}$. How many liters of $\\text{C}_6\\text{H}_6(g)$ measured at $298\\ \\text{K}$ and $95.1\\ \\text{mmHg}$ are formed when $1.54\\ \\text{kJ}$ is absorbed by $\\text{C}_6\\text{H}_6(l)$ at constant temperature?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "field": {
        "label": "Volume of benzene vapour (V)",
        "unit": "L",
        "accepted": [
          8.865,
          8.871,
          8.877
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      },
      "answerSummary": "$V = 8.865\\ \\text{L}$",
      "solutionSteps": [
        "Find moles of benzene vaporized: $$n = \\frac{q}{\\Delta H_{\\text{vap}}} = \\frac{1.54\\ \\text{kJ}}{33.9\\ \\text{kJ/mol}} = 0.04543\\ \\text{mol}.$$",
        "Apply the ideal gas law $PV = nRT$ with $P = \\dfrac{95.1}{760}\\ \\text{atm}$, $R = 0.082\\ \\text{atm}\\cdot\\text{L/(mol}\\cdot\\text{K)}$, $T = 298\\ \\text{K}$:",
        "$$\\left(\\frac{95.1}{760}\\right) V = 0.04543 \\times 0.082 \\times 298 \\Rightarrow V = 8.865\\ \\text{L}.$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.1-q12",
      "number": 12,
      "type": "numeric",
      "prompt": "A vapour volume of $1.17\\ \\text{L}$ forms when a sample of liquid $\\text{CH}_3\\text{CN}$ absorbs $1.00\\ \\text{kJ}$ of heat at its normal boiling point ($81.6^{\\circ}\\text{C}$). What is $\\Delta H_{\\text{vap}}$?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "field": {
        "label": "Enthalpy of vaporization ΔH_vap",
        "unit": "kJ/mol",
        "accepted": [
          24.85,
          24.88,
          25.0
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      },
      "answerSummary": "$\\Delta H_{\\text{vap}} = 24.85\\ \\text{kJ/mol}$ ($\\approx 25\\ \\text{kJ/mol}$)",
      "solutionSteps": [
        "At the normal boiling point, $P = 1\\ \\text{atm}$ and $T = 81.6 + 273 = 354.6\\ \\text{K}$.",
        "Moles of vapour formed: $$n = \\frac{PV}{RT} = \\frac{1 \\times 1.17}{0.082 \\times 354.6} = 0.04024\\ \\text{mol}.$$",
        "Molar enthalpy of vaporization: $$\\Delta H_{\\text{vap}} = \\frac{q}{n} = \\frac{1{,}000\\ \\text{J}}{0.04024\\ \\text{mol}} = 24{,}852\\ \\text{J/mol} = 24.85\\ \\text{kJ/mol}.$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.1-q13",
      "number": 13,
      "type": "multipart",
      "fundamental": true,
      "fundamentalTag": "Sign of dP/dT & ice exception",
      "prompt": "What is the sign of $\\dfrac{dP}{dT}$ in each of the following cases, and can the Clapeyron equation be applied (using the course sign rule)?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "fields": [
        {
          "id": "c1",
          "label": "(1) Condensation of chloroform",
          "unit": "",
          "inputType": "select",
          "options": [
            "+ve (Yes, apply Clapeyron)",
            "−ve (No, cannot apply)"
          ],
          "correct": "+ve (Yes, apply Clapeyron)"
        },
        {
          "id": "c2",
          "label": "(2) Freezing of water",
          "unit": "",
          "inputType": "select",
          "options": [
            "+ve (Yes, apply Clapeyron)",
            "−ve (No, cannot apply)"
          ],
          "correct": "−ve (No, cannot apply)"
        },
        {
          "id": "c3",
          "label": "(3) Sublimation of iodine",
          "unit": "",
          "inputType": "select",
          "options": [
            "+ve (Yes, apply Clapeyron)",
            "−ve (No, cannot apply)"
          ],
          "correct": "+ve (Yes, apply Clapeyron)"
        },
        {
          "id": "c4",
          "label": "(4) Evaporation of water",
          "unit": "",
          "inputType": "select",
          "options": [
            "+ve (Yes, apply Clapeyron)",
            "−ve (No, cannot apply)"
          ],
          "correct": "+ve (Yes, apply Clapeyron)"
        },
        {
          "id": "c5",
          "label": "(5) Melting of ice",
          "unit": "",
          "inputType": "select",
          "options": [
            "+ve (Yes, apply Clapeyron)",
            "−ve (No, cannot apply)"
          ],
          "correct": "−ve (No, cannot apply)"
        },
        {
          "id": "c6",
          "label": "(6) Sublimation of ice",
          "unit": "",
          "inputType": "select",
          "options": [
            "+ve (Yes, apply Clapeyron)",
            "−ve (No, cannot apply)"
          ],
          "correct": "+ve (Yes, apply Clapeyron)"
        }
      ],
      "answerSummary": "(1) +ve, Yes; (2) −ve, No; (3) +ve, Yes; (4) +ve, Yes; (5) −ve, No; (6) +ve, Yes",
      "solutionSteps": [
        "Use $\\dfrac{dP}{dT} = \\dfrac{L}{T\\cdot\\Delta V}$, where $T$ is always positive:",
        "(1) Condensation of $\\text{CHCl}_3$ ($\\text{vap} \\to \\text{liq}$): $L = -\\text{ve}$, $\\Delta V = V_{\\text{liq}} - V_{\\text{vap}} = -\\text{ve} \\Rightarrow dP/dT = +\\text{ve}$ (Yes).",
        "(2) Freezing of water ($\\text{water} \\to \\text{ice}$): $L = -\\text{ve}$, $\\Delta V = V_{\\text{ice}} - V_{\\text{water}} = +\\text{ve}$ (water expands on freezing) $\\Rightarrow dP/dT = -\\text{ve}$ (No).",
        "(3) Sublimation of iodine ($s \\to g$): $L = +\\text{ve}$, $\\Delta V = V_{\\text{gas}} - V_{\\text{solid}} = +\\text{ve} \\Rightarrow dP/dT = +\\text{ve}$ (Yes).",
        "(4) Evaporation of water ($l \\to g$): $L = +\\text{ve}$, $\\Delta V = V_{\\text{gas}} - V_{\\text{liq}} = +\\text{ve} \\Rightarrow dP/dT = +\\text{ve}$ (Yes).",
        "(5) Melting of ice ($\\text{ice} \\to \\text{water}$): $L = +\\text{ve}$, $\\Delta V = V_{\\text{water}} - V_{\\text{ice}} = -\\text{ve} \\Rightarrow dP/dT = -\\text{ve}$ (No).",
        "(6) Sublimation of ice ($s \\to g$): $L = +\\text{ve}$, $\\Delta V = V_{\\text{gas}} - V_{\\text{solid}} = +\\text{ve} \\Rightarrow dP/dT = +\\text{ve}$ (Yes)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.1-q14",
      "number": 14,
      "type": "numeric",
      "fundamental": true,
      "fundamentalTag": "Hess law for sublimation enthalpy",
      "prompt": "The molar heats of sublimation and fusion of iodine are $62.3\\ \\text{kJ/mol}$ and $15.3\\ \\text{kJ/mol}$ respectively. Calculate the molar heat of vaporization of liquid iodine.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "field": {
        "label": "Molar heat of vaporization ΔH_vap",
        "unit": "kJ/mol",
        "accepted": [
          47.0
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      },
      "answerSummary": "$\\Delta H_{\\text{vap}} = 47.0\\ \\text{kJ/mol}$",
      "solutionSteps": [
        "Sublimation ($s \\to g$) is equivalent to fusion ($s \\to l$) plus vaporization ($l \\to g$):",
        "$$\\Delta H_{\\text{sub}} = \\Delta H_{\\text{fus}} + \\Delta H_{\\text{vap}} \\Rightarrow \\Delta H_{\\text{vap}} = 62.3 - 15.3 = 47.0\\ \\text{kJ/mol}.$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.1-q15",
      "number": 15,
      "type": "mcq",
      "fundamental": true,
      "fundamentalTag": "IMF vs V.P., B.P. & enthalpy",
      "prompt": "Which of the following characteristics indicates the presence of weak intermolecular forces in a liquid?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "A low heat of vaporization"
        },
        {
          "key": "b",
          "label": "A high critical temperature"
        },
        {
          "key": "c",
          "label": "A low vapour pressure"
        },
        {
          "key": "d",
          "label": "A high boiling point"
        },
        {
          "key": "e",
          "label": "None of these"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) A low heat of vaporization",
      "solutionSteps": [
        "Weak intermolecular forces require less energy to separate molecules into the gas phase, resulting in a low $\\Delta H_{\\text{vap}}$, a high vapour pressure, a low boiling point, and a low critical temperature."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.1-q16",
      "number": 16,
      "type": "mcq",
      "prompt": "A liquid boils when its:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Vapour pressure is exactly $1\\ \\text{atmosphere}$."
        },
        {
          "key": "b",
          "label": "Vapour pressure is equal to the external pressure pushing on it."
        },
        {
          "key": "c",
          "label": "Temperature is equal to $373\\ \\text{K}$."
        },
        {
          "key": "d",
          "label": "Temperature is greater than room temperature."
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) Vapour pressure is equal to the external pressure pushing on it.",
      "solutionSteps": [
        "Boiling occurs at whatever temperature makes $\\text{V.P.} = P_{\\text{ext}}$. It equals $1\\ \\text{atm}$ specifically at the NORMAL boiling point."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.1-q17",
      "number": 17,
      "type": "mcq",
      "prompt": "Which of the following properties indicates the presence of weak intermolecular forces in a liquid?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "A high heat of vaporization"
        },
        {
          "key": "b",
          "label": "A high critical temperature"
        },
        {
          "key": "c",
          "label": "A high vapour pressure"
        },
        {
          "key": "d",
          "label": "A high boiling point"
        },
        {
          "key": "e",
          "label": "None of these"
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) A high vapour pressure",
      "solutionSteps": [
        "Weak intermolecular attractions allow more molecules to escape into the vapour phase easily, producing a high vapour pressure."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.1-q18",
      "number": 18,
      "type": "mcq",
      "prompt": "The normal boiling point of a liquid is:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "The temperature at which vapour pressure equals $760\\ \\text{Torr}$."
        },
        {
          "key": "b",
          "label": "The temperature at which gas molecules have more K.E. than liquid molecules."
        },
        {
          "key": "c",
          "label": "The temperature at which there can be equilibrium between liquid and gas."
        },
        {
          "key": "d",
          "label": "The temperature at which the liquid will usually boil."
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) The temperature at which vapour pressure equals $760\\ \\text{Torr}$.",
      "solutionSteps": [
        "By definition, the normal boiling point is the boiling temperature at standard atmospheric pressure: $1\\ \\text{atm} = 760\\ \\text{Torr}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.1-q19",
      "number": 19,
      "type": "mcq",
      "fundamental": true,
      "fundamentalTag": "V.P. factors & surface area trap",
      "prompt": "Which of the following changes would increase the vapour pressure of a liquid? (1) Increase in temperature (2) Increase in intermolecular forces (3) Increase in surface area of open vessel",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "1 and 2 only"
        },
        {
          "key": "b",
          "label": "1 and 3 only"
        },
        {
          "key": "c",
          "label": "1 only"
        },
        {
          "key": "d",
          "label": "2 only"
        },
        {
          "key": "e",
          "label": "1, 2, and 3"
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) 1 only (Note: original lecture sheet key listed (b) 1 and 3 only, but physically equilibrium V.P. depends on $T$ and IMF only, not surface area)",
      "solutionSteps": [
        "Increasing temperature increases molecular kinetic energy and therefore increases vapour pressure.",
        "Increasing intermolecular forces makes escape harder and lowers vapour pressure.",
        "Increasing surface area speeds up the rate of evaporation, NOT the equilibrium vapour pressure at a fixed temperature. (Exam note: the original lecture sheet key marked option (b) '1 and 3 only' — keep both the physical distinction and that sheet note in mind.)"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.1-q20",
      "number": 20,
      "type": "mcq",
      "fundamental": true,
      "fundamentalTag": "Clausius-Clapeyron equation assumptions",
      "prompt": "Variation of vapour pressure with temperature can be calculated using the Clausius–Clapeyron equation, which assumes that:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Molar latent heat of vaporization is constant within the limited temperature range."
        },
        {
          "key": "b",
          "label": "Vapour follows the ideal gas law."
        },
        {
          "key": "c",
          "label": "Volume in the liquid state is negligible compared with the vapour state."
        },
        {
          "key": "d",
          "label": "All (a), (b), and (c)."
        }
      ],
      "correctOption": "d",
      "answerSummary": "(d) All (a), (b), and (c).",
      "solutionSteps": [
        "All three approximations are explicitly used to go from Clapeyron's differential equation $dP/dT = L/(T\\Delta V)$ to the integrated Clausius–Clapeyron formula."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.1-q21",
      "number": 21,
      "type": "mcq",
      "prompt": "In the Clapeyron equation, $\\dfrac{dP}{dT}$ is always positive except for the fusion (or freezing) of:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Water–ice"
        },
        {
          "key": "b",
          "label": "Dry ice ($\\text{CO}_2$)"
        },
        {
          "key": "c",
          "label": "Solid iodine"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) Water–ice",
      "solutionSteps": [
        "Water expands upon freezing ($V_{\\text{ice}} > V_{\\text{water}}$), giving $\\Delta V < 0$ on melting (with $L > 0$) and $\\Delta V > 0$ on freezing (with $L < 0$), so $dP/dT < 0$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.1-q22",
      "number": 22,
      "type": "mcq",
      "prompt": "Which of the following would be expected to have the highest vapour pressure at room temperature?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Ethanol, $\\text{B.P.} = 78^{\\circ}\\text{C}$"
        },
        {
          "key": "b",
          "label": "Methanol, $\\text{B.P.} = 65^{\\circ}\\text{C}$"
        },
        {
          "key": "c",
          "label": "Water, $\\text{B.P.} = 100^{\\circ}\\text{C}$"
        },
        {
          "key": "d",
          "label": "Acetone, $\\text{B.P.} = 56^{\\circ}\\text{C}$"
        }
      ],
      "correctOption": "d",
      "answerSummary": "(d) Acetone, $\\text{B.P.} = 56^{\\circ}\\text{C}$",
      "solutionSteps": [
        "Because $\\text{B.P.} \\propto 1/\\text{V.P.}$, the liquid with the lowest normal boiling point (acetone, $56^{\\circ}\\text{C}$) is the most volatile and has the highest vapour pressure at room temperature."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.1-q23",
      "number": 23,
      "type": "mcq",
      "prompt": "Which of the following phase changes is (are) endothermic? (1) Condensation (2) Melting (3) Deposition (4) Evaporation",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "1 and 2"
        },
        {
          "key": "b",
          "label": "3 only"
        },
        {
          "key": "c",
          "label": "2 and 3"
        },
        {
          "key": "d",
          "label": "2 and 4"
        },
        {
          "key": "e",
          "label": "All changes"
        }
      ],
      "correctOption": "d",
      "answerSummary": "(d) 2 and 4 (Melting and Evaporation)",
      "solutionSteps": [
        "Melting ($\\text{solid} \\to \\text{liquid}$) and evaporation ($\\text{liquid} \\to \\text{gas}$) require heat absorption to overcome intermolecular forces (endothermic).",
        "Condensation and deposition release heat (exothermic)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.1-q24",
      "number": 24,
      "type": "mcq",
      "prompt": "Which of the following statements is (are) incorrect? (1) When surface area increases, vapour pressure does not increase. (2) At the same $T$, a volatile material has higher V.P. than a non-volatile one. (3) A pure liquid can boil above, below, or at its normal B.P. (4) At the same external $P$, the more volatile liquid has higher B.P. than the less volatile one.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "1 only"
        },
        {
          "key": "b",
          "label": "2 only"
        },
        {
          "key": "c",
          "label": "1 and 2"
        },
        {
          "key": "d",
          "label": "2 and 3"
        },
        {
          "key": "e",
          "label": "4 only (source key: 1 and 4)"
        }
      ],
      "correctOption": "e",
      "answerSummary": "(e) 4 only (Thermodynamically: 1 is correct; 4 is false because more volatile $\\to$ lower B.P.)",
      "solutionSteps": [
        "Statement 4 is clearly false: a more volatile liquid has a higher vapour pressure and therefore reaches $P_{\\text{ext}}$ at a LOWER boiling point than a less volatile liquid.",
        "Statements 2 and 3 are true. Statement 1 is also thermodynamically true because equilibrium vapour pressure does not depend on surface area.",
        "Note: the original lecture sheet marked '1 and 4' as incorrect (option e), treating surface area as raising vapour pressure — which confuses evaporation rate with equilibrium vapour pressure."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.1-q25",
      "number": 25,
      "type": "mcq",
      "fundamental": true,
      "fundamentalTag": "Evaporation cooling vs boiling rules",
      "prompt": "Consider the statements: (1) When evaporation takes place, cooling of the liquid occurs. (2) Evaporation occurs at all temperatures; boiling occurs only at the boiling point. (3) Evaporation is a surface phenomenon. Which are true?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "1 and 2"
        },
        {
          "key": "b",
          "label": "1, 2, and 3"
        },
        {
          "key": "c",
          "label": "2 and 3"
        },
        {
          "key": "d",
          "label": "1 and 3"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) 1, 2, and 3",
      "solutionSteps": [
        "All three statements are true: evaporation removes high-K.E. molecules from the surface (cooling the remaining liquid) and takes place at any temperature, while boiling occurs throughout the liquid only at the boiling point."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.1-q26",
      "number": 26,
      "type": "mcq",
      "prompt": "Which statement best explains why a liquid's rate of evaporation increases when heated?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "The surface area of the liquid increases."
        },
        {
          "key": "b",
          "label": "The potential energy of the liquid increases."
        },
        {
          "key": "c",
          "label": "More surface molecules have the energy required to overcome the attractive forces holding them in the liquid."
        },
        {
          "key": "d",
          "label": "The average kinetic energy of the liquid decreases."
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) More surface molecules have the energy required to overcome the attractive forces holding them in the liquid.",
      "solutionSteps": [
        "Heating raises the average kinetic energy of molecules, so a larger fraction of surface molecules exceed the energy threshold needed to overcome intermolecular attractions and escape."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.1-q27",
      "number": 27,
      "type": "mcq",
      "prompt": "Which substance has the lowest boiling point given their vapour pressures at $50^{\\circ}\\text{C}$?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Heptane ($185\\ \\text{mmHg}$)"
        },
        {
          "key": "b",
          "label": "Nonane ($18.2\\ \\text{mmHg}$)"
        },
        {
          "key": "c",
          "label": "Pentane ($98.2\\ \\text{mmHg}$)"
        },
        {
          "key": "d",
          "label": "Octane ($45.3\\ \\text{mmHg}$)"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) Heptane ($185\\ \\text{mmHg}$) — highest given V.P. among the numbers listed",
      "solutionSteps": [
        "At a fixed temperature ($50^{\\circ}\\text{C}$), boiling point is inversely proportional to vapour pressure ($\\text{B.P.} \\propto 1/\\text{V.P.}$).",
        "Among the four vapour pressure values given in the question, $185\\ \\text{mmHg}$ is the highest, so option (a) corresponds to the lowest boiling point."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.1-q28",
      "number": 28,
      "type": "mcq",
      "fundamental": true,
      "fundamentalTag": "Boiling at constant T & P",
      "prompt": "Boiling occurs at ____ temperature and ____ pressure; the process appears as a point in a ____ diagram.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Constant, constant, phase"
        },
        {
          "key": "b",
          "label": "Variable, constant, phase"
        },
        {
          "key": "c",
          "label": "Constant, variable, phase"
        },
        {
          "key": "d",
          "label": "Variable, variable, phase"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) Constant, constant, phase",
      "solutionSteps": [
        "A pure liquid boils at a fixed (constant) temperature and constant external pressure, which maps to a single point on the liquid–vapour boundary curve of a $P\\text{–}T$ phase diagram."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.1-q29",
      "number": 29,
      "type": "mcq",
      "fundamental": true,
      "fundamentalTag": "Reading V.P.-vs-T curves diagram",
      "prompt": "Based on the figure, the boiling point of ethyl alcohol under an external pressure of $0.0724\\ \\text{atm}$ ($55\\ \\text{torr}$) is approximately:",
      "promptTable": null,
      "diagram": "diagrams/image14.png",
      "diagramCaption": "Vapour pressure vs. temperature curves for diethyl ether, ethyl alcohol, water, and ethylene glycol.",
      "options": [
        {
          "key": "a",
          "label": "$60^{\\circ}\\text{C}$"
        },
        {
          "key": "b",
          "label": "$20^{\\circ}\\text{C}$"
        },
        {
          "key": "c",
          "label": "$70^{\\circ}\\text{C}$"
        },
        {
          "key": "d",
          "label": "$80^{\\circ}\\text{C}$"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) $20^{\\circ}\\text{C}$",
      "solutionSteps": [
        "Convert external pressure to torr: $0.0724\\ \\text{atm} \\times 760\\ \\text{torr/atm} = 55\\ \\text{torr}$.",
        "Follow the horizontal dotted line at $55\\ \\text{torr}$ across until it intersects the orange ethyl alcohol curve; reading down to the temperature axis gives $T \\approx 20^{\\circ}\\text{C}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.1-q30",
      "number": 30,
      "type": "mcq",
      "prompt": "The normal boiling point of acetone is $56.2^{\\circ}\\text{C}$ and $\\Delta H_{\\text{vap}} = 25.5\\ \\text{kJ/mol}$. At what temperature does acetone have a vapour pressure of $375\\ \\text{mmHg}$?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$28.31^{\\circ}\\text{C}$"
        },
        {
          "key": "b",
          "label": "$13.51^{\\circ}\\text{C}$"
        },
        {
          "key": "c",
          "label": "$23.91^{\\circ}\\text{C}$"
        },
        {
          "key": "d",
          "label": "$33.11^{\\circ}\\text{C}$"
        }
      ],
      "correctOption": "d",
      "answerSummary": "(d) $33.11^{\\circ}\\text{C}$",
      "solutionSteps": [
        "Given: $P_2 = 760\\ \\text{mmHg}$ at $T_2 = 56.2 + 273 = 329.2\\ \\text{K}$; $P_1 = 375\\ \\text{mmHg}$; $\\Delta H_{\\text{vap}} = 25{,}500\\ \\text{J/mol}$.",
        "$$\\ln\\left(\\frac{760}{375}\\right) = \\left(\\frac{25{,}500}{8.314}\\right)\\left(\\frac{1}{T_1} - \\frac{1}{329.2}\\right)$$",
        "$$0.7064 = 3{,}067.1\\left(\\frac{1}{T_1} - 0.003038\\right) \\Rightarrow T_1 \\approx 306.0\\text{–}306.1\\ \\text{K} \\approx 33.11^{\\circ}\\text{C}.$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.1-q31",
      "number": 31,
      "type": "multipart",
      "prompt": "Additional Clausius–Clapeyron Practice (solve all 6):\n(1) $\\text{Br}_2$ has V.P. $100\\ \\text{torr}$ at $9.30^{\\circ}\\text{C}$, $\\Delta H_{\\text{vap}} = 30.91\\ \\text{kJ/mol}$ $\\to$ find n.B.P. (in $^{\\circ}\\text{C}$).\n(2) Water has $\\Delta H_{\\text{vap}} = 44.01\\ \\text{kJ/mol}$, $\\text{n.B.P.} = 100^{\\circ}\\text{C}$ $\\to$ find atmospheric pressure in Denver where $\\text{B.P.} = 97.10^{\\circ}\\text{C}$ (in mmHg).\n(3) Methanol $\\text{n.B.P.} = 64.7^{\\circ}\\text{C}$, $\\Delta H_{\\text{vap}} = 35.3\\ \\text{kJ/mol}$ $\\to$ find B.P. at $478\\ \\text{mmHg}$ (in $^{\\circ}\\text{C}$).\n(4) Benzene $\\text{V.P.} = 40.1\\ \\text{mmHg}$ at $7.6^{\\circ}\\text{C}$, $\\Delta H_{\\text{vap}} = 31.0\\ \\text{kJ/mol}$ $\\to$ find V.P. at $60.6^{\\circ}\\text{C}$ (in mmHg).\n(5) Liquid $\\text{V.P.} = 6.91\\ \\text{mmHg}$ at $0^{\\circ}\\text{C}$, $\\text{n.B.P.} = 105^{\\circ}\\text{C}$ $\\to$ find $\\Delta H_{\\text{vap}}$ (in kJ/mol).\n(6) Trichloromethane $\\text{V.P.} = 40\\ \\text{torr}$ at $-7.1^{\\circ}\\text{C}$, $\\Delta H_{\\text{vap}} = 29.2\\ \\text{kJ/mol}$ $\\to$ find n.B.P. (in $^{\\circ}\\text{C}$).",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "fields": [
        {
          "id": "p1",
          "label": "(1) Br₂ normal B.P.",
          "unit": "°C",
          "inputType": "numeric",
          "accepted": [
            60.7,
            58.9
          ],
          "tolerance": 0.02
        },
        {
          "id": "p2",
          "label": "(2) Denver atmospheric pressure",
          "unit": "mmHg",
          "inputType": "numeric",
          "accepted": [
            680.0,
            685.6
          ],
          "tolerance": 0.02
        },
        {
          "id": "p3",
          "label": "(3) Methanol B.P. at 478 mmHg",
          "unit": "°C",
          "inputType": "numeric",
          "accepted": [
            52.7
          ],
          "tolerance": 0.02
        },
        {
          "id": "p4",
          "label": "(4) Benzene V.P. at 60.6 °C",
          "unit": "mmHg",
          "inputType": "numeric",
          "accepted": [
            331.1,
            397.7
          ],
          "tolerance": 0.02
        },
        {
          "id": "p5",
          "label": "(5) Liquid ΔH_vap",
          "unit": "kJ/mol",
          "inputType": "numeric",
          "accepted": [
            38.4,
            38.39
          ],
          "tolerance": 0.02
        },
        {
          "id": "p6",
          "label": "(6) Trichloromethane normal B.P.",
          "unit": "°C",
          "inputType": "numeric",
          "accepted": [
            69.2,
            61.5
          ],
          "tolerance": 0.02
        }
      ],
      "answerSummary": "(1) $60.7^{\\circ}\\text{C}$ (workbook key: $58.9^{\\circ}\\text{C}$); (2) $680.0\\ \\text{mmHg}$ (workbook key: $685.6\\ \\text{mmHg}$); (3) $52.7^{\\circ}\\text{C}$; (4) $331.1\\ \\text{mmHg}$ (workbook key: $397.7\\ \\text{mmHg}$); (5) $38.4\\ \\text{kJ/mol}$; (6) $69.2^{\\circ}\\text{C}$ (workbook key: $61.5^{\\circ}\\text{C}$)",
      "solutionSteps": [
        "(1) $\\ln\\left(\\dfrac{760}{100}\\right) = \\left(\\dfrac{30{,}910}{8.314}\\right)\\left(\\dfrac{1}{282.3} - \\dfrac{1}{T_2}\\right) \\Rightarrow T_2 = 333.7\\ \\text{K}$ ($60.7^{\\circ}\\text{C}$; workbook key prints $58.9^{\\circ}\\text{C}$ — both are accepted).",
        "(2) $\\ln\\left(\\dfrac{760}{P_1}\\right) = \\left(\\dfrac{44{,}010}{8.314}\\right)\\left(\\dfrac{1}{370.1} - \\dfrac{1}{373}\\right) \\Rightarrow P_1 = 680.0\\ \\text{mmHg}$ (using $40.7\\ \\text{kJ/mol}$ gives the workbook key $685.6\\ \\text{mmHg}$ / $0.902\\ \\text{atm}$ — both are accepted).",
        "(3) $\\ln\\left(\\dfrac{760}{478}\\right) = \\left(\\dfrac{35{,}300}{8.314}\\right)\\left(\\dfrac{1}{T_1} - \\dfrac{1}{337.7}\\right) \\Rightarrow T_1 = 325.7\\ \\text{K} = 52.7^{\\circ}\\text{C}$.",
        "(4) $\\ln\\left(\\dfrac{P_2}{40.1}\\right) = \\left(\\dfrac{31{,}000}{8.314}\\right)\\left(\\dfrac{1}{280.6} - \\dfrac{1}{333.6}\\right) \\Rightarrow P_2 = 331.1\\ \\text{mmHg}$ (workbook key prints $397.7\\ \\text{mmHg}$ — both are accepted).",
        "(5) $\\ln\\left(\\dfrac{760}{6.91}\\right) = \\left(\\dfrac{\\Delta H}{8.314}\\right)\\left(\\dfrac{1}{273} - \\dfrac{1}{378}\\right) \\Rightarrow \\Delta H = 38{,}406\\ \\text{J/mol} \\approx 38.4\\ \\text{kJ/mol}$.",
        "(6) $\\ln\\left(\\dfrac{760}{40}\\right) = \\left(\\dfrac{29{,}200}{8.314}\\right)\\left(\\dfrac{1}{265.9} - \\dfrac{1}{T_2}\\right) \\Rightarrow T_2 = 342.2\\ \\text{K}$ ($69.2^{\\circ}\\text{C}$; workbook key prints $61.5^{\\circ}\\text{C}$ — both are accepted)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.1-q32",
      "number": 32,
      "type": "mcq",
      "fundamental": true,
      "fundamentalTag": "Deposition heat & sign convention",
      "prompt": "The enthalpy of sublimation of $\\text{CO}_2$ is $26.1\\ \\text{kJ/mol}$. How much heat energy is produced by the deposition of $8.3\\ \\text{kg}$ of $\\text{CO}_2$? ($\\text{C} = 12$, $\\text{O} = 16$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$+4.92 \\times 10^3\\ \\text{kJ}$"
        },
        {
          "key": "b",
          "label": "$+2.94 \\times 10^3\\ \\text{kJ}$"
        },
        {
          "key": "c",
          "label": "$-4.92 \\times 10^3\\ \\text{kJ}$"
        },
        {
          "key": "d",
          "label": "$-2.94 \\times 10^3\\ \\text{kJ}$"
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) $-4.92 \\times 10^3\\ \\text{kJ}$",
      "solutionSteps": [
        "Molar mass of $\\text{CO}_2 = 12 + 2(16) = 44\\ \\text{g/mol}$, and $8.3\\ \\text{kg} = 8{,}300\\ \\text{g}$:",
        "$$n(\\text{CO}_2) = \\frac{8{,}300}{44} = 188.64\\ \\text{mol}.$$",
        "Deposition ($g \\to s$) is the reverse of sublimation and is exothermic ($q < 0$): $$q = -188.64 \\times 26.1 = -4{,}923\\ \\text{kJ} \\approx -4.92 \\times 10^3\\ \\text{kJ}.$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.1-q33",
      "number": 33,
      "type": "numeric",
      "prompt": "$90\\ \\text{g}$ of $\\text{H}_2\\text{O}$ has a vapour pressure of $0.037\\ \\text{atm}$ at $25^{\\circ}\\text{C}$ and $1\\ \\text{atm}$ at $100^{\\circ}\\text{C}$. Calculate the total enthalpy change $\\Delta H$ for vaporizing all $90\\ \\text{g}$. ($\\text{H} = 1$, $\\text{O} = 16$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "field": {
        "label": "Total enthalpy change ΔH for 90 g H₂O",
        "unit": "kJ",
        "accepted": [
          202.9,
          202.89,
          203.11
        ],
        "tolerance": 0.02,
        "absTolerance": null,
        "ignoreSign": false,
        "signNote": ""
      },
      "answerSummary": "$\\Delta H \\approx 202.9\\ \\text{kJ}$ ($202{,}887\\ \\text{J}$)",
      "solutionSteps": [
        "Moles of water: $$n = \\frac{90}{18} = 5\\ \\text{mol}.$$ Temperatures: $T_1 = 298\\ \\text{K}$, $T_2 = 373\\ \\text{K}$.",
        "Using the $n$-mole form of Clausius–Clapeyron (or multiplying molar $\\Delta H_{\\text{vap}} = 40.58\\ \\text{kJ/mol}$ by $5\\ \\text{mol}$):",
        "$$\\log\\left(\\frac{1}{0.037}\\right) = \\left[\\frac{\\Delta H_{\\text{total}}}{2.3 \\times 5 \\times 8.314}\\right]\\left[\\frac{373 - 298}{298 \\times 373}\\right]$$",
        "$$\\Delta H_{\\text{total}} = 202{,}887\\ \\text{J} \\approx 202.9\\ \\text{kJ}.$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.1-q34",
      "number": 34,
      "type": "mcq",
      "prompt": "What is the heat of vaporization (in $\\text{kJ/mol}$) if it takes $3{,}452\\text{ J}$ of heat to completely vaporize $2.68\\text{ mol}$ of a liquid at its boiling point?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$1{,}288$"
        },
        {
          "key": "b",
          "label": "$1.29$"
        },
        {
          "key": "c",
          "label": "$0.776$"
        },
        {
          "key": "d",
          "label": "$12.2$"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) $1.29\\text{ kJ/mol}$",
      "solutionSteps": [
        "Source: Final Revision 1 22_23.pdf (p. 15, Q25) & Ch5 Part 2 PDF (p. 42, #28). (Note: the revision PDF circled A by forgetting to convert J to kJ.)",
        "$\\Delta H_{\\text{vap}} = \\frac{3{,}452\\text{ J}}{2.68\\text{ mol}} = 1{,}288\\text{ J/mol} = 1.29\\text{ kJ/mol}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.1-q35",
      "number": 35,
      "type": "multipart",
      "prompt": "The molar heat of fusion of benzene ($\\text{C}_6\\text{H}_6$) is $9.92\\ \\text{kJ/mol}$, and its molar heat of vaporization is $30.7\\ \\text{kJ/mol}$. Calculate:\n(a) The amount of heat involved in melting $8.25\\ \\text{g}$ of benzene at its normal melting point.\n(b) The amount of heat involved in condensing $8.25\\ \\text{g}$ of benzene at its normal boiling point.\n($\\text{C} = 12$, $\\text{H} = 1$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "fields": [
        {
          "id": "melt",
          "label": "(a) Heat for melting",
          "unit": "kJ",
          "inputType": "numeric",
          "accepted": [
            1.05,
            1.049
          ],
          "tolerance": 0.02
        },
        {
          "id": "condense",
          "label": "(b) Heat for condensation",
          "unit": "kJ",
          "inputType": "numeric",
          "accepted": [
            -3.25,
            -3.247
          ],
          "tolerance": 0.02,
          "ignoreSign": true,
          "signNote": "Condensation releases heat ($q = -3.25\\text{ kJ}$); $+3.25\\text{ kJ}$ is also accepted as the magnitude released."
        }
      ],
      "answerSummary": "(a) $+1.05\\ \\text{kJ}$ absorbed; (b) $-3.25\\ \\text{kJ}$ ($3.25\\ \\text{kJ}$ released)",
      "solutionSteps": [
        "Molar mass of benzene ($\\text{C}_6\\text{H}_6$): $M = 6(12) + 6(1) = 78\\ \\text{g/mol}$.",
        "Number of moles: $n = \\frac{8.25}{78} = 0.1058\\ \\text{mol}$.",
        "(a) Melting is endothermic: $q_{\\text{melt}} = +n \\cdot \\Delta H_{\\text{fus}} = 0.1058 \\times 9.92 = +1.05\\ \\text{kJ}$.",
        "(b) Condensation is the reverse of vaporization (exothermic, $\\Delta H_{\\text{cond}} = -\\Delta H_{\\text{vap}}$): $q_{\\text{cond}} = -0.1058 \\times 30.7 = -3.25\\ \\text{kJ}$ ($3.25\\ \\text{kJ}$ released)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    }
  ]
};

window.CHEM_DATA.lessons["2.2"] = {
  "id": "2.2",
  "chapter": 2,
  "chapterTitle": "Liquid State & Phase Diagrams",
  "title": "Phase Diagrams",
  "shortTitle": "Phase Diagrams",
  "questionCount": 20,
  "explanation": {
    "overview": "A phase diagram is a pressure–temperature ($P\\text{–}T$) map that tells you at a glance whether a pure substance exists as a solid, liquid, or gas under any condition. In this lesson you will combine the three equilibrium curves, use the density rule to predict how pressure shifts the melting point, compare $\\text{H}_2\\text{O}$, $\\text{I}_2$, and $\\text{CO}_2$, and interpret multi-triple-point systems like helium and carbon.",
    "readingTime": "8 min",
    "sections": [
      {
        "type": "prose",
        "heading": "Building a Phase Diagram from Three Curves",
        "paragraphs": [
          "Every single-component phase diagram is assembled by joining three individual two-phase equilibrium curves on one $P\\text{–}T$ plot:",
          "1. Vapour Pressure Curve ($\\text{liquid} \\rightleftharpoons \\text{gas}$): separates liquid (above/left) from gas (below/right). Its intersection with $P = 1\\ \\text{atm}$ gives the normal boiling point, and the curve terminates at the Critical Point ($T_c, P_c$) — the highest temperature at which a gas can be liquefied by pressure alone.",
          "2. Freezing / Melting Point Curve ($\\text{solid} \\rightleftharpoons \\text{liquid}$): separates solid (left) from liquid (right). Its intersection with $1\\ \\text{atm}$ gives the normal freezing/melting point (freezing point = melting point).",
          "3. Sublimation Point Curve ($\\text{solid} \\rightleftharpoons \\text{gas}$): separates solid (above) from gas (below) at low pressures. If $1\\ \\text{atm}$ crosses this curve instead of the fusion curve (as in $\\text{CO}_2$), that intersection is the normal sublimation point."
        ]
      },
      {
        "type": "diagram",
        "src": "diagrams/image15.png",
        "caption": "The three individual two-phase equilibrium curves (vapour pressure, freezing/melting, and sublimation) that combine to form a complete phase diagram."
      },
      {
        "type": "list",
        "heading": "Anatomy of a Complete P–T Phase Diagram",
        "items": [
          "Areas (regions): represent conditions where ONE single phase exists (solid, liquid, or gas).",
          "Boundary curves (lines): represent conditions where TWO phases coexist in dynamic equilibrium.",
          "Triple Point (Point A): ONE unique condition of pressure and temperature where THREE phases coexist in equilibrium simultaneously.",
          "Normal Freezing Point (Point B) & Normal Boiling Point (Point C): read by drawing a horizontal line across $P = 1\\ \\text{atm}$ ($760\\ \\text{mmHg}$) and dropping vertical lines from the S–L and L–G intersections.",
          "Critical Point (Point D): upper end of the liquid–vapour curve at $(T_c, P_c)$. Beyond $T_c$, liquid and gas become indistinguishable and pressure alone cannot condense the gas into a liquid."
        ]
      },
      {
        "type": "diagram",
        "src": "diagrams/image16.png",
        "caption": "General P–T phase diagram highlighting Triple Point (A), normal freezing point (B), normal boiling point (C), and Critical Point (D)."
      },
      {
        "type": "prose",
        "heading": "The Freezing-Point Curve Rule & Slope Comparison",
        "paragraphs": [
          "Golden Rule: increasing the pressure above the triple point always tends to shift matter into the MORE DENSE phase.",
          "For almost all substances (like $\\text{CO}_2$ and $\\text{Kr}$), the solid is denser than the liquid ($d_{\\text{solid}} > d_{\\text{liquid}}$), so compressing the substance favours the solid phase. That pushes the freezing curve to slant RIGHT ($dP/dT > 0$): higher pressure raises the freezing point, and compressing the solid keeps it solid.",
          "Water ($\\text{H}_2\\text{O}$) is the famous exception: open hydrogen-bonded ice is LESS dense than liquid water ($d_{\\text{liquid}} > d_{\\text{solid}}$). Compressing ice shifts it into the denser liquid phase — so the freezing curve slants LEFT ($dP/dT < 0$), raising pressure LOWERS the freezing point, and compressing solid ice melts it.",
          "Course convention for Iodine ($\\text{I}_2$): in this course's lecture notes, iodine is modeled with $d_{\\text{liquid}} \\approx d_{\\text{solid}}$, giving a vertical (upward) solid–liquid line where $\\text{F.P.} = \\text{T.P.}$"
        ]
      },
      {
        "type": "table",
        "heading": "Solid–Liquid Curve Slope Comparison: H₂O vs. I₂ vs. CO₂",
        "headers": [
          "Substance",
          "Curve Slant & dP/dT",
          "Density Relation",
          "F.P. vs. Triple Point",
          "Increasing Pressure Effect"
        ],
        "rows": [
          [
            "H₂O (Water / Ice)",
            "Slants LEFT (dP/dT < 0)",
            "d(liquid) > d(solid)  [V_liq < V_sol]",
            "n.F.P. (0 °C) < T.P. (0.0075 °C)",
            "F.P. decreases; solid ice melts to liquid"
          ],
          [
            "I₂ (Iodine — course convention)",
            "Vertical / Upward (dP/dT → ∞)",
            "d(liquid) ≈ d(solid)",
            "F.P. = T.P.",
            "F.P. virtually unchanged"
          ],
          [
            "CO₂ (Dry Ice) & normal substances",
            "Slants RIGHT (dP/dT > 0)",
            "d(solid) > d(liquid)  [V_sol < V_liq]",
            "F.P. > T.P.",
            "F.P. increases; solid stays solid"
          ]
        ]
      },
      {
        "type": "diagram",
        "src": "diagrams/image17.png",
        "caption": "Comparison of solid–liquid boundary slopes for H₂O (left), I₂ (vertical/upward), and CO₂ (right)."
      },
      {
        "type": "table",
        "heading": "Head-to-Head Comparison: H₂O vs. CO₂ Phase Diagrams",
        "headers": [
          "Property",
          "H₂O Phase Diagram (Ice)",
          "CO₂ Phase Diagram (Dry Ice)"
        ],
        "rows": [
          [
            "Triple Point",
            "(0.00611 atm, 0.0075 °C)",
            "(5.1 atm, −57 °C)"
          ],
          [
            "Phases accessible at 1 atm",
            "Solid, Liquid, and Gas (depends on T)",
            "Solid and Gas ONLY (1 atm < 5.1 atm)"
          ],
          [
            "Normal transition points",
            "n.F.P. = 0 °C; n.B.P. = 100 °C",
            "Normal sublimation point = −78 °C"
          ],
          [
            "Freezing curve slant",
            "Slants LEFT (dP/dT = −ve)",
            "Slants RIGHT (dP/dT = +ve)"
          ],
          [
            "Effect of increasing P",
            "F.P. decreases; solid melts to liquid",
            "F.P. increases; solid remains solid"
          ],
          [
            "Density & Volume",
            "d(liquid) > d(solid)  [V_liq < V_sol]",
            "d(solid) > d(liquid)  [V_liq > V_sol]"
          ]
        ]
      },
      {
        "type": "diagram",
        "src": "diagrams/image18.png",
        "caption": "Side-by-side comparison of the H₂O and CO₂ phase diagrams showing why water melts at 1 atm while dry ice sublimes."
      },
      {
        "type": "prose",
        "heading": "Multi-Triple-Point Systems (Helium & Carbon)",
        "paragraphs": [
          "Substances with more than one solid allotrope (like Carbon: graphite and diamond) or two distinct liquid phases (like Helium: He I and superfluid He II) display TWO triple points on their phase diagram.",
          "Always distinguish PHASES from STATES at these triple points! A triple point always has 3 phases in equilibrium, but not necessarily 3 different states of matter. For example, at Carbon's high-pressure triple point (Graphite + Diamond + Liquid), there are 3 phases but only 2 states (solid and liquid). Likewise, both triple points of Helium involve He I and He II (two liquid phases), so each has 3 phases and 2 states.",
          "Finally, check whether a solid phase shares a boundary with the vapour region: neither solid Helium nor Diamond touches the vapour region, which is why neither can sublime directly to gas."
        ]
      },
      {
        "type": "traps",
        "heading": "Common Exam Traps",
        "items": [
          {
            "title": "Assuming every substance melts at 1 atm",
            "detail": "Always compare $1\\ \\text{atm}$ against the triple point pressure $P_{\\text{T.P.}}$. If $1\\ \\text{atm} < P_{\\text{T.P.}}$ (as in $\\text{CO}_2$, where $P_{\\text{T.P.}} = 5.1\\ \\text{atm}$), the liquid phase cannot exist at $1\\ \\text{atm}$ and the solid sublimes directly to gas."
          },
          {
            "title": "Guessing the S–L slope instead of checking T_n.F.P. vs T_T.P.",
            "detail": "Even if density isn't stated explicitly, compare the normal freezing/melting temperature with the triple point temperature: if $T_{\\text{n.F.P.}} > T_{\\text{T.P.}}$ (like $\\text{Kr}$: $-157^{\\circ}\\text{C} > -169^{\\circ}\\text{C}$), the line MUST slant right ($d_{\\text{solid}} > d_{\\text{liquid}}$). If $T_{\\text{n.F.P.}} < T_{\\text{T.P.}}$ (like water: $0^{\\circ}\\text{C} < 0.01^{\\circ}\\text{C}$), it slants left."
          },
          {
            "title": "Confusing number of phases with number of states",
            "detail": "Two solid forms (graphite + diamond) or two liquids (He I + He II) are TWO phases but only ONE state of matter."
          },
          {
            "title": "Forgetting the Critical Temperature ceiling",
            "detail": "Above $T_c$, raising pressure never produces a conventional liquid phase — the substance stays a gas / supercritical fluid."
          }
        ]
      },
      {
        "type": "example",
        "title": "Predicting Density & Slope from Triple Point and Normal Melting Point",
        "given": "Krypton ($\\text{Kr}$) has Triple Point $(-169^{\\circ}\\text{C},\\ 0.175\\ \\text{atm})$, n.M.P. $= -157^{\\circ}\\text{C}$, n.B.P. $= -152^{\\circ}\\text{C}$, and Critical Point $(-63^{\\circ}\\text{C},\\ 54.2\\ \\text{atm})$.",
        "steps": [
          "Compare melting point at $1\\ \\text{atm}$ ($-157^{\\circ}\\text{C}$) to the triple point at $0.175\\ \\text{atm}$ ($-169^{\\circ}\\text{C}$): raising $P$ from $0.175\\ \\text{atm}$ to $1\\ \\text{atm}$ raises the melting temperature from $-169^{\\circ}\\text{C}$ to $-157^{\\circ}\\text{C}$.",
          "Therefore the solid–liquid curve slants to the RIGHT ($dP/dT > 0$).",
          "Because higher pressure favours the denser phase and keeps $\\text{Kr}$ solid, solid $\\text{Kr}$ is denser than liquid $\\text{Kr}$ ($d_{\\text{solid}} > d_{\\text{liquid}}$).",
          "Since $1\\ \\text{atm} > 0.175\\ \\text{atm}$ (above the triple point), heating $\\text{Kr}$ at $1\\ \\text{atm}$ passes through solid $\\to$ liquid $\\to$ gas."
        ],
        "answer": "d(solid) > d(liquid); curve slants right; higher P raises F.P. and keeps solid Kr solid; all 3 states exist at 1 atm."
      },
      {
        "type": "example",
        "title": "Tracing Isobaric Heating vs. Isothermal Compression on a Phase Diagram",
        "given": "On the $\\text{CO}_2$ diagram ($\\text{T.P.} = 5.1\\ \\text{atm}, -57^{\\circ}\\text{C}$), find the phase changes when: (a) heating from $-100^{\\circ}\\text{C}$ to $20^{\\circ}\\text{C}$ at constant $P = 6\\ \\text{atm}$; (b) heating from $-110^{\\circ}\\text{C}$ to $10^{\\circ}\\text{C}$ at constant $P = 4\\ \\text{atm}$.",
        "steps": [
          "(a) Since $6\\ \\text{atm} > 5.1\\ \\text{atm}$ (above triple point pressure), moving horizontally from $-100^{\\circ}\\text{C}$ to $20^{\\circ}\\text{C}$ crosses BOTH the solid–liquid curve and the liquid–vapour curve: $\\text{Solid} \\to \\text{Liquid} \\to \\text{Gas}$.",
          "(b) Since $4\\ \\text{atm} < 5.1\\ \\text{atm}$ (below triple point pressure), moving horizontally crosses ONLY the sublimation curve: $\\text{Solid} \\to \\text{Gas}$ (sublimation)."
        ],
        "answer": "(a) Solid → Liquid → Gas; (b) Solid → Gas (sublimation)"
      }
    ]
  },
  "questions": [
    {
      "id": "2.2-q1",
      "number": 1,
      "type": "selfcheck",
      "fundamental": true,
      "fundamentalTag": "CO₂-type phase diagram & paths",
      "prompt": "Draw the phase diagram of substance Z and locate: Triple Point ($5.1\\ \\text{atm}$, $-57^{\\circ}\\text{C}$), Critical Point ($73\\ \\text{atm}$, $31^{\\circ}\\text{C}$), $d(\\text{solid}) > d(\\text{liquid})$. Then predict:\n(1) Does the freezing point curve slant left, right, or upward? Why?\n(2) Effect of increasing pressure on freezing point?\n(3) Effect of increasing pressure on solid Z?\n(4) What states can Z exist in by increasing $T$ at $1\\ \\text{atm}$?\n(5) Phase changes for: (i) ($-110^{\\circ}\\text{C}$, $4\\ \\text{atm}$) $\\to$ ($10^{\\circ}\\text{C}$, $4\\ \\text{atm}$); (ii) ($0^{\\circ}\\text{C}$, $2\\ \\text{atm}$) $\\to$ ($0^{\\circ}\\text{C}$, $6\\ \\text{atm}$); (iii) ($-100^{\\circ}\\text{C}$, $7\\ \\text{atm}$) $\\to$ ($30^{\\circ}\\text{C}$, $7\\ \\text{atm}$).",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "selfCheckHint": "Sketch P vs T with T.P. at (5.1 atm, −57 °C), C.P. at (73 atm, 31 °C), and a right-slanting S–L curve (since d_solid > d_liquid). Draw the 1 atm line below 5.1 atm and trace paths (i), (ii), and (iii) before revealing.",
      "answerSummary": "(1) Right; (2) Increases; (3) Remains solid; (4) Solid & gas; (5) (i) $S \\to G$, (ii) $G \\to L$, (iii) $S \\to L \\to G$",
      "solutionSteps": [
        "(1) Slants to the right because $d(\\text{solid}) > d(\\text{liquid})$ and $T_{\\text{T.P.}} < T_{\\text{F.P.}}$.",
        "(2) As pressure increases, the freezing point increases.",
        "(3) As pressure increases, solid Z remains solid (higher pressure favours the denser solid phase).",
        "(4) At $1\\ \\text{atm}$ (below $P_{\\text{T.P.}} = 5.1\\ \\text{atm}$), Z exists only as solid and gas as temperature increases.",
        "(5) (i) At constant $4\\ \\text{atm} < 5.1\\ \\text{atm}$: Solid $\\to$ Gas (sublimation). (ii) Vertical compression at $0^{\\circ}\\text{C}$ from $2\\ \\text{atm}$ to $6\\ \\text{atm}$: Gas $\\to$ Liquid (condensation, read from the course sketch). (iii) At constant $7\\ \\text{atm} > 5.1\\ \\text{atm}$: Solid $\\to$ Liquid $\\to$ Gas."
      ],
      "solutionTable": null,
      "solutionDiagram": "diagrams/image19.png",
      "solutionDiagramCaption": "Solution phase diagram for Question 1 (substance Z / CO₂-type) with all three transformation paths."
    },
    {
      "id": "2.2-q2",
      "number": 2,
      "type": "selfcheck",
      "prompt": "Draw a phase diagram for $\\text{Kr}$: Triple Point ($-169^{\\circ}\\text{C}$, $0.175\\ \\text{atm}$), n.B.P. ($-152^{\\circ}\\text{C}$), n.M.P. ($-157^{\\circ}\\text{C}$), Critical Point ($-63^{\\circ}\\text{C}$, $54.2\\ \\text{atm}$). Predict:\n(1) Which is denser, liquid or solid? Why?\n(2) Freezing curve slant? Why?\n(3) Effect of increasing $P$ on F.P.?\n(4) Effect of increasing $P$ on solid $\\text{Kr}$?\n(5) States by increasing $T$ at $1\\ \\text{atm}$?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "selfCheckHint": "Plot T.P. at (−169 °C, 0.175 atm) and the 1 atm intersections at −157 °C (n.M.P.) and −152 °C (n.B.P.). Notice −157 °C > −169 °C to determine the slope!",
      "answerSummary": "(1) Solid; (2) Right; (3) Increases; (4) Remains solid; (5) Solid, liquid, gas",
      "solutionSteps": [
        "(1) $d(\\text{solid}) > d(\\text{liquid})$, because $T_{\\text{T.P.}} (-169^{\\circ}\\text{C}) < T_{\\text{n.M.P.}} (-157^{\\circ}\\text{C})$ — raising pressure above T.P. shifts matter into the denser solid phase.",
        "(2) The freezing curve slants to the right because $d(\\text{solid}) > d(\\text{liquid})$ and $\\text{T.P.} < \\text{F.P.}$",
        "(3) As pressure increases, the freezing point increases.",
        "(4) Solid $\\text{Kr}$ remains solid under higher pressure.",
        "(5) Because $1\\ \\text{atm} > 0.175\\ \\text{atm}$, $\\text{Kr}$ exists as solid, liquid, and gas as temperature increases at $1\\ \\text{atm}$."
      ],
      "solutionTable": null,
      "solutionDiagram": "diagrams/image20.png",
      "solutionDiagramCaption": "Solution phase diagram for Question 2 (Krypton)."
    },
    {
      "id": "2.2-q3",
      "number": 3,
      "type": "selfcheck",
      "fundamental": true,
      "fundamentalTag": "H₂O-type left-slanting phase diagram",
      "prompt": "Draw the phase diagram of Z: Triple Point ($0.00611\\ \\text{atm}$, $0.01^{\\circ}\\text{C}$), n.B.P. ($100^{\\circ}\\text{C}$), n.F.P. ($0^{\\circ}\\text{C}$), Critical Point ($218\\ \\text{atm}$, $374^{\\circ}\\text{C}$). Predict:\n(1) Which is denser, liquid or solid? Why?\n(2) Slant of F.P. curve? Why?\n(3) Effect of increasing $P$ on F.P.?\n(4) Effect of increasing $P$ on solid Z?\n(5) States at $1\\ \\text{atm}$?\n(6) Effect of increasing $P$ at constant $T = 0^{\\circ}\\text{C}$?\n(7) Effect of increasing $T$ at constant $P = 1\\ \\text{atm}$?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "selfCheckHint": "Notice n.F.P. (0 °C) is slightly to the LEFT of T.P. (0.01 °C) — this is water! Draw a vertical arrow up at T = 0 °C for (6) and a horizontal arrow right at P = 1 atm for (7).",
      "answerSummary": "(1) Liquid; (2) Left; (3) Decreases; (4) Melts to liquid; (5) S, L, G; (6) $G \\to S \\to L$; (7) $S \\to L \\to G$",
      "solutionSteps": [
        "(1) $d(\\text{liquid}) > d(\\text{solid})$, because $T_{\\text{T.P.}} (0.01^{\\circ}\\text{C}) > T_{\\text{n.F.P.}} (0^{\\circ}\\text{C})$.",
        "(2) The freezing point curve slants to the left because $d(\\text{liquid}) > d(\\text{solid})$.",
        "(3) Increasing pressure decreases the freezing point.",
        "(4) Increasing pressure converts solid Z into liquid Z (melts it).",
        "(5) Solid, liquid, and gas all exist at $1\\ \\text{atm}$ (depends on temperature).",
        "(6) At constant $T = 0^{\\circ}\\text{C}$, increasing pressure moves vertically upward: $\\text{Gas} \\to \\text{Gas} \\rightleftharpoons \\text{Solid} \\to \\text{Solid} \\to \\text{Solid} \\rightleftharpoons \\text{Liquid} \\to \\text{Liquid}$ ($G \\to S \\to L$).",
        "(7) At constant $P = 1\\ \\text{atm}$, increasing temperature moves horizontally right: $\\text{Solid} \\to \\text{Solid} \\rightleftharpoons \\text{Liquid} \\to \\text{Liquid} \\to \\text{Liquid} \\rightleftharpoons \\text{Gas} \\to \\text{Gas}$ ($S \\to L \\to G$)."
      ],
      "solutionTable": null,
      "solutionDiagram": "diagrams/image22.png",
      "solutionDiagramCaption": "Solution phase diagram for Question 3 (H₂O-type) with constant-T (path 6) and constant-P (path 7) arrows."
    },
    {
      "id": "2.2-q4",
      "number": 4,
      "type": "selfcheck",
      "prompt": "Helium has two liquid phases, He I and He II, as shown. Answer:\n(a) Maximum $T$ at which He II can exist?\n(b) Minimum $P$ at which solid helium can exist?\n(c) Normal boiling point of He I?\n(d) Can solid helium sublime?\n(e) How many triple points are there?\n(f) Phases and states at each triple point?\n(g) What is the name of the upper endpoint of the liquid He I–vapour curve (point Z), and how many phases and states exist there?\n(h) How can you obtain solid helium from liquid helium I?",
      "promptTable": null,
      "diagram": "diagrams/image21.png",
      "diagramCaption": "Phase diagram of Helium showing Solid, Liquid He I, Liquid He II, and Vapour regions.",
      "selfCheckHint": "Read the temperature and pressure axes carefully, check whether the Solid region borders Vapour, and remember to count BOTH phases and states at each triple point!",
      "answerSummary": "(a) $2.5\\ \\text{K}$; (b) $10\\ \\text{atm}$; (c) $5\\ \\text{K}$; (d) No; (e) Two; (f) Both have 3 phases, 2 states; (g) Critical point (liquid & gas merge into 1 supercritical fluid phase/state); (h) Increase pressure",
      "solutionSteps": [
        "(a) Maximum temperature of He II $\\approx 2.2\\text{–}2.5\\ \\text{K}$ (course diagram reads $2.5\\ \\text{K}$).",
        "(b) Minimum pressure for solid helium $\\approx 10\\ \\text{atm}$ on the schematic diagram scale (experimental helium is $\\approx 25\\ \\text{atm}$).",
        "(c) Normal boiling point of He I (at $P = 1\\ \\text{atm}$) $\\approx 5\\ \\text{K}$.",
        "(d) No — solid helium does not share a boundary curve with the vapour phase.",
        "(e) Two triple points.",
        "(f) Triple Point 1: (Liquid He I, Liquid He II, Vapour) $= 3$ phases, $2$ states (liquid, gas). Triple Point 2: (Liquid He I, Liquid He II, Solid) $= 3$ phases, $2$ states (liquid, solid).",
        "(g) The upper endpoint of the liquid He I–vapour curve (point Z) is the critical point ($T_c \\approx 5.2\\ \\text{K}$). At/beyond the critical point, liquid and gas become indistinguishable and merge into a single supercritical fluid ($1$ phase, $1$ state; note that it terminates the $2$-phase liquid–gas equilibrium curve).",
        "(h) Increase the pressure at constant temperature (moving vertically upward from the Liquid He I region into the Solid Helium region above $10\\ \\text{atm}$ on the schematic / $\\approx 25\\ \\text{atm}$ experimentally)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.2-q5",
      "number": 5,
      "type": "selfcheck",
      "fundamental": true,
      "fundamentalTag": "Multi-triple-point Carbon diagram",
      "prompt": "Given the phase diagram of carbon, answer:\n(a) How many triple points are there?\n(b) Phases and states coexisting at each?\n(c) Higher density: graphite or diamond?\n(d) How to make synthetic diamond from graphite?\n(e) Can diamond sublime?\n(f) How to obtain liquid carbon from graphite at $2 \\times 10^4\\ \\text{atm}$?",
      "promptTable": null,
      "diagram": "diagrams/image23.png",
      "diagramCaption": "Phase diagram of Carbon showing Graphite, Diamond, Liquid, and Vapour regions.",
      "selfCheckHint": "Locate both triple points, apply the pressure–density rule to the Graphite–Diamond boundary, and check whether Diamond borders Vapour.",
      "answerSummary": "(a) Two; (b) TP1: 3 phases/3 states, TP2: 3 phases/2 states; (c) Diamond; (d) Increase $P$; (e) No; (f) Increase $T$",
      "solutionSteps": [
        "(a) Two triple points.",
        "(b) TP1 (lower pressure): Graphite, Liquid, Vapour ($3$ phases, $3$ states: solid, liquid, gas). TP2 (higher pressure): Graphite, Diamond, Liquid ($3$ phases, $2$ states: solid, liquid).",
        "(c) Diamond has the higher density because it occupies the higher-pressure region above the graphite–diamond boundary.",
        "(d) By increasing the pressure on graphite (moving vertically up into the diamond region).",
        "(e) No — the diamond region does not touch the vapour region.",
        "(f) By increasing temperature at constant $P = 2 \\times 10^4\\ \\text{atm}$ (moving horizontally right across the graphite–liquid boundary)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.2-q6",
      "number": 6,
      "type": "mcq",
      "prompt": "In the phase diagram of water at $1\\ \\text{atm}$, the phase change is from ____ while in $\\text{CO}_2$ at $1\\ \\text{atm}$ it changes from ____.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Solid $\\to$ liquid $\\to$ gas; Solid $\\to$ gas"
        },
        {
          "key": "b",
          "label": "Solid $\\to$ liquid; Solid $\\to$ liquid $\\to$ gas"
        },
        {
          "key": "c",
          "label": "Solid $\\to$ gas; Solid $\\to$ liquid $\\to$ gas"
        },
        {
          "key": "d",
          "label": "Solid $\\to$ liquid $\\to$ gas; Solid $\\to$ liquid"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) Solid $\\to$ liquid $\\to$ gas; Solid $\\to$ gas",
      "solutionSteps": [
        "$1\\ \\text{atm}$ is ABOVE $\\text{H}_2\\text{O}$'s triple point ($0.00611\\ \\text{atm}$), so water melts then boils ($S \\to L \\to G$).",
        "$1\\ \\text{atm}$ is BELOW $\\text{CO}_2$'s triple point ($5.1\\ \\text{atm}$), so dry ice sublimes directly ($S \\to G$)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.2-q7",
      "number": 7,
      "type": "mcq",
      "prompt": "A triple point represents ____ condition(s) of ____ at which ____ phase(s) coexist at equilibrium.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "One; $P$ & $T$; three"
        },
        {
          "key": "b",
          "label": "Two; $P$ & $V$; two"
        },
        {
          "key": "c",
          "label": "One; $T$ & $V$; three"
        },
        {
          "key": "d",
          "label": "Four; $P$ & $T$; one"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) One; $P$ & $T$; three",
      "solutionSteps": [
        "A triple point is one single unique $(P, T)$ coordinate at which three phases coexist simultaneously in dynamic equilibrium."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.2-q8",
      "number": 8,
      "type": "mcq",
      "prompt": "Normal boiling temperature of methyl alcohol is ____ compared with water because its vapour pressure is ____ compared with water at $1\\ \\text{atm}$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Lower; higher"
        },
        {
          "key": "b",
          "label": "Higher; lower"
        },
        {
          "key": "c",
          "label": "Same; same"
        },
        {
          "key": "d",
          "label": "Lower; lower"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) Lower; higher",
      "solutionSteps": [
        "Methyl alcohol is more volatile than water, so it has a higher vapour pressure and therefore reaches $1\\ \\text{atm}$ at a lower normal boiling point ($65^{\\circ}\\text{C}$ vs. $100^{\\circ}\\text{C}$)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.2-q9",
      "number": 9,
      "type": "mcq",
      "fundamental": true,
      "fundamentalTag": "Iodine vertical solid-liquid line",
      "prompt": "In the case of iodine, the solid–liquid line slants to the:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Left"
        },
        {
          "key": "b",
          "label": "Right"
        },
        {
          "key": "c",
          "label": "Upward (vertical)"
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) Upward (vertical) — course diagram convention",
      "solutionSteps": [
        "In this course's lecture notes, iodine is modeled with $d(\\text{liquid}) \\approx d(\\text{solid})$ and $\\text{F.P.} = \\text{T.P.}$, giving an upward (vertical) solid–liquid boundary line."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.2-q10",
      "number": 10,
      "type": "mcq",
      "fundamental": true,
      "fundamentalTag": "Equilibrium curves vs phase regions",
      "prompt": "According to the phase diagram for Compound Y, choose the correct statement:",
      "promptTable": null,
      "diagram": "diagrams/image24.png",
      "diagramCaption": "Phase diagram of Compound Y showing Points 1, 2, 3, and 4.",
      "options": [
        {
          "key": "a",
          "label": "At Point 2, $Y(l) \\rightleftharpoons Y(g)$."
        },
        {
          "key": "b",
          "label": "At $0^{\\circ}\\text{C}$ and $1200\\ \\text{Torr}$, Y exists as a solid."
        },
        {
          "key": "c",
          "label": "At Point 4, $Y(g)$ will not be converted to $Y(l)$."
        },
        {
          "key": "d",
          "label": "At Point 3, $Y(l) \\rightleftharpoons Y(g)$."
        }
      ],
      "correctOption": "d",
      "answerSummary": "(d) At Point 3, $Y(l) \\rightleftharpoons Y(g)$.",
      "solutionSteps": [
        "Point 3 lies directly on the liquid–vapour equilibrium curve, so $Y(l) \\rightleftharpoons Y(g)$.",
        "Point 2 lies inside the gas region; at $0^{\\circ}\\text{C}$ and $1200\\ \\text{Torr}$ Y is a liquid; Point 4 lies in the liquid region above the curve, so $Y(g)$ WILL convert to $Y(l)$ there."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.2-q11",
      "number": 11,
      "type": "mcq",
      "prompt": "Using the same phase diagram for Compound Y, choose the correct statement:",
      "promptTable": null,
      "diagram": "diagrams/image24.png",
      "diagramCaption": "Phase diagram of Compound Y showing Points 1, 2, 3, and 4.",
      "options": [
        {
          "key": "a",
          "label": "At Point 3, $Y(s) \\rightleftharpoons Y(g)$."
        },
        {
          "key": "b",
          "label": "At $0^{\\circ}\\text{C}$ and $1200\\ \\text{Torr}$, Y exists as a solid."
        },
        {
          "key": "c",
          "label": "At the temperature and pressure at Point 4, $Y(g)$ will be converted to $Y(l)$."
        },
        {
          "key": "d",
          "label": "At Point 2, $Y(l) \\rightleftharpoons Y(g)$."
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) At the temperature and pressure at Point 4, $Y(g)$ will be converted to $Y(l)$.",
      "solutionSteps": [
        "Point 4 sits above the liquid–vapour boundary inside the liquid region, so any $Y(g)$ brought to Point 4 condenses into $Y(l)$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.2-q12",
      "number": 12,
      "type": "selfcheck",
      "fundamental": true,
      "fundamentalTag": "Reading labeled P-T diagram features",
      "prompt": "Complete using the phase diagram of substance Z:\n(a) BD curve is called ____\n(b) Effect of increasing pressure on melting point ____\n(c) Denser: solid Z or liquid Z? ____\n(d) BC ends at ____\n(e) Phase changes along GLMF ____\n(f) Point y is ____\n(g) Point x is ____\n(h) At E, Z exists as ____ and if $T$ increases it becomes ____\n(i) At $50^{\\circ}\\text{C}$ and $80\\ \\text{mmHg}$, Z exists as ____\n(j) At Point I, Z exists as ____.",
      "promptTable": null,
      "diagram": "diagrams/image25.png",
      "diagramCaption": "Phase diagram of substance Z for Question 12.",
      "selfCheckHint": "Inspect every labeled point (A, B, C, D, E, F, G, I, L, M, x, y) and notice that BD slants slightly to the left before revealing all 10 answers.",
      "answerSummary": "(a) Melting/freezing curve; (b) Decreases; (c) Liquid; (d) Critical point C; (e) Gas $\\to$ Solid $\\to$ Liquid; (f) n.B.P.; (g) n.F.P.; (h) Liquid, then gas; (i) Gas; (j) Gas",
      "solutionSteps": [
        "(a) BD is the melting / fusion / freezing point curve.",
        "(b) Curve BD slants left $\\Rightarrow$ increasing pressure decreases the melting point.",
        "(c) Liquid Z is denser than solid Z (increasing pressure favours the denser liquid phase).",
        "(d) Vapour pressure curve BC ends at the Critical Point (C).",
        "(e) Along vertical line GLMF: G is gas; at L (on AB) gas $\\rightleftharpoons$ solid; between L and M is solid; at M (on BD) solid $\\rightleftharpoons$ liquid; F is liquid $\\Rightarrow$ Gas $\\to$ Solid $\\to$ Liquid.",
        "(f) Point y (at $760\\ \\text{mmHg}$ on BC) $=$ Normal boiling point (n.B.P.).",
        "(g) Point x (at $760\\ \\text{mmHg}$ on BD) $=$ Normal melting / freezing point (n.F.P.).",
        "(h) At E, Z exists as Liquid; if $T$ increases it crosses BC and becomes Gas.",
        "(i) At $50^{\\circ}\\text{C}$ the equilibrium vapour pressure on BC is $92.5\\ \\text{mmHg}$; $80\\ \\text{mmHg}$ lies below the curve $\\Rightarrow$ Gas.",
        "(j) Point I lies beyond the critical temperature $\\Rightarrow$ Gas."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.2-q13",
      "number": 13,
      "type": "mcq",
      "prompt": "In any phase diagram, the curves and lines represent where:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "One phase of the substance is present."
        },
        {
          "key": "b",
          "label": "Two phases of the substance are present at equilibrium."
        },
        {
          "key": "c",
          "label": "All three phases are present at equilibrium."
        },
        {
          "key": "d",
          "label": "All three states exist in equilibrium."
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) Two phases of the substance are present at equilibrium.",
      "solutionSteps": [
        "Areas $= 1$ phase; boundary curves/lines $= 2$ phases in equilibrium; triple point $= 3$ phases in equilibrium."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.2-q14",
      "number": 14,
      "type": "mcq",
      "fundamental": true,
      "fundamentalTag": "Deducing slope from T.P. & n.F.P.",
      "prompt": "Substance Z has $\\text{n.B.P.} = 120^{\\circ}\\text{C}$, $\\text{n.F.P.} = 8^{\\circ}\\text{C}$, and triple point $= (5^{\\circ}\\text{C},\\ 0.2\\ \\text{atm})$. Which statement is true?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "The freezing point increases as the external pressure increases."
        },
        {
          "key": "b",
          "label": "The highest temperature at which liquid can exist is $120^{\\circ}\\text{C}$."
        },
        {
          "key": "c",
          "label": "The density of liquid $>$ density of solid."
        },
        {
          "key": "d",
          "label": "At $0.6\\ \\text{atm}$, solid Z sublimes rather than melts."
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) The freezing point increases as the external pressure increases.",
      "solutionSteps": [
        "Compare n.F.P. ($8^{\\circ}\\text{C}$ at $1\\ \\text{atm}$) with T.P. ($5^{\\circ}\\text{C}$ at $0.2\\ \\text{atm}$): as $P$ rises from $0.2$ to $1\\ \\text{atm}$, F.P. rises from $5^{\\circ}\\text{C}$ to $8^{\\circ}\\text{C}$.",
        "Thus the solid–liquid line slants right ($d_{\\text{solid}} > d_{\\text{liquid}}$), so increasing external pressure increases the freezing point. (Option b is false because liquid exists up to $T_c > 120^{\\circ}\\text{C}$; option d is false because $0.6\\ \\text{atm} > 0.2\\ \\text{atm}$ so it melts.)"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.2-q15",
      "number": 15,
      "type": "mcq",
      "fundamental": true,
      "fundamentalTag": "Left-slanting diagram false statement",
      "prompt": "Which statement about this phase diagram is false?",
      "promptTable": null,
      "diagram": "diagrams/image26.png",
      "diagramCaption": "Phase diagram with a left-slanting solid–liquid curve for Question 15.",
      "options": [
        {
          "key": "a",
          "label": "Increasing pressure at constant $T$ can melt the solid."
        },
        {
          "key": "b",
          "label": "Increasing $T$ at constant $P$ can cause the solid to sublime."
        },
        {
          "key": "c",
          "label": "Increasing pressure at constant $T$ can cause deposition of solid from gas."
        },
        {
          "key": "d",
          "label": "Increasing pressure at constant $T$ can cause liquid to freeze."
        }
      ],
      "correctOption": "d",
      "answerSummary": "(d) Increasing pressure at constant $T$ can cause liquid to freeze.",
      "solutionSteps": [
        "Because the solid–liquid line slants to the LEFT ($d_{\\text{liquid}} > d_{\\text{solid}}$, just like water), moving vertically upward (increasing $P$ at constant $T$) moves from solid into liquid — it melts the solid and can NEVER freeze the liquid.",
        "Statements (a), (b), and (c) are all achievable paths on this diagram."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.2-q16",
      "number": 16,
      "type": "mcq",
      "prompt": "In the phase diagram of water shown, points A, B, and C respectively are:",
      "promptTable": null,
      "diagram": "diagrams/image27.png",
      "diagramCaption": "Phase diagram of water with labeled points A, B, C, and D.",
      "options": [
        {
          "key": "a",
          "label": "Critical, Boiling, and Freezing points"
        },
        {
          "key": "b",
          "label": "Triple, Freezing, and Boiling points"
        },
        {
          "key": "c",
          "label": "Triple, Freezing, and Critical points"
        },
        {
          "key": "d",
          "label": "Freezing, Critical, and Boiling points"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) Triple, Freezing, and Boiling points",
      "solutionSteps": [
        "Point A ($0.01^{\\circ}\\text{C}$, $0.006\\ \\text{atm}$) $=$ Triple point; Point B ($0^{\\circ}\\text{C}$, $1\\ \\text{atm}$) $=$ Normal Freezing Point; Point C ($100^{\\circ}\\text{C}$, $1\\ \\text{atm}$) $=$ Normal Boiling Point; Point D $=$ Critical Point."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.2-q17",
      "number": 17,
      "type": "mcq",
      "fundamental": true,
      "fundamentalTag": "Heating CO₂ above triple-point P",
      "prompt": "Which phase transition occurs when $\\text{CO}_2$ at $-100^{\\circ}\\text{C}$ is heated to $20^{\\circ}\\text{C}$ at constant pressure of $6\\ \\text{atm}$? ($\\text{CO}_2$ $\\text{T.P.} = 5.1\\ \\text{atm}$, $-57^{\\circ}\\text{C}$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Solid to liquid to vapour"
        },
        {
          "key": "b",
          "label": "Liquid to vapour"
        },
        {
          "key": "c",
          "label": "Vapour to solid to liquid"
        },
        {
          "key": "d",
          "label": "Liquid to solid"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) Solid to liquid to vapour",
      "solutionSteps": [
        "Because $6\\ \\text{atm}$ is ABOVE $\\text{CO}_2$'s triple point pressure ($5.1\\ \\text{atm}$), heating from $-100^{\\circ}\\text{C}$ (solid) to $20^{\\circ}\\text{C}$ (gas) passes through the liquid region: Solid $\\to$ Liquid $\\to$ Vapour."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.2-q18",
      "number": 18,
      "type": "mcq",
      "prompt": "When a substance has a solid–liquid phase boundary with a negative slope (slants to the left), then:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Liquid has a lower density than solid."
        },
        {
          "key": "b",
          "label": "Solid has a lower density than liquid."
        },
        {
          "key": "c",
          "label": "It melts at a higher temperature as pressure increases."
        },
        {
          "key": "d",
          "label": "It sublimes rather than melts at ordinary pressures."
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) Solid has a lower density than liquid.",
      "solutionSteps": [
        "A negative slope means raising pressure pushes the substance from solid into liquid — the denser phase. Therefore $d(\\text{solid}) < d(\\text{liquid})$ (as in $\\text{H}_2\\text{O}$)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.2-q19",
      "number": 19,
      "type": "mcq",
      "fundamental": true,
      "fundamentalTag": "H₂O vs CO₂ triple-point pressure",
      "prompt": "The phase diagram for water ($\\text{H}_2\\text{O}$) shows that it can exist in all three phases at $1\\text{ atm}$. The phase diagram for carbon dioxide ($\\text{CO}_2$) shows that it can only be a solid or a gas at $1\\text{ atm}$. Based on this information, which statement is true?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$\\text{CO}_2$ will not sublimate at a pressure of $1\\text{ atm}$."
        },
        {
          "key": "b",
          "label": "$\\text{CO}_2$ does not have a liquid phase."
        },
        {
          "key": "c",
          "label": "Raising the pressure when $\\text{CO}_2$ is a solid will result in liquid $\\text{CO}_2$."
        },
        {
          "key": "d",
          "label": "$\\text{CO}_2$ has a higher triple point pressure than $\\text{H}_2\\text{O}$."
        }
      ],
      "correctOption": "d",
      "answerSummary": "(d) $\\text{CO}_2$ has a higher triple point pressure than $\\text{H}_2\\text{O}$.",
      "solutionSteps": [
        "Source: chemistry week 4 engineed.pdf (p. 2, Quiz 1 Q1).",
        "Since $\\text{CO}_2$ has no liquid region at $1\\text{ atm}$, its triple point pressure must lie above $1\\text{ atm}$ ($5.1\\text{ atm}$), whereas water's triple point lies below $1\\text{ atm}$ ($0.00611\\text{ atm}$)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "2.2-q20",
      "number": 20,
      "type": "mcq",
      "fundamental": true,
      "fundamentalTag": "Triple point: 3 phases vs states",
      "prompt": "A triple point in a phase diagram represents equilibrium between:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$2$ states"
        },
        {
          "key": "b",
          "label": "$2$ phases"
        },
        {
          "key": "c",
          "label": "$3$ states"
        },
        {
          "key": "d",
          "label": "$3$ phases"
        }
      ],
      "correctOption": "d",
      "answerSummary": "(d) $3$ phases",
      "solutionSteps": [
        "A triple point is always the intersection of three phase-boundary curves, meaning $3$ distinct phases coexist in equilibrium.",
        "Watch the classic exam trap: '3 states' (option c) is NOT always true! Substances with multiple solid allotropes (like Carbon: graphite, diamond, liquid) or two liquid phases (like Helium: He I, He II, solid) have triple points with $3$ phases but only $2$ states of matter."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    }
  ]
};
