---
title: "SK hynix Starts Making HBM4E Memory for AI Chips"
description: "The first HBM4E stacks hold 32 GB and run above 16 Gbps per pin. Here is what that means for bandwidth, power and AI accelerators."
topic: semiconductors
pubDate: 2026-12-27T22:48:00Z
sources:
  - title: "SK hynix: announcement of HBM4E mass production"
    url: https://news.skhynix.com/en/mass-production-hbm4e/
  - title: "Interesting Engineering: coverage of the launch"
    url: https://interestingengineering.com/ai-robotics/south-korean-firm-makes-32gb-memory-chips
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

## What is still unknown

Mass production does not mean that finished systems are about to ship. SK hynix describes this output as production-grade units that customers can use for qualification, the testing that comes before a part is approved for a product. It has not named those customers, published yields or given shipment volumes.

The next thing to watch is therefore not another speed figure. It is which accelerators adopt the memory, and when.
