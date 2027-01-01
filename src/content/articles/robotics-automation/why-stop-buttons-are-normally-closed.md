---
title: "Why Is a Stop Button Wired Normally Closed?"
description: "A stop button is wired normally closed so a broken wire stops the machine. See how the PLC reads it, why the ladder symbol looks open and what can fail."
topic: plc-systems
pubDate: 2027-01-01T22:10:29Z
guide: true
image:
  src: ../../../assets/illustrations/articles/why-stop-buttons-are-normally-closed.webp
  alt: "A stop button cut open, its closed contact wired to a PLC input, with one wire snapped apart"
sources:
  - title: "PLC Academy: why you should use normally closed for stop buttons"
    url: https://www.plcacademy.com/normally-closed-stop-button/
  - title: "InstrumentationTools: normally closed contacts for stop buttons"
    url: https://instrumentationtools.com/normally-closed-for-stop-buttons
  - title: "Siemens: Programming Guideline Safety for SIMATIC S7-1200/1500"
    url: https://cache.industry.siemens.com/dl/files/255/109750255/att_1291609/v1/109750255_Programming-Guideline-Safety_DOC_V1_6_en.pdf
  - title: "IDEC: what is an emergency stop switch?"
    url: https://www.idec.com/en-ca/solutions/safety/guide/safety02
  - title: "Schneider Electric: emergency stop and emergency switching-off pushbuttons"
    url: https://www.se.com/nl/en/faqs/FA23719/
  - title: "DigiKey TechForum: attributes of an emergency stop pushbutton"
    url: https://forum.digikey.com/t/what-are-the-attributes-of-an-emergency-stop-pushbutton/42490
  - title: "AutomationDirect: P1-08ND3 input module data sheet"
    url: https://cdn.automationdirect.com/static/specs/p1-08nd3.pdf
keyPoints:
  - "A normally closed stop button keeps its input on until someone presses it or the circuit breaks."
  - "In ladder logic, that input is usually read with a normally open (examine if closed) contact."
  - "The wiring does not catch every fault, so emergency stops need safety-rated equipment."
faq:
  - q: "Why is the start button normally open?"
    a: "A fault should not create a start command. If the wire to a normally open start button breaks, the machine simply cannot be started, which is inconvenient but not a hazard of the same kind as a lost stop."
  - q: "Why does my PLC program show a normally open contact for a normally closed stop button?"
    a: "The ladder contact does not describe the button. It asks whether the input bit is on. A normally closed stop button keeps the bit on while nobody presses it, so the normally open (examine if closed) contact passes."
  - q: "What happens if the wire to a normally closed stop button breaks?"
    a: "The input turns off, just as if someone had pressed the button. A running motor stops, and it will not start again until the circuit is repaired."
  - q: "Is a normally closed stop button the same as an emergency stop?"
    a: "No. An emergency stop uses normally closed contacts too, but it also latches, has direct opening action and belongs in a safety-rated circuit."
---

A motor is running. Someone presses the red button, and it stops. What is odd is the wiring behind it: on a well-designed machine, current was flowing through that stop button the whole time, and pressing it cut the current off.

That is what **normally closed** (NC) means: the contact is closed until something operates it. A stop button is wired this way so that a broken wire does the same thing as a finger on the button. The machine stops, instead of quietly losing its ability to stop.

## Two kinds of contact

A **normally open** (NO) contact is open at rest and closes when pressed. A normally closed contact does the opposite.

A PLC (programmable logic controller), the industrial computer that runs the machine, does not see the button. It only sees whether its input terminal has voltage, and stores that as a bit: 1 for on, 0 for off.

| Button wired as | Not pressed | Pressed | Wire broken |
| --- | --- | --- | --- |
| Normally open | 0 | 1 | 0 |
| Normally closed | 1 | 0 | 0 |

The last column is the whole argument. With a normally open button, a broken wire looks exactly like a button that nobody is pressing. With a normally closed button, it looks exactly like a press.

## What goes wrong with a normally open stop button

Suppose a normally open stop button has a wire pulled out of its terminal. The machine still starts and runs, and nothing on the screen looks wrong. The fault shows up only when someone presses stop and nothing happens.

With a normally closed button, the same loose wire turns the input off at once. The motor stops, or refuses to start, and someone has to find out why. That is a nuisance, but it is far better than finding out during an emergency.

The start button is different. It is usually normally open, so a broken wire means the machine cannot be started. Engineers choose each contact by asking what a fault will do, and they want the fault to lead toward "off".

## Why the ladder symbol looks backward

PLC programs are often drawn as ladder logic, which resembles an electrical diagram. It has two basic contact symbols, often called **examine if closed** (XIC), drawn like a normally open contact, and **examine if open** (XIO), drawn like a normally closed one.

These symbols are questions about a bit, not pictures of your hardware:

- Examine if closed passes when the bit is 1.
- Examine if open passes when the bit is 0.

A normally closed stop button holds its bit at 1 while the machine should run. So the program reads it with **examine if closed**, the symbol that looks normally open. Use examine if open instead, and the rung passes only while the stop button is held down or the wire is broken.

## Worked example: the start and stop circuit

Here is the classic circuit that keeps a motor running after you let go of the start button, written as one line of structured text:

```
Motor := (Start OR Motor) AND StopInput;
```

`Start` is the normally open start button, and `StopInput` is the input wired to the normally closed stop button. There is no `NOT` in front of it. Check each step yourself:

| Step | Start | Motor before | StopInput | Motor after |
| --- | --- | --- | --- | --- |
| At rest | 0 | 0 | 1 | 0 |
| Press start | 1 | 0 | 1 | 1 |
| Release start | 0 | 1 | 1 | 1 |
| Press stop | 0 | 1 | 0 | 0 |
| Release stop | 0 | 0 | 1 | 0 |

A wire break gives the same row as "press stop". Releasing the button does not restart the motor, because `Motor` is now 0 and nobody is pressing start. The PLC repeats this line on every pass of its [scan cycle](/robotics-automation/how-plcs-work/).

Naming helps here. A tag called `Stop` that is 1 when nobody wants to stop invites mistakes. Siemens advises, in its safety programming guideline, choosing names that describe what the value 1 means, such as a release or an enable. `StopOK` would be a good name.

## What the input actually measures

Take a 24 V circuit and the AutomationDirect P1-08ND3 input module as an example. Its data sheet gives an input impedance of 3 kΩ.

- Button at rest, circuit closed: 24 V / 3,000 Ω = 8 mA flows. The data sheet lists 8.4 mA at 24 V as the input current, and the module guarantees "on" above 9.5 V with at least 1.4 mA.
- Button pressed or wire broken: no path, so the input sees about 0 V. That is well under the 4.5 V "off" level.

The price is that current flows all the time the machine is ready. The gain is that the circuit is being tested all that time. [4-20 mA sensor loops](/robotics-automation/why-sensors-use-4-20-ma/) use a related trick: a real zero still draws current, so a dead wire stands out.

When you connect electronic sensors instead of buttons, which side of the supply they switch also matters, as explained in [PNP vs NPN sensors](/robotics-automation/pnp-vs-npn-sensors/).

## The same idea in safety design

Siemens calls this the closed-circuit principle, and notes that safety interlocks are designed on it. A closed safety door, for instance, gives permission to switch an actuator on. The program waits for a healthy signal instead of waiting for an alarm.

## What normally closed does not protect against

The trick covers an open circuit. It does not cover everything.

- **Wires shorted together.** If a crushed cable joins the two wires of the button, current bypasses the contact. The input stays at 1 and pressing stop does nothing. Siemens describes a pinched cable as a way to cause such cross-circuits, and safety devices can be built to detect them.
- **Welded contacts.** A large current surge can fuse a contact shut. Buttons with **direct opening action** push the contact apart through rigid parts, not through a spring. IDEC says pressing such a button can still be relied on to open a welded NC contact.
- **Faults inside the controller.** An ordinary PLC input and program are not designed to detect their own failures.

## Emergency stops are a separate job

The red mushroom-shaped emergency stop also uses normally closed contacts, and IDEC says international safety standards require it. It must do more than an ordinary stop button. Schneider Electric explains that an emergency stop device latches when pressed, and that its contacts open however fast or slowly you push it.

It also should not depend on a standard PLC. DigiKey's guidance is to send it to a safety relay or safety-rated inputs, which can monitor two contacts and react to a broken wire or a short. The same rule applies to guarding openings with a [safety light curtain](/robotics-automation/how-safety-light-curtains-work/).

If you work on a real machine, do not change its stop wiring or program on the strength of a general explanation. Follow the machine's risk assessment, its drawings and the manuals, and have a qualified person test the result.
