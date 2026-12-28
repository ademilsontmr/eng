---
title: "Predictive Maintenance: How Machines Warn You Before They Fail"
description: "Vibration, heat and oil can reveal a failing bearing weeks early. See how predictive maintenance works, what it saves and where it falls short."
topic: smart-manufacturing
pubDate: 2026-12-27T23:35:00Z
guide: true
image:
  src: ../../../assets/illustrations/articles/predictive-maintenance-explained.webp
  alt: "A machine whose motor turns a shaft through a red bearing, with a sensor wired to a screen where the vibration grows"
sources:
  - title: "Pacific Northwest National Laboratory: maintenance approaches"
    url: https://www.pnnl.gov/projects/om-best-practices/maintenance-approaches
  - title: "Wikipedia: predictive maintenance"
    url: https://en.wikipedia.org/wiki/Predictive_maintenance
  - title: "Wikipedia: rolling-element bearing"
    url: https://en.wikipedia.org/wiki/Rolling-element_bearing
keyPoints:
  - "Predictive maintenance acts on the measured condition of a machine, not on the calendar."
  - "Vibration, temperature, oil and electric current each reveal different faults."
  - "It pays off on critical machines, while cheap ones can simply run until they fail."
faq:
  - q: "What is the difference between preventive and predictive maintenance?"
    a: "Preventive maintenance follows a schedule, such as every 2,000 hours. Predictive maintenance follows measurements and acts when they show that something is getting worse."
  - q: "Do I need artificial intelligence for predictive maintenance?"
    a: "Not to begin. A simple limit and a trend chart catch many faults. Learning algorithms help when there are many machines and enough examples of past failures."
  - q: "Which machines should be monitored first?"
    a: "Those whose failure would stop production, endanger people or take weeks to repair. Large motors, pumps, fans, compressors and gearboxes are common starting points."
---

A bearing rarely fails without warning. Weeks before it seizes, it begins to vibrate in a new way. Later it warms up. Near the end, anyone can hear it. The earlier you notice, the cheaper the repair.

**Predictive maintenance** is the practice of listening for those early signs and acting on them at a convenient time.

## Three ways to look after a machine

| Approach | When you act | Like a car owner who... |
| --- | --- | --- |
| Reactive | After it breaks | waits for the engine to stop |
| Preventive | On a schedule | changes the oil every year |
| Predictive | When measurements change | changes the oil when a test says so |

None is always right. A light bulb in a corridor should be used until it dies. A smoke detector needs a schedule. The main pump of a water plant deserves constant attention.

The Pacific Northwest National Laboratory, a US government laboratory, estimates that a preventive program saves about 12% to 18% compared with running machines until they fail. A working predictive program can save another 8% to 12% on top of a preventive one. These are averages from general experience, not a promise for every plant.

## Why the calendar is not enough

Bearing makers publish a rated life called **L10**. It is the point at which 90% of a group of identical bearings are expected to be still working. For ball bearings, the formula is:

**L10 = (C ÷ P)³ million revolutions**

C is the bearing's rated load and P is the real load. Suppose C is 30 kilonewtons, P is 3 and the shaft turns at 1,500 rpm.

1. (30 ÷ 3)³ = 1,000 million revolutions.
2. At 1,500 turns a minute, that is about 11,100 hours, or 15 months of continuous work.

But look at what "90%" means. One bearing in ten fails earlier, and the typical one lasts about five times as long. If you replace all of them at 11,000 hours, you throw away many good bearings and still miss some bad ones.

Notice the cube as well. If a misaligned shaft raises the load by just 20%, the life falls by 42%. The calendar knows nothing about that. A sensor may.

## What machines tell you

- **Vibration** is the most informative signal for anything that rotates. Imbalance, misalignment, loose bolts and damaged bearings each leave their own pattern.
- **Heat**, seen with an infrared camera, reveals poor electrical contacts, friction and blocked cooling.
- **Oil** carries tiny metal particles that show which part is wearing.
- **Ultrasound** picks up air leaks and early bearing damage that people cannot hear.
- **Motor current** changes when the load or the rotor does.

## Reading a vibration

A machine is a mixture of sounds, like an orchestra. A calculation called the Fourier transform separates them and shows the strength of each frequency.

Take a fan that turns at 1,500 rpm. That is 25 turns per second, or 25 hertz. If vibration grows mainly at 25 hertz, once per turn, suspect imbalance, perhaps dust on one blade. If it grows at 50 hertz, twice per turn, look at the alignment. If small peaks appear at much higher frequencies, a bearing may be starting to fail.

The absolute value matters less than the change. A machine that has always vibrated a little may be healthy. A quiet one that doubles in a month is asking for help. So the first task, before any alarm, is to record what *normal* looks like.

## The window for action

Engineers draw a curve of a machine's condition over time. Two points matter: the moment when a fault can first be detected, and the moment when the machine stops working. The time between them is your window.

If the window is about eight weeks, measuring once a month gives you at least one warning. If it is only three days, a monthly visit is useless, and you need a sensor that is always on. The usual rule is to measure at least twice within the window.

## Where the digital part comes in

Cheap sensors and networks have made continuous measurement possible on ordinary machines. Data goes to a computer that compares it with past behavior and flags what looks odd. Some plants go further and build a [digital twin](/guide/glossary/#digital-twin), a model that runs beside the real machine and estimates how much life is left.

It works best when someone acts on it. A dashboard full of alarms that nobody trusts is worse than none.

## Common mistakes

1. **Starting everywhere.** Choose five critical machines, not five hundred.
2. **Too many alarms.** After the tenth false one, people stop looking.
3. **No history.** If repairs are not recorded, you will never know which signals were right.
4. **Forgetting the cause.** If a bearing fails every year, do not just predict the next failure. Find out why the shaft is misaligned.
5. **Ignoring the operator.** The person who hears the machine every day often notices first.

## A sensible first step

List your machines and ask what happens if each one stops tomorrow. For the three worst answers, start with a monthly vibration reading, always at the same point and the same speed. Draw the trend on a chart. After half a year, you will know more about those machines than any manual can tell you, and you will know whether permanent sensors are worth the money.
