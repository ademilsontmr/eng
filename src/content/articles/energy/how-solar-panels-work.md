---
title: "How Do Solar Panels Work? From Sunlight to House Current"
description: "See how a silicon cell turns light into current, why most panels convert under a quarter of the sunlight, and what heat and shade take away."
topic: solar-power
pubDate: 2026-12-30T18:11:10Z
guide: true
image:
  src: ../../../assets/illustrations/articles/how-solar-panels-work.webp
  alt: "A solar panel under the sun, with one cell enlarged and cut open to show its layers and freed electrons"
sources:
  - title: "Fraunhofer ISE: Photovoltaics Report, updated December 2026"
    url: https://www.ise.fraunhofer.de/content/dam/ise/de/documents/publications/studies/Photovoltaics-Report.pdf
  - title: "US Department of Energy: inverters and grid services basics"
    url: https://www.energy.gov/cmei/systems/solar-integration-inverters-and-grid-services-basics
  - title: "PVEducation: energy of a photon"
    url: https://www.pveducation.org/pvcdrom/properties-of-sunlight/energy-of-photon
  - title: "PVEducation: absorption of light"
    url: https://www.pveducation.org/pvcdrom/pn-junctions/absorption-of-light
  - title: "PVEducation: general properties of silicon"
    url: https://www.pveducation.org/pvcdrom/materials/general-properties-of-silicon
  - title: "PVEducation: formation of a p-n junction"
    url: https://www.pveducation.org/pvcdrom/pn-junctions/formation-of-a-pn-junction
  - title: "PVEducation: effect of temperature on solar cells"
    url: https://www.pveducation.org/pvcdrom/solar-cell-operation/effect-of-temperature
  - title: "PVEducation: bypass diodes"
    url: https://www.pveducation.org/pvcdrom/modules-and-arrays/bypass-diodes
keyPoints:
  - "Light frees electrons in silicon, and a built-in electric field pushes them one way."
  - "Silicon cannot use photons that are too weak, and it wastes the extra energy of strong ones."
  - "A hot or partly shaded panel gives less than the figure on its label."
faq:
  - q: "Do solar panels work on cloudy days?"
    a: "Yes, with less output. A cell makes current from the light that reaches it, so dimmer light frees fewer electrons."
  - q: "Do solar panels need heat from the sun?"
    a: "No. They use light. Heat works against a silicon cell, which loses about 0.4% to 0.5% of its power for each degree Celsius it warms up."
  - q: "Why do solar panels need an inverter?"
    a: "A panel produces direct current, which flows one way. The electrical grid uses alternating current, so an inverter converts one into the other."
  - q: "How efficient are solar panels?"
    a: "Silicon modules from the largest manufacturers averaged 23.3% in the year to September 2026, according to Fraunhofer ISE, with a range from 22.0% to 25.5%."
---

A solar panel has no turbine, no fuel and nothing that moves. Light lands on a dark sheet of silicon, and current comes out of two wires.

The short answer: light knocks electrons loose inside the silicon, and an electric field built into the material pushes them all the same way. Connect the front and the back of the cell to a circuit, and those electrons travel around it, doing work on the way.

Silicon wafers are the usual material. According to Fraunhofer ISE, a German research institute, they made up about 98% of solar module production in 2025.

## Light arrives in packets

Light delivers its energy in packets called **photons**. The shorter the wavelength, the more energy each one carries. A blue photon carries more than a red one.

In silicon, most electrons are held in bonds between atoms. Freeing one takes a minimum amount of energy, called the **band gap**. For silicon it is about 1.12 electron volts (eV), a unit sized for single electrons.

This gives three cases:

- A photon with less energy than the gap mostly passes through the silicon.
- A photon with just enough energy frees an electron.
- A photon with more than enough also frees one electron, and the surplus quickly turns into heat.

A freed electron leaves an empty place behind, called a **hole**. A neighboring electron can move into it, so the hole travels too, much like a positive charge.

## The junction gives the electrons a direction

Freeing electrons is not enough. Left alone, an electron soon drops back into a hole, and its energy is lost.

The solution is to treat the silicon so that two layers differ. Tiny amounts of other elements are added. One side, called **n-type**, gets spare electrons. The other, **p-type**, gets spare holes. Where they meet is the **p-n junction**.

When the two sides first touch, some electrons drift into the p side and some holes into the n side. They leave behind atoms with a fixed electric charge: positive on one side, negative on the other. Between them sits a permanent electric field.

That field works like a slide at the edge of a pool. A freed carrier that wanders up to it is swept across, electrons one way and holes the other, and it cannot easily climb back. The comparison stops there: nothing in the cell falls by gravity, and light has to keep supplying new carriers.

Metal contacts on the front and back collect the charge. The front contact is a pattern of thin lines, because solid metal would block the light.

## Why one panel wastes so much light

The band gap sets a hard trade. You can find where silicon stops absorbing with one division:

**Photon energy in eV = 1.24 ÷ wavelength in micrometers**

Set the energy to 1.12 eV and the wavelength is 1.24 ÷ 1.12 = 1.11 micrometers. That is in the infrared. Light with longer wavelengths cannot free electrons in the usual way.

Now take three colors and see how much of each photon silicon can keep, at most:

| Light | Wavelength | Photon energy | Share above the gap that becomes heat |
| --- | --- | --- | --- |
| Blue | 0.45 µm | 2.76 eV | 59% |
| Red | 0.70 µm | 1.77 eV | 37% |
| Infrared | 1.50 µm | 0.83 eV | Not applicable: it passes through |

For blue light, the calculation is 1 − 1.12 ÷ 2.76 = 0.59. More than half of that photon's energy is gone before any wire is involved. The cell has further losses too: reflection off its surface, shade from the metal lines and electrons that drop back before reaching the junction.

The best laboratory cell made on a single-crystal silicon wafer reached 28.1%, according to the Fraunhofer report. One way past silicon's trade-off is to stack two materials with different band gaps, so each handles part of the spectrum. A laboratory cell pairing perovskite with silicon reached 35.2%.

## From one cell to a roof

One silicon cell gives only about 0.6 volts. A panel, also called a **module**, therefore connects many cells in series, like batteries placed end to end, so their voltages add up.

What leaves the panel is **direct current**, which flows in one direction. Homes and grids use **alternating current**, which keeps reversing. An **inverter** converts one into the other.

Some systems use one inverter for a whole row of panels. Others fit a small **microinverter** to each panel. According to the US Department of Energy, shade or damage on one panel then does not affect the power drawn from the others.

The grid takes what the home does not use, or a battery can keep it for the evening, as in [grid batteries that store power for later](/energy/how-grid-batteries-work/).

## What the label watts really mean

Panels are rated in a test: light of 1,000 watts per square meter and a cell temperature of 25 °C. Here is an example panel of 2 square meters with the 23.3% average efficiency that Fraunhofer reports:

1. Light arriving: 2 × 1,000 = 2,000 watts.
2. Electric power in the test: 2,000 × 0.233 = 466 watts.
3. Now let the cells warm to 60 °C on a sunny roof, 35 degrees above the test.
4. At 0.4% lost per degree, the panel loses 35 × 0.4 = 14% and gives about 401 watts.
5. At 0.5% per degree, it loses 17.5% and gives about 384 watts.

The 2 square meters and the 60 °C are only example values. The loss per degree is the general figure for silicon, and a particular panel may differ. Air moving behind the panel helps it stay cooler.

## Shade does more than dim one spot

Cells in series share one current. If a leaf covers one cell, that cell limits the whole chain. Worse, the other cells can force current through it, so it heats up and can be damaged.

The fix is a **bypass diode**, a one-way electrical valve. It sits across a group of cells and stays idle in normal use. When a cell in the group is shaded, the diode opens a detour around the group. The panel loses that group's voltage but avoids a hot spot.

This is why a small shadow from a chimney or a branch can matter more than its size suggests.

## Where solar panels fall short

A panel makes nothing at night and less under clouds. Its output also changes with the angle of the sun. A power system has to fill those gaps with storage, other generators or connections to other regions.

Some solar plants take a different route and use sunlight as heat. A [molten salt solar plant](/energy/molten-salt-solar-plant-china/) stores that heat and makes power after dark. Large fields of panels raise their own construction questions, such as [building a solar farm on a coal ash dump](/energy/solar-farm-on-coal-ash-dump/).

To see the principle at home, find a small calculator or garden light with a solar cell. Cover part of the cell with your finger and watch what changes. On a calculator in dim light, the display may fade. You are cutting off the photons that keep the electrons moving.
