---
title: "What Is Edge Computing? When the Cloud Is Too Far Away"
description: "Edge computing puts servers close to where data is made. See what distance really costs, with a calculation, and when the cloud is still the better choice."
topic: cloud-data-centers
pubDate: 2026-12-28T20:11:52Z
guide: true
image:
  src: ../../../assets/illustrations/articles/what-is-edge-computing.webp
  alt: "A camera checks bottles on a conveyor beside an edge computer, with a long line to a distant cloud"
sources:
  - title: "NIST: SP 500-325, Fog Computing Conceptual Model"
    url: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.500-325.pdf
  - title: "NIST: SP 800-145, The NIST Definition of Cloud Computing"
    url: https://csrc.nist.gov/pubs/sp/800/145/final
  - title: "ETSI: Multi-access Edge Computing (MEC) technical group"
    url: https://www.etsi.org/technical-groups/mec/
  - title: "Dang and others: Cloudy with a Chance of Short RTTs, IMC 2021"
    url: https://www.nitindermohan.com/documents/2021/pubs/cloudy-imc-2021.pdf
  - title: "Corning: SMF-28 Ultra optical fiber product information"
    url: https://www.corning.com/media/worldwide/coc/documents/Fiber/product-information-sheets/PI-1424-AEN.pdf
  - title: "NIST: speed of light in vacuum"
    url: https://physics.nist.gov/cgi-bin/cuu/Value?c
keyPoints:
  - "Edge computing runs programs near the devices that create the data, instead of only in distant data centers."
  - "Light in optical fiber needs about 10 milliseconds to go 1,000 kilometers and back."
  - "Most systems use both: the edge for quick reactions and the cloud for storage and heavy analysis."
faq:
  - q: "Is edge computing replacing the cloud?"
    a: "No. The two usually work together. The edge handles what must happen quickly or locally, and the cloud keeps large amounts of data and runs work that can wait."
  - q: "What is an example of edge computing?"
    a: "A computer next to a factory camera that checks each part and sends only the faults to a central server is one. ETSI's work covers a version inside mobile networks."
  - q: "What is the difference between edge and fog computing?"
    a: "NIST describes the edge as the layer of end devices and their users. It describes fog computing as a layered system between those devices and the cloud. Many people use the words loosely."
  - q: "Does edge computing make everything faster?"
    a: "No. A short distance removes travel time, but a slow wireless link or a small computer can still be the bottleneck."
---

A camera above a conveyor spots a cracked bottle. The arm that pushes it off the line sits one meter away. If the picture first has to travel to a data center in another country and the answer has to travel back, the bottle may have moved past the arm.

Edge computing is the fix: run the program near the place where the data is made. The computer might be inside the machine, in a cabinet on the factory floor or in a small server room near a mobile network. The "edge" is the outer end of the network, where devices and people are.

## Cloud and edge are two places to do the work

The US National Institute of Standards and Technology (NIST) defines cloud computing as on-demand network access to a shared pool of computing resources that can be set up and released quickly. You rent servers and storage, and someone else runs the building. Those buildings are large and [need serious cooling](/technology/how-data-centers-stay-cool/), but there are not many of them compared with the number of devices that talk to them.

In a NIST report on the related idea of fog computing, the edge is the network layer made of end devices and their users, with local computing on a sensor, a meter or another networked device. The same report notes that, when it was written, there was no agreement on where terms such as edge, fog and cloudlet differ. So read product claims carefully and ask where the computer actually sits.

The telecom standards body ETSI works on a version for mobile and other access networks, called multi-access edge computing. It offers application developers cloud-style computing at the edge of the network, with very low delay and high throughput.

## What distance costs

No signal travels faster than light, and in glass fiber light is slower than in empty space. In vacuum it moves at 299,792,458 meters per second. Corning's SMF-28 Ultra fiber, made for carrier and data center networks, has an effective group index of 1.4682 at a wavelength of 1,550 nanometers. Divide the first number by the second:

299,792 km/s ÷ 1.4682 = about 204,000 km/s

A request has to go there and back. So the shortest possible round trip is twice the distance divided by that speed.

| Distance to the server | Best possible round trip in fiber |
|---|---|
| 10 km | 0.1 ms |
| 100 km | 1 ms |
| 1,000 km | 9.8 ms |
| 2,000 km | 19.6 ms |

These are floors, not predictions. Real cables do not run in straight lines, and every router, radio link and busy server adds time.

Now return to the conveyor. Assume, only as an example, that it moves at 0.5 meters per second. In 50 ms, a bottle travels 25 mm. In 5 ms, it travels 2.5 mm. Whether that matters depends on the machine, and on how much the delay varies from one request to the next.

## What real networks add

A 2021 study measured delay from about 115,000 wireless devices to 195 cloud regions run by nine providers. It found that the distance to the data center had the biggest effect. The wireless first hop, between the user and the internet provider, was also large: its median was about 20 to 25 ms for both home Wi-Fi and cellular connections.

The authors compared the results with a 20 ms target often used for virtual and augmented reality. They concluded that staying under it was nearly impossible for internet users around the world. Even an edge server placed right after that first hop would struggle, because the wireless link alone is about that slow. A looser 100 ms limit, at which people start to notice lag, was within reach in 96 of 120 countries.

The lesson for design is simple. Moving the server closer does not fix a slow link in front of it. When a machine must react in a few milliseconds, engineers usually connect it by cable and compute right beside it, as a [programmable logic controller](/robotics-automation/how-plcs-work/) does.

## Less data to send

Delay is not the only reason. Sensors can produce more data than it makes sense to ship away.

Take an example with round numbers: 50 cameras, each sending 4 megabits of video per second. Together that is 200 megabits per second. Over a day of 86,400 seconds:

200,000,000 bits/s × 86,400 s ÷ 8 = 2.16 trillion bytes, or about 2.16 TB

An edge computer can watch the video on site and send only the useful part, such as a count, a fault report or a short clip. The same idea helps [predictive maintenance](/robotics-automation/predictive-maintenance-explained/), where a sensor on a motor can produce many readings but only the warning signs need to leave the plant.

Local computing also means a site can keep doing its basic job if the connection to the outside world drops. That only works if the program was designed to run alone, with its own copy of the settings it needs.

## What the edge does badly

- **It is smaller.** A box in a cabinet cannot match a large data center for storage or computing power.
- **It multiplies the work of upkeep.** A hundred sites mean a hundred computers to update, monitor and repair.
- **It is easier to reach physically.** Equipment on a factory wall or a street pole needs protection against tampering, heat and dust.
- **It sees only part of the picture.** Comparing all plants, or training a model on years of data, needs the data in one place.

## How to choose

Ask four questions about each task, not about the whole company:

1. How fast must the answer come, and what happens if it is late?
2. How much data is created, and how much of it does anyone need?
3. Must it keep working when the internet connection fails?
4. Who will maintain the computers at each site?

A tight deadline, lots of raw data or a need to run offline point to the edge. Occasional requests, heavy calculations and data that must be combined point to the cloud. Many systems split the job: the edge reacts now, and the cloud stores history, finds patterns and sends improved software back down.
