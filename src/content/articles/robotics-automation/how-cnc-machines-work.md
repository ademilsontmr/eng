---
title: "How CNC Machines Work: From Digital Model to Metal Part"
description: "A CNC machine follows coordinates to cut metal within hundredths of a millimeter. See how axes, G-code, speeds and feeds work together."
topic: manufacturing-engineering
pubDate: 2026-12-27T23:33:00Z
guide: true
image:
  src: ../../../assets/illustrations/topics/manufacturing-engineering.webp
  alt: "A CNC milling machine cutting a metal part with a red tool"
sources:
  - title: "Wikipedia: history of numerical control"
    url: https://en.wikipedia.org/wiki/History_of_numerical_control
  - title: "Wikipedia: speeds and feeds"
    url: https://en.wikipedia.org/wiki/Speeds_and_feeds
  - title: "Wikipedia: G-code"
    url: https://en.wikipedia.org/wiki/G-code
  - title: "MIT Center for Bits and Atoms: chip load"
    url: https://pub.pages.cba.mit.edu/feed_speeds/parameter_explanations/chipload.html
keyPoints:
  - "A CNC machine moves a tool along programmed coordinates while motors and sensors correct its position."
  - "Spindle speed and feed rate must match the tool, the material and each other."
  - "Holding the part firmly is as important as the program."
faq:
  - q: "What does CNC stand for?"
    a: "Computer numerical control. The machine follows numbers, such as positions and speeds, that a computer reads and turns into motion."
  - q: "What is the difference between a mill and a lathe?"
    a: "In a mill, the tool spins and the part is held on a table. In a lathe, the part spins and the tool stays still as it moves along. Mills suit blocks and pockets, and lathes suit round parts."
  - q: "Is CNC machining better than 3D printing?"
    a: "They solve different problems. Machining gives accurate surfaces in strong, common metals. Printing makes complex shapes with little waste. Many parts are printed first and then machined where precision matters."
---

Put a block of aluminum in the machine, close the door and press a button. Twenty minutes later, you take out a bracket with smooth pockets, clean holes and edges that match the drawing within a few hundredths of a millimeter.

It looks automatic, and in one sense it is. But the machine only follows orders. The intelligence is in the preparation.

## From punched tape to computers

After the Second World War, aircraft parts were becoming too complex to make by hand with enough accuracy. John T. Parsons, a manufacturer in Michigan, proposed guiding a machine by numbers. The US Air Force paid for the work, and the Massachusetts Institute of Technology showed a working milling machine in September 1952. It read its instructions from punched tape, and its controller contained about 250 vacuum tubes.

Computers later replaced the tape, and *numerical control* became *computer numerical control*. The principle has not changed: positions are numbers, and motion follows them.

## The parts of the machine

- **The spindle** turns the cutting tool, often thousands of times a minute.
- **The axes** move the tool or the table. X and Y are horizontal, and Z is up and down.
- **Servo motors and ball screws** convert commands into smooth, precise motion.
- **Position sensors** report where each axis really is.
- **The controller** reads the program and coordinates everything.
- **Coolant** removes heat and washes away chips.

The machine compares the commanded position with the measured one many times a second and corrects the difference. That is [closed-loop control](/guide/glossary/#closed-loop-control).

Three axes are enough for a great many parts. Five-axis machines can also tilt the tool or the part, which gives access to more sides in one setup.

## What the program looks like

Most machines understand a language called **G-code**. Here is a small fragment:

```
G21              ; units in millimeters
S6000 M03        ; spindle on, 6,000 rpm
G00 X10 Y10 Z5   ; move quickly to a point above the part
G01 Z-2 F200     ; go down 2 mm into the material, slowly
G01 X60 F900     ; cut in a straight line to X = 60
```

G00 is a fast move through the air. G01 is a controlled cut, and F sets how fast. Confusing the two is a classic and expensive mistake.

Few people write long programs by hand. CAM software creates them from the [CAD model](/engineering-software/how-parametric-cad-works/). Still, an operator who can read G-code can catch an error before the machine does.

## Speeds and feeds: a worked example

Two numbers decide how the cut goes. **Spindle speed** is how fast the tool turns. **Feed rate** is how fast it advances.

Take a cutter 10 mm in diameter with 3 cutting edges, working in aluminum. We choose a cutting speed of 200 meters per minute, which is how fast each edge moves through the metal.

1. **Spindle speed** = 1,000 × 200 ÷ (3.14 × 10) = about 6,400 rpm
2. Each edge should remove a slice about 0.05 mm thick. This is the **chip load**.
3. **Feed rate** = 6,400 × 3 × 0.05 = about 960 mm per minute

Now try the same cutter in mild steel, at 30 meters per minute. The speed falls to about 950 rpm and the feed to around 140 mm per minute. The same shape takes almost seven times as long. That is one reason why material choice affects price so much.

These are example values. The tool maker's tables give the right starting point for each case.

Going slower is not always safer. If the feed is too low, the edge rubs instead of cutting. It heats up, hardens some metals and wears out early. A healthy cut makes real chips, and the chips carry the heat away.

## Holding the part

Beginners worry about the program. Experienced machinists worry about the clamp. Cutting forces push and shake the part, and if it moves by a tenth of a millimeter, the best program in the world will produce scrap.

The usual sequence is:

1. Fix the raw block firmly, with room for the tool to pass.
2. Touch off, which means telling the machine exactly where the block is.
3. Rough out most of the material quickly.
4. Finish with a light, accurate pass.
5. Turn the part over, if needed, and repeat.

Each time the part is turned, a small positioning error creeps in. Designers who keep critical features on one side make life easier for everyone.

## Design with the tool in mind

A round cutter cannot make a sharp inner corner. If the drawing shows one, the shop will ask questions. Deep, narrow pockets need long, thin tools that bend and vibrate. As a rough guide, keep the depth of a pocket within three or four times the tool's diameter.

Tolerances deserve thought as well. Asking for ±0.01 mm on every surface can multiply the cost. Ask for it only where two parts must fit.

## Why it still matters

CNC machining is not the newest way to make things, and for thousands of identical parts, casting or forming is often cheaper. But when you need strong, accurate parts in small or medium numbers, it is hard to beat. It also makes the molds and dies that other processes depend on. Many of the objects around you began with a spinning tool and a list of coordinates.
