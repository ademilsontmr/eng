---
title: "MQTT vs OPC UA: Which to Use for Factory Data?"
description: "MQTT moves messages through a broker. OPC UA also describes what the data means. See how they differ, how they combine and how to choose."
topic: smart-manufacturing
pubDate: 2027-01-02T00:10:12Z
guide: true
image:
  src: ../../../assets/illustrations/articles/mqtt-vs-opc-ua.webp
  alt: "A factory machine showing a tree of data to one computer and publishing it through a red broker to three screens"
sources:
  - title: "OASIS: MQTT Version 5.0 specification"
    url: https://docs.oasis-open.org/mqtt/mqtt/v5.0/os/mqtt-v5.0-os.html
  - title: "OPC Foundation: OPC UA Part 1, overview and concepts"
    url: https://reference.opcfoundation.org/specs/OPC-10000-1/full
  - title: "OPC Foundation: OPC UA Part 14, PubSub concepts"
    url: https://reference.opcfoundation.org/Core/Part14/v105/docs/5
  - title: "Eclipse Foundation: Sparkplug 3.0.0 specification"
    url: https://sparkplug.eclipse.org/specification/version/3.0/documents/sparkplug-specification-3.0.0.pdf
keyPoints:
  - "MQTT delivers messages through a broker and does not care what is inside them."
  - "OPC UA describes data as a browsable model and defines how software reads, writes and subscribes to it."
  - "The two can work together, because OPC UA can publish its data over MQTT."
faq:
  - q: "Is OPC UA better than MQTT?"
    a: "Neither is better in general. OPC UA does more, including describing what the data means. MQTT does less and is simpler: it moves messages from publishers to subscribers through a broker."
  - q: "Can OPC UA use MQTT?"
    a: "Yes. Part 14 of the OPC UA specification defines PubSub, in which a publisher can send data through a broker with a protocol such as MQTT."
  - q: "What is Sparkplug?"
    a: "Sparkplug is an Eclipse Foundation specification that adds to MQTT a defined topic structure, a payload format and rules for knowing whether a device is online."
---

A press on a factory floor knows its temperature, its cycle count and whether it is running. A dashboard, a maintenance program and a database all want those values. Should the press wait to be asked, or send them out to whoever is listening? And how will the software know that a number such as 72.4 is a temperature in one particular zone?

MQTT and OPC UA answer different parts of that problem. **MQTT** is a light way to move messages. **OPC UA** is a broader standard that also describes what the data is and what a program may do with it. Use MQTT to pass many readings to many listeners. Use OPC UA when software needs to explore and understand a machine. Many plants can use both.

## MQTT: a post office for messages

In MQTT, devices do not talk to each other directly. They all connect to a central program, which the specification calls the Server and most people call the **broker**. A sender **publishes** a message under a **topic**, and the broker passes it to everyone who **subscribed** to that topic.

A topic is a text path with levels separated by slashes, such as `plant/line2/press4/temperature`. Subscribers can use two wildcards:

- `plant/line2/+/temperature` matches the temperature of every machine on line 2, because `+` stands for exactly one level.
- `plant/line2/#` matches everything under line 2, because `#` stands for any number of levels.

The press does not need to know who is listening.

MQTT offers three delivery levels, called **quality of service** (QoS):

| Level | Promise | Catch |
| --- | --- | --- |
| QoS 0 | At most once | A message can be lost |
| QoS 1 | At least once | A message can arrive twice |
| QoS 2 | Exactly once | More exchanges for each message |

Two other features matter in a factory. A **retained message** stays on the broker, so a new subscriber gets the last value of a topic. A **Will Message** is registered when a device connects, and the broker publishes it if the connection fails. That is how others learn that a device dropped out.

MQTT leaves out two things. It does not care what is in a message, and it does not say how topics should be named. Two suppliers can both use MQTT correctly and still be unable to understand each other.

## OPC UA: a machine that can describe itself

OPC UA stands for OPC Unified Architecture. In its classic form, it has two roles. A **server**, often inside a [PLC](/robotics-automation/how-plcs-work/) or next to it, holds the data. A **client**, such as an operator screen, connects to it.

The server does not offer a flat list of numbers. It offers an **address space**: a network of nodes joined by references. A node can be the press, one of its motors, a temperature variable or a command. Nodes can carry type definitions, so a client can learn what kind of thing it is looking at. Industry groups can define their own information models on top.

With the services of a server, a client can:

1. **Browse** the nodes to find out what exists.
2. **Read and write** values, if it has permission.
3. **Call methods**, which are actions the server offers.
4. **Subscribe**, so the server reports data changes, events and alarms.

So OPC UA does not have to ask again and again: the server can report a change by itself.

Security is part of the design, with authentication of both applications and users, encryption and integrity checks. The price of all this is size. Servers may implement only a subset of OPC UA, grouped into profiles, so check what a particular device supports.

## The main differences side by side

| Question | MQTT | OPC UA client and server |
| --- | --- | --- |
| Who talks to whom | Everyone through a broker | A client connects to a server |
| What the data means | Your choice | Described by an information model |
| Sending commands | Publish to a topic you agree on | Write values or call methods |
| Adding a listener | Subscribe at the broker | Connect to each server needed |

## OPC UA can publish too

The comparison is not as clean as that table suggests, because OPC UA also has a publish and subscribe model, called **PubSub**, defined in Part 14 of the specification. A publisher can send data through a broker using MQTT, or without a broker using UDP.

Over a broker, the data can be written as JSON, which a subscriber can read without knowing OPC UA. The other choice is a compact binary format called UADP. There is one catch: Part 14 defines end-to-end message security only for UADP. With JSON, protect the connection to the broker and control who may access each topic.

In "OPC UA over MQTT", OPC UA supplies the model of the data and MQTT carries the messages.

## Sparkplug: rules on top of plain MQTT

There is another way to fill the gaps in MQTT. **Sparkplug**, a specification from the Eclipse Foundation, adds three things: a topic structure, a payload format and a way to track which devices are online.

Topics follow a fixed pattern that starts with `spBv1.0`, followed by a group, a message type, an edge node and sometimes a device. An edge node is the gateway or device that connects to the broker.

When a node comes online, it publishes a **birth certificate** listing its current values. Its **death certificate** is stored as the MQTT Will Message. Between the two, Sparkplug recommends **report by exception**: send a value when it changes, not on a timer.

## Worked example: how much data is one reading?

Suppose the press publishes the text `72.4` to `plant/line2/press4/temperature` with MQTT 5.0 at QoS 0, with no optional properties. Count the bytes:

1. Fixed header: 2 bytes.
2. Topic length field: 2 bytes.
3. Topic name: 30 bytes.
4. Property length, set to zero: 1 byte.
5. Payload: 4 bytes.

The total is **39 bytes**, and only 4 of them are the reading. Long topic names cost something on every message.

Now imagine 200 such readings every second, all the same size:

- 200 × 39 = 7,800 bytes per second, or 62.4 kilobits per second.
- Over 86,400 seconds, that is about 674 megabytes per day.

If each value changed only once every 10 seconds on average, and was sent only then, the total would fall to about 67 megabytes. These rates are only an example. The count also leaves out the extra bytes from TCP, IP and TLS, and the connection upkeep.

On a metered cellular link, that difference matters. Filtering data close to the machine is one job of [edge computing](/technology/what-is-edge-computing/).

## How to choose

Ask these questions about each connection, not about the whole factory:

1. **Does the software need to explore the machine?** If it must find variables, read their types or call actions, start with OPC UA.
2. **Do many systems need the same readings?** A broker lets you add listeners without touching the machine.
3. **Is the link slow or costly?** MQTT was designed with scarce bandwidth and small devices in mind.
4. **What do your devices already support?** An extra gateway is one more thing that can fail.
5. **Who will name the data?** With plain MQTT, write down topic names, units and formats before the second supplier arrives. Or adopt Sparkplug or OPC UA PubSub.

An operator station that adjusts one cell fits OPC UA client and server. Vibration readings from many sites for [predictive maintenance](/robotics-automation/predictive-maintenance-explained/) fit MQTT. Machine states used to [calculate OEE](/robotics-automation/how-to-calculate-oee/) could travel either way, if everyone agrees on what "running" means.

## What neither one does for you

Neither protocol checks whether a sensor is telling the truth. A badly scaled [4-20 mA input](/robotics-automation/why-sensors-use-4-20-ma/) stays wrong after it is published.

Security also takes work. The MQTT specification leaves the choice of network protection, authentication and authorization to whoever builds the system. It has fields for a user name and password, but a password sent over an unprotected link can be read. Use TLS and limit what each client may publish or subscribe to. OPC UA has security built into the standard, but someone still has to configure it and manage who is trusted.

A broker is also a single meeting point. If it stops, publishers and subscribers lose contact, so important systems need a plan for that. And do not rely on either one, used in these ordinary ways, for a safety function such as an emergency stop.
