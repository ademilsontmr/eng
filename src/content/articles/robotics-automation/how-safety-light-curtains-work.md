---
title: "How a Safety Light Curtain Works and Where to Mount It"
description: "See how a light curtain's infrared beams stop a machine, how far from the hazard it must sit, and when a light curtain is the wrong safeguard."
topic: factory-automation
pubDate: 2026-12-29T16:10:58Z
guide: true
image:
  src: ../../../assets/illustrations/articles/how-safety-light-curtains-work.webp
  alt: "A hand breaks a light curtain beam in front of a press, set a safe distance away from the tool"
sources:
  - title: "OSHA: 29 CFR 1910.217, mechanical power presses"
    url: https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.217
  - title: "OSHA Machine Guarding eTool: safety distance for presses"
    url: https://www.osha.gov/etools/machine-guarding/presses/safety-distance
  - title: "Banner Engineering: S4B safety light curtain instruction manual"
    url: https://ramcoi.s3.us-east-2.amazonaws.com/banner/s4b/Banner_s4b_instructions.pdf
  - title: "Pinnacle Systems: Model CE safety light curtain"
    url: https://pinnaclesystems.com/safety-light-curtains/safety-light-curtain-model-ce/
  - title: "ABB: safety handbook chapter on light curtains and light grids"
    url: https://library.e.abb.com/public/ada4b10e98a741088103c22dee6c2127/07_Optical_Safety_devices_2TLC172001C0202.pdf
  - title: "Omron: FAQ on safety distance calculation"
    url: https://assets.omron.com/m/2233f9aa8ba33cdd/original/Safety-Distance-Calculations-FAQ-Flyer-20220608-1.pdf
keyPoints:
  - "A light curtain detects a broken infrared beam and switches off its safety outputs, but the machine still needs time to stop."
  - "The curtain must sit far enough away that a hand cannot reach the hazard before all motion ends."
  - "It only works on machines that can be stopped mid-cycle, and it does not hold back flying material."
faq:
  - q: "Is a finger-detection light curtain safer than a hand-detection one?"
    a: "Not by itself. Omron calls this a common misconception. A coarser curtain can give the same protection if it is mounted farther away, as the safety distance calculation requires."
  - q: "Can a light curtain be used on any press?"
    a: "No. OSHA does not allow presence sensing devices on mechanical power presses with full revolution clutches, because such a press cannot be stopped partway through its cycle."
  - q: "What happens if the light curtain itself fails?"
    a: "Safety curtains are built to check themselves. In the Banner S4B, for example, a detected component failure sends a stop signal and locks the curtain out until the part is replaced and the unit is reset."
---

An operator slides a metal blank under a press, pulls back and lets the press come down. What protects the hand is a pair of slim posts, one on each side of the opening, with invisible light between them.

A safety light curtain works like this: one post sends a row of infrared beams to the other. If a hand blocks any beam, the curtain switches off its safety outputs and the machine stops. The catch is that stopping takes time. So the curtain has to stand far enough back that the machine has stopped before the hand arrives.

## Many beams, checked one after another

One post is the emitter. It holds a column of infrared LEDs. The other is the receiver, with a matching column of light detectors. Together they cover a flat rectangle that manuals call the defined area.

The beams do not all have to shine at once. In Pinnacle Systems' Model CE, for instance, the pairs are checked one at a time with very short pulses, from one end of the post to the other. The two posts stay synchronized with each other.

Banner's S4B curtain pulses its light in a code. A receiver accepts only an emitter set to the same code. Nearby curtains get different codes, because a receiver that locks onto a neighbor's emitter could miss a hand in its own field.

## Two outputs that expect trouble

A safety curtain is designed so that its own faults stop the machine.

The S4B uses redundant microprocessors and monitors itself continuously. It has two separate electronic outputs, called OSSDs (output signal switching devices). Both are on while the field is clear. When an opaque object of sufficient size blocks it, both turn off. The outputs feed the devices that cut the machine's motion, often through a safety relay or safety controller. That is a separate job from the ordinary control logic in a [PLC and its scan cycle](/robotics-automation/how-plcs-work/).

Standards sort these devices into types. ABB's handbook explains that a Type 2 device checks itself with periodic tests, so a fault can go unnoticed between two tests. A Type 4 device must not lose its safety function because of a fault. In the European practice that ABB describes, only Type 4 curtains are accepted on presses.

## Why the distance matters more than the light

The curtain reacts in milliseconds. A heavy press does not. Between the broken beam and the final stop, the hand keeps moving.

For mechanical power presses in the United States, OSHA's rule says the distance from the sensing field to the point of operation must be greater than:

**Ds = 63 × Ts**

Here Ds is in inches, 63 inches per second is an assumed hand speed and Ts is the press stopping time in seconds.

Manufacturers and the ANSI approach go further. They count every delay, including the curtain's own response time and that of the relays. They also add an allowance for how far a finger or hand can poke into the field before a beam is fully blocked. Banner writes it like this:

**Ds = 63 × (Ts + Tr) + Dpf**

- **Ts:** time for the machine to stop, including the relays or controller, in seconds.
- **Tr:** response time of the curtain, in seconds.
- **Dpf:** depth penetration factor, the extra inches that depend on the curtain's resolution.

The resolution is the smallest object the curtain is sure to detect. Finer resolution means less room to slip between beams, so Dpf is smaller.

## A worked example: finer is closer, but not by as much

Take a machine that needs 0.25 seconds to stop, including its relays. That figure is only an example. Real values should be measured on the machine. Banner's manual says to add at least 20% if you rely on the maker's stated stop time instead.

Now compare two 600 mm curtains from the S4B manual:

| Curtain | Response time | Dpf | Calculation | Distance |
| --- | --- | --- | --- | --- |
| 30 mm resolution | 10 ms | 3.1 in | 63 × (0.25 + 0.010) + 3.1 | 19.5 in |
| 14 mm resolution | 17.5 ms | 0.94 in | 63 × (0.25 + 0.0175) + 0.94 | 17.8 in |

The finer curtain can move about 1.7 inches closer. Its allowance shrinks by 2.2 inches, but it responds more slowly, which gives back about half an inch.

The machine dominates the result. Every extra 0.1 second of stopping time adds 6.3 inches. A worn brake can therefore make a once-correct position unsafe. OSHA's guidance on presses calls for measuring the stopping time with a stop-time device, and the measurement can be repeated to check that the distance still fits.

European calculations based on ISO 13855 use other numbers, so follow the standard that applies where the machine runs.

## Shiny surfaces can bend the protection

Infrared light reflects like any other light. A polished part, glossy paint or a metal frame beside the field can carry a beam around a hand. The receiver still sees light and reports that all is clear. Banner calls the worst case an optical short circuit.

For the S4B, reflective surfaces must stay at least 0.13 m from the field at ranges up to 3 m. Beyond that, the clearance is 0.0437 times the distance between the posts. At 6 m, that is about 0.26 m.

The way to catch the problem is a trip test: move a test rod of the rated size through the field and confirm that the curtain reacts every time.

## When a light curtain is the wrong choice

A curtain only sends a signal. It is no help if the machine cannot act on it. Banner's manual rules out:

- machines that cannot be stopped partway through a cycle, such as presses with full revolution clutches
- machines with inconsistent stopping times
- machines that throw material or parts out through the opening
- places where smoke, dust or corrosive fluids, if not controlled, degrade the optics

In those cases another safeguard has to do the work.

Coverage is the other limit. A curtain protects one plane. People must not be able to reach the hazard over, under or around it, so fixed guards often close the other sides. Around [robot cells](/robotics-automation/types-of-industrial-robots/) and on [automated production lines](/robotics-automation/how-automated-production-lines-work/), someone might walk all the way through the field and stand inside. The beams are then clear again. This is why such setups need a manual reset, placed outside the guarded area where the person pressing it can see in.

## Muting and blanking: switching off on purpose

Sometimes something has to cross the field. **Muting** bypasses the protection for part of the time, for example while material passes through or during a press's upstroke. OSHA permits it on the upstroke for ejecting parts, circuit checking and feeding.

**Blanking** switches off chosen beams where a fixture or workpiece always sits. Around the blanked zone, the other beams keep working, sometimes with coarser resolution. That can call for a greater distance or an extra fixed guard. ABB's handbook adds that selecting blanking must require a key, tool or similar device.

Both features open a hole in the curtain. They belong in the risk assessment of the whole machine, alongside the distance calculation.
