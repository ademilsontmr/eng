---
title: "Mesh Convergence Study: How Fine Should an FEA Mesh Be?"
description: "How to run a mesh convergence study with three meshes, estimate the remaining error, and spot the stress peaks that will never settle down."
topic: simulation-software
pubDate: 2027-01-01T16:09:57Z
guide: true
image:
  src: ../../../assets/illustrations/articles/mesh-convergence-study.webp
  alt: "A plate with a hole in three mesh sizes, coarse to fine, each with a stress column that levels off near a red line"
sources:
  - title: "NASA Glenn, NPARC Alliance: Examining spatial (grid) convergence"
    url: https://www.grc.nasa.gov/www/wind/valid/tutorial/spatconv.html
  - title: "ASME Journal of Fluids Engineering: Estimating and reporting discretization uncertainty"
    url: https://qa12.asme.org/wwwasmeorg/media/ResourceFiles/Shop/Journals/JFENumAccuracy.pdf
  - title: "Abaqus documentation, University of Colorado copy: Mesh convergence"
    url: https://ceae-server.colorado.edu/v2016/books/gsa/ch04s04.html
  - title: "Autodesk Fusion Help: Mesh convergence"
    url: https://help.autodesk.com/cloudhelp/ENU/Fusion-Simulate/files/SIM-MESH-CONVERGENCE.htm
  - title: "NAFEMS and ASME: What is Verification and Validation?"
    url: https://www.nafems.org/downloads/working_groups/amwg/4pp_nafems_asme_vv.pdf
keyPoints:
  - "A mesh convergence study solves the same model on finer meshes and tracks the results that matter."
  - "Three meshes let you estimate the order of convergence and the error left in the finest one."
  - "Stress at an ideal sharp corner keeps rising, so no amount of refinement settles it."
faq:
  - q: "How many meshes do I need for a convergence study?"
    a: "Two show whether the result moves. Three let you calculate the observed order of convergence and check that the meshes are fine enough for the error estimate to hold."
  - q: "What percentage change counts as converged?"
    a: "There is no universal number. Autodesk suggests less than 1% or 2% between steps as an example. Judge it against the accuracy your decision needs, and check how much finer the new mesh really was."
  - q: "Do I need to refine the whole model?"
    a: "Usually not. A fine mesh matters mostly where stress changes quickly over a short distance. Areas with low gradients, or results you do not care about, can stay coarse."
  - q: "Does a converged result mean the simulation is right?"
    a: "No. It means the equations of the model are solved closely enough. Wrong loads, supports or material data give a converged wrong answer, which only comparison with physical reality can expose."
---

You add some elements to a model, run it again, and the peak stress moves by 0.1%. It looks finished. It may still be almost 2% away from the value the mesh is heading toward, because the two meshes were nearly the same.

A mesh convergence study is the test that avoids this trap. You solve the same problem on meshes that get clearly finer, follow the results you care about, and stop when further refinement changes them too little to matter. The mesh is the set of small elements that [finite element analysis](/engineering-software/what-is-finite-element-analysis/) cuts a part into.

## Pick the number before you pick the mesh

A model does not converge as a whole. Each result settles at its own pace.

The Abaqus documentation shows this with a lug, a flat tab with a hole, solved on four meshes:

| Mesh | Displacement at the hole | Peak stress at the hole | Peak stress where the lug is attached |
| --- | --- | --- | --- |
| Coarse | 0.000307 | 256 MPa | 312 MPa |
| Normal | 0.000313 | 311 MPa | 365 MPa |
| Fine | 0.000314 | 332 MPa | 426 MPa |
| Very fine | 0.000315 | 345 MPa | 496 MPa |

The displacement, in the length unit of the model, barely moves after the second mesh. The stress at the hole is still climbing. Stress converges more slowly because it is calculated from how the displacement changes across each element. The last column never settles, for a different reason explained below.

So write down the quantity that drives your decision, such as the stress at one fillet or the deflection at one point. Read it at the same physical place on every mesh. Autodesk warns that comparing the highest stress anywhere in the model is not valid if that maximum jumps from one location to another.

## How to run the study

1. Build a sensible coarse mesh and solve it.
2. Refine, especially where stress changes quickly, and solve again.
3. Refine again by a similar factor.
4. Compare the chosen result across all three.
5. If the meshes were refined evenly, estimate the remaining error as shown below.

Refinement does not have to be uniform for a simple comparison. In the Abaqus lug, a mesh refined only near the hole gave 346 MPa there, close to the 345 MPa of the very fine mesh, with far less computing time. The error formulas below are stricter: they assume the refinement is systematic, with similar element shapes.

## How much finer is finer

For a solid model, halving the element size everywhere multiplies the number of elements by about eight. Going the other way, the refinement ratio in three dimensions is roughly the cube root of the increase in element count.

Going from 100,000 to 150,000 elements sounds like a big step. The cube root of 1.5 is only 1.14. A guideline published for the ASME Journal of Fluids Engineering says a ratio above 1.3 is desirable, based on experience. That needs about 2.2 times as many elements, or 220,000. A NASA tutorial sets a lower floor of 1.1, mainly to keep the refinement effect above round-off and solver noise.

## A three-mesh calculation you can repeat

Richardson extrapolation uses the way a result changes between meshes to estimate where it would end up with infinitely small elements. The values here are invented for the example. The element size is halved each time, so the ratio r is 2.

| Mesh | Relative element size | Peak stress |
| --- | --- | --- |
| Coarse | 4 | 180 MPa |
| Medium | 2 | 195 MPa |
| Fine | 1 | 201 MPa |

**Step 1: find the observed order p**, which says how fast the error shrinks. Divide the first change, 15 MPa, by the second, 6 MPa. Then p = ln(2.5) / ln(2) = 1.32.

**Step 2: extrapolate.** The value of r raised to p is 2.5. The estimate is 201 + 6 / (2.5 - 1) = 205 MPa.

**Step 3: calculate the Grid Convergence Index, or GCI.** This is an error band with a safety factor, proposed by Patrick Roache. With three meshes the recommended factor is 1.25:

GCI = 1.25 × (6 / 201) / (2.5 - 1) = 2.5%

Report about 201 MPa with a numerical uncertainty of 2.5%, or about 5 MPa. With only two meshes you cannot measure p, and the recommended safety factor rises to 3.

Now return to the opening trap. Suppose the next mesh after the 201 MPa one had a ratio of only 1.05. With the same p, the error of 4 MPa would shrink to 3.75 MPa. The result would move by just 0.25 MPa, or 0.12%, while still sitting 1.8% below the estimate.

## When the formulas do not apply

These formulas come from fluid simulation, and stress models can break their conditions too.

- **The meshes must be fine enough** for the error to follow a steady pattern, called the asymptotic range. NASA's check compares the GCI of the coarser pair with r to the power p times the GCI of the finer pair. A ratio near 1 is good. In the example it is about 1.03.
- **The result should move in one direction.** If it goes up and then down, the simple calculation of p above fails. The ASME guideline uses a longer form and asks authors to report such behavior.
- **The solver must have finished.** In fluid or nonlinear runs that iterate, leftover iteration error can hide the mesh effect. The ASME guideline wants it at least ten times smaller than the mesh error.
- **Time steps count too.** In a transient run, such as an [impact simulation](/engineering-software/simulating-impact-resistant-materials/), the time step needs its own check.

## The stress that never converges

In the lug table, the stress at the attachment rose by 70 MPa in the last refinement alone. The lug had been modeled as meeting a rigid base at a perfectly sharp corner. In the mathematics, the stress there is infinite. This is a singularity, and a finer mesh only gets closer to infinity.

The cure is in the model, not the mesh. If you need the stress at that spot, include the real fillet and let the supporting part deform. If you do not, read results away from the corner and say that the local peak depends on the mesh. Corner shape matters in real parts too, which is why [airplane windows are rounded](/engineering/why-airplane-windows-are-rounded/).

## What convergence does not tell you

A converged mesh means the computer is solving your mathematical model closely. NAFEMS, an engineering simulation association, and ASME call this part of verification. Validation is a separate question: does the model represent the real part well enough? That needs evidence from physical testing. A model with the wrong load converges just as smoothly as a correct one.

The two groups also note that missing mesh studies are often the largest gap in verification for solid mechanics. Three runs and a few lines of arithmetic close much of it. To see where this step fits in design work, read [CAD vs CAE vs CAM vs BIM](/engineering-software/cad-vs-cae-vs-cam-vs-bim/).
