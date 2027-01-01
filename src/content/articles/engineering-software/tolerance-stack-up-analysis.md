---
title: "Tolerance Stack-Up: Worst Case vs RSS, With an Example"
description: "How small errors in parts add up in an assembly, how to calculate worst case and RSS stack-ups, and when the statistical answer misleads you."
topic: engineering-tools
pubDate: 2027-01-01T20:09:37Z
guide: true
image:
  src: ../../../assets/illustrations/articles/tolerance-stack-up-analysis.webp
  alt: "A cut-open housing holds a row of parts on a shaft, with the stack-up gap at one end marked in red"
sources:
  - title: "Fritz Scholz, Boeing: tolerance stack analysis methods (University of Washington)"
    url: https://faculty.washington.edu/fscholz/Reports/isstech-95-030.pdf
  - title: "NIST/SEMATECH: e-Handbook of Statistical Methods, process capability"
    url: https://www.itl.nist.gov/div898/handbook/pmc/section1/pmc16.htm
  - title: "NIST: H. H. Ku, notes on the use of propagation of error formulas"
    url: https://nvlpubs.nist.gov/nistpubs/jres/70C/jresv70Cn4p263_A1b.pdf
keyPoints:
  - "Worst case adds all the tolerances and holds as long as every part is within its limits."
  - "RSS adds the squares and takes the root, which assumes independent, centered, normal variation."
  - "Parts that drift the same way can make the real failure rate far higher than RSS predicts."
faq:
  - q: "What does RSS mean in tolerance analysis?"
    a: "Root sum square. You square each tolerance, add the squares and take the square root. The result is the expected spread of the assembly, if the assumptions behind it hold."
  - q: "When should I use worst case instead of RSS?"
    a: "Use worst case when a single assembly that fails is not acceptable, when the stack has few parts or when you know little about how the parts are made."
  - q: "Does RSS guarantee that 99.73% of assemblies will fit?"
    a: "No. That figure needs each dimension to be normally distributed, centered, independent and spread so that three standard deviations equal its tolerance."
  - q: "What is a tolerance chain?"
    a: "It is the loop of dimensions that decides a gap or fit. Each one counts as plus or minus, depending on whether making it larger opens or closes the gap."
---

Four parts must slide into a housing and leave a small gap, so that the gear among them can turn. Every part on the drawing is within tolerance. One calculation says the gap is safe. Another says the parts may not even fit.

Both are right, because they answer different questions. **Worst case** adds all the tolerances and asks what can happen if every part is at its most unlucky limit. **RSS**, or root sum square, asks what will probably happen when the errors are random and partly cancel each other.

## Four parts, one gap

A tolerance is the error a drawing allows: 10.00 ± 0.10 mm means anything from 9.90 to 10.10 mm passes. A stack-up is what those errors do together. The numbers below are only an example.

| Dimension | Nominal (mm) | Tolerance (± mm) | Effect on gap |
| --- | --- | --- | --- |
| Housing, inside length | 50.00 | 0.20 | opens it |
| First spacer | 10.00 | 0.10 | closes it |
| Gear | 24.00 | 0.15 | closes it |
| Second spacer | 10.00 | 0.10 | closes it |
| Washer | 5.60 | 0.05 | closes it |

The nominal gap is the housing minus the four parts:

50.00 - (10.00 + 24.00 + 10.00 + 5.60) = **0.40 mm**

This loop of dimensions is called a tolerance chain. Finding it is the first and most important step. Miss one dimension, or give it the wrong sign, and both methods give a wrong answer with great precision. In [a parametric CAD model](/engineering-software/how-parametric-cad-works/), the chain follows the faces that touch, from one side of the gap to the other.

## Worst case: add everything

Suppose the housing is as short as allowed and all four parts are as long as allowed. The errors add directly:

0.20 + 0.10 + 0.15 + 0.10 + 0.05 = **0.60 mm**

The gap can be anywhere from -0.20 to 1.00 mm. A negative gap means the parts need more room than the housing has.

The strength of this method is its guarantee. As long as each part really is within its limits, the gap cannot leave that range, whatever the shape of the errors. Someone still has to inspect the parts to make that true.

## RSS: add the squares

It is unlikely that five unrelated dimensions all reach their bad limits in one assembly. Some will be a little long and others a little short. The statistical method allows for that:

√(0.20² + 0.10² + 0.15² + 0.10² + 0.05²) = √0.085 = **0.29 mm**

Now the gap runs from about 0.11 to 0.69 mm, and the parts always seem to fit.

The math behind it is the standard way to combine independent variations: their variances, the squares of their standard deviations, add. Engineers use the same propagation of error formulas for measurements and for statistical tolerancing.

The price is a list of assumptions. In the classic form, each dimension follows a normal (bell-shaped) distribution, centered on the nominal, with three standard deviations equal to the tolerance. The dimensions must also be independent: one part running long says nothing about another.

If all of that holds, 99.73% of assemblies fall within the RSS range. In our example, a negative gap would need an error of about 4.1 standard deviations, which happens about 19 times in a million.

## The longer the chain, the bigger the difference

Take a stack of identical dimensions, each ± 0.10 mm:

| Dimensions in the chain | Worst case (± mm) | RSS (± mm) |
| --- | --- | --- |
| 2 | 0.20 | 0.14 |
| 4 | 0.40 | 0.20 |
| 9 | 0.90 | 0.30 |
| 16 | 1.60 | 0.40 |

Worst case grows with the number of parts. RSS grows only with its square root. With two parts the methods are close. With sixteen, worst case is four times wider, and meeting it can demand very tight and expensive tolerances on each part.

## Where RSS is too optimistic

Fritz Scholz, in a Boeing review of these methods, notes that real assemblies often vary more than RSS predicts. The usual reasons are broken assumptions.

**A process that is off center.** A cutting tool or a mold rarely produces an average exactly on the nominal. Say every average in our example moves by a quarter of its tolerance in the direction that closes the gap, with the same spread. The average gap falls from 0.40 to 0.25 mm. The share of assemblies with a negative gap rises from 19 per million to about 5,000 per million, or 1 in 200. A few individual parts, about 1 in 80, also exceed their limits in that case.

**Parts that move together.** Our two spacers may come from the same batch. If that batch runs long, both run long and nothing cancels. Temperature can also push several parts in the same direction.

**A wider spread than assumed.** A supplier may quote a tolerance that really covers only two standard deviations. One old correction, proposed by Bender in 1962, multiplies the RSS result by 1.5. Here that gives ± 0.44 mm and a gap from -0.04 to 0.84 mm.

This is why process data matters. Manufacturers describe it with an index called Cp: the width of the tolerance divided by six standard deviations. NIST's statistics handbook gives about 0.27% rejects at a Cp of 1.00 and 64 parts per million at 1.33, both for a normal, centered process. A second index, Cpk, drops when the average drifts toward one limit. Ask for it for [machined parts](/robotics-automation/how-cnc-machines-work/) and for [molded parts, which also shrink](/robotics-automation/how-injection-molding-works/).

## How to fix a stack that does not fit

In RSS, each dimension counts by its square, so the large tolerances dominate. The housing supplies 47% of the total variance and the gear 26%. The washer supplies only 3%.

- **Halve the housing tolerance** to ± 0.10, and RSS falls from 0.29 to 0.23 mm. Worst case falls from 0.60 to 0.50 mm.
- **Halve the washer tolerance**, and RSS barely moves, to 0.29 mm.
- **Open the nominal gap.** A housing of 50.20 mm gives a worst case range of 0.00 to 1.20 mm with no tighter tolerance. This works only if the product accepts the larger maximum gap.
- **Shorten the chain.** Making two parts as one, or locating parts from a shared face, removes dimensions from the loop.

## Which method to use

Start with worst case. It needs no knowledge of the factory, and if it passes, you are done, or you can even relax some tolerances.

If it fails, try RSS only when a small share of rejects is acceptable and you have reason to trust the assumptions, ideally measured data. Check at both ends of the gap, because too much play can be as bad as none. Where a failure could hurt someone, a statistical estimate alone is not enough.

Neither method covers everything. The simple sums above are for a straight chain. Tilted faces, hole patterns and parts that bend need geometric tolerances, sensitivity factors or simulation, and the result is still only as good as the chain you drew.
