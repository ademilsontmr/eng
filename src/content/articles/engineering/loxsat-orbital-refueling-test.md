---
title: "LOXSAT in Orbit: A Test for Refueling Spacecraft in Space"
description: "NASA-backed LOXSAT launched to test how to keep liquid oxygen cold and move it between tanks in orbit. See why that is hard and how the test works."
topic: aviation-space
pubDate: 2026-12-29T14:11:20Z
news: true
image:
  src: ../../../assets/illustrations/articles/loxsat-orbital-refueling-test.webp
  alt: "A small refueling test spacecraft: two cutaway tanks with floating liquid, a pump, a cooler and solar panels"
sources:
  - title: "NASA: LOXSAT launches to advance cryogenic technologies in space"
    url: https://www.nasa.gov/blogs/smallsatellites/2026/12/23/loxsat-launch/
  - title: "NASA: NASA-supported mission to test cryogenic propellant technologies"
    url: https://www.nasa.gov/directorates/rtmd/nasa-supported-mission-to-test-cryogenic-propellant-technologies/
  - title: "NASA: Liquid Oxygen Flight Demonstration"
    url: https://www.nasa.gov/space-travel-technology/liquid-oxygen-flight-demonstration/
  - title: "NASA: NASA and industry prepare cryogenic fuel technology demo"
    url: https://www.nasa.gov/directorates/stmd/tech-demo-missions-program/cryogenic-fluid-management-cfm/nasa-industry-prepare-cryogenic-fuel-technology-demo/
  - title: "NASA Technical Reports Server: Tank pressure control for the LOXSAT mission"
    url: https://ntrs.nasa.gov/citations/20220018686
  - title: "NASA Glenn: Cryogenic boil-off reduction system testing"
    url: https://ntrs.nasa.gov/api/citations/20150000134/downloads/20150000134.pdf
  - title: "NIST Chemistry WebBook: saturation properties of oxygen"
    url: https://webbook.nist.gov/cgi/fluid.cgi?Action=Data&Wide=on&ID=C7782447&Type=SatT&Digits=5&PLow=&PHigh=&T=90.188&TLow=90.188&THigh=90.188&TInc=1&RefState=DEF&TUnit=K&PUnit=MPa&DUnit=kg%2Fm3&HUnit=kJ%2Fkg&WUnit=m%2Fs&VisUnit=uPa*s&STUnit=N%2Fm
keyPoints:
  - "LOXSAT launched on December 23, 2026, to test storing and transferring liquid oxygen in low Earth orbit for nine months."
  - "Liquid oxygen boils away if it warms, and without gravity it floats and clings to tank walls."
  - "The mission is a technology test with its own internal tanks, and its results are still to come."
faq:
  - q: "Will LOXSAT refuel another spacecraft?"
    a: "No. It moves liquid oxygen between two tanks of its own. The data is meant to help design future propellant depots that could refuel spacecraft."
  - q: "Why test liquid oxygen?"
    a: "Liquid oxygen is one of the propellants NASA studies for in-space stages, paired with liquid hydrogen. It has to stay very cold, so it shows the storage problem clearly."
  - q: "What does boil-off mean?"
    a: "It is propellant that turns into vapor because heat leaks into its tank. The vapor raises the pressure, and if it is vented, that propellant is lost."
  - q: "When will results be known?"
    a: "The mission is planned to last nine months. When it launched, the teams still had to commission the spacecraft before starting the tests."
---

A car can wait at a gas station for as long as it likes. A tank of liquid oxygen in space cannot. Heat keeps getting in, the liquid keeps trying to boil, and there is no "down" to tell it where the outlet is.

A small spacecraft now in orbit is meant to work on both problems. LOXSAT, short for Liquid Oxygen Flight Demonstration, lifted off at 12:16 a.m. EST on December 23, 2026, on a Rocket Lab Electron rocket from New Zealand. Over a planned nine months in low Earth orbit, it will try to store liquid oxygen with minimal losses, move it from tank to tank and control the tank pressure.

## What was launched

Eta Space, a company in Rockledge, Florida, built the test payload under a NASA Tipping Point contract awarded in 2020. It rides on a Rocket Lab Photon, a spacecraft platform that carries the experiment.

NASA's goal is the data. Future spacecraft could refuel in orbit before continuing to the Moon or Mars, using **propellant depots**, which NASA describes as essentially gas stations in space. A depot only works if super-cold liquids can be kept and pumped there.

NASA said the mission will demonstrate 11 technologies for handling **cryogenic**, or super-cold, propellants. None of those tests had been reported at launch. The teams first had to commission the spacecraft and prepare the payload.

## Problem one: heat that never stops

Liquid oxygen has to be kept at around minus 300 °F (minus 184 °C) or colder. NIST data put its boiling point at normal atmospheric pressure near minus 183 °C. You can switch between these scales with our [unit converter](/guide/unit-converter/).

A tank in orbit is warmed by the Sun and by the spacecraft around it. Some liquid evaporates, and the gas raises the pressure. Venting the gas protects the tank but throws propellant away. This loss is called **boil-off**.

The first defense is **multilayer insulation**: many thin reflective sheets that block heat radiation, a little like the silvered walls of a thermos bottle. The comparison stops there, because even very good insulation only slows the leak. LOXSAT adds a **cryocooler**, a refrigerator that pumps the remaining heat back out.

A cooler like this is familiar from other missions. The [James Webb Space Telescope](/engineering/how-the-webb-telescope-works/) also needs a special refrigerator for its coldest instrument.

## How much a few watts can boil away

An earlier NASA Glenn ground test shows the scale. Engineers put a tank of 1.37 cubic meters in a vacuum chamber that imitated low Earth orbit and wrapped it in 75 layers of insulation. They used liquid nitrogen as a stand-in for liquid oxygen. With the cooler off, 4.3 watts still leaked in.

Now put oxygen in that tank, as an example. NIST data give a heat of vaporization of about 213 kilojoules per kilogram at normal atmospheric pressure.

1. Heat per day: 4.3 J per second × 86,400 seconds = about 372 kJ.
2. Oxygen boiled per day: 372 ÷ 213 = about 1.7 kg.
3. Over 270 days, roughly nine months: about 470 kg.

At a density of about 1,141 kg per cubic meter, the tank filled to 90 percent would hold around 1,400 kg. So a leak of only 4.3 watts could boil off about a third of it.

This is a rough estimate, not a prediction for LOXSAT. It assumes a steady leak and ignores how pressure changes inside a closed tank.

## What it costs to stop the boiling

In the same test, the cooler achieved **zero boil-off**, meaning the tank pressure could be held without venting. It did so by removing 8.5 watts of heat while drawing 145 watts of electric power.

The cooler had to remove more than the 4.3 watt leak because its own tubing and connections let in about 4.2 watts. Per watt of original leak, the system spent about 34 watts of electricity (145 ÷ 4.3).

A cooler, its radiator and its power supply add mass. For short stays, simply carrying extra propellant can be lighter. The Glenn team's model put the break-even point in low Earth orbit at about 8 days. Beyond that, active cooling saved total mass in their study.

## How LOXSAT handles the tank

A 2023 conference paper by NASA, Jacobs and Eta Space engineers described the planned design for a spherical oxygen tank. A device inside collects liquid, a pump sends it through a heat exchanger chilled by the cryocooler, and a spray bar injects it back into the tank.

The spray does two jobs. The cold droplets pass through the gas space and make some of that gas condense, which lowers the pressure. The liquid then mixes back and lowers the temperature of the whole supply.

There is a catch. If pressure drops faster than the liquid cools, the liquid at the pump inlet can start to boil, and pumps do not handle bubbles well. The paper's models were used to study how pump speed and cooler power could keep pressure in a narrow range.

## Problem two: no bottom of the tank

On the ground, fuel settles and the outlet at the bottom is always covered. In **microgravity**, the near weightlessness of orbit, liquids float and cling to surfaces. A pipe might draw gas when you want liquid.

LOXSAT will compare three ways to push liquid oxygen between its two internal tanks:

| Method | What moves the liquid |
| --- | --- |
| Mechanical pump | A machine drives it through the line |
| Helium pressurization | Helium gas pushed into the tank forces it out |
| Self-pressurization | Heating the tank raises its pressure |

A camera inside the tank will record how the liquid behaves. The mission also addresses gauging, or measuring how much propellant is left, which is awkward when the liquid has no level surface.

Those pictures and readings matter because ground tests, drop towers and small orbital experiments have only gone so far. Engineers need flight data to check the computer models they will use to size larger tanks.

## What LOXSAT will not prove

It will not dock with anything or fill another vehicle. It handles oxygen only. Liquid hydrogen is much harder to keep, because it is far colder. The Glenn team noted that the flight coolers then available for its temperature were too small for propellant storage.

It is also one part of a wider effort. NASA also gave Tipping Point awards for orbital storage and transfer demonstrations to Eta Space, Lockheed Martin, SpaceX and United Launch Alliance.

If the tanks behave as modeled, designers will have measured numbers for depot hardware instead of estimates. If they do not, a small test spacecraft is a better place to find that out than a crewed mission. For anyone drawn to problems like this, our guide to [aerospace engineering studies](/guide/engineering-degrees/aerospace-engineering/) shows where to start.
