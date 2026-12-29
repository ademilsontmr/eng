---
title: "Robot Accuracy vs Repeatability: How to Read the Spec"
description: "Why an industrial robot can return to a point within hundredths of a millimeter and still miss a typed coordinate, and what each figure means."
topic: industrial-robotics
pubDate: 2026-12-29T20:11:46Z
guide: true
image:
  src: ../../../assets/illustrations/articles/robot-accuracy-vs-repeatability.webp
  alt: "A robot arm over a target, its returns in a tight red cluster away from the center: repeatability without accuracy"
sources:
  - title: "ISO: ISO 9283:1998, robot performance criteria and test methods"
    url: https://committee.iso.org/standard/22244.html?browse=ics
  - title: "ABB: IRB 120 data sheet"
    url: https://library.e.abb.com/public/7994e7a9604e4b8c98a92dd90be271e1/IRB%20120_Datasheet_US%20Letter.pdf
  - title: "ABB: IRB 120 product specification, revision H (copy hosted by MachineTools)"
    url: https://static.machinetools.com/uploads/3395134/3HAC035960-en_120.pdf
  - title: "ABB: Absolute Accuracy option for industrial robots, 2005"
    url: https://library.e.abb.com/public/0f879113235a0e1dc1257b130056d133/Absolute%20Accuracy%20EN_R4%20US%2002_05.pdf
  - title: "NIST authors: Efficiently improving and quantifying robot accuracy in situ"
    url: https://arxiv.org/pdf/1908.07273
  - title: "ÉTS Montréal: repeatability of a robotic assembly system with iGPS"
    url: https://espace2.etsmtl.ca/32361/1/124%20-%20Experimental%20repeatability%20assessm.pdf
keyPoints:
  - "Repeatability is how tightly a robot's returns cluster, while accuracy is how far the cluster sits from the requested position."
  - "A small fixed error in a joint angle shifts every return the same way, so it hurts accuracy but not repeatability."
  - "Points taught by hand depend mostly on repeatability, but coordinates taken from a computer model depend on accuracy."
faq:
  - q: "Is repeatability the same as precision?"
    a: "In everyday use, yes: both describe how closely repeated attempts agree. Neither says whether the robot is in the right place."
  - q: "Why do robot data sheets list repeatability and not accuracy?"
    a: "A short data sheet may give only repeatability, as ABB's for the IRB 120 does. The longer product specification can add accuracy figures and their test conditions."
  - q: "How do I check a robot's repeatability?"
    a: "Send it to the same position many times and measure where the tool ends up with an instrument finer than the figure you expect."
---

The data sheet for ABB's small IRB 120 robot gives a position repeatability of 0.01 mm. Yet if you type in a position taken from a drawing, a robot arm can miss it by far more than that.

Both can be true. **Repeatability** says how closely the robot returns to the same place, again and again. **Accuracy** says how close that place is to the one you asked for. A robot can be excellent at the first and poor at the second.

## Two numbers that answer two questions

Picture a dart player whose darts all land within a finger's width of each other, but well to the left of the bull's-eye. The grouping is tight and the aim is off.

In a robot, the dart is the tool center point, the spot at the end of the arm that does the work. The bull's-eye is the commanded pose: a position plus the direction the tool faces.

| Figure | The question it answers | What a bad value looks like |
| --- | --- | --- |
| Pose repeatability (RP) | How spread out are the returns? | The tool lands in a different spot each time |
| Pose accuracy (AP) | How far is the middle of the returns from the target? | The tool lands in the same wrong spot |

The names RP and AP come from ISO 9283, the international standard for testing how [industrial robots](/robotics-automation/types-of-industrial-robots/) perform. It was published in 1998 and confirmed again in 2021.

## Why a robot can be consistent and still wrong

A robot controller does not see its own tool. It reads the angle of each joint and calculates where the tool must be, using a mathematical model of the arm: how long each link is and where each joint's zero position lies.

The real arm never matches that model exactly. Parts have machining tolerances, gravity bends the links, and a joint's sensor may call an angle zero when it is a fraction of a degree away. Researchers at the US National Institute of Standards and Technology (NIST) wrote that these zero-position errors, called zero offsets, have been reported to cause more than 90% of positioning error.

Such an error is the same on every visit. The joint goes back to the same sensor reading, so the arm goes back to the same physical spot. Repeatability stays good. The spot is simply not where the model says it is.

As an example, suppose one joint is wrong by 0.1 degree and the tool is 1,000 mm from it.

**Error = 1,000 mm × tan(0.1°) = 1.75 mm**

At 2,000 mm the same angle gives 3.49 mm. Longer arms turn small angle errors into bigger misses, and several joints each add their own.

## How ISO 9283 turns many visits into one figure

The test sends the robot to a set of points on a tilted plane inside a cube in its working space, over and over. A team at the École de technologie supérieure (ÉTS) in Montreal describes a run of 30 cycles through five such points.

For each point you measure where the tool actually stopped. Then:

1. Find the average of all the stopping positions. This is the center of the cluster.
2. **AP** is the distance from the commanded position to that center.
3. Measure the distance from each stop to the center. Take the average of these distances and their standard deviation S, a measure of how much they vary.
4. **RP = average distance + 3 × S**

Here is a small version with six made-up stops, in millimeters from the target at (0, 0). A real test uses three dimensions and more visits.

| Stop | x | y | Distance to center |
| --- | --- | --- | --- |
| 1 | 0.31 | -0.40 | 0.0100 |
| 2 | 0.29 | -0.40 | 0.0100 |
| 3 | 0.30 | -0.38 | 0.0200 |
| 4 | 0.30 | -0.42 | 0.0200 |
| 5 | 0.32 | -0.41 | 0.0224 |
| 6 | 0.28 | -0.39 | 0.0224 |

The center is at (0.30, -0.40). So AP = √(0.30² + 0.40²) = **0.50 mm**.

The average distance is 0.0175 mm, and the sample standard deviation is 0.0059 mm. So RP = 0.0175 + 3 × 0.0059 = **0.035 mm**.

This imaginary robot misses the target by half a millimeter, about 14 times its repeatability figure.

## Read the fine print beside the accuracy figure

ABB's product specification for the IRB 120 lists a pose repeatability of 0.01 mm and a pose accuracy of 0.02 mm. A footnote shows what that second figure means.

For that test, AP is the difference between a **taught** position, adjusted by hand in the robot cell, and the average position reached when the program runs. It does not measure how close the arm gets to a coordinate that nobody has taught it.

The other conditions matter too:

- The test uses the rated maximum load and offset, and a speed of 1.6 m/s, with all six axes moving.
- The values are averages of test results from several robots, not a promise about your unit.
- Moving along a line is harder than stopping at a point. The same table gives a linear path repeatability of 0.07 to 0.16 mm and a path accuracy of 0.21 to 0.38 mm.

## Taught points or typed coordinates

With **lead-through or teach programming**, a person drives the robot to each point and saves it. The controller only has to go back there. Model errors are already built into the saved joint positions, so repeatability is what counts.

With **offline programming**, positions come from a [3D CAD model](/engineering-software/how-parametric-cad-works/) or a simulation, and the robot is expected to find them on the first try. Now accuracy counts. The same goes for coordinates reported by a camera, or a program copied to a second, identical robot.

Whatever the program, the [end effector](/guide/glossary/#end-effector), the part and the fixture add errors of their own. A 0.01 mm arm cannot correct a part that sits 1 mm off in its holder, the same workholding problem a [CNC machine](/robotics-automation/how-cnc-machines-work/) has.

## How much calibration can recover

Calibration measures where the arm really goes and corrects the model. ABB's 2005 sheet for its Absolute Accuracy option says the gap between a virtual robot and a real one can typically be 8 to 15 mm, and that compensation keeps accuracy at about 0.5 mm. Its table of typical results shows maximum errors up to 1.45 mm.

The NIST team tested a seven-joint KUKA arm. Aligned with the visual marks on its joints, it had an average absolute position error of more than 4 mm. After the team corrected only the zero offsets, tests on a separate set of poses averaged about 1.5 to 1.8 mm.

The team could not get the average below 1 mm, and pointed to other sources such as wrong link lengths and bending under load.

## Check the whole setup, not just the arm

Temperature matters as metal and lubricant warm up. The ÉTS team needed 130 minutes of warm-up in its own conditions before an IRB 120 reached a stable temperature.

Their measured repeatability, for the arm working with an indoor positioning system that used infrared lasers, averaged about 0.031 mm. That does not contradict the 0.01 mm on the data sheet. It is the spread of a whole system, including the noise of the measuring equipment.

On your own floor, measure what the job needs, with its real tool, load and speed.
