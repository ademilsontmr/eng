---
title: "How PLCs Work: Inside the Scan Cycle"
description: "A programmable logic controller reads inputs, runs its program and updates outputs, over and over. Here is why that loop runs factories."
topic: plc-systems
pubDate: 2026-12-27T12:00:00Z
guide: true
image:
  src: ../../../assets/illustrations/articles/how-plcs-work.webp
  alt: "A push button wired to a programmable logic controller, which is wired to an electric motor"
sources:
  - title: "IEC: IEC 61131-3:2025, programming languages"
    url: https://webstore.iec.ch/en/publication/68533
  - title: "Wikipedia: IEC 61131-3 and its editions"
    url: https://en.wikipedia.org/wiki/IEC_61131-3
  - title: "Control Engineering: how PLCs emerged from industry needs"
    url: https://www.controleng.com/articles/how-programmable-logic-controllers-emerged-from-industry-needs/
  - title: "NIST: SP 800-82, guide to industrial control systems"
    url: https://csrc.nist.gov/pubs/sp/800/82/r3/final
keyPoints:
  - "A PLC reads its inputs, runs its program and updates its outputs in a continuous loop."
  - "One pass usually takes from a few milliseconds to a few tens of milliseconds."
  - "Protecting people needs safety-rated equipment, not an ordinary PLC."
faq:
  - q: "What is the difference between a PLC and an ordinary computer?"
    a: "A PLC is built for electrical noise, vibration and years of continuous work. It connects directly to sensors and actuators and runs its program in a predictable cycle."
  - q: "Which PLC language should I learn first?"
    a: "Ladder diagram is a sensible start, because it is widely used and easy to follow on a live machine. Structured text is a good second step for calculations and data."
  - q: "Can a PLC be hacked?"
    a: "Yes, if attackers can reach it. Plants reduce the risk by separating control networks from office networks, limiting remote access and keeping backups of every program."
---

A programmable logic controller, or PLC, is an industrial computer built to do one thing dependably: watch a machine and react to it. PLCs run conveyors, packaging lines, pumps and presses, often for many years at a time.

## Why factories needed them

Before PLCs, control logic was built from relays wired together in cabinets. Changing how a machine behaved meant rewiring it. In 1968, a division of General Motors asked for an electronic replacement. The answer that won, from the engineering firm Bedford Associates, became the Modicon 084, widely regarded as the first PLC. The wiring to the machine stays in place and the logic becomes a program.

## The parts of a PLC

- **Inputs** receive signals from buttons, limit switches and sensors.
- **The CPU** stores and runs the program.
- **Outputs** switch motors, valves and lamps, usually through contactors or drives.
- **The power supply** feeds the electronics, commonly at 24 V DC.
- **Communication ports** connect to operator panels, other controllers and plant networks.

Digital signals are on or off. Analog signals carry a range, such as a 4–20 mA loop representing temperature or pressure.

## The scan cycle

A basic PLC program runs in a continuous loop:

1. **Read inputs.** The CPU copies the state of every input into memory.
2. **Run the program.** It works through the logic using that stored snapshot.
3. **Update outputs.** It writes the results to the output terminals.
4. **Housekeeping.** It handles communication and self-checks, then starts again.

One pass often takes from a few milliseconds to a few tens of milliseconds, depending on the controller and the program. Working from a snapshot means an input cannot change halfway through the logic. The drawback is that a pulse shorter than the scan can be missed, so fast signals such as encoder pulses go to dedicated high-speed inputs or interrupts.

## A simple example

Take a motor with start and stop buttons. The logic says: run the motor if start is pressed **or** the motor is already running, **and** stop is not pressed. Because the motor's own state is part of the condition, it keeps running after the start button is released. Engineers call this a seal-in circuit.

In structured text, the whole circuit is one line:

```
Motor := (Start OR Motor) AND NOT Stop;
```

There is one detail that surprises beginners. Real stop buttons are normally wired so that the signal is *on* until someone presses them. If the wire breaks, the signal disappears and the machine stops. A fault then leads to the safer result.

## Why scan time matters: two examples

**A conveyor.** Boxes move at 0.5 meters per second and the scan takes 10 ms. Between two readings of the sensor, a box can travel 5 mm. For counting boxes, that is fine. For cutting them at an exact point, it may not be.

**An encoder.** A sensor on a motor shaft gives 1,000 pulses per turn. At 600 rpm, the shaft makes 10 turns a second, so there are 10,000 pulses a second, or one every 0.1 ms. A 10 ms scan would miss nearly all of them. That is a job for a high-speed input.

## PLC, HMI and SCADA

These three often appear together. The PLC controls the machine. The [HMI](/guide/glossary/#hmi) is the screen where an operator watches and adjusts it. [SCADA](/guide/glossary/#scada) software supervises many controllers, often across a whole plant or region. If the screen fails, a well-designed PLC keeps running.

## Programming languages

The IEC 61131-3 standard defines the common PLC languages. Ladder diagram resembles relay wiring and is widely used by electricians. Function block diagram suits process control, structured text looks like a conventional programming language, and sequential function chart describes step-by-step processes. An older text language, instruction list, was removed in the 2025 edition of the standard, although many existing machines still use it.

## A note on safety

An ordinary PLC should not be the only thing protecting people. Emergency stops and guards need safety relays or safety-rated PLCs, designed to detect their own faults and move the machine to a safe state.
