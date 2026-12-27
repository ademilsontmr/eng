---
title: "Can AI Discover New Physics? 22 Fake Universes Put It to the Test"
description: "Researchers invented worlds with unfamiliar laws and asked AI to work them out. The best model solved 73%, but hidden matter beat it."
topic: artificial-intelligence
pubDate: 2026-12-27T22:37:00Z
sources:
  - title: "arXiv: the DiscoverPhysics paper"
    url: https://arxiv.org/abs/2605.26087
  - title: "SciTechDaily: coverage and interviews"
    url: https://scitechdaily.com/scientists-created-22-virtual-universes-to-test-ais-scientific-abilities/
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

## How far to trust the result

- The worlds are simplified simulations. Real data is noisy and incomplete.
- The explanations are graded by another AI, following rules written by experts.
- One of the project's leaders, Pavel Izmailov, is also a researcher at Anthropic, which makes the top-scoring models.

The team hopes such systems could one day help astronomers decide what to observe next. For now, the benchmark's most useful product may be its list of failures, because it shows exactly where the reasoning stops.
