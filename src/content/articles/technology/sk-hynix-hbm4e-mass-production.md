---
title: "SK hynix Starts Making HBM4E Memory for AI Chips"
description: "The first HBM4E stacks hold 32 GB and run above 16 Gbps per pin. Here is what that means for bandwidth, power and AI accelerators."
topic: semiconductors
pubDate: 2026-12-27T22:48:00Z
news: true
image:
  src: ../../../assets/illustrations/articles/sk-hynix-hbm4e-mass-production.webp
  alt: "Memory stacks around a processor, one of them opened to show its eight layers with one in red"
sources:
  - title: "SK hynix: announcement of HBM4E mass production"
    url: https://news.skhynix.com/en/mass-production-hbm4e/
  - title: "Interesting Engineering: coverage of the launch"
    url: https://interestingengineering.com/ai-robotics/south-korean-firm-makes-32gb-memory-chips
keyPoints:
  - "SK hynix has started mass production of an 8-layer, 32 GB HBM4E stack."
  - "It claims more than 16 Gbps per pin and over 20% better efficiency than HBM4."
  - "The parts now go to customers for qualification, so finished products come later."
faq:
  - q: "What does HBM stand for?"
    a: "High-bandwidth memory. It is DRAM stacked vertically and connected to the processor through a very wide interface over a very short distance."
  - q: "Can I use HBM in a home computer?"
    a: "Not as an upgrade. HBM is built into the same package as the processor. Home computers normally use memory modules or chips on the board, which cost less."
  - q: "What is the difference between HBM4 and HBM4E?"
    a: "HBM4E is an extended version of HBM4. In this case, SK hynix claims a higher speed per pin and more than 20% better power efficiency than its HBM4."
---

The fastest AI processors spend part of their time waiting. They can multiply numbers more quickly than ordinary memory can deliver them. On December 27, SK hynix said it had begun mass production of a memory built to shorten that wait: HBM4E, the next step in high-bandwidth memory.

## What is in the stack

The first version to reach production stacks eight DRAM dies. Each die stores 32 gigabits, so the arithmetic is simple: 8 × 32 Gb = 256 Gb, or 32 gigabytes per stack.

Below the memory sits a base die, a logic chip that passes data between the stack and the processor. SK hynix makes the DRAM on its sixth-generation 10-nanometer-class process and uses a 12-nanometer process for the base die. A liquid material is then injected between the layers and cured to protect the connections.

The company claims two gains:

- **Speed:** more than 16 gigabits per second on each data pin
- **Efficiency:** over 20% better power efficiency than HBM4

Both figures come from the manufacturer. Independent measurements are not available yet.

## How much bandwidth is that?

A single pin at 16 Gbps is not remarkable. The strength of HBM is the number of pins working side by side. The HBM4 standard uses an interface 2,048 bits wide. If HBM4E keeps that width, one stack could move:

**16 Gb/s × 2,048 ÷ 8 = 4,096 GB/s**

That is roughly 4 terabytes every second from a single stack, and an accelerator normally carries several.

Such a wide connection only works over very short distances. That is why HBM sits in the same package as the processor instead of on a separate module across the board.

## Why the smaller stack came first

A taller, 12-layer version with 48 GB already exists. SK hynix began sending samples to customers in June. Yet the 8-layer part went into production first, because the company says demand moved toward it.

There is a plausible engineering logic to that. A processor with many smaller stacks gets more total bandwidth for the same memory capacity than one with a few tall stacks. Shorter stacks also have fewer layers to bond and less silicon for heat to cross.

## Few tall stacks or many short ones?

A simple comparison shows the trade-off. Suppose a processor needs 384 GB of memory, and each stack delivers about 4.1 TB/s:

| Option | Stacks | Total bandwidth |
| --- | --- | --- |
| 32 GB, 8 layers | 12 | about 49 TB/s |
| 48 GB, 12 layers | 8 | about 33 TB/s |

The capacity is the same, but the shorter stacks give 50% more bandwidth. The cost is space. Twelve stacks need more room beside the processor, and a larger package is harder to make.

## Why AI is so hungry for bandwidth

A large language model keeps its learned values in memory. To produce each new piece of text, the processor has to read a large part of them again.

Take 32 GB of such values in one stack. At 4,096 GB/s, reading them all takes about 8 milliseconds. That sets a ceiling of roughly 125 passes a second, however fast the processor is. Double the bandwidth and the ceiling doubles as well.

This is also why efficiency matters. Moving data uses energy, and an accelerator that moves terabytes every second spends a meaningful share of its power just on that. A saving of 20% per bit leaves more of the budget for calculation.

## What is still unknown

Mass production does not mean that finished systems are about to ship. SK hynix describes this output as production-grade units that customers can use for qualification, the testing that comes before a part is approved for a product. It has not named those customers, published yields or given shipment volumes.

The next thing to watch is therefore not another speed figure. It is which accelerators adopt the memory, and when.
