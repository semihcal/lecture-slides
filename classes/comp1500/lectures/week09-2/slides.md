---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1500 – Operating Systems, Memory and Safety
info: |
  Many programs share one memory, one disk and one printer. You will see how
  the operating system cuts memory into pages, why programs can get stuck
  forever, and how your files stay protected.
layout: cover
minutes: 0.5
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1500</div>

# Operating systems: <span class="hl">memory and safety</span>

<p class="cover-course">Introduction to Computer Science</p>

<div class="cover-topics">
  <span>Memory pages</span>
  <span>Storage</span>
  <span>Deadlock</span>
  <span>Security</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <rect x="16" y="30" width="100" height="76" rx="10" fill="#c7d2fe" stroke="#3730a3" stroke-width="5" /><text x="66" y="76" text-anchor="middle" style="font-size: 23px; font-weight: 700">App A</text>
    <rect x="16" y="210" width="100" height="76" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="5" /><text x="66" y="256" text-anchor="middle" style="font-size: 23px; font-weight: 700">App B</text>
    <g stroke="#0f172a" stroke-width="4"><rect x="206" y="20" width="98" height="46" fill="#c7d2fe" /><rect x="206" y="66" width="98" height="46" fill="#fed7aa" /><rect x="206" y="112" width="98" height="46" fill="#fff" /><rect x="206" y="158" width="98" height="46" fill="#c7d2fe" /><rect x="206" y="204" width="98" height="46" fill="#fed7aa" /><rect x="206" y="250" width="98" height="46" fill="#fff" /></g>
    <path d="M118 58 L202 44 M118 80 L202 180" stroke="#3730a3" stroke-width="5" /><path d="M118 238 L202 92 M118 256 L202 228" stroke="#c2410c" stroke-width="5" />
  </svg>
</div>
</div>

<!--
This is the second lecture about operating systems. It covers memory, storage, and the safe sharing of resources.

The drawing shows two apps and one memory. The operating system cuts both apps into pieces and puts the pieces wherever there is free space.
-->

---
minutes: 1
---

# Today you will learn to do four things

<div class="card">

- **Explain** how many programs share one memory <span class="tag">OS</span>
- **Translate** an address with a page table <span class="tag">OS</span>
- **Recognize** deadlock and lost data <span class="tag">OS</span>
- **Describe** how an OS protects your data <span class="tag">OS</span>

</div>

<!--
There are four goals: explain how many programs share one memory, translate a virtual address into a physical address with a page table, recognize a deadlock and a race condition, and describe how an operating system protects data.

OS is the CS2023 code for the knowledge area Operating Systems.
-->

---
minutes: 2
---

# Warm-up: move the process

<StateLab />

<!--
This is the state diagram from the last lecture. A process moves between Running, Ready and Waiting. The dispatcher gives a ready process the CPU. When the time slice ends, the process goes back to Ready. When it asks for input or output, it goes to Waiting. When the input or output is complete, it goes to Ready, never directly to Running.
-->

---
minutes: 2
---

# Warm-up: who does what?

<SortIt
  :bins="['Scheduler', 'Dispatcher', 'Time slice']"
  :items="[
    { text: 'It decides which ready process is next.', bin: 0, why: 'The scheduler is the policy.' },
    { text: 'It saves one process and loads another.', bin: 1, why: 'The dispatcher is the mechanism.' },
    { text: 'It limits how long one turn can take.', bin: 2, why: 'After that, another process gets the CPU.' },
  ]"
/>

<!--
The scheduler decides which ready process is next, so it is the policy. The dispatcher saves one process and loads another, so it is the mechanism. The time slice limits how long one turn can take.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# Sharing the memory

Many programs, one RAM.

<!--
Part 1 is about memory management: how the operating system shares the RAM between many processes.
-->

---
minutes: 1.5
---

# The CPU offers time, RAM offers space

<div class="cols">
<div class="card blue">

### CPU

Resource: **time**

Cut into **time slices**

</div>
<div class="card orange">

### RAM

Resource: **space**

Cut into **pages** (“space slices”)

</div>
</div>

**Three questions about memory:**

- What are **virtual** and **physical** memory?
- What are **pages**?
- How does the OS **give out** memory?

<!--
In the last lecture, the resource was the time of the CPU, and the operating system cut it into time slices. RAM offers a different resource: space. All active programs and their data live there. The operating system cuts this space into pages. Pages are a kind of space slices.

Physical memory means the real RAM chips in the computer. Virtual memory is the memory as a program sees it: a private space that starts at address 0.
-->

---
minutes: 2.5
---

# Everybody wants the same memory

All **running and ready** processes must be in RAM, so they share it.

<div class="cols">
<div class="card blue">

### Problem 1: size

All processes together can be **larger than the RAM**.

Not everything fits at once!

</div>
<div class="card orange">

### Problem 2: address 0

Every compiled program **starts at address 0**.

But only one process can really be there!

</div>
</div>

<!--
The CPU can only execute instructions that are in RAM. So all running and ready processes have to be loaded into physical memory, and they have to share it.

Problem 1 is size. The total size of all active processes can be larger than the RAM, so not everything fits at once.

Problem 2 is the address. When a compiler translates a program, it does not know where the program will be in memory. So the machine code of every program starts at address 0. But at any moment, only one process can physically be at address 0.
-->

---
minutes: 1.5
---

# Predict: two programs, one address 0

<div class="cols center">
<div>

Chrome and Spotify both think that they start at **address 0**.

Both are in memory at the same time.

**How can this work?**

</div>
<div>

<Quiz
  :options="['The one that starts first gets address 0', 'The computer adds a start number to every address', 'Programmers agree on different addresses']"
  :answer="1"
  explain="Each process is loaded somewhere else, and the computer adds that start."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is B. The operating system loads each process at a different place and remembers where it starts. For every address that the process uses, the computer adds this start number.

A hotel works in a similar way. Every floor has a first room. "Room 1 on my floor" is a different real room for each guest.
-->

---
minutes: 2
---

# Virtual memory: each has its own 0

Every process starts at **virtual address 0**, but it can be loaded **anywhere**.

1. The OS loads the process at a free place, for example **100**
2. It saves this start address in the **PCB** of the process
3. The dispatcher copies it to the **relocation register** in the CPU

<div class="callout">Physical address = relocation register + virtual address</div>

<!--
Every process believes that it starts at address 0. This is its virtual address. The real place in RAM is the physical address.

Step 1: the operating system loads the process into RAM at any available spot, for example at physical address 100. Step 2: it stores this starting address in the Process Control Block of the process. Step 3: when the process gets the CPU, the operating system copies the starting address into a special register of the CPU, the relocation register.

While the process runs, the hardware calculates every memory address: relocation register plus virtual address. The program does not notice this. It also protects the processes, because they do not write over each other.
-->

---
minutes: 2.5
---

# Try it: find the real address

<RelocLab />

<!--
Process A starts at physical address 100, and process B starts at 400. Both use virtual addresses that start at 0.

If A asks for address 5, the hardware calculates 100 + 5 = 105. If B asks for address 5, it calculates 400 + 5 = 405. The same virtual address leads to two different places in memory. For virtual address 42, the results are 142 and 442.

When the CPU switches from A to B, the value in the relocation register changes from 100 to 400. The programs do not change.
-->

---
minutes: 3
---

# A new process, but only small gaps

<GapLab />

<!--
There are many processes in memory. When a process ends, it leaves an empty gap. In this example, there are three gaps of size 10, 12 and 15. Together, they have 37 free places. A new process of size 20 should be loaded.

In one piece, it does not fit, because the largest gap is only 15. This problem is called fragmentation: there is enough free space, but it is in small parts.

One solution is to move the other processes to make one large gap. This works, but it takes a lot of time.

The other solution is to use space slices, like time slices. The new process is cut into four pages of size 5. Two pages fit in the first gap, and two pages fit in the second gap. No process has to move. The drawing is simplified: in a real system, the whole memory is cut into pages of the same size.
-->

---
minutes: 2
---

# Pages: cut the memory into equal parts

<div class="cols">
<div>

- Memory is cut into chunks of **fixed size**: pages
- Each process is cut into pieces of the **same size**
- Its PCB has a **page table**: where is each piece?
- Every address is translated **with this table**

</div>
<div>

| Virtual page | Physical page |
| --- | --- |
| 0 | 18 |
| 1 | 19 |
| 2 | 24 |
| 3 | 36 |
| 4 | 37 |

<p class="cap">The page table of one process</p>

</div>
</div>

<style>
.cap { margin: 4px 0 0 !important; font-size: 19px !important; text-align: center; }
</style>

<!--
Memory is partitioned into chunks of a fixed size, called pages. A process is split into pieces of the same size, so every piece fits into every free page.

The pieces can be anywhere, so the operating system needs a list. The page table of a process says where each piece is. In this example, virtual page 0 is in physical page 18, page 1 is in 19, page 2 is in 24, page 3 is in 36, and page 4 is in 37. Pages 0 and 1 are neighbors in memory, but page 2 is somewhere else.

While the process runs, every memory address is translated with this table. A typical page size in real computers is 4 KB, which is 4,096 bytes.
-->

---
minutes: 3
---

# Practice: use the page table

<PageLab />

<!--
The page size here is 100 cells, which makes the calculation easy. Real pages have 4,096 bytes, but the idea is the same.

Virtual address 30: it is in page 0, cell 30. Page 0 is in physical page 18. The physical address is 18 × 100 + 30 = 1830.

Virtual address 250: it is in page 2, cell 50. Page 2 is in physical page 24. The physical address is 24 × 100 + 50 = 2450.

Virtual address 410: it is in page 4, cell 10. Page 4 is in physical page 37. The physical address is 37 × 100 + 10 = 3710.
-->

---
minutes: 2.5
---

# Which pages are free? One bit tells

The **memory table** has one bit per page: **0** = available, **1** = occupied

<AllocLab />

<!--
Physical memory is divided into pages. The operating system keeps a memory table with one bit per page. 0 means that the page is available, and 1 means that it is occupied. When a new process is loaded, it can get any available pages.

In the example, pages 2, 3, 5 and 8 are free. Process X needs three pages and gets 2, 3 and 5. Now only page 8 is free. Process Y needs two pages, so it does not fit: memory is full. When process X ends, its bits go back to 0, and process Y gets pages 2 and 3.
-->

---
minutes: 2
---

# What if memory is full?

<svg viewBox="0 0 880 170" role="img" aria-label="RAM on the left and disk on the right. An arrow from RAM to disk says: move out a page that was not used recently. An arrow from disk to RAM says: bring it back when it is needed.">
  <defs><marker id="fu" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#0f172a" /></marker></defs>
  <rect x="6" y="25" width="180" height="120" rx="12" fill="#c7d2fe" stroke="#3730a3" stroke-width="4" /><rect x="694" y="25" width="180" height="120" rx="12" fill="#fed7aa" stroke="#c2410c" stroke-width="4" />
  <path d="M192 60 H686" stroke="#0f172a" stroke-width="4" marker-end="url(#fu)" /><path d="M688 114 H194" stroke="#0f172a" stroke-width="4" marker-end="url(#fu)" />
  <g text-anchor="middle" fill="#0f172a" style="font-size: 22px; font-weight: 600"><text x="96" y="80" style="font-size: 28px; font-weight: 700">RAM</text><text x="96" y="110">fast, small</text><text x="784" y="80" style="font-size: 28px; font-weight: 700">Disk</text><text x="784" y="110">slow, large</text><text x="440" y="46">move out a page that was not used recently</text><text x="440" y="142">bring it back when it is needed</text></g>
</svg>

- The programs keep running, but the computer gets **slow**
- So programs can use **more memory than the RAM has**

<div class="callout">Watch after class: <a href="https://www.youtube.com/watch?v=2quKyPnUShQ" target="_blank">“What is virtual memory? – Gary explains”</a> (11 min)</div>

<!--
When memory is full, the operating system moves a page from RAM to the disk. This is the question from the last lecture: which page should leave? The policy is, for example, to choose a page that was not used recently.

If a process needs a page that is not in RAM, a page fault happens. The process pauses, the operating system brings the page back from the disk, updates the page table, and the process continues.

This way, the total size of all processes can be larger than the RAM. But a disk is much slower than RAM. When this happens often, the computer feels slow.

The video by Gary Sims from Android Authority explains virtual memory in about 11 minutes.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# Managing the storage

The same idea again.

<!--
Part 2 is short, because storage works a lot like memory.
-->

---
minutes: 2
---

# Storage works much like memory

| | Memory (RAM) | Storage (disk) |
| --- | --- | --- |
| Space is cut into | **pages** | **sectors** or **blocks** |
| What gets split up | a process | a **file** |
| Where are the pieces? | page table, one **per process** | table, one **per file** |
| What is free? | memory table | table, one **per device** |

<div class="callout">One good idea, used twice: <b>equal chunks and a table</b></div>

<!--
Managing storage is conceptually similar to managing memory. The storage space is cut into chunks of a fixed size, called sectors or blocks. They are like memory pages.

A file can be split up across several sectors, in the same way that a process is split up across pages. One table per file remembers where its pieces are. One table per device remembers which sectors are available.

So when you open a photo, the operating system looks up its pieces and puts them together. You only see one file.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# Sharing safely

What can go wrong, and how the OS helps.

<!--
Part 3 is about the safe use of resources. It shows two classic problems, deadlock and missing synchronization, and then security and protection.
-->

---
minutes: 3.5
---

# Deadlock: waiting for each other

<DeadlockLab />

<!--
Resources A and B can only be used by one process at a time. They could be a printer and a memory buffer.

Hold and wait: process 1 takes A, and process 2 takes B. Then process 1 asks for B. It is not available, so process 1 goes into the Waiting state. Process 2 asks for A. It is not available either, so process 2 also waits. Each process waits for the other one. This is a deadlock, and both will wait forever. In real life, two cars meet on a one-lane bridge, and nobody backs up.

Release first: the rule says that a process must release what it has before it requests more. Process 1 needs B too, so it releases A. Process 2 releases B and asks for both resources. Both are free, so it gets them, finishes, and releases them. Then process 1 gets both. Nobody is stuck.

Another way to prevent this deadlock is that all processes ask for the resources in the same order.
-->

---
minutes: 3.5
---

# Without turns, data gets lost

<RaceLab />

<!--
Process 1 and process 2 share a buffer, which is a small storage area. Process 1 will write 23 and 37 into the first two free places. Process 2 will write 11 into the first free place.

Without a lock: process 1 writes 23 into place 1 and is interrupted. Process 2 runs and writes 11 into place 2, because it is the first free place. Then process 1 continues. It still thinks that place 2 is free and writes 37 there. The 11 is lost. The buffer contains 23 and 37 instead of 23, 11 and 37. This is called a race condition: the result depends on who is faster.

With a lock: process 1 locks the buffer and writes 23. Process 2 finds the buffer locked and must wait. Process 1 continues, writes 37 and unlocks the buffer. Then process 2 writes 11 into place 3. All three numbers are there.

This is synchronization: only one process at a time may change the shared data. A lock is like the key to a bathroom: whoever has the key goes in, and everybody else waits.
-->

---
minutes: 2
---

# Practice: deadlock or lost data?

<SortIt
  :bins="['Deadlock', 'Lost data (no lock)']"
  :items="[
    { text: 'Two cars meet on a narrow bridge. Nobody backs up.', bin: 0, why: 'Each one waits for the other, forever.' },
    { text: 'Two people save the same file. Only one version is left.', bin: 1, why: 'The second save wrote over the first one.' },
    { text: 'Ana has the pen and needs the paper. Ben has the paper and needs the pen.', bin: 0, why: 'Both hold one thing and wait for the other.' },
    { text: 'Two apps add money to the same account. One deposit is missing.', bin: 1, why: 'Both started from the same old number.' },
  ]"
/>

<!--
The cars on the bridge are in a deadlock, because each one waits for the other. Two people who save the same file have a problem with synchronization: the second version replaces the first one. Ana and Ben are in a deadlock, because both hold one thing and wait for the other. The missing deposit is lost data: both apps read the same old balance, and the second result replaced the first one.
-->

---
minutes: 2.5
---

# Security protects people and data

<div class="three">
<div class="card blue">

### File permissions

Who can open a file? May they **read** it, or also **write** it?

</div>
<div class="card blue">

### Name and password

You **prove who you are** before you can use an app.

</div>
<div class="card blue">

### Encryption

Private data becomes **unreadable** without the key.

</div>
</div>

<div class="callout"><b>Security:</b> Who are you? May you come in?<br><b>Protection:</b> What may you do once you are inside?</div>

<style>
.three { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.three p { font-size: 22px; }
</style>

<!--
Security and protection are policies and mechanisms that keep system resources and data correct and safe.

File permissions control who can access a file and what they can do with it. One user may only read a file, while another user may read and write it. User names and passwords let the system check who you are. This is called authentication. Encryption changes sensitive data, for example bank data or private messages, into a form that nobody can read without the correct key.

A simple summary: security asks who you are and if you may come in. Protection asks what you may do once you are inside. If you log in to your university account, that is security. If you can see a file but not change it, that is protection.

These mechanisms protect real people. A leaked medical record or private message cannot be taken back.
-->

---
minutes: 1.5
---

# Quick check: which tool is it?

<div class="cols center">
<div>

You can **open** the class schedule, but you cannot **change** it.

**What is at work here?**

</div>
<div>

<Quiz
  :options="['File permissions', 'Encryption', 'Deadlock']"
  :answer="0"
  explain="You may read the file, but not write it."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is A, file permissions. You have the permission to read the file, but not the permission to write it. With encryption, you could not read the file at all without the key. A deadlock has nothing to do with permissions: it means that processes wait for each other forever.
-->

---
minutes: 1.5
---

# Four ideas to take home

- **Virtual memory**: every process has its own address 0
- **Pages** and **tables** let pieces go anywhere
- **Deadlock** = waiting for each other forever
- **Locks** and **permissions** keep data safe

<div class="callout">Operating systems are among the <b>most complex software</b> ever made. This was a short tour of a full course for seniors!</div>

<!--
Four ideas summarize the lecture. With virtual memory, every process has its own address 0. Pages and page tables allow the pieces of a process to be anywhere in memory, and storage uses the same idea for files. A deadlock means that processes wait for each other forever. Locks and permissions keep data safe.

Operating systems are among the most complex software ever developed. These two lectures are a summary of a complete course that computer science students usually take in their last year. It is normal if not every detail is clear yet.
-->

---
hide: true
minutes: 0
---

# How memory and safety connect to CS2023

| In this lecture | CS2023 knowledge unit |
| --- | --- |
| Address translation, virtual memory, pages | OS-Memory 1, 3, 4 (KA Core) |
| Files in blocks; free space with bit tables | OS-Files 5, 8 (KA Core) |
| Race condition; deadlock | OS-Concurrency 2, 3 (CS Core) |
| Security mechanisms | OS-Protection 1 (CS Core) |
| Access control and authentication | OS-Protection 7 (KA Core) |

- **Dispositions:** meticulous, proactive

<p class="small">Numbers are topic numbers. Checked against the CS2023 Body of Knowledge (csed.acm.org). Introductory coverage; not full CS Core or KA Core treatment.</p>

<style>
.slidev-layout.slidev-layout table { font-size: 20px; }
.slidev-layout.slidev-layout .small { font-size: 18px; }
</style>

<!--
How this lecture maps to Computer Science Curricula 2023 (CS2023), checked against the Body of Knowledge published at csed.acm.org.

OS-Memory: topic 1 is physical memory and address translation, topic 3 is logical and physical addressing, and topic 4 is paging and page replacement. OS-Files: topic 5 is basic file allocation methods, and topic 8 is free space management such as bit tables. OS-Concurrency: topic 2 is race conditions, and topic 3 is deadlocks and starvation. OS-Protection: topic 1 is an overview of operating system security mechanisms, and topic 7 is protection, access control and authentication.

The coverage is introductory and does not complete any CS2023 unit.
-->

---
minutes: 0.5
---

# Next time: files and directories

<div class="cols">
<div class="card blue">

### Coming up

**Files and directories** in Windows and Linux: how your files are organized

</div>
<div class="card orange">

### Try this at home

Same page table: page 1 is in physical page **19**. One page = 100 cells. Where is virtual address **175**?

</div>
</div>

<Credit>This slide is prepared from Prof. David Stucki's and Dr. Pete Sanderson's notes</Credit>

<!--
The next lecture is about files and directories in Windows and Linux. A directory is another word for a folder.

The take-home exercise: virtual address 175 is in page 1, cell 75. Page 1 is in physical page 19. The physical address is 19 × 100 + 75 = 1975.
-->

---
layout: center
class: text-center
minutes: 3
---

# Exit ticket: scan before you leave

<ExitTicket />

<p class="small">If you cannot scan the code, ask for the link.</p>

<!--
The QR code opens today's exit ticket form.
-->
