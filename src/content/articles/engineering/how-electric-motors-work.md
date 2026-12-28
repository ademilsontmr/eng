---
title: "How Electric Motors Work, From Magnet to Motion"
description: "Electric motors use about half of the world's electricity. See how current becomes motion, why induction motors slip and how to read a nameplate."
topic: electrical-engineering
pubDate: 2026-12-27T23:50:00Z
guide: true
image:
  src: ../../../assets/illustrations/topics/electrical-engineering.webp
  alt: "An electric motor taken apart along its shaft, with the copper windings of the stator in red"
sources:
  - title: "IEA 4E Electric Motor Systems Annex: why motor systems are important"
    url: https://www.iea-4e.org/emsa/publications/policy-brief-electric-motor-systems-why-are-they-important/
  - title: "Wikipedia: induction motor"
    url: https://en.wikipedia.org/wiki/Induction_motor
  - title: "Wikipedia: variable-frequency drive"
    url: https://en.wikipedia.org/wiki/Variable-frequency_drive
  - title: "Wikipedia: premium efficiency"
    url: https://en.wikipedia.org/wiki/Premium_efficiency
keyPoints:
  - "A current in a magnetic field feels a force. Every electric motor is built on that."
  - "In an induction motor, the field rotates and the rotor follows it, always a little slower."
  - "Slowing a fan by a fifth can cut its power almost in half."
faq:
  - q: "What is the difference between a motor and a generator?"
    a: "Mostly the direction of the energy. A motor takes electricity and gives motion. A generator takes motion and gives electricity. Many machines can do both, which is how electric cars recover energy when braking."
  - q: "Why does a motor draw so much current when it starts?"
    a: "While the rotor is still, the field sweeps past it at full speed and induces very large currents. Without a soft starter or a drive, the surge can reach several times the normal current."
  - q: "What do the poles of a motor change?"
    a: "The speed. More poles mean a slower motor with more torque for the same power. On a 60 Hz supply, a two-pole motor turns at close to 3,600 rpm and a four-pole one at close to 1,800."
---

The fridge has one. So do the elevator, the washing machine, the water pump and the train. In 2023, systems driven by electric motors used 53% of the world's electricity, according to a program of the International Energy Agency. In industry, the share was 72%.

For something so common, the principle is surprisingly short.

## One force does all the work

Put a wire inside a magnetic field and send a current through it. The wire is pushed sideways. The force follows a simple rule:

**Force = field × current × length**

Take a field of 1 tesla, a current of 10 amps and 20 centimeters of wire. The force is 1 × 10 × 0.2 = 2 newtons, about the weight of an apple. That is not much. But wind the wire 200 times and you get 400 newtons, enough to lift 40 kilograms. This is why motors are full of copper.

A straight push is not a rotation, though. If the wire is bent into a loop, one side is pushed up and the other down, and the loop turns. After half a turn, the forces would send it back. To keep going, something must switch at the right moment. Motor types differ mainly in how they do that.

## The main types

| Type | How the field is switched | Where you find it |
| --- | --- | --- |
| Brushed DC | Sliding contacts reverse the current | Toys, car windows, small tools |
| Brushless, permanent magnet | Electronics switch the coils | Drones, computer fans, many electric cars |
| Induction | The grid's alternating current does it | Pumps, fans, compressors, conveyors |

## The clever idea in the induction motor

The induction motor is the workhorse of industry. It needs no sliding contacts and no magnets.

The fixed part, the **stator**, holds coils fed by three alternating currents. Each current peaks a little after the previous one. Together, they create a magnetic field that rotates, although nothing in the stator moves.

The moving part, the **rotor**, is often a simple cage of metal bars. As the field sweeps past, it induces currents in those bars, much as a transformer passes energy from one coil to another. Now the bars carry current inside a magnetic field, so they are pushed, and the rotor chases the field.

It can never quite catch up. If the rotor turned exactly as fast as the field, the bars would see no change, no current would flow and the force would vanish. The difference in speed is called **slip**.

## Work out the speed

The speed of the field depends on the frequency of the supply and on the number of poles:

**Field speed = 120 × frequency ÷ poles**

With 60 hertz and four poles, that is 120 × 60 ÷ 4 = 1,800 rpm. Suppose the nameplate says 1,750 rpm. Then:

1. Slip = (1,800 − 1,750) ÷ 1,800 = 2.8%.
2. This is normal. At full load, slip goes from under 1% in large motors to more than 5% in some small ones.

Now you can use slip as a clue. If you measure 1,790 rpm on that motor, it is lightly loaded. If you measure 1,720, it is working too hard.

## Speed, torque and power

Power is torque multiplied by speed. For the same power, a slower motor must twist harder. An 11 kW motor at 1,465 rpm gives about 72 newton-meters. The same power at half the speed needs about 143.

A gearbox makes the same trade, as you can see in [how gear ratios work](/engineering/how-gear-ratios-work/).

## Efficiency is money

A motor is cheap to buy and expensive to run. International classes go from IE1, the standard one, to IE3, called premium, and beyond. A four-pole, 11 kW motor in class IE3 has an efficiency of at least 91.4% at 50 hertz. Compare it with an old one at 88%, both working 6,000 hours a year at full load:

1. Old motor: 11 ÷ 0.88 = 12.5 kW, or 75,000 kWh a year.
2. IE3 motor: 11 ÷ 0.914 = 12.03 kW, or about 72,200 kWh a year.
3. Difference: about 2,800 kWh. At $0.10 per kWh, that is $280 every year.

For a motor that runs only an hour a day, the difference is about $17 a year. The first question is always how many hours it runs.

## The bigger saving: change the speed

Many pumps and fans run at full speed while a valve or a damper blocks part of the flow. It is like driving with one foot on the gas and the other on the brake.

A **variable-frequency drive** changes the frequency that feeds the motor, and so its speed. With fans and centrifugal pumps, power falls with the cube of the speed. At 80% of the speed, a fan needs 0.8 × 0.8 × 0.8, or 51% of the power. At 63%, it needs only a quarter.

The rule has limits. A conveyor or a crane does not follow the cube, and a pump that lifts water to a height saves less than one that only pushes it around a circuit.

A drive also softens the start. When a motor is connected directly to the grid, the current can surge to as much as eight times its normal value.

## What wears out

Induction motors can run for decades. When they fail, it is usually because of bearings or of insulation damaged by heat. Dust on the cooling fins, a misaligned shaft and voltage that differs between phases all shorten their life. Many of these faults give early signs, which is the subject of [predictive maintenance](/robotics-automation/predictive-maintenance-explained/).

## Read the nameplate

Next time you pass a motor, look at the small metal plate. You will find its power, voltage, current, frequency, speed and often its efficiency class. With the frequency and the speed, you can now tell how many poles it has and how much it slips. Few objects say so much about themselves in so little space.
