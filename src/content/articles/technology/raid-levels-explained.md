---
title: "RAID 0, 1, 5, 6 and 10 Explained: Which to Choose"
description: "How RAID levels split, copy and check data across drives, how much space each one leaves, what happens during a rebuild and why RAID is not a backup."
topic: computer-hardware
pubDate: 2026-12-31T00:10:49Z
guide: true
image:
  src: ../../../assets/illustrations/articles/raid-levels-explained.webp
  alt: "Four drives in a RAID array, with three feeding data to rebuild the half-filled fourth one"
sources:
  - title: "UC Berkeley: A Case for Redundant Arrays of Inexpensive Disks (1987)"
    url: https://www2.eecs.berkeley.edu/Pubs/TechRpts/1987/CSD-87-391.pdf
  - title: "Linux man-pages: md, the Linux software RAID driver"
    url: https://man7.org/linux/man-pages/man4/md.4.html
  - title: "Linux kernel documentation: RAID arrays"
    url: https://docs.kernel.org/admin-guide/md.html
  - title: "IBM: RAID level summary"
    url: https://www.ibm.com/docs/POWER8/p8ebk/raidlevelsummary.htm
  - title: "Seagate: IronWolf Pro hard drive data sheet"
    url: https://www.seagate.com/content/dam/seagate/en_em/content-fragments/products/datasheets/ironwolf-pro-12tb/ironwolf-pro-20tb-DS2129-4-2311US-en_EM.pdf
  - title: "CISA: back up business data"
    url: https://www.cisa.gov/back-business-data
keyPoints:
  - "RAID 0 adds speed and space with no protection, while RAID 1, 5, 6 and 10 can survive a failed drive."
  - "Parity saves space, but it makes small writes slower and rebuilds heavier than mirroring does."
  - "RAID keeps a system running after a drive fails. It does not replace a separate backup."
faq:
  - q: "Is RAID 5 or RAID 10 better?"
    a: "RAID 5 gives more usable space. RAID 10 handles small writes with less work and rebuilds by copying one drive, but it keeps only half the raw capacity."
  - q: "How many drives can fail in RAID 6?"
    a: "Any two, at the cost of two drives' worth of space. It needs at least four drives."
  - q: "Can RAID 10 survive two failed drives?"
    a: "Sometimes. It survives if the two drives belong to different mirrored pairs. If both halves of one pair fail, data is lost."
---

Put six 16 TB drives in one box and you have bought 96 TB. You can use all 96, or 80, 64 or 48. The difference pays for the day a drive dies.

RAID, short for redundant array of independent (originally "inexpensive") disks, makes several drives act as one. The **level** is the recipe for spreading data across them. In short: choose RAID 1 for two drives, RAID 6 for large archives, RAID 10 for heavy random writing, and RAID 5 only if you accept a thinner safety margin.

## Why a pile of drives needs a safety net

In 1987, David Patterson, Garth Gibson and Randy Katz at the University of California, Berkeley, pointed out a problem with using many small disks. If failures are independent and happen at a steady rate, the expected time until the first failure is the life of one disk divided by the number of disks. With the figures of their day, 30,000 hours for one disk, an array of 100 would see a failure about every 300 hours, or less than two weeks.

Their answer was extra drives holding redundant information, so that a lost drive can be rebuilt.

## Stripes and mirrors: RAID 0, 1 and 10

**RAID 0** cuts data into chunks and deals them across the drives, like cards around a table. This is called striping. Several drives work at once and no space is spent on protection. But one failed drive loses the whole array.

**RAID 1** is a mirror. Every drive holds exactly the same data. With two drives you get the space of one, and either can fail. With more copies, one surviving drive is enough.

**RAID 10** combines the two ideas. Drives are grouped into mirrored pairs, and the data is striped across the pairs. You keep half the raw space.

## How parity rebuilds a drive that is gone

Mirroring is expensive. RAID 5 uses a smarter trick called **parity**, based on an operation named exclusive or (XOR). For each bit position, XOR answers one question: is the number of ones odd?

Take three drives holding these four bits:

- Drive A: 1011
- Drive B: 0110
- Drive C: 1100

The XOR of the three is 0001, and that goes on a fourth drive. Now suppose drive B dies. XOR what is left, 1011, 1100 and 0001, and you get 0110. That is exactly what B held. The rule works for any single missing drive.

**RAID 5** spreads the parity blocks over all the drives, so no single one has to take every parity update. It loses one drive's worth of space and survives one failure. **RAID 6** adds a second, independent set of check data. It loses two drives' worth of space and survives the loss of any two.

## RAID levels compared for six 16 TB drives

| Level | Fewest drives | Usable space | Drive failures survived |
| --- | --- | --- | --- |
| RAID 0 | 2 | 96 TB | None |
| RAID 1 (all six mirrored) | 2 | 16 TB | 5 |
| RAID 5 | 3 | 80 TB | 1 |
| RAID 6 | 4 | 64 TB | 2 |
| RAID 10 | 4 | 48 TB | At least 1, up to 3 |

After one drive fails in a six-drive RAID 10, only its partner is critical. If a second failure hit one of the five remaining drives at random, the chance of losing data would be 1 in 5. In a RAID 5 already missing a drive, any second failure loses data.

## The hidden cost of writing with parity

Changing one small block in a mirror takes two writes. In RAID 5 the parity has to change too. The system can calculate it without reading every drive:

**new parity = old data XOR new data XOR old parity**

That takes four operations: read the old data, read the old parity, write the new data, write the new parity. RAID 6 has a second check block, which makes six.

Here is an example with an assumed figure. Say each of the six drives can do 150 small random operations per second, 900 in total. Divide by the operations each write costs:

1. RAID 0: 900 ÷ 1 = 900 writes per second.
2. RAID 10: 900 ÷ 2 = 450.
3. RAID 5: 900 ÷ 4 = 225.
4. RAID 6: 900 ÷ 6 = 150.

Real systems often do better, thanks to memory caches and large writes that fill a whole stripe. [SSDs handle random access far faster than hard drives](/technology/ssd-vs-hdd/), but parity still costs extra operations.

## What happens during a rebuild

When a drive fails, a protected array keeps working, in a state called degraded. Replace the drive, or let a waiting "hot spare" take over, and the system reconstructs the lost data onto it.

This takes time. Seagate lists a top sustained speed of 270 MB/s for its 16 TB IronWolf Pro drive. Writing 16,000,000 MB at that speed takes about 59,000 seconds, or 16.5 hours. That is a floor, and a busy array takes longer.

A RAID 5 rebuild also has to read all five surviving drives, 80 TB or 640 trillion bits. The same data sheet allows at most 1 unreadable bit error per 1,000 trillion bits read. At that limit, 640 trillion bits would average 0.64 errors. Treating errors as random and independent, the chance of at least one is about 47%.

That is not the failure rate of real arrays. The figure is a ceiling in a specification, drives may do much better, and errors need not be independent. It does show why large drives leave less room for luck. With one drive already gone, RAID 5 has nothing left to rebuild a bad block from. RAID 6 still has its second set of check data. A RAID 10 rebuild reads just the 16 TB partner, which by the same arithmetic gives about 12%.

## What RAID does not protect against

- **Mistakes and malware.** A deleted or encrypted file is deleted or encrypted on the array, mirrors included.
- **Shared disasters.** The Berkeley authors noted that an earthquake or a power surge can break the assumption that drives fail independently.
- **Interrupted writes.** If a crash stops a RAID 5 or 6 write halfway, data and parity may disagree, and data can be lost later. This is the "write hole". Linux software RAID can close it with a journal, a log written before the data.
- **Errors nobody has read yet.** A bad block in an old file can stay hidden until a rebuild needs it. A scheduled **scrub** reads every block and checks that copies or parity agree.

The U.S. cybersecurity agency CISA advises the 3-2-1 rule: three copies of important files, on two different types of storage, with one copy off-site. A whole array counts as only one of them.

## How to pick a level

- **A two-bay home storage box:** RAID 1.
- **Photos, video and archives on four or more large drives:** RAID 6. Its slow writes matter little for files saved once and read often.
- **Databases and virtual machines:** RAID 10.
- **Capacity on a budget, with good backups and a tolerable outage:** RAID 5.
- **Scratch space for temporary files:** RAID 0.

Whatever you choose, set up an alert. A degraded array keeps working, so a failure can go unnoticed in a closet server or [a small computer at a remote site](/technology/what-is-edge-computing/) that nobody visits.
