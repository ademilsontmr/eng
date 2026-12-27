---
title: "How Wind Turbines Work"
description: "From lift on the blades to power on the grid: how a wind turbine captures energy, and why wind speed matters more than anything else."
topic: mechanical-engineering
pubDate: 2026-12-27
guide: true
image:
  src: ../../../assets/illustrations/articles/how-wind-turbines-work.webp
  alt: "Three wind turbines with dashed circles marking the area swept by their blades"
sources:
  - title: "US Department of Energy: explore a wind turbine"
    url: https://www.energy.gov/cmei/systems/explore-wind-turbine-text-version
  - title: "US Department of Energy: Land-Based Wind Market Report, 2024 edition"
    url: https://www.energy.gov/cmei/systems/land-based-wind-market-report-2024-edition
  - title: "Wikipedia: Betz's law"
    url: https://en.wikipedia.org/wiki/Betz%27s_law
keyPoints:
  - "Blades are turned by lift, like an aircraft wing, not simply pushed by the wind."
  - "Available power rises with the cube of wind speed and the square of blade length."
  - "No open rotor can capture more than 59.3% of the wind's energy."
faq:
  - q: "Why do most wind turbines have three blades?"
    a: "Three is a compromise. Fewer blades must spin faster and load the tower less evenly. More blades add cost and weight for only a small gain in energy."
  - q: "Why are some turbines still on a windy day?"
    a: "The wind may be above the safe limit, the turbine may be under maintenance, or the grid may not be able to take more power at that moment."
  - q: "Do wind turbines use electricity?"
    a: "Yes, a small amount. Control systems, yaw and pitch motors, lights and heaters need power, which comes from the grid when the rotor is not turning."
---

A wind turbine does the opposite of a fan. A fan uses electricity to move air. A turbine uses moving air to turn a rotor, and the rotor drives a generator.

## Blades work like wings

The blades are not simply pushed around by the wind. Their cross-section is an airfoil, like an aircraft wing. Air flowing over it creates a pressure difference, and the resulting lift pulls the blade around the hub. Lift-driven rotors are far more efficient than designs that rely on drag, which is why modern turbines have slim blades rather than broad paddles.

## From rotor to grid

1. The rotor turns slowly, typically at about 8 to 20 rpm on large machines.
2. In many turbines a gearbox raises that speed for the generator. Direct-drive turbines skip the gearbox and use a larger generator with many magnetic poles.
3. The generator converts rotation into electricity.
4. Power electronics condition some or all of the output to match the grid's frequency.
5. A transformer raises the voltage for transmission.

Sensors on the nacelle measure the wind. A yaw drive turns the machine to face it, and pitch motors rotate each blade to control how much power it takes.

## Why wind speed matters so much

The power in the wind passing through a rotor is:

**P = ½ × ρ × A × v³**

Here ρ is air density, A is the area swept by the blades and v is wind speed. Speed is cubed, so doubling it gives eight times the available power. Doubling the blade length gives four times the swept area. That explains the trend toward taller towers and longer blades.

## Worked example: a small change in wind

Take a rotor 150 meters across. It sweeps about 17,700 square meters. With air at 1.225 kg/m³ and a rotor that captures 45% of the energy:

| Wind speed | Power in the wind | Power captured at 45% |
| --- | --- | --- |
| 6 m/s | 2.3 MW | 1.1 MW |
| 8 m/s | 5.5 MW | 2.5 MW |
| 10 m/s | 10.8 MW | 4.9 MW |

From 6 to 10 m/s, the wind is only 67% faster, yet the power is more than four times as high. This is why developers measure the wind at a site for a long time before they build.

It also explains the size of modern machines. According to the US Department of Energy, turbines installed on land in the United States in 2023 had an average rotor diameter of 133.8 meters, on towers 103.4 meters high. Wind is usually stronger and steadier higher up.

## The Betz limit

No turbine can capture all of that power. If it did, the air would stop behind the rotor and block the flow. The theoretical maximum for an open rotor is 16/27, about 59.3%, known as the Betz limit. Good modern turbines reach peaks in the region of 45% to 50%.

## Why turbines stand apart

A turbine takes energy out of the wind, so the air behind it is slower and more turbulent. This trail is called a wake. A second machine placed too close would produce less power and suffer more wear.

Developers therefore space turbines several rotor diameters apart, with the widest gaps along the main wind direction. The land between them often remains in use for crops or grazing.

## Operating range

Most large turbines start generating at around 3 to 5 m/s (7 to 11 mph). Output climbs steeply until the rated speed, often near 12 to 15 m/s, where the generator reaches its maximum. Above that, the blades pitch to shed excess power. At roughly 25 m/s (55 mph) or a little more, many turbines shut down to protect themselves.

Because wind varies, a turbine's average output is well below its rated power. The ratio between the two is called the capacity factor, and it depends heavily on the site.

For example, a 4 MW turbine with a capacity factor of 35% produces 4 × 8,760 hours × 0.35, or about 12,300 MWh a year. At sea, winds are stronger, which is one reason for projects such as [Hornsea 3](/engineering/hornsea-3-offshore-wind-farm/).
