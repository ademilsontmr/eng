---
title: "How a GFCI Outlet Works and Why a Breaker Is Not Enough"
description: "A GFCI outlet cuts power when a few thousandths of an amp go missing. See how two wires, a ring of iron and a latch can spot a shock."
topic: electrical-engineering
pubDate: 2026-12-29T10:10:59Z
guide: true
image:
  src: ../../../assets/illustrations/articles/how-gfci-outlets-work.webp
  alt: "A GFCI outlet opened up: two wires pass through a sensing ring, and a red leak path reaches a grounded tap"
sources:
  - title: "National Bureau of Standards: ground fault circuit interrupters, Building Science Series 81 (1976)"
    url: https://nvlpubs.nist.gov/nistpubs/Legacy/BSS/nbsbuildingscience81.pdf
  - title: "Texas Instruments: AFE3010 GFCI controller datasheet"
    url: https://www.ti.com/lit/ds/symlink/afe3010.pdf
  - title: "U.S. Consumer Product Safety Commission: GFCI fact sheet"
    url: https://www.cpsc.gov/s3fs-public/099_0.pdf
  - title: "OSHA: ground fault circuit interrupters"
    url: https://osha.gov/etools/construction/electrical-incidents/ground-fault-circuit-interrupters
  - title: "IAEI Magazine: it's time we update UL 943 again"
    url: https://iaeimagazine.org/magazine/features/testinglabs/its-time-we-update-ul-943-again
  - title: "Wikipedia: residual-current device"
    url: https://en.wikipedia.org/wiki/Residual-current_device
keyPoints:
  - "A GFCI compares the current going out with the current coming back and trips when some is missing."
  - "Both wires pass through one ring, so their magnetic fields cancel unless current leaks elsewhere."
  - "It does not help if you touch the two wires at once and no current escapes to ground."
faq:
  - q: "Does a GFCI need a ground wire to work?"
    a: "No. It compares the current in the two wires that carry power. The U.S. Consumer Product Safety Commission says a GFCI works even on two-slot receptacles. A replacement installed without a ground must be labeled to say so."
  - q: "What is the difference between a GFCI and a circuit breaker?"
    a: "A breaker trips on too much total current and protects the wiring. A GFCI trips on a small difference between outgoing and returning current and protects people. A breaker with a built-in GFCI does both."
  - q: "How often should a GFCI be tested?"
    a: "The Consumer Product Safety Commission advises testing after installation, at least once a month, after a power failure and as the maker's instructions say."
  - q: "Can a GFCI prevent every electric shock?"
    a: "No. It does not protect a person who touches the hot and neutral wires together without leaking current to ground. You may also feel the shock before it opens the circuit."
---

A hair dryer on a bathroom circuit draws about 12 amps. The breaker behind it is built to let 15 amps pass. A current of a quarter of an amp through a person can stop the heart, and the breaker would not notice it at all.

Yet the small outlet with two buttons, next to the sink, can cut the power when about five thousandths of an amp go astray. It does not know that a person is there. It only checks that **every bit of current that leaves through one wire comes back through the other**. If some is missing, it has gone somewhere it should not, perhaps through you.

## Why the breaker cannot help

A breaker watches how much current flows. It opens when the total passes its rating, typically 15 or 20 amps in a home. Its job is to keep the wires from overheating.

A shock is a different kind of problem. When wet skin touches a live part and a grounded pipe, the current through the body is small compared with what appliances use. A 1976 report by the National Bureau of Standards gives 500 ohms as a commonly used minimum resistance for the body between hand and foot. On a 120 volt circuit, that works out to:

**Current = voltage ÷ resistance = 120 ÷ 500 = 0.24 amps, or 240 milliamps**

Now add it to the hair dryer. The dryer takes 12 amps and the leak takes 0.24, for a total of 12.24 amps. That is comfortably under 15. The breaker stays closed.

Real shock currents are usually much smaller than this worst case, because dry skin resists far more. They can still be dangerous. The same report lists these levels, based on research by the engineer Charles Dalziel:

| Current at 60 hertz | What happens |
| --- | --- |
| About 0.7 to 1.1 mA | A tingle you can just feel, on average for women and men |
| Above about 6 to 9 mA | The hand may no longer be able to let go, for women and men |
| Higher, held long enough | Breathing can stop, or the heart can fall into fibrillation and stop pumping |

So the protection must react to a few milliamps, on a circuit that carries thousands of times more.

## A first idea: a ground wire

The third prong on a plug is a safety path. If a loose wire touches the metal case of an appliance, the current has an easy route back through the ground wire instead of through a person.

This helps, but it has gaps. The ground wire can be broken, or the prong can be cut off. Many tools and lamps have only two prongs. And a ground wire does nothing if you touch something live directly while standing on a wet floor.

## A second idea: measure both wires

In a healthy circuit, current goes out on the hot wire and returns on the neutral wire. The two are equal at every instant. If some current escapes through a person to the ground, less comes back.

So you could put a meter on each wire and subtract one reading from the other. Think of counting people as they enter and leave a building: if 100 go in and 99 come out, someone is still somewhere else.

The trouble is precision. A 1,500 watt dryer on 120 volts draws 1,500 ÷ 120 = 12.5 amps. A difference of 5 milliamps is 5 ÷ 12,500, or 0.04% of that. Two separate meters would need to agree far better than one part in 2,500, through heat, age and sudden surges. A tiny error in either one would cause false trips, or worse, hide a real leak.

## The clever idea: subtract before measuring

Here is the insight that makes the device possible. **Do not measure the two currents at all. Pass both wires through the same ring and measure only what fails to cancel.**

Every current creates a magnetic field around its wire. The hot and neutral wires carry equal currents in opposite directions, so their fields point opposite ways. Inside a ring of iron-like material that surrounds both, they cancel. The ring stays magnetically quiet, whether the dryer is on low or on high.

Now let 5 milliamps slip to ground. The two fields no longer match. A small leftover field appears in the ring, set only by the missing current.

A coil with many turns of fine wire is wound on that ring. Because household current alternates 60 times a second in the United States, the leftover field keeps changing, and a changing field creates a voltage in the coil. It is the same effect that lets [an induction motor](/engineering/how-electric-motors-work/) put current into its rotor without touching it. Engineers call the whole part a differential current transformer.

The counting comparison stops being true here. Nothing counts twice and compares afterward. The subtraction happens in the magnetic field itself, so there is no large number to get slightly wrong.

## From a faint signal to a snapped contact

The coil gives a very weak signal. A chip amplifies it and decides whether it is a real fault. Texas Instruments describes one such controller, the AFE3010. In a typical circuit, its sensing coil has 1,000 turns.

The chip also filters noise, looking for a particular pattern over several cycles before it acts. A spike from a switch should not leave you in the dark.

When it decides to trip, it switches on a silicon device called a thyristor. That sends current into a small electromagnet, the solenoid. The solenoid releases a latch, and spring-loaded contacts fly apart. Both the outlet and, usually, other outlets wired after it go dead. The electronics draw their power from the same circuit they guard.

Pressing Reset latches the contacts closed again. If the leak is still there, the device trips once more.

## How fast is fast enough?

Danger depends on both the size of a current and how long it lasts. So the rule for Class A GFCIs, the kind for protecting people, is a curve: the larger the leak, the less time is allowed. The National Bureau of Standards report quotes the requirement of Underwriters Laboratories for leaks from 5 to 264 milliamps:

**Time in seconds = (20 ÷ current in milliamps) raised to the power 1.43**

You can try it on a calculator:

| Leak | Longest time allowed |
| --- | --- |
| 6 mA | about 5.6 seconds |
| 20 mA | 1 second |
| 100 mA | about 0.1 second |
| 240 mA | about 0.029 second |

The last line is less than two cycles of the power line. Real devices are often much quicker than the limit. Texas Instruments lists a typical 0.15 seconds at 5 milliamps and 0.01 seconds above 50 milliamps for its chip. OSHA says a GFCI can trip in as little as 1/40 of a second.

## A trick to catch a hidden wire fault

The ring has a weak spot. Suppose the neutral wire on the load side is accidentally touching ground, through damaged insulation in an appliance, for example. Nothing seems wrong, because the neutral sits at nearly the same voltage as the ground.

But later, during a real leak, some of the returning current can sneak around the ring through that ground connection. This can partly hide the imbalance, so the device may react late or miss it.

The answer is a second coil. In the Texas Instruments design, it has 200 turns, and the chip sends short pulses into it. If the neutral is grounded somewhere downstream, the wire and the earth form a closed loop. The pulse drives a current around that loop, the main sensing coil sees it, and the device trips. It finds a fault before any person is involved.

## The part that can fail without telling you

Electronics, coils and springs can break. A dead GFCI can still deliver power like an ordinary outlet, which is the worst way to fail.

The **Test** button lets a little current bypass the ring, just above the trip level, about 6 to 7 milliamps in a 5 milliamp device according to the 1976 report. That imitates a real leak, so the whole chain has to work.

Since 2015, the UL 943 standard also requires new GFCIs to test themselves automatically. If the check fails, the device must cut the power or warn you with a light or sound. The Texas Instruments chip repeats its check every 180 cycles, which is every 3 seconds at 60 hertz. It resembles the self-checks behind [predictive maintenance](/robotics-automation/predictive-maintenance-explained/): find the weakness before the day it matters.

## What a GFCI does not do

A common belief is that a GFCI limits the current through your body to 5 milliamps. It does not. The 1976 report is clear: the device opens the circuit once the trip level is passed, but until then, the current is set by the voltage and the resistance. You may well feel a sharp shock. What the device limits is how long it lasts.

It has other limits:

- If you touch the hot and neutral wires together, and nothing leaks to ground, the currents still match. To the ring, you look like an appliance. OSHA lists this as a hazard a GFCI does not cover.
- It is not an overload breaker. A plain GFCI receptacle does not stop a circuit from carrying too much current.
- It can prevent some fires caused by leaks to ground, but not overheating that happens along the normal current path.

Outside North America, similar devices are often called residual-current devices, and many are set to trip at higher levels than the North American GFCI.

## See it for yourself

Find a GFCI outlet in a bathroom, kitchen or garage. Plug in a lamp and turn it on. Press **Test**. You should hear a click and see the lamp go out. Press **Reset** and the light should return. That click is the latch you read about.

If the lamp stays lit when you press Test, or will not come back on after Reset, the CPSC says the device is faulty or wired wrong. Have a qualified electrician look at it.
