/* Auto-generated chapter data module (includes workbook + audited source PDF questions) */
window.CHEM_DATA = window.CHEM_DATA || { lessons: {} };

window.CHEM_DATA.lessons["3.1"] = {
  "id": "3.1",
  "chapter": 3,
  "chapterTitle": "Alloys",
  "title": "Alloy Types, Freezing Point Curves & Phase Counting",
  "shortTitle": "Alloys & Cooling Curves",
  "questionCount": 14,
  "explanation": {
    "overview": "Pure metals are often too soft, melt at inconvenient temperatures, or corrode easily. By melting two or more elements together into an alloy, engineers tailor hardness, melting point, and corrosion resistance. This lesson classifies the three binary alloy systems — Solid Solution, Eutectic, and Intermetallic — and teaches you how to plot their freezing point curves, read melting/freezing ranges, and count states and phases in every region.",
    "readingTime": "9 min",
    "sections": [
      {
        "type": "prose",
        "heading": "What Is an Alloy & Why Do Engineers Make Them?",
        "paragraphs": [
          "An alloy is a metallic solid composed of two or more chemical elements — at least one of which must be a metal — melted together and allowed to solidify while retaining metallic properties.",
          "Pure metals are generally soft and susceptible to corrosion. Alloying solves these limitations for three main engineering purposes, and engineers identify alloy structures using four standard experimental methods."
        ]
      },
      {
        "type": "list",
        "heading": "Purposes of Making Alloys & Methods of Identification",
        "items": [
          "Purpose 1 — Increase hardness: pure iron is soft; adding $0.1\\text{–}1.5\\%$ carbon produces steel, which is dramatically harder.",
          "Purpose 2 — Lower the melting point: eutectic alloys melt well below either pure metal, enabling low-temperature casting and soldering.",
          "Purpose 3 — Increase corrosion resistance: alloying iron with chromium ($\\text{Fe} + \\text{Cr}$) produces corrosion-resistant stainless steel.",
          "Identification methods (4): (1) Thermal analysis (cooling curves / freezing point curves), (2) Microscopic examination, (3) Chemical analysis, and (4) X-ray diffraction."
        ]
      },
      {
        "type": "prose",
        "heading": "Type 1: Solid Solution Alloys",
        "paragraphs": [
          "In a solid solution alloy, the two metals are completely soluble (miscible) in BOTH the liquid state and the solid state — forming one homogeneous single-phase solid solution with no eutectic line.",
          "There are two atomic sub-types: Substitutional solid solutions (atoms of the parent metal and second metal have nearly the same atomic size and swap lattice sites, e.g. $\\text{Cu–Ni}$ or $\\text{Si–Ge}$) and Interstitial solid solutions (the parent metal atoms are much larger, so smaller solute atoms fit into the interstitial gaps between them, e.g. carbon in iron).",
          "On a temperature–composition freezing point diagram, a solid solution forms a closed lens bounded by an upper liquidus curve (initial freezing point) and a lower solidus curve (final freezing point / melting point). Notice two key features: there is NO maximum and NO minimum freezing point between the two pure metals, and for any intermediate alloy $\\text{M.P.} < \\text{F.P.}$ (freezing occurs over a temperature range). A horizontal tie line inside the lens connects the liquid composition (on the liquidus) to the solid crystal composition (on the solidus) in equilibrium at that temperature."
        ]
      },
      {
        "type": "diagram",
        "src": "diagrams/image28.png",
        "caption": "Atomic arrangement in substitutional (similar atomic radii) vs. interstitial (smaller solute atoms in host gaps) solid solution alloys."
      },
      {
        "type": "diagram",
        "src": "diagrams/image29.png",
        "caption": "Solid solution freezing point curve (Cu–Ni) showing the liquidus curve, solidus curve, single-phase solid solution region, and a horizontal tie line."
      },
      {
        "type": "prose",
        "heading": "Type 2: Eutectic Alloys",
        "paragraphs": [
          "In a eutectic alloy, the two metals are completely soluble in the liquid state, but completely INSOLUBLE in the solid state (e.g. $\\text{Cd–Bi}$, $\\text{Pb–Sb}$). Adding either metal lowers the freezing point of the other until the two liquidus curves meet in a V-shaped minimum at the Eutectic Point (C).",
          "The eutectic point is the single LOWEST melting/freezing temperature possible in the entire binary system. When a liquid of exact eutectic composition is cooled, it remains completely liquid until hitting the eutectic temperature, where it freezes sharply at ONE constant temperature directly into an intimate mixture of two separate solid phases (crystals of pure A and crystals of pure B) without passing through a pasty liquid+solid region.",
          "At the eutectic point itself, 2 states (Liquid, Solid) and 3 phases (Liquid solution, solid crystals of A, solid crystals of B) coexist in equilibrium."
        ]
      },
      {
        "type": "diagram",
        "src": "diagrams/image30.png",
        "caption": "Eutectic alloy freezing point curve (Cd–Bi) with liquidus curves meeting at eutectic point C and the horizontal eutectic line."
      },
      {
        "type": "prose",
        "heading": "Type 3: Intermetallic Alloys",
        "paragraphs": [
          "In an intermetallic alloy, the two metals are soluble in the liquid state, insoluble in the solid state, and react chemically with each other to form a new intermetallic compound with a definite formula and a crystal/grain structure different from either pure metal (e.g. $\\text{Mg–Ge}$ forming $\\text{Mg}_2\\text{Ge}$, or $\\text{Mg–Pb}$).",
          "Its freezing point diagram is immediately recognized by a sharp MAXIMUM melting-point peak at the compound's composition, flanked by TWO eutectic points (one for Metal A + Compound, and a second for Compound + Metal B) at two different horizontal eutectic melting lines. At the exact compound composition, the alloy melts and freezes sharply at one single temperature (the peak), just like a pure substance!"
        ]
      },
      {
        "type": "diagram",
        "src": "diagrams/image31.png",
        "caption": "Intermetallic alloy freezing point curve (Mg–Ge forming Mg₂Ge), showing the maximum melting peak and two flanking eutectic points."
      },
      {
        "type": "table",
        "heading": "Master Summary: Binary Alloy Types, Curve Signatures & State/Phase Counting",
        "intro": "Memorize the state ($S$) and phase ($P$) counts in every region — this is one of the highest-yield exam topics in Chapter 3.",
        "headers": [
          "Alloy Type",
          "Solubility (Liq / Sol)",
          "Curve Signature",
          "Above Curve (Liquid)",
          "Two-Phase Pocket",
          "Eutectic Point",
          "Below Eutectic / Solidus"
        ],
        "rows": [
          [
            "Solid Solution (e.g. Cu–Ni, Si–Ge)",
            "Soluble / Soluble",
            "Lens (liquidus + solidus); NO max, NO min",
            "1 state (L), 1 phase",
            "2 states (L, S), 2 phases",
            "None",
            "1 state (S), 1 phase (single solid solution)"
          ],
          [
            "Eutectic (e.g. Cd–Bi, Pb–Sb)",
            "Soluble / Insoluble",
            "Single MINIMUM freezing point (eutectic C)",
            "1 state (L), 1 phase",
            "2 states (L, S), 2 phases (L + A or L + B)",
            "2 states (L, S), 3 phases (L + A + B)",
            "1 state (S), 3 phases (eutectic + excess A or B — course count)"
          ],
          [
            "Intermetallic (e.g. Mg–Ge, Mg–Pb)",
            "Soluble / Insoluble + forms compound",
            "MAXIMUM peak (compound) + 2 eutectic dips",
            "1 state (L), 1 phase",
            "2 states (L, S), 2 phases (L + metal or L + compound)",
            "2 states (L, S), 3 phases (at each eutectic)",
            "1 state (S), 3 phases (eutectic + excess metal or compound)"
          ]
        ]
      },
      {
        "type": "diagram",
        "src": "diagrams/image32.png",
        "caption": "Visual summary of states (S) and phases (P) across every region of eutectic, intermetallic, and solid solution diagrams."
      },
      {
        "type": "prose",
        "heading": "How to Read Melting Point (M.P.) vs. Freezing Point (F.P.) from a Diagram",
        "paragraphs": [
          "For any off-eutectic composition (e.g. $40\\%$ Sb / $60\\%$ Pb on a eutectic curve), draw a vertical line at that composition:",
          "• Freezing Point (initial freezing on cooling): read the temperature where your vertical line first hits the UPPER liquidus curve. That is where the first solid crystals begin to form.",
          "• Melting Point (complete solidification / onset of melting on heating): read the temperature where your vertical line hits the LOWER horizontal eutectic line (or solidus curve in a solid solution). In an intermetallic system with two eutectic horizontals, make sure you use the eutectic horizontal directly underneath your composition's side of the compound peak!",
          "• Special sharp points: at the exact eutectic composition, at an exact intermetallic compound peak, or at $0\\%$ / $100\\%$ pure metal, $\\text{M.P.} = \\text{F.P.}$ sharply at one constant temperature."
        ]
      },
      {
        "type": "traps",
        "heading": "Common Exam Traps",
        "items": [
          {
            "title": "Writing '3 states' at the eutectic point",
            "detail": "At the eutectic point there are 3 PHASES (Liquid solution, solid crystals of A, solid crystals of B), but only 2 STATES of matter (Liquid and Solid)!"
          },
          {
            "title": "Swapping Melting Point and Freezing Point for off-eutectic alloys",
            "detail": "Freezing begins at the HIGHER temperature (the upper liquidus curve), while melting begins (and freezing finishes) at the LOWER temperature (the horizontal eutectic line or solidus). So $\\text{M.P.} \\le \\text{F.P.}$"
          },
          {
            "title": "Picking the wrong eutectic horizontal in an intermetallic diagram",
            "detail": "An intermetallic diagram has TWO different eutectic lines — one to the left of the compound peak and one to the right. Always drop vertically down to the horizontal line in YOUR alloy's sub-region (e.g. in Mg–Pb, $30\\%$ Pb melts at $460^{\\circ}\\text{C}$, whereas $90\\%$ Pb melts at $250^{\\circ}\\text{C}$)."
          },
          {
            "title": "Reading the tie line backwards in a solid solution diagram",
            "detail": "When cooling liquid composition W down to the liquidus point Z, trace the horizontal tie line across to the SOLIDUS curve (point N) to find the composition of the FIRST solid crystals — they are always enriched in the higher-melting component."
          }
        ]
      },
      {
        "type": "example",
        "title": "Reading Freezing Point, Melting Point, and Phases on a Eutectic Curve",
        "given": "In the $\\text{Cd–Bi}$ eutectic system, the eutectic lies at $40\\%$ Cd / $60\\%$ Bi and $150^{\\circ}\\text{C}$. Consider an alloy containing $60\\%$ Cd and $40\\%$ Bi whose vertical line crosses the Cd liquidus at $240^{\\circ}\\text{C}$.",
        "steps": [
          "Follow the vertical line at $60\\%$ Cd downward from the liquid region: it first touches the upper Cd liquidus curve at $240^{\\circ}\\text{C}$, so initial freezing begins at $\\text{F.P.} = 240^{\\circ}\\text{C}$.",
          "Between $240^{\\circ}\\text{C}$ and $150^{\\circ}\\text{C}$ (for example at $200^{\\circ}\\text{C}$), the alloy sits in the left pocket: Liquid $+$ solid Cd ($2$ states, $2$ phases).",
          "Upon reaching the horizontal eutectic line at $150^{\\circ}\\text{C}$, the remaining liquid freezes completely into eutectic solid, so complete solidification (and melting onset on reheating) occurs at $\\text{M.P.} = 150^{\\circ}\\text{C}$."
        ],
        "answer": "Initial F.P. = 240 °C; Complete solidification / M.P. = 150 °C; Phases at 200 °C = Liquid + solid Cd."
      },
      {
        "type": "example",
        "title": "Identifying Alloy Type Directly from Tabulated Data",
        "given": "Suppose a table of freezing points vs. $\\%$ B shows values: $650 \\to 610 \\to 570 \\to 500 \\to 460 \\to 551 \\to 250 \\to 327^{\\circ}\\text{C}$.",
        "steps": [
          "Scan the freezing points across composition: they fall from $650$ to a minimum at $460^{\\circ}\\text{C}$, RISE to a sharp peak at $551^{\\circ}\\text{C}$, fall again to a second minimum at $250^{\\circ}\\text{C}$, and rise to pure B ($327^{\\circ}\\text{C}$).",
          "A single minimum would be eutectic; no max/min with two rows (initial & final F.P.) would be solid solution; a MAXIMUM peak flanked by two minima is unmistakably an INTERMETALLIC alloy.",
          "At the peak composition ($551^{\\circ}\\text{C}$), the pure intermetallic compound melts and freezes sharply at $\\text{M.P.} = \\text{F.P.} = 551^{\\circ}\\text{C}$."
        ],
        "answer": "Intermetallic alloy with compound peak at 551 °C and two eutectic lines at 460 °C and 250 °C."
      }
    ]
  },
  "questions": [
    {
      "id": "3.1-q1",
      "number": 1,
      "type": "selfcheck",
      "prompt": "The following table gives the freezing points of mixtures of antimony ($\\text{Sb}$) and lead ($\\text{Pb}$).\n(1) Draw the freezing point curve and label all areas.\n(2) What type of alloy is formed, and why?\n(3) Determine the melting point and freezing point of a mixture containing $40\\%$ $\\text{Sb}$ and $60\\%$ $\\text{Pb}$.",
      "promptTable": {
        "headers": [
          "% Sb",
          "0%",
          "5%",
          "10%",
          "20%",
          "40%",
          "60%",
          "80%",
          "100%"
        ],
        "rows": [
          [
            "% Pb",
            "100%",
            "95%",
            "90%",
            "80%",
            "60%",
            "40%",
            "20%",
            "0%"
          ],
          [
            "F.P. (°C)",
            "327",
            "296",
            "260",
            "280",
            "395",
            "490",
            "570",
            "631"
          ]
        ]
      },
      "diagram": null,
      "diagramCaption": null,
      "selfCheckHint": "Plot F.P. (°C) on the y-axis vs. % Sb on the x-axis. Locate the single minimum at 10% Sb (260 °C), draw the horizontal eutectic line across 260 °C, label all 5 regions, and trace vertically at 40% Sb.",
      "answerSummary": "Eutectic alloy; Eutectic at $10\\%$ $\\text{Sb}$, $260^{\\circ}\\text{C}$; for $40\\%$ $\\text{Sb}$: $\\text{M.P.} = 260^{\\circ}\\text{C}$, $\\text{F.P.} = 395^{\\circ}\\text{C}$",
      "solutionSteps": [
        "(1) Plot F.P. ($^{\\circ}\\text{C}$) vs. $\\%$ $\\text{Sb}$ from $0\\%$ $\\text{Sb}$ ($327^{\\circ}\\text{C}$) down to $10\\%$ $\\text{Sb}$ ($260^{\\circ}\\text{C}$) and up to $100\\%$ $\\text{Sb}$ ($631^{\\circ}\\text{C}$), with a horizontal eutectic line at $260^{\\circ}\\text{C}$ (see solution diagram).",
        "(2) Eutectic alloy, because the two metals are completely soluble in the liquid state and insoluble in the solid state, showing a single minimum freezing point (eutectic point) at $10\\%$ $\\text{Sb}$ and $260^{\\circ}\\text{C}$.",
        "(3) For $40\\%$ $\\text{Sb}$ / $60\\%$ $\\text{Pb}$: freezing begins on the upper liquidus curve at $\\text{F.P.} = 395^{\\circ}\\text{C}$, and complete solidification / onset of melting occurs along the eutectic line at $\\text{M.P.} = 260^{\\circ}\\text{C}$."
      ],
      "solutionTable": null,
      "solutionDiagram": "diagrams/image33.png",
      "solutionDiagramCaption": "Solution freezing point diagram for Question 1 (Sb–Pb eutectic alloy)."
    },
    {
      "id": "3.1-q2",
      "number": 2,
      "type": "selfcheck",
      "prompt": "The following data were obtained for the $\\text{Mg–Pb}$ alloy system.\n(1) Draw the freezing point curve and label all areas.\n(2) What type of alloy is this, and why?\n(3) Find the melting point and freezing point of: (a) $30\\%$ $\\text{Pb}$, $70\\%$ $\\text{Mg}$; (b) $80\\%$ $\\text{Pb}$, $20\\%$ $\\text{Mg}$; (c) $90\\%$ $\\text{Pb}$, $10\\%$ $\\text{Mg}$.",
      "promptTable": {
        "headers": [
          "% Pb",
          "0%",
          "20%",
          "40%",
          "60%",
          "70%",
          "80%",
          "95%",
          "100%"
        ],
        "rows": [
          [
            "F.P. (°C)",
            "650",
            "610",
            "570",
            "500",
            "460",
            "551",
            "250",
            "327"
          ]
        ]
      },
      "diagram": null,
      "diagramCaption": null,
      "selfCheckHint": "Notice the freezing point drops to 460 °C (70% Pb), peaks at 551 °C (80% Pb), then drops to 250 °C (95% Pb). Draw TWO eutectic horizontal lines (460 °C on the left, 250 °C on the right) and read M.P. & F.P. for each composition.",
      "answerSummary": "Intermetallic alloy (compound peak at $80\\%$ $\\text{Pb}$, $551^{\\circ}\\text{C}$); (a) M.P. $460^{\\circ}\\text{C}$ / F.P. $\\approx 590^{\\circ}\\text{C}$; (b) $551^{\\circ}\\text{C}$ / $551^{\\circ}\\text{C}$; (c) M.P. $250^{\\circ}\\text{C}$ / F.P. $\\approx 400^{\\circ}\\text{C}$",
      "solutionSteps": [
        "(1) Plot F.P. vs. $\\%$ $\\text{Pb}$ with the compound peak at $80\\%$ $\\text{Pb}$ ($551^{\\circ}\\text{C}$) and two eutectic horizontal lines at $460^{\\circ}\\text{C}$ (left sub-diagram) and $250^{\\circ}\\text{C}$ (right sub-diagram).",
        "(2) Intermetallic alloy, because $\\text{Mg}$ and $\\text{Pb}$ chemically combine to form an intermetallic compound characterized by a maximum melting peak ($80\\%$ $\\text{Pb}$, $551^{\\circ}\\text{C}$) flanked by two eutectic points.",
        "(3a) $30\\%$ $\\text{Pb}$, $70\\%$ $\\text{Mg}$: $\\text{M.P.} = 460^{\\circ}\\text{C}$ (left eutectic line), $\\text{F.P.} \\approx 590^{\\circ}\\text{C}$ (midpoint on curve between $570$ and $610^{\\circ}\\text{C}$).",
        "(3b) $80\\%$ $\\text{Pb}$, $20\\%$ $\\text{Mg}$ (pure intermetallic compound): sharp $\\text{M.P.} = \\text{F.P.} = 551^{\\circ}\\text{C}$.",
        "(3c) $90\\%$ $\\text{Pb}$, $10\\%$ $\\text{Mg}$: $\\text{M.P.} = 250^{\\circ}\\text{C}$ (right eutectic line), $\\text{F.P.} \\approx 400^{\\circ}\\text{C}$ (on curve between $250$ and $551^{\\circ}\\text{C}$)."
      ],
      "solutionTable": null,
      "solutionDiagram": "diagrams/image34.png",
      "solutionDiagramCaption": "Solution freezing point diagram for Question 2 (Mg–Pb intermetallic alloy)."
    },
    {
      "id": "3.1-q3",
      "number": 3,
      "type": "selfcheck",
      "prompt": "The following data give the initial and final freezing points of $\\text{Si–Ge}$ alloys.\n(1) Draw the freezing point curve and label all areas.\n(2) What type of alloy is formed, and why?",
      "promptTable": {
        "headers": [
          "% Si",
          "0%",
          "25%",
          "40%",
          "62%",
          "80%",
          "90%",
          "100%"
        ],
        "rows": [
          [
            "Initial F.P. (°C)",
            "940",
            "1160",
            "1235",
            "1310",
            "1370",
            "1395",
            "1412"
          ],
          [
            "Final F.P. (°C)",
            "940",
            "1010",
            "1070",
            "1170",
            "1275",
            "1340",
            "1412"
          ]
        ]
      },
      "diagram": null,
      "diagramCaption": null,
      "selfCheckHint": "Plot both Initial F.P. (upper liquidus curve) and Final F.P. (lower solidus curve) joining pure Ge (940 °C) to pure Si (1412 °C). Label Liquid, Liquid ⇌ Solid, and Solid Solution.",
      "answerSummary": "Solid solution alloy (completely soluble in both liquid and solid states; no max or min freezing point)",
      "solutionSteps": [
        "(1) Plot both the initial freezing curve (liquidus) and final freezing curve (solidus) meeting at pure $\\text{Ge}$ ($940^{\\circ}\\text{C}$) and pure $\\text{Si}$ ($1412^{\\circ}\\text{C}$), forming a closed lens with Liquid above, Liquid $\\rightleftharpoons$ Solid inside, and Solid Solution below.",
        "(2) Solid solution alloy, because $\\text{Si}$ and $\\text{Ge}$ are completely miscible in both the liquid and solid states — there is no maximum and no minimum freezing point and no horizontal eutectic line."
      ],
      "solutionTable": null,
      "solutionDiagram": "diagrams/image35.png",
      "solutionDiagramCaption": "Solution freezing point diagram for Question 3 (Si–Ge solid solution alloy)."
    },
    {
      "id": "3.1-q4",
      "number": 4,
      "type": "selfcheck",
      "prompt": "$\\text{Pb}$ ($\\text{M.P.} = 631^{\\circ}\\text{C}$) and $\\text{Sb}$ ($\\text{M.P.} = 327^{\\circ}\\text{C}$) form a eutectic alloy whose eutectic mixture contains $10\\%$ $\\text{Sb}$ and melts at $296^{\\circ}\\text{C}$. Draw the freezing point curve and define all areas (states and phases).",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "selfCheckHint": "Use the exact numbers stated in the prompt: left axis 100% Pb at 631 °C, right axis 100% Sb at 327 °C, eutectic point at 10% Sb and 296 °C. Label every region's constituents, states, and phases!",
      "answerSummary": "Eutectic curve with horizontal line at $296^{\\circ}\\text{C}$ and eutectic point at $10\\%$ $\\text{Sb}$",
      "solutionSteps": [
        "Above the liquidus curves: Liquid ($1$ state, $1$ phase).",
        "Left pocket ($0\\text{–}10\\%$ $\\text{Sb}$, $> 296^{\\circ}\\text{C}$): Liquid $+ \\text{Pb}$ ($2$ states, $2$ phases).",
        "Right pocket ($10\\text{–}100\\%$ $\\text{Sb}$, $> 296^{\\circ}\\text{C}$): Liquid $+ \\text{Sb}$ ($2$ states, $2$ phases).",
        "Below $296^{\\circ}\\text{C}$: Solid Eutectic $+ \\text{Pb}$ (left) and Solid Eutectic $+ \\text{Sb}$ (right) — each has $1$ state (solid) and $3$ phases in the course counting convention (the $\\text{Pb}$ and $\\text{Sb}$ eutectic crystals $+$ the excess metal crystals).",
        "At the eutectic point ($10\\%$ $\\text{Sb}$, $296^{\\circ}\\text{C}$): $2$ states (Liquid, Solid) and $3$ phases (Liquid, solid $\\text{Pb}$, solid $\\text{Sb}$)."
      ],
      "solutionTable": null,
      "solutionDiagram": "diagrams/image36.png",
      "solutionDiagramCaption": "Solution eutectic freezing point diagram for Question 4."
    },
    {
      "id": "3.1-q5",
      "number": 5,
      "type": "mcq",
      "prompt": "When a liquid eutectic mixture is cooled, it freezes:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "At a constant temperature giving a pure metal."
        },
        {
          "key": "b",
          "label": "At a constant temperature giving a mixture of two solid phases."
        },
        {
          "key": "c",
          "label": "Over a range of temperatures giving a solid solution."
        },
        {
          "key": "d",
          "label": "Into a single compound."
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) At a constant temperature giving a mixture of two solid phases.",
      "solutionSteps": [
        "A eutectic mixture undergoes no freezing until reaching the eutectic temperature, where it solidifies sharply at one constant temperature (without a pasty range) into an intimate mixture of two distinct solid phases (crystals of A and crystals of B)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "3.1-q6",
      "number": 6,
      "type": "mcq",
      "prompt": "The eutectic temperature is:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Higher than the melting point of either pure metal."
        },
        {
          "key": "b",
          "label": "Between the melting points of the two pure metals."
        },
        {
          "key": "c",
          "label": "The lowest possible melting/freezing temperature in the binary system."
        },
        {
          "key": "d",
          "label": "Equal to the average of the two melting points."
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) The lowest possible melting/freezing temperature in the binary system.",
      "solutionSteps": [
        "Adding either component depresses the freezing point of the other until both liquidus curves meet at the eutectic minimum — the lowest freezing/melting temperature attainable in the system."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "3.1-q7",
      "number": 7,
      "type": "mcq",
      "prompt": "At the eutectic point, how many phases and states coexist in equilibrium?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "1 state, 1 phase"
        },
        {
          "key": "b",
          "label": "2 states, 2 phases"
        },
        {
          "key": "c",
          "label": "2 states, 3 phases"
        },
        {
          "key": "d",
          "label": "3 states, 3 phases"
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) 2 states, 3 phases",
      "solutionSteps": [
        "States: Liquid and Solid ($2$ states).",
        "Phases: Liquid solution, solid crystals of A, and solid crystals of B ($3$ phases)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "3.1-q8",
      "number": 8,
      "type": "mcq",
      "prompt": "Which of the following is NOT a purpose of making alloys?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Increasing hardness"
        },
        {
          "key": "b",
          "label": "Lowering melting point"
        },
        {
          "key": "c",
          "label": "Increasing corrosion resistance"
        },
        {
          "key": "d",
          "label": "Increasing porosity"
        }
      ],
      "correctOption": "d",
      "answerSummary": "(d) Increasing porosity",
      "solutionSteps": [
        "The three core engineering purposes of alloying are increasing hardness (e.g. steel), lowering melting point (for casting/soldering), and increasing corrosion resistance (e.g. stainless steel) — never increasing porosity."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "3.1-q9",
      "number": 9,
      "type": "mcq",
      "prompt": "A solid solution alloy has:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "A single-phase solid structure."
        },
        {
          "key": "b",
          "label": "Two distinct solid phases separated by a eutectic line."
        },
        {
          "key": "c",
          "label": "Zero solubility in the solid state."
        },
        {
          "key": "d",
          "label": "An intermetallic compound peak."
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) A single-phase solid structure.",
      "solutionSteps": [
        "Because the two metals are completely soluble (miscible) in the solid state, they solidify into one homogeneous single-phase solid solution ($1$ state, $1$ phase)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "3.1-q10",
      "number": 10,
      "type": "mcq",
      "prompt": "If two metals are completely miscible in both the liquid state and the solid state, the alloy formed is:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Eutectic alloy"
        },
        {
          "key": "b",
          "label": "Intermetallic alloy"
        },
        {
          "key": "c",
          "label": "Solid solution alloy"
        },
        {
          "key": "d",
          "label": "Pure metal"
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) Solid solution alloy",
      "solutionSteps": [
        "Complete solubility in both liquid and solid states is the exact defining property of a solid solution alloy (e.g. $\\text{Cu–Ni}$, $\\text{Si–Ge}$)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "3.1-q11",
      "number": 11,
      "type": "mcq",
      "prompt": "Consider the solid solution alloy diagram for components X and Y. At the temperature corresponding to tie line Z–N:\n(1) As composition W is cooled, the first solid to form has composition ____.\n(2) Point M gives the composition of ____ and point H gives ____.",
      "promptTable": null,
      "diagram": "diagrams/image37.png",
      "diagramCaption": "Solid solution alloy diagram (X–Y system) with cooling line W–Z and horizontal tie line Z–N.",
      "options": [
        {
          "key": "a",
          "label": "First solid $= N$ (Y-rich); $M =$ solid composition, $H =$ liquid composition"
        },
        {
          "key": "b",
          "label": "First solid $= Z$ (X-rich); $M =$ liquid composition, $H =$ solid composition"
        },
        {
          "key": "c",
          "label": "First solid $= W$; $M =$ pure Y, $H =$ pure X"
        },
        {
          "key": "d",
          "label": "It solidifies at a single constant eutectic temperature."
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) First solid $= N$ (Y-rich); $M =$ solid composition, $H =$ liquid composition",
      "solutionSteps": [
        "As liquid of composition W cools vertically, it hits the liquidus curve at Z (composition H on the horizontal axis).",
        "Following the horizontal tie line across to the solidus curve reaches point N (composition M on the horizontal axis), so the first solid crystals formed have composition N/M (enriched in higher-melting Y), while H gives the liquid composition."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "3.1-q12",
      "number": 12,
      "type": "mcq",
      "prompt": "In a binary eutectic alloy system, point C (the intersection of the two liquidus curves on the horizontal line) is called the ____, where ____ coexist.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Critical point; liquid and vapour"
        },
        {
          "key": "b",
          "label": "Eutectic point; liquid, solid A, and solid B"
        },
        {
          "key": "c",
          "label": "Triple point; solid, liquid, and gas"
        },
        {
          "key": "d",
          "label": "Melting point; pure compound only"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) Eutectic point; liquid, solid A, and solid B",
      "solutionSteps": [
        "Point C is the eutectic point, where $2$ states (liquid and solid) and $3$ phases (liquid solution, solid A, and solid B) coexist in equilibrium."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "3.1-q13",
      "number": 13,
      "type": "mcq",
      "prompt": "Using the $\\text{Cd–Bi}$ alloy freezing point curve shown, for an alloy containing $60\\%$ $\\text{Cd}$ and $40\\%$ $\\text{Bi}$:\n(1) Freezing begins at approximately ____ $^{\\circ}\\text{C}$.\n(2) Complete solidification occurs at ____ $^{\\circ}\\text{C}$.\n(3) The phases present just below $200^{\\circ}\\text{C}$ are ____.",
      "promptTable": null,
      "diagram": "diagrams/image38.png",
      "diagramCaption": "Cd–Bi alloy freezing point curve highlighting the 60% Cd cooling line.",
      "options": [
        {
          "key": "a",
          "label": "$240^{\\circ}\\text{C}$; $150^{\\circ}\\text{C}$; Liquid $+$ solid Cd"
        },
        {
          "key": "b",
          "label": "$150^{\\circ}\\text{C}$; $150^{\\circ}\\text{C}$; Solid eutectic only"
        },
        {
          "key": "c",
          "label": "$270^{\\circ}\\text{C}$; $150^{\\circ}\\text{C}$; Liquid $+$ solid Bi"
        },
        {
          "key": "d",
          "label": "$320^{\\circ}\\text{C}$; $240^{\\circ}\\text{C}$; Pure Cd $+$ Pure Bi"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) $240^{\\circ}\\text{C}$; $150^{\\circ}\\text{C}$; Liquid $+$ solid Cd",
      "solutionSteps": [
        "Follow the green dashed vertical line at $60\\%$ $\\text{Cd}$ ($40\\%$ $\\text{Bi}$):",
        "(1) It intersects the $\\text{Cd}$ liquidus curve at $\\approx 240^{\\circ}\\text{C}$ (freezing begins).",
        "(2) Complete solidification finishes on the horizontal eutectic line at $150^{\\circ}\\text{C}$.",
        "(3) Just below $200^{\\circ}\\text{C}$ (between $240^{\\circ}\\text{C}$ and $150^{\\circ}\\text{C}$), the alloy lies in the $\\text{Liquid} + \\text{solid Cd}$ two-phase pocket."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "3.1-q14",
      "number": 14,
      "type": "mcq",
      "prompt": "If a liquid solution of eutectic composition is cooled, ______ reaching the eutectic temperature.",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "the solvent begins to freeze before"
        },
        {
          "key": "b",
          "label": "it will undergo no change until"
        },
        {
          "key": "c",
          "label": "it will not solidify even on"
        },
        {
          "key": "d",
          "label": "none of these"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) it will undergo no change until",
      "solutionSteps": [
        "Source: 5- (Ch3) Alloys.pdf (p. 23, Q2).",
        "A liquid at the exact eutectic composition stays entirely liquid with no solid precipitation until temperature drops to the eutectic point, where it freezes completely at constant temperature into two solid phases."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    }
  ]
};
