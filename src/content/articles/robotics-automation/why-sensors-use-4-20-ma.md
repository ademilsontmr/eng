---
title: "Why Do Industrial Sensors Use 4-20 mA Signals?"
description: "Learn why factory sensors report with a small current, why zero reads as 4 mA, how to size the power supply and how a PLC turns current into a value."
topic: plc-systems
pubDate: 2026-12-29T22:10:05Z
guide: true
image:
  src: ../../../assets/illustrations/articles/why-sensors-use-4-20-ma.webp
  alt: "A pressure sensor on a pipe sends a current around a two-wire loop through a power supply and a PLC"
sources:
  - title: "NI: 4-20 mA current loop fundamentals, system design and setup"
    url: https://www.ni.com/en/shop/data-acquisition/fundamentals--system-design--and-setup-for-the-4-to-20-ma-curren.html
  - title: "Texas Instruments engineer in Planet Analog: basics of 4-20 mA transmitters"
    url: https://e2e.ti.com/cfs-file/__key/communityserver-discussions-components-files/14/Planet-Analog-_2D00_-Signal-Chain-Basics-_2D00_-The-basics-of-4_2D00_20mA-current-loop-transmitters.pdf
  - title: "Texas Instruments: two-wire transmitters and common design problems"
    url: https://e2e.ti.com/blogs_/archives/b/precisionhub/posts/two-wire-4-20-ma-transmitters-background-and-common-issues
  - title: "Beckhoff: NAMUR NE43 signal ranges for analog current signals"
    url: https://infosys.beckhoff.com/content/1033/ioanalogmanual/3904850187.html
  - title: "ABB: AI523 analog input ranges for voltage and current"
    url: https://help.plc.abb.com/AI523_Input_ranges_voltage_current.html
  - title: "Texas Instruments: the HART signal on a 4-20 mA loop"
    url: https://www.ti.com/document-viewer/lit/html/SLAAEH0/GUID-A27F6857-37D8-402E-A097-188CFA207B19
keyPoints:
  - "In a single loop the current is the same everywhere, so long wires do not change the reading if the supply has enough voltage."
  - "Zero reads as 4 mA, so a broken wire at 0 mA cannot be mistaken for an empty tank or zero pressure."
  - "The supply must cover the transmitter's minimum voltage plus the drop across every resistance in the loop."
faq:
  - q: "Why does the signal start at 4 mA instead of 0?"
    a: "So that a real zero and a dead loop look different. A broken wire gives 0 mA. A two-wire sensor also needs that current to power itself."
  - q: "How do you turn 4-20 mA into a voltage?"
    a: "Pass the current through a precise resistor. With 250 ohms, 4 to 20 mA becomes 1 to 5 V."
  - q: "Can one loop carry two measurements?"
    a: "The analog current carries one value. The HART protocol can add digital data on top of it."
  - q: "What does a reading below 3.6 mA mean?"
    a: "Under the NAMUR NE43 recommendation, it signals a failure, not a low measurement. A reading of 21 mA or more also signals a failure."
---

A pressure sensor sits on a pipe at the far end of a plant. The controller that needs its reading is in a cabinet hundreds of meters away, with motors and power cables in between. The sensor does not send a voltage or a number. It controls how much current flows in a pair of wires: 4 mA for the bottom of its range, 20 mA for the top.

The reason is a basic rule of circuits. In a single loop, the current that leaves the power supply is the same current that comes back. Long wires add resistance, but they cannot use up part of the current on the way, so the controller sees what the sensor set.

## What goes wrong with a voltage signal

The simplest idea is to let the sensor put out a voltage, say 0 to 10 V, and measure it at the other end.

Wire has resistance. When current flows through it, part of the voltage is lost along the way, so less arrives than was sent. An input that draws almost no current (a high-impedance input) avoids most of that loss. According to NI, such inputs are then sensitive to noise from nearby motors, conveyor belts and radio transmissions.

A current loop turns the problem around. The sensor's electronics, called the transmitter, act like an automatic valve. They keep adjusting until the right current flows, whatever the wires do, within the limits of the supply. The receiver has a low resistance, which NI notes helps with noise immunity and long cable runs.

## Why zero is 4 mA

Suppose zero pressure were sent as 0 mA. A cut cable also gives 0 mA. The controller could not tell an empty pipe from a broken wire.

So the scale starts at 4 mA. Engineers call this a live zero. A healthy sensor at the bottom of its range still draws current, and a reading of 0 mA means the loop is open.

Before electronics, early plants sent signals as air pressure, typically 3 to 15 psi. Zero was 3 psi, so a ruptured air line, at 0 psi, stood out.

The live zero has a second use. In a two-wire sensor, the same two wires carry both the signal and the power. The sensor, its signal processing and its output circuit must together run on less than 4 mA, or it cannot send the bottom of its scale. Devices that need more power use three or four wires.

## Turning current back into a measurement

The controller usually passes the current through a precise resistor and measures the voltage across it. By Ohm's law, 250 ohms turns 4 to 20 mA into 1 to 5 V.

To get the physical value, use a straight line:

**value = bottom of range + (current − 4) ÷ 16 × span**

The span is the top of the range minus the bottom. For a sensor that covers 0 to 10 bar, 8 mA means 2.5 bar and 12 mA means 5 bar.

Inside a [programmable logic controller and its scan cycle](/robotics-automation/how-plcs-work/), the current arrives as a whole number. The numbers depend on the module, so check its manual. On ABB's AI523 input module, for example:

| Current | Raw value | Meaning | 0 to 10 bar sensor |
|---|---|---|---|
| 4 mA | 0 | Bottom of range | 0 bar |
| 12 mA | 13,824 | Middle | 5 bar |
| 20 mA | 27,648 | Top of range | 10 bar |
| Below 1.1858 mA | −32,768 | Underflow | Not a measurement |

A common programming mistake is to scale the signal as if it started at 0 mA. An empty 10 bar pipe, at 4 mA, would then show 4 ÷ 20 × 10 = 2 bar.

## Will the power supply be big enough?

A current loop ignores wire resistance only while the supply has voltage to spare. The supply must cover the transmitter's minimum voltage plus the drop across everything else in the loop.

NI gives an example with these values:

- The transmitter needs at least 12 V.
- The measuring resistor is 249 ohms.
- The sensor is 2,000 feet (about 610 m) away, using 24-gauge copper wire at 2.62 ohms per 100 feet.

The current goes out and back, so there are 4,000 feet of wire, or 104.8 ohms. At the full 20 mA:

1. Resistor: 0.020 × 249 = 4.98 V
2. Wire: 0.020 × 104.8 = 2.10 V
3. Total with the transmitter: 12 + 4.98 + 2.10 = 19.08 V

A 24 V supply works. A 17 V supply does not, even though it looks almost enough when the wire is forgotten. If the loop may be driven to 21 mA to report a fault, repeat the sum with 0.021 A. Here it gives 19.4 V.

Turn the formula around to find the most resistance a loop can have: (24 − 12) ÷ 0.020 = 600 ohms.

Too much resistance causes a sneaky fault. The sensor reads correctly at low values and then stops rising before 20 mA. Texas Instruments describes a case with a 24 V supply and 900 ohms in the loop. At 20 mA the resistance takes 18 V, leaving 6 V for a transmitter circuit that needs 7.5 V.

## Using the gaps for fault messages

The space outside 4 to 20 mA is useful. A recommendation called NAMUR NE43 gives these ranges, as listed by Beckhoff:

| Loop current | Meaning |
|---|---|
| 3.6 mA or less | Failure |
| 3.8 to 20.5 mA | Measurement |
| 21 mA or more | Failure |

A transmitter that detects its own problem can push the current into a failure range, and the program can raise an alarm instead of trusting the number. Not every device or input follows NE43, so check both manuals. Watching for bad or drifting signals is also one small part of [predicting equipment failures](/robotics-automation/predictive-maintenance-explained/).

## What a current loop does not do

One loop carries one analog value, so a plant with many sensors needs a lot of cable.

HART adds digital communication without giving up the old signal. It lays a small sine wave, nominally 1 mA from peak to peak, on top of the loop current. A tone of 1,200 Hz means a 1 and a tone of 2,200 Hz means a 0. The receiver uses one filter for the slow measurement and another for the fast tones.

A current loop also does not remove every wiring problem. If two connected points have different ground potentials, an extra current can flow and shift the reading. This is a ground loop. NI recommends electrically isolating the measuring device to prevent it.

Nor can the loop tell whether the sensor is right. A blocked pressure port or a badly set range can still produce a neat 12 mA.

## Something to try on the bench

With a loop calibrator, or a training kit at low voltage, feed an input 4, 12 and 20 mA and check that the screen shows the bottom, middle and top of the range. Then open the loop and confirm that the program raises a fault instead of showing a low value. Do this only on equipment that is not controlling a live process. In a working plant, changing a sensor signal can move valves and start pumps.
