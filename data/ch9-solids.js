/* Auto-generated chapter data module (includes workbook + audited source PDF questions) */
window.CHEM_DATA = window.CHEM_DATA || { lessons: {} };

window.CHEM_DATA.lessons["9.1"] = {
  "id": "9.1",
  "chapter": 9,
  "chapterTitle": "Solids & Cubic Unit Cells",
  "title": "Crystals, Cubic Unit Cells & Packing Factor",
  "shortTitle": "Cubic Unit Cells",
  "questionCount": 14,
  "explanation": {
    "overview": "Crystalline metals and ionic solids repeat a tiny 3D building block called a unit cell. By linking the cell's geometry (SC, BCC, or FCC) to its atom count Z, edge length a, and density d, you can deduce crystal structure, atomic radius, molar mass, or even Avogadro's number.",
    "readingTime": "8 min",
    "sections": [
      {
        "type": "prose",
        "heading": "Crystals, Unit Cells & Lattice Points",
        "paragraphs": [
          "All crystals are solids, but not all solids are crystalline (glass and many plastics are amorphous). What defines a crystal is symmetry and long-range periodic order.",
          "A unit cell is the smallest three-dimensional repeating block that still displays the full symmetry of the crystal lattice. Stacking identical unit cells face-to-face builds the entire macroscopic crystal.",
          "Lattice points are positions with identical chemical environments throughout the crystal. A lattice point does not have to be a single atom — it can represent a molecule or an ion pair — yet the unit cell dimensions remain identical everywhere in the crystal.",
          "Because unit cells share corners, edges, and faces with adjacent cells, only a fraction of each boundary atom belongs to a single cube: each corner atom contributes $\\frac{1}{8}$ (shared by 8 cubes), each face-centred atom contributes $\\frac{1}{2}$ (shared by 2 cubes), each edge-centred atom contributes $\\frac{1}{4}$ (shared by 4 cubes), and a body-centred atom contributes $1$ (entirely inside)."
        ]
      },
      {
        "type": "diagram",
        "src": "diagrams/image47.png",
        "caption": "Simple (S.C.), body-centred (B.C.C.) and face-centred (F.C.C.) cubic unit cells (r = atomic radius, a = edge of the cube)."
      },
      {
        "type": "prose",
        "heading": "Geometry Derivations: Edge Length $a(r)$ and Packing Factor",
        "paragraphs": [
          "Simple Cubic (S.C.): Eight corner atoms give $Z = 8\\times\\frac{1}{8} = 1$ atom per cell. Neighbouring spheres touch directly along each cube edge, so $a = 2r$ (or $r = \\frac{a}{2}$). Substituting into the Atomic Packing Factor gives $\\text{APF} = 1\\times\\frac{\\frac{4}{3}\\pi(a/2)^3}{a^3} = \\frac{\\pi}{6} \\approx 0.524 \\approx 52\\%$ occupied ($48\\%$ empty space).",
          "Body-Centred Cubic (B.C.C.): Eight corner atoms plus one full atom at the cube center give $Z = 8\\times\\frac{1}{8} + 1 = 2$ atoms per cell. Corner atoms do NOT touch along the edge; instead, corner–center–corner spheres touch along the 3D body diagonal of length $\\sqrt{a^2 + a^2 + a^2} = a\\sqrt{3}$. That diagonal spans $r + 2r + r = 4r$, so $a\\sqrt{3} = 4r \\Rightarrow r = \\frac{a\\sqrt{3}}{4}$, giving $\\text{APF} = 2\\times\\frac{\\frac{4}{3}\\pi(a\\sqrt{3}/4)^3}{a^3} = \\frac{\\pi\\sqrt{3}}{8} \\approx 0.680 = 68\\%$ occupied ($32\\%$ empty).",
          "Face-Centred Cubic (F.C.C.): Eight corner atoms plus six face-centred atoms give $Z = 8\\times\\frac{1}{8} + 6\\times\\frac{1}{2} = 4$ atoms per cell. Spheres touch across each 2D square face diagonal of length $\\sqrt{a^2 + a^2} = a\\sqrt{2}$, spanning $4r$: $a\\sqrt{2} = 4r \\Rightarrow r = \\frac{a\\sqrt{2}}{4}$. Hence $\\text{APF} = 4\\times\\frac{\\frac{4}{3}\\pi(a\\sqrt{2}/4)^3}{a^3} = \\frac{\\pi\\sqrt{2}}{6} \\approx 0.740 = 74\\%$ occupied ($26\\%$ empty — the densest possible packing of equal spheres)."
        ]
      },
      {
        "type": "table",
        "heading": "Comparison of the Three Cubic Unit Cells",
        "headers": [
          "Property",
          "Simple Cubic (S.C.)",
          "Body-Centred (B.C.C.)",
          "Face-Centred (F.C.C.)"
        ],
        "rows": [
          [
            "Atoms per unit cell ($Z$)",
            "$8\\times\\frac{1}{8} = 1$",
            "$8\\times\\frac{1}{8} + 1 = 2$",
            "$8\\times\\frac{1}{8} + 6\\times\\frac{1}{2} = 4$"
          ],
          [
            "Atoms touch along",
            "Cube edge: $a = 2r$",
            "Body diagonal: $a\\sqrt{3} = 4r$",
            "Face diagonal: $a\\sqrt{2} = 4r$"
          ],
          [
            "Edge length $a$ in terms of $r$",
            "$a = 2r$",
            "$a = \\frac{4r}{\\sqrt{3}}$",
            "$a = \\frac{4r}{\\sqrt{2}}$"
          ],
          [
            "Atomic radius $r$ in terms of $a$",
            "$r = \\frac{a}{2}$",
            "$r = \\frac{a\\sqrt{3}}{4}$",
            "$r = \\frac{a\\sqrt{2}}{4}$"
          ],
          [
            "Space filled (APF)",
            "$52\\%$",
            "$68\\%$",
            "$74\\%$"
          ],
          [
            "Empty space ($100\\% - \\text{APF}$)",
            "$48\\%$",
            "$32\\%$",
            "$26\\%$"
          ],
          [
            "Unit cells per mole",
            "$N_A$",
            "$\\frac{N_A}{2}$",
            "$\\frac{N_A}{4}$"
          ]
        ]
      },
      {
        "type": "formula",
        "heading": "Packing Factor, Molar Volume & Crystal Density Laws",
        "latex": "\\begin{aligned} \\text{APF} &= \\frac{\\text{Volume of atoms in cell}}{\\text{Volume of unit cell}} = \\frac{Z \\cdot \\frac{4}{3}\\pi r^3}{a^3}, \\qquad \\%\\text{ empty} = 100\\% - \\text{APF}\\% \\\\[6pt] V_m &= \\frac{M}{d} = a^3 \\cdot \\frac{N_A}{Z} \\quad\\Longrightarrow\\quad d = \\frac{Z \\cdot M}{N_A \\cdot a^3} \\end{aligned}",
        "note": "Always convert edge length a to cm BEFORE cubing: 1 pm = 10⁻¹² m = 10⁻¹⁰ cm, so (a in pm × 10⁻¹⁰)³ gives a³ directly in cm³ to match density d in g/cm³."
      },
      {
        "type": "list",
        "heading": "How to Identify the Type of Cubic Unit Cell (or Solve for $M$, $r$, $N_A$)",
        "items": [
          "1. Convert $a$ to centimetres FIRST: $a(\\text{cm}) = a(\\text{pm}) \\times 10^{-10}$, then cube it to get the unit-cell volume $V_{\\text{cell}} = a^3$ (in $\\text{cm}^3$).",
          "2. Find the molar volume from density and molar mass: $V_m = \\frac{M}{d}$ (in $\\text{cm}^3/\\text{mol}$).",
          "3. Compute atoms per cell: $Z = a^3 \\times \\frac{N_A}{V_m} = \\frac{d \\cdot N_A \\cdot a^3}{M}$. Match the integer: $Z=1 \\Rightarrow \\text{S.C.}$, $Z=2 \\Rightarrow \\text{B.C.C.}$, $Z=4 \\Rightarrow \\text{F.C.C.}$",
          "4. To find atomic radius $r$ from density: solve $a^3 = \\frac{Z\\cdot M}{d\\cdot N_A}$, take the cube root to get $a$ in $\\text{cm}$ (multiply by $10^{10}$ for $\\text{pm}$), then apply the matching $r(a)$ formula from the table."
        ]
      },
      {
        "type": "prose",
        "heading": "Ionic Unit Cells: The $\\text{NaCl}$ (Rock-Salt) Structure",
        "paragraphs": [
          "Sodium chloride ($\\text{NaCl}$) crystallizes in a rock-salt cubic lattice made of two interpenetrating F.C.C. sublattices — one of $\\text{Cl}^-$ ions and one of $\\text{Na}^+$ ions shifted by half an edge length.",
          "Counting ions inside one $\\text{NaCl}$ unit cell gives $4\\ \\text{Na}^+$ ions and $4\\ \\text{Cl}^-$ ions — that is, $Z = 4$ formula units of $\\text{NaCl}$ ($M = 23 + 35.5 = 58.5\\ \\text{g/mol}$).",
          "Along every cube edge, an ion pair runs $\\text{Cl}^- \\text{–} \\text{Na}^+ \\text{–} \\text{Cl}^-$. Therefore, the cube edge length $a$ equals TWICE the nearest-neighbour $\\text{Na}^+\\text{–}\\text{Cl}^-$ distance: $a = 2 \\times d(\\text{Na}^+\\text{–}\\text{Cl}^-)$."
        ]
      },
      {
        "type": "diagram",
        "src": "diagrams/image49.png",
        "caption": "NaCl rock-salt unit cell: the edge of the cube equals twice the Na⁺–Cl⁻ distance, and the cell holds 4 Na⁺ and 4 Cl⁻ ions."
      },
      {
        "type": "traps",
        "heading": "Common Exam Traps",
        "items": [
          {
            "title": "Converting pm to cm AFTER cubing (or using 10⁻¹² instead of 10⁻¹⁰)",
            "detail": "1 pm = 10⁻¹² m = 10⁻¹⁰ cm. Convert a to cm BEFORE cubing: (352 × 10⁻¹⁰ cm)³ = 4.361 × 10⁻²³ cm³. Using 10⁻¹² cm or forgetting to cube the 10⁻¹⁰ factor throws your answer off by 10⁶ or 10²⁰!"
          },
          {
            "title": "Swapping BCC (√3) and FCC (√2) diagonals",
            "detail": "Body diagonal crosses a 3D cube → √3 (BCC: a√3 = 4r). Face diagonal crosses a 2D square face → √2 (FCC: a√2 = 4r). Check Q5 carefully: FCC edge length is (4/√2)r, not (4/√3)r."
          },
          {
            "title": "Using the Na⁺–Cl⁻ distance directly as edge length a",
            "detail": "In NaCl (Q12), the distance between adjacent Na⁺ and Cl⁻ ions is only HALF the unit cell edge! Always set a = 2 × d(Na⁺–Cl⁻) before cubing, and remember Z = 4 formula units of NaCl."
          },
          {
            "title": "Confusing APF with empty space, or unit cells per mole with Z",
            "detail": "FCC fills 74% of space and leaves 26% empty (read whether the question asks for filled or empty volume!). And since each cell contains Z atoms, 1 mole (N_A atoms) forms N_A/Z unit cells — never Z × N_A."
          }
        ]
      },
      {
        "type": "example",
        "title": "Identifying an Unknown Cubic Unit Cell (Copper)",
        "given": "Copper has a cubic unit cell with edge length $a = 361.5\\ \\text{pm}$, density $d = 8.96\\ \\text{g/cm}^3$, and atomic weight $M = 63.55\\ \\text{g/mol}$ ($N_A = 6.023\\times 10^{23}\\ \\text{mol}^{-1}$). Identify its cubic unit cell type.",
        "steps": [
          "1. Molar volume: $V_m = \\frac{M}{d} = \\frac{63.55}{8.96} = 7.093\\ \\text{cm}^3/\\text{mol}$.",
          "2. Convert $a$ to cm before cubing: $a = 361.5\\times 10^{-10}\\ \\text{cm} \\Rightarrow a^3 = (361.5\\times 10^{-10})^3 = 4.724\\times 10^{-23}\\ \\text{cm}^3$.",
          "3. Atoms per unit cell: $Z = a^3\\times\\frac{N_A}{V_m} = 4.724\\times 10^{-23}\\times\\frac{6.023\\times 10^{23}}{7.093} = 4.01 \\approx 4$.",
          "4. Since $Z = 4$, copper crystallizes in a Face-Centred Cubic (F.C.C.) lattice."
        ],
        "answer": "$Z = 4$ — Face-Centred Cubic (F.C.C.)."
      },
      {
        "type": "example",
        "title": "Finding Atomic Radius from Density and Lattice Type (Iron)",
        "given": "Iron crystallizes in a B.C.C. unit cell ($Z = 2$) with density $d = 7.87\\ \\text{g/cm}^3$ and atomic mass $M = 55.85\\ \\text{g/mol}$ ($N_A = 6.023\\times 10^{23}\\ \\text{mol}^{-1}$). Calculate the edge length $a$ and atomic radius $r$ in $\\text{pm}$.",
        "steps": [
          "1. Solve the density formula for $a^3$: $a^3 = \\frac{Z\\cdot M}{d\\cdot N_A} = \\frac{2\\times 55.85}{7.87\\times 6.023\\times 10^{23}} = 2.357\\times 10^{-23}\\ \\text{cm}^3$.",
          "2. Take the cube root: $a = (2.357\\times 10^{-23})^{1/3} = 2.867\\times 10^{-8}\\ \\text{cm} = 286.7\\ \\text{pm}$.",
          "3. For B.C.C., atoms touch along the body diagonal ($a\\sqrt{3} = 4r$): $r = \\frac{a\\sqrt{3}}{4} = \\frac{286.7\\times 1.7321}{4} = 124.1\\ \\text{pm}$."
        ],
        "answer": "$a = 286.7\\ \\text{pm}$, $r = 124.1\\ \\text{pm}$."
      }
    ]
  },
  "questions": [
    {
      "id": "9.1-q1",
      "number": 1,
      "type": "mcq",
      "prompt": "The number of atoms or molecules contained in one simple cubic unit cell is:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$1$"
        },
        {
          "key": "b",
          "label": "$2$"
        },
        {
          "key": "c",
          "label": "$4$"
        },
        {
          "key": "d",
          "label": "$6$"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) $1$",
      "solutionSteps": [
        "8 corners × $\\frac{1}{8}=1$ atom."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "9.1-q2",
      "number": 2,
      "type": "mcq",
      "prompt": "For a solid with the structure shown in the figure, the number of atoms is equal to:",
      "promptTable": null,
      "diagram": "diagrams/image48.png",
      "diagramCaption": "Cubic unit cell structure for Question 2",
      "options": [
        {
          "key": "a",
          "label": "$3$"
        },
        {
          "key": "b",
          "label": "$4$"
        },
        {
          "key": "c",
          "label": "$5$"
        },
        {
          "key": "d",
          "label": "$6$"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) $4$",
      "solutionSteps": [
        "The figure is a face-centred cube: 8 corners × $\\frac{1}{8}+6$ faces × $\\frac{1}{2}=1+3=4$ atoms."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "9.1-q3",
      "number": 3,
      "type": "mcq",
      "prompt": "The space occupied by the B.C.C. arrangement is approximately:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$50\\%$"
        },
        {
          "key": "b",
          "label": "$68\\%$"
        },
        {
          "key": "c",
          "label": "$74\\%$"
        },
        {
          "key": "d",
          "label": "$56\\%$"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) $68\\%$",
      "solutionSteps": [
        "2 atoms, $r=\\frac{a\\sqrt{3}}{4}$.",
        "$$\\text{APF}=2\\times \\frac{\\left(\\frac{4}{3}\\right)\\pi r^3}{a^3}=\\frac{\\pi \\sqrt{3}}{8}=0.68=68\\%.$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "9.1-q4",
      "number": 4,
      "type": "mcq",
      "prompt": "The maximum percentage of available volume that can be filled in a face-centred cubic system by an atom is:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$74\\%$"
        },
        {
          "key": "b",
          "label": "$68\\%$"
        },
        {
          "key": "c",
          "label": "$34\\%$"
        },
        {
          "key": "d",
          "label": "$26\\%$"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) $74\\%$",
      "solutionSteps": [
        "4 atoms, $r=\\frac{a\\sqrt{2}}{4}$.",
        "$\\text{APF}=4\\times \\frac{\\left(\\frac{4}{3}\\right)\\pi r^3}{a^3}=\\frac{\\pi \\sqrt{2}}{6}=0.74=74\\%$. ($26\\%$ is the empty space.)"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "9.1-q5",
      "number": 5,
      "type": "mcq",
      "prompt": "In a face-centred cubic unit cell, the edge length is:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$\\left(\\frac{4}{\\sqrt{3}}\\right) r$"
        },
        {
          "key": "b",
          "label": "$\\left(\\frac{4}{\\sqrt{2}}\\right) r$"
        },
        {
          "key": "c",
          "label": "$2r$"
        },
        {
          "key": "d",
          "label": "$\\left(\\frac{\\sqrt{3}}{2}\\right) r$"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) $\\left(\\frac{4}{\\sqrt{2}}\\right) r$",
      "solutionSteps": [
        "The atoms touch along the face diagonal: $a\\sqrt{2}=4r \\Rightarrow a=\\frac{4r}{\\sqrt{2}}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "9.1-q6",
      "number": 6,
      "type": "mcq",
      "prompt": "The number of unit cells per mole of a solid simple cubic crystal equals:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Avogadro's number"
        },
        {
          "key": "b",
          "label": "$\\frac{1}{2}$ Avogadro's number"
        },
        {
          "key": "c",
          "label": "$\\frac{1}{8}$ Avogadro's number"
        },
        {
          "key": "d",
          "label": "$\\frac{1}{4}$ Avogadro's number"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) Avogadro's number",
      "solutionSteps": [
        "Simple cubic has 1 atom per cell, so 1 mole ($N_A$ atoms) makes $N_A$ cells.",
        "For B.C.C. it is $\\frac{N_A}{2}$, and for F.C.C. $\\frac{N_A}{4}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "9.1-q7",
      "number": 7,
      "type": "mcq",
      "prompt": "A certain pure metal is known to have a cubic unit cell with an edge length of $352\\ \\text{pm}$. What is the type of the unit cell? (Density of metal $=8.94\\ \\text{g/cm}^3$, atomic weight $=58.7$, pm $=10^{-10}\\ \\text{cm}$, Avogadro's number $=6.022\\times 10^{23}$.)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "Body centred cube"
        },
        {
          "key": "b",
          "label": "Face centred cube"
        },
        {
          "key": "c",
          "label": "Simple cube"
        },
        {
          "key": "d",
          "label": "None of the mentioned"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) Face centred cube",
      "solutionSteps": [
        "Molar volume $=\\frac{M}{d}=\\frac{58.7}{8.94}=6.566\\ \\text{cm}^3$ (holds $6.022\\times 10^{23}$ atoms).",
        "$$a^3={(352\\times 10^{-10})}^{3}=4.361\\times 10^{-23}\\ \\text{cm}^3.$$",
        "Atoms per cell $=4.361\\times 10^{-23}\\times \\frac{6.022\\times 10^{23}}{6.566}=4 \\Rightarrow \\text{F.C.C.}$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "9.1-q8",
      "number": 8,
      "type": "mcq",
      "prompt": "Sodium crystallizes in a cubic structure, and the edge of a unit cell is $430\\ \\text{pm}$. The density of sodium is $0.963\\ \\text{g/cm}^3$, and the atomic weight of sodium is 23. How many atoms of sodium are contained in one unit cell? What type of cubic unit cell does sodium form?",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "2, Body Centred"
        },
        {
          "key": "b",
          "label": "4, Face Centred"
        },
        {
          "key": "c",
          "label": "1, Simple Cube"
        },
        {
          "key": "d",
          "label": "8, Octahedron"
        }
      ],
      "correctOption": "a",
      "answerSummary": "(a) 2, Body Centred",
      "solutionSteps": [
        "Molar volume $=\\frac{23}{0.963}=23.88\\ \\text{cm}^3$.",
        "$$a^3={(430\\times 10^{-10})}^{3}=7.951\\times 10^{-23}\\ \\text{cm}^3.$$",
        "Atoms per cell $=7.951\\times 10^{-23}\\times \\frac{6.023\\times 10^{23}}{23.88}=2 \\Rightarrow \\text{B.C.C.}$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "9.1-q9",
      "number": 9,
      "type": "mcq",
      "prompt": "Palladium crystallizes in an F.C.C. unit cell; its density is $12\\ \\text{g/cm}^3$ at $27 ^{\\circ}\\text{C}$. Calculate its atomic radius. (Pd $=106.5$)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$3.89\\times 10^{-10}\\ \\text{cm}$"
        },
        {
          "key": "b",
          "label": "$137.5\\ \\text{pm}$"
        },
        {
          "key": "c",
          "label": "$5.89\\times 10^{-25}\\ \\text{cm}$"
        },
        {
          "key": "d",
          "label": "$137.5\\ \\text{cm}$"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) $137.5\\ \\text{pm}$",
      "solutionSteps": [
        "$$a^3=\\frac{4 M}{d\\cdot N_A}=4\\times \\frac{106.5}{12\\times 6.023\\times 10^{23}}=5.894\\times 10^{-23}\\ \\text{cm}^3.$$",
        "$$a=3.892\\times 10^{-8}\\ \\text{cm}=389.2\\ \\text{pm}.$$",
        "$$r=\\frac{a\\sqrt{2}}{4}=389.2\\times \\frac{1.4142}{4}=137.6\\ \\text{pm}\\approx 137.5\\ \\text{pm}.$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "9.1-q10",
      "number": 10,
      "type": "mcq",
      "prompt": "Solid (X) crystallizes in a face-centred cubic unit cell; the edge of the cube is $352\\ \\text{pm}$. What will be the atomic mass of the metal (X)? (Density of metal $X=8.94\\ \\text{g/cm}^3$, $N=6.023\\times 10^{23}$.)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$39$"
        },
        {
          "key": "b",
          "label": "$58.7$"
        },
        {
          "key": "c",
          "label": "$23$"
        },
        {
          "key": "d",
          "label": "$65.5$"
        }
      ],
      "correctOption": "b",
      "answerSummary": "(b) $58.7$",
      "solutionSteps": [
        "$M=d\\cdot a^3\\cdot \\frac{N_A}{Z}$, with $Z=4$.",
        "$M=8.94\\times 4.361\\times 10^{-23}\\times \\frac{6.023\\times 10^{23}}{4}=58.7\\ \\text{g/mol}$ (nickel)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "9.1-q11",
      "number": 11,
      "type": "multipart",
      "prompt": "Nickel crystallizes in a face-centred cubic unit cell. The edge of the cube is $352\\ \\text{pm}$. Calculate the volume of one mole and the molar mass of nickel. ($N_A=6.023\\times 10^{23}$, $d=8.94\\ \\text{g/cm}^3$.)",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "fields": [
        {
          "id": "molar_volume",
          "label": "Molar volume (volume of 1 mole)",
          "unit": "cm³/mol",
          "accepted": [
            6.57,
            6.567
          ],
          "tolerance": 0.02
        },
        {
          "id": "molar_mass",
          "label": "Molar mass of nickel",
          "unit": "g/mol",
          "accepted": [
            58.7
          ],
          "tolerance": 0.02
        }
      ],
      "answerSummary": "Molar volume $=6.57\\ \\text{cm}^3$; $M=58.7\\ \\text{g/mol}$",
      "solutionSteps": [
        "Volume of unit cell $=a^3={(352\\times 10^{-10})}^{3}=4.361\\times 10^{-23}\\ \\text{cm}^3$. It holds 4 atoms.",
        "Volume of one mole $=4.361\\times 10^{-23}\\times \\frac{6.023\\times 10^{23}}{4}=6.57\\ \\text{cm}^3$.",
        "Molar mass $=\\text{density}\\times \\text{molar volume}=8.94\\times 6.567=58.7\\ \\text{g/mol}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "9.1-q12",
      "number": 12,
      "type": "mcq",
      "prompt": "If the density of $\\text{NaCl}=2.165\\ \\text{g/cm}^3$ and the distance between $\\text{Na}^+$ and $\\text{Cl}^-=281\\ \\text{pm}$, Avogadro's number is equal to:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$7\\times 10^{23}\\ \\text{mol}^{-1}$"
        },
        {
          "key": "b",
          "label": "$8\\times 10^{23}\\ \\text{mol}^{-1}$"
        },
        {
          "key": "c",
          "label": "$6\\times 10^{23}\\ \\text{mol}^{-1}$"
        },
        {
          "key": "d",
          "label": "$4\\times 10^{23}\\ \\text{mol}^{-1}$"
        }
      ],
      "correctOption": "c",
      "answerSummary": "(c) $6\\times 10^{23}\\ \\text{mol}^{-1}$",
      "solutionSteps": [
        "Edge $a=2\\times 281=562\\ \\text{pm}$; $a^3={(562\\times 10^{-10})}^{3}=1.775\\times 10^{-22}\\ \\text{cm}^3$.",
        "The $\\text{NaCl}$ cell holds 4 $\\text{Na}^++4$ $\\text{Cl}^-=4$ $\\text{NaCl}$ units ($M=58.5$).",
        "$$N_A=\\frac{4 M}{d\\cdot a^3}=4\\times \\frac{58.5}{2.165\\times 1.775\\times 10^{-22}}=6.09\\times 10^{23}\\approx 6\\times 10^{23}\\ \\text{mol}^{-1}.$$"
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "9.1-q13",
      "number": 13,
      "type": "mcq",
      "prompt": "Silver metal crystallizes in an F.C.C. lattice with $L$ as the edge length of the unit cube. The center-to-center distance between nearest silver atoms is:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$L/2$"
        },
        {
          "key": "b",
          "label": "$2^{1/2}L$"
        },
        {
          "key": "c",
          "label": "$2L$"
        },
        {
          "key": "d",
          "label": "$L / 2^{1/2}$"
        },
        {
          "key": "e",
          "label": "none of these"
        }
      ],
      "correctOption": "d",
      "answerSummary": "(d) $L / 2^{1/2}$",
      "solutionSteps": [
        "Source: 5- (Ch3) Alloys.pdf (p. 23, Q1).",
        "In FCC, atoms touch along the face diagonal: $L\\sqrt{2} = 4r$.",
        "Nearest-neighbor center-to-center distance $= 2r = \\frac{L\\sqrt{2}}{2} = \\frac{L}{\\sqrt{2}} = L/2^{1/2}$."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    },
    {
      "id": "9.1-q14",
      "number": 14,
      "type": "mcq",
      "prompt": "Sodium metal crystallizes in a B.C.C. lattice with $L$ as the edge length of the unit cube. The center-to-center distance between nearest sodium atoms is:",
      "promptTable": null,
      "diagram": null,
      "diagramCaption": null,
      "options": [
        {
          "key": "a",
          "label": "$L/3$"
        },
        {
          "key": "b",
          "label": "$3^{1/2}L$"
        },
        {
          "key": "c",
          "label": "$\\frac{3}{4}L$"
        },
        {
          "key": "d",
          "label": "$\\frac{3}{4}L / 3^{1/2}$"
        },
        {
          "key": "e",
          "label": "none of these"
        }
      ],
      "correctOption": "e",
      "answerSummary": "(e) none of these ($\\frac{L\\sqrt{3}}{2}$)",
      "solutionSteps": [
        "Source: 5- (Ch3) Alloys.pdf (p. 24, Q4).",
        "In BCC, atoms touch along the body diagonal: $L\\sqrt{3} = 4r$.",
        "Nearest-neighbor distance $= 2r = \\frac{L\\sqrt{3}}{2}$, which is not among choices (a)–(d)."
      ],
      "solutionTable": null,
      "solutionDiagram": null,
      "solutionDiagramCaption": null
    }
  ]
};
