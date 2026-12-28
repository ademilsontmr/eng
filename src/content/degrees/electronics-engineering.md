---
name: "Electronics Engineering"
description: "What an electronics engineering degree covers, from sensors to radio and circuit boards, with typical US jobs, pay and a worked circuit example."
order: 12
group: computing
icon: plc-systems
image:
  src: ../../assets/illustrations/degrees/electronics-engineering.webp
  alt: "Breadboard with a chip, resistors, capacitors and wires around a glowing red LED"
pay: 130220
growth: 4
occupation: "Electronics engineers, except computer"
sources:
  - title: "US Bureau of Labor Statistics: electronics engineers, except computer"
    url: https://www.bls.gov/ooh/architecture-and-engineering/electrical-and-electronics-engineers.htm
keyPoints:
  - "Electronics engineers use small currents to carry information and control machines."
  - "The degree mixes physics, mathematics and many hours at the laboratory bench."
  - "Graduates design medical devices, satellites, phones, radar and factory controls."
faq:
  - q: "How is electronics different from electrical engineering?"
    a: "Electrical engineering traditionally handles power, such as motors and grids. Electronics handles signals, such as sound, data and measurements. Many US universities teach both under the name electrical engineering."
  - q: "Do electronics engineers solder all day?"
    a: "No. Much of the work is calculation, simulation and testing. Soldering is a useful skill for prototypes, but factories assemble the final boards."
  - q: "Is electronics a good base for robotics?"
    a: "Yes. Robots need sensors, motor drivers and controllers, and electronics covers all three. Add programming and some mechanics, and you have a strong combination."
---

A thermometer in your ear reads your temperature in a second. Inside it, a tiny sensor turns warmth into a voltage, a circuit makes that voltage larger, and a chip turns it into a number. Electronics engineers design chains like that one. The currents are small, but they carry meaning.

## The subjects, and why they are there

**Circuit theory** comes first and gives you the language. **Semiconductor devices** explains how diodes and transistors work. **Analog electronics** treats signals that vary smoothly, such as sound. **Digital electronics** treats ones and zeros. **Signals and systems** shows how to separate the information you want from the noise you do not. **Electromagnetics** explains antennas, and also why two wires that run side by side can disturb each other.

In the last years, students usually choose among communications, control, instrumentation, microelectronics and embedded systems.

Laboratory work runs through the whole degree. You will spend many hours with an oscilloscope, an instrument that draws a voltage as a moving line.

## Lighting one LED

Even the simplest circuit asks for a decision. You want to light an LED from a 5-volt supply. The LED needs about 2 volts and works well at 10 milliamperes.

The remaining 3 volts must fall across a resistor. [Ohm's law](/guide/glossary/#ohm-s-law) gives its value:

**3 V ÷ 0.010 A = 300 ohms**

The nearest common value above that is 330 ohms, which gives about 9 milliamperes. The eye will not notice the difference.

Now power the same circuit from a battery that stores 1,000 milliampere-hours. The LED alone would drain it in about 110 hours. If it flashes for one tenth of the time instead, the battery lasts ten times as long. This trick, turning things on only when they are needed, is the reason a wireless sensor can run for years on a small cell.

## Between the drawing and the product

A circuit that works on the bench may fail in a car, where it meets heat, vibration and electrical noise from the engine. So engineers choose parts with a margin, shield sensitive lines and test prototypes in ovens and on shaking tables.

Then comes the circuit board. Its layout matters as much as the diagram. A track that is too long can behave like an antenna, and a chip without a path for its heat will age quickly.

## Who hires

The pay figure on this page is for electronics engineers outside the computer industry. According to the BLS, 15% work for the federal government, 14% in telecommunications and 14% for makers of semiconductors and components. Defense, aviation and medical equipment are important too.

Growth is expected to be close to the average for all jobs. Specialists in areas such as radio, power electronics and embedded systems often have more choice than generalists.

## Signs that it suits you

You were the child who opened the radio. You do not mind looking for a fault for three hours if you find it in the end. You can live with the fact that nature adds a little noise to everything.

If you like the code more than the circuit, look at computer or software engineering. If you want to work with high power, look at electrical engineering.

## First steps

A simple microcontroller kit and a multimeter are enough to begin. Build a circuit that measures light and turns on a lamp at dusk. It will flicker at the moment of sunset, when the light hovers around the limit. Solve that by using two limits, one to switch on and another to switch off.

You will have discovered hysteresis, a concept used in thermostats, chargers and factories everywhere. Work with batteries and never with mains voltage.
