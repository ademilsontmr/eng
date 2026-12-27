---
title: "How Gear Ratios Work: Torque, Speed and Efficiency"
description: "A gear ratio trades speed for torque. Learn how to calculate one, how gear trains multiply ratios, and where the losses go."
topic: mechanical-engineering
pubDate: 2026-12-27
guide: true
image:
  src: ../../../assets/illustrations/articles/how-gear-ratios-work.webp
  alt: "A small red gear with 12 teeth driving a large blue gear with 36 teeth, with arrows showing opposite rotation"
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

Real gears lose some power to sliding friction between teeth, to bearings and seals, and to churning lubricant. A well-made spur or helical stage typically loses only a few percent. Worm gears slide much more, and their efficiency can fall well below that, especially at high ratios.

Losses reduce output torque, not speed, because the teeth still fix the speed ratio. With a 95% efficient stage, the output torque in the example above would be 28.5 N·m rather than 30 N·m.

## Choosing a ratio

Start from the load. Find the speed and torque it needs, then choose a ratio that puts the motor near its efficient operating range while delivering that torque with some margin. Finally, check that the gear teeth, shafts and bearings can carry the higher torque on the output side.
