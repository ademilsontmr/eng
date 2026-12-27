---
title: "AI and the Riemann Hypothesis: A Proof Checked by Software"
description: "A 17-million-line proof passed a computer check, yet no person has fully explained it. How that is possible, and what still has to happen."
topic: artificial-intelligence
pubDate: 2026-12-27T22:34:00Z
sources:
  - title: "ScienceDaily: article by Melissa Lee, from The Conversation"
    url: https://www.sciencedaily.com/releases/2026/12/261220235615.htm
  - title: "Scientific American: report on the announcement"
    url: https://www.scientificamerican.com/article/anthropic-mathematician-claims-to-prove-riemann-hypothesis-most-famous-problem-in-all-of-math/
  - title: "Wikipedia: timeline and verification"
    url: https://en.wikipedia.org/wiki/Alp%C3%B6ge%27s_proof_of_the_Riemann_hypothesis
---

What does it mean to prove something nobody can read? Mathematicians have been asking that since November 20, when Levent Alpöge released a proof of the Riemann hypothesis written with the help of artificial intelligence.

It fills about 17 million lines. They are not sentences. They are code.

## The question itself

Prime numbers such as 2, 3, 5 and 7 look scattered at random. In 1859, Bernhard Riemann linked their distribution to a formula now called the zeta function. He suggested that all the important points where the function equals zero lie on a single straight line.

Computers have checked trillions of those points, and every one was on the line. That is strong evidence, but not a proof. A single exception far away would be enough to break the rule.

Alpöge, a mathematician employed by the AI company Anthropic, used an internal version of its Claude model. His proof also covers a broader statement, the generalized Riemann hypothesis.

## How software can check a proof

The proof is written in Lean, a language in which every step must follow from earlier steps by strict rules. A small core program, called the kernel, checks each one. It does not judge whether an argument is elegant or convincing. It only confirms that the rules were followed.

So trust moves to two narrower questions:

1. **Is the checker sound?** Lean is widely used and its kernel is deliberately small.
2. **Does the code say what we think it says?** A flawless proof of the wrong statement proves nothing useful.

On November 21, the organizations behind Lean and its mathematics library said the check had succeeded and that they stood behind the result. A version of about 300,000 lines followed days later.

## Is it settled?

Nearly, but with caveats. Experts consider the proof very likely to be correct. At the time of writing, however, no complete human-readable version has been published in a journal, and at least one preprint disputes the formal version.

The mathematician Daniel Litt summed up the situation in two points: the proof is exceedingly likely to be right, and no human understands it yet.

## Why engineers should pay attention

The same method already protects things we use. Formal verification has been applied to processors, encryption libraries and operating system kernels, where a hidden mistake is costly.

The hard part has always been the labor of writing the proof. If AI can do that work while a small trusted program checks it, more software and hardware could be proven correct instead of only tested.

The caution carries over as well. The machine can guarantee that a design meets its specification. People still have to make sure the specification is the right one.
