---
title: "How PLCs Work: Inside the Scan Cycle"
description: "A programmable logic controller reads inputs, runs its program and updates outputs, over and over. Here is why that loop runs factories."
topic: plc-systems
pubDate: 2026-12-27
guide: true
image:
  src: ../../../assets/illustrations/articles/how-plcs-work.webp
  alt: "A push button wired to a programmable logic controller, which is wired to an electric motor"
---

A programmable logic controller, or PLC, is an industrial computer built to do one thing dependably: watch a machine and react to it. PLCs run conveyors, packaging lines, pumps and presses, often for many years at a time.

## Why factories needed them

Before PLCs, control logic was built from relays wired together in cabinets. Changing how a machine behaved meant rewiring it. PLCs arrived in the late 1960s, driven by the car industry's need to change over production lines faster. The wiring to the machine stays in place and the logic becomes a program.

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

One pass often takes a few milliseconds. Working from a snapshot means an input cannot change halfway through the logic. The drawback is that a pulse shorter than the scan can be missed, so fast signals such as encoder pulses go to dedicated high-speed inputs or interrupts.

## A simple example

Take a motor with start and stop buttons. The logic says: run the motor if start is pressed **or** the motor is already running, **and** stop is not pressed. Because the motor's own state is part of the condition, it keeps running after the start button is released. Engineers call this a seal-in circuit.

## Programming languages

The IEC 61131-3 standard defines the common PLC languages. Ladder diagram resembles relay wiring and is widely used by electricians. Function block diagram suits process control, structured text looks like a conventional programming language, and sequential function chart describes step-by-step processes.

## A note on safety

An ordinary PLC should not be the only thing protecting people. Emergency stops and guards need safety relays or safety-rated PLCs, designed to detect their own faults and move the machine to a safe state.
