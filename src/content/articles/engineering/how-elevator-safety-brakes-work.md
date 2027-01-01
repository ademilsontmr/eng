---
title: "What Stops an Elevator If the Cable Breaks?"
description: "How an elevator safety brake grips the guide rails: the speed governor, the wedge, the spring and the math of a stop that is firm but not violent."
topic: mechanical-engineering
pubDate: 2027-01-01T10:12:07Z
guide: true
image:
  src: ../../../assets/illustrations/articles/how-elevator-safety-brakes-work.webp
  alt: "An elevator car with broken ropes, held on two guide rails by red wedges, with the governor rope beside it"
sources:
  - title: "Google Patents: US31128A, E. G. Otis, improvement in hoisting apparatus (1861)"
    url: https://patents.google.com/patent/US31128A/en
  - title: "ASME: Elisha Graves Otis"
    url: https://www.asme.org/topics-resources/content/elisha-graves-otis
  - title: "J. P. Andrew, Transportation Systems in Buildings: Uncontrolled Overspeed"
    url: https://journals.northampton.ac.uk/index.php/tsib/article/download/168/113/784
  - title: "California Code of Regulations, Title 8, Section 3035: car and counterweight safeties"
    url: https://www.dir.ca.gov/Title8/3035.html
  - title: "California Code of Regulations, Title 8, Section 3036: governors"
    url: https://www.dir.ca.gov/Title8/3036.html
  - title: "Google Patents: US5653312A, elevator governor"
    url: https://patents.google.com/patent/US5653312A/en
  - title: "Google Patents: EP0841280B1, safety gear"
    url: https://patents.google.com/patent/EP0841280B1/en
  - title: "TK Elevator: counterweights"
    url: https://www.tkelevator.com/us-en/tools/classroom-on-demand/counterweights.html
keyPoints:
  - "A safety gear under the car grips the steel guide rails, so stopping does not depend on the ropes that failed."
  - "A separate governor rope measures the car's speed and triggers the gear when the car goes too fast."
  - "A spring limits how hard the gear squeezes, which keeps the stop from being needlessly violent."
faq:
  - q: "Can an elevator fall if the cable snaps?"
    a: "The safety gear is there to prevent it. It is attached to the car, grips the guide rails and must be able to stop and hold the car with its rated load without help from the hoist ropes. A paper by J. P. Andrew calls suspension failure almost unknown."
  - q: "Does the safety brake work when the elevator goes up too fast?"
    a: "Not the car safety described in California's rules for existing elevators, which say safeties shall not stop an ascending car. Upward overspeed is handled by other means, such as cutting power to the machine brake, a safety on the counterweight or a brake that clamps the ropes."
  - q: "Is the safety gear what holds the elevator at each floor?"
    a: "No. In normal service the brake on the hoist machine holds the car. The safety gear is an emergency device that engages on the rails when the car goes too fast or, on some designs, when the ropes go slack."
  - q: "Who invented the elevator safety brake?"
    a: "Elisha Otis built a safety device for hoists in the early 1850s and showed it at the Crystal Palace in New York in 1854, having the rope cut while standing on the platform. A US patent for an Otis hoisting apparatus followed in January 1861."
---

A passenger elevator hangs from ropes, high above a pit, in a shaft that you cannot see. The obvious fear is that the rope breaks. The obvious fix, a second rope, only moves the problem: ropes can fail together, and a winch or its brake can fail while every rope is fine.

The answer is to stop the car without using the ropes at all. Steel guide rails run the full height of the shaft to keep the car from swinging. Under or inside the car frame sits a device called the safety gear. If the car goes too fast downward, the gear clamps onto those rails and friction brings the car to rest.

The hard part is everything hidden in that sentence. Something has to notice the fall, even with no electricity. Then the gear has to grip hard enough to hold a loaded car, but not so hard that it hurts the people inside.

## The first version: a spring held back by the rope

The simplest design needs no speed sensor. It uses the rope's own pull.

Elisha Otis used a wagon spring on the platform of a hoist. While the rope held, the weight of the platform kept the spring bent. When the rope was cut, the spring snapped open and its ends caught in saw-toothed bars on both sides of the shaft. In 1854, at the Crystal Palace in New York, Otis had the rope cut with an axe while standing on the platform. It fell only a few inches.

The patent granted in January 1861 shows the same logic with more parts. A spring tries to push catches, called pawls, into toothed racks on two uprights. The pull of the lifting rope holds them back. Nothing has to be switched on in an emergency. Losing the rope is what lets the catches go.

## Where the simple version fails

A design that watches only the rope is blind to one whole class of accident. Suppose the ropes are fine but the machine's brake fails. The ropes stay tight, the spring stays bent, and the car speeds up with nothing to trigger the catches.

It is also rough. Catches dropping into teeth stop a platform almost at once. That is tolerable at a crawl. At the speed of a modern elevator, a sudden stop is an impact.

So engineers changed both halves. The trigger now watches speed, not rope tension. The grip now slides along a smooth rail instead of hooking into teeth.

## A second rope that only measures speed

The trigger is the overspeed governor, a wheel usually mounted at the top of the shaft. A thin endless rope, separate from the ropes that carry the load, runs over that wheel and down to a weighted pulley near the bottom. One point of the loop is fastened to the car. As the car moves, the rope moves with it and spins the wheel.

On the wheel are two hinged weights, called flyweights, held in by a spring. The faster the wheel turns, the more the weights swing outward, like a child's arms on a spinning merry-go-round. The governor acts in two steps:

1. At the first set speed, a weight trips a switch. Power is removed from the hoist motor and its brake, so the brake closes.
2. If the car keeps speeding up, the weights swing farther and release a catch that clamps the governor rope.

Now comes the neat part. The governor rope has stopped, but the car has not. The rope therefore tugs backward on a lever on the car, and that tug sets the safety gear. The falling car pulls its own trigger, and the second step needs no electricity.

A car seat belt is a fair comparison: it feeds out freely when pulled gently and locks when something goes wrong. The comparison stops there. A seat belt reel reacts to a sudden jerk, while a governor reacts to how fast the car is moving.

California's rules for existing elevators show how the speeds are spaced. Governors must trip at no less than 115% of the rated speed, which is the speed the elevator is designed to travel. For a car rated at 500 feet per minute, the table allows the governor to trip at up to 625, with the electrical switch opening on the way down at up to 563. The trip speed setting is sealed after testing.

## A wedge that tightens itself, and a spring that says enough

The governor rope cannot pull very hard. Holding a car of a few tonnes takes a far larger force. The gear gets it from the car's own motion.

Inside each safety block, the rail passes between a braking surface and a wedge or roller that sits on a sloped track. The governor rope only has to lift that roller until it touches the rail. From then on, friction with the rail drags it farther along the slope, which squeezes the rail harder against the braking surface. A doorstop works in a similar way: the more the door pushes, the tighter it jams.

Left alone, that would keep tightening into a violent stop. So the roller reaches an end stop, and the squeeze is set by a spring. The force builds steadily and then stays roughly constant while the car slides to rest.

That is the idea that makes modern safety gear work: **let the car's motion apply the brake, but let a spring decide how hard.** Without the first half, engineers would need a powerful actuator and a power supply that survives the accident. Without the second, the stop would depend on how violently the wedge happened to jam.

| Type of safety | How it grips | Stop |
| --- | --- | --- |
| Instantaneous (California's Type A) | Pressure rises rapidly, with no spring to limit it | Very short, allowed up to 150 feet per minute |
| Progressive (California's Type B) | Limited pressure through the stop | A longer slide, for faster elevators |

## The math: why stopping fast is not the goal

Many people assume a better safety brake stops the car in a shorter distance. The rules say otherwise: for Type B safeties, California sets a minimum stopping distance as well as a maximum.

Take the 500 feet per minute car. Its highest trip speed, 625 feet per minute, is 3.18 meters per second. The table requires a slide of at least 1 foot 8 inches (0.51 m) and at most 5 feet 8 inches (1.73 m). For a steady stop, the deceleration is the speed squared divided by twice the distance:

- Shortest slide: 3.18² ÷ (2 × 0.51) = 9.9 m/s², about 1 g
- Longest slide: 3.18² ÷ (2 × 1.73) = 2.9 m/s², about 0.3 g

Here g is the acceleration of gravity, 9.81 m/s². This is a simplification that ignores speed gained before the gear bites. Still, the window is clear: too short a slide hits the passengers hard, and too long a slide may use up the shaft. The European standard, as quoted by lift engineer J. P. Andrew, sets a similar range for a free fall with rated load: an average of 0.2 g to 1 g.

The same speed also tells how soon a free-falling car would reach the trip point. Starting from rest with no ropes at all, it reaches 3.18 m/s after about 0.32 seconds and 0.51 meters, before counting the time the parts take to move.

## What the spring cannot know

The spring sets a force, but the car's mass changes with every trip. Use example numbers: a car of 1,000 kg that can carry 800 kg, with gear set to stop it at 0.6 g when fully loaded and falling freely.

The gear must support the weight and also slow it:

- Force = 1,800 kg × (9.81 + 0.6 × 9.81) = 28,253 newtons, about 28 kN

Now put only one 75 kg passenger inside, for a total of 1,075 kg, and apply the same force:

- Deceleration = 28,253 ÷ 1,075 − 9.81 = 16.5 m/s², about 1.7 g

The lightly loaded car stops much harder than the full one. Andrew's paper makes this point: a safety gear is essential when the suspension fails, yet it is not a gentle way to stop a car. With the ropes still attached, the counterweight changes the sum and softens the result, but the ropes cannot be counted on.

## The fall can also go upward

The car is balanced by a counterweight on the other end of the ropes. According to TK Elevator, it weighs as much as the car plus 40% to 50% of the rated load. This saves the [electric motor that drives the hoist](/engineering/how-electric-motors-work/) a great deal of work.

It also means that a nearly empty car is lighter than its counterweight. If the machine brake fails, that car runs **up**, not down. A safety gear that grips only downward does not help, and California's rules say safeties shall not stop an ascending car. Protection comes from elsewhere: cutting power so the machine brake closes, a safety gear and governor on the counterweight, or a rope brake that clamps the hoist ropes directly.

A rope brake has its own limit. It can produce a smoother stop when the ropes are intact, Andrew shows, but it is not suited to stopping a car whose ropes have failed. That is why it adds to the safety gear and does not replace it.

After a safety gear acts, the elevator does not simply carry on. The gear opens a switch as it engages, and California requires that this switch not reset until the gear is back in its running position. Unlike [regenerative braking in an electric car](/energy/how-regenerative-braking-works/), which recovers energy, this stop turns the motion into heat and wear at the rail. It is built for the rare bad day, and the gear must be field tested before a new installation gets its permit.

## What to look for in a glass elevator

In an elevator with a glass car or an open shaft, look without touching anything. The rigid rails beside the car are the guide rails, the surfaces the safety gear would grip. Among the moving ropes, look for a thin one that forms its own loop and joins the car at one side. That is likely the governor rope. In California it can be as thin as 3/8 inch (9.5 mm), because it carries no passengers. It only has to tell the wheel how fast the car is going and, on a bad day, pull one lever.
