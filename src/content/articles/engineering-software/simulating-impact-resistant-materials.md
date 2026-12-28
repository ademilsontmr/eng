---
title: "Testing Armor Without Firing a Shot: Simulated Impacts at NIST"
description: "NIST and the US Army simulated a tiny projectile hitting a polymer and followed the sound waves. The results matched real experiments."
topic: simulation-software
pubDate: 2026-12-27T22:44:00Z
news: true
image:
  src: ../../../assets/illustrations/articles/simulating-impact-resistant-materials.webp
  alt: "A small red projectile striking a thin sheet drawn as a computer mesh, with waves spreading from the impact"
sources:
  - title: "NIST: announcement, via EIN Presswire"
    url: https://www.einnews.com/pr_news/960314014/nist-s-nanoscale-simulations-could-help-manufacturers-develop-stronger-materials-for-aerospace-body-armor-smartphones
  - title: "Soft Matter: the research paper"
    url: https://doi.org/10.1039/d6sm00689b
  - title: "Phys.org: coverage of the study"
    url: https://phys.org/news/2026-12-nanoscale-simulations-stronger-materials-body.html
keyPoints:
  - "NIST and the US Army simulated a nanometer-scale projectile striking a polymer."
  - "Following the sound waves showed where the energy of the impact went."
  - "The simulations agreed with experiments on one polymer, so wider testing is still needed."
faq:
  - q: "Can simulation replace ballistic testing?"
    a: "Not completely. It can narrow the list of candidates. Protective equipment still has to pass physical tests, because real products contain seams, defects and wear that a small model leaves out."
  - q: "What is a polymer?"
    a: "It is a material made of very long molecules built from repeating units. Plastics, rubber and many fibers used in body armor are polymers."
  - q: "What is the difference between validation and verification?"
    a: "Verification asks whether the equations were solved correctly. Validation asks whether they were the right equations for the real situation."
---

A single ballistic test on body armor can cost a company around $5,000 and take half a day. Then the sample is destroyed, and the next idea needs another shot. Researchers at the US National Institute of Standards and Technology (NIST) want to move more of that work into a computer.

## Listening to an impact

Working with the US Army Engineer Research and Development Center, the team simulated a projectile only nanometers wide striking a thin sheet of polymer. In one case it moves at 500 meters per second, about one and a half times the speed of sound in air.

The impact sends sound waves through the sheet. As a wave passes, long polymer molecules stretch, slide and rearrange. By following both the wave and the molecules, the researchers could see where the energy went.

That matters because stopping a projectile is mainly a problem of energy. A good protective material spreads the energy widely and turns it into harmless motion and heat. A poor one lets it concentrate in one place until something breaks.

## The step that makes it useful

Any program can produce a convincing animation. The question is whether it agrees with reality.

The team compared its simulations with experiments on an impact-resistant polymer and reports that they predicted the material's performance accurately. They also linked behavior at the scale of molecules to behavior at the scale of the sample.

Engineers call this **validation**: showing that a model represents the real world well enough for its purpose. It is separate from **verification**, which checks that the equations were solved correctly. A simulation needs both before anyone should base a design on it.

## Why energy is the right thing to follow

The energy of a moving object is half its mass times the square of its speed. An 8-gram bullet at 500 meters per second carries 0.5 × 0.008 × 500², or 1,000 joules. Double the speed and it carries four times as much.

All of that has to go somewhere within a fraction of a millisecond. If a large area shares the load, each part receives little. If only a small spot takes it, the material there melts, tears or shatters.

Sound waves are the first messengers. They carry energy away from the point of impact faster than the material itself moves. Tough polymers combine that with long chains that can stretch and slip past one another.

## The gap between scales

A simulation of this kind follows individual molecules, so it can cover only a tiny piece of material for a very short time. A helmet contains vastly more molecules than any computer can follow.

Engineers bridge the gap in steps. Results from the molecular model feed a coarser one, which treats the material as a continuous block. That in turn feeds a [finite element](/guide/glossary/#fea) model of the whole part. At each step, detail is lost, and each step needs its own check against experiments.

## What it can and cannot replace

A sensible workflow would look like this:

1. Simulate many candidate materials cheaply.
2. Discard the weak ones.
3. Make and test only the most promising.

The final physical tests stay. A nanometer-scale model does not include seams, aging, manufacturing defects or a full-size bullet. NIST itself says only that simulations could *reduce* the number of real tests.

The same approach could serve anything that must survive a sudden blow, from phone screens to satellites struck by micrometeorites.

The study appeared online in the journal *Soft Matter* in September, and NIST announced it on December 2.

## What this could save

At $5,000 a shot, testing 20 candidate materials five times each would cost $500,000. If simulation removed 15 of them first, the bill would fall to $125,000. The example is ours, not NIST's, but it shows why even an imperfect filter is worth having.
