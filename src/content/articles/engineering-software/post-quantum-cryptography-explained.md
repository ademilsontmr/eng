---
title: "Post-Quantum Cryptography: Why the Rush to Replace Encryption?"
description: "The NSA wants national security systems to switch faster. What post-quantum cryptography is, what changed in December, and what to do."
topic: cybersecurity
pubDate: 2026-12-27T22:42:00Z
guide: true
image:
  src: ../../../assets/illustrations/articles/post-quantum-cryptography-explained.webp
  alt: "An open gray padlock being replaced by a closed red one, with a translucent quantum computer behind them"
sources:
  - title: "NSA: press release of December 2, 2026"
    url: https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/
  - title: "The Hacker News: the two statements and the reaction"
    url: https://thehackernews.com/2026/12/nsa-urges-immediate-post-quantum.html
  - title: "HowStuffWorks: introduction to the subject"
    url: https://people.howstuffworks.com/post-quantum-cryptography.htm
keyPoints:
  - "A large quantum computer would mainly threaten public-key methods such as RSA."
  - "Data stolen today can be stored and decrypted later, so long-lived secrets are already at risk."
  - "NIST published three replacement standards in 2024, and they run on ordinary computers."
faq:
  - q: "Is AES still safe?"
    a: "It is considered much less exposed. Quantum computers would weaken symmetric encryption, but longer keys such as AES-256 are regarded as an adequate answer."
  - q: "Is post-quantum cryptography the same as quantum cryptography?"
    a: "No. Post-quantum methods are mathematics that runs on normal computers. Quantum cryptography uses physical effects, such as single photons, and needs special equipment."
  - q: "Do I need to buy a new phone?"
    a: "Probably not for this reason. Most of the change arrives through updates to browsers, apps and operating systems, provided that the device still receives them."
---

Every time you open a banking app, your phone and the bank agree on a secret key over a public network. The mathematics behind that agreement has held for decades. On December 2, the US National Security Agency (NSA) told those who run national security systems to replace it faster.

## The weak spot

Two kinds of encryption work together in a typical secure connection:

- **Public-key methods**, such as RSA, let strangers agree on a key and prove who they are.
- **Symmetric methods**, such as AES, then use that key to scramble the data.

A large quantum computer would threaten mainly the first kind. RSA is safe only because ordinary computers cannot factor very large numbers in a useful time. A quantum algorithm published by Peter Shor in 1994 could, given a big enough machine. No such machine is publicly known to exist.

## Why hurry, then?

Because data can be stolen today and read later. An attacker can store encrypted traffic now and wait for better tools. Medical files, state secrets and industrial designs may still matter in 20 years.

Hardware is the other reason. A satellite or a factory controller may run for decades, and some devices can never be given a new signature method.

## What was new in December

The NSA said AI companies had privately reported discoveries that affect some cryptographic systems in use. It did not say which systems.

A joint statement with two other US agencies the same day added an important limit: they saw no immediate, widespread danger to that cryptography. In other words, this is a reason to plan, not to panic.

Separately, Anthropic published a new quantum attack related to the mathematics behind the newer standards. A panel of independent cryptographers judged its practical impact to be small at present, since it would need an unrealistic amount of computing.

## What replaces the old methods

The US standards agency NIST published three standards on August 13, 2024:

| Standard | Purpose |
| --- | --- |
| FIPS 203 (ML-KEM) | Agreeing on a shared key |
| FIPS 204 (ML-DSA) | Digital signatures |
| FIPS 205 (SLH-DSA) | Digital signatures, based on hash functions |

Despite the name, these run on ordinary computers. "Post-quantum" describes the attacker they are built to resist.

The change is already under way. Cloudflare said in December that 73% of human traffic to its network used post-quantum encryption.

## Do you need to act now? A quick test

Security specialists often use a simple comparison. Add two periods:

- how many years the data must stay secret
- how many years the change of systems will take

If the total is longer than the time until a powerful quantum computer exists, you are already late. Take medical records that must stay private for 20 years, in a hospital that needs five years to update its systems. The total is 25. Nobody knows the third number, but few would promise that it is above 25.

A password that changes every month is a different case. For that, there is less urgency.

## What changes in practice

The new keys are larger. A public key for ML-KEM-768, a common choice, takes 1,184 bytes. The elliptic-curve key it typically joins or replaces takes 32. On a home connection, nobody will notice. On a small sensor with a slow radio, it can matter.

Many systems therefore use a **hybrid** approach during the transition. They combine an old method with a new one, and an attacker would have to break both. This also protects against the chance that a weakness is found in the newer mathematics.

## A practical order of work

For an organization, the NSA's advice comes down to this:

1. List every place that uses public-key cryptography, including firmware.
2. Rank them by how long the data must stay secret and how hard the device is to update.
3. Require support for the new standards in every purchase.
4. Design systems so that algorithms can be swapped again.

At home, the best step is an ordinary one: install updates. Browsers, phones and apps will make most of the change for you.
