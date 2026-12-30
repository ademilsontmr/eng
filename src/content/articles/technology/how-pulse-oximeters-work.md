---
title: "How Does a Pulse Oximeter Work? Oxygen Read by Light"
description: "How a fingertip clip estimates blood oxygen with red and infrared light, why it needs your pulse, and why the number can be off."
topic: health-technology
pubDate: 2026-12-30T22:11:42Z
guide: true
image:
  src: ../../../assets/illustrations/articles/how-pulse-oximeters-work.webp
  alt: "A finger in a cutaway pulse oximeter: red and infrared light cross the fingertip to a detector, beside a pulse wave"
sources:
  - title: "TU Graz: laboratory tutorial on pulse oximetry"
    url: https://www.tugraz.at/fileadmin/user_upload/Institute/HCE/Pulse_Oximetry.pdf
  - title: "FDA: executive summary on pulse oximeters and skin pigmentation, February 2024"
    url: https://www.fda.gov/media/175828/download
  - title: "FDA: draft guidance on pulse oximeter testing and labeling, January 2025"
    url: https://www.fda.gov/media/184896/download
  - title: "FDA: pulse oximeter basics"
    url: https://www.fda.gov/consumers/consumer-updates/pulse-oximeter-basics
  - title: "PubMed Central: pulse oximeter performance and skin pigment in 34 oximeters"
    url: https://pmc.ncbi.nlm.nih.gov/articles/PMC12363702/
  - title: "Nihon Kohden: Takuo Aoyagi and the pulse oximeter"
    url: https://www.nihonkohden.com/technology/aoyagi.html
keyPoints:
  - "A pulse oximeter compares how red and infrared light change with each heartbeat."
  - "The device turns that comparison into a percentage with a curve measured on human volunteers."
  - "The reading is an estimate that can be affected by weak blood flow, movement, nail polish and skin pigmentation."
faq:
  - q: "What does SpO2 mean?"
    a: "It is the pulse oximeter's estimate of arterial oxygen saturation: the share of hemoglobin in arterial blood that carries oxygen. The value measured directly from a blood sample is called SaO2."
  - q: "How accurate is a finger pulse oximeter?"
    a: "It gives an estimate. The FDA's draft labeling language says a reading of 90% may mean a true value between 87% and 93%, and that accuracy generally gets worse as blood oxygen falls."
  - q: "Why does nail polish affect the reading?"
    a: "The clip measures light that passes through the fingertip, and polish sits in that light path. The FDA advises removing it from the finger being measured."
  - q: "Can a pulse oximeter detect carbon monoxide poisoning?"
    a: "Not reliably with an ordinary two-color model. Abnormal forms of hemoglobin, including the one made by carbon monoxide, can make it inaccurate. Instruments called CO-oximeters use more wavelengths to tell them apart."
---

Clip a small device on a fingertip and it soon shows a number such as 97%. It has taken no blood. It has only shone light through the finger and watched how much came out the other side.

It estimates oxygen saturation: how much of the hemoglobin in your arteries is carrying oxygen. A pulse oximeter gets it by comparing two colors of light, and by looking only at the part of the signal that rises and falls with your heartbeat.

## Two colors, because blood changes color

Hemoglobin is the protein in red blood cells that carries oxygen. Its optical behavior changes when oxygen binds to it.

A typical oximeter has two light-emitting diodes (LEDs): a red one at about 660 nanometers and an infrared one at about 940 nanometers. Oxygen-rich hemoglobin absorbs more of the infrared. Hemoglobin without oxygen absorbs more of the red.

So the balance between the two colors carries information. As saturation rises, the blood takes less red light and more infrared light.

On the other side of the finger sits a photodiode, a chip that turns light into electric current, using the same basic effect as [a solar panel](/energy/how-solar-panels-work/). A photodiode cannot tell red from infrared. The device therefore takes turns: red on, then infrared on, then both off. The dark reading shows how much room light is leaking in, so it can be removed.

## The problem: a finger is mostly not arterial blood

Light crossing a fingertip is also absorbed by skin, bone, tissue and the blood in veins. Fingers differ in thickness, and LEDs differ in brightness. One measurement of light cannot separate all of this from the arterial blood.

The pulse solves it. Each heartbeat pushes more blood into the arteries of the finger, which swell slightly. For a moment there is more arterial blood in the way, and a little less light arrives. Then the arteries relax and the light recovers.

The signal therefore has two parts:

- **A large steady part** from skin, bone, tissue, venous blood and the arterial blood that is always there.
- **A small moving part** from the extra arterial blood that arrives with each beat.

An engineer at the Japanese company Nihon Kohden, Takuo Aoyagi, found in 1972 that this pulse could be used to measure arterial oxygen saturation. The company's first ear oximeter based on the idea followed in 1975, using a small light bulb rather than LEDs.

## The ratio of ratios, with numbers you can check

The device first compares the light during a beat with the light between beats, separately for each color. Then it divides the red result by the infrared result. Engineers call this the ratio of ratios, or R.

Because light fades exponentially as it travels through an absorbing material, the comparison uses natural logarithms. Here are example numbers, in arbitrary units of light at the detector:

| Color | Between beats | During a beat | Natural log of (beat ÷ between) |
|---|---|---|---|
| Red | 100 | 99 | -0.0101 |
| Infrared | 100 | 98 | -0.0202 |

R = 0.0101 ÷ 0.0202 = about 0.50

Now imagine a finger that lets through only half as much of both colors at all times. Red goes from 50 to 49.5 and infrared from 50 to 49. Each beat is still a 1% dip in red and a 2% dip in infrared, so R is still 0.50. The overall brightness has canceled out.

The small extra distance the light travels through swollen arteries cancels too, because it is roughly the same for both colors.

If the blood carried less oxygen, it would absorb more red and less infrared. The red dip would grow compared with the infrared dip, and R would go up.

## From R to a percentage

Physics alone does not turn R into an accurate saturation. Light scatters inside a finger in complicated ways, so the neat theory is only a starting point.

Manufacturers use a calibration curve instead. Healthy volunteers breathe gas mixtures with reduced oxygen. At several levels, their oximeter signals are compared with blood samples measured by a laboratory instrument. The device stores the relationship and looks up the answer for each R.

This explains a weak spot. It is not ethical to push volunteers into severe oxygen shortage over and over, so there is little calibration data at low levels. The FDA's draft labeling says accuracy is not typically verified below a true saturation of 70%.

Two oximeters can therefore disagree. LEDs vary in exact wavelength, and each maker builds its own curve.

## Why the number can be wrong

The FDA's draft wording gives a sense of scale. A reading of 90% may correspond to a true value of 87% to 93%. A reading of 80% may correspond to 75% to 85%.

Several things make matters worse:

- **Weak blood flow.** Cold or poorly supplied fingers have a tiny pulse, so there is little moving signal to measure.
- **Movement.** Shivering or fidgeting can create changes that look like pulses.
- **Nail polish and strong outside light.** Both interfere with the light the detector is meant to see.
- **Abnormal hemoglobin.** Forms such as the one made by carbon monoxide absorb light differently, and two colors are not enough to sort them out.

## Skin pigmentation and the limits of the ratio

In the example above, a steady absorber cancels out. Melanin, the pigment in skin, sits still and should disappear the same way. In practice it does not fully. An FDA review document from 2024 says this cancellation appears to be insufficient.

Studies have raised the concern that some devices read higher than the true value in people with darker skin, which could hide low oxygen. The size of the effect varies between products. In a published comparison of 34 oximeters, 11 showed this kind of shift toward higher readings in darker-skinned participants.

Testing rules are part of the story. The FDA's 2013 recommendation asked for studies with at least 10 people, including at least 2 darkly pigmented participants or 15% of the group. A draft published in January 2025 proposes 150 participants and a direct check of the difference between skin tones. As a draft, it is a proposal rather than a rule.

The 34-device study shows how much the bar matters. In groups of 24 people, 22 devices met the accuracy limit of the 2013 approach, but only 1 met the criteria expected from the new draft.

## How to take a steadier reading

The FDA suggests keeping the hand warm, relaxed and below the level of the heart. Remove nail polish from that finger, sit still and do not move the hand while measuring.

Watch the trend. Some oximeters are sold as general wellness products, and the FDA does not evaluate those for medical decisions. The agency says to weigh any reading together with symptoms, and to contact a health care provider if it causes concern.

A pulse oximeter belongs to a family of instruments that learn about the body from what happens to energy passing through it. [A CT scanner](/technology/how-ct-scans-work/) does this with X-rays from many angles. The clip on your finger does it with two colors and a heartbeat.
