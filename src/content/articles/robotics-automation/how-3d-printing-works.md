---
title: "How Does 3D Printing Work? Filament, Resin and Powder"
description: "How 3D printing builds a part layer by layer from a computer model, how filament, resin and powder printers differ, and why printed parts have weak spots."
topic: manufacturing-engineering
pubDate: 2026-12-31T18:11:07Z
guide: true
image:
  src: ../../../assets/illustrations/articles/how-3d-printing-works.webp
  alt: "A filament 3D printer laying a red bead of plastic on a half-printed part built up in thin layers"
sources:
  - title: "NIST: Materials testing standards for additive manufacturing of polymers (NISTIR 8059)"
    url: https://nvlpubs.nist.gov/nistpubs/ir/2015/NIST.IR.8059.pdf
  - title: "NIST and US Army Research Laboratory: Property measurements of 3D printed polycarbonate"
    url: https://pmc.ncbi.nlm.nih.gov/articles/PMC10938461
  - title: "OpenStax: Additive Manufacturing Essentials, additive manufacturing processes"
    url: https://openstax.org/books/additive-manufacturing-essentials/pages/1-2-additive-manufacturing-processes
  - title: "Formlabs: FDM, SLA and SLS 3D printing compared"
    url: https://formlabs.com/blog/fdm-vs-sla-vs-sls-how-to-choose-the-right-3d-printing-technology/
  - title: "Prusa Knowledge Base: First print with PrusaSlicer"
    url: https://help.prusa3d.com/article/first-print-with-prusaslicer-3-0-0_1079761
  - title: "Prusa Knowledge Base: Modeling with 3D printing in mind"
    url: https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135
  - title: "Prusa Knowledge Base: Layers and perimeters"
    url: https://help.prusa3d.com/article/layers-and-perimeters_1748
  - title: "Prusa Knowledge Base: Max volumetric speed"
    url: https://help.prusa3d.com/article/max-volumetric-speed_127176
keyPoints:
  - "A 3D printer turns a computer model into thin slices and builds them one on top of another."
  - "Filament printers melt plastic through a nozzle, resin printers harden liquid with light, and powder printers fuse grains with heat."
  - "Printed parts are often weaker in some directions than others, so the way a part is turned on the printer matters."
faq:
  - q: "Is 3D printing the same as additive manufacturing?"
    a: "Additive manufacturing is the engineering term: joining material to make objects from 3D model data, usually layer by layer. 3D printing is the everyday name for it."
  - q: "What file does a 3D printer need?"
    a: "A slicer program reads a model, for example an STL, 3MF or STEP file in PrusaSlicer, and writes a G-code file with the instructions the printer follows."
  - q: "Do all 3D printers need supports?"
    a: "No. In powder printing, the loose powder holds the part while it is built. Filament and resin printers usually need removable supports under parts that would otherwise start in mid-air."
  - q: "How long does a 3D print take?"
    a: "It depends on the volume of material and how fast the printer can lay it down. A solid 20 mm cube at 9 cubic millimeters per second needs about 15 minutes of pure extrusion."
---

A machine on a desk can make a hollow box, or a gear, without cutting anything and without a mold. It builds the object one thin slice at a time, each joined to the one before. A part 20 mm tall printed in layers 0.2 mm thick is a stack of 100 slices.

That is the whole idea of 3D printing. The engineering name is additive manufacturing: joining material to make objects from 3D model data, usually layer by layer. What changes between printers is how each slice is formed.

## From a computer model to a stack of slices

A print starts as a 3D model, drawn in design software or downloaded. The printer cannot use the shape directly. A program called a slicer cuts it into layers and combines the geometry with your settings to write the machine's instructions, usually a file called G-code.

The slicer also decides things the model does not show:

- **Walls.** The outer lines of each layer form a shell. More lines make a thicker shell.
- **Infill.** The inside is often filled with an open pattern instead of solid material. It makes the part stiffer and holds up the top surfaces.
- **Supports.** A layer cannot be laid on thin air, so steep overhangs get temporary scaffolding that you break off later.

If you are choosing a file to send to someone else, see the difference between [STEP and STL files](/engineering-software/step-vs-stl-files/).

## Filament printers: a very precise hot glue gun

The most familiar printer is fed by a spool of plastic filament. A heated nozzle melts it and pushes out a narrow bead. Motors move the nozzle and the bed so the bead traces the slice. Then the distance between them grows by one layer and the process repeats. This is called material extrusion, often sold as FDM or FFF.

The hot glue gun comparison stops at precision and at bonding. The new bead must heat the surface of the plastic already there enough for the two to join. Researchers at NIST, the US National Institute of Standards and Technology, describe long polymer molecules moving across the boundary between the hot bead and the cooler one. How strong that join becomes depends on temperature, on the plastic and on the shape of the bead. As the plastic cools it also shrinks, which leaves stress locked in the part and can warp it.

The usual desktop nozzle is 0.4 mm wide. Prusa, a printer maker, advises keeping the layer height below 80 percent of the nozzle diameter, or about 0.32 mm for that size. Thinner layers give finer detail and take longer, and Prusa notes that going down to 0.07 or 0.05 mm brings little visible gain.

## Resin and powder printers: light and heat instead of a nozzle

Extrusion is one of seven families of additive manufacturing. The others are vat photopolymerization, powder bed fusion, binder jetting, material jetting, sheet lamination and directed energy deposition. Three are easy to picture side by side.

| Type | What forms a layer | What holds up overhangs | After printing |
| --- | --- | --- | --- |
| Filament (extrusion) | A nozzle lays melted plastic | Printed supports | Break or cut off supports |
| Resin (vat photopolymerization) | Light hardens liquid in a tank | Printed supports | Wash, often cure with more light, sand marks |
| Powder (powder bed fusion) | A laser or other heat source fuses grains | The loose powder itself | Dig out the part and remove leftover powder |

A resin printer does not melt anything. Light triggers a chemical reaction that turns selected areas of liquid resin solid. A common form is called stereolithography, or SLA.

In the powder method called selective laser sintering, a powerful laser fuses small polymer particles. A fresh layer of powder is then spread on top and the laser draws the next slice. Because unused powder surrounds the part, it can have shapes that would be awkward to support. Other powder bed machines work with metal.

## How long a print takes: a calculation

For a filament printer, the flow of plastic through the nozzle is about layer height times bead width times speed. Take these example settings: 0.2 mm layers, a 0.45 mm bead and 100 mm per second.

1. Flow: 0.2 × 0.45 × 100 = 9 cubic millimeters per second.
2. A solid cube 20 mm on each side holds 20 × 20 × 20 = 8,000 cubic millimeters.
3. Time: 8,000 ÷ 9 = 889 seconds, about 15 minutes.

Now use 0.1 mm layers with the same bead width and speed. The flow falls to 4.5, and the time doubles to about 30 minutes. A real print also spends time speeding up, slowing down and moving without printing, while open infill uses less plastic than a solid cube.

Speed cannot be raised without limit. A nozzle can only melt so much plastic each second. Prusa lists about 8 to 12 cubic millimeters per second as typical for a standard all-metal hot end, with higher figures for high-flow designs.

## Why a printed part can break more easily one way

A molded plastic part behaves much the same in every direction. A printed filament part often does not, because it is made of beads with joins and small gaps between them.

A study by NIST and the US Army Research Laboratory measured this on polycarbonate printed on an industrial machine with a very fine nozzle. Strips were pulled until they broke.

| How the beads ran | Average tensile strength |
| --- | --- |
| Along the direction of the pull | 54.7 MPa |
| At 45 degrees to it | 19.3 MPa |
| Across it | 10.4 MPa |

MPa, or megapascal, measures force per area. The strips with beads running across the pull had only 19 percent of the strength of those with beads along it, since the load had to pass from bead to bead. The same study's [injection molded](/robotics-automation/how-injection-molding-works/) reference reached 58.4 MPa. These numbers belong to that material and machine, not to every printer.

The joins between layers are another weak direction. So turn a part on the print bed so that its main loads run along the beads, not across the joins. Resin and powder parts tend to be more even. Formlabs, which sells both kinds of printer, calls its powder parts mostly the same in every direction, though NIST notes that laser sintered parts can still differ with direction.

## What 3D printing does not do well

A printer needs no mold and no cutting tool, which suits prototypes, custom parts and small batches. It has real limits:

- **Overhangs.** Prusa says desktop filament printers can usually print overhangs of about 45 to 60 degrees cleanly, depending on nozzle and settings. Short bridges may work without support.
- **Thin details.** A wall thinner than one bead cannot be printed by the nozzle.
- **Fit.** Parts that must slide or snap together need a gap in the design. Prusa suggests starting at 0.3 mm or more for moving parts on its printers.
- **Surface.** Layers can show as ridges, and surfaces that rested on supports come out rougher.
- **Speed.** Parts are built one thin layer at a time, so for large batches a mold, often cut by [CNC machining](/robotics-automation/how-cnc-machines-work/), can be the better choice.

Design software helps with these. With [parametric CAD](/engineering-software/how-parametric-cad-works/), you can change a clearance or wall thickness by editing one value and print again.

If you have a filament print nearby, tilt it under a lamp. The fine lines across its sides are the layers, and their direction shows which way it stood while it was made.
