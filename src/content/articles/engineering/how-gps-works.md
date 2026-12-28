---
title: "How GPS Works: Your Phone Finds Itself With Time"
description: "How a phone finds its position from satellite clocks: the fourth satellite trick, signals weaker than noise and why Einstein matters."
topic: aviation-space
pubDate: 2026-12-28T12:10:14Z
guide: true
image:
  src: ../../../assets/illustrations/articles/how-gps-works.webp
  alt: "Four satellites, each with a clock, sending radio signals to a phone whose map shows its position with a red pin"
sources:
  - title: "GPS.gov: IS-GPS-200N, the GPS signal interface specification"
    url: https://www.gps.gov/sites/default/files/2025-07/IS-GPS-200N.pdf
  - title: "GPS.gov: Standard Positioning Service performance standard, 2020"
    url: https://www.gps.gov/sites/default/files/2025-07/2020-SPS-performance-standard.pdf
  - title: "ESA Navipedia: an intuitive approach to satellite positioning"
    url: https://gssc.esa.int/navipedia/index.php/An_intuitive_approach_to_the_GNSS_positioning
  - title: "ESA Navipedia: GPS navigation message"
    url: https://gssc.esa.int/navipedia/index.php/GPS_Navigation_Message
  - title: "ESA Navipedia: receiver types, including assisted positioning"
    url: https://gssc.esa.int/navipedia/index.php/Receiver_Types
  - title: "NIST: putting Einstein to the test with atomic clocks"
    url: https://www.nist.gov/atomic-clocks/a-powerful-tool-for-science/putting-einstein-test
  - title: "GPS.gov: GPS accuracy"
    url: https://www.gps.gov/gps-accuracy
  - title: "GPS.gov: frequently asked questions"
    url: https://www.gps.gov/faq
keyPoints:
  - "A GPS receiver turns the travel time of radio signals into distances from satellites."
  - "A fourth satellite lets the receiver work out the error of its own cheap clock."
  - "Satellite clocks are set slightly slow before launch to allow for relativity."
faq:
  - q: "Does GPS need mobile data or an internet connection?"
    a: "No. The satellites broadcast everything a receiver needs to compute a position. A network connection can deliver orbit data sooner, which shortens the wait for the first position."
  - q: "Can GPS satellites see or track my phone?"
    a: "No. The satellites only broadcast, like lighthouses, and do not track anything on the ground. Your phone or its apps may share your location by other means, such as the mobile network."
  - q: "Why does GPS need four satellites and not three?"
    a: "Three distances could fix a point in space if the receiver had a perfect clock. It does not, so its clock error is a fourth unknown, and a fourth measurement is needed to solve for it."
  - q: "Why is GPS worse between tall buildings?"
    a: "Buildings block some satellites and reflect the signals of others. A reflected signal travels a longer path, so the distance measured from it is too long."
---

A satellite about 20,200 kilometers up sends a radio signal. By the time it reaches your phone, it is fainter than the random radio noise around it. From signals like this, and without sending anything back, the phone can often place you within a few meters.

The short answer is time. Each satellite says when its signal left. The phone notes when it arrived, turns the delay into a distance and finds the one place that fits several of those distances at once. The hard part is that radio covers about 300 meters in a millionth of a second, and the clock in your phone is nowhere near that good.

## Start with thunder

When you see lightning, you can count the seconds until the thunder. Sound travels roughly a kilometer every three seconds, so the count gives you a distance.

One distance does not give a location. It only puts you somewhere on a circle around the strike. A second strike at a known place gives a second circle, and the two cross at two points. A third circle picks one of them.

GPS does the same in three dimensions, with spheres instead of circles. The comparison stops working in one important place. With lightning, you see the flash and know when to start counting. A GPS receiver sees no flash. The signal itself carries the time it was sent, and the receiver compares that with its own clock.

## The problem with your clock

A GPS signal from overhead takes about 0.067 seconds to arrive. If the phone's clock is wrong by just one millionth of a second, every distance it measures is wrong by about 300 meters. A thousandth of a second of error means about 300 kilometers.

The satellites carry atomic clocks. A phone cannot. It has a cheap quartz oscillator that drifts.

Here is the insight that makes consumer GPS possible: a wrong receiver clock adds the **same error to every distance** measured at one moment, so the error is just one more unknown that the receiver can solve for.

Without this trick, every receiver would need a clock that agreed with the satellites to within billionths of a second.

## A calculation you can repeat

Shrink the problem to a straight road. A transmitter stands at each end, 1,000 meters apart. Both send signals at exactly known times. You are somewhere between them, and your clock is off by an unknown amount.

Your receiver reports 460 meters to the left transmitter and 840 meters to the right one. These are example numbers. They cannot both be true, because they add up to 1,300 meters on a 1,000 meter road.

Call your position x and the distance error caused by your clock b:

1. Left: x + b = 460
2. Right: (1,000 − x) + b = 840
3. Add the two lines: 1,000 + 2b = 1,300, so b = 150 meters.
4. Put that back into line 1: x = 310 meters.

You found where you are, and also that your clock was half a millionth of a second fast, since radio covers 150 meters in that time.

On the road there are two unknowns, position and clock, so two transmitters are enough. In the real world there are four: three coordinates and the clock. That is why a receiver normally needs at least four satellites. With more, it has extra measurements to average out errors. The method is like [a CT scanner](/technology/how-ct-scans-work/) in one respect: no single measurement gives the answer, and a computer finds it by solving many together.

These uncorrected distances have a name, **pseudoranges**, because they still contain the clock error.

## Where are the satellites?

A distance is useless unless you know where it was measured from. So each satellite also broadcasts its own orbit.

The reference design has 24 slots in six orbital planes, tilted 55 degrees to the equator. Each orbit has a radius of about 26,560 kilometers, measured from the center of the Earth. From that radius, orbital mechanics gives a period of about 11 hours and 58 minutes and a speed of about 3.9 kilometers per second.

Ground stations watch the satellites, estimate their orbits and clock errors, and upload fresh data, normally about every two hours. Each satellite then repeats it to everyone. The precise orbit data is called the **ephemeris**. A rough timetable for the whole fleet is called the **almanac**.

The message is astonishingly slow: 50 bits per second. The main block of data for one satellite repeats every 30 seconds. The complete message, with the whole almanac, takes 12.5 minutes.

That is why an old receiver switched on after months in a drawer could sit there for a long time. Phones often cheat, legitimately. With **assisted positioning**, they download the orbit data over the network and can start searching for satellites with a head start.

## Hearing a signal below the noise

The GPS specification guarantees a minimum received power for the basic civilian signal of −158.5 dBW at a reference antenna near the ground. The unit, decibels relative to one watt, is a compressed scale for very large and very small powers. The value is about 1.4 × 10⁻¹⁶ watts.

Compare it with the thermal noise that any receiver has to live with. It equals Boltzmann's constant × temperature × bandwidth. As an example, take room temperature, 290 kelvin, and a bandwidth of about 2 megahertz:

1.38 × 10⁻²³ × 290 × 2,046,000 = about 8.2 × 10⁻¹⁵ watts

At that minimum, the noise is nearly 60 times stronger than the signal. All the satellites also transmit on the same main civilian frequency, 1,575.42 MHz. How can anything be picked out?

Each satellite multiplies its data by its own long pattern of ones and zeros, a **code**. The civilian code, called C/A, is 1,023 steps long, repeats every thousandth of a second and is published. The receiver builds a copy of one satellite's code, slides it in time against what the antenna hears, and adds up the matches.

When the copy is out of step, or belongs to another satellite, the matches and mismatches nearly cancel. When it lines up, they pile into a clear peak. It is like picking out a friend's familiar tune in a noisy room by humming along until you fit.

The same peak does a second job. The amount the copy had to be shifted tells the receiver when the signal arrived. That is the travel time, and so the distance. One step of the code is about 293 meters long, so the receiver has to line up the peak much more finely than one whole step.

[MRI scanners](/technology/how-mri-works/) also depend on picking up a faint radio signal, although theirs comes from the protons in your body.

## Einstein in the factory

Atomic clocks are so good that they expose an effect nobody notices in daily life: time does not run at the same rate everywhere.

Two things happen to a clock in a GPS orbit. It moves fast, which makes it run slow compared with a clock on the ground, by about 7 millionths of a second per day. It also sits higher, where gravity is weaker, which makes it run fast by about 45 millionths per day. The net gain is about 38 millionths of a second per day.

In 38 millionths of a second, radio travels more than 11 kilometers. That shows the size of the clock effect. It is not a simple forecast of how far your map dot would drift, because an offset shared by every satellite would look much like an error in your own clock.

Engineers solve most of it before launch. The signals are meant to appear on the ground to come from a 10.23 MHz source. So on the satellite, the source is set to 10.2299999954326 MHz, a hair slow. Once in orbit, it appears to tick at the right rate. Orbits are not perfect circles, so the receiver applies one more small relativity correction for each satellite.

## Where it goes wrong

The GPS signal in space is very good. The United States commits to a daily global average range error of 2 meters or less, 95% of the time. Your position is a different matter, and these things decide it:

| Problem | What happens |
| --- | --- |
| Atmosphere | Charged and neutral layers delay the signal, so distances look longer |
| Reflections | A signal that bounces off a wall takes a longer path |
| Blocked sky | Buildings, bridges and trees hide satellites |
| Poor geometry | Satellites bunched in one part of the sky give a less certain fix |
| Weak receiver | A small antenna and simple electronics measure less precisely |

According to GPS.gov, phones with GPS are typically accurate to within a 4.9 meter radius under open sky, and worse near buildings, bridges and trees. Receivers that listen on two frequencies can correct much of the atmosphere's effect, because it delays different frequencies by different amounts. With extra correction services, specialized equipment can reach a few centimeters.

The faintness of the signal is also the system's weak point. A nearby transmitter on the same frequency can easily drown it, and a tunnel cuts it off completely.

## The common mistake

Many people think GPS satellites follow their phones. They cannot. GPS.gov describes them as beacons, like lighthouses, sending one-way signals. They do not track anything on the ground. The receiver does all the work of finding itself.

That does not mean your location is private. A phone or an app can send its position to someone else over the mobile network or the internet. The satellites are just not the ones doing it.

## Try it outside

Open a map app in the middle of a park or another open space and wait for the dot to settle. Many apps draw a circle around it to show how unsure they are. Then walk, carefully and away from traffic, to the foot of a tall building and watch. The dot may wander or the circle may grow, because part of the sky is now wall.

While you wait, remember what is happening. Your phone is listening for codes fainter than the noise, reading a message at 50 bits per second and solving for where you are and what time it is. The second answer comes free: the same equations that find your position also set a cheap clock by atomic ones.
