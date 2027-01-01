---
title: "Robot Singularity: Why an Arm Stops or Whips Around"
description: "Why a six-axis robot can stall or spin its wrist on a straight-line move, the three places it happens, and practical ways to program around it."
topic: industrial-robotics
pubDate: 2027-01-01T18:11:09Z
guide: true
image:
  src: ../../../assets/illustrations/articles/what-is-a-robot-singularity.webp
  alt: "A robot arm stretched straight to the edge of its reach, a singularity marked by a red elbow"
sources:
  - title: "Northwestern University: Lynch and Park, Modern Robotics (preprint PDF)"
    url: https://hades.mech.northwestern.edu/images/2/25/MR-v2.pdf
  - title: "ABB: RAPID instructions, functions and data types, RobotWare 5.13 (PDF)"
    url: https://library.e.abb.com/public/688894b98123f87bc1257cc50044e809/Technical%20reference%20manual_RAPID_3HAC16581-1_revJ_en.pdf
  - title: "Universal Robots: singularity, UR10e user manual"
    url: https://www.universal-robots.com/manuals/EN/HTML/SW5_23/Content/prod-usr-man/complianceUR10e/singularity_prevention.htm
  - title: "Universal Robots: what is a singularity?"
    url: https://www.universal-robots.com/articles/ur/what-is-a-singularity
  - title: "Robohub: 3 types of robot singularities and how to avoid them"
    url: https://robohub.org/3-types-of-robot-singularities-and-how-to-avoid-them/
  - title: "UC San Diego: Buss, inverse kinematics with damped least squares (PDF)"
    url: https://mathweb.ucsd.edu/~sbuss/ResearchWeb/ikmethods/iksurvey.pdf
  - title: "ABB: IRB 120 data sheet"
    url: https://library.e.abb.com/public/7994e7a9604e4b8c98a92dd90be271e1/IRB%20120_Datasheet_US%20Letter.pdf
keyPoints:
  - "At a singularity the arm loses the ability to move its tool in at least one direction, however its joints turn."
  - "Close to a singularity, a slow straight-line move can demand very fast joint motion."
  - "Moving away from the pose, tilting the tool or using a joint move often avoids the problem."
faq:
  - q: "Is a singularity a fault in the robot?"
    a: "No. It is a property of the arm's geometry. A perfectly built and calibrated arm still has poses where some direction of tool motion is lost."
  - q: "What is a wrist singularity?"
    a: "It happens when the axes of joints 4 and 6 line up, which on an ABB robot means joint 5 is at 0 degrees. Two joints then produce the same motion."
  - q: "Can software remove singularities?"
    a: "It can soften them, for example by slowing the tool or letting its orientation drift from the program. The lost direction at the exact pose does not come back."
---

A robot is welding along a straight seam, slowly and smoothly. Halfway along, its wrist suddenly tries to flip over, or the controller stops with an error. Every point of the seam is within reach.

It has run into a **singularity**: a pose where it loses the ability to move its tool in some direction. Near that pose, a small movement of the tool can require a huge movement of the joints, faster than the motors can turn.

## The tool moves in straight lines, the joints only turn

A programmer thinks about the tool: go 200 mm to the right and keep the torch pointing down. The robot has no "go right" motor. It has joints, and in the common [articulated robot](/robotics-automation/types-of-industrial-robots/) all six of them rotate.

So the controller has to translate. For each small step along the line, it works out how fast each joint must turn. The table of numbers that links joint speeds to tool speed is called the **Jacobian**, and it changes with every pose.

Lynch and Park, in the textbook Modern Robotics, define a singularity through that table: a posture where the robot loses the ability to move instantaneously in one or more directions. Joints that should push the tool in different directions end up overlapping.

## Your own elbow shows the idea

Take an arm with only a shoulder and an elbow, moving on a flat table. With the elbow bent, the two joints move your hand in different directions. Combine them and the hand can go anywhere nearby.

Now stretch the arm straight. Turning the shoulder moves your hand sideways. Bending the elbow, at that first instant, also moves it sideways. Neither can push the hand farther out, or pull it straight back in.

The textbook's two-link arm does exactly this when the elbow angle is 0 or 180 degrees, which means fully stretched or folded back.

## A worked example: the elbow near full stretch

Here is an example arm with two links of 500 mm each. You want the tip to move straight away from the shoulder at 250 mm per second.

Call the elbow bend **b**, with 0 meaning straight. The distance from shoulder to tip is 1,000 mm × cos(b ÷ 2). Working out how that distance changes gives the elbow speed you need:

**Elbow speed = tip speed ÷ (500 mm × sin(b ÷ 2))**

The result is in radians per second. Multiply by 57.3 to get degrees per second.

| Elbow bend | Shoulder to tip | Elbow speed needed |
| --- | --- | --- |
| 90° | 707 mm | 41° per second |
| 30° | 966 mm | 111° per second |
| 10° | 996 mm | 329° per second |
| 2° | 999.8 mm | 1,641° per second |

The tip speed never changed. Only the pose did. At 0 degrees the formula divides by zero: no elbow speed, however high, moves the tip outward.

For scale, ABB lists a top speed of 250° per second for each of the first three joints of its small IRB 120 robot. At that limit, our example arm could no longer keep the pace once the elbow bend fell below about 13 degrees, in the last 7 mm of reach.

## The three places it happens on a six-axis arm

Robot makers and programmers usually name three kinds, after the part of the arm involved.

| Name | The pose | What you may see |
| --- | --- | --- |
| Wrist | Axes of joints 4 and 6 in one line | Joints 4 and 6 try to spin quickly |
| Shoulder | Center of the wrist on the axis of joint 1 | The base and joint 4 try to swing around |
| Elbow | Arm stretched to the edge of its reach | The arm cannot go farther and may stall |

### Why the wrist is the usual trap

A typical wrist has three joints: one that rolls the forearm (joint 4), one that bends (joint 5) and one that rolls the tool flange (joint 6). When joint 5 is straight, joints 4 and 6 spin around the same line.

Turn joint 4 forward by 30 degrees and joint 6 back by 30 degrees, and the tool does not move at all. To tilt the tool in the missing direction, joint 4 first has to swing around so that joint 5 bends the right way. A straight-line program leaves no time for that swing.

This pose can sit in the middle of the work area, for example when the tool points the same way as the forearm.

### The shoulder and the edges of the workspace

When the wrist passes over or under the base axis, a short sideways move of the tool can require the whole robot to turn around. Universal Robots describes this in its own terms: linear moves just outside the central column above and below the base can need very high base speed for a slow tool speed.

The company also groups the outer limit of reach under singularities: near the edge, the arm may reach a point but not with every tool orientation.

## Ways to program around it

1. **Move the work.** Keep the path clear of full stretch and of the column over the base.
2. **Tilt the tool.** Mounting the [end effector](/guide/glossary/#end-effector), the part that holds the tool, at a slight angle can keep joint 5 away from zero. Robohub reports that 5 to 15 degrees on a spray gun can sometimes be enough.
3. **Use a joint move.** If the tool does not need a straight path, command target joint angles. Universal Robots recommends its MoveJ command with joint angles for this.
4. **Let the orientation drift.** ABB's RAPID language has the instruction SingArea \Wrist. The tool follows the programmed path, but its orientation deviates somewhat to get past the wrist pose.
5. **Slow down.** Some controllers reduce tool speed near the pose, which can still spoil the coating in a painting job.

The ABB option is off by default on its six-axis robots. With it off, ABB's manual says one or more axes may make a sweeping movement and the speed drops. It suits only a process that can accept a change of tool angle.

## What the math can and cannot fix

Software can use a method called **damped least squares**. Instead of insisting on the exact tool motion, it also penalizes large joint movements. Samuel Buss of the University of California San Diego explains that it can stay numerically stable near singularities, but the damping must be chosen with care. Too much makes progress toward the target slow.

That is a trade, not a cure: the tool gives up some precision on its path so the joints can stay calm. This is a different matter from [robot accuracy and repeatability](/robotics-automation/robot-accuracy-vs-repeatability/).

## Treat it as a safety matter

The UR10e manual warns that the arm can stop, or make very sudden and fast movements, when approaching and leaving a singularity. It tells users to make sure such motion cannot create hazards for anyone within range of the arm, the tool or the part, and to set safety limits for the speed and acceleration of the elbow.

Watch joints 4 and 6 while testing a path slowly. A wrist that turns quickly while the tool barely moves is a sign that the path runs too close.
