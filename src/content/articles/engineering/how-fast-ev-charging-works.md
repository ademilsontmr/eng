---
title: "How Fast EV Charging Works"
description: "Why DC fast chargers bypass the car's onboard charger, what limits charging power, and why the last 20% takes so long."
topic: electrical-engineering
pubDate: 2026-12-27
guide: true
image:
  src: ../../../assets/illustrations/articles/how-fast-ev-charging-works.webp
  alt: "An electric car connected by a red cable to a DC fast-charging station"
sources:
  - title: "US Department of Energy: charging station types and power levels"
    url: https://afdc.energy.gov/fuels/electricity-stations
  - title: "Idaho National Laboratory: fast charging in cold temperatures"
    url: https://inl.gov/feature-story/ev-charging-in-cold-temperatures-could-pose-challenges-for-drivers/
  - title: "ACS Electrochemistry: lithium plating on graphite electrodes"
    url: https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12051203/
keyPoints:
  - "AC charging uses the converter inside the car. DC fast charging uses a much larger one inside the station."
  - "Power peaks early and falls as the battery fills, so the last 20% is slow."
  - "The car, the station and the temperature all set limits, and the lowest one wins."
faq:
  - q: "Does fast charging damage the battery?"
    a: "It puts more stress on the cells than slow charging, mainly through heat and the risk of lithium plating. The battery management system limits the current to keep both under control. Using slower charging for daily needs is an easy way to reduce the stress."
  - q: "Why can't I plug a DC charger in at home?"
    a: "The equipment is large and expensive, and it needs far more power than a normal house connection supplies. For a car parked overnight, a 7 kW unit is usually enough."
  - q: "Does a more powerful station always charge faster?"
    a: "No. The car decides how much power it accepts. A 350 kW station helps only a car whose battery can take more than a smaller station offers."
---

Every EV battery stores energy as direct current, but the grid delivers alternating current. Something has to convert one to the other. Where that conversion happens is the main difference between slow and fast charging.

## AC charging: the car converts

At home, the wall unit mostly provides a safe connection and tells the car how much current it may draw. The conversion happens in the car's onboard charger. That unit has to be small and light, so its power is limited, commonly to somewhere between 7 and 22 kW. In the United States, the Department of Energy puts a typical home unit at 7.2 kW.

## DC fast charging: the station converts

A DC fast charger holds the heavy power electronics in the station itself. It sends direct current straight to the battery and bypasses the onboard charger. Free of the car's size and weight limits, stations commonly offer from 50 kW to 350 kW, and some reach 500 kW. A few systems in China [go much higher](/engineering/byd-flash-charging-cold-weather/).

The car stays in charge throughout. Its battery management system continually tells the station what voltage and current to supply, based on temperature, cell voltages and state of charge.

## Why charging slows down

Charging power is not constant. It usually peaks at a low state of charge and tapers as the battery fills.

Lithium ions have to move into the graphite of the negative electrode. As it fills, there is less room and the process slows. Push too hard and lithium can deposit as metal on the surface instead. This is called lithium plating, and it permanently reduces capacity and can create a safety risk. The battery management system lowers the current to avoid it.

That is why manufacturers often quote times from 10% to 80%. The final 20% can take as long as much of the rest, so on a long trip two short stops are often quicker than one full charge.

## How long does it take?

The arithmetic is simple: energy divided by average power. Take a car with a 60 kWh battery going from 10% to 80%. It needs 70% of 60, or 42 kWh.

| Charging type | Power | Time for 42 kWh |
| --- | --- | --- |
| Household outlet (US, 120 V) | 1.9 kW | about 22 hours |
| Home wall unit | 7.2 kW | about 6 hours |
| DC fast charger | 100 kW average | about 25 minutes |

These figures ignore losses, so real sessions take a little longer. Notice the word *average*. A car advertised at 200 kW may hold that number for only a few minutes. The time from 10% to 80% is a better guide than the peak.

## The role of temperature

Cold cells accept charge slowly, because ions move less easily and plating becomes more likely. Idaho National Laboratory studied about 500 fast-charging sessions of electric taxis in New York. In the coldest conditions, charging was roughly three times slower than in warm weather. The study covered one older car model on 50 kW chargers, so newer cars may do better. Many EVs warm the battery on the way to a fast charger, a feature called preconditioning. During the session the challenge reverses, and the cooling system has to carry heat away.

## Why 800-volt systems help

Power is voltage multiplied by current. At 400 V, delivering 200 kW takes 500 A. At 800 V it takes 250 A. Resistive heating rises with the square of current, so halving the current cuts the heat in the same cable to a quarter.

## What sets your charging speed

The slowest link decides. A car that accepts 150 kW gains nothing from a 350 kW station, and a 250 kW car is held back by a 50 kW one. A shared site, a cold battery or a high state of charge can lower the figure further.

## How to charge faster on a trip

- Arrive with a low battery, because the fastest part of the curve is at the bottom.
- Set the charger as the destination in the car's navigation. In many models, that starts warming the battery.
- Leave at about 80% unless the next stop is far away.
- Pick a stall that is not sharing power with the one beside it, if the site is marked that way.
