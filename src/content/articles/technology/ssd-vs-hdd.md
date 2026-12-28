---
title: "SSD vs HDD: How Each Drive Works and Which to Choose"
description: "One drive spins a magnetic disk and the other traps electrons in a chip. See why that changes speed, lifespan and price, and which one fits your files."
topic: computer-hardware
pubDate: 2026-12-28T02:21:35Z
guide: true
image:
  src: ../../../assets/illustrations/articles/ssd-vs-hdd.webp
  alt: "An open hard drive with a spinning disk and a red arm, beside a solid-state drive with memory chips"
sources:
  - title: "Backblaze: SSD drive stats, mid-year review of 2023"
    url: https://www.backblaze.com/blog/ssd-edition-2023-mid-year-drive-stats-review/
  - title: "Backblaze: hard drive stats for 2025"
    url: https://www.backblaze.com/blog/backblaze-drive-stats-for-2025/
  - title: "IBM: hard disk drive vs solid-state drive"
    url: https://www.ibm.com/think/topics/hard-disk-drive-vs-solid-state-drive
  - title: "Wikipedia: solid-state drive"
    url: https://en.wikipedia.org/wiki/Solid-state_drive
  - title: "Wikipedia: hard disk drive"
    url: https://en.wikipedia.org/wiki/Hard_disk_drive
  - title: "Wikipedia: flash memory"
    url: https://en.wikipedia.org/wiki/Flash_memory
keyPoints:
  - "A hard drive has to wait for a disk to turn. An SSD has no moving parts, so it answers far sooner."
  - "SSD cells wear out with writing, but a normal home user is unlikely to reach the limit."
  - "Use an SSD for the system and programs, and a hard drive for large files and backups."
faq:
  - q: "Will an SSD make an old computer faster?"
    a: "If the computer still starts from a hard drive, the change is usually easy to notice, because starting up means reading many small files. It will not help with work that depends on the processor or the graphics card."
  - q: "What is the difference between a SATA SSD and an NVMe SSD?"
    a: "The connection. SATA is the older one, also used by hard drives, and holds an SSD to roughly 500 MB/s. NVMe drives use the faster PCIe connection. Check which one your computer accepts before you buy."
  - q: "Can an SSD lose data if it stays unplugged?"
    a: "It can, over a long time. The risk grows when the drive is already worn and is kept somewhere hot. A worn consumer SSD may begin to lose data after about a year without power, so do not use one as the only copy in a drawer."
  - q: "Do I need to defragment an SSD?"
    a: "No. Defragmenting puts the parts of a file side by side so that the head of a hard drive travels less. An SSD has no head to move, and the extra writing only adds wear."
---

A common hard drive turns 120 times per second. That sounds fast. For a processor waiting for a file, it is an eternity.

That wait explains most of the difference between the two kinds of storage. A **hard disk drive** (HDD) has to move something to find your data. A **solid-state drive** (SSD) does not. Almost everything else, from the noise to the price, follows from there.

## How a hard drive works

Inside the metal case there are one or more round plates, called **platters**, with a very thin magnetic coating. A head at the end of an arm floats just above the surface, often only tens of nanometers away. To write, it magnetizes tiny areas in one direction or the other. To read, it senses those directions. They are the zeros and ones.

Before it can read anything, the drive must do two things:

1. **Seek.** The arm moves to the right track.
2. **Wait for the turn.** The right spot has to come around under the head.

You can calculate the second one. On average, the disk needs half a turn. At 7,200 turns per minute, one turn takes 60,000 ÷ 7,200 = 8.33 milliseconds, so the average wait is about 4.2 milliseconds. At 5,400 turns, it is about 5.6. No software can remove that delay.

## How an SSD works

An SSD keeps data in flash memory chips. Each cell can hold a small electric charge behind a layer of insulation. The charge stays there without power, and its level stands for one or more bits. To read a cell, the drive checks that level. Nothing moves.

There is a catch. Flash is written in small **pages**, typically of 4 to 16 kilobytes, but it can only be erased in much larger **blocks**. To change a page that already has data, the drive writes the new version somewhere else and cleans up the old one later.

A small processor inside the drive, the **controller**, does this work. It keeps track of where everything is and spreads the writing over all the cells, so that no area wears out first. This is called **wear leveling**.

## The gap in speed

| | Hard drive | SSD |
| --- | --- | --- |
| Time to reach a random piece of data | 2.9 to 12 ms | About 0.1 ms |
| Reading a large file | About 100 to 300 MB/s | About 500 to 15,000 MB/s |
| Moving parts | Yes | No |
| Noise | Some | None |

Now look at two everyday tasks.

**Opening a program that reads 10,000 small files.** Suppose they are read one after another and each needs a new search. At 12 milliseconds each, a slow hard drive spends 120 seconds only searching. At 0.1 milliseconds, the SSD spends 1 second.

**Copying one 100 GB video archive.** At 300 MB/s, a fast hard drive takes about 5 and a half minutes. An SSD at 500 MB/s takes 3 minutes and 20 seconds.

The first gap is enormous and the second is modest. This is why an SSD changes how a computer feels, even when the numbers on the box look similar. It also shows why the most expensive SSD is rarely needed at home. Going from 12 milliseconds to 0.1 is what you notice.

## Does an SSD wear out?

Yes. Each erase damages the insulation of the cells a little, and after enough cycles they can no longer hold a charge well. Makers give a limit in terabytes written, or **TBW**.

Take a real example, a 1 TB drive from 2018 rated for 600 TBW. If you write 50 GB every day, which is a lot for home use:

1. 600 TB is 600,000 GB.
2. 600,000 ÷ 50 = 12,000 days.
3. That is almost 33 years.

The rating is a limit for the warranty and not a promise. Even so, most people will replace the computer long before the cells give up. A server that writes all day is another story, and this calculation tells you when to worry.

Cells also differ. Some store one bit and others up to four. More bits per cell make the drive cheaper, but slower and less durable.

## Which one fails more?

The storage company Backblaze publishes the failure rates of its own drives.

- **SSDs:** 0.90% a year, measured from late 2018 to mid-2023, with about 3,100 drives in use at the end.
- **Hard drives:** 1.36% in 2025, with more than 344,000 drives.

In a group of 1,000, that is about 9 failures a year against 14. The comparison has limits. The SSDs start the servers and keep records, while the hard drives hold customers' files. The numbers of drives and the years are different too.

The useful conclusion is simpler. Both kinds fail, and neither asks permission first. A drop is worse for a hard drive, because a head flies so close to a spinning disk. An SSD has no motor or arm to make a strange noise before it stops. Whatever you buy, keep a second copy.

## How to choose

- **Windows, macOS or Linux, and programs:** SSD, always.
- **Games and video editing:** SSD for what you are using now.
- **Photos, films and old projects:** a hard drive gives you more space for the money.
- **Backups:** a hard drive is a good choice, and it keeps data well without power in a cool, dry place.
- **A laptop you carry around:** SSD, for resistance to knocks and for battery life.

Many desktop computers use both, with a small SSD for the system and a large hard drive for the rest. Large [data centers](/technology/how-data-centers-stay-cool/) mix them too, with SSDs in front of slower hard drives. If you are choosing a machine for [CAD work](/engineering-software/how-parametric-cad-works/), put the SSD first and the extra terabytes later.
