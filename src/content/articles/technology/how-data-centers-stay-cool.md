---
title: "How Data Centers Stay Cool, and Why It Matters"
description: "Every watt a server uses becomes heat. Here is how data centers remove it, what PUE measures, and why AI is pushing cooling from air to liquid."
topic: cloud-data-centers
pubDate: 2026-12-27T23:30:00Z
guide: true
image:
  src: ../../../assets/illustrations/articles/how-data-centers-stay-cool.webp
  alt: "Two rows of servers with cool air entering at the front in white, hot air leaving at the back in red and a cooling unit"
sources:
  - title: "Lawrence Berkeley National Laboratory: US data center energy usage report, 2025 update"
    url: https://escholarship.org/uc/item/33m6w3x0
  - title: "Google: data center efficiency"
    url: https://datacenters.google/efficiency/
  - title: "Wikipedia: power usage effectiveness"
    url: https://en.wikipedia.org/wiki/Power_usage_effectiveness
  - title: "Wikipedia: data center"
    url: https://en.wikipedia.org/wiki/Data_center
keyPoints:
  - "Almost all the electricity that enters a server leaves it as heat."
  - "PUE compares the energy of the whole building with the energy that reaches the computers."
  - "Water carries far more heat than air, so dense AI equipment is moving to liquid cooling."
faq:
  - q: "What is a good PUE?"
    a: "The closer to 1.0, the better. The US average was about 1.45 in 2024, according to Berkeley Lab. Google reported 1.09 for its own sites in 2025."
  - q: "Do data centers use a lot of water?"
    a: "Some do. Evaporative cooling saves electricity but consumes water, while closed systems use little water and more power. The best choice depends on the climate and the local supply."
  - q: "Why not build every data center in a cold country?"
    a: "Cold air helps, and some companies do this. But distance adds delay to every request, and a site also needs power, fiber connections, workers and permission to build."
---

When you store a photo in the cloud, it does not float anywhere. It sits in a building full of computers, and that building has the same problem as a laptop on your knees. It gets hot.

Removing that heat is one of the main jobs in a data center. It decides how much equipment fits in a room, what the electricity bill looks like and, more and more, how the computers themselves are built.

## Where the heat comes from

A server does no mechanical work. It lifts nothing and moves nothing except a little air. So nearly every watt that goes in comes out as heat.

A rack is a metal cabinet about the size of a refrigerator. Suppose one uses 10 kilowatts. That is similar to running seven hair dryers at full power, day and night, inside a closet. A large hall may hold hundreds of such racks.

If the cooling stops, the temperature climbs within minutes and the machines slow down or switch themselves off to avoid damage.

## The basic path: air, water, sky

Most cooling systems move heat in stages:

1. Fans pull cool air through the front of each server.
2. The air picks up heat from the chips and leaves at the back.
3. A [heat exchanger](/guide/glossary/#heat-exchanger) passes that heat to water.
4. The water carries it outside, to a chiller, a dry cooler or a cooling tower.

An early improvement cost almost nothing. Engineers turned the racks so that the fronts face each other across a **cold aisle** and the backs face each other across a **hot aisle**. Doors and panels then keep the two from mixing. If hot air leaks back to the front, you pay to cool it twice.

## How much air does it take?

Here is a rough calculation for our 10-kilowatt rack. Let the air warm up by 12 °C as it passes through.

Air can hold about 1 kilojoule per kilogram for each degree. So the flow must be:

**10 ÷ (1 × 12) = 0.83 kilograms of air per second**

That is about 0.7 cubic meters every second, through a single cabinet.

Now try a rack for AI training that uses 100 kilowatts. It would need ten times as much air, around 7 cubic meters per second. The aisle would feel like a gale, and the fans alone would use a great deal of power.

Water does the job with much less effort. A kilogram of it holds over four times as much heat as a kilogram of air, and it takes up roughly 800 times less space. For 100 kilowatts and a rise of 10 °C, a flow of about 2.4 liters per second is enough. You could carry that in a pipe a few centimeters wide.

That is why designers are bringing liquid directly to the chips. A metal plate with tiny channels sits on the processor, and coolant flows through it.

## One number for the whole building

The industry uses a simple ratio called **power usage effectiveness**, or PUE:

**PUE = total energy of the facility ÷ energy used by the computers**

A PUE of 1.5 means that for every watt of computing, another half watt goes to cooling, power conversion, lights and so on. A perfect score would be 1.0.

According to Berkeley Lab, the US average improved from 1.55 in 2018 to 1.45 in 2024. Take a site with 10 megawatts of computers. At 1.45, it draws 14.5 megawatts in total. At 1.1, it draws 11. The difference, 3.5 megawatts, adds up to more than 30,000 megawatt-hours in a year.

PUE has blind spots, however. It says nothing about whether the computers are doing useful work. If you switch off idle servers, total energy falls, but PUE can get *worse*, because the cooling and lighting are now spread over less computing. It ignores water as well. Use it to follow one building over time, and be careful when you compare two.

## Do rooms have to be cold?

Not as cold as people imagine. Old computer rooms felt like refrigerators. ASHRAE, an engineering society that publishes guidance on this, recommends air between 18 and 27 °C at the server inlet. Running near the top of that range lets a site use outside air for more of the year, with the chillers off.

## The bigger picture

Berkeley Lab estimates that US data centers used 192 terawatt-hours in 2024, or 4.7% of the country's electricity. Its main forecast for 2030 is 649 terawatt-hours, about 11.8%. The authors stress that the range is wide, from 521 to 843, because nobody knows exactly how fast AI will grow.

Cooling will not decide that number on its own, since the computers use most of the power. But it is the part that building engineers control. It also offers a second chance: heat that leaves a data center as warm water can heat homes nearby, if there are pipes to carry it.

## What to remember

A data center is a machine that turns electricity into answers and heat. The answers leave through a cable. The heat needs a path as carefully designed as any other part of the building, and as chips grow denser, that path is changing from air to water.
