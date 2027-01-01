---
title: "New US Refrigerant Limit for Data Center Cooling in 2027"
description: "From January 1, 2027, new US data center cooling equipment must use refrigerants with a GWP below 700. What changes, what can stay and why."
topic: cloud-data-centers
pubDate: 2027-01-01T14:11:27Z
news: true
image:
  src: ../../../assets/illustrations/articles/data-center-refrigerant-limit-2027.webp
  alt: "Data center cooling: server racks, a cooling unit cut open, an outdoor condenser and a red refrigerant cylinder"
sources:
  - title: "US EPA: Technology Transitions HFC restrictions by sector"
    url: https://www.epa.gov/hfcs/technology-transitions-hfc-restrictions-sector
  - title: "Cornell Legal Information Institute: 40 CFR 84.54, restrictions on the use of HFCs"
    url: https://www.law.cornell.edu/cfr/text/40/84.54
  - title: "Federal Register: EPA Technology Transitions final rule, October 24, 2023"
    url: https://www.govinfo.gov/content/pkg/FR-2023-10-24/html/2023-22529.htm
  - title: "Federal Register: EPA reconsideration of Technology Transitions rules, May 26, 2026"
    url: https://www.govinfo.gov/content/pkg/FR-2026-05-26/html/2026-10387.htm
  - title: "US EPA: global warming potential reference table"
    url: https://www.epa.gov/climate-hfcs-reduction/technology-transitions-gwp-reference-table
  - title: "US EPA: substitute refrigerants for residential and light commercial air conditioning"
    url: https://www.epa.gov/snap/substitutes-residential-and-light-commercial-air-conditioning-and-heat-pumps
keyPoints:
  - "From January 1, 2027, new US data center cooling systems cannot use HFCs or blends with a GWP of 700 or more."
  - "Existing systems can keep running and be repaired, but adding cooling capacity counts as a new installation."
  - "R-410A, long common in this equipment, has a GWP of 2,088, about three times the limit."
faq:
  - q: "Do existing data centers have to replace their cooling equipment?"
    a: "No. The restriction applies to new products and new installations. EPA says components used to repair existing systems are not covered."
  - q: "Does the rule cover chillers?"
    a: "Yes, when they cool data centers, IT equipment facilities or computer rooms. EPA set a limit of 700 and a 2027 date for that use."
  - q: "Which refrigerants are below the limit?"
    a: "EPA has named HFC-32 (GWP 675), R-454B (GWP 465) and R-513A (GWP 630) among the options. Each still has to suit the equipment and meet safety codes."
  - q: "Can equipment built in 2026 still be sold?"
    a: "For self-contained products, yes for a limited time. The sales ban starts three years after the manufacturing date, on January 1, 2030."
---

A cooling unit for a computer room that was legal to build on December 31, 2026, may be illegal to build one day later. From January 1, 2027, the United States bars new data center cooling equipment from using certain refrigerants with a high effect on the climate.

The line is a **global warming potential (GWP) of 700**. A refrigerant from the HFC family, or a blend containing one, that scores 700 or more is out for new equipment. Existing machines do not have to be switched off or replaced.

## What starts on January 1, 2027

A refrigerant is the fluid that carries heat around a cooling circuit. It boils where it picks up heat and condenses where it gives that heat away, the same cycle that drives a [heat pump](/engineering/how-heat-pumps-work/).

Many common ones are hydrofluorocarbons, or HFCs. The Environmental Protection Agency (EPA) restricts them under a 2020 law, the American Innovation and Manufacturing Act, which phases down their production and use.

GWP compares the warming caused by a gas with the warming caused by the same mass of carbon dioxide, here over 100 years. Carbon dioxide scores 1.

The rule covers cooling for data centers, IT equipment facilities and computer rooms. It acts on two kinds of equipment:

| Kind of equipment | What it means | What stops on January 1, 2027 |
| --- | --- | --- |
| Self-contained product | Works as it leaves the factory | Manufacture and import with GWP 700 or more |
| Field-assembled system | Built and charged on site from parts | Installation with GWP 700 or more |

The date is not new. EPA set it in a final rule published in October 2023. In May 2026, the agency revised that program and gave more time to some other users, such as supermarkets and certain semiconductor equipment. The data center date in the regulation stayed where it was.

## Why R-410A no longer qualifies

EPA noted in 2023 that this equipment had commonly used a blend called R-410A. Its GWP is 2,088, about three times the limit.

Here is what the difference means for one system. Suppose it holds 100 kilograms of refrigerant. That is only an example, since real charges vary widely. Multiply the mass by the GWP to get the carbon dioxide equivalent if all of it escaped:

**100 kg × 2,088 = 208,800 kg, or about 209 metric tons of CO2 equivalent**

The same calculation for other fluids, using EPA's values:

| Refrigerant | GWP | 100 kg as CO2 equivalent | New data center equipment |
| --- | --- | --- | --- |
| R-410A | 2,088 | 208.8 t | Not allowed |
| R-407C | 1,774 | 177.4 t | Not allowed |
| HFC-134a | 1,430 | 143.0 t | Not allowed |
| HFC-32 | 675 | 67.5 t | Below the limit |
| R-513A | 630 | 63.0 t | Below the limit |
| R-454B | 465 | 46.5 t | Below the limit |
| Carbon dioxide (R-744) | 1 | 0.1 t | Below the limit |

Swapping R-410A for R-454B in this example cuts the figure by about 78%. It does not make a leak harmless, and it says nothing about the electricity the cooling plant uses, which has its own climate cost.

## The catch: some substitutes can burn

A lower GWP often comes with a trade-off. EPA lists HFC-32 and R-454B with the safety class A2L, the group for refrigerants of lower flammability. That changes how equipment is designed, how much fluid a system may hold and which building codes apply.

R-513A is nonflammable, and EPA pointed to it in 2023 as an option where flammable refrigerants are still prohibited or are not workable.

The refrigerant is not a free choice either. Fluids differ in operating pressure and other properties, so a machine is designed around the one it uses. The safe assumption is that a new refrigerant means equipment made for it.

## What existing sites can still do

A working R-410A system can stay in service. Parts used to repair it can still be made, sold and installed. The limits begin where a repair turns into a new installation. Under the regulation, these count:

- Assembling a system for the first time, from new or used parts.
- Increasing the cooling capacity of an existing system.
- Replacing at least 75% of the evaporators, counted by number, together with all the compressor racks, condensers and connected evaporator loads.

The second point matters for a hall that is filling up with more powerful computers. An operator who wants more cooling from an old high-GWP system cannot simply enlarge it. The added capacity makes it a new installation, subject to the 700 limit.

For self-contained products, factory stock made or imported before the deadline has a grace period. It can be sold until January 1, 2030. The regulation gives data center systems assembled on site no similar allowance for parts made before 2027.

## Chillers and liquid cooling

Large sites often use chillers, machines that cool water which is then pumped to the server rooms. EPA decided that a chiller serving a data center falls under the data center category. It got the same 700 limit and the later date of 2027, while chillers for the comfort of people had to comply from 2025.

The move toward [liquid cooling for dense computer racks](/technology/how-data-centers-stay-cool/) does not by itself settle the question. A water loop to the chips contains no HFC, but the chiller that cools that water may. A design that rejects heat without one, such as direct evaporative cooling, avoids that refrigerant and uses water instead.

## What buyers and designers should check

For a new project, the useful questions are practical ones:

1. Which refrigerant does each unit use, and what is its GWP?
2. Is the unit a factory product or a system assembled on site?
3. Does the local building code allow the chosen fluid and charge size?
4. Are technicians trained and equipped to handle it?
5. Does any state add stricter rules of its own?

Small installations deserve the same check. A computer room in an office, a hospital or an [edge computing site](/technology/what-is-edge-computing/) is a long way from a giant AI campus, but the category names computer rooms too.

This article describes the federal rule and is not legal advice. Anyone planning an installation should read the current regulation, because EPA has changed other parts of this program before and could do so again.
