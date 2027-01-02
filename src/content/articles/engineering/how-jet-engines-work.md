---
title: "How Does a Jet Engine Work? Fire in a Fast Wind"
description: "How a jet engine squeezes air, keeps a flame alive in a fast stream and runs turbine blades in gas hot enough to melt them, with the thrust math."
topic: aviation-space
pubDate: 2027-01-02T10:12:55Z
guide: true
image:
  src: ../../../assets/illustrations/articles/how-jet-engines-work.webp
  alt: "A jet engine cut open, with a large fan, rows of compressor blades, a red combustion chamber, turbine wheels and a central shaft"
sources:
  - title: "NASA Glenn Research Center: turbojet engine"
    url: https://www.grc.nasa.gov/www/k-12/airplane/aturbj.html
  - title: "NASA Glenn Research Center: thrust equation"
    url: https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/thrust-force/
  - title: "FAA: Powerplant Handbook, chapter 1, aircraft engines"
    url: https://www.faa.gov/sites/faa.gov/files/03_amtp_ch1.pdf
  - title: "FAA: Powerplant Handbook, chapter 5, ignition and starting systems"
    url: https://www.faa.gov/sites/faa.gov/files/07_amtp_ch5.pdf
  - title: "FAA: Pilot's Handbook of Aeronautical Knowledge, chapter 7, aircraft systems"
    url: https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/phak/09_phak_ch7.pdf
  - title: "US DOE NETL: Gas Turbine Handbook, conventional combustion"
    url: https://www.netl.doe.gov/sites/default/files/gas-turbine-handbook/3-2-1-1.pdf
  - title: "US DOE NETL: Gas Turbine Handbook, cooling of turbine blades and vanes"
    url: https://netl.doe.gov/sites/default/files/gas-turbine-handbook/4-2-2-2.pdf
  - title: "GE Aerospace: GE9X engine"
    url: https://www.geaerospace.com/commercial/aircraft-engines/ge9x
keyPoints:
  - "A jet engine compresses air, heats it by burning fuel and lets a turbine take just enough energy to keep the compressor turning."
  - "The flame survives because the air is slowed and swirled, so hot gas keeps flowing back to light the fresh fuel."
  - "Turbine blades can sit in gas hotter than their melting point because air from the compressor cools them."
faq:
  - q: "How does a jet engine start?"
    a: "A starter motor or a small air turbine spins the compressor until air flows through the engine. Then the ignition and fuel come on. The starter keeps helping until the engine can speed up by itself, and after that the flame keeps itself going."
  - q: "What is the difference between a turbojet and a turbofan?"
    a: "A turbojet sends all its air through the compressor, burner and turbine. A turbofan adds a large fan driven by an extra turbine, and much of the fan's air goes around the core instead of through it. Almost all airliners use turbofans."
  - q: "Why do turbine blades not melt?"
    a: "Air taken from the compressor passes through hollow blades and leaves through small holes on the surface. A US Department of Energy handbook gives an example of gas at 1,500 °C, cooling air at about 650 °C and blades held near 1,000 °C."
  - q: "Can the flame in a jet engine go out?"
    a: "Yes. It is called a flameout. It can happen when the mixture has far too much or too little fuel, when the airflow is not enough or when the fuel supply is interrupted. The crew may try to restart the engine in flight."
  - q: "Does the fire raise the pressure inside a jet engine?"
    a: "No. The compressor raises the pressure. In the burner the temperature rises while the pressure drops slightly, unlike in the closed cylinder of a car engine."
---

Inside the engine of an airliner, some metal blades spin in gas that is hotter than their own melting point. Just ahead of them, a fire burns in a stream of air that arrives fast enough to blow it out. And no spark keeps that fire alive.

The short answer is that a jet engine is a continuous chain of four jobs. It squeezes air, burns fuel in it, uses part of the hot gas to drive the squeezer, and throws the rest out the back. Throwing gas backward pushes the engine forward.

## The simplest version: heat a tube of air

Start with an open tube and light a fire in the middle. The air gets hot and expands. But nothing tells it which way to go, so it spills out of both ends. The push is weak.

A toy balloon does better. Let go of the neck and the balloon flies one way while air rushes out the other. Engines work by the same rule: accelerate a mass of gas backward, and a force acts forward. The comparison stops there. A balloon spends a store of pressure and then falls. A jet engine has to make its pressure fresh, every second, for hours, while the front stays open.

So the tube needs something at the front that drives air in and holds the pressure behind it. That part is the compressor.

## Squeezing air with rows of small wings

A modern large engine uses an axial compressor: air flows along the shaft through row after row of blades. Each blade is shaped like a small wing. Rows on the shaft spin and give the air speed. Fixed rows between them, called stators, slow that speed down and turn it into pressure. They also straighten the flow before the next spinning row.

One spinning row and one fixed row make a stage. The gain per stage is small, about 1.25 times in pressure, according to the FAA's powerplant handbook. The gains multiply, so engines stack many stages. GE Aerospace gives an overall pressure ratio of 60 to 1 for its GE9X engine. The air at the back of that compressor is at up to about 60 times the pressure at the front, and squeezing has already made it hot, just as compression does in [a heat pump](/engineering/how-heat-pumps-work/).

All this takes a great deal of power.

## The clever idea: a windmill in the exhaust

Put a turbine behind the fire. A turbine is a wheel of blades that the gas pushes around, much as wind turns [a wind turbine](/energy/how-wind-turbines-work/). Join it to the compressor with a shaft. Now the engine drives its own compressor.

Fuel adds energy between the two, so this is no perpetual motion trick. The insight that makes the whole machine work is that **the hot gas leaving the fire gives back more work than it took to squeeze the same air while it was cooler**. Heated gas takes up much more room, so it pushes harder on the turbine as it expands. The surplus is what moves the airplane.

The turbine takes a large share. The FAA says about two thirds of the energy released in combustion goes to drive the core compressor.

The loop also explains why a jet engine cannot simply be switched on. At rest there is no airflow. A starter motor, or a small turbine fed with compressed air, first spins the compressor. Then ignition and fuel come on. The starter keeps pushing until the turbine can speed the engine up alone. Cut it off too early and the engine may hang or even slow down.

## How the flame stays lit

Air leaves the compressor moving fast. Fire in that stream would be carried away. The engine deals with this in two steps.

First, a widening passage called the diffuser slows the air and raises its pressure a little more.

Second, the burner builds a sheltered pocket. Air enters around each fuel nozzle through angled vanes, which set it swirling. The swirl flings air outward and leaves low pressure along the center. Gas from farther downstream flows **backward** into that low spot. It is very hot, and it lights the fresh fuel and air as they arrive. A US Department of Energy handbook calls this recirculation zone an "aerodynamic spark plug". An electric igniter is needed to start the fire. After that the fire sustains itself.

Only part of the air goes through that swirl. In the handbook's description of a conventional burner, the air is split into four streams of about a quarter each:

| Stream of air | What it does |
| --- | --- |
| Swirler | Mixes with the fuel and creates the backward flow |
| First ring of jets | Closes off the swirling zone and adds air to it |
| Liner cooling | Flows along the metal wall to keep it from failing |
| Dilution jets | Cools the gas before it reaches the turbine |

The first zone is kept fuel rich, which helps the flame hold. The later air finishes the burning and lowers the temperature. Overall the fuel is a tiny part of the flow. NASA's example for a typical jet is 100 pounds of air per second with only 2 pounds of fuel.

A common mistake is to think the fire raises the pressure, as it does in a car cylinder. It does not. The burner is open at both ends. The temperature shoots up, the gas expands and speeds onward, and the pressure falls slightly. Pressure is the compressor's job.

## Blades in gas that could melt them

A hotter gas gives a better engine. It also destroys metal. The Department of Energy handbook puts the gas entering an advanced turbine at up to 1,500 °C (about 2,700 °F), which is above the melting temperature of the metal blades.

The fix sounds backward: cool them with air at about 650 °C (1,200 °F). That is far hotter than a home oven, yet far cooler than the gas. It is bled from the compressor, so it arrives with enough pressure to be forced into the turbine.

The blades are hollow. Air runs through passages inside them and takes heat away. It then leaks out through small holes and forms a thin film over the surface, between the metal and the flame gas. In the handbook's example, this holds the blades near 1,000 °C (1,800 °F).

The margin is thin. The same handbook reports a widely accepted rule that a blade's life can be cut in half if its metal temperature is predicted wrong by only 30 °C. Materials that stand more heat help too. GE says the GE9X uses ceramic matrix composites, a kind of fiber-reinforced ceramic, in its burner and high-pressure turbine.

## The big fan, and the math behind it

The machine described so far is a turbojet. It makes a narrow, very fast jet. Airliners use a turbofan: an extra turbine at the back turns a large fan at the front, through a shaft that runs inside the first one. Some fan air enters the core. The rest goes around it.

The ratio of air going around to air going through is the bypass ratio. GE gives about 10 to 1 for the GE9X, so for each kilogram through the core, about ten go around. The FAA says a turbofan's fan produces about 80 percent of the thrust.

Why add so much hardware? With the engine standing still and the exhaust pressure matched to the outside air, thrust is simply the mass flowing each second times the speed it is given. These are example values, not a real engine:

1. Small fast jet: 100 kg/s × 600 m/s = 60,000 N
2. Large slow jet: 300 kg/s × 200 m/s = 60,000 N

The thrust is the same. Now work out the power carried away by the moving gas, which is half the mass flow times the speed squared:

1. Small fast jet: 0.5 × 100 × 600² = 18,000,000 W, or 18 MW
2. Large slow jet: 0.5 × 300 × 200² = 6,000,000 W, or 6 MW

Moving three times as much air, three times more slowly, gives the same push for one third of the power put into the jet. Fuel pays for that power. This is the reason airliner engines have such wide mouths, and why the slower stream is also quieter. In flight the sum also has to subtract the speed of the incoming air, but the idea holds.

The GE9X shows how the work is shared. It lists a fan, 3 booster stages and 11 compressor stages. Behind the burner are 2 high-pressure turbine stages and 6 low-pressure ones. The first two drive the inner compressor, and the other six drive the fan end.

## Where it can go wrong

Forcing air toward higher pressure is a weak point. A compressor blade works only if the air meets it at a suitable angle, which depends on both the airflow and the spin speed. If the angle gets too steep, the flow breaks away, just as on a stalling wing. Air in the compressor slows and can even reverse. This is a compressor stall, and a brief one may sound like a loud bang. A steady one can damage the engine quickly. Many engines reduce the risk with vanes that change angle to suit the speed.

The flame can also go out, which is called a flameout. Too much fuel, too little fuel, too little air or a broken fuel supply can do it.

Today's limits are mostly heat and materials. Higher temperature and pressure improve efficiency, but blade life drops as temperature climbs. Thrust also falls with altitude: the cold helps, but the thinner air means less mass through the engine.

## What to look for at the airport

From a terminal window, or from your seat before boarding, look at an airliner engine from the front and side. The wide disk of blades you see is the fan, not the compressor. At the back, many airliner engines show a smaller nozzle or cone poking out of the center of the wide outer casing. That inner part carries the hot gas from the core. The ring around it carries the fan air that never touched the fire.

Only look from public areas. Near a running engine, even at idle, the intake can pull a person in and the exhaust can knock one down.
