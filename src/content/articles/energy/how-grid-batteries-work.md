---
title: "How Grid Batteries Store Power for Later"
description: "Grid batteries charge when power is plentiful and discharge when it is scarce. See what is inside, what megawatt-hours mean and how much energy is lost."
topic: batteries-storage
pubDate: 2026-12-27T23:55:00Z
guide: true
image:
  src: ../../../assets/illustrations/topics/batteries-storage.webp
  alt: "Rows of battery containers beside a transformer, one of them open to show its racks, with a single module in red"
sources:
  - title: "US Energy Information Administration: battery storage capacity, August 2026"
    url: https://www.eia.gov/todayinenergy/detail.php?id=67925
  - title: "US Energy Information Administration: planned capacity for 2026"
    url: https://www.eia.gov/todayinenergy/detail.php?id=67205
  - title: "US Energy Information Administration: round-trip efficiency of storage"
    url: https://www.eia.gov/todayinenergy/detail.php?id=46756
  - title: "US Energy Information Administration: energy storage explained"
    url: https://www.eia.gov/energyexplained/electricity/energy-storage-for-electricity-generation.php
  - title: "Wikipedia: battery energy storage system"
    url: https://en.wikipedia.org/wiki/Battery_energy_storage_system
  - title: "Wikipedia: lithium iron phosphate battery"
    url: https://en.wikipedia.org/wiki/Lithium_iron_phosphate_battery
keyPoints:
  - "A grid battery makes no electricity. It moves energy from one hour to another."
  - "Megawatts tell you how fast it can deliver. Megawatt-hours tell you how much it holds."
  - "About a fifth of the energy is lost between charging and discharging."
faq:
  - q: "How long can a grid battery supply power?"
    a: "Most are designed to run at full power for one to four hours. At half power, the same battery lasts about twice as long."
  - q: "What is the difference between MW and MWh?"
    a: "A megawatt measures power, the rate of delivery. A megawatt-hour measures energy, the amount delivered. A battery of 100 MW and 400 MWh can give 100 MW for four hours."
  - q: "Can batteries replace power plants?"
    a: "They can replace plants that run for only a few hours a day. They cannot replace generation itself, because every unit of energy they deliver was made somewhere else first."
---

On a sunny spring day, a grid may have more solar power at noon than anyone needs. At seven in the evening, the sun is gone and every kitchen is busy. The energy was there. It just came at the wrong time.

A **grid battery** fixes the timing. It charges when power is plentiful and gives it back when power is scarce.

## Two numbers describe every battery

People often mix up two units, and the difference matters.

- **Megawatts (MW)** measure power. This is how fast energy can come out.
- **Megawatt-hours (MWh)** measure energy. This is how much there is in total.

Think of a water tank. Megawatts are the width of the tap, and megawatt-hours are the size of the tank. Divide one by the other and you get time:

**400 MWh ÷ 100 MW = 4 hours**

So "a 100 MW battery" is only half a description. Always ask for the second number. Most grid batteries are built to run at full power for one to four hours.

## What is inside the containers

From outside, a storage plant looks like a parking lot full of shipping containers. Inside, there are layers.

1. **Cells.** Each one stores energy by moving lithium ions between two electrodes.
2. **Modules and racks.** Thousands of cells are joined to reach a useful voltage.
3. **A battery management system.** It watches the voltage and temperature of the cells and disconnects a group that misbehaves.
4. **Cooling.** Cells age faster when they are hot, so fans or liquid keep them at a steady temperature.
5. **Inverters.** Batteries work with [direct current](/guide/glossary/#direct-current-dc), while the grid uses alternating current. Inverters convert between the two, in both directions.
6. **A transformer.** It raises the voltage to match the power line.

## Why many use iron instead of nickel

Many large batteries now use a chemistry called **lithium iron phosphate**, or LFP. It holds less energy per kilogram than the nickel-based cells found in many long-range cars. In a car, that is a real disadvantage. In a field, nobody minds a heavier container.

In exchange, LFP needs no nickel or cobalt, which are expensive. It is more stable when hot. It also lasts longer: more than 3,000 full cycles in most conditions, against roughly 1,000 to 2,300 for nickel-based cells. At one cycle a day, 3,000 cycles is a little over eight years.

## The energy you do not get back

No storage is perfect. Some energy turns into heat in the cells, in the inverters and in the cooling system. The share that comes back is called **round-trip efficiency**. The US Energy Information Administration measured an average of 82% for large American batteries in 2019. Plants that pump water uphill and let it run back down reached 79%.

Take a battery that must deliver 400 MWh:

1. Energy needed to charge it: 400 ÷ 0.82 = 488 MWh.
2. Energy lost: 88 MWh.

Is that worth it? Suppose power costs $20 per MWh at noon and $80 in the evening. These prices are only an example.

1. Charging costs 488 × $20 = $9,760.
2. Selling brings 400 × $80 = $32,000.
3. The difference is $22,240 for one day, before the cost of the plant.

Now imagine that the evening price is $24. The sale brings $9,600, less than the charge cost. The battery should stay idle that day. Price differences, not prices, pay for storage.

## The other job: seconds, not hours

A grid must keep supply and demand equal at every moment. If a large plant suddenly fails, the frequency of the whole grid begins to drop. Something has to react at once.

A steam plant needs time to push more steam through its turbine. A battery has no heavy parts to speed up, only electronics. It is the fastest source that grid operators can call on, and it can also absorb power when there is too much. Among American batteries in 2021, steadying the frequency was the most commonly reported use.

## How fast it is growing

The United States had 43.6 gigawatts of large batteries at the end of 2025. Six months later, it had nearly 52. Developers planned to add 24 gigawatts during 2026, with a little over half of that in Texas. Over the last three years, capacity grew by about 70% a year on average.

Batteries are often built next to solar farms, since both can share the same connection to the grid. If you wonder how other plants keep solar energy for the night, see [how a molten salt solar plant works](/energy/molten-salt-solar-plant-china/). It stores heat instead of electricity.

## What can go wrong

The main danger is **thermal runaway**. A damaged or overheated cell warms up, the heat speeds up the reactions inside, and those reactions make more heat. If it spreads to neighboring cells, the fire is hard to stop. In January 2025, a serious fire hit the storage plant at Moss Landing, in California.

Designers respond with distance between containers, sensors, ways for gas to escape and chemistries that tolerate heat better. LFP lowers the risk, but does not remove it.

Batteries also fade. Each cycle takes away a little capacity, so owners add new modules over the years or begin with more than they need.

## What batteries cannot do yet

Four hours covers an evening. It does not cover a week without wind, or a winter with little sun. Storing energy for days needs a much larger tank at a much lower price, and lithium cells are too expensive to sit full and unused for months. Pumped water, heat, hydrogen and new battery types are all candidates for that job.

So when you read about a new storage plant, check three things: its megawatts, its megawatt-hours and what it is there to do. Those three answers tell you more than any headline.
