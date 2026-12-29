---
title: "How to Calculate OEE: One Shift, Worked Step by Step"
description: "Calculate OEE from a real-sized shift example, see where each lost minute goes, and learn why the same machine can score 69% or 74% depending on the rules."
topic: smart-manufacturing
pubDate: 2026-12-29T00:09:40Z
image:
  src: ../../../assets/illustrations/articles/how-to-calculate-oee.webp
  alt: "A machine making parts behind a bar of shift time, with a red block for good production and smaller blocks for losses"
sources:
  - title: "OEE.com (Vorne): calculating OEE"
    url: https://www.oee.com/calculating-oee/
  - title: "OEE.com (Vorne): world-class OEE"
    url: https://www.oee.com/world-class-oee/
  - title: "Vorne: the six big losses"
    url: https://www.vorne.com/tools/six-big-losses.htm
  - title: "NIST-hosted paper by Kang and others: a hierarchy of production KPIs"
    url: https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=919754
  - title: "Wikipedia: overall equipment effectiveness"
    url: https://en.wikipedia.org/wiki/Overall_equipment_effectiveness
keyPoints:
  - "OEE is availability times performance times quality, or good parts at ideal speed divided by planned time."
  - "Turning each loss into minutes shows what to fix first, which the single percentage cannot."
  - "Rules on changeovers and rework change the score, so write yours down before comparing results."
faq:
  - q: "What is a good OEE score?"
    a: "85% is often called world class, from 90% availability, 95% performance and 99% quality. It is not a universal target. Improving your own score on the same rules matters more."
  - q: "Can OEE be higher than 100%?"
    a: "Performance should never be above 100%. If it is, the ideal cycle time is probably set too slow, so the fastest possible time needs to be checked."
  - q: "What is the difference between OEE and TEEP?"
    a: "OEE judges a machine against the time it was planned to run. TEEP judges it against all calendar time, so it also counts the hours when nothing was scheduled."
  - q: "Do planned changeovers count against OEE?"
    a: "In the method published by OEE.com they do, as a planned stop. Some related measures treat setup differently, so say which rule you use."
---

A machine that "ran all shift" can still have lost almost a third of it. Stops, slow cycles and bad parts hide inside an ordinary day. **Overall equipment effectiveness**, or OEE, puts them in one number.

The short answer: OEE is the share of planned production time that went into making good parts at the fastest ideal speed. You can get it in one line:

**OEE = good count × ideal cycle time ÷ planned production time**

The ideal cycle time is the shortest time in which the machine could make one part. Good count means parts that passed the first time, without rework.

## The shift used in this example

These numbers are invented to make the arithmetic easy to follow.

| What happened | Value |
| --- | --- |
| Shift length | 480 minutes |
| Breaks | 30 minutes |
| Changeover to another product | 30 minutes |
| Breakdown | 33 minutes |
| Ideal cycle time | 0.5 minute per part |
| Parts made | 650 |
| Rejected parts, all scrapped | 26 |

Start by removing the breaks, when nobody intends to produce. Planned production time is 480 minus 30, or **450 minutes**. The good count is 650 minus 26, or 624 parts.

With the one-line formula: 624 × 0.5 = 312 minutes of ideal, good production. Then 312 ÷ 450 = **69.3%**.

## Splitting the score into three factors

One percentage does not say what went wrong. The usual method multiplies three.

**Availability** asks how much of the planned time the machine was running. Run time is 450 minus the 30-minute changeover and the 33-minute breakdown, or 387 minutes. So 387 ÷ 450 = 86.0%.

**Performance** asks how fast it ran while running. At the ideal speed, 650 parts need 325 minutes. So 325 ÷ 387 = 84.0%.

**Quality** asks how many parts were good. So 624 ÷ 650 = 96.0%.

Multiply them: 0.860 × 0.840 × 0.960 = **69.3%**, the same result as before.

Notice how quickly good-looking factors shrink when multiplied. Three scores of 90% give only 73%.

## Turning percentages into minutes

The most useful step is to give every loss its own minutes.

| Loss | Minutes | Points of OEE |
| --- | --- | --- |
| Changeover | 30 | 6.7 |
| Breakdown | 33 | 7.3 |
| Small stops and slow cycles (387 minus 325) | 62 | 13.8 |
| Rejects (26 × 0.5) | 13 | 2.9 |
| Total lost | 138 | 30.7 |

The breakdown is probably what people remember from this shift. Yet the quiet loss is almost twice as long: 62 minutes of running below the ideal speed.

Vorne, a company that sells OEE monitoring equipment and runs the site OEE.com, groups such losses into six, an idea that comes from a maintenance approach called total productive maintenance:

1. Unplanned stops, such as breakdowns or running out of material.
2. Planned stops, such as changeovers and cleaning.
3. Small stops, such as jams that the operator clears in a minute or two.
4. Slow cycles.
5. Rejects during steady production.
6. Rejects during startup, often after a changeover.

The first two lower availability, the next two lower performance and the last two lower quality. Small stops are easy to miss on paper. A [programmable logic controller](/robotics-automation/how-plcs-work/) that already runs the machine can often supply the signals to count them. Repeated breakdowns are a case for [predictive maintenance](/robotics-automation/predictive-maintenance-explained/).

## The same shift can score 74%

OEE looks like a physical measurement, but it rests on choices.

Suppose a plant decides that changeovers are not planned production time. The planned time falls to 420 minutes, and 312 ÷ 420 = **74.3%**. No extra part was made.

A paper on production indicators, hosted by the US National Institute of Standards and Technology (NIST), starts from the international standard ISO 22400-2. It also describes a related measure called net equipment effectiveness, which counts setup time on the availability side. In the example, availability becomes (387 + 30) ÷ 450 = 92.7%, and the result is **74.7%**.

Rework is another fork. The same paper counts parts that were successfully reworked as good in its version of quality. It notes that the quality ratio in ISO 22400-2 does not. OEE.com also leaves reworked parts out of the good count.

The ideal cycle time matters most of all. Choose a slower one and performance rises for free. If performance ever passes 100%, the figure is probably too slow.

## Is 85% a good target?

The famous number is a product of three: 90% availability × 95% performance × 99% quality, which is about 85%. OEE.com traces these goals to Seiichi Nakajima, who led the introduction of total productive maintenance and OEE in Japan in the early 1970s and printed the figures in a 1984 book.

The same page warns that they come from a particular country, time and industry, carmaking. It says most manufacturers it sees are closer to 60%, which is a vendor's experience rather than a survey. Treat 85% as history, not as a pass mark.

## What OEE does not tell you

**It ignores unscheduled time.** A related measure, TEEP, counts the whole calendar. If the example shift is the only one that day, 312 good minutes out of 1,440 is just 21.7%.

**It can reward the wrong habit.** Fewer changeovers raise OEE, so a team may be tempted to make bigger batches and fill a warehouse with stock nobody has ordered yet.

**It does not rank machines well.** Two machines can share a score with very different problems, run different products or follow different rules.

**It does not know which machine limits the line.** Output from [an automated production line](/robotics-automation/how-automated-production-lines-work/) depends on every machine and on the buffers between them. Improving the bottleneck, the step that holds back the rest, usually matters most. A higher score elsewhere may only pile up parts.

## A way to start this week

Pick the machine that limits your output. Agree in writing on four things: what counts as planned time, the ideal cycle time, whether changeovers are losses and how rework is counted. For a process such as [injection molding](/robotics-automation/how-injection-molding-works/), each mold or product may need its own cycle time.

Then record one shift by hand, in minutes. Fix the largest block first, and measure again with the same rules.
