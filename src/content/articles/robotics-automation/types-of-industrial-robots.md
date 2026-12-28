---
title: "Types of Industrial Robots and How to Choose One"
description: "Articulated, SCARA, delta, Cartesian and collaborative robots each suit a different job. Compare their motion, reach, payload and safety."
topic: industrial-robotics
pubDate: 2026-12-27T23:36:00Z
guide: true
image:
  src: ../../../assets/illustrations/articles/types-of-industrial-robots.webp
  alt: "Four industrial robots with red tools: an articulated arm, a Cartesian frame, a delta robot and a SCARA"
sources:
  - title: "International Federation of Robotics: World Robotics 2026, executive summary (PDF)"
    url: https://ifr.org/img/worldrobotics/Executive_Summary_WR_2026_-_Industrial_Robots.pdf
  - title: "International Federation of Robotics: industrial robots, definitions"
    url: https://ifr.org/industrial-robots
  - title: "OSHA: robotics"
    url: https://www.osha.gov/robotics
  - title: "The Henry Ford: first Unimate robot installed on an assembly line, 1961"
    url: https://www.thehenryford.org/collections/explore/artifact/183434
keyPoints:
  - "The way the joints are arranged decides what a robot does well."
  - "Six axes let a robot reach a point from any direction, but many jobs need only four."
  - "Payload includes the gripper, and cycle time often matters more than top speed."
faq:
  - q: "What is the most common type of industrial robot?"
    a: "The articulated robot, which looks like an arm with several rotating joints. It is flexible enough for welding, handling, painting and machine loading."
  - q: "What is a cobot?"
    a: "A collaborative robot is designed to work near people, with limited force and speed. It is not automatically safe. A sharp tool or a heavy part can still injure someone, so each application needs its own risk assessment."
  - q: "How accurate are industrial robots?"
    a: "Makers usually quote repeatability, which is how closely the robot returns to a taught point. A few hundredths of a millimeter is common. Accuracy, reaching a point given only as coordinates, is normally worse."
---

In 1961, a hydraulic arm called Unimate went to work at a General Motors plant in New Jersey, unloading a die-casting machine. The job was hot, heavy and dull, which made it perfect for a robot.

At the end of 2025, about 5.08 million industrial robots were in operation around the world, according to the International Federation of Robotics. They still do hot, heavy and dull work, and a good deal more. But they come in very different shapes, and the shape matters.

## What counts as an industrial robot?

The federation uses an international definition. In short, it is an automatically controlled machine that can be reprogrammed, can be used for different tasks and moves in three or more axes.

An **axis** is one independent way of moving. Three axes are enough to reach any point in a space. Three more let the tool face any direction once it gets there. That is why six is such a common number.

## The main types

### Articulated robots

These resemble a human arm, with a waist, a shoulder, an elbow and a wrist. All the joints rotate. They can reach around obstacles and approach a part from almost any angle, so they suit welding, painting, handling and machine loading. The price of that freedom is complexity. Each joint adds a little error, and the arm is less stiff when it is stretched out.

### SCARA robots

A SCARA has two parallel joints that swing in a flat plane, plus a vertical movement. It is flexible sideways and stiff up and down. That is just what you need to push a component into a circuit board or drive a screw. It is fast and compact, but it cannot tilt a part.

### Delta robots

A delta hangs above the work like a spider, with three light arms joined to one small platform. The heavy motors stay fixed on the frame, so the moving part weighs very little and can accelerate hard. You will find deltas picking chocolates and pills from a conveyor. They carry small loads over a small area.

### Cartesian robots

These move along straight rails: left and right, forward and back, up and down. They are simple, stiff and easy to extend, even to many meters. They need a frame larger than the work area. A 3D printer is a small member of the same family.

### Collaborative robots

A cobot is usually an articulated arm with limited force, rounded edges and sensors that notice contact. It can share a space with people when a risk assessment allows it. It is slower and carries less than a conventional robot of similar size.

| Type | Best at | Weak point |
| --- | --- | --- |
| Articulated | Reaching at any angle | Complex, less stiff when extended |
| SCARA | Fast assembly from above | Cannot tilt the part |
| Delta | Very fast picking | Small loads and area |
| Cartesian | Large areas, straight lines | Needs a big frame |
| Collaborative | Working near people | Lower speed and payload |

## Choosing one: a worked example

A factory wants to move boxes of 8 kilograms from a conveyor to a pallet, 12 boxes a minute.

1. **Payload.** The gripper weighs 4 kilograms. The robot must carry 8 + 4 = 12 kilograms. With a margin, look for 15 or more. Forgetting the gripper is the most common error.
2. **Cycle time.** Twelve boxes a minute leaves 60 ÷ 12 = 5 seconds for each one. That has to include the trip there, the grip, the release and the trip back.
3. **Reach.** The far corner of the pallet is 1.8 meters away, and the top layer is high. A longer arm may be needed than the floor plan suggests.
4. **Orientation.** Boxes stay flat, so four axes are enough. A six-axis robot would work, but you would pay for two joints that you do not use.

The answer is a four-axis palletizing robot. If the boxes weighed 200 grams and arrived in random positions at 100 a minute, a delta with a camera would win.

## Repeatability and accuracy

A robot that returns to the same spot within 0.05 mm has good **repeatability**. That does not mean it can go to a coordinate typed into a computer with the same precision. That is **accuracy**, and it is usually worse, because real arms differ slightly from their drawings.

If a person teaches each point by hand, repeatability is what counts. If a program is written offline from a [CAD model](/engineering-software/how-parametric-cad-works/), accuracy becomes important, and the robot may need calibration.

## Safety is about the whole cell

OSHA, the US workplace safety agency, notes that many robot accidents happen outside normal production, during programming, maintenance, testing or setup. That is when people step inside the fence.

So the arm is only one part of the risk. The [end effector](/guide/glossary/#end-effector), the part it holds, the clamps and the conveyor must be assessed as well. A gentle robot holding a knife is not gentle.

## Who uses them?

In 2025, factories installed 603,307 new robots, 11% more than the year before. Asia took 76% of them, and China alone installed 354,226. The electrical and electronics industry was the largest customer, with 142,235 units, closely followed by the automotive industry.

## Before you buy

Ask whether the job needs a robot at all. A chute, a cylinder or a simple conveyor may do it for a tenth of the cost. A robot earns its place when the task changes, when the movement is complex or when the work is hard on people. The best projects start with the process and end with the robot, not the other way around.
