/* Lesson 8.1 — Fuel Combustion: Air Required & Dry Products */
window.CHEM_DATA = window.CHEM_DATA || { lessons: {} };
window.CHEM_DATA.lessons["8.1"] = {
  "id": "8.1",
  "chapter": 8,
  "chapterTitle": "Fuel Combustion",
  "title": "Fuel Combustion: Air Required & Dry Products",
  "shortTitle": "Fuel Combustion",
  "questionCount": 30,
  "explanation": {
    "overview": "Combustion calculations are pure mass-balance bookkeeping: track which fuel elements burn with oxygen, convert that oxygen demand into theoretical and excess air, and collect every non-water exhaust gas to find the dry flue-gas composition.",
    "readingTime": "10 min",
    "sections": [
      {
        "type": "prose",
        "heading": "What Combustion Means & Mass-Balance Intuition",
        "paragraphs": [
          "Combustion is the rapid exothermic reaction of a fuel with oxygen. Heat is released because valence electrons rearrange as old fuel and $\\text{O}_2$ bonds break and new, stronger bonds form in $\\text{CO}_2$ and $\\text{H}_2\\text{O}$.",
          "Every fuel mixture splits cleanly into three groups: combustible species ($\\text{C}$, $\\text{H}_2$, $\\text{S}$, hydrocarbons like $\\text{CH}_4$, $\\text{C}_2\\text{H}_6$, $\\text{C}_2\\text{H}_4$, and $\\text{CO}$), internal oxygen ($\\text{O}_2$ already inside the fuel, which reduces how much oxygen you must draw from the air), and non-combustible inerts ($\\text{N}_2$, $\\text{CO}_2$ already in the fuel, and solid ash).",
          "In complete combustion, carbon forms $\\text{CO}_2$, hydrogen forms $\\text{H}_2\\text{O}$, and sulfur forms $\\text{SO}_2$. In incomplete combustion (insufficient oxygen), part of the carbon stops at $\\text{CO}$ instead of $\\text{CO}_2$. Nitrogen is treated as completely inert ($\\text{N}_2 + \\text{O}_2 \\rightarrow 2\\text{NO}$ is NOT used in combustion mass balances).",
          "Dry products of combustion include every exhaust gas except water vapour (which condenses out when flue gas is sampled dry) and solid ash. Therefore, dry products consist of $\\text{CO}_2$, $\\text{SO}_2$ (if sulfur is present), all $\\text{N}_2$ (from both actual air and the fuel), any excess $\\text{O}_2$, and $\\text{CO}$ if combustion is incomplete."
        ]
      },
      {
        "type": "diagram",
        "src": "diagrams/image50.png",
        "caption": "Mass balance of combustion: what goes in, what burns, and what counts as a dry product."
      },
      {
        "type": "table",
        "heading": "Combustion Reactions & Mass Ratios ($\\text{C}=12,\\ \\text{H}=1,\\ \\text{S}=32,\\ \\text{O}=16$)",
        "intro": "Every mass ratio comes directly from the balanced equation and molar masses. For gaseous fuels given by volume (e.g., $\\text{m}^3$ of $\\text{C}_2\\text{H}_2$), remember that at constant $T$ and $P$, volume ratio equals mole ratio.",
        "headers": [
          "Reaction",
          "Mass ratio",
          "$\\text{O}_2$ per $1\\ \\text{kg}$ fuel",
          "Product per $1\\ \\text{kg}$ fuel"
        ],
        "rows": [
          [
            "$\\text{C} + \\text{O}_2 \\rightarrow \\text{CO}_2$",
            "$12 : 32 : 44$",
            "$\\frac{8}{3} = 2.667\\ \\text{kg}$",
            "$\\frac{44}{12} = 3.667\\ \\text{kg}\\ \\text{CO}_2$"
          ],
          [
            "$\\text{C} + \\frac{1}{2}\\text{O}_2 \\rightarrow \\text{CO}$ (incomplete)",
            "$12 : 16 : 28$",
            "$\\frac{4}{3} = 1.333\\ \\text{kg}$",
            "$\\frac{28}{12} = 2.333\\ \\text{kg}\\ \\text{CO}$"
          ],
          [
            "$\\text{H}_2 + \\frac{1}{2}\\text{O}_2 \\rightarrow \\text{H}_2\\text{O}$",
            "$2 : 16 : 18$",
            "$8\\ \\text{kg}$",
            "$9\\ \\text{kg}\\ \\text{H}_2\\text{O}$ (not dry)"
          ],
          [
            "$\\text{S} + \\text{O}_2 \\rightarrow \\text{SO}_2$",
            "$32 : 32 : 64$",
            "$1\\ \\text{kg}$",
            "$2\\ \\text{kg}\\ \\text{SO}_2$"
          ],
          [
            "$\\text{CH}_4 + 2\\text{O}_2 \\rightarrow \\text{CO}_2 + 2\\text{H}_2\\text{O}$",
            "$16 : 64 : 44 : 36$",
            "$4\\ \\text{kg}$",
            "$\\frac{44}{16} = 2.75\\ \\text{kg}\\ \\text{CO}_2$"
          ],
          [
            "$\\text{CO} + \\frac{1}{2}\\text{O}_2 \\rightarrow \\text{CO}_2$",
            "$28 : 16 : 44$",
            "$\\frac{4}{7} = 0.571\\ \\text{kg}$",
            "$\\frac{44}{28} = 1.571\\ \\text{kg}\\ \\text{CO}_2$"
          ],
          [
            "$\\text{C}_2\\text{H}_6 + 3\\frac{1}{2}\\text{O}_2 \\rightarrow 2\\text{CO}_2 + 3\\text{H}_2\\text{O}$",
            "$30 : 112 : 88 : 54$",
            "$\\frac{112}{30} = 3.733\\ \\text{kg}$",
            "$\\frac{88}{30} = 2.933\\ \\text{kg}\\ \\text{CO}_2$"
          ],
          [
            "$\\text{C}_2\\text{H}_4 + 3\\text{O}_2 \\rightarrow 2\\text{CO}_2 + 2\\text{H}_2\\text{O}$",
            "$28 : 96 : 88 : 36$",
            "$\\frac{96}{28} = 3.429\\ \\text{kg}$",
            "$\\frac{88}{28} = 3.143\\ \\text{kg}\\ \\text{CO}_2$"
          ]
        ]
      },
      {
        "type": "formula",
        "heading": "Core Combustion Mass-Balance Equations",
        "latex": "\\begin{aligned} \\text{O}_{2,\\text{req}} &= m_{\\text{fuel}}\\left(C\\cdot\\frac{8}{3} + H\\cdot 8 + S\\cdot 1 - O\\right) \\\\[4pt] \\text{Theoretical air} &= \\text{O}_{2,\\text{req}} \\times \\frac{100}{\\%\\text{O}_{2,\\text{air}}} \\quad\\text{(use }23\\%\\text{ or }20\\%\\text{ as given)} \\\\[4pt] \\text{Actual air} &= (1 + x)\\times\\text{Theoretical air}, \\qquad x = \\frac{\\%\\text{ excess air}}{100} \\\\[4pt] \\text{Excess O}_2 &= x\\times \\text{O}_{2,\\text{req}} = (\\text{Actual air} - \\text{Theoretical air})\\times \\frac{\\%\\text{O}_{2,\\text{air}}}{100} \\end{aligned}",
        "note": "C, H, S, O are mass fractions in the fuel (replace C·8/3 with C·4/3 for any fraction of C burning incompletely to CO). For gas-volume problems, air is 21% O₂ by volume: V_air = V_{O2} × (100/21)."
      },
      {
        "type": "list",
        "heading": "Step-by-Step Algorithm: Air Required & Dry Products",
        "intro": "Follow this exact 7-step checklist on every long-form combustion problem to avoid dropped terms:",
        "items": [
          "1. Basis ($1\\ \\text{kg}$ fuel): List the mass of each component in $1\\ \\text{kg}$ (e.g., $85\\%\\ \\text{C} = 0.85\\ \\text{kg}$).",
          "2. Combustion $\\text{O}_2$ demand: Multiply each burning species by its $\\text{O}_2$ ratio from the table (for compounds like $\\text{CH}_4$, $\\text{C}_2\\text{H}_6$, $\\text{CO}$, use their balanced equations directly).",
          "3. Subtract fuel $\\text{O}_2$: If the fuel already contains $\\text{O}_2$, subtract it now: $\\text{O}_{2,\\text{req}} = \\text{O}_{2,\\text{comb}} - \\text{O}_{2,\\text{fuel}}$.",
          "4. Theoretical & actual air: Check whether the problem specifies air as $23\\%\\ \\text{O}_2 / 77\\%\\ \\text{N}_2$ or $20\\%\\ \\text{O}_2 / 80\\%\\ \\text{N}_2$. Compute $\\text{Theoretical air} = \\text{O}_{2,\\text{req}} \\times \\frac{100}{23}$ (or $\\frac{100}{20}$), then $\\text{Actual air} = (1 + x)\\times\\text{Theoretical air}$.",
          "5. Excess $\\text{O}_2$: Only the excess oxygen survives unreacted. Compute $\\text{Excess O}_2 = x \\times \\text{O}_{2,\\text{req}}$ (identically equal to $(\\text{Actual air} - \\text{Theoretical air}) \\times \\frac{\\%\\text{O}_2}{100}$).",
          "6. Remaining dry gases: Calculate $\\text{N}_2 = \\text{Actual air} \\times \\frac{\\%\\text{N}_2}{100} + \\text{N}_{2,\\text{fuel}}$; $\\text{CO}_2 = \\text{C}\\times\\frac{44}{12} + (\\text{CO}_2\\text{ from }\\text{CH}_4,\\text{CO},\\dots) + \\text{CO}_{2,\\text{fuel}}$; and $\\text{SO}_2 = \\text{S}\\times\\frac{64}{32}$.",
          "7. Dry total & mass percentages: Sum only the dry gases (exclude $\\text{H}_2\\text{O}$ and ash!). Each gas percentage is $\\frac{\\text{gas mass}}{\\text{total dry mass}} \\times 100\\%$, and the percentages must sum to $100\\%$."
        ]
      },
      {
        "type": "traps",
        "heading": "Common Exam Traps",
        "items": [
          {
            "title": "Excess AIR is not excess O₂ (Q5 trap)",
            "detail": "Subtracting (Actual air − Theoretical air) gives the mass of excess AIR, not excess oxygen! Only 23% (or 20%) of that excess air is O₂. Multiplying x × O₂,req directly avoids this error and gives the exact same result as (Actual air − Theoretical air) × (%O₂/100)."
          },
          {
            "title": "Check air composition on every question (23% vs 20% vs 21% by volume)",
            "detail": "Exam problems switch between 23% O₂ / 77% N₂ by mass and 20% O₂ / 80% N₂ by mass, while gas-volume problems (e.g., 1 m³ acetylene) use 21% O₂ by volume. Always verify the parenthetical note at the end of the prompt."
          },
          {
            "title": "Forgetting fuel-bound O₂, N₂, and CO₂",
            "detail": "Fuel O₂ must be subtracted BEFORE dividing by 0.23 (or 0.20) to get theoretical air and before computing excess O₂. Conversely, fuel N₂ and fuel CO₂ do not burn, so they MUST be added to the dry products (see Q3, Q4, Q18, Q21)."
          },
          {
            "title": "Counting H₂O or ash as dry products — or mixing up mass & volume ratios",
            "detail": "Never include H₂O or ash in the dry flue-gas total. Also remember that excess air does not change the theoretical O₂ required by the fuel (Q25), and for gases at STP, volume ratio equals mole ratio — not molar-mass ratio (Q16)."
          }
        ]
      },
      {
        "type": "example",
        "title": "Complete Combustion with Fuel O₂, CO₂, and N₂",
        "given": "$1\\ \\text{kg}$ of coal contains $72\\%\\ \\text{C}$, $8\\%\\ \\text{H}$, $4\\%\\ \\text{S}$, $2\\%\\ \\text{O}_2$, $5\\%\\ \\text{CO}_2$, and $9\\%\\ \\text{N}_2$ by mass. It burns completely with $25\\%$ excess air (air: $23\\%\\ \\text{O}_2$, $77\\%\\ \\text{N}_2$ by mass). Find theoretical air, actual air, and the dry-product mass percentages.",
        "steps": [
          "1. $\\text{O}_2$ for combustion $= 0.72\\times\\frac{32}{12} + 0.08\\times 8 + 0.04\\times 1 = 1.920 + 0.640 + 0.040 = 2.600\\ \\text{kg}$.",
          "2. Subtract $2\\%$ fuel $\\text{O}_2$: $\\text{O}_{2,\\text{req}} = 2.600 - 0.020 = 2.580\\ \\text{kg}$.",
          "3. Theoretical air $= 2.580 \\times \\frac{100}{23} = 11.22\\ \\text{kg}$; Actual air $= 11.22 \\times 1.25 = 14.02\\ \\text{kg}$.",
          "4. Dry product masses: Excess $\\text{O}_2 = 0.25 \\times 2.580 = 0.645\\ \\text{kg}$; $\\text{N}_2 = 14.022 \\times 0.77 + 0.090 = 10.887\\ \\text{kg}$; $\\text{CO}_2 = 0.72 \\times \\frac{44}{12} + 0.050 = 2.690\\ \\text{kg}$; $\\text{SO}_2 = 0.04 \\times 2 = 0.080\\ \\text{kg}$.",
          "5. Total dry mass $= 0.645 + 10.887 + 2.690 + 0.080 = 14.302\\ \\text{kg}$ ($\\text{H}_2\\text{O}$ omitted). Divide each by $14.302\\ \\text{kg} \\times 100\\%$."
        ],
        "answer": "Theoretical air $= 11.22\\ \\text{kg}$; Actual air $= 14.02\\ \\text{kg}$; Dry products: $\\text{O}_2\\ 4.51\\%$, $\\text{N}_2\\ 76.12\\%$, $\\text{CO}_2\\ 18.81\\%$, $\\text{SO}_2\\ 0.56\\%$."
      },
      {
        "type": "example",
        "title": "Gaseous Fuel Mixture (Mass Basis) with 20%/80% Air",
        "given": "$1\\ \\text{kg}$ of fuel gas contains $60\\%\\ \\text{CH}_4$, $30\\%\\ \\text{CO}$, and $10\\%\\ \\text{N}_2$ by mass. It burns completely with $20\\%$ excess air (air: $20\\%\\ \\text{O}_2$, $80\\%\\ \\text{N}_2$ by mass). Find actual air and total dry-product mass.",
        "steps": [
          "1. Reactions: $\\text{CH}_4 + 2\\text{O}_2 \\rightarrow \\text{CO}_2 + 2\\text{H}_2\\text{O}$ ($16:64:44$) and $\\text{CO} + \\frac{1}{2}\\text{O}_2 \\rightarrow \\text{CO}_2$ ($28:16:44$).",
          "2. $\\text{O}_{2,\\text{req}} = 0.60\\times\\frac{64}{16} + 0.30\\times\\frac{16}{28} = 2.400 + 0.171 = 2.571\\ \\text{kg}$.",
          "3. Theoretical air $= 2.571 \\times \\frac{100}{20} = 12.86\\ \\text{kg}$; Actual air $= 12.86 \\times 1.20 = 15.43\\ \\text{kg}$.",
          "4. Dry masses: Excess $\\text{O}_2 = 0.20\\times 2.571 = 0.514\\ \\text{kg}$; $\\text{N}_2 = 15.429\\times 0.80 + 0.10 = 12.443\\ \\text{kg}$; $\\text{CO}_2 = 0.60\\times\\frac{44}{16} + 0.30\\times\\frac{44}{28} = 1.650 + 0.471 = 2.121\\ \\text{kg}$.",
          "5. Total dry products $= 0.514 + 12.443 + 2.121 = 15.08\\ \\text{kg}$ ($\\text{O}_2\\ 3.41\\%$, $\\text{N}_2\\ 82.52\\%$, $\\text{CO}_2\\ 14.07\\%$)."
        ],
        "answer": "Actual air $= 15.43\\ \\text{kg}$; Total dry products $= 15.08\\ \\text{kg}$."
      }
    ]
  },
  "questions": [
    {
      "id": "8.1-q1",
      "number": 1,
      "type": "multipart",
      "prompt": "Calculate the mass of air required per kilogram of oil if $20\\%$ excess of air is used for complete combustion. The oil contains $85\\%$ carbon and $15\\%$ hydrogen. Also calculate the percentage composition by mass of the dry products of combustion, assuming air to be a mixture of $20\\%$ oxygen and $80\\%$ nitrogen by mass.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "fields": [
        {
          "id": "actual_air",
          "label": "Actual air required (20% excess)",
          "unit": "kg",
          "accepted": [
            20.8
          ],
          "tolerance": 0.02
        },
        {
          "id": "pct_o2",
          "label": "Excess O₂ in dry products",
          "unit": "%",
          "accepted": [
            3.39
          ],
          "tolerance": 0.02,
          "absTolerance": 0.05
        },
        {
          "id": "pct_n2",
          "label": "N₂ in dry products",
          "unit": "%",
          "accepted": [
            81.37
          ],
          "tolerance": 0.02,
          "absTolerance": 0.1
        },
        {
          "id": "pct_co2",
          "label": "CO₂ in dry products",
          "unit": "%",
          "accepted": [
            15.24
          ],
          "tolerance": 0.02,
          "absTolerance": 0.1
        }
      ],
      "answerSummary": "Actual air $=20.80\\ \\text{kg}$; dry products: $\\text{O}_2$ $3.39\\%$, $\\text{N}_2$ $81.37\\%$, $\\text{CO}_2$ $15.24\\%$",
      "solutionSteps": [
        "Take $1\\ \\text{kg}$ of oil $=0.85\\ \\text{kg}$ $C+0.15\\ \\text{kg}$ $\\text{H}_2$. $C+\\text{O}_2\\rightarrow \\text{CO}_2$ ($12:32:44$); $\\text{H}_2+\\frac{1}{2}\\text{O}_2\\rightarrow \\text{H}_2\\text{O}$ ($2:16:18$).",
        "$\\text{O}_2$ needed $=0.85\\times \\frac{32}{12}+0.15\\times \\frac{16}{2}=2.267+1.200=3.467\\ \\text{kg}$.",
        "Theoretical air $=3.467\\times \\frac{100}{20}=17.33\\ \\text{kg}$; Actual air $=17.33\\times \\frac{120}{100}=20.80\\ \\text{kg}$.",
        "Excess $\\text{O}_2=(20.80-17.33)\\times \\frac{20}{100}=0.693\\ \\text{kg}$; $\\text{N}_2=20.80\\times \\frac{80}{100}=16.640\\ \\text{kg}$; $\\text{CO}_2=0.85\\times \\frac{44}{12}=3.117\\ \\text{kg}$.",
        "Total dry gas $=0.693+16.640+3.117=20.450\\ \\text{kg}$ ($\\text{H}_2\\text{O}$ is not a dry product):"
      ],
      "solutionTable": {
        "headers": [
          "Dry product",
          "Mass (kg)",
          "% by mass"
        ],
        "rows": [
          [
            "Excess $\\text{O}_2$",
            "$0.693$",
            "$3.39\\%$"
          ],
          [
            "$\\text{N}_2$",
            "$16.640$",
            "$81.37\\%$"
          ],
          [
            "$\\text{CO}_2$",
            "$3.117$",
            "$15.24\\%$"
          ],
          [
            "Total",
            "$20.450$",
            "$100\\%$"
          ]
        ]
      },
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "8.1-q2",
      "number": 2,
      "type": "multipart",
      "prompt": "Fuel oil from the oil refineries has the following analysis: $C=90\\%$, $H=6\\%$, $S=2.5\\%$, $O=1\\%$, ash $=0.5\\%$. The oil was used for heating in a furnace with $25\\%$ excess air. Calculate: (i) the theoretical quantity of air required for complete combustion of $1\\ \\text{kg}$ of fuel; (ii) the actual amount of air used per kilogram of fuel oil; (iii) the percentage composition by mass of the dry gas product. (Air: $23\\%$ $\\text{O}_2$ and $77\\%$ $\\text{N}_2$ by mass.)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "fields": [
        {
          "id": "theo_air",
          "label": "(i) Theoretical air required",
          "unit": "kg",
          "accepted": [
            12.59
          ],
          "tolerance": 0.02
        },
        {
          "id": "actual_air",
          "label": "(ii) Actual air used (25% excess)",
          "unit": "kg",
          "accepted": [
            15.73
          ],
          "tolerance": 0.02
        },
        {
          "id": "pct_o2",
          "label": "(iii) Excess O₂ in dry products",
          "unit": "%",
          "accepted": [
            4.47
          ],
          "tolerance": 0.02,
          "absTolerance": 0.05
        },
        {
          "id": "pct_n2",
          "label": "(iii) N₂ in dry products",
          "unit": "%",
          "accepted": [
            74.84
          ],
          "tolerance": 0.02,
          "absTolerance": 0.1
        },
        {
          "id": "pct_co2",
          "label": "(iii) CO₂ in dry products",
          "unit": "%",
          "accepted": [
            20.38
          ],
          "tolerance": 0.02,
          "absTolerance": 0.1
        },
        {
          "id": "pct_so2",
          "label": "(iii) SO₂ in dry products",
          "unit": "%",
          "accepted": [
            0.31
          ],
          "tolerance": 0.02,
          "absTolerance": 0.04
        }
      ],
      "answerSummary": "(i) $12.59\\ \\text{kg}$; (ii) $15.73\\ \\text{kg}$; (iii) $\\text{O}_2$ $4.47\\%$, $\\text{N}_2$ $74.84\\%$, $\\text{CO}_2$ $20.38\\%$, $\\text{SO}_2$ $0.31\\%$",
      "solutionSteps": [
        "$\\text{O}_2$ for C, H and $S=0.90\\times \\frac{32}{12}+0.06\\times \\frac{16}{2}+0.025\\times \\frac{32}{32}=2.400+0.480+0.025=2.905\\ \\text{kg}$.",
        "The fuel already holds $0.01\\ \\text{kg}$ $\\text{O}_2$, so $\\text{O}_2$ from air $=2.905-0.010=2.895\\ \\text{kg}$.",
        "(i) Theoretical air $=2.895\\times \\frac{100}{23}=12.59\\ \\text{kg}$. (ii) Actual air $=12.59\\times 1.25=15.73\\ \\text{kg}$.",
        "(iii) Excess $\\text{O}_2=0.25\\times 2.895=0.724\\ \\text{kg}$; $\\text{N}_2=15.73\\times 0.77=12.115\\ \\text{kg}$; $\\text{CO}_2=0.90\\times \\frac{44}{12}=3.300\\ \\text{kg}$; $\\text{SO}_2=0.025\\times \\frac{64}{32}=0.050\\ \\text{kg}$."
      ],
      "solutionTable": {
        "headers": [
          "Dry product",
          "Mass (kg)",
          "% by mass"
        ],
        "rows": [
          [
            "Excess $\\text{O}_2$",
            "$0.724$",
            "$4.47\\%$"
          ],
          [
            "$\\text{N}_2$",
            "$12.115$",
            "$74.84\\%$"
          ],
          [
            "$\\text{CO}_2$",
            "$3.300$",
            "$20.38\\%$"
          ],
          [
            "$\\text{SO}_2$",
            "$0.050$",
            "$0.31\\%$"
          ],
          [
            "Total",
            "$16.189$",
            "$100\\%$"
          ]
        ]
      },
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "8.1-q3",
      "number": 3,
      "type": "multipart",
      "prompt": "An oil contains $50\\% C$, $15\\% H$, $10\\% S$, $5\\%$ $\\text{CH}_4$, $5\\%$ $\\text{O}_2$, $6\\%$ $\\text{CO}_2$ and $9\\%$ $\\text{N}_2$ by mass. If $30\\%$ excess air is used for complete combustion, calculate the mass of air required per kilogram of oil and the percentage composition by mass of the dry products. (Air: $23\\%$ $\\text{O}_2$ and $77\\%$ $\\text{N}_2$ by mass.)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "fields": [
        {
          "id": "actual_air",
          "label": "Actual air required (30% excess)",
          "unit": "kg",
          "accepted": [
            15.73
          ],
          "tolerance": 0.02
        },
        {
          "id": "pct_o2",
          "label": "Excess O₂ in dry products",
          "unit": "%",
          "accepted": [
            5.47
          ],
          "tolerance": 0.02,
          "absTolerance": 0.05
        },
        {
          "id": "pct_n2",
          "label": "N₂ in dry products",
          "unit": "%",
          "accepted": [
            79.92
          ],
          "tolerance": 0.02,
          "absTolerance": 0.1
        },
        {
          "id": "pct_co2",
          "label": "CO₂ in dry products",
          "unit": "%",
          "accepted": [
            13.3
          ],
          "tolerance": 0.02,
          "absTolerance": 0.1
        },
        {
          "id": "pct_so2",
          "label": "SO₂ in dry products",
          "unit": "%",
          "accepted": [
            1.31
          ],
          "tolerance": 0.02,
          "absTolerance": 0.05
        }
      ],
      "answerSummary": "Actual air $=15.73\\ \\text{kg}$; dry products: $\\text{O}_2$ $5.47\\%$, $\\text{N}_2$ $79.92\\%$, $\\text{CO}_2$ $13.30\\%$, $\\text{SO}_2$ $1.31\\%$",
      "solutionSteps": [
        "$\\text{CH}_4+2\\text{O}_2\\rightarrow \\text{CO}_2+2\\text{H}_2\\text{O}$ ($16:64:44$).",
        "$\\text{O}_2$ for combustion $=0.50\\times \\frac{32}{12}+0.15\\times \\frac{16}{2}+0.10\\times \\frac{32}{32}+0.05\\times \\frac{64}{16}=1.3333+1.2000+0.1000+0.2000=2.8333\\ \\text{kg}$.",
        "$\\text{O}_2$ from air $=2.8333-0.05$ (in the oil) $=2.7833\\ \\text{kg}$. Theoretical air $=2.7833\\times \\frac{100}{23}=12.10\\ \\text{kg}$; Actual air $=12.10\\times 1.30=15.73\\ \\text{kg}$.",
        "Excess $\\text{O}_2=0.30\\times 2.7833=0.835\\ \\text{kg}$; $\\text{N}_2=15.73\\times 0.77+0.09$ (in the oil) $=12.204\\ \\text{kg}$; $\\text{SO}_2=0.10\\times \\frac{64}{32}=0.200\\ \\text{kg}$.",
        "$\\text{CO}_2=0.50\\times \\frac{44}{12}+0.05\\times \\frac{44}{16}+0.06$ (in the oil) $=1.8333+0.1375+0.06=2.031\\ \\text{kg}$."
      ],
      "solutionTable": {
        "headers": [
          "Dry product",
          "Mass (kg)",
          "% by mass"
        ],
        "rows": [
          [
            "Excess $\\text{O}_2$",
            "$0.835$",
            "$5.47\\%$"
          ],
          [
            "$\\text{N}_2$",
            "$12.204$",
            "$79.92\\%$"
          ],
          [
            "$\\text{CO}_2$",
            "$2.031$",
            "$13.30\\%$"
          ],
          [
            "$\\text{SO}_2$",
            "$0.200$",
            "$1.31\\%$"
          ],
          [
            "Total",
            "$15.269$",
            "$100\\%$"
          ]
        ]
      },
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "8.1-q4",
      "number": 4,
      "type": "multipart",
      "prompt": "Calculate the mass of air required per kilogram of coal if $40\\%$ excess of air is used for the combustion process. The coal contains $67\\%$ carbon (C), $4\\%$ hydrogen ($\\text{H}_2$), $10\\%$ sulfur (S), $6\\%$ carbon dioxide ($\\text{CO}_2$), $2\\%$ oxygen ($\\text{O}_2$), $10\\%$ nitrogen ($\\text{N}_2$) and the remaining being ash. Also calculate the percentage composition by mass of the dry products of combustion. ($H=1$, $O=16$, $C=12$, $S=32$, $N=14$; air: $23\\%$ $\\text{O}_2$ and $77\\%$ $\\text{N}_2$ by mass.)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "fields": [
        {
          "id": "actual_air",
          "label": "Actual air required (40% excess)",
          "unit": "kg",
          "accepted": [
            13.31
          ],
          "tolerance": 0.02
        },
        {
          "id": "pct_o2",
          "label": "Excess O₂ in dry products",
          "unit": "%",
          "accepted": [
            6.27
          ],
          "tolerance": 0.02,
          "absTolerance": 0.05
        },
        {
          "id": "pct_n2",
          "label": "N₂ in dry products",
          "unit": "%",
          "accepted": [
            74.24
          ],
          "tolerance": 0.02,
          "absTolerance": 0.1
        },
        {
          "id": "pct_co2",
          "label": "CO₂ in dry products",
          "unit": "%",
          "accepted": [
            18.05
          ],
          "tolerance": 0.02,
          "absTolerance": 0.1
        },
        {
          "id": "pct_so2",
          "label": "SO₂ in dry products",
          "unit": "%",
          "accepted": [
            1.43
          ],
          "tolerance": 0.02,
          "absTolerance": 0.05
        }
      ],
      "answerSummary": "Actual air $=13.31\\ \\text{kg}$; dry products: $\\text{O}_2$ $6.27\\%$, $\\text{N}_2$ $74.24\\%$, $\\text{CO}_2$ $18.05\\%$, $\\text{SO}_2$ $1.43\\%$",
      "solutionSteps": [
        "$\\text{O}_2$ for combustion $=0.67\\times \\frac{32}{12}+0.04\\times \\frac{16}{2}+0.10\\times \\frac{32}{32}=1.7867+0.3200+0.1000=2.2067\\ \\text{kg}$.",
        "$\\text{O}_2$ from air $=2.2067-0.02$ (in the coal) $=2.1867\\ \\text{kg}$. Theoretical air $=2.1867\\times \\frac{100}{23}=9.507\\ \\text{kg}$; Actual air $=9.507\\times 1.40=13.31\\ \\text{kg}$.",
        "Excess $\\text{O}_2=0.40\\times 2.1867=0.875\\ \\text{kg}$; $\\text{N}_2=13.31\\times 0.77+0.10=10.349\\ \\text{kg}$; $\\text{CO}_2=0.67\\times \\frac{44}{12}+0.06=2.517\\ \\text{kg}$; $\\text{SO}_2=0.10\\times \\frac{64}{32}=0.200\\ \\text{kg}$.",
        "Note: if the $2\\%$ $\\text{O}_2$ in the coal is not subtracted from the demand, the air comes out as $13.43\\ \\text{kg}$. Subtracting it is the correct method (as in Q2 and Q3)."
      ],
      "solutionTable": {
        "headers": [
          "Dry product",
          "Mass (kg)",
          "% by mass"
        ],
        "rows": [
          [
            "Excess $\\text{O}_2$",
            "$0.875$",
            "$6.27\\%$"
          ],
          [
            "$\\text{N}_2$",
            "$10.349$",
            "$74.24\\%$"
          ],
          [
            "$\\text{CO}_2$",
            "$2.517$",
            "$18.05\\%$"
          ],
          [
            "$\\text{SO}_2$",
            "$0.200$",
            "$1.43\\%$"
          ],
          [
            "Total",
            "$13.940$",
            "$100\\%$"
          ]
        ]
      },
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "8.1-q5",
      "number": 5,
      "type": "multipart",
      "prompt": "Calculate the mass of air required per one kilogram of oil if $25\\%$ excess air is used for complete combustion. The oil contains $50\\%$ carbon (C), $20\\%$ hydrogen ($\\text{H}_2$), $15\\%$ sulfur (S), $6\\%$ carbon dioxide ($\\text{CO}_2$) and $9\\%$ nitrogen ($\\text{N}_2$). Also calculate the percentage composition by mass of the dry products of combustion. ($C=12$, $H=1$, $S=32$, $O=16$; air: $23\\%$ $\\text{O}_2$ and $77\\%$ $\\text{N}_2$ by mass.)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "fields": [
        {
          "id": "actual_air",
          "label": "Actual air required (25% excess)",
          "unit": "kg",
          "accepted": [
            16.76
          ],
          "tolerance": 0.02
        },
        {
          "id": "pct_o2",
          "label": "Excess O₂ in dry products",
          "unit": "%",
          "accepted": [
            4.83
          ],
          "tolerance": 0.02,
          "absTolerance": 0.05
        },
        {
          "id": "pct_n2",
          "label": "N₂ in dry products",
          "unit": "%",
          "accepted": [
            81.42
          ],
          "tolerance": 0.02,
          "absTolerance": 0.1
        },
        {
          "id": "pct_co2",
          "label": "CO₂ in dry products",
          "unit": "%",
          "accepted": [
            11.87
          ],
          "tolerance": 0.02,
          "absTolerance": 0.1
        },
        {
          "id": "pct_so2",
          "label": "SO₂ in dry products",
          "unit": "%",
          "accepted": [
            1.88
          ],
          "tolerance": 0.02,
          "absTolerance": 0.05
        }
      ],
      "answerSummary": "Actual air $=16.76\\ \\text{kg}$; dry products: $\\text{O}_2$ $4.83\\%$, $\\text{N}_2$ $81.42\\%$, $\\text{CO}_2$ $11.87\\%$, $\\text{SO}_2$ $1.88\\%$",
      "solutionSteps": [
        "$\\text{O}_2$ needed $=0.50\\times \\frac{32}{12}+0.20\\times \\frac{16}{2}+0.15\\times \\frac{32}{32}=1.3333+1.6000+0.1500=3.0833\\ \\text{kg}$.",
        "Theoretical air $=3.0833\\times \\frac{100}{23}=13.41\\ \\text{kg}$; Actual air $=13.41\\times 1.25=16.76\\ \\text{kg}$.",
        "Excess $\\text{O}_2=0.25\\times 3.0833=0.771\\ \\text{kg}$; $\\text{N}_2=16.76\\times 0.77+0.09=12.993\\ \\text{kg}$; $\\text{CO}_2=0.50\\times \\frac{44}{12}+0.06=1.893\\ \\text{kg}$; $\\text{SO}_2=0.15\\times \\frac{64}{32}=0.300\\ \\text{kg}$.",
        "Common mistake: $16.76-13.41=3.35\\ \\text{kg}$ is the excess AIR. Only $23\\%$ of it is oxygen: $3.35\\times 0.23=0.771\\ \\text{kg}$."
      ],
      "solutionTable": {
        "headers": [
          "Dry product",
          "Mass (kg)",
          "% by mass"
        ],
        "rows": [
          [
            "Excess $\\text{O}_2$",
            "$0.771$",
            "$4.83\\%$"
          ],
          [
            "$\\text{N}_2$",
            "$12.993$",
            "$81.42\\%$"
          ],
          [
            "$\\text{CO}_2$",
            "$1.893$",
            "$11.87\\%$"
          ],
          [
            "$\\text{SO}_2$",
            "$0.300$",
            "$1.88\\%$"
          ],
          [
            "Total",
            "$15.957$",
            "$100\\%$"
          ]
        ]
      },
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "8.1-q6",
      "number": 6,
      "type": "multipart",
      "prompt": "Calculate the mass of air required per kilogram of fuel burnt which has the following percentage composition by mass: $38\\%$ $\\text{CH}_4$, $29.24\\%$ $\\text{C}_2\\text{H}_6$, $10\\%$ $CO$, $15\\%$ $\\text{H}_2$, $5.76\\%$ $\\text{O}_2$ and $2\\%$ ash. Also calculate the mass of dry products of combustion if $25\\%$ excess of air is used for complete combustion. (Assume the air to be a mixture of $23\\%$ $\\text{O}_2$ and $77\\%$ $\\text{N}_2$ by mass.)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "fields": [
        {
          "id": "theo_air",
          "label": "Theoretical air required",
          "unit": "kg",
          "accepted": [
            16.57
          ],
          "tolerance": 0.02
        },
        {
          "id": "actual_air",
          "label": "Actual air (25% excess)",
          "unit": "kg",
          "accepted": [
            20.71
          ],
          "tolerance": 0.02
        },
        {
          "id": "mass_o2",
          "label": "Excess O₂ mass",
          "unit": "kg",
          "accepted": [
            0.953
          ],
          "tolerance": 0.02,
          "absTolerance": 0.02
        },
        {
          "id": "mass_n2",
          "label": "N₂ mass",
          "unit": "kg",
          "accepted": [
            15.949
          ],
          "tolerance": 0.02
        },
        {
          "id": "mass_co2",
          "label": "CO₂ mass",
          "unit": "kg",
          "accepted": [
            2.06
          ],
          "tolerance": 0.02
        },
        {
          "id": "mass_total",
          "label": "Total dry products mass",
          "unit": "kg",
          "accepted": [
            18.962,
            18.96
          ],
          "tolerance": 0.02
        }
      ],
      "answerSummary": "Theoretical air $=16.57\\ \\text{kg}$; actual air $=20.71\\ \\text{kg}$; dry products $=18.96\\ \\text{kg}$",
      "solutionSteps": [
        "$\\text{CH}_4+2\\text{O}_2\\rightarrow \\text{CO}_2+2\\text{H}_2\\text{O}$ ($16:64:44$); $\\text{C}_2\\text{H}_6+3\\frac{1}{2}\\text{O}_2\\rightarrow 2\\text{CO}_2+3\\text{H}_2\\text{O}$ ($30:112:88$); $CO+\\frac{1}{2}\\text{O}_2\\rightarrow \\text{CO}_2$ ($28:16:44$); $\\text{H}_2+\\frac{1}{2}\\text{O}_2\\rightarrow \\text{H}_2\\text{O}$ ($2:16$).",
        "$\\text{O}_2$ for combustion $=0.38\\times \\frac{64}{16}+0.2924\\times \\frac{112}{30}+0.10\\times \\frac{16}{28}+0.15\\times \\frac{16}{2}=1.5200+1.0916+0.0571+1.2000=3.8688\\ \\text{kg}$.",
        "$\\text{O}_2$ from air $=3.8688-0.0576=3.8112\\ \\text{kg}$. Theoretical air $=3.8112\\times \\frac{100}{23}=16.57\\ \\text{kg}$; Actual air $=16.57\\times 1.25=20.71\\ \\text{kg}$.",
        "Excess $\\text{O}_2=0.25\\times 3.8112=0.953\\ \\text{kg}$; $\\text{N}_2=20.71\\times 0.77=15.949\\ \\text{kg}$.",
        "$$\\text{CO}_2=0.38\\times \\frac{44}{16}+0.2924\\times \\frac{88}{30}+0.10\\times \\frac{44}{28}=1.0450+0.8577+0.1571=2.060\\ \\text{kg}.$$"
      ],
      "solutionTable": {
        "headers": [
          "Dry product",
          "Mass (kg)",
          "% by mass"
        ],
        "rows": [
          [
            "Excess $\\text{O}_2$",
            "$0.953$",
            "$5.02\\%$"
          ],
          [
            "$\\text{N}_2$",
            "$15.949$",
            "$84.11\\%$"
          ],
          [
            "$\\text{CO}_2$",
            "$2.060$",
            "$10.86\\%$"
          ],
          [
            "Total",
            "$18.962$",
            "$100\\%$"
          ]
        ]
      },
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "8.1-q7",
      "number": 7,
      "type": "multipart",
      "prompt": "Calculate the mass of air required per kilogram of coal if $40\\%$ excess of air is used for complete combustion. Coal contains $65\\%$ carbon, $16\\%$ sulfur, $5\\%$ hydrogen, $3\\%$ oxygen and $11\\%$ nitrogen. Also calculate the percentage composition by mass of the dry products of combustion. ($C=12$, $S=32$, $H=1$; assume the air to be a mixture of $20\\%$ $\\text{O}_2$ and $80\\%$ $\\text{N}_2$ by mass.)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "fields": [
        {
          "id": "actual_air",
          "label": "Actual air required (40% excess)",
          "unit": "kg",
          "accepted": [
            15.84
          ],
          "tolerance": 0.02
        },
        {
          "id": "pct_o2",
          "label": "Excess O₂ in dry products",
          "unit": "%",
          "accepted": [
            5.52
          ],
          "tolerance": 0.02,
          "absTolerance": 0.05
        },
        {
          "id": "pct_n2",
          "label": "N₂ in dry products",
          "unit": "%",
          "accepted": [
            77.99
          ],
          "tolerance": 0.02,
          "absTolerance": 0.1
        },
        {
          "id": "pct_co2",
          "label": "CO₂ in dry products",
          "unit": "%",
          "accepted": [
            14.54
          ],
          "tolerance": 0.02,
          "absTolerance": 0.1
        },
        {
          "id": "pct_so2",
          "label": "SO₂ in dry products",
          "unit": "%",
          "accepted": [
            1.95
          ],
          "tolerance": 0.02,
          "absTolerance": 0.05
        }
      ],
      "answerSummary": "Actual air $=15.84\\ \\text{kg}$; dry products: $\\text{O}_2$ $5.52\\%$, $\\text{N}_2$ $77.99\\%$, $\\text{CO}_2$ $14.54\\%$, $\\text{SO}_2$ $1.95\\%$",
      "solutionSteps": [
        "$\\text{O}_2$ for combustion $=0.65\\times \\frac{32}{12}+0.16\\times \\frac{32}{32}+0.05\\times \\frac{16}{2}=1.7333+0.1600+0.4000=2.2933\\ \\text{kg}$.",
        "$\\text{O}_2$ from air $=2.2933-0.03=2.2633\\ \\text{kg}$. Theoretical air $=2.2633\\times \\frac{100}{20}=11.32\\ \\text{kg}$; Actual air $=11.32\\times 1.40=15.84\\ \\text{kg}$.",
        "Excess $\\text{O}_2=0.40\\times 2.2633=0.905\\ \\text{kg}$; $\\text{N}_2=15.84\\times 0.80+0.11=12.785\\ \\text{kg}$.",
        "$\\text{CO}_2=0.65\\times \\frac{44}{12}=2.383\\ \\text{kg}$; $\\text{SO}_2=0.16\\times \\frac{64}{32}=0.320\\ \\text{kg}$."
      ],
      "solutionTable": {
        "headers": [
          "Dry product",
          "Mass (kg)",
          "% by mass"
        ],
        "rows": [
          [
            "Excess $\\text{O}_2$",
            "$0.905$",
            "$5.52\\%$"
          ],
          [
            "$\\text{N}_2$",
            "$12.785$",
            "$77.99\\%$"
          ],
          [
            "$\\text{CO}_2$",
            "$2.383$",
            "$14.54\\%$"
          ],
          [
            "$\\text{SO}_2$",
            "$0.320$",
            "$1.95\\%$"
          ],
          [
            "Total",
            "$16.393$",
            "$100\\%$"
          ]
        ]
      },
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "8.1-q8",
      "number": 8,
      "type": "multipart",
      "prompt": "Calculate the mass of air required per one kilogram of oil if $30\\%$ excess air is used for complete combustion. The oil contains $50\\%$ carbon (C), $15\\%$ hydrogen ($\\text{H}_2$), $15\\%$ sulfur (S), $5\\%$ methane ($\\text{CH}_4$), $6\\%$ carbon dioxide ($\\text{CO}_2$) and $9\\%$ nitrogen ($\\text{N}_2$). Also calculate the percentage of dry products. (Assume air to be a mixture of $20\\%$ oxygen and $80\\%$ nitrogen by mass.)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "fields": [
        {
          "id": "actual_air",
          "label": "Actual air required (30% excess)",
          "unit": "kg",
          "accepted": [
            18.74
          ],
          "tolerance": 0.02
        },
        {
          "id": "pct_o2",
          "label": "Excess O₂ in dry products",
          "unit": "%",
          "accepted": [
            4.73
          ],
          "tolerance": 0.02,
          "absTolerance": 0.05
        },
        {
          "id": "pct_n2",
          "label": "N₂ in dry products",
          "unit": "%",
          "accepted": [
            82.52
          ],
          "tolerance": 0.02,
          "absTolerance": 0.1
        },
        {
          "id": "pct_co2",
          "label": "CO₂ in dry products",
          "unit": "%",
          "accepted": [
            11.11
          ],
          "tolerance": 0.02,
          "absTolerance": 0.1
        },
        {
          "id": "pct_so2",
          "label": "SO₂ in dry products",
          "unit": "%",
          "accepted": [
            1.64
          ],
          "tolerance": 0.02,
          "absTolerance": 0.05
        }
      ],
      "answerSummary": "Actual air $=18.74\\ \\text{kg}$; dry products: $\\text{O}_2$ $4.73\\%$, $\\text{N}_2$ $82.52\\%$, $\\text{CO}_2$ $11.11\\%$, $\\text{SO}_2$ $1.64\\%$",
      "solutionSteps": [
        "$\\text{O}_2$ needed $=0.50\\times \\frac{32}{12}+0.15\\times \\frac{16}{2}+0.15\\times \\frac{32}{32}+0.05\\times \\frac{64}{16}=1.3333+1.2000+0.1500+0.2000=2.8833\\ \\text{kg}$.",
        "Theoretical air $=2.8833\\times \\frac{100}{20}=14.42\\ \\text{kg}$; Actual air $=14.42\\times 1.30=18.74\\ \\text{kg}$.",
        "Excess $\\text{O}_2=0.30\\times 2.8833=0.865\\ \\text{kg}$; $\\text{N}_2=18.74\\times 0.80+0.09=15.083\\ \\text{kg}$; $\\text{SO}_2=0.15\\times \\frac{64}{32}=0.300\\ \\text{kg}$.",
        "$$\\text{CO}_2=0.50\\times \\frac{44}{12}+0.05\\times \\frac{44}{16}+0.06=1.8333+0.1375+0.06=2.031\\ \\text{kg}.$$"
      ],
      "solutionTable": {
        "headers": [
          "Dry product",
          "Mass (kg)",
          "% by mass"
        ],
        "rows": [
          [
            "Excess $\\text{O}_2$",
            "$0.865$",
            "$4.73\\%$"
          ],
          [
            "$\\text{N}_2$",
            "$15.083$",
            "$82.52\\%$"
          ],
          [
            "$\\text{CO}_2$",
            "$2.031$",
            "$11.11\\%$"
          ],
          [
            "$\\text{SO}_2$",
            "$0.300$",
            "$1.64\\%$"
          ],
          [
            "Total",
            "$18.279$",
            "$100\\%$"
          ]
        ]
      },
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "8.1-q9",
      "number": 9,
      "type": "mcq",
      "prompt": "A fuel oil contains: $C=85\\%$, $H=13\\%$, $S=1\\%$ and ash $=1\\%$. What is the theoretical oxygen required per $1\\ \\text{kg}$ of fuel?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$3.52\\ \\text{kg}$"
        },
        {
          "key": "b",
          "label": "$4.25\\ \\text{kg}$"
        },
        {
          "key": "c",
          "label": "$4.05\\ \\text{kg}$"
        },
        {
          "key": "d",
          "label": "$3.32\\ \\text{kg}$"
        }
      ],
      "correctOption": "d",
      "answerSummary": "(d) $3.32\\ \\text{kg}$",
      "solutionSteps": [
        "$$\\text{O}_2=0.85\\times \\frac{32}{12}+0.13\\times \\frac{16}{2}+0.01\\times \\frac{32}{32}=2.267+1.040+0.010=3.317\\ \\text{kg}.$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "8.1-q10",
      "number": 10,
      "type": "mcq",
      "prompt": "Liquid fuel has the following analysis: $53.4\\%$ heptane ($\\text{C}_7\\text{H}_{16}$), $45.6\\%$ octane ($\\text{C}_8\\text{H}_{18}$) and $1\\%$ oxygen ($\\text{O}_2$). The theoretical quantity of air required for complete combustion of $100\\ \\text{g}$ of this fuel is… (Assume that the air contains $77\\%$ $\\text{N}_2$.)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$1689.85\\ \\text{g}$"
        },
        {
          "key": "b",
          "label": "$1518.9\\ \\text{g}$"
        },
        {
          "key": "c",
          "label": "$1508.6\\ \\text{g}$"
        },
        {
          "key": "d",
          "label": "$1479.4\\ \\text{g}$"
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) $1508.6\\ \\text{g}$",
      "solutionSteps": [
        "$\\text{C}_7\\text{H}_{16}+11\\text{O}_2\\rightarrow 7\\text{CO}_2+8\\text{H}_2\\text{O}$ ($100:352$); $\\text{C}_8\\text{H}_{18}+12\\frac{1}{2}\\text{O}_2\\rightarrow 8\\text{CO}_2+9\\text{H}_2\\text{O}$ ($114:400$).",
        "$$\\text{O}_2=53.4\\times \\frac{352}{100}+45.6\\times \\frac{400}{114}-1=187.97+160-1=346.97\\ \\text{g}.$$",
        "Air $=346.97\\times \\frac{100}{23}=1508.6\\ \\text{g}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "8.1-q11",
      "number": 11,
      "type": "mcq",
      "prompt": "The amount of oxygen required for combustion of $1\\ \\text{kg}$ of coal will be ______ if you know that the coal contains $76\\% C$, $5.2\\% H$, $12.8\\%$ $\\text{O}_2$ and $1.2\\% S$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$3.226\\ \\text{kg}$"
        },
        {
          "key": "b",
          "label": "$6.223\\ \\text{kg}$"
        },
        {
          "key": "c",
          "label": "$2.632\\ \\text{kg}$"
        },
        {
          "key": "d",
          "label": "$2.326\\ \\text{kg}$"
        }
      ],
      "correctOption": "d",
      "answerSummary": "(d) $2.326\\ \\text{kg}$",
      "solutionSteps": [
        "$$\\text{O}_2=0.76\\times \\frac{32}{12}+0.052\\times \\frac{16}{2}+0.012\\times \\frac{32}{32}-0.128$$",
        "$$=2.0267+0.4160+0.0120-0.1280=2.327\\ \\text{kg}\\approx 2.326\\ \\text{kg}.$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "8.1-q12",
      "number": 12,
      "type": "mcq",
      "prompt": "Find the volume of air required for complete combustion of $1\\ \\text{m}^3$ of acetylene ($\\text{C}_2\\text{H}_2$) gas. (Air contains $21\\%$ $\\text{O}_2$ by volume.)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$10.6\\ \\text{m}^3$"
        },
        {
          "key": "b",
          "label": "$12.0\\ \\text{m}^3$"
        },
        {
          "key": "c",
          "label": "$11.9\\ \\text{m}^3$"
        },
        {
          "key": "d",
          "label": "$12.1\\ \\text{m}^3$"
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) $11.9\\ \\text{m}^3$",
      "solutionSteps": [
        "$\\text{C}_2\\text{H}_2+2\\frac{1}{2}\\text{O}_2\\rightarrow 2\\text{CO}_2+\\text{H}_2\\text{O}$. For gases, volume ratio = mole ratio, so $1\\ \\text{m}^3$ $\\text{C}_2\\text{H}_2$ needs $2.5\\ \\text{m}^3$ $\\text{O}_2$.",
        "Air $=2.5\\times \\frac{100}{21}=11.9\\ \\text{m}^3$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "8.1-q13",
      "number": 13,
      "type": "mcq",
      "prompt": "A hydrocarbon fuel burns with excess air. Which of the following products will be present in the combustion products?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$\\text{CO}_2$, $\\text{H}_2\\text{O}$, $\\text{O}_2$ and $\\text{N}_2$"
        },
        {
          "key": "b",
          "label": "$CO$, $\\text{H}_2$ and $\\text{CO}_2$"
        },
        {
          "key": "c",
          "label": "$\\text{CH}_4$, $\\text{H}_2\\text{O}$ and $\\text{CO}_2$"
        },
        {
          "key": "d",
          "label": "$\\text{CO}_2$ and $\\text{O}_2$ only"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) $\\text{CO}_2$, $\\text{H}_2\\text{O}$, $\\text{O}_2$ and $\\text{N}_2$",
      "solutionSteps": [
        "C gives $\\text{CO}_2$ and H gives $\\text{H}_2\\text{O}$. The unused $\\text{O}_2$ and all of the $\\text{N}_2$ of the air leave with them."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "8.1-q14",
      "number": 14,
      "type": "mcq",
      "prompt": "The theoretical mass of air required for the combustion of $1\\ \\text{kg}$ of hydrocarbon fuel with a composition of $85\\%$ carbon and $15\\%$ hydrogen by mass is $15.072\\ \\text{kg}$. If $20\\%$ excess air was used, the mass of nitrogen in the dry products is… (Air contains $23\\%$ oxygen by mass.)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$0.694\\ \\text{kg}$"
        },
        {
          "key": "b",
          "label": "$13.926\\ \\text{kg}$"
        },
        {
          "key": "c",
          "label": "$18.086\\ \\text{kg}$"
        },
        {
          "key": "d",
          "label": "$15.069\\ \\text{kg}$"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) $13.926\\ \\text{kg}$",
      "solutionSteps": [
        "Actual air $=15.072\\times 1.20=18.086\\ \\text{kg}$.",
        "$$\\text{N}_2=18.086\\times \\frac{77}{100}=13.926\\ \\text{kg}.$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "8.1-q15",
      "number": 15,
      "type": "mcq",
      "prompt": "A fuel gas contains $50\\%$ methane ($\\text{CH}_4$), $40\\%$ carbon monoxide ($CO$) and $10\\%$ nitrogen ($\\text{N}_2$) by mass. If $1\\ \\text{kg}$ of this gas is burned with $25\\%$ excess air by mass, the mass of air is… (Air contains $23\\%$ oxygen by mass.)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$12.107\\ \\text{kg}$"
        },
        {
          "key": "b",
          "label": "$2.228\\ \\text{kg}$"
        },
        {
          "key": "c",
          "label": "$24.211\\ \\text{kg}$"
        },
        {
          "key": "d",
          "label": "$9.686\\ \\text{kg}$"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) $12.107\\ \\text{kg}$",
      "solutionSteps": [
        "$$\\text{O}_2=0.50\\times \\frac{64}{16}+0.40\\times \\frac{16}{28}=2.000+0.2286=2.2286\\ \\text{kg}.$$",
        "Theoretical air $=2.2286\\times \\frac{100}{23}=9.69\\ \\text{kg}$; Actual air $=9.69\\times 1.25=12.11\\ \\text{kg}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "8.1-q16",
      "number": 16,
      "type": "mcq",
      "prompt": "Which one of the following statements about this reaction is FALSE? $\\text{CH}_4(g)+2\\text{O}_2(g)\\rightarrow \\text{CO}_2(g)+2\\text{H}_2\\text{O}(g)$",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "If $32.0\\ \\text{g}$ of oxygen reacts with excess methane, the maximum amount of $\\text{CO}_2$ produced will be $22.0\\ \\text{g}$."
        },
        {
          "key": "b",
          "label": "At STP, if $11.2\\ \\text{L}$ of methane react with an excess of oxygen, the volume of $\\text{CO}_2$ produced is $\\left(\\frac{44}{16}\\right)(11.2)\\ \\text{L}$."
        },
        {
          "key": "c",
          "label": "If $16.0\\ \\text{g}$ of methane reacts with $64.0\\ \\text{g}$ of oxygen, the combined masses of the products will be $80.0\\ \\text{g}$."
        },
        {
          "key": "d",
          "label": "At STP, if $22.4\\ \\text{L}$ of methane reacts with $64.0\\ \\text{g}$ of oxygen, $22.4\\ \\text{L}$ of $\\text{CO}_2$ can be produced."
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b)",
      "solutionSteps": [
        "$1\\ \\text{mol}$ $\\text{CH}_4$ gives $1\\ \\text{mol}$ $\\text{CO}_2$, so $11.2\\ \\text{L}$ $\\text{CH}_4$ gives $11.2\\ \\text{L}$ $\\text{CO}_2$. The ratio $\\frac{44}{16}$ is a mass ratio, not a volume ratio.",
        "(a) $32\\ \\text{g}$ $\\text{O}_2=1\\ \\text{mol}\\rightarrow \\frac{1}{2}\\ \\text{mol}$ $\\text{CO}_2=22\\ \\text{g}$ ✓ (c) mass is conserved ✓ (d) $1\\ \\text{mol}$ $\\text{CH}_4+2\\ \\text{mol}$ $\\text{O}_2\\rightarrow 1\\ \\text{mol}$ $\\text{CO}_2=22.4\\ \\text{L}$ ✓"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "8.1-q17",
      "number": 17,
      "type": "mcq",
      "prompt": "A fuel requires $3.8\\ \\text{kg}$ of $\\text{O}_2$ for combustion. If $30\\%$ excess air is used, what is the mass of excess oxygen in the dry products? (Assume that air consists of $23\\%$ $\\text{O}_2$ and $77\\%$ $\\text{N}_2$.)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$1.14\\ \\text{kg}$"
        },
        {
          "key": "b",
          "label": "$0.85\\ \\text{kg}$"
        },
        {
          "key": "c",
          "label": "$0.50\\ \\text{kg}$"
        },
        {
          "key": "d",
          "label": "$1.34\\ \\text{kg}$"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) $1.14\\ \\text{kg}$",
      "solutionSteps": [
        "$30\\%$ excess air carries $30\\%$ excess $\\text{O}_2$.",
        "Excess $\\text{O}_2=3.8\\times \\frac{30}{100}=1.14\\ \\text{kg}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "8.1-q18",
      "number": 18,
      "type": "mcq",
      "prompt": "The fuel oil has the following composition: $90\\% C$, $3.5\\% H$, $3\\% O$, $1\\% N$, $1\\% S$, with the remainder being ash. If the amount of air required for the combustion of $1\\ \\text{kg}$ of fuel is $19.95\\ \\text{kg}$ using $50\\%$ excess air, calculate the mass of $\\text{N}_2$ in the dry products. (Air: $20\\%$ $\\text{O}_2$ and $80\\%$ $\\text{N}_2$ by mass.)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$15.97\\ \\text{kg}$"
        },
        {
          "key": "b",
          "label": "$15.09\\ \\text{kg}$"
        },
        {
          "key": "c",
          "label": "$15.96\\ \\text{kg}$"
        },
        {
          "key": "d",
          "label": "$15.07\\ \\text{kg}$"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) $15.97\\ \\text{kg}$",
      "solutionSteps": [
        "$\\text{N}_2$ from air $=19.95\\times \\frac{80}{100}=15.96\\ \\text{kg}$.",
        "$\\text{N}_2$ from the fuel $=0.01\\times 1=0.01\\ \\text{kg}$. Total $\\text{N}_2=15.97\\ \\text{kg}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "8.1-q19",
      "number": 19,
      "type": "mcq",
      "prompt": "Which of the following statements about dry combustion products is correct?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "They include water vapour and oxygen."
        },
        {
          "key": "b",
          "label": "They consist of $\\text{CO}_2$, $\\text{N}_2$, $\\text{H}_2\\text{O}$ and any excess $\\text{O}_2$."
        },
        {
          "key": "c",
          "label": "They include carbon residue."
        },
        {
          "key": "d",
          "label": "They consist of $\\text{CO}_2$, all $\\text{N}_2$, and any excess $\\text{O}_2$."
        }
      ],
      "correctOption": "d",
      "answerSummary": "(d) $\\text{CO}_2$, all $\\text{N}_2$, and any excess $\\text{O}_2$",
      "solutionSteps": [
        "\"Dry\" means that $\\text{H}_2\\text{O}$ is not counted. Carbon residue is a solid, not a product gas."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "8.1-q20",
      "number": 20,
      "type": "mcq",
      "prompt": "$1\\ \\text{kg}$ of oil required $6.2\\ \\text{kg}$ of $\\text{O}_2$. If we used $30\\%$ excess air, what will be the total amount of air for combustion? (Assume the air is a mixture of $20\\%$ $\\text{O}_2$ and $80\\%$ $\\text{N}_2$.)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$31\\ \\text{kg}$"
        },
        {
          "key": "b",
          "label": "$28.7\\ \\text{kg}$"
        },
        {
          "key": "c",
          "label": "$40.3\\ \\text{kg}$"
        },
        {
          "key": "d",
          "label": "$13.4\\ \\text{kg}$"
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) $40.3\\ \\text{kg}$",
      "solutionSteps": [
        "Theoretical air $=6.2\\times \\frac{100}{20}=31\\ \\text{kg}$.",
        "Actual air $=31\\times 1.30=40.3\\ \\text{kg}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "8.1-q21",
      "number": 21,
      "type": "mcq",
      "prompt": "Calculate the amount of $\\text{CO}_2$ gas produced from combustion of $1\\ \\text{kg}$ of fuel composed of $4.78\\%$ $\\text{C}_2\\text{H}_4$, $6.5\\%$ $\\text{CO}_2$ and $15\\% H$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$0.215\\ \\text{kg}$"
        },
        {
          "key": "b",
          "label": "$0.15\\ \\text{kg}$"
        },
        {
          "key": "c",
          "label": "$0.521\\ \\text{kg}$"
        },
        {
          "key": "d",
          "label": "$0.51\\ \\text{kg}$"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) $0.215\\ \\text{kg}$",
      "solutionSteps": [
        "$\\text{C}_2\\text{H}_4+3\\text{O}_2\\rightarrow 2\\text{CO}_2+2\\text{H}_2\\text{O}$: $28\\ \\text{g}$ $\\text{C}_2\\text{H}_4$ gives $2\\times 44=88\\ \\text{g}$ $\\text{CO}_2$.",
        "$\\text{CO}_2=0.0478\\times \\frac{88}{28}+0.065$ (already in the fuel) $=0.150+0.065=0.215\\ \\text{kg}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "8.1-q22",
      "number": 22,
      "type": "mcq",
      "prompt": "The fuel oil contains carbon (C), hydrogen (H), sulfur (S) and ash. If $40\\%$ excess air is supplied for complete combustion, the dry product of combustion contains:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$\\text{O}_2(g)$, $\\text{CO}_2(g)$, $\\text{N}_2(g)$, $\\text{SO}_2(g)$"
        },
        {
          "key": "b",
          "label": "$\\text{CO}_2(g)$, $\\text{N}_2(g)$, $\\text{H}_2(g)$ and $\\text{SO}_2(g)$"
        },
        {
          "key": "c",
          "label": "$\\text{CO}_2(g)$, $\\text{SO}_2(g)$, $\\text{O}_2(g)$, $\\text{H}_2(g)$"
        },
        {
          "key": "d",
          "label": "$\\text{CO}_2(g)$, $\\text{N}_2(g)$, $\\text{O}_2(g)$ and $\\text{H}_2(g)$"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) $\\text{O}_2$, $\\text{CO}_2$, $\\text{N}_2$, $\\text{SO}_2$",
      "solutionSteps": [
        "$C\\rightarrow \\text{CO}_2$, $S\\rightarrow \\text{SO}_2$, plus $\\text{N}_2$ of the air and the excess $\\text{O}_2$. All $\\text{H}_2$ burns to $\\text{H}_2\\text{O}$, which is not a dry product."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "8.1-q23",
      "number": 23,
      "type": "mcq",
      "prompt": "Which of the following reactions is NOT involved in combustion calculations?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$\\text{N}_2+\\text{O}_2\\rightarrow 2\\text{NO}$"
        },
        {
          "key": "b",
          "label": "$\\text{H}_2+\\frac{1}{2}\\text{O}_2\\rightarrow \\text{H}_2\\text{O}$"
        },
        {
          "key": "c",
          "label": "$\\text{CH}_4+2\\text{O}_2\\rightarrow \\text{CO}_2+2\\text{H}_2\\text{O}$"
        },
        {
          "key": "d",
          "label": "$C+\\text{O}_2\\rightarrow \\text{CO}_2$"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) $\\text{N}_2+\\text{O}_2\\rightarrow 2\\text{NO}$",
      "solutionSteps": [
        "Nitrogen is treated as inert: all of it leaves with the dry products as $\\text{N}_2$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "8.1-q24",
      "number": 24,
      "type": "mcq",
      "prompt": "During combustion, the dry air required to burn $1\\ \\text{kg}$ of carbon completely may be around:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$11\\ \\text{kg}$"
        },
        {
          "key": "b",
          "label": "$2\\ \\text{kg}$"
        },
        {
          "key": "c",
          "label": "$20\\ \\text{kg}$"
        },
        {
          "key": "d",
          "label": "$38\\ \\text{kg}$"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) $11\\ \\text{kg}$",
      "solutionSteps": [
        "$C+\\text{O}_2\\rightarrow \\text{CO}_2$: $\\text{O}_2=1\\times \\frac{32}{12}=2.667\\ \\text{kg}$.",
        "Air $=2.667\\times \\frac{100}{23}=11.59\\ \\text{kg}$, so the closest choice is $11\\ \\text{kg}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "8.1-q25",
      "number": 25,
      "type": "mcq",
      "prompt": "The amount of oxygen required for combustion of $1\\ \\text{kg}$ of fuel will be ______ if you know that $20\\%$ of excess air is used and the oil contains $85\\% C$ and $15\\% H$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$3.467\\ \\text{kg}$"
        },
        {
          "key": "b",
          "label": "$5.6\\ \\text{kg}$"
        },
        {
          "key": "c",
          "label": "$8\\ \\text{kg}$"
        },
        {
          "key": "d",
          "label": "$10.5\\ \\text{kg}$"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) $3.467\\ \\text{kg}$",
      "solutionSteps": [
        "$\\text{O}_2$ required $=0.85\\times \\frac{32}{12}+0.15\\times \\frac{16}{2}=2.267+1.200=3.467\\ \\text{kg}$.",
        "The excess air does not change the oxygen that the fuel requires."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "8.1-q26",
      "number": 26,
      "type": "mcq",
      "prompt": "$1\\ \\text{kg}$ of oil required $4.5\\ \\text{kg}$ of $\\text{O}_2$. If we used $25\\%$ excess air, what will be the total amount of air for combustion? (Air: $20\\%$ $\\text{O}_2$ by mass.)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$30.8\\ \\text{kg}$"
        },
        {
          "key": "b",
          "label": "$40.8\\ \\text{kg}$"
        },
        {
          "key": "c",
          "label": "$28.12\\ \\text{kg}$"
        },
        {
          "key": "d",
          "label": "$10.80\\ \\text{kg}$"
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) $28.12\\ \\text{kg}$",
      "solutionSteps": [
        "Theoretical air $=4.5\\times \\frac{100}{20}=22.5\\ \\text{kg}$.",
        "Total air $=22.5\\times 1.25=28.125\\ \\text{kg}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "8.1-q27",
      "number": 27,
      "type": "mcq",
      "prompt": "Calculate the amount of $\\text{CO}_2$ gas produced from combustion of $1\\ \\text{kg}$ of fuel composed of $85\\% C$ and $15\\% H$.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$11.3\\ \\text{kg}$"
        },
        {
          "key": "b",
          "label": "$5.20\\ \\text{kg}$"
        },
        {
          "key": "c",
          "label": "$7.80\\ \\text{kg}$"
        },
        {
          "key": "d",
          "label": "$3.11\\ \\text{kg}$"
        }
      ],
      "correctOption": "d",
      "answerSummary": "(d) $3.11\\ \\text{kg}$",
      "solutionSteps": [
        "$12\\ \\text{kg}$ C gives $44\\ \\text{kg}$ $\\text{CO}_2$.",
        "$\\text{CO}_2=0.85\\times \\frac{44}{12}=3.117\\ \\text{kg}$. Hydrogen gives $\\text{H}_2\\text{O}$ only."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "8.1-q28",
      "number": 28,
      "type": "mcq",
      "prompt": "If you know that the mass of air required for combustion of $1\\ \\text{kg}$ of fuel equals $26\\ \\text{kg}$ and $20\\%$ excess air is used, what will be the amount of excess $\\text{O}_2$? (Air: $20\\%$ $\\text{O}_2$ by mass.)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$0.21\\ \\text{kg}$"
        },
        {
          "key": "b",
          "label": "$1.56\\ \\text{kg}$"
        },
        {
          "key": "c",
          "label": "$0.898\\ \\text{kg}$"
        },
        {
          "key": "d",
          "label": "$1.04\\ \\text{kg}$"
        }
      ],
      "correctOption": "d",
      "answerSummary": "(d) $1.04\\ \\text{kg}$",
      "solutionSteps": [
        "Here $26\\ \\text{kg}$ is the theoretical air: $\\text{O}_2$ in it $=26\\times \\frac{20}{100}=5.2\\ \\text{kg}$.",
        "Excess $\\text{O}_2=5.2\\times \\frac{20}{100}=1.04\\ \\text{kg}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "8.1-q29",
      "number": 29,
      "type": "mcq",
      "prompt": "Determine the amount of $\\text{N}_2$ in the total air when $22\\ \\text{kg}$ of air is required for the combustion of $1\\ \\text{kg}$ of oil and $15\\%$ excess air is used. (Air: $80\\%$ $\\text{N}_2$ by mass.)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$18.8\\ \\text{kg}$"
        },
        {
          "key": "b",
          "label": "$17.7\\ \\text{kg}$"
        },
        {
          "key": "c",
          "label": "$20.24\\ \\text{kg}$"
        },
        {
          "key": "d",
          "label": "$15.5\\ \\text{kg}$"
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) $20.24\\ \\text{kg}$",
      "solutionSteps": [
        "Here $22\\ \\text{kg}$ is the theoretical air: Total air $=22\\times 1.15=25.3\\ \\text{kg}$.",
        "$$\\text{N}_2=25.3\\times \\frac{80}{100}=20.24\\ \\text{kg}.$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "8.1-q30",
      "number": 30,
      "type": "mcq",
      "prompt": "During the reaction of a hydrocarbon fuel with oxygen (process of combustion), heat is liberated due to:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "The rearrangement of valency electrons in the atoms involved."
        },
        {
          "key": "b",
          "label": "The heat absorbed from the environment."
        },
        {
          "key": "c",
          "label": "The system's environmental change."
        },
        {
          "key": "d",
          "label": "The reaction is endothermic."
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) The rearrangement of valency electrons in the atoms involved",
      "solutionSteps": [
        "Old bonds break and new, stronger bonds form ($\\text{CO}_2$, $\\text{H}_2\\text{O}$). Combustion is exothermic, so (b) and (d) are wrong."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    }
  ]
};
