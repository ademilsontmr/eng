---
title: "Post-Quantum Cryptography: Why the Rush to Replace Encryption?"
description: "The NSA wants national security systems to switch faster. What post-quantum cryptography is, what changed in December, and what to do."
topic: cybersecurity
pubDate: 2026-12-27T22:42:00Z
guide: true
sources:
  - title: "NSA: press release of December 2, 2026"
    url: https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/
  - title: "The Hacker News: the two statements and the reaction"
    url: https://thehackernews.com/2026/12/nsa-urges-immediate-post-quantum.html
  - title: "HowStuffWorks: introduction to the subject"
    url: https://people.howstuffworks.com/post-quantum-cryptography.htm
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

The US standards agency NIST approved three standards in 2024:

| Standard | Purpose |
| --- | --- |
| FIPS 203 (ML-KEM) | Agreeing on a shared key |
| FIPS 204 (ML-DSA) | Digital signatures |
| FIPS 205 (SLH-DSA) | Digital signatures, based on hash functions |

Despite the name, these run on ordinary computers. "Post-quantum" describes the attacker they are built to resist.

The change is already under way. Cloudflare said in December that 73% of human traffic to its network used post-quantum encryption.

## A practical order of work

For an organization, the NSA's advice comes down to this:

1. List every place that uses public-key cryptography, including firmware.
2. Rank them by how long the data must stay secret and how hard the device is to update.
3. Require support for the new standards in every purchase.
4. Design systems so that algorithms can be swapped again.

At home, the best step is an ordinary one: install updates. Browsers, phones and apps will make most of the change for you.
