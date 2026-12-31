---
title: "Why Is Electricity Transmitted at High Voltage?"
description: "Raising the voltage cuts the current, and line losses fall with the square of the current. See the calculation, the role of transformers and the limits."
topic: electrical-engineering
pubDate: 2026-12-31T20:10:44Z
guide: true
image:
  src: ../../../assets/illustrations/articles/why-electricity-uses-high-voltage.webp
  alt: "A transformer with few thick turns and many red turns feeds a high voltage line on two towers, stepped down again beside a house"
sources:
  - title: "OpenStax College Physics 2e: alternating current versus direct current"
    url: https://openstax.org/books/college-physics-2e/pages/20-5-alternating-current-versus-direct-current
  - title: "OpenStax University Physics Volume 2: transformers"
    url: https://openstax.org/books/university-physics-volume-2/pages/15-6-transformers
  - title: "PJM: how transmission works"
    url: https://www.pjm.com/-/media/DotCom/about-pjm/newsroom/fact-sheets/how-transmission-works-fact-sheet.pdf
  - title: "U.S. Department of Energy: dynamic line rating, report to Congress (2019)"
    url: https://www.energy.gov/sites/default/files/2021/03/f83/DLR%20Report%20-%20June%202019%20final%20-%20FOR%20PUBLIC%20USE.pdf
  - title: "Swissgrid: why high-voltage lines crackle"
    url: https://www.swissgrid.ch/en/home/newsroom/blog/2022/20221221-01.html
  - title: "California Public Utilities Commission: electric transmission fact sheet"
    url: https://ia.cpuc.ca.gov/Environment/info/aspen/cltp/archive/Files_8_26_14/_2ElectricTransmissionFactSheet.pdf
  - title: "U.S. Energy Information Administration: how much electricity is lost in transmission and distribution"
    url: https://www.eia.gov/tools/faqs/faq.php?id=105&t=3
  - title: "U.S. Energy Information Administration: high-voltage direct current lines"
    url: https://www.eia.gov/todayinenergy/detail.php?id=36393
keyPoints:
  - "For the same power, a higher voltage means a lower current."
  - "Heat lost in a wire grows with the square of the current, so half the current gives a quarter of the loss."
  - "Transformers raise the voltage for the long trip and lower it again near the user."
faq:
  - q: "Does high voltage not push more current through the wire?"
    a: "Not through a power line that delivers a set amount of power. The current is set by the power drawn divided by the voltage. The line voltage is not the voltage lost along the wire, which is only the current times the wire's resistance."
  - q: "Why is alternating current used on most power lines?"
    a: "Mainly because its voltage is easy to raise and lower with transformers. A transformer needs a changing current, so it cannot change the voltage of direct current."
  - q: "How much electricity is lost on the way to homes?"
    a: "In the United States, transmission and distribution losses averaged about 5% a year from 2018 through 2024, according to the Energy Information Administration."
  - q: "Why do high-voltage lines sometimes crackle in the rain?"
    a: "Water drops on a wire strengthen the electric field around them and start small discharges in the air, called corona. Swissgrid says these make the crackling or humming sound."
---

The outlets in a U.S. home supply 120 or 240 volts. The big lines on steel towers carry hundreds of thousands. That voltage has to be built up near the power plant and brought down again before the power reaches you.

The reason is heat. A wire warms up when current flows through it, and that heat is energy that never arrives. **Raising the voltage lets the same power travel with less current**, and less current means far less heat.

## Power is voltage times current

Electric power is the energy delivered each second. In its simplest form:

**Power = voltage × current**

A given amount of power can travel as a low voltage with a high current, or as a high voltage with a low current. Multiply the voltage by ten and you need only a tenth of the current.

The wire's own resistance decides how much is wasted:

**Power lost in the wire = current² × resistance**

The current is squared. That is the whole trick. A tenth of the current gives a hundredth of the loss in the same wire.

## A calculation you can repeat

A physics textbook from OpenStax asks what happens when 100 megawatts goes through a line with a resistance of 1 ohm. This is a teaching example that treats the line as one simple circuit, not the design of a real three-phase line.

At 200,000 volts, the current is 100,000,000 ÷ 200,000 = 500 amps. The loss is 500 × 500 × 1 = 250,000 watts, or 0.25% of the power sent.

The same method gives this table:

| Line voltage | Current | Lost as heat | Share of 100 MW |
| --- | --- | --- | --- |
| 25 kV | 4,000 A | 16 MW | 16% |
| 50 kV | 2,000 A | 4 MW | 4% |
| 100 kV | 1,000 A | 1 MW | 1% |
| 200 kV | 500 A | 0.25 MW | 0.25% |
| 400 kV | 250 A | 0.0625 MW | 0.0625% |

Each time the voltage doubles, the loss drops to a quarter.

Could you keep 25 kV and simply use a better wire? To lose only 250 kW at 4,000 amps, the resistance would have to fall from 1 ohm to 250,000 ÷ (4,000 × 4,000) = 0.0156 ohm. That is 64 times less. For the same metal and length, it means a wire with 64 times the cross-section, too heavy and expensive to hang across a country. Raising the voltage is cheaper.

## The mistake hiding in Ohm's law

Many people hit a puzzle here. Ohm's law says current equals voltage divided by resistance. So should a higher voltage not push **more** current, and waste more?

The mix-up is about which voltage. The 200,000 volts is measured between the line and its return or the ground, and nearly all of it arrives at the far end. The voltage that drives heating in the wire is only the difference between one end of the wire and the other.

In the example, that drop is 500 amps × 1 ohm = 500 volts, a small slice of 200,000. At 25,000 volts, the drop is 4,000 × 1 = 4,000 volts, or 16% of the supply, which matches the 16% of power lost. The current itself is set by how much power is drawn at the far end.

## Transformers make it practical

High voltage is useful for travel and dangerous at home. Something has to change it in both directions, and that device is the transformer.

A transformer has two coils of wire around a shared iron core. An alternating current in the first coil makes a changing magnetic field in the core, and that field creates a voltage in the second coil. The voltage ratio follows the ratio of the turns. Ten times as many turns on the output side gives ten times the voltage and, in an ideal transformer, a tenth of the current. A good one can lose as little as 1% of the power passing through it.

The [same principle of a changing magnetic field](/engineering/how-electric-motors-work/) puts current into the rotor of an induction motor, and a ring-shaped version of it [detects leaks in a GFCI outlet](/engineering/how-gfci-outlets-work/).

PJM, a U.S. regional grid operator, describes the trip like this:

1. Power plant generators produce 2,300 to 24,000 volts.
2. Transformers next to the plant step it up to 100,000 volts or more.
3. Lines carry it long distances.
4. Substations step it down to between 4,160 and 34,500 volts.
5. Transformers near homes and businesses lower it to 120 or 240 volts.

This is a large part of why alternating current won most of the grid. A transformer works only when the current keeps changing, so it cannot raise or lower direct current.

## Where direct current comes back

Some long links use high-voltage direct current instead, converting from alternating current and back. The Energy Information Administration says such lines cost less over long distances, lose less electricity and suit underwater cables better. The price is converter stations at the ends, which can make up as much as 60% of a project's fixed cost. Most U.S. transmission still uses alternating current.

## What limits the voltage and the line

Raising the voltage does not solve everything.

- **The air breaks down.** A strong electric field near a wire can set off small electrical discharges in the air, called corona, which make noise. Swissgrid, the Swiss grid operator, notes that 380 kV lines are louder than 220 kV lines, and that rain makes it worse. Thicker wires or several wires side by side lower the field, though thicker wires are heavier and need sturdier towers.
- **Wires still heat up.** A hot conductor stretches and sags closer to the ground. The U.S. Department of Energy explains that each line has a current limit to keep safe clearance and to stop the metal from aging early. Cool, windy weather lets a line carry more.
- **Long lines have other limits.** According to the same report, heat usually sets the limit on lines up to about 100 kilometers. On longer ones, voltage limits and grid stability usually do.
- **Danger rises.** High voltages pose greater hazards than low ones.

Some energy is lost anyway. Across U.S. transmission and distribution together, losses averaged about 5% a year from 2018 through 2024.

High voltage shows up elsewhere for the same reason. A [wind farm raises the voltage](/energy/how-wind-turbines-work/) before sending power out, and so does [a grid battery](/energy/how-grid-batteries-work/) when it feeds a power line.

## Something to notice outside

Look up from a public sidewalk. Lines near homes usually sit on short wooden poles, sometimes with a transformer mounted on one. Transmission lines, typically 220 to 500 kV according to a California utility commission fact sheet, hang from large steel towers or poles. If you pass under a large line on a rainy day, you may hear a faint hiss or crackle. Keep your distance from all of this equipment, and never touch a fallen wire.
