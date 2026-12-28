---
title: "How Parametric CAD Works, and How to Build Models That Last"
description: "Change one dimension and the whole part updates, or falls apart. Learn how sketches, constraints and the feature tree work in CAD."
topic: cad-software
pubDate: 2026-12-27T23:31:00Z
guide: true
image:
  src: ../../../assets/illustrations/topics/cad-software.webp
  alt: "A 3D CAD part above the drawing it comes from, with one dimension marked in red"
sources:
  - title: "Wikipedia: computer-aided design"
    url: https://en.wikipedia.org/wiki/Computer-aided_design
  - title: "Wikipedia: solid modeling"
    url: https://en.wikipedia.org/wiki/Solid_modeling
  - title: "Wikipedia: geometric constraint solving"
    url: https://en.wikipedia.org/wiki/Geometric_constraint_solving
  - title: "arXiv: parametric and direct CAD integration, a review"
    url: https://arxiv.org/html/2203.02252v2
keyPoints:
  - "A parametric model stores the steps that built a part, not only its final shape."
  - "A good sketch is fully constrained, so nothing in it can move by accident."
  - "Most broken models come from features attached to the wrong reference."
faq:
  - q: "What is the difference between parametric and direct modeling?"
    a: "Parametric modeling records a history of steps driven by dimensions. Direct modeling lets you push and pull the shape without a history. Many programs offer both."
  - q: "Which CAD program should a beginner choose?"
    a: "Choose one that your school or future employer uses, or one with a free version for learning. Sketches, constraints and features work in much the same way in most of them, so the skill carries over."
  - q: "Why does my model show errors after a small change?"
    a: "A later feature has probably lost something it was attached to, such as an edge that no longer exists. Go back along the feature tree to the first error and repair that one before the others."
---

Drawing a part on a computer is not difficult. Drawing it so that a colleague can change it next year, in two minutes, without breaking anything, is a real skill. It depends on understanding what the software is storing.

## A recipe, not a sculpture

A sculptor who wants a longer nose needs new clay. A cook who wants a bigger cake changes the quantities and follows the same recipe.

Parametric CAD works like the recipe. The program does not store only the final shape. It stores the steps: draw this rectangle, extend it to this height, cut a hole here, round these edges. The list is called the **feature tree** or history. When you change a number near the top, the program runs all the steps again.

Those numbers are the **parameters**, and they give the method its name.

## It starts with a sketch

Most features begin as a flat drawing. You sketch a rough outline, and then add two kinds of information:

- **Dimensions** give sizes: this line is 80 mm, this circle is 10 mm across.
- **Geometric constraints** give relations: these lines are parallel, this circle is centered, this arc is tangent to that edge.

An unfinished sketch can still move. Each independent way of moving is called a **degree of freedom**, and every constraint removes one or more.

### Counting an example

A rectangle has four corners. Each corner has two coordinates, so the free sketch has 8 degrees of freedom.

1. Two sides are horizontal and two are vertical: that removes 4.
2. Fix one corner to the origin: that removes 2.
3. Give the width and the height: that removes the last 2.

The total is zero. The sketch is **fully constrained**, and only a deliberate change can alter it. Many programs show this with a change of color.

If you add a third dimension that repeats the width, the sketch becomes over-constrained, and the program will complain. Two sources for the same fact are a problem in engineering just as they are in accounting.

## Design intent

Consider a plate 100 mm long with a hole in the middle. You can place the hole in two ways:

- 50 mm from the left edge
- halfway between the two edges

Both look identical today. Now stretch the plate to 160 mm. In the first model, the hole stays at 50 mm and is no longer central. In the second, it moves to 80 mm by itself.

Neither one is wrong. If the hole must line up with a bolt on the left, the first is right. If the part must balance, the second is. What matters is that the model expresses the reason. Engineers call this **design intent**, and it is the difference between a drawing and a design.

You can go further and write formulas. If the thickness of a rib should always be 60% of the wall, enter that relation. When the wall changes from 3 mm to 4, the rib goes from 1.8 to 2.4 without anyone having to remember.

## Why models break

Each feature depends on earlier ones. A fillet needs an edge. A hole needs a face. If a change removes that edge, the fillet has nothing to hold on to, and the error spreads to everything after it.

A few habits prevent most of the trouble:

1. **Attach features to stable references**, such as the main planes, and not to a rounded edge that may disappear.
2. **Leave small roundings to the end.** They create many new edges and are easily upset.
3. **Keep sketches simple.** Three clear features are easier to repair than one sketch with sixty lines.
4. **Give names to features and parameters.** "Mounting_hole_diameter" helps. "D47" does not.
5. **Test the model.** Change the main dimensions by a large amount and see what happens. If it survives, others can trust it.

## When history gets in the way

The recipe has its costs. A model with hundreds of features can take time to rebuild, and someone else's history can be hard to understand. When you import a file from another program, the history usually does not come along.

**Direct modeling** avoids this. You select a face and pull it. It is quick for early ideas, for imported parts and for one-off changes. What you lose is the memory of why the shape is as it is. Many current programs combine the two, so you can use history where it helps and direct edits where it does not.

## Before you call it finished

A model can be perfect on the screen and impossible to make. Can a tool reach the bottom of that pocket? Is there a radius in the inner corner, as a rotating cutter always leaves one? Does the [tolerance](/guide/glossary/#tolerance) make sense for the process and the budget?

Ask the person who will make the part, ideally before you have drawn everything. To see what happens next, read [how CNC machines work](/robotics-automation/how-cnc-machines-work/) and [how CAD fits with CAE, CAM and BIM](/engineering-software/cad-vs-cae-vs-cam-vs-bim/).

## A first exercise

Model a simple mug. Make its height, diameter and wall thickness into parameters, and place the handle relative to the height. Then double the height. If the handle is still in a sensible place, you have understood parametric design. If it is floating in the air, you are about to.
