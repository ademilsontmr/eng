---
title: "How Gear Ratios Work: Torque, Speed and Efficiency"
description: "A gear ratio trades speed for torque. Learn how to calculate one, how gear trains multiply ratios, and where the losses go."
topic: mechanical-engineering
pubDate: 2026-12-27T12:00:00Z
guide: true
image:
  src: ../../../assets/illustrations/articles/how-gear-ratios-work.webp
  alt: "A small red gear with 12 teeth driving a large blue gear with 36 teeth, with arrows showing opposite rotation"
sources:
  - title: "KHK: types of gears and their characteristics"
    url: https://khkgears.net/new/gear_knowledge/introduction_to_gears/types_of_gears.html
  - title: "KHK: gear guide (PDF)"
    url: https://khkgears.us/media/izojpong/gear_guide1.pdf
  - title: "NASA: Gearing (technical report)"
    url: https://ntrs.nasa.gov/citations/19800010132
keyPoints:
  - "Gear ratio equals the teeth on the driven gear divided by the teeth on the driving gear."
  - "A reduction lowers speed and raises torque by the same factor, before losses."
  - "In a gear train, the ratios multiply, and so do the efficiencies."
faq:
  - q: "Does a higher gear ratio mean more torque?"
    a: "At the output, yes. A higher reduction gives more torque and less speed. In a car, that is why first gear has the highest ratio and suits starting on a hill."
  - q: "What does a ratio below 1 mean?"
    a: "The driven gear turns faster than the driving gear, with less torque. This is called overdrive. A ratio of 0.8:1 means the output turns 1.25 times for each input turn."
  - q: "Can I work out the ratio from gear diameters?"
    a: "Yes, if you use the pitch diameters, because meshing gears have teeth of the same size. Counting teeth is easier and avoids measuring errors."
---

An electric motor might spin happily at 3,000 revolutions per minute while the conveyor it drives needs only 100. Gears close that gap. They slow the shaft down, and in return they raise its turning force.

## Calculating a gear ratio

When two gears mesh, their teeth pass the contact point at the same rate. A small gear must therefore turn more often than a large one. The ratio follows directly from the tooth counts:

**Gear ratio = teeth on the driven gear ÷ teeth on the driving gear**

If a 20-tooth gear drives a 60-tooth gear, the ratio is 60 ÷ 20 = 3, written 3:1. The driving gear turns three times for each turn of the driven gear.

## Trading speed for torque

Mechanical power is torque multiplied by rotational speed. Gears add no power, so if speed falls, torque must rise. For an ideal 3:1 reduction:

| Quantity | Input shaft | Output shaft |
| --- | --- | --- |
| Speed | 1,500 rpm | 500 rpm |
| Torque | 10 N·m | 30 N·m |
| Power | 1.57 kW | 1.57 kW |

This is why a cyclist picks an easier gear for a hill: each turn of the pedals moves the bike a shorter distance, but pushes harder at the wheel.

## Gear trains

Very large ratios in a single pair would need an impractically large gear. Designers use several stages instead, and the ratios multiply. Two stages of 4:1 and 5:1 give an overall reduction of 20:1.

A gear placed between two others on its own shaft is called an idler. It reverses the direction of rotation but does not change the overall ratio.

## Where the losses go

Real gears lose some power to sliding friction between teeth, to bearings and seals, and to churning lubricant. A well-made spur or helical stage typically loses only a few percent. Worm gears slide much more. Published values run from about 90% down to 30%, and the high ratios sit at the lower end.

Losses reduce output torque, not speed, because the teeth still fix the speed ratio. With a 95% efficient stage, the output torque in the example above would be 28.5 N·m rather than 30 N·m.

## Worked example: a motor and a conveyor

Return to the motor at 3,000 rpm and the conveyor at 100 rpm. The ratio needed is 3,000 ÷ 100 = 30:1.

One pair of gears would need a wheel with 30 times as many teeth as the pinion. With a 20-tooth pinion, that means 600 teeth. Two stages of 5:1 and 6:1 do the same job with wheels of 100 and 120 teeth.

Now add the losses. If each stage is 97% efficient, the pair delivers 0.97 × 0.97 = 94%. A motor torque of 2 N·m becomes:

**2 × 30 × 0.94 = 56.4 N·m at the conveyor**

Without losses it would be 60 N·m. The missing 6% turns into heat, which is why large gearboxes need oil and sometimes a cooler.

## Common gear types

| Type | Shafts | Typical reason to choose it |
| --- | --- | --- |
| Spur | Parallel | Simple and inexpensive |
| Helical | Parallel | Quieter, smoother contact |
| Bevel | Crossing at an angle | Turns the drive around a corner |
| Worm | Crossed, not meeting | High reduction in a small space |
| Planetary | In line | High torque in a compact unit |

## Choosing a ratio

Start from the load. Find the speed and torque it needs, then choose a ratio that puts the motor near its efficient operating range while delivering that torque with some margin. Finally, check that the gear teeth, shafts and bearings can carry the higher torque on the output side.

## Common mistakes

- **Dividing the wrong way.** Driven over driving gives the reduction. The other way around gives the speed of the output as a fraction of the input.
- **Counting idler gears.** An idler changes direction, not the ratio.
- **Forgetting the starting load.** A loaded conveyor can need far more torque to start than to keep moving, so check both cases.
- **Ignoring the output shaft.** After a 30:1 reduction, it carries almost 30 times the motor's torque and has to be much thicker.
