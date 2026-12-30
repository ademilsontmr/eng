---
title: "How Chips Get Features Smaller Than the Light Used"
description: "Chip factories print 38 nm lines with 193 nm light. See how lenses, water, tilted beams, mask tricks and resist chemistry make that possible."
topic: semiconductors
pubDate: 2026-12-30T10:11:19Z
guide: true
image:
  src: ../../../assets/illustrations/articles/how-chip-lithography-beats-light.webp
  alt: "Tilted light crosses a striped chip mask and a lens cut open, sending two beams to print fine features"
sources:
  - title: "ASML: the Rayleigh criterion for resolution"
    url: https://www.asml.com/en/technology/lithography-principles/rayleigh-criterion
  - title: "ASML: lenses and mirrors in lithography systems"
    url: https://www.asml.com/en/technology/lithography-principles/lenses-and-mirrors
  - title: "ASML: light and lasers in lithography systems"
    url: https://www.asml.com/en/technology/lithography-principles/light-and-lasers
  - title: "ASML: TWINSCAN NXT:2050i specifications"
    url: https://www.asml.com/en/products/duv-lithography-systems/twinscan-nxt2050i
  - title: "IEEE Spectrum: A Little Light Magic, by Frank Schellenberg"
    url: https://spectrum.ieee.org/a-little-light-magic
  - title: "Cornell University paper on chemically amplified photoresists (NSF repository)"
    url: https://par.nsf.gov/servlets/purl/10147661
  - title: "ASML: how immersion lithography saved Moore's Law"
    url: https://www.asml.com/en/company/stories/2023/how-immersion-lithography-saved-moores-law
  - title: "IEEE Spectrum: The Node is Nonsense (copy hosted by UC Davis)"
    url: https://www.ece.ucdavis.edu/~bbaas/116/docs/paper.spectrum.better.meas.progress.semi.pdf
keyPoints:
  - "Light blurs small shapes, but a repeating pattern can be rebuilt from just two beams that pass through the lens."
  - "Shorter wavelengths, water, tilted light and reshaped masks push printing close to its physical limit."
  - "Even finer patterns come from splitting a layer into several exposures or from 13.5 nm light and mirrors."
faq:
  - q: "Does a 5 nm chip have parts that are 5 nm wide?"
    a: "Not as a rule. Node names stopped matching a physical dimension long ago. A 2020 industry roadmap gave 5 nm chips a gate pitch of 48 nm and a metal pitch of 36 nm."
  - q: "Why do EUV machines use mirrors instead of lenses?"
    a: "Most materials absorb extreme ultraviolet light, so a lens would swallow it. The machines use mirrors with more than 100 thin layers each, inside a vacuum chamber."
  - q: "How much does the machine shrink the pattern on the mask?"
    a: "The ASML TWINSCAN NXT:2050i, an immersion system, reduces the mask pattern four times as it projects it onto a 300 mm wafer."
  - q: "What is a photoresist?"
    a: "A light-sensitive coating on the wafer. In the common positive type used with deep ultraviolet light, the exposed areas become soluble and a developer washes them away."
---

A common kind of chipmaking machine uses light with a wavelength of 193 nanometers (billionths of a meter). It prints repeating lines and spaces as small as 38 nanometers. That is like drawing a fine line with a brush five times wider than the line.

The trick is that the machine never needs a faithful picture of the pattern. For fine repeating stripes, two beams of light meeting at the right angle are enough to rebuild them. Lenses, water, the shape of the mask and the chemistry on the wafer all help those two beams do the job.

## Start with a projector running backward

A chip is built in layers, up to 100 of them. For many layers, the factory coats a silicon disk, called a wafer, with a light-sensitive film called photoresist. Then a machine shines light through a mask, a plate that carries the pattern of that layer. A lens shrinks the image and projects it onto the film.

It works like a slide projector in reverse: the image on the screen is smaller than the slide. In the ASML TWINSCAN NXT:2050i, the mask pattern shrinks four times. After one patch is exposed, the wafer moves and the next patch is printed.

The comparison stops at sharpness. A home projector deals with details that are enormous compared with the wavelength of light. A chip machine does not.

## Why fine stripes turn into a gray blur

Light that passes through a row of fine slits does not continue only straight ahead. It also leaves at side angles. This is diffraction, and a mask full of parallel lines acts as a diffraction grating.

The angle follows a simple rule. When light arrives straight down, the first side beam leaves at an angle whose sine equals the wavelength divided by the pitch. The pitch is the distance from one line to the next. Smaller pitch means a steeper angle.

The straight beam alone carries no stripes. It only lights the wafer evenly. The stripes appear when a side beam meets it on the wafer and the two waves add in some places and cancel in others. If the side beams leave so steeply that they miss the lens, the wafer receives a flat gray glow.

The lens's ability to catch steep beams is called numerical aperture, or NA. A larger number means a wider cone of light. That gives the rule that guides the whole industry:

**Smallest feature = k1 × wavelength ÷ NA**

The factor k1 sums up everything clever about the process. ASML states that its physical limit is 0.25. Engineers can therefore attack three things: the wavelength, the NA and k1.

## First answer: shorter light and water under the lens

The direct fix is a shorter wavelength. Over the decades, factories moved from blue light at 436 nm to ultraviolet at 365, 248 and then 193 nm.

Each step required new light sources and new materials, so engineers also worked on the NA. In air, the NA of a lens cannot go above 1. Immersion lithography, introduced in 2003, puts a layer of highly purified water between the last lens element and the wafer. Water slows light: at 193 nm its refractive index is 1.44, so the waves are shorter inside it. Beams at the same angle then carry finer detail, and the NA reaches 1.35.

Water under a fast-moving wafer brings its own trouble. Bubbles can spoil the image, and stray droplets can react with the photoresist. ASML's answer was a ring around the last lens element that holds the water in place.

## The clever idea: tilt the light so two beams fit

With straight-down light, the lens has to catch side beams that leave to the left and to the right of the central one. Half of its width is used on each side.

Now send the light in at a slant. The straight beam enters near one edge of the lens. The side beam on one side comes out near the opposite edge. The other side beam misses the lens, and that is fine. Two beams are enough to make stripes, and they now have the whole width of the lens to spread apart.

This is called off-axis illumination. It doubles the angle available between the two beams, so the pitch that can be printed is cut in half. Without it, engineers would need light of half the wavelength to print the same stripes.

## The numbers, step by step

Take 193 nm light and an NA of 1.35.

1. **Straight light:** the side beams fit only if the pitch is at least 193 ÷ 1.35 = 143 nm. With equal lines and spaces, each line is about 71 nm.
2. **Tilted light:** the minimum pitch is 193 ÷ (2 × 1.35) = 71.5 nm. Each line is about 36 nm.
3. **Compare:** 36 nm is exactly the k1 = 0.25 limit, because 0.25 × 193 ÷ 1.35 = 35.7 nm.

The NXT:2050i is rated at 38 nm with the illumination shaped as two bright spots, called a dipole. That is a k1 of 38 × 1.35 ÷ 193 = 0.27, very close to the floor.

There is a price. A tilt chosen for one spacing does not suit other spacings as well. Off-axis illumination works best for dense, regular patterns such as memory.

## Making the mask lie to get a true print

Real chip layers are not endless stripes. Lines end, turn corners and sit alone or in crowds. Diffraction distorts each case differently. A line may print shorter than it was drawn, and an inner corner may fill in.

So the mask is drawn wrong on purpose. This is optical proximity correction. Software adds small jogs to edges, lengthens line ends and places helper shapes too small to print on their own. The helpers make an isolated line behave more like one in a crowd.

A second trick changes the timing of the light waves. In a phase-shift mask, the glass is made thinner in some openings so that light from two neighbors comes out half a wave apart. Between them the two waves cancel, and the dark gap gets darker.

The computing is heavy. Software simulates the printing and alters the chip design data before the mask is made, to counteract the distortion in advance.

## Chemistry that sharpens a soft image

Even two good beams make a soft pattern: bright fades smoothly into dark. A chip needs edges.

The photoresist helps. In the common chemically amplified type, light does not dissolve anything by itself. It creates a strong acid inside the film. The wafer is then baked. During the bake, the acid acts as a catalyst: it removes blocking groups from the polymer without being used up by that step. The unblocked polymer can be washed away by a liquid developer.

The result is a film that is either there or gone, even though the light faded gradually. The acid also moves a little while baking. If it wanders too far into the unexposed areas, the edge blurs and turns ragged, so resist chemists work to limit that motion.

## Splitting one layer into several exposures

What if the pattern needs a pitch below the limit? Divide it. Put every other line on a first mask and the remaining lines on a second. Each mask asks the optics for twice the spacing, which they can deliver. The first set is fixed into the material below before the second is printed.

This is multiple patterning. It adds steps and cost, and it moves the hard part elsewhere. The second set must land exactly between the first, a precision called overlay. The NXT:2050i is rated at 2.5 nm when matched with other machines on finished product layers.

## Then change the light itself

Extreme ultraviolet (EUV) lithography uses light at 13.5 nm. No ordinary lamp or lens will do. Molten tin droplets about 25 micrometers across fall at 70 meters per second. A weak laser pulse flattens each one, and a strong pulse turns it into a glowing plasma that gives off EUV light. This happens 50,000 times a second.

Since most materials absorb this light, the path runs in a vacuum and uses mirrors. EUV machines with an NA of 0.33 are followed by a newer design at 0.55. With k1 at 0.25, the same formula gives about 10 nm at 0.33 and 6 nm at 0.55. Those are theoretical floors, not promised results.

EUV has its own horizon. A 2020 IEEE Spectrum report expected the spacing of the finest chip wiring to near the limit of EUV printing about ten years later. One proposed way forward is to stack layers of transistors.

## The mistake hidden in "5 nm"

Many people read "5 nm chip" as a chip whose parts are 5 nm wide. An industry roadmap reported by IEEE Spectrum in 2020 gave the coming 5 nm chips a gate pitch of 48 nm and a metal pitch of 36 nm. The node number is a generation label.

The same printing methods stand behind many devices, from the flash chips in an [SSD](/technology/ssd-vs-hdd/) to the stacked [memory that feeds AI processors](/technology/sk-hynix-hbm4e-mass-production/). Printing is only one part of progress: the material itself can behave differently under light, as in the study of a [semiconductor that gets stronger when lit](/technology/light-changes-semiconductor-strength/).

## See diffraction tonight

Look at a distant streetlight through a thin, tightly woven fabric, such as an umbrella or a sheer curtain. You will likely see faint copies of the light in a cross pattern. Those are side beams from the grid of threads. Try a finer and a coarser fabric: the finer weave pushes the copies farther apart, for the same reason that finer chip lines send light out more steeply.

Use a streetlight or another ordinary lamp, never the sun or a laser.
