---
title: "How Does a Heat Pump Work? Heat From Freezing Air"
description: "How a heat pump pulls warmth out of cold outdoor air, why it delivers more heat than the electricity it uses, and where it struggles."
topic: mechanical-engineering
pubDate: 2026-12-31T10:12:35Z
guide: true
image:
  src: ../../../assets/illustrations/articles/how-heat-pumps-work.webp
  alt: "A heat pump loop: an outdoor coil and fan, a compressor in red, an indoor coil in a cutaway house and an expansion valve"
sources:
  - title: "MIT OpenCourseWare: 8.21 The Physics of Energy, phase change energy conversion"
    url: https://ocw.mit.edu/courses/8-21-the-physics-of-energy-fall-2009/b172949e5728814eb3f2f1989e38d570_MIT8_21s09_lec10.pdf
  - title: "NIST Chemistry WebBook: saturation properties of difluoromethane (R-32)"
    url: https://webbook.nist.gov/cgi/fluid.cgi?ID=C75105&Action=Data&Type=SatP&Digits=5&THigh=50&TLow=-52&TInc=1&RefState=DEF&TUnit=C&PUnit=bar&DUnit=kg%2Fm3&HUnit=kJ%2Fkg&WUnit=m%2Fs&VisUnit=uPa*s&STUnit=N%2Fm
  - title: "Penn State Extension: heat pump basics"
    url: https://extension.psu.edu/heat-pump-basics
  - title: "OSTI: NREL report on field validation of air-source heat pumps for cold climates"
    url: https://www.osti.gov/biblio/1973090
  - title: "PNNL: performance results from the DOE Cold Climate Heat Pump Challenge field validation"
    url: https://pnnldoc.pnnl.gov/main/publications/external/technical_reports/PNNL-37127.pdf
  - title: "NYS Clean Heat: the transition to low global warming potential refrigerants"
    url: https://cleanheatconnect.ny.gov/assets/pdf/CHC-CON-refrigerantchanges-fs-1-v1.pdf
keyPoints:
  - "A heat pump makes a fluid colder than the outdoor air, so heat flows into it, then squeezes it until it is hotter than the room."
  - "The electricity mostly moves heat rather than making it, so the house can receive more energy than the plug supplies."
  - "Performance falls as the outdoor air gets colder, and frost and backup heaters add to the bill."
faq:
  - q: "Do heat pumps work below freezing?"
    a: "Yes, if the unit is designed and sized for it. In a U.S. Department of Energy trial of cold-climate prototypes, the median coefficient of performance between 0°F and 5°F was 1.9, not counting backup heat or defrost. That is almost two units of heat for each unit of electricity."
  - q: "Is a heat pump more than 100% efficient?"
    a: "It can deliver more heat than the electricity it uses, but it does not create energy. The extra comes from the outdoor air. Engineers call the ratio the coefficient of performance instead of an efficiency."
  - q: "Why does the outdoor unit collect frost?"
    a: "Its coil is colder than the surrounding air. When it is also below the air's dew point, moisture settles on it and freezes. The unit periodically sends hot refrigerant to the coil to melt the ice."
  - q: "Can a heat pump also cool a house?"
    a: "A reversible one can. A valve swaps the jobs of the two coils, so the indoor coil absorbs heat and the outdoor coil releases it, as an air conditioner does."
---

It is 5°F (-15°C) outside. A box beside the house is blowing air that leaves even colder than it arrived, and the living room is warm. The house is being heated with warmth taken from that freezing air.

It works because cold air still holds energy, and because a fluid can be made colder than that air. A heat pump lets outdoor heat flow into the cold fluid, then compresses the fluid until it is hotter than the room, where the heat flows out again.

## Why this should not work

Heat moves on its own in one direction only: from the warmer thing to the colder one. Open a window in winter and the room cools. Nothing you do with the window will make warmth come in.

Yet freezing is not the same as empty. Engineers count from absolute zero, about -273°C, using the kelvin (K). On that scale, air at -15°C is at 258 K, a long way above zero. The energy is there. The problem is that it will not climb into a house at 294 K (21°C) by itself.

A heat pump does with heat what a water pump does with water: it uses work to move something the way it would not go by itself. The comparison has a limit. A water pump delivers only the water it lifted. A heat pump delivers the heat it lifted plus the energy of the work, which also ends up as heat.

## Start with a bottle that boils in the cold

Water boils at 100°C at normal air pressure. Other liquids boil far lower. A refrigerant called R-32 (difluoromethane) boils at about -52°C (-61°F). It is one of the refrigerants approved in the United States for home heat pumps.

Picture an open container of liquid R-32 on a -15°C day. To the refrigerant, that air is hot. It starts to boil, and boiling takes in a lot of energy. The air around the container gives up heat and gets colder.

This is the simplest possible heat collector, and it has two faults. The liquid soon runs out, and the heat leaves with the vapor. We need to catch the vapor, take the heat from it indoors and turn it back into liquid.

## Pressure moves the boiling point

Catching the vapor is not enough. It is colder than the room, so it cannot warm the room, and it will not condense there.

The way out is that the boiling point of a liquid depends on its pressure. The same temperature marks the point where its vapor turns back into liquid. Raise the pressure and both move up. For R-32, the laboratory tables look like this:

| Pressure | Boils or condenses at | Where this is useful |
| --- | --- | --- |
| 1.0 bar, about normal air pressure | -52°C (-61°F) | Open container |
| 3.3 bar | -25°C (-13°F) | Outdoors on a -15°C day |
| 8.1 bar | 0°C (32°F) | Outdoors on a mild day |
| 27.9 bar | 45°C (113°F) | Indoors, warming a room |

This is the clever idea in one sentence: **change the pressure, and the same fluid boils in a place colder than your house and condenses in a place warmer than it.** Without it, engineers would be left with making heat, for example in an electric element that gives one unit of heat for each unit of electricity.

So the next part is a **compressor**, driven by an [electric motor](/engineering/how-electric-motors-work/). It sucks in the low-pressure vapor and squeezes it. Squeezing a gas raises its temperature as well as its pressure. The hot, dense vapor then goes to a coil indoors.

## The indoor coil gives the heat away

A coil is a long tube, folded back and forth and fitted with thin metal fins to touch more air. A fan blows room air across it.

The vapor inside is now hotter than that air, so heat flows into the room. As the refrigerant loses heat, it condenses. It releases the energy it took in while boiling outdoors, along with the energy added by the compressor. This coil is called the **condenser**.

What leaves it is liquid: warm and still at high pressure. In that state it cannot go back outside and boil, because at 27.9 bar it would need about 45°C to do so.

## A narrow opening completes the loop

The last part is the **expansion valve**, a narrow restriction that lets the liquid through while holding back the pressure behind it.

On the far side, the pressure is suddenly low. The liquid is now much too warm to stay liquid at that pressure, so part of it flashes into vapor. That boiling draws energy from the rest, which chills to the new boiling point. No outside heat and no work are needed for this step.

The cold mixture enters the outdoor coil, the **evaporator**. There it boils the rest of the way, taking heat from the air, and returns to the compressor. The same refrigerant goes round again and again.

1. **Evaporator, outdoors:** low pressure, the fluid boils and takes in heat.
2. **Compressor:** pressure and temperature rise.
3. **Condenser, indoors:** the fluid condenses and gives off heat.
4. **Expansion valve:** pressure and temperature fall.

Your refrigerator runs on the same cycle. Its cold side is inside the cabinet and its warm side is in your kitchen.

## One kilogram around the loop

The tables give the energy stored in the refrigerant, called enthalpy, in kilojoules per kilogram (kJ/kg). The example assumes boiling at -25°C, condensing at 45°C and, for simplicity, vapor and liquid that leave the coils exactly at the boiling point.

- Liquid leaving the indoor coil: 286.3 kJ/kg.
- Liquid R-32 at -25°C: 157.7 kJ/kg.
- Vapor at -25°C: 508.2 kJ/kg.

A valve adds and removes no energy, so the mixture after it still carries 286.3. The share that has already turned to vapor is (286.3 - 157.7) ÷ (508.2 - 157.7) = 0.37.

That leaves about 63% of each kilogram to boil outdoors. It collects 508.2 - 286.3 = 221.9 kJ. The compressor adds its own work on top, and the room receives the sum.

The compressor also has its hardest job in this weather. It must raise the pressure from 3.3 to 27.9 bar, a ratio of about 8.4. On a mild day, starting from 8.1 bar, the ratio is about 3.4.

## Why you get more heat than you pay for

The score of a heat pump is its **coefficient of performance**, or COP: heat delivered divided by electricity used.

Suppose a house needs 10 kilowatt-hours of heat. An electric resistance heater uses 10 kilowatt-hours of electricity. A heat pump running at a COP of 2.5, an example value, uses 10 ÷ 2.5 = 4. The other 6 come from outdoors. Energy is conserved, and only the 4 are on the bill.

Physics also sets a ceiling. With temperatures in kelvin, the best possible COP for heating is:

**Highest COP = warm temperature ÷ (warm temperature - cold temperature)**

To deliver heat at 35°C (308 K) from air at -15°C (258 K), the ceiling is 308 ÷ 50 = 6.2. From air at 7°C (280 K), it is 308 ÷ 28 = 11. The bigger the climb, the lower the score.

Real machines stay well below the ceiling. One reason is visible in the table above. To make heat flow, the outdoor coil has to be colder than the air and the indoor coil hotter than the room, so the true climb is larger than the thermostat suggests. Using -25°C and 45°C, the ceiling is already down to 318 ÷ 70 = 4.5.

## The common mistake: "useless when it freezes"

Heat pumps were long limited to mild climates because they performed poorly in extreme cold. Newer cold-climate designs use compressors that can change speed, and spin faster when it gets colder.

Field results show both the progress and the limits. In a U.S. Department of Energy challenge, manufacturers built cold-climate prototypes that were monitored in 22 homes and laboratory homes in the United States and Canada. Between 0°F and 5°F, their median COP was 1.9, not counting backup heat or defrost. That is far lower than a heat pump manages on a mild day, and still almost twice the heat of a resistance heater. These were special prototypes, though, not a sample of what is already installed.

A separate study by the National Renewable Energy Laboratory (NREL) looked at ducted, high-efficiency systems already in cold-climate homes, mostly in the northwest United States. Over the winter, the average COP of heating by the compressor across 12 sites was 2.5, ranging from 1.7 to 3.5. Backup heaters are not part of that figure.

## Frost, backup heat and other limits

On a cold, damp day the outdoor coil can be colder than the dew point of the air. Moisture freezes onto it and blocks the flow.

To clear it, the machine runs backward for a while. A **reversing valve** swaps the direction of the refrigerant, so hot vapor goes to the outdoor coil and melts the ice. The same swap lets the unit cool a house in summer.

During defrost, the indoor coil is cold. Many systems therefore switch on an electric backup heater, which works at a COP of only 1. In the NREL study, defrosting took only 0.3% to 6.3% of the time, but at 4 of 12 sites its energy use was more than 20% of that of normal heating by the compressor, mainly because of the backup heater.

Backup heat also covers a unit that is too small or badly controlled. At 5 of 11 all-electric sites, it used more than 40% as much energy as compressor heating. At two of them it used more than the compressor, one because it was undersized and one because of a control or sensor fault.

Expect warm air rather than hot. In those homes, the air from the vents rarely exceeded 100°F (38°C), and about 80°F (27°C) was not uncommon. Sizing, installation and settings also matter: faults in these showed up clearly in the field data.

Run for cooling, this is the cycle of an air conditioner, and of the chillers that help [data centers stay cool](/technology/how-data-centers-stay-cool/). If you have [solar panels](/energy/how-solar-panels-work/), they can supply part of the electricity, although winter days give them less to work with.

## Feel the cycle at home

Your refrigerator is a heat pump you already own. With the door closed for a while, feel for warmth at the places where it releases heat, often near a bottom grille or along the back or sides. Do not open any panel or touch parts behind it. The warmth includes heat taken from your food, plus the work of the compressor.

If you have a heat pump, look at the outdoor unit on a cold, damp morning, without touching it. White frost on the coil shows that the metal is below freezing while it takes heat from the air. Look again later. If the ice is gone, the machine has probably run backward to melt it.
