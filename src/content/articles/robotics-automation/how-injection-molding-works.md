---
title: "How Injection Molding Works, and Why Parts Shrink"
description: "How injection molding turns plastic pellets into parts: the screw, the mold, clamp force, cooling time and the shrinkage every designer plans for."
topic: manufacturing-engineering
pubDate: 2026-12-28T22:10:10Z
guide: true
image:
  src: ../../../assets/illustrations/articles/how-injection-molding-works.webp
  alt: "Cutaway injection molding machine: a screw pushes red molten plastic into a split mold"
sources:
  - title: "MIT 2.810: Injection molding lecture slides"
    url: https://web.mit.edu/course/2/2.810/www/files/lectures/lec8-injection-molding-2019.pdf
  - title: "MIT OpenCourseWare: 2.008 Design and Manufacturing II, Injection Molding"
    url: https://ocw.mit.edu/courses/2-008-design-and-manufacturing-ii-spring-2025/mit2_008_s25_lec03.pdf
  - title: "US Patent 5,454,995: background on the reciprocating screw cycle"
    url: https://patents.google.com/patent/US5454995
  - title: "Autodesk Moldflow: How plastic fills a mold"
    url: https://help.autodesk.com/cloudhelp/2015/ENU/MoldflowComm/files/GUID-66A1762F-CC20-486D-8EAA-3001A7FFD39C.htm
  - title: "Autodesk Moldflow: Cooling time"
    url: https://help.autodesk.com/cloudhelp/2015/ENU/MoldflowComm/files/GUID-8AD46025-69CA-40CF-AB5A-623CF2CFF708.htm
  - title: "KEYENCE: Injection molding formulas"
    url: https://www.keyence.com/ss/products/measure-sys/machining/formula/injection-molding.jsp
  - title: "Protolabs: Improving part design with uniform wall thickness"
    url: https://www.protolabs.com/resources/design-tips/improving-part-design-with-uniform-wall-thickness/
keyPoints:
  - "A turning screw melts plastic pellets, then moves forward and pushes the melt into a closed metal mold."
  - "Extra pressure and careful cooling limit shrinkage, but cannot remove it, so the mold cavity is made oversize."
  - "Cooling time grows with the square of wall thickness, which is why good molded parts have thin, even walls."
faq:
  - q: "What is injection molding used for?"
    a: "It makes plastic parts in large numbers, including thin housings with ribs and bosses for appliances and electronics, containers, toys and many other daily items."
  - q: "Why do injection molded parts have sink marks?"
    a: "A thick spot, such as the base of a rib, cools and shrinks later than the wall around it and can pull the surface inward. Thin, even walls reduce the problem."
  - q: "What is flash on a plastic part?"
    a: "Flash is a thin film of plastic that escaped where the mold halves or ejector pins meet. Poor mold quality, too much injection pressure or too little clamp force can cause it."
  - q: "Why do molds have draft angles?"
    a: "Walls are tapered slightly, often by 1 to 2 degrees, so the cooled part can be pushed out of the mold without dragging on it."
---

Take the battery cover off a TV remote and look at its inner side. Small circles, thin ribs or a tiny rough spot on an edge are the fingerprints of injection molding. The process melts plastic pellets, forces the melt into a hollow metal mold, cools it and pushes out a finished part. Then it does it again.

The hard part is not filling the mold. It is that hot plastic takes up more room than cold plastic. A part shrinks as it cools, and almost every design rule in molding exists to manage that shrinkage.

## A screw that melts, then pushes

The machine has two halves. The injection unit prepares the plastic. The clamping unit holds the mold shut.

Pellets drop from a hopper into a heated barrel with a long screw inside. As the screw turns, it carries the pellets forward and works them into a uniform melt. The melt collects in front of the screw tip, and the screw slides backward to make room for it.

When enough material has built up for one part, called a shot, the screw stops turning. It then moves forward fast and acts as a plunger, driving the melt through a nozzle into the mold. One component does two jobs, and the design is called a reciprocating screw.

The push has to be hard because molten plastic is thick. MIT lecture notes put its viscosity, its resistance to flow, at around 1,000 pascal seconds. Molten aluminum is around 0.001. That is a factor of about a million.

## Filling, packing and cooling

Inside the mold, the melt that touches the cold metal freezes almost at once into a skin. Hot plastic keeps flowing down the middle and turns outward at the front, a pattern called fountain flow.

Once the cavity is full, the machine keeps up the pressure. This packing stage squeezes in a little more melt to make up for some of the shrinkage. It works only while the gate, the narrow entrance to the cavity, is still soft. The gate is designed to freeze quickly so that plastic cannot flow back out.

Then the part cools until it is stiff enough to eject. Meanwhile the screw is already turning and preparing the next shot. The mold opens, pins push the part out, and the mold closes again.

An MIT course gives these typical times:

| Step | Typical time |
| --- | --- |
| Mold close | 1 to 2 s |
| Injection | 2 to 5 s |
| Pack and hold | 8 to 10 s |
| Part cooling | 10 to 20 s |
| Mold open and ejection | about 2 s |

Added up, that is roughly 23 to 39 seconds per cycle. Real cycles can be much shorter or longer, depending mostly on the part.

## Why the mold needs so much clamp force

The melt pushes on the mold walls, trying to open the two halves like a jack. The machine must hold them closed. The force it needs is about the pressure in the cavity multiplied by the projected area: the size of the shadow the part and its plastic feed channels cast on the parting face.

KEYENCE, a maker of industrial measuring equipment, gives 300 to 500 kilograms-force per square centimeter as the general range of cavity pressure.

Take an example: a flat tray 20 cm by 15 cm, at a cavity pressure of 400.

1. Projected area: 20 × 15 = 300 cm².
2. Force: 400 × 300 = 120,000 kilograms-force.
3. That is 120 metric tons of force, or about 1.18 meganewtons.

A thin plastic tray therefore needs a machine able to press with the weight of 120 tons. Mold four trays at once and the area, and the force, grow at least fourfold. Too little clamp force lets melt squeeze out along the seam as a thin film called flash.

## Cooling sets the pace

Autodesk's documentation for its Moldflow simulation software says mold cooling takes more than two thirds of the total cycle for thermoplastics, the plastics that soften again when heated. Plastic carries heat poorly, so the center of a wall stays hot long after the surface has set.

A simple estimate from heat conduction shows how much wall thickness matters. With the mold surfaces held at a steady temperature, the middle of a flat wall loses about 90 percent of its extra heat after a time of roughly L² divided by α. Here L is half the wall thickness, and α is the thermal diffusivity, a measure of how fast temperature evens out. MIT's notes give about 0.0012 cm² per second for thermoplastics, or 0.12 mm² per second.

| Wall thickness | Half thickness L | Estimated cooling time |
| --- | --- | --- |
| 2 mm | 1 mm | 1 ÷ 0.12 = about 8 s |
| 3 mm | 1.5 mm | 2.25 ÷ 0.12 = about 19 s |
| 4 mm | 2 mm | 4 ÷ 0.12 = about 33 s |

Doubling the wall from 2 to 4 mm makes the wait four times longer. These are estimates, not machine settings. Real values depend on the material and on the temperature at which the part can safely leave the mold.

## Shrinkage, sink marks and warping

Because packing cannot replace all the lost volume, toolmakers cut the cavity larger than the finished part. How much larger depends on the plastic.

| Plastic | Typical shrinkage |
| --- | --- |
| Polystyrene | 0.2 to 0.6% |
| ABS | 0.3 to 0.8% |
| Polycarbonate | 0.5 to 0.8% |
| Nylon | 0.6 to 2.0% |
| Polypropylene | 1.0 to 3.0% |
| Polyethylene | 1.5 to 6.0% |

For an example part 100 mm long, 0.5 percent shrinkage means a cavity of about 100.5 mm. At 2 percent it is about 102 mm. Changing the plastic after the mold is cut can therefore put the part out of tolerance.

Shrinkage is not even the same in all directions. MIT's notes show an example that shrinks 2.0 percent along the flow and 1.2 percent across it. When one area shrinks more than another, the part bends out of shape. A thick spot that cools last can pull the surface into a shallow dent called a sink mark.

## Thicker is not the way to stiffer

It seems natural to strengthen a weak plastic part by making its wall thicker. In molding this often backfires: the thick section takes longer to cool and invites sink marks, warping and hollow voids inside.

The better fix is ribs, thin fins on the hidden side of the wall. Protolabs, a company that molds parts to order, advises making them about 40 to 60 percent as thick as the wall they join. It lists recommended walls of about 1.1 to 3.6 mm for ABS and 0.6 to 3.8 mm for polypropylene. MIT advises keeping the wall within 10 percent of its nominal thickness.

## What injection molding cannot do well

The speed comes after a large first step: someone has to design and machine the mold, often with [computer-controlled CNC machines](/robotics-automation/how-cnc-machines-work/). That cost pays off only when it is spread over many parts.

The shape also has limits. A part must come out of the mold, so faces parallel to the opening direction need a slight taper, called draft. Hooks and side holes, known as undercuts, need extra sliding pieces in the mold. Where two streams of melt meet, for example behind a hole, they can leave a weld line.

Designers deal with these limits early. A [parametric CAD model](/engineering-software/how-parametric-cad-works/) lets them change wall thickness or draft without redrawing the part, and [finite element analysis](/engineering-software/what-is-finite-element-analysis/) can check stiffness before any metal is cut. When the design goes to a toolmaker, the [choice between STEP and STL files](/engineering-software/step-vs-stl-files/) matters.

Next time you hold a molded part, turn it over. Look for the gate scar, the small circles left by ejector pins and the thin ribs hiding behind a smooth front.
