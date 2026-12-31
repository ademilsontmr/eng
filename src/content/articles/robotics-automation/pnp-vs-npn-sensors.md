---
title: "PNP vs NPN Sensors: Which One Fits Your PLC Input?"
description: "PNP and NPN sensors switch opposite sides of the 24 V circuit. Learn how to match them to a PLC input, read the wires and check the numbers."
topic: factory-automation
pubDate: 2026-12-31T22:10:46Z
guide: true
image:
  src: ../../../assets/illustrations/articles/pnp-vs-npn-sensors.webp
  alt: "Two sensors, PNP and NPN, cut open, switch to opposite supply rails and send current opposite ways"
sources:
  - title: "Siemens: compliance with IEC 61131-2 for digital input modules"
    url: https://cache.industry.siemens.com/dl/files/921/109477921/att_863631/v2/109477921_Compliance_IEC_61131-2_DI_module_en.pdf
  - title: "Schneider Electric: PNP and NPN sensors and PLC inputs"
    url: https://www.se.com/us/en/faqs/FA142566/
  - title: "RS: sensor connections, PNP versus NPN and sourcing versus sinking"
    url: https://us.rs-online.com/expert/sensor-connections-pnp-versus-npn
  - title: "Pepperl+Fuchs: connection methods of inductive sensors"
    url: https://www.pepperl-fuchs.com/en/gp30906
  - title: "AutomationDirect: P1-08ND3 sink/source input module data sheet"
    url: https://cdn.automationdirect.com/static/specs/p1-08nd3.pdf
keyPoints:
  - "A PNP sensor switches its output to +24 V, and an NPN sensor switches it to 0 V."
  - "PNP sensors go with sinking PLC inputs, and NPN sensors go with sourcing inputs."
  - "The wire colors do not tell PNP from NPN, so check the part number and the wiring diagrams."
faq:
  - q: "Can I replace an NPN sensor with a PNP sensor?"
    a: "Not by swapping the sensor alone. The input has to change from sourcing to sinking too, which some cards allow by rewiring the common. Check the card manual first."
  - q: "Is PNP the same as normally open?"
    a: "No. PNP or NPN says which supply side the output switches. Normally open or normally closed says whether it switches on when a target appears or when it leaves."
  - q: "What happens if a PNP sensor is wired to a sourcing input?"
    a: "The input stays off. Both ends of the signal path sit at +24 V when the sensor switches, so no current flows through the input."
  - q: "Which wire is the output on a 3-wire sensor?"
    a: "Under the usual color code, black is the output, brown is the positive supply and blue is 0 V. Confirm it on the data sheet."
---

Two proximity sensors can look identical, have the same brown, blue and black wires and detect the same steel part. Wire one to a controller and its input lights up. Wire the other to the same terminal and nothing happens. The difference is which side of the power supply the sensor switches.

A **PNP** sensor connects its output wire to +24 V when it switches on. An **NPN** sensor connects its output wire to 0 V. Your input card has to supply the other half of the circuit, so PNP sensors pair with sinking inputs and NPN sensors pair with sourcing inputs.

## A switch on one side or the other

A 3-wire sensor has two supply wires, which power its electronics, and one signal wire. Inside, a transistor works as a small electronic switch. The names PNP and NPN come from the kind of transistor used.

In a PNP sensor, the switch sits between +24 V and the signal wire. Current flows **out of the sensor**, into the PLC input and back to 0 V. The sensor is the source of the current.

In an NPN sensor, the switch sits between the signal wire and 0 V. The input card provides +24 V, and current flows **out of the input**, into the sensor and down to 0 V. The sensor sinks the current.

Think of a lamp with a wall switch. You can put the switch on either of the two wires to the lamp, and the lamp works both ways. The comparison stops there: a sensor's transistor passes current in a set direction and needs its own power, so you cannot simply turn it around.

## Matching the input card

A PLC (programmable logic controller) reads its inputs as on or off, then [runs its program in a repeating scan](/robotics-automation/how-plcs-work/). An input turns on only when enough voltage appears across it and enough current flows.

| Sensor | Output when on | Input card needed | Input common goes to |
| --- | --- | --- | --- |
| PNP (sourcing) | +24 V | Sinking | 0 V |
| NPN (sinking) | 0 V | Sourcing | +24 V |

The words cause trouble because a sensor and its partner input always carry opposite names. A "sinking sensor" is NPN, but the "sinking input" is the one for PNP. Catalogs also say a card is "compatible with sourcing devices", which means the card itself is sinking. A Siemens note also gives the German terms: P-switching for PNP and M-switching for NPN. When in doubt, follow the wiring diagram, not the word.

Now wire a PNP sensor to a sourcing input. The input common is at +24 V, and the sensor also puts +24 V on the signal wire. With no voltage difference, no current flows, and the input stays off.

## Which one should you choose?

For an existing machine, use what it already has. The input card and its common wiring decide, and mixing types on one common does not work.

For a new design, the region matters. Schneider Electric says sinking inputs, which take PNP sensors, are the most common in Europe, while sourcing inputs were popular in Asia and are now less common. RS reports the same pattern for North America as for Europe, and says US buyers will likely find many more PNP models.

PNP also reads naturally: +24 V means on. There is a fault-finding reason too. If a damaged NPN signal wire touches grounded metal, the input sees 0 V and can report a target that is not there. The same fault on a PNP wire reads as off, although it shorts the sensor output, so check that the sensor has short-circuit protection.

Many modern input cards work either way. The AutomationDirect P1-08ND3, for example, is a sink/source module with eight inputs in two groups of four, each with its own common. One group can take PNP sensors and the other NPN. Inputs that share a common must all be the same kind.

## Check the numbers before you wire

The type is only the first test. The voltage and current must also be right. Here is an example with a PNP sensor on a 24 V supply and the P1-08ND3.

The module's data sheet gives an input impedance of 3 kΩ. It guarantees on above 9.5 V with at least 1.4 mA, and off below 4.5 V with at most 1 mA.

A sensor's transistor is not a perfect switch. Pepperl+Fuchs lists a typical voltage drop of 2.5 V for its 3-wire inductive sensors, so:

1. Voltage at the input: 24 V - 2.5 V = 21.5 V.
2. Current through the input: 21.5 V / 3,000 Ω = about 7.2 mA.

Both are well above the on limits. When the sensor is off, a little current still leaks through it. Pepperl+Fuchs gives 0.3 mA as the figure for those 3-wire types and says it is usually only a few microamps. That is below the 1 mA off limit.

## Two-wire sensors need more care

A 2-wire sensor sits in series with the input, like a switch, and draws its own power through the input all the time. So some current flows even when it is "off". Pepperl+Fuchs lists typical residual currents of 0.7 mA or 0.5 mA for its 2-wire types.

One sensor leaking 0.7 mA stays under the 1 mA limit of the example module. Put two in parallel on the same input, so that either one can switch it, and the leaks add:

2 × 0.7 mA = 1.4 mA, and 1.4 mA × 3,000 Ω = 4.2 V.

The voltage is still under 4.5 V, but the current is over 1 mA, so the data sheet no longer promises that the input reads off.

The input type matters here as well. The IEC 61131-2 standard sorts digital inputs into types. A Siemens note explains that Type 1 inputs, intended for mechanical contacts, cannot take 2-wire electronic sensors, while Types 2 and 3 can. Its table lists the on state of a 24 V Type 3 input as 11 to 30 V and 2 to 15 mA.

## Reading the wires and testing

The common 3-wire color code, from the EN 60947-5-2 standard, is:

- **Brown:** positive supply
- **Blue:** 0 V
- **Black:** output

Colors are the same for PNP and NPN. Read the part number, label or data sheet; two versions can differ by one character. Normally open or normally closed is a separate choice.

To test a wired sensor with a meter, measure from the signal wire to 0 V while moving a target in and out. A PNP output on a sinking input rises toward 24 V when it switches. An NPN output on a sourcing input falls toward 0 V. A loose signal wire with nothing connected can give a misleading reading.

## What this choice does not solve

PNP and NPN only describe an on or off signal. A sensor that reports a value, such as pressure, needs an analog signal like a [4-20 mA current loop](/robotics-automation/why-sensors-use-4-20-ma/). And an ordinary proximity sensor does not protect people. Guarding an opening calls for safety-rated equipment such as a [safety light curtain](/robotics-automation/how-safety-light-curtains-work/). Before changing any wiring on a machine, remove power and follow the manuals for both the sensor and the card.
