---
title: "How Fast EV Charging Works"
description: "Why DC fast chargers bypass the car's onboard charger, what limits charging power, and why the last 20% takes so long."
topic: electrical-engineering
pubDate: 2026-12-27
guide: true
image:
  src: ../../../assets/illustrations/articles/how-fast-ev-charging-works.webp
  alt: "An electric car connected by a red cable to a DC fast-charging station"
---

Every EV battery stores energy as direct current, but the grid delivers alternating current. Something has to convert one to the other. Where that conversion happens is the main difference between slow and fast charging.

## AC charging: the car converts

At home, the wall unit mostly provides a safe connection and tells the car how much current it may draw. The conversion happens in the car's onboard charger. That unit has to be small and light, so its power is limited, commonly to somewhere between 7 and 22 kW.

## DC fast charging: the station converts

A DC fast charger holds the heavy power electronics in the station itself. It sends direct current straight to the battery and bypasses the onboard charger. Free of the car's size and weight limits, stations commonly offer from 50 kW to 350 kW.

The car stays in charge throughout. Its battery management system continually tells the station what voltage and current to supply, based on temperature, cell voltages and state of charge.

## Why charging slows down

Charging power is not constant. It usually peaks at a low state of charge and tapers as the battery fills.

Lithium ions have to move into the graphite of the negative electrode. As it fills, there is less room and the process slows. Push too hard and lithium can deposit as metal on the surface instead. This is called lithium plating, and it permanently reduces capacity and can create a safety risk. The battery management system lowers the current to avoid it.

That is why manufacturers often quote times from 10% to 80%. The final 20% can take as long as much of the rest, so on a long trip two short stops are often quicker than one full charge.

## The role of temperature

Cold cells accept charge slowly, because ions move less easily and plating becomes more likely. Many EVs warm the battery on the way to a fast charger, a feature called preconditioning. During the session the challenge reverses, and the cooling system has to carry heat away.

## Why 800-volt systems help

Power is voltage multiplied by current. At 400 V, delivering 200 kW takes 500 A. At 800 V it takes 250 A. Resistive heating rises with the square of current, so halving the current cuts the heat in the same cable to a quarter.

## What sets your charging speed

The slowest link decides. A car that accepts 150 kW gains nothing from a 350 kW station, and a 250 kW car is held back by a 50 kW one. A shared site, a cold battery or a high state of charge can lower the figure further.
