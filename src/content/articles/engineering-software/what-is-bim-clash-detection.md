---
title: "How BIM Finds Mistakes Before a Building Is Built"
description: "A pipe that crosses a beam is cheap to move on a screen and expensive on site. Here is how BIM models, clash detection and open formats work."
topic: bim-software
pubDate: 2026-12-27T23:32:00Z
guide: true
image:
  src: ../../../assets/illustrations/topics/bim-software.webp
  alt: "A building model separated floor by floor, with a red duct running through its structure"
sources:
  - title: "NIST: cost analysis of inadequate interoperability in the US capital facilities industry (PDF)"
    url: https://nvlpubs.nist.gov/nistpubs/gcr/2004/NIST.GCR.04-867.pdf
  - title: "Autodesk: levels of development in BIM"
    url: https://www.autodesk.com/solutions/bim-levels-of-development
  - title: "Wikipedia: building information modeling"
    url: https://en.wikipedia.org/wiki/Building_information_modeling
keyPoints:
  - "A BIM model is made of objects that know what they are, such as doors, beams and pipes."
  - "Clash detection compares the models of each team and lists the places where they conflict."
  - "The software finds the conflicts, but people still have to decide who moves."
faq:
  - q: "Is Revit the same as BIM?"
    a: "No. Revit is one program used for BIM. BIM is the wider way of working, in which teams share structured information about a building. Other programs do the same job."
  - q: "Is BIM useful for a small house?"
    a: "It can be, especially if the same model produces the drawings and the list of materials. For a simple job, a full coordination process may cost more effort than it saves."
  - q: "What is an IFC file?"
    a: "IFC is an open format for exchanging building models between programs from different companies. It was published as an international standard, ISO 16739."
---

Picture a new hospital with the ceiling still open. The ventilation team arrives to hang a duct and finds a steel beam exactly where the duct should go. Work stops. Phone calls begin. Somebody will have to cut, move or redesign something, and everybody else will wait.

Nobody made a bad drawing. The duct was correct on one plan and the beam was correct on another. The trouble was that no one had put them together.

## Objects instead of lines

In a traditional drawing, a wall is a pair of lines. The computer has no idea that it is a wall.

In building information modeling, or **BIM**, the wall is an object. It knows its height, its material, its fire rating and the doors that belong to it. A pipe knows its diameter and the system it is part of. Move the wall, and the plan, the section and the list of materials change with it.

That makes new questions possible. How many doors have a fire rating of 60 minutes? How much concrete is on the third floor? The model can answer, because the information is there and not only the shape.

## How clash detection works

Each discipline usually builds its own model: architecture, structure, plumbing, electrical, ventilation. A coordinator combines them, and the software checks every pair of objects. There are three common kinds of conflict:

| Type | What it means | Example |
| --- | --- | --- |
| Hard clash | Two objects occupy the same space | A pipe through a beam |
| Clearance clash | Objects are too close | No room to open a valve |
| Time clash | Work overlaps on site | Two teams in one corridor on the same day |

### Why the computer needs a shortcut

Suppose a hospital model has 50,000 objects. Checking every object against every other would mean:

**50,000 × 49,999 ÷ 2 = about 1.25 billion pairs**

So programs first draw an imaginary box around each object. If two boxes do not touch, the objects inside cannot touch either, and the pair is dropped. Only the few that remain get the slow, exact calculation.

## The hard part is human

The first report on a large project can list thousands of clashes. Many are the same problem repeated. One duct at the wrong height may hit forty beams, and that is one decision, not forty.

A good coordinator therefore groups the results, removes the harmless ones and brings the rest to a meeting. Then comes the question no software can settle: who moves? There is an order that often works:

1. The structure stays, because changing it affects everything.
2. Drains come next, because they need a slope to flow by gravity.
3. Large ducts follow, since they are hard to bend around things.
4. Water pipes and cables adapt, being smaller and more flexible.

Consider a drain that falls 1% along 20 meters. It has to drop 20 centimeters from one end to the other. In a tight ceiling, those centimeters are precious, and everybody else must work around them.

## How finished is the model?

A model can look precise and still be a guess. To avoid misunderstandings, teams agree on a **level of development** for each part:

- **LOD 100:** an idea, with approximate size
- **LOD 200:** a general system with approximate dimensions
- **LOD 300:** exact size and position, ready for construction drawings
- **LOD 350:** adds the connections with neighboring parts
- **LOD 400:** detailed enough to manufacture
- **LOD 500:** checked against what was actually built

Different elements can be at different levels on the same day. Checking for clashes between two objects at LOD 100 is a waste of time, because both will change.

## The price of not talking

In 2004, a study for the US National Institute of Standards and Technology estimated that poor exchange of information cost the American capital facilities industry $15.8 billion a year, based on data from 2002. Owners and operators carried about two thirds of it, mostly while running and maintaining the buildings.

The study is old, and software has improved since then. The lesson still holds, though. The biggest loss was not during design. It came afterward, when someone needed to know which pump was behind a wall and could not find out.

This is why open formats matter. If each firm keeps its data in a private format, information is lost at every handover. **IFC** gives different programs a common language, although exchanges still need testing before a project depends on them.

## What BIM cannot do

It cannot rescue a poor process. If one team updates its model every week and another every two months, the software will faithfully compare new work with old. It also cannot see what nobody modeled. A sprinkler pipe left out of the model will clash with nothing until the day it meets the ceiling.

Teams that do well agree on a few rules at the start: who models what, how often files are shared, where the origin of the coordinates lies and who has the last word.

## Where to begin

Start small. Model one floor of a simple building, with structure and plumbing in separate files. Combine them, find three conflicts and solve them. You will learn more about how buildings fit together in one afternoon than in a week of looking at plans. For an overview of the tools involved, see [CAD vs CAE vs CAM vs BIM](/engineering-software/cad-vs-cae-vs-cam-vs-bim/).
