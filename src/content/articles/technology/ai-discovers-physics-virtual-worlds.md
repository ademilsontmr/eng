---
title: "Can AI Discover New Physics? 22 Fake Universes Put It to the Test"
description: "Researchers invented worlds with unfamiliar laws and asked AI to work them out. The best model solved 73%, but hidden matter beat it."
topic: artificial-intelligence
pubDate: 2026-12-27T22:37:00Z
news: true
science: true
image:
  src: ../../../assets/illustrations/articles/ai-discovers-physics-virtual-worlds.webp
  alt: "An AI chip above 22 small worlds with different orbits, one of which has a hidden red mass"
sources:
  - title: "arXiv: the DiscoverPhysics paper"
    url: https://arxiv.org/abs/2605.26087
  - title: "SciTechDaily: coverage and interviews"
    url: https://scitechdaily.com/scientists-created-22-virtual-universes-to-test-ais-scientific-abilities/
keyPoints:
  - "DiscoverPhysics tests whether AI can work out unfamiliar laws in 22 simulated worlds."
  - "The strongest model passed 73% of them."
  - "All models struggled when the cause was hidden, such as invisible matter."
faq:
  - q: "Did the AI discover a real law of physics?"
    a: "No. It identified rules that researchers had built into simulations. The aim was to measure scientific reasoning, not to find new facts about nature."
  - q: "How many worlds does 73% represent?"
    a: "The benchmark has 22 worlds, so 73% corresponds to 16 of them."
  - q: "What is a benchmark?"
    a: "It is a standard set of tasks used to compare systems under the same conditions. A good score shows ability on those tasks and does not guarantee the same result elsewhere."
---

Ask a chatbot how gravity works and it will answer well. That proves little, because it has read the textbook. A better test is to change the law of gravity and see whether the AI notices.

That is the idea behind DiscoverPhysics, a benchmark from researchers at institutions including the Flatiron Institute, New York University and Princeton.

## Rules nobody has written down

The team built 22 simulated worlds. In some, gravity fades with distance in an unusual way. In others, forces change over time, several kinds of particles follow different laws, or invisible matter pulls on everything.

An AI agent gets no hints. It has to work as a scientist would:

1. Propose an experiment, such as placing particles in chosen positions.
2. Study the raw data on how they move.
3. Revise its idea and try again.
4. Submit an explanation in words and a program that predicts the motion.

Both parts are graded, and that turns out to matter. The authors found that a model can predict motion accurately while explaining it badly. A good fit is not the same as understanding.

## The scores

In the first round, the best model, Claude Opus 4.7, solved half of the worlds. GPT-5.5 solved eight of the 22. Updated results presented in December show a clear improvement: the strongest model, Claude Fable 5, passed 73%. Models with openly available weights were well behind the commercial ones.

What still defeats them is hidden structure. When the explanation is something that cannot be seen directly, such as dark matter or an extra dimension, even the strongest agent consistently fails.

## The familiar mistake

Weaker models often showed a very human flaw. They chose experiments likely to confirm what they already believed, and held on to the idea when the data disagreed.

Stronger ones asked a better question: *what result would prove me wrong?* Then they ran that experiment.

This is good advice well beyond physics. An engineer looking for a fault learns more from a test that could rule out the favorite theory than from one that can only support it.

## What an experiment looks like

Take the simplest question: how does gravity weaken with distance? In our universe, it follows an inverse square. Move twice as far away and the pull drops to a quarter.

An agent could place two particles one unit apart, measure how fast they approach, then repeat the test at two units. If the pull falls to a quarter, the familiar law holds. If it falls only to a half, the law in this world is different.

Now add a complication. Suppose the pull is right in one direction and too strong in another. No formula for the two visible particles will fit. The better explanation is that something unseen is pulling as well.

That second step is much harder. The agent has to stop adjusting its formula and question the list of objects it started with. It is also how astronomers came to propose dark matter, after galaxies turned out to rotate too fast for the matter they could see.

## Why invented worlds make a fair test

A model trained on much of the internet has seen most published physics problems, often with the answers. Good results on them may reflect memory. A law that exists only inside a new simulator cannot have been memorized.

The benchmark will not stay new forever. Once its worlds have been discussed online, future models may learn from those discussions, so tests of this kind have to be renewed.

## How far to trust the result

- The worlds are simplified simulations. Real data is noisy and incomplete.
- The explanations are graded by another AI, following rules written by experts.
- One of the project's leaders, Pavel Izmailov, is also a researcher at Anthropic, which makes the top-scoring models.

The team hopes such systems could one day help astronomers decide what to observe next. For now, the benchmark's most useful product may be its list of failures, because it shows exactly where the reasoning stops.
