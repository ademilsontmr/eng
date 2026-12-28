---
title: "What Is Finite Element Analysis? How FEA Works"
description: "How FEA cuts a part into small pieces to predict stress and bending, with a worked example, the limits of the mesh and how results are checked."
topic: simulation-software
pubDate: 2026-12-28T16:09:51Z
guide: true
image:
  src: ../../../assets/illustrations/articles/what-is-finite-element-analysis.webp
  alt: "A plate with a hole split into a finite element mesh, red where stress peaks, with one element lifted out"
sources:
  - title: "MIT: Finite Element Analysis, course notes by David Roylance"
    url: https://ocw.mit.edu/courses/3-91-mechanical-behavior-of-plastics-spring-2007/ea23d1bd2c915914cf76e3b3a302f9e2_18_fea.pdf
  - title: "NAFEMS and ASME: What is Verification and Validation?"
    url: https://www.nafems.org/downloads/working_groups/amwg/4pp_nafems_asme_vv.pdf
  - title: "COMSOL: Singularities in finite element models"
    url: https://www.comsol.com/blogs/singularities-in-finite-element-models-dealing-with-red-spots
  - title: "University of Minnesota, Douglas Arnold: The sinking of the Sleipner A platform"
    url: https://www-users.cse.umn.edu/~arnold/disasters/sleipner.html
  - title: "NASA Spinoff: NASTRAN and finite element analysis"
    url: https://spinoff.nasa.gov/node/10117
keyPoints:
  - "FEA splits a shape into small elements joined at nodes and solves their equations together."
  - "A finer mesh should be tested until the results that matter stop changing."
  - "A simulation can be solved accurately and still describe the wrong problem."
faq:
  - q: "What is the difference between FEA and FEM?"
    a: "FEM, the finite element method, is the mathematical technique. FEA, finite element analysis, is the use of that method to study a particular part or structure. In everyday speech the two are often swapped."
  - q: "What is a node in FEA?"
    a: "A node is a point where elements connect. The computer solves for the values at the nodes, such as how far each one moves, and estimates what happens inside each element from them."
  - q: "Is finite element analysis only for stress?"
    a: "No. The same method is used for vibration, heat and electromagnetic fields. The kind of element and the equations change, while the idea of splitting the shape into pieces stays."
---

On August 23, 1991, the concrete base of the Sleipner A offshore platform sprang a leak and sank in a fjord near Stavanger, Norway. The investigators traced the failure to a serious error in a computer calculation, combined with poorly anchored steel reinforcement. The calculation was a finite element analysis.

Finite element analysis, or FEA, predicts how a part behaves by cutting it into many small, simple pieces called elements. The computer writes equations for each piece, joins them where the pieces touch and solves them all together. The answer shows how far each point moves and where the material is working hardest.

## Why cut a part into pieces

A straight rod pulled at both ends has a simple formula for how much it stretches. A crane hook or an engine bracket does not. Its shape is irregular, its supports are awkward, and the equations of elasticity usually cannot be solved on paper for it.

A small triangle or block is different. Inside something that small, the computer can assume that the movement follows a simple pattern, usually a straight line or a gentle curve. It only needs to know how far the corners move. Those corners, and sometimes points along the edges, are called nodes.

With enough small pieces, many simple patterns can follow a complicated one closely, much as many short straight lines can trace a circle.

## Each element behaves like a spring

Push on a spring and it gives way by an amount that depends on its stiffness. An element does the same. For a straight bar element, the stiffness is the cross-section area times the [modulus of elasticity](/guide/glossary/#modulus-of-elasticity), divided by the length. A thick, short, steel piece is stiff. A thin, long one is not.

A real part is like thousands of springs tied together. Each node is shared by neighboring elements, and the forces they pass to it must add up to the force applied there. Writing that balance for every node gives one large system of equations, often shortened to:

**K u = f**

Here f is the list of forces, u is the list of unknown movements, and K, the stiffness matrix, records how moving each node affects the forces at the others. Once u is solved, the software works out the strain inside each element and from that the stress.

The spring picture has a limit. A bar's stiffness can be written exactly. A triangle or block in two or three dimensions links several nodes at once, and its stiffness is only an approximation.

## The three stages of an analysis

1. **Preprocessing.** The engineer brings in the shape, often from a CAD file, and divides it into a mesh of elements. Then come the material, the supports and the loads.
2. **Solving.** The program builds the equations and solves them.
3. **Postprocessing.** The results appear as colored maps of movement and stress on the part.

Most of the judgment sits in the first: which face is really held still, where the force actually enters, and which small details matter.

Elements do not need to be the same size. Around a hole, stress rises sharply over a short distance, so the mesh is made finer there and left coarser where little happens.

## A tapered bar you can solve yourself

Take a flat steel bar 200 mm long and 10 mm thick. Its width shrinks evenly from 60 mm at the fixed end to 20 mm at the free end, where a 20,000 N force pulls on it. These are example values, with a modulus of 200,000 MPa.

With one element, pretend the whole bar has its middle width, 40 mm. The stretch is force times length divided by modulus times area:

20,000 × 200 / (200,000 × 400) = 0.050 mm

With two elements, each 100 mm long, the middle widths are 50 mm and 30 mm. Their stretches add up to 0.020 + 0.033 = 0.053 mm. Each element also reports one stress: the force divided by its own cross-section, using its middle width. Repeating the steps with more elements gives this:

| Elements | Stretch | Error in stretch | Highest stress |
| --- | --- | --- | --- |
| 1 | 0.0500 mm | 9.0% | 50 MPa |
| 2 | 0.0533 mm | 2.9% | 67 MPa |
| 4 | 0.0545 mm | 0.8% | 80 MPa |
| 8 | 0.0548 mm | 0.2% | 89 MPa |

Calculus gives the exact stretch for this bar, 0.0549 mm. The true highest stress is at the narrow tip: 20,000 N over 200 square millimeters, or 100 MPa.

The stretch is nearly right with four elements, while the peak stress is still 20% low. A model can predict movement well and miss the stress that would start a crack. This is why engineers refine the mesh and watch the specific number they care about, until it stops changing in any way that matters.

## Why a finer mesh can give a worse number

Model a perfectly sharp inside corner and something odd happens. Each time the elements there get smaller, the reported stress gets higher. It never settles, because in the mathematics the stress at that corner heads toward infinity. This is called a singularity.

The red spot is then a product of the model, since a real corner has some radius and real metal can yield. Stress a short distance away changes very little as the mesh is refined. If the corner stress matters, for example in a part loaded over and over, the model needs the actual rounded fillet and small elements around it.

Rounding corners helps real structures too, as the story of [why airplane windows are rounded](/engineering/why-airplane-windows-are-rounded/) shows.

## How engineers check the answer

Two questions are kept apart. NAFEMS, an association for engineering simulation, and ASME, the American Society of Mechanical Engineers, define them like this:

- **Verification** asks whether the computer solves the mathematical model accurately. Comparing with cases that have known answers, and solving on finer and finer meshes, belong here. The two groups note that skipping mesh studies is often the biggest gap in solid mechanics.
- **Validation** asks whether the model represents the real world well enough for its purpose. That takes physical measurements.

Errors in input data can produce wildly wrong results that the analyst may not notice. A load in the wrong units or a support that is too rigid still produces a smooth, colorful picture. A rough hand calculation is a cheap defense.

## What went wrong at Sleipner

The weak spot was a tricell, a triangular gap where the walls of the platform's concrete cells met. The finite element approximation there underestimated the shear stresses by 47%, so some walls were designed too thin. A later analysis predicted failure at a depth of 62 meters, close to the 65 meters where it happened. The loss was about $700 million.

The software was NASTRAN, a widely used program that began under a NASA contract in the 1960s. The fault was not in the method itself, but in an inaccurate approximation of one part of the structure.

The method reaches far beyond rockets and platforms. NASA lists uses from coffee makers and golf clubs to the Space Shuttle, and researchers [simulate impacts on protective materials](/engineering-software/simulating-impact-resistant-materials/) before firing anything. In product design it is one part of a wider toolkit, explained in [CAD vs CAE vs CAM vs BIM](/engineering-software/cad-vs-cae-vs-cam-vs-bim/).
