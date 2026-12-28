---
title: "How Automated Production Lines Work"
description: "Sensors, conveyors, robots and controllers have to keep one rhythm. Learn how takt time, bottlenecks and OEE explain a factory line."
topic: factory-automation
pubDate: 2026-12-27T23:34:00Z
guide: true
image:
  src: ../../../assets/illustrations/topics/factory-automation.webp
  alt: "Boxes moving on conveyors through an automated line, with a scanning station in red"
sources:
  - title: "Wikipedia: takt time"
    url: https://en.wikipedia.org/wiki/Takt_time
  - title: "Wikipedia: overall equipment effectiveness"
    url: https://en.wikipedia.org/wiki/Overall_equipment_effectiveness
  - title: "Wikipedia: photoelectric sensor"
    url: https://en.wikipedia.org/wiki/Photoelectric_sensor
  - title: "Wikipedia: assembly line"
    url: https://en.wikipedia.org/wiki/Assembly_line
keyPoints:
  - "Takt time is the rhythm that customer demand sets for the line."
  - "The slowest station decides the output of the whole line."
  - "OEE multiplies availability, performance and quality, so small losses add up quickly."
faq:
  - q: "Does automation eliminate all the workers?"
    a: "No. It changes their tasks. Lines still need people to set up, maintain, inspect, solve problems and handle work that varies too much for machines."
  - q: "What is a good OEE?"
    a: "It depends on the process, so there is no universal target. The often repeated figure of 85% as world class is disputed. Comparing a line with its own past is more useful."
  - q: "What should a factory automate first?"
    a: "Usually a task that is repetitive, stable, dangerous or hard on the body. Automating a process that is still changing tends to waste money."
---

In a bottling plant, an empty bottle enters at one end. Seconds later, it has been rinsed, filled, capped, labeled, checked and packed. No single machine does all this. The achievement is that a dozen machines do it together, without crashing into one another.

## Sense, decide, act

Every automated station repeats the same three steps.

**Sense.** A sensor notices something. The most common type on a conveyor is the photoelectric sensor, which uses a beam of light:

- *Through-beam:* the light travels from one unit to another, and an object interrupts it. It is reliable over long distances.
- *Retroreflective:* the light bounces off a reflector and returns. It needs wiring on only one side.
- *Diffuse:* the object itself reflects the light. It is the simplest to install, but dark objects can fool it.

**Decide.** A programmable controller reads the sensor and runs its logic. Our article on [how PLCs work](/robotics-automation/how-plcs-work/) follows that loop in detail.

**Act.** An [actuator](/guide/glossary/#actuator) does something physical: a cylinder pushes, a motor turns, a robot picks.

A line is a long chain of these small loops, plus the conveyors that connect them.

## The rhythm: takt time

How fast should a line run? Not as fast as possible. It should run as fast as customers buy. The number that expresses this is **takt time**, from the German word *Takt*, a beat in music:

**Takt time = available working time ÷ units needed**

Suppose a shift has 450 minutes of real working time, and customers want 900 units. The takt is half a minute, so a finished unit must leave the line every 30 seconds.

Now compare that with the time each station needs:

| Station | Time per unit |
| --- | --- |
| Assemble | 26 s |
| Screw | 34 s |
| Test | 22 s |
| Pack | 18 s |

The screwing station needs 34 seconds and has only 30. It is the **bottleneck**. In 450 minutes, the line will make about 794 units, not 900, no matter how fast the others are.

There are three classic remedies: move some screws to another station, add a second screwdriver in parallel, or improve the tool. Speeding up the packing machine would be money thrown away.

## Buffers: insurance with a cost

If each machine depends directly on the one before it, a stop at one place stops everything. A small stock between stations, called a **buffer**, lets the rest continue for a while.

Imagine a buffer of 20 units and a takt of 30 seconds. The next machine can keep going for 10 minutes. If most stops last two or three minutes, nobody downstream will notice.

But a buffer takes space, ties up money and can hide problems. A factory that fills its floor with half-finished products may feel safe while it is only slow.

## Measuring what you lose

**Overall equipment effectiveness**, or OEE, is a way to see how much of the planned time was truly productive. It multiplies three ratios:

- **Availability:** how much of the planned time did the line run?
- **Performance:** did it run at its proper speed?
- **Quality:** how many of the units were good?

Take a shift of 480 planned minutes:

1. The line stopped for 60 minutes. Availability = 420 ÷ 480 = 87.5%.
2. The ideal pace is 2 units a minute, so 420 minutes should give 840 units. It made 756. Performance = 90%.
3. Of those, 737 were good. Quality = 97.5%.

**OEE = 0.875 × 0.90 × 0.975 = about 77%**

None of the three looks alarming, yet almost a quarter of the shift has gone. The three figures also show where to look. In this case, the stops cost the most.

Use the number with care. A team that is judged only by OEE may avoid changing products, because each change stops the line. It may even make things that nobody has ordered.

## Safety comes first

A machine that moves without warning is dangerous. Guards, light curtains and emergency stops keep people out of the danger zone, and they rely on safety-rated equipment that can detect its own faults. Before maintenance, the energy has to be isolated and locked, including compressed air and raised loads. Many accidents happen not in normal production but while someone is clearing a jam.

## An old idea that keeps changing

In 1913, Ford's moving assembly line at Highland Park cut the time to assemble a Model T from about 12.5 hours of labor to 93 minutes. The work was divided into small steps, and the car came to the worker.

Today, the steps may be done by robots, and the line may switch from one model to another between two units. The questions are still the ones Ford's engineers faced. What is the rhythm? Where is the bottleneck? And what happens to the rest when one station stops?

If you want to see it for yourself, watch any process with a queue, such as a coffee shop at eight in the morning. Find the station where people wait. You have just found the bottleneck.
