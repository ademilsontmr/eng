---
title: "AI and the Riemann Hypothesis: A Proof Checked by Software"
description: "A 17-million-line proof passed a computer check, yet no person has fully explained it. How that is possible, and what still has to happen."
topic: artificial-intelligence
pubDate: 2026-12-27T22:34:00Z
news: true
science: true
image:
  src: ../../../assets/illustrations/articles/ai-riemann-hypothesis-proof-lean.webp
  alt: "White points lined up on one straight red line, in front of pages of computer code with a check mark"
sources:
  - title: "ScienceDaily: article by Melissa Lee, from The Conversation"
    url: https://www.sciencedaily.com/releases/2026/12/261220235615.htm
  - title: "Scientific American: report on the announcement"
    url: https://www.scientificamerican.com/article/anthropic-mathematician-claims-to-prove-riemann-hypothesis-most-famous-problem-in-all-of-math/
  - title: "Wikipedia: timeline and verification"
    url: https://en.wikipedia.org/wiki/Alp%C3%B6ge%27s_proof_of_the_Riemann_hypothesis
keyPoints:
  - "A 17-million-line proof of the Riemann hypothesis passed a check by the Lean software."
  - "The organizations behind Lean stood by the result on November 21."
  - "No complete human-readable version has been published in a journal so far."
faq:
  - q: "What is the Riemann hypothesis in simple terms?"
    a: "It says that the important zeros of a certain function all lie on one line. Those zeros control how prime numbers are spread out, so the claim says that primes are distributed about as evenly as they can be."
  - q: "What is Lean?"
    a: "Lean is a programming language and proof assistant. Mathematicians write definitions and proofs in it, and a small trusted program checks that each step follows from the last."
  - q: "Did AI prove it alone?"
    a: "No. According to the reports, the mathematician Levent Alpöge guided an internal version of Anthropic's Claude model over several weeks."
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

On November 21, the organizations behind Lean and its mathematics library said the check had succeeded and that they stood behind the result. Two shorter versions followed on November 25: a compact one of 76,000 lines, and a readable one of about 300,000. In the readable version, some 177,000 lines restate results that were already known, and about 122,000 contain the new argument.

## What a formal proof looks like

A small example gives the flavor. In Lean, you can state that adding two whole numbers in either order gives the same result:

```
theorem add_swap (a b : Nat) : a + b = b + a :=
  Nat.add_comm a b
```

The first line is the claim. The second is the proof, which points to a fact already in the library. The kernel checks that the fact really has that form. Change a single symbol so that it no longer fits, and the check fails.

Scale that up by millions of lines and you have the present case. No step can be waved through as "obvious", which is why formal proofs grow so long. It is also why a person can trust the result without having followed the route.

## Why the hypothesis matters

Many theorems in number theory begin with the words "if the Riemann hypothesis is true". A confirmed proof would turn those conditional results into firm ones.

It would not break encryption. Methods such as RSA depend on how hard it is to factor large numbers in practice, and most experts already assumed that the hypothesis was true. The pressure on encryption [comes from elsewhere](/engineering-software/post-quantum-cryptography-explained/).

## Is it settled?

Nearly, but with caveats. Experts consider the proof very likely to be correct. At the time of writing, however, no complete human-readable version has been published in a journal, and at least one preprint disputes the formal version.

The mathematician Daniel Litt summed up the situation in two points: the proof is exceedingly likely to be right, and no human understands it yet.

## Why engineers should pay attention

The same method already protects things we use. Formal verification has been applied to processors, encryption libraries and operating system kernels, where a hidden mistake is costly.

The hard part has always been the labor of writing the proof. If AI can do that work while a small trusted program checks it, more software and hardware could be proven correct instead of only tested.

The caution carries over as well. The machine can guarantee that a design meets its specification. People still have to make sure the specification is the right one.
