---
title: "STEP vs STL: Which CAD File Should You Send?"
description: "STEP keeps the surfaces of a part while STL keeps only triangles. See what each file loses, how to export it well and which one to send to a shop."
topic: cad-software
pubDate: 2026-12-28T18:10:25Z
guide: true
image:
  src: ../../../assets/illustrations/articles/step-vs-stl-files.webp
  alt: "One part in two files: a STEP model with smooth round surfaces and an STL model made of flat triangles"
sources:
  - title: "Library of Congress: STL file format family"
    url: https://www.loc.gov/preservation/digital/formats/fdd/fdd000504.shtml
  - title: "Library of Congress: binary STL file format"
    url: https://www.loc.gov/preservation/digital/formats/fdd/fdd000505.shtml
  - title: "Library of Congress: STEP-file, ISO 10303-21"
    url: https://loc.gov/preservation/digital/formats/fdd/fdd000448.shtml
  - title: "NIST: STEP File Analyzer and Viewer user guide"
    url: https://nvlpubs.nist.gov/nistpubs/ams/NIST.AMS.200-12.pdf
  - title: "NIST: exchange of CAD models with design intent"
    url: https://www.nist.gov/node/604981
  - title: "3MF Consortium: 3MF core specification"
    url: https://github.com/3MFConsortium/spec_core/blob/master/3MF%20Core%20Specification.md
  - title: "Protolabs: which CAD files can be uploaded"
    url: https://protolabs.helpdocs.io/l/en/help-center/uploading-cad-files
  - title: "SOLIDWORKS blog: preparing a model for 3D printing"
    url: https://blogs.solidworks.com/products/solidworks/preparing-a-solidworks-model-for-3d-printing
keyPoints:
  - "STEP describes the surfaces of a part, while STL replaces them with flat triangles."
  - "Send STEP for machining and molding, and STL or 3MF when a 3D printing service asks for a mesh."
  - "An STL file does not say its unit, so state it and check one known dimension."
faq:
  - q: "Can I convert an STL file back to STEP?"
    a: "A converter can put the triangles inside a STEP file, but that does not rebuild the original surfaces. A round hole stays a ring of flat faces unless someone models it again. Ask for the original CAD file or its STEP export."
  - q: "Is STEP better than STL for 3D printing?"
    a: "It depends on who receives it. A STEP file keeps the exact shape and lets the receiver choose how fine the mesh should be. Many printing tools and services expect a mesh, so check the list of accepted files first."
  - q: "What units does an STL file use?"
    a: "The file holds numbers without a standard place to declare the unit. The program that opens it has to assume one. Write the unit in your message and compare one dimension after import."
  - q: "Should I use 3MF instead of STL?"
    a: "Use 3MF if the program or service that receives it accepts it. It declares its unit, requires a closed mesh and can carry material information. It is still a triangle mesh, so it does not replace STEP for further design work."
---

You finish a bracket in your CAD program and click Export. The list offers STEP and STL, and both give you a file that looks like the bracket on screen. Send the wrong one, and a shop may reject it or make a hole with flat sides.

The short answer: **send STEP** when someone has to machine, mold, measure or edit the part. **Send STL** when a 3D printing service or its slicing program asks for a mesh. The difference lies in how each file describes a shape.

## One stores surfaces, the other stores triangles

An STL file is a list of triangles that cover the outside of a single object. For each triangle it records the three corners and a direction that points away from the surface. A flat face needs few triangles. A curved face needs many, and even then it is only close to the curve.

A STEP file is defined by the international standard ISO 10303. It is a text file that describes product data as linked records. Part geometry is usually stored as a **boundary representation**: faces, each lying on a defined surface, joined along their edges. A drilled hole is recorded as cylindrical surfaces, so the receiving program can tell that it is round and select it.

| Question | STEP | STL |
| --- | --- | --- |
| How is a curve stored? | As a defined surface | As flat triangles |
| Several parts in one file? | Yes, as an assembly | No, one object |
| Dimensions and tolerances? | Possible, mainly in AP242 | No |
| Color? | Possible | No standard way |
| Typical use | Machining, molding, exchange between CAD tools | 3D printing and scanning |

You may see the labels AP203, AP214 and AP242. These are "application protocols", or versions of STEP for particular uses. AP242, first published in 2014, combines and replaces the other two. Choose it when your software offers it. AP242 can also hold a triangle mesh, alone or beside the exact surfaces, so a STEP extension is not a guarantee. Open the file and check.

## How many triangles does a round hole need?

Picture a 100 mm circle drawn with straight segments. The segments cut inside the true curve, and the biggest gap is in the middle of each one. For a radius R and n segments, that gap is:

**gap = R × (1 − cos(180° ÷ n))**

With R = 50 mm, the results are:

| Segments around the circle | Largest gap |
| --- | --- |
| 36 | 0.19 mm |
| 72 | 0.048 mm |
| 158 | 0.0099 mm |
| 360 | 0.0019 mm |

To stay within 0.01 mm, this circle needs at least 158 segments. A plain solid cylinder built that way has 628 triangles, counting its sides and both ends.

The binary form of STL makes file size easy to predict. It has an 80-byte header, a 4-byte triangle count and 50 bytes for every triangle. The cylinder takes 80 + 4 + (628 × 50) = 31,484 bytes. A detailed model with one million triangles takes about 50 MB.

## How to export a good STL

CAD programs let you control how closely the triangles follow the surface. SOLIDWORKS, for example, offers Coarse, Fine and Custom settings, with two main controls:

- **Deviation tolerance** sets how far the mesh may stray over the model as a whole.
- **Angle tolerance** refines small details.

A SOLIDWORKS blog post suggests starting at Fine. In the author's test, a coarse export was under 1 MB and a very fine custom one was nearly 30 MB. Beyond a point, the extra triangles bring little visible gain. Choose a gap several times smaller than what your printer can reproduce, then look at the mesh before sending it.

Pick binary rather than the text version, which makes much larger files. Then check for holes and gaps. A mesh that is not closed leaves a printer's software unsure what is inside the part and what is outside.

## The unit trap

STL has no standard place to say whether 100 means millimeters or inches. If a part that is 100 mm long is read as inches, it becomes 2,540 mm long, 25.4 times too big. A 4 inch part read as millimeters shrinks to 4 mm. Name the unit when you send the file, and measure one known dimension after opening it.

## Where 3MF fits

**3MF** is a newer mesh format made for 3D printing. It also uses triangles, but it fixes several weak points of STL. The model can declare its unit, from micron to meter, and uses millimeters if none is given. Meshes of printable objects must be closed, with faces oriented consistently outward. The format can also carry materials, and it packs everything into a compressed package.

If your printing service accepts 3MF, it is a safer choice than STL.

## What to send, case by case

1. **CNC machining or injection molding:** STEP. Protolabs, a manufacturing service, lists STEP among its accepted files for these processes, but not STL. A [CNC machine](/robotics-automation/how-cnc-machines-work/) follows toolpaths planned from the part's surfaces.
2. **3D printing:** whatever the service asks for. Protolabs accepts both STEP and STL for printing.
3. **A colleague with a different CAD program:** STEP.
4. **A 3D scan:** STL or another mesh format, since a scan is measured as points and triangles.
5. **[Simulation](/engineering-software/what-is-finite-element-analysis/):** usually STEP, so that the analysis program can build its own mesh from clean surfaces.

## What STEP does not promise

STEP moves the shape well, but do not expect the [feature tree](/engineering-software/how-parametric-cad-works/) to come with it. A 2007 NIST paper noted that earlier exchange standards carried shape only and dropped construction history, parameters and constraints. The paper built on then new parts of STEP to fix this, but support depends on the software at both ends. Keep your native CAD file as the master copy.

Tolerances need the same care. A STEP file *can* carry them, yet your export settings and the receiver's software decide whether they arrive. If a dimension matters, send a drawing as well, or confirm that the other side can see the annotations.

For an ordinary handover, three attachments cover most needs: a STEP file, a drawing with the critical tolerances and, only if requested, an STL. To understand where this step sits among design, analysis and manufacturing tools, see [how CAD, CAE, CAM and BIM differ](/engineering-software/cad-vs-cae-vs-cam-vs-bim/).
