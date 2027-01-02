---
title: "EU Machinery Regulation: First Standards List Is Out"
description: "The EU has published the first harmonised standards for the 2027 Machinery Regulation. See what they cover, where the gaps are and what to check."
topic: factory-automation
pubDate: 2027-01-02T16:11:36Z
news: true
image:
  src: ../../../assets/illustrations/articles/eu-machinery-regulation-harmonised-standards.webp
  alt: "A guarded robot beside a standards checklist with gaps, and a laptop cabled to its machinery controller"
sources:
  - title: "EU Official Journal: Implementing Decision (EU) 2026/2813 on harmonised standards for machinery"
    url: https://publications.europa.eu/resource/celex/32026D2813
  - title: "EU Official Journal: Regulation (EU) 2023/1230 on machinery"
    url: https://publications.europa.eu/resource/celex/32023R1230
  - title: "EU Official Journal: corrigendum to the dates in Regulation (EU) 2023/1230"
    url: https://publications.europa.eu/resource/celex/32023R1230R%2801%29
  - title: "EU Official Journal: Regulation (EU) 2026/1744, Digital Omnibus on AI"
    url: https://publications.europa.eu/resource/celex/32026R1744
  - title: "European Commission: harmonised standards for the Machinery Regulation"
    url: https://single-market-economy.ec.europa.eu/single-market/goods/european-standards/harmonised-standards/machinery-mr_en
  - title: "European Commission: machinery legislation and the move to the Regulation"
    url: https://single-market-economy.ec.europa.eu/sectors/mechanical-engineering/machinery_en
keyPoints:
  - "The first harmonised standards for the Machinery Regulation were published on 31 December 2026 and apply from 20 January 2027."
  - "Many entries carry restrictions, often for protection against corruption of safety software and data."
  - "A listed standard gives a presumption of conformity only for the requirements it covers."
faq:
  - q: "When does the EU Machinery Regulation start to apply?"
    a: "On 20 January 2027. The first published text said 14 January 2027, and a corrigendum changed the date. Directive 2006/42/EC is repealed with effect from the new date."
  - q: "Do machines placed on the market under the old Directive have to be withdrawn?"
    a: "No. Member States may not block the further supply of products that were placed on the market in line with the Directive before 20 January 2027. EC type-examination certificates issued under it stay valid until they expire."
  - q: "Does using a listed harmonised standard prove that a machine is compliant?"
    a: "It gives a presumption of conformity only for the essential requirements the standard covers, minus any restriction in the list. The manufacturer still has to assess the risks and deal with everything else."
  - q: "Are AI safety functions covered by these standards?"
    a: "Many entries say they give no presumption for self-evolving behaviour based on machine learning. Further requirements for high-risk AI are due through delegated acts that apply by 2 August 2028."
---

A company that builds a packaging line, a press or a robot cell for the European Union now has a new rulebook to design against. Less than three weeks before it takes over, the European Union has published the first list of technical standards that go with it.

The list is Commission Implementing Decision (EU) 2026/2813, adopted on 16 December and printed in the Official Journal on 31 December 2026. Like the new Machinery Regulation, it applies from 20 January 2027. The catch for engineers: a large share of the listed standards come with written restrictions that leave some legal requirements uncovered.

## What publication changes

The Regulation, (EU) 2023/1230, replaces the Machinery Directive 2006/42/EC. Its legal duties are the essential health and safety requirements in Annex III. A harmonised standard is a technical document from the European standards bodies CEN and CENELEC whose reference appears in the Official Journal. If a machine conforms to it, the law presumes that the machine meets the requirements the standard covers.

That publication is what counts. A draft, or a finished standard that is not cited, gives no such presumption. The old list under the Directive is repealed on 20 January, so this new list takes its place on the same day.

The entries come in three levels, and the Decision explains how far each one reaches:

| Type | What it covers | Entries in the annex |
| --- | --- | --- |
| A | Basic design principles for all machinery (EN ISO 12100) | 1 |
| B | One safety aspect or safeguard across many machines | 93 |
| C | One category of machinery | 699 |

An A-type standard alone does not give a full presumption. When a C-type standard differs from an A or B standard, the C-type standard wins.

## How many entries have holes

The Commission describes the list as around 800 standards. Counting the entries in the annex tables gives 793. Old and new editions of a standard are counted separately, so this is not 793 different subjects.

Of those 793, 553 carry a restriction, and 388 say they give no presumption for section 1.1.9 of Annex III, protection against corruption. The shares are easy to check:

- 553 / 793 = 0.70, so about 70% have at least one restriction.
- 388 / 793 = 0.49, so about half are restricted on protection against corruption.

Restrictions are not spread evenly. Among the C-type entries, 371 of 699 (53%) have the corruption restriction. Among the B-type entries, it is 17 of 93 (18%).

An entry with no restriction on 1.1.9 does not automatically cover it. The presumption reaches only what a standard actually addresses.

## Protection against corruption, in plain words

Here "corruption" means damage to or tampering with data, software or signals, whether by accident or on purpose. Section 1.1.9 asks that connecting another device to a machine, or talking to it remotely, must not create a hazard. Software and data that matter for safety must be identified and protected. The machine must be able to say which safety software it runs and must collect evidence of changes to it.

A related rule on control systems asks for a log of interventions and of safety software versions uploaded after the machine reaches the market, kept available for five years after each upload.

Among the new standards drafted for the Regulation is EN 50742:2026, titled "Protection against corruption", which is listed without a restriction. For many machines it is likely to be a document to read next to the usual machine standard.

## What robot and control engineers should look at

Both new industrial robot standards are listed: EN ISO 10218-1:2025 for the robot and EN ISO 10218-2:2025 for applications and cells. Both are restricted on protection against corruption and on parts of the control system rules, including self-evolving behaviour. The 2011 editions are also listed, with withdrawal on 7 September 2028. If you are still choosing hardware, our guide to [types of industrial robots](/robotics-automation/types-of-industrial-robots/) covers the mechanical side.

Other entries worth checking:

- **EN ISO 13849-1:2023**, the common standard for safety-related parts of control systems, gives no presumption for the five-year logging rule, self-evolving control, loss of power or communication, or the controls of autonomous mobile machines.
- **EN ISO 3691-4:2023**, for driverless industrial trucks, has a long list of restrictions that includes protection against corruption and the supervision of autonomous machines.
- **EN ISO 13855**, on where to place safeguards, appears in both its 2010 edition, to be withdrawn on 7 March 2028, and its 2024 edition. That distance is what decides where a [safety light curtain](/robotics-automation/how-safety-light-curtains-work/) goes.
- **EN IEC 60947-5-5:2026**, for emergency stop devices that latch, is listed without a restriction. Our article on [why stop buttons are wired normally closed](/robotics-automation/why-stop-buttons-are-normally-closed/) explains the wiring idea behind them.

## Why a gap can change your approval route

Machinery that is not listed in Annex I can be assessed by the manufacturer alone, through internal production control (module A). The categories in that annex are treated differently.

Part B of that annex includes certain presses, [injection molding machines](/robotics-automation/how-injection-molding-works/) with manual loading or unloading, logic units for safety functions and devices that detect the presence of people. For these, module A is open only if the machine follows harmonised standards or common specifications for that category that cover all the relevant requirements. Otherwise a notified body, an independent organization appointed to assess conformity, has to be involved.

So a restriction in the standard you rely on deserves a close reading. If it removes a requirement that applies to your machine, the self-assessment route may not be available.

Part A is stricter. It includes safety components and embedded safety systems that use machine learning and change their own behavior. These always need a procedure involving a notified body.

## What to do before 20 January

1. List the standards your technical file cites today and find each one in the new annex.
2. Read every restriction, and check whether the excluded requirement applies to your machine.
3. Cover each gap in your own risk assessment, and record how you did it.
4. Note withdrawal dates, so that a design does not depend on an edition that is about to drop out.
5. Treat software updates and remote access as safety design items.

Also watch the people who modify machines. Under the Regulation, someone who makes a substantial modification, physical or digital, that was not planned by the manufacturer and that creates or raises a risk in the way the law defines, takes on the manufacturer's duties. Non-professional users changing their own machine for their own use are an exception.

The picture will keep moving. A law adopted in July 2026, Regulation (EU) 2026/1744, tells the Commission to add requirements for high-risk AI to Annex III through delegated acts that apply by 2 August 2028. The restrictions in today's list show where standards writers still have work to do.
