---
title: "LFP vs NMC Batteries: Which One Should You Choose?"
description: "LFP is cheaper and lasts more cycles. NMC packs more energy into each kilogram. See the numbers behind both and which one fits your use."
topic: batteries-storage
pubDate: 2026-12-29T18:12:25Z
image:
  src: ../../../assets/illustrations/articles/lfp-vs-nmc-batteries.webp
  alt: "A balance with two batteries of equal energy: the LFP one has more cells and sinks below the NMC one"
sources:
  - title: "Sandia National Laboratories: degradation of commercial lithium-ion cells by chemistry (2020)"
    url: https://www.osti.gov/servlets/purl/1650174
  - title: "US Department of Energy, OSTI: thermal stability of lithium-ion cells by cathode chemistry"
    url: https://www.osti.gov/biblio/1559489-multi-scale-thermal-stability-study-commercial-lithium-ion-batteries-function-cathode-chemistry-state-charge
  - title: "Nature Communications: the future of lithium-based batteries (Frith, Lacey and Ulissi, 2023)"
    url: https://www.nature.com/articles/s41467-023-35933-2
  - title: "BloombergNEF: lithium-ion battery pack prices, 2025 survey"
    url: https://about.bnef.com/insights/clean-energy/lithium-ion-battery-pack-prices/
  - title: "University of Michigan: state of charge estimation in battery strings"
    url: https://websites.umich.edu/~annastef/papers/stateofchargebatterystrings.pdf
  - title: "arXiv: state of charge estimation in lithium iron phosphate batteries (2025 preprint)"
    url: https://arxiv.org/html/2510.22813v1
keyPoints:
  - "NMC stores more energy in each kilogram, so it suits cases where space and weight are tight."
  - "LFP costs less per kilowatt-hour, survived more cycles in tests and tolerates heat better."
  - "A very flat voltage makes the charge level of an LFP battery hard to read."
faq:
  - q: "Is LFP a lithium-ion battery?"
    a: "Yes. LFP and NMC are both lithium-ion batteries. The names describe the material of the positive electrode: lithium iron phosphate, or a mix of nickel, manganese and cobalt."
  - q: "Should I charge an LFP battery to 100%?"
    a: "Follow the manual for your product. A full charge helps the electronics find the true charge level, but lab studies also show that batteries of any chemistry age faster when stored full."
  - q: "Can LFP batteries catch fire?"
    a: "Yes. The LFP cathode is very stable when hot, but other parts of the cell can still heat up and burn. Lower risk does not mean no risk."
  - q: "Which is better for home solar storage?"
    a: "LFP is usually the natural fit, because a battery on a wall can be heavy and may cycle every day. Compare the usable capacity, the warranty and the safety certification of the actual products."
---

You are looking at two versions of the same electric car, or two home batteries of the same size. One says **LFP**, the other **NMC**. Which should you take?

Short answer: choose **LFP** if price, long life and heat tolerance matter most, and your product is big enough for your needs. Choose **NMC** if you need the most energy in the least weight and space, as in a long-range car. Both are lithium-ion batteries. The difference is mainly the material of one electrode, the positive one, called the cathode.

## What the letters mean

**LFP** stands for lithium iron phosphate. It uses no nickel and no cobalt.

**NMC** stands for lithium nickel manganese cobalt oxide. Numbers after the letters give the recipe. NMC811 has eight parts of nickel for one of manganese and one of cobalt. More nickel means more energy and less cobalt.

| Question | LFP | NMC |
| --- | --- | --- |
| Energy per kilogram | Lower | Higher |
| Average pack price in 2025 | $81 per kWh | $128 per kWh |
| Cycle life in Sandia's test | Longer | Shorter |
| Behavior when very hot | More stable | Needs more care |
| Reading the charge level | Harder | Easier |

## Weight: where NMC wins

A review in Nature Communications gives typical figures for cells. An LFP cell stores about 160 watt-hours per kilogram. A high-nickel NMC811 cell reaches about 270 or more.

Put that into a car battery of 60 kilowatt-hours (kWh), an example size. Divide the energy by the energy per kilogram:

1. LFP: 60,000 Wh ÷ 160 = **375 kg** of cells.
2. NMC811: 60,000 Wh ÷ 270 = **222 kg** of cells.

That is about 150 kg of difference, or two adults. A complete pack weighs more, because it adds a case, cooling and wiring. The same review puts a pack built from those LFP cells at about 135 Wh per kilogram, or some 444 kg for our example.

LFP makers win part of this back with large cells mounted straight into the pack, without the usual middle step of modules. This is called **cell-to-pack**. LFP's good thermal stability is one reason it suits large cells.

## Price: where LFP wins

BloombergNEF's 2025 price survey found an average of $81 per kWh for LFP packs and $128 for NMC packs. For 60 kWh, that is $4,860 against $7,680, a gap of $2,820.

These are averages across all kinds of battery use, including cars and grid storage. They are not the price of any particular car or replacement pack. Still, they explain why cheaper versions of a product often carry LFP.

## Life: LFP lasts more cycles, with a catch

Researchers at Sandia National Laboratories cycled small commercial cells for years, under different temperatures, speeds and charge ranges. They counted **equivalent full cycles**: two half discharges make one. They followed each cell until it held 80% of its original capacity.

The LFP cells lasted 2,500 to 9,000 cycles. The NMC cells lasted 200 to 2,500. For LFP cells that had not yet reached 80%, the figure was projected from their rate of fade.

Here is the catch. The cells were not the same size. From their data sheets:

1. LFP cell: 1.1 Ah × 3.3 V = 3.6 Wh per full cycle.
2. NMC cell: 3.0 Ah × 3.6 V = 10.8 Wh per full cycle.

Each NMC cycle delivered about three times as much energy. When Sandia compared the total energy delivered over each cell's life, the gap between the chemistries became much smaller. So the answer depends on what you hold equal. Cell for cell, NMC makes up much of the difference. For two batteries with the same kilowatt-hours, LFP's extra cycles still count.

These were small cylindrical cells from one maker per chemistry, and the LFP one was rated for very high current. Your product may behave differently. The researchers also warned that results from one cell model cannot safely be stretched to others.

The test showed two more differences:

- **Depth of discharge.** NMC aged noticeably more when cycled over the whole 0 to 100% range. For LFP, the range mattered little.
- **Efficiency.** LFP returned a larger share of the charging energy in every condition. In [a grid battery](/energy/how-grid-batteries-work/) that cycles daily, that share is money.

Temperature surprised too. Between 15 and 35 °C, LFP faded faster as the room got warmer, while NMC faded more slowly. This is about aging over many cycles, not about how far a car goes on a cold morning.

## Safety: LFP has more margin

The main danger in a lithium-ion battery is **thermal runaway**: a cell heats itself faster than it can cool, and may burn.

A US national laboratory study found that the charged LFP cathode stayed stable above 500 °C. A nickel-based cathode, NCA, was much less stable, and its cells ran away most violently. NCA is a close relative of NMC, but this study did not test NMC itself.

For every chemistry studied, a fuller cell began to run away at a lower temperature. And the rest of an LFP cell can still overheat. LFP lowers the risk without removing it.

## The LFP weakness: a gauge that is hard to read

A battery has no float like a fuel tank. The electronics estimate the charge, partly from the voltage.

In LFP, the voltage barely changes over most of the range. A University of Michigan study of a charging LFP cell found the curve almost a straight, flat line from about 15% to 90%. Only near empty and near full does the voltage move sharply. In the middle, a tiny measuring error can mean a large error in the estimate. NMC has a steeper curve, which makes it easier to read.

Counting the current that goes in and out helps, but errors in that count can pile up over time. An occasional full charge gives them a clear reference point again. Carmakers and battery makers give their own advice on how often, so follow the manual. Do not leave any battery full for long without reason, since lab studies show faster fading at high charge.

## How to choose

- **Short daily trips, price first:** LFP. Check that the range still covers your longest usual day with room to spare.
- **Long highway journeys:** NMC, if the longer range is worth the price to you. Charging speed depends on the whole car, so compare charging curves and not the chemistry. See [how fast EV charging works](/energy/how-fast-ev-charging-works/).
- **Home or grid storage:** LFP in most cases. Weight hardly matters, and cycles and safety matter a lot.
- **Portable tools and small devices:** NMC where size rules, LFP where long life and robustness rule.

Then look past the label. Compare the usable kWh, the warranty in years and in energy, and what the maker says about charging. A well-managed, well-cooled pack of either chemistry can serve you better than a poor pack of the other.
