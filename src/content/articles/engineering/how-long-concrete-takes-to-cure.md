---
title: "How Long Does Concrete Take to Cure? 7 vs 28 Days"
description: "Why concrete needs water to get strong, how much strength it has after 3, 7 and 28 days, and how cold or heat changes the schedule."
topic: civil-engineering
pubDate: 2026-12-31T16:09:52Z
guide: true
image:
  src: ../../../assets/illustrations/articles/how-long-concrete-takes-to-cure.webp
  alt: "A fresh concrete slab curing under a wet cover and sprinkler, cut open to show its layers and a red test cylinder"
sources:
  - title: "NRMCA: CIP 11, curing in-place concrete"
    url: https://www.nrmca.org/wp-content/uploads/2021/01/11pr.pdf
  - title: "NRMCA: CIP 27, cold weather concreting"
    url: https://www.nrmca.org/wp-content/uploads/2021/01/27pr.pdf
  - title: "NRMCA: CIP 35, testing compressive strength of concrete"
    url: https://www.nrmca.org/wp-content/uploads/2021/01/35pr.pdf
  - title: "NRMCA: CIP 39, maturity methods to estimate concrete strength"
    url: https://www.nrmca.org/wp-content/uploads/2021/01/39pr.pdf
  - title: "NRMCA: CIP 12, hot weather concreting"
    url: https://www.nrmca.org/wp-content/uploads/2021/01/12pr.pdf
  - title: "FHWA: Maturity testing for concrete pavement applications"
    url: https://www.fhwa.dot.gov/pavement/pccp/pubs/06004/06004.pdf
  - title: "Washington State DOT: PGSuper time-dependent material models (ACI 209R-92)"
    url: https://www.wsdot.wa.gov/eesc/bridge/software/Documentation/PGSuper/9.0/tg_time_dependent_material_models.html
keyPoints:
  - "Concrete gains strength through a chemical reaction with water, not by drying out."
  - "Curing usually lasts 3 to 7 days, while specified strength is usually checked at 28 days."
  - "Cold slows the reaction, and heat speeds it early but can lower the later strength."
faq:
  - q: "Is concrete fully cured after 28 days?"
    a: "No. 28 days is the usual age for checking the specified strength. Hydration can continue while water is available, and the standard model for moist-cured concrete shows about 11% more strength at 90 days than at 28."
  - q: "What is the difference between setting and curing?"
    a: "Setting is when the fresh mix stops behaving like a soft paste and turns solid. Curing is keeping it moist and at a suitable temperature, before and after that point, so it can keep gaining strength."
  - q: "Should you water new concrete?"
    a: "Keeping it moist helps, using fogging, sprinklers or wet covers, but not when freezing is expected. Do not sprinkle water on a slab to make finishing easier, and do not let it alternate between wet and dry."
---

A new slab can look pale, dry and finished the day after it is poured. Inside, the job has barely started. Under one standard engineering estimate, moist-cured concrete made with ordinary cement has about 20% of its 28-day strength after one day and about 70% after seven.

So there are two answers. **Curing**, the care that keeps the concrete moist and warm enough, should typically last 3 to 7 days. **Specified strength**, the value the engineer designed with, is in most cases checked at 28 days.

## Concrete does not harden by drying

Concrete is a mix of cement, water, sand and stone. The cement reacts with the water in a process called **hydration**. That reaction builds the solid that binds everything together, and it gives off heat.

This is the most common mistake: thinking that concrete gets strong as it dries. If the water leaves too soon, the reaction cannot go on. According to the National Ready Mixed Concrete Association (NRMCA), concrete in a dry environment can lose as much as 50% of its potential strength compared with moist-cured concrete.

The surface suffers first. Poor curing leaves it less resistant to wear and more likely to craze, dust and scale.

## Strength at 1, 3, 7, 28 and 90 days

The model below comes from a report of the American Concrete Institute, ACI 209R-92. It describes moist-cured concrete made with Type I, the general-purpose portland cement. The table applies it to an example concrete with a 28-day strength of 4,000 psi, about 28 MPa. You can switch between those units with the [unit converter](/guide/unit-converter/).

| Age | Share of 28-day strength | Example concrete |
| --- | --- | --- |
| 1 day | 21% | about 820 psi |
| 3 days | 46% | about 1,830 psi |
| 7 days | 70% | about 2,820 psi |
| 28 days | 101% | about 4,030 psi |
| 90 days | 112% | about 4,470 psi |

The formula is short: strength at age t, divided by strength at 28 days, equals t / (4 + 0.85 × t), with t in days. For seven days, that is 7 / (4 + 5.95) = 0.70. The result at 28 days is slightly over 100% only because the constants are rounded.

Treat these as estimates. Other cements and mixes follow different curves, and curing that is too dry or too cold puts the real slab below them.

## Why the test is at 28 days

Strength is measured by crushing concrete cylinders in a machine. The cylinders for acceptance are cured in a standard way, so that they judge the mix, not the weather on site. Typical strengths run from 2,500 psi (17 MPa) for residential concrete to 4,000 psi (28 MPa) and higher in commercial structures.

Tests at 3 or 7 days help spot problems early. They are not a reason to reject concrete whose requirement is set at 28 days.

The 28-day number matters because designers size members with it, such as the concrete towers that take the compression in [cable-stayed bridges](/engineering/how-cable-stayed-bridges-work/).

## How cold and heat change the schedule

Temperature controls the speed of hydration. Cold concrete sets and gains strength slowly. As a rule of thumb, a drop of 20°F (10°C) roughly doubles the setting time.

Freezing is the serious danger. Fresh concrete freezes below about 25°F (-4°C), and frozen concrete can lose more than half of its potential strength. NRMCA advises:

- Protect it from freezing until it reaches 500 psi (3.5 MPa), about two days after placing.
- Protect it from repeated freezing and thawing until it reaches 3,500 psi (24 MPa).
- Keep the placed concrete above 50°F (10°C) while curing.
- Do not let it cool faster than 5°F (3°C) per hour in the first 24 hours.

Heat has the opposite trap. Early strength comes fast, but concrete cured hot at first can end up weaker than the same concrete cured near 70°F (20°C). Sun, wind and low humidity also pull water from the surface and can cause early cracks.

## A way to count days that includes temperature

Engineers can combine time and temperature in one number, called **maturity**. In its simplest form, the Nurse-Saul method, you add up the temperature above a starting point, multiplied by time:

**Maturity = sum of (concrete temperature - datum temperature) × time**

The datum is the temperature at which strength gain is taken to stop. A value of -10°C is commonly used, according to the Federal Highway Administration (FHWA).

Here is an example. A slab stays at 20°C for seven days, so its maturity is (20 + 10) × 7 = 210 degree-days. How long would the same concrete need at other temperatures?

| Concrete temperature | Days to reach 210 degree-days |
| --- | --- |
| 5°C | 14 |
| 10°C | 10.5 |
| 20°C | 7 |
| 30°C | 5.25 |

The choice of datum matters. NRMCA suggests 0°C for Type I cement between 0 and 40°C. With that datum, the same slab has 140 degree-days, and at 10°C it needs 14 days instead of 10.5.

On real projects, the method needs more than a formula. A lab first tests the exact mix to link maturity to strength. Sensors in the structure then record its temperature. A new mix needs a new curve, and the method cannot detect extra water added on site. It also assumes the concrete stays moist enough to keep reacting.

## How to keep a slab curing

NRMCA describes two families of methods:

1. **Add water.** Fog or sprinkle continuously, pond water on the surface, or cover it with burlap or cotton mats that stay wet.
2. **Keep the water in.** Cover it with plastic sheets or curing paper, or spray a curing compound that forms a film.

When freezing is expected, use the second family with insulation, not wet curing. At the end, let the slab dry gradually.

## So when can you use it?

Curing time and loading time are different questions. A slab can finish its curing period and still be short of the strength a heavy load needs. The pages cited here give no single day for walking or driving on a home slab, so ask the contractor or producer, who know the mix, the thickness and the weather.

Road builders answer it by measuring. FHWA advises that fast-track pavements be opened to traffic based on the actual strength in place, not on a curing time. The calendar is a guess about temperature and moisture. A test or a maturity sensor checks it.
