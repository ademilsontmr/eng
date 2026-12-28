---
title: "A Computer Powered by Bacteria That Grows Its Own Processors"
description: "Bacteria exploring a maze of tiny channels can test many answers at once. How a living computer works, and where its limits are."
topic: computer-hardware
pubDate: 2026-12-27T22:35:00Z
news: true
image:
  src: ../../../assets/illustrations/articles/bacteria-powered-computer.webp
  alt: "Bacteria swimming through a maze of tiny channels on a chip, with one route to an exit marked in red"
sources:
  - title: "Microsystems & Nanoengineering: the research paper"
    url: https://doi.org/10.1038/s41378-026-01341-x
  - title: "ScienceDaily: McGill University's announcement"
    url: https://www.sciencedaily.com/releases/2026/12/261218221246.htm
keyPoints:
  - "Bacteria explore a maze in which every route stands for one possible answer."
  - "Because they divide, the number of searchers grows while the device runs."
  - "It handles one type of problem at a time and is not a general computer."
faq:
  - q: "Is this a biological computer?"
    a: "Yes, in the sense that living cells carry out the search. Cameras and ordinary computers are still needed to record the paths and interpret the result."
  - q: "Could it break encryption?"
    a: "Not as demonstrated. The team mentions encryption as a possible area of use, but the study solves a classic mathematical problem and makes no claim to have broken any code."
  - q: "How is it different from a quantum computer?"
    a: "A quantum computer uses the behavior of very small physical systems to process information. This device uses many ordinary searchers at once, so it is closer to a very large parallel computer."
---

To make an ordinary computer faster, you add chips. A device developed by a team led by McGill University does something stranger. Its processors are bacteria, and they multiply while it runs.

## Turning a problem into a maze

Some problems are hard only because there are so many combinations. Suppose you have a set of numbers and want to know which of them add up to a given total. With 10 numbers there are 1,024 possible selections. With 30 there are more than a billion. Each extra number doubles the work.

The researchers drew a classic mathematical problem as a map of choices, then built the map as a network of microscopic channels. At each junction a path either splits or continues. Every route through the maze stands for one possible answer.

Bacteria swim in at one end. The exits they reach show which answers are possible. Cameras and image-analysis software record their paths.

## Why growth changes the picture

Many explorers can search a maze at the same time, but a fixed number of them soon becomes too few. Bacteria solve that by dividing. If a population doubles again and again, the number of explorers grows exponentially, just as the problem does.

Each one is extremely slow next to a silicon chip. The bet is that a huge number of slow searchers can compete with a few fast ones on the right kind of problem.

The researchers can slow or speed up division by changing the temperature, so that the channels do not become blocked.

## A tiny example

Take three numbers: 2, 5 and 9. Which totals can you make by adding some of them? There are eight possible selections, giving 0, 2, 5, 7, 9, 11, 14 and 16.

As a maze, it has three levels. At each one, a path either moves sideways by that number or goes straight on. A bacterium that turns at the first and third levels leaves at exit 11, because 2 + 9 = 11. No bacterium can ever leave at exit 10, since no selection adds up to it.

So the answer is read from the exits. If cells arrive at an exit, that total is possible. If none do after enough time, it probably is not.

## What doubling can and cannot do

Some bacteria can divide about every half hour in good conditions. At that rate, one cell becomes two, then four, and after ten hours and 20 divisions there are about a million.

A million searchers would cover every selection of 20 numbers. For 40 numbers there are about a trillion selections. That takes 20 more divisions, but also a million times more cells, all of which need food and room.

## The limits

It is worth being careful here, because exponential growth works in both directions:

- **Space.** Larger problems need larger mazes and more bacteria. Growth moves the difficulty from time to space. It does not remove it.
- **Errors.** Living cells take wrong turns, and the readout has to tolerate that.
- **Purpose.** Each maze is built for one type of problem. This is not a general computer.

The team presents it as a partner for electronic and quantum computers, not a replacement. It mentions protein structure, encryption and artificial intelligence as possible areas of use, but the study itself deals with a classic mathematical problem.

## Reading the answer

The readout is a task of its own. Cameras film the channels, and software follows the cells and rebuilds the routes they took. One cell at an unexpected exit may be an error. Hundreds of them are a result.

That makes the output a matter of statistics. The researchers must decide how many cells count as a real answer, just as an electronic circuit has to decide which voltage counts as a one.

## Why bother?

Resources. The researchers say the approach needs only a fraction of the memory and other resources of conventional machines for such problems. Even if this particular device never leaves the laboratory, it raises a good engineering question: what else already computes, if we learn how to ask it?
