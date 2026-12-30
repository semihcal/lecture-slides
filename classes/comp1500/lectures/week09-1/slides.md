---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1500 – Operating Systems and the CPU
info: |
  Your computer runs many programs at once, but somebody has to be in charge.
  You will see what an operating system does and how it shares the CPU
  between programs, one short turn at a time.
layout: cover
minutes: 0.5
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1500</div>

# Operating systems and <span class="hl">the CPU</span>

<p class="cover-course">Introduction to Computer Science</p>

<div class="cover-topics">
  <span>What an OS does</span>
  <span>Processes</span>
  <span>Scheduling</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <rect x="20" y="24" width="82" height="66" rx="12" fill="#eef2ff" stroke="#3730a3" stroke-width="5" /><rect x="119" y="24" width="82" height="66" rx="12" fill="#eef2ff" stroke="#3730a3" stroke-width="5" /><rect x="218" y="24" width="82" height="66" rx="12" fill="#eef2ff" stroke="#3730a3" stroke-width="5" />
    <text x="61" y="65" text-anchor="middle" style="font-size: 22px; font-weight: 700; fill: #3730a3">App</text><text x="160" y="65" text-anchor="middle" style="font-size: 22px; font-weight: 700; fill: #3730a3">App</text><text x="259" y="65" text-anchor="middle" style="font-size: 22px; font-weight: 700; fill: #3730a3">App</text>
    <path d="M61 92 V126 M160 92 V126 M259 92 V126 M160 200 V230" stroke="#0f172a" stroke-width="5" />
    <rect x="20" y="126" width="280" height="74" rx="14" fill="#c2410c" /><text x="160" y="172" text-anchor="middle" style="font-size: 27px; font-weight: 700; fill: #fff">Operating system</text>
    <rect x="70" y="230" width="180" height="66" rx="12" fill="#0f172a" /><text x="160" y="272" text-anchor="middle" style="font-size: 25px; font-weight: 700; fill: #fff">Hardware</text>
  </svg>
</div>
</div>

<!--
This lecture is about operating systems: what they do, how they changed over time, and how they share the CPU between many programs.

The drawing shows three layers. The apps are at the top, the hardware is at the bottom, and the operating system is between them. Every request from an app to the hardware goes through the operating system.

OS is the short form of operating system. It is also the CS2023 code for the knowledge area Operating Systems.
-->

---
minutes: 1
---

# Today you will learn to do four things

<div class="card">

- **Explain** what an operating system does <span class="tag">OS</span>
- **Tell apart** policy and mechanism <span class="tag">OS</span>
- **Follow** a process through its three states <span class="tag">OS</span>
- **Compare** ways to choose who runs next <span class="tag">OS</span>

</div>

<div class="callout"><b>OS</b> = operating system: Windows, macOS, Linux, Android, iOS</div>

<!--
There are four goals: explain what an operating system does, tell apart policy and mechanism, follow a process through its three states, and compare ways to choose which process runs next.

Everybody has used an operating system: Windows, macOS or Linux on a computer, Android or iOS on a phone.
-->

---
minutes: 1.5
---

# Predict first: a laptop with no OS

<div class="cols center">
<div>

You buy a new laptop. It has a CPU, memory, a disk and a keyboard.

But it has **no operating system**.

**Can you open Chrome and watch a video?**

</div>
<div>

<Quiz
  :options="['Yes, the hardware is enough', 'Only if the laptop is fast', 'No, something must manage the hardware']"
  :answer="2"
  explain="Apps need an operating system to use the hardware."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is C. The laptop has powerful hardware, but Chrome cannot run on it in the normal way. Something has to manage the hardware and give apps a place to run. That something is the operating system.

This connects to the first computers from earlier lectures. They had no operating system, so people had to load each program by hand.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# What is an operating system?

The software that is always in charge.

<!--
Part 1 explains what an operating system is, which resources it controls, and how it changed since the 1940s.
-->

---
minutes: 2.5
---

# Three ways to define an OS

<div class="three">
<div class="card blue">

### Always running

The one program that runs **at all times** on a computer.

</div>
<div class="card blue">

### In the middle

It stands **between the user and the hardware**, for safe and efficient use.

</div>
<div class="card blue">

### Basic support

**System software** for basic jobs: schedule tasks, run apps, control printers and disks.

</div>
</div>

<div class="callout">The part that always stays in memory is called the <b>kernel</b>.</div>

<style>
.three { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.three p { font-size: 22px; }
</style>

<!--
Definition 1: the one program running at all times on a computer. Apps come and go. You open Chrome, close it, open Spotify and close that too. When you close Chrome, Windows does not close. To be exact, an operating system is not one single program. Its central part, the kernel, stays in memory and keeps working as long as the computer is on.

Definition 2: an intermediary between the user and the hardware. It lets people and apps use the hardware in a safe and efficient way.

Definition 3: system software that supports the basic functions of the computer. It schedules tasks, runs applications, and controls devices such as printers and disks. Imagine 15 browser tabs, music, a PDF and a download at the same time. The operating system decides who uses the CPU, where data goes in memory, and how the file is saved.

All three definitions are correct. Each one looks at the operating system from a different side.
-->

---
minutes: 2
---

# The OS is like a waiter

<svg viewBox="0 0 880 250" role="img" aria-label="Two rows. Restaurant: customer, waiter, kitchen. Computer: user and apps, operating system, hardware. Arrows go both ways between neighbors.">
  <defs><marker id="wt" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#0f172a" /></marker></defs>
  <g fill="#eef2ff" stroke="#3730a3" stroke-width="3"><rect x="4" y="20" width="250" height="80" rx="12" /><rect x="626" y="20" width="250" height="80" rx="12" /><rect x="4" y="150" width="250" height="80" rx="12" /><rect x="626" y="150" width="250" height="80" rx="12" /></g>
  <g fill="#fed7aa" stroke="#c2410c" stroke-width="4"><rect x="315" y="20" width="250" height="80" rx="12" /><rect x="315" y="150" width="250" height="80" rx="12" /></g>
  <g stroke="#0f172a" stroke-width="4"><path d="M257 60 H312" marker-start="url(#wt)" marker-end="url(#wt)" /><path d="M568 60 H623" marker-start="url(#wt)" marker-end="url(#wt)" /><path d="M257 190 H312" marker-start="url(#wt)" marker-end="url(#wt)" /><path d="M568 190 H623" marker-start="url(#wt)" marker-end="url(#wt)" /></g>
  <g text-anchor="middle" style="font-size: 24px; font-weight: 700" fill="#0f172a"><text x="129" y="69">Customer</text><text x="440" y="69">Waiter</text><text x="751" y="69">Kitchen</text><text x="129" y="199">You and your apps</text><text x="440" y="199">Operating system</text><text x="751" y="199">Hardware</text></g>
</svg>

- You do not walk into the kitchen. You **ask the waiter**.
- **Print** in Word: Word asks the OS, and the OS talks to the printer

<!--
In a restaurant, the customer does not go into the kitchen and use the stove. The customer tells the waiter, and the waiter works with the kitchen. In a computer, you and your apps are the customers, the operating system is the waiter, and the hardware is the kitchen.

A concrete example is printing. When you click Print in Word, Word does not need to know the technical details of your printer. It asks the operating system. The operating system uses a device driver, which is a small program that knows how to talk to one kind of device.

Because every request goes through the operating system, it can also check permissions and stop programs from disturbing each other.
-->

---
minutes: 2.5
---

# The OS controls three key resources

<div class="cols">
<div>

<svg viewBox="0 0 1280 740" role="img" aria-label="Photo of a PC motherboard. Labels show the CPU socket, the memory slots and the input and output connectors.">
  <image href="/motherboard.jpg" x="0" y="0" width="1280" height="740" />
  <g fill="none" stroke="#c2410c" stroke-width="9"><ellipse cx="404" cy="255" rx="140" ry="98" /><path d="M392 62 L500 32 L842 190 L745 290 Z" /><path d="M8 232 L100 205 L446 365 L436 522 L215 465 L8 350 Z" /><path d="M200 96 L300 180 M930 130 L826 172 M190 560 L200 470" /></g>
  <g style="font-size: 54px; font-weight: 700" fill="#0f172a"><text x="60" y="84">CPU</text><text x="945" y="140">Memory</text><text x="30" y="620">Input and output</text></g>
</svg>

<p class="cred">Photo: <a href="https://commons.wikimedia.org/wiki/File:A790GXH-128M-Motherboard.jpg" target="_blank">Evan-Amos</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank">CC BY-SA 3.0</a>, labels added</p>

</div>
<div>

- **CPU**: which process runs, when, and for how long
- **Memory**: gives space to programs and takes it back
- **I/O devices**: moves data between apps and the keyboard, disk or printer

</div>
</div>

<div class="callout">The OS is like an <b>air traffic controller</b>: everything moves safely.</div>

<style>
.cred { margin: 2px 0 0 !important; font-size: 18px !important; }
</style>

<!--
The photo shows the main board of a PC, called the motherboard. It is the von Neumann architecture in real life. The label CPU marks the socket for the processor. The label Memory marks the long slots for the RAM. The label Input and output marks the connectors at the edge for devices such as the keyboard, the mouse, the screen, the network and USB.

The operating system controls these three resources. For the CPU, it decides which process runs, when, and for how long. For memory, it gives space to programs and data, and takes the space back when they are done. For input and output devices, it moves data between the hardware and the applications.

Without this coordination, the system would be chaotic. An air traffic controller does the same for airplanes: they all share one runway safely.
-->

---
minutes: 3
---

# From bare hardware to touch screens

<OsHistory />

<!--
This is a brief history of operating systems, told through the user interface. The user interface is the part of the system that people see and use.

1940s: there was no operating system. Computers of this time, such as ENIAC, are sometimes called naked computers. People loaded each program directly into the hardware. The PDP-11 from the videos, a machine from 1970, could still be programmed this way with its switches.

1950s to 1960s: batch systems. Programs ran one at a time from punched cards. Operators collected the cards and scheduled the jobs.

1970s to 1980s: the command-line interface, or CLI. Users typed commands. For example, cd Documents opens the folder Documents. The command line is still used today.

1980s to 1990s: the graphical user interface, or GUI. Windows, icons, menus and the mouse made computers much easier to use.

2000s to 2020s: touch and mobile interfaces. Operating systems moved to smartphones and tablets, and people tap and swipe.

Future: voice assistants, gestures and AI interfaces exist already. What comes next is an open question.

The main idea: operating systems became easier and easier to use for everybody.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# Under the hood

The decisions you never see.

<!--
Part 2 looks behind the screen. An operating system makes many decisions every second, and it uses clear ideas to do it: policy and mechanism, sharing of resources, and protection.
-->

---
minutes: 2.5
---

# Policy says what, mechanism says how

<div class="cols">
<div class="card blue">

### Policy = the decision

**What** should happen?

*Traffic light:* which side gets green, and for how long?

</div>
<div class="card orange">

### Mechanism = the action

**How** is it done?

*Traffic light:* the lamps and switches that change the color

</div>
</div>

<div class="callout">New rule for the green time? You do <b>not</b> need new lamps.<br>The OS separates the two to stay <b>flexible and efficient</b>.</div>

<!--
Policy means what we decide to do. Mechanism means how we actually do it.

A traffic light shows the difference. The policy says which direction gets the green light and for how long. The mechanism is the hardware that switches the lamps. If the city wants a longer green phase, it changes the policy. The lamps stay the same.

An operating system uses the same principle. Because decisions and actions are separate, the decision rules can change without rebuilding all the machinery below them.
-->

---
minutes: 2
---

# Two hard questions for every OS

| Question | Policy: **what** | Mechanism: **how** |
| --- | --- | --- |
| 4 programs want the CPU. Who gets it? | Choose the next one, for example the game | Save the old program, load the new one |
| Memory is full. What gets replaced? | Choose the part that was not used recently | Move it out and update the tables |

<div class="callout">You will see both parts for the CPU today, and for memory next time.</div>

<!--
Question 1: Chrome, Spotify, Word and a game all want the CPU at once. Policy: which one gets it next? The system could prefer the game, or give everybody a fair chance. Mechanism: the operating system saves the state of the old program and loads the state of the new one. This is called a process switch or context switch.

Question 2: something new must be written to memory, but memory is full. Policy: which part should leave? A common choice is a part that was not used recently. Mechanism: move that part out of memory and update the tables that remember where everything is.
-->

---
minutes: 2
---

# Practice: policy or mechanism?

<SortIt
  :bins="['Policy (what)', 'Mechanism (how)']"
  :items="[
    { text: 'Video calls get the CPU before downloads.', bin: 0, why: 'This is a decision about who goes first.' },
    { text: 'Copy the CPU values of the old program into memory.', bin: 1, why: 'This is an action that carries out a switch.' },
    { text: 'A library lets you keep a book for two weeks.', bin: 0, why: 'Two weeks is a rule. It could change tomorrow.' },
    { text: 'The library scanner reads the code on your book.', bin: 1, why: 'The scanner does the work, whatever the rule says.' },
  ]"
/>

<!--
Video calls before downloads is a policy, because it is a decision about order. Copying the CPU values into memory is a mechanism, because it is an action. The two-week limit in a library is a policy: it is a rule that can change. The scanner is a mechanism: it works the same way for a two-week rule and for a four-week rule.
-->

---
minutes: 2
---

# The OS shares limited resources

| Resource | What the OS does |
| --- | --- |
| **CPU time** | Schedules the processes: who runs, and how long |
| **RAM** | Manages the memory space of every program |
| **Storage** | Organizes data and finds it again |

<div class="callout"><b>Think:</b> your computer has 8 GB of RAM, but your open programs need 10 GB. What happens?</div>

<!--
Chrome, Spotify and a game run at the same time, but the resources of a laptop are limited. The operating system balances three demands.

CPU time: it decides which program gets the processor and for how long. RAM: every running program needs memory for its instructions and data, and the operating system keeps the programs apart. Storage: when you save a document, the operating system organizes the data on the disk so that you can find it later.

The question: if the open programs need more than 8 GB, the operating system moves some data from RAM to the disk for a while. The programs keep running, but the computer becomes slow, because a disk is much slower than RAM. The next lecture explains this in more detail.
-->

---
minutes: 2.5
---

# The OS keeps programs safe

<div class="cols">
<div class="card blue">

### Safe, coordinated work

- **Synchronization**: take turns with shared data
- **Deadlock prevention**: nobody waits forever
- **Data integrity**: data stays correct

</div>
<div class="card orange">

### Security and protection

Users and programs only reach what they **are allowed to**.

*Your roommate cannot read your private files.*

</div>
</div>

<div class="callout"><b>Think:</b> what could go wrong if every app could delete every file?</div>

<!--
Safe and coordinated operation has three parts. Synchronization: imagine two people who edit the same sentence at the same moment. Without coordination, one change is lost. Programs that share data have the same problem, so they need to take turns. Deadlock: two cars meet on a narrow bridge, and each one waits for the other. Programs can get stuck in the same way. Data integrity means that data stays complete and correct.

The operating system gives programs the tools for this, but it cannot prevent every problem by itself. Programs also have to use the tools correctly.

Security and protection: the operating system uses permissions to control who can see or change something. If every app could read, change or delete every file, one bad or broken app could destroy your homework, read your messages, or stop the whole computer.

The next lecture shows deadlock and synchronization step by step.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# Sharing the CPU

Many programs, one processor, very short turns.

<!--
Part 3 is about process management: how the operating system shares the CPU between many programs.
-->

---
minutes: 2.5
---

# A process is a program in execution

It is running now, or it is **ready and waiting** to run.

| State | Meaning | Example |
| --- | --- | --- |
| **Running** | The CPU works on it now | A browser draws a page |
| **Ready** | It could run, but the CPU is busy | A music app waits for its turn |
| **Waiting** (blocked) | It is paused until something happens | An app waits for a download |

<div class="callout">See them on Windows: <b>Ctrl + Alt + Del</b>, then <b>Task Manager</b></div>

<!--
A program is a file on the disk. A process is a program that was started and is managed by the operating system. It is running, or it is waiting to run.

Running: the CPU executes its instructions right now. Ready: the process could run at once, but the CPU is busy with something else. It is like standing in line at a coffee shop: you are ready to order, but another person is being served. Waiting, also called blocked: the process cannot continue until something happens, for example until data arrives from a disk or from the network.

The important difference: ready means waiting for the CPU. Waiting means waiting for something else.

On Windows, Ctrl + Alt + Del and then Task Manager shows the many processes that compete for the CPU.
-->

---
minutes: 2
---

# Practice: which state is it?

<SortIt
  :bins="['Running', 'Ready', 'Waiting']"
  :items="[
    { text: 'Spotify has its song, but the CPU is busy with a game.', bin: 1, why: 'Only the CPU is missing.' },
    { text: 'Word asked the disk for a file. The file is not here yet.', bin: 2, why: 'It cannot continue without the file.' },
    { text: 'The CPU is adding two numbers for the calculator.', bin: 0, why: 'The CPU works on it right now.' },
    { text: 'A program waits until you press a key.', bin: 2, why: 'It waits for input, not for the CPU.' },
  ]"
/>

<!--
Spotify has everything it needs except the CPU, so it is Ready. Word cannot continue without the file, so it is Waiting. The calculator is Running, because the CPU works on it right now. The program that needs a key press is Waiting, because a key press is input.
-->

---
minutes: 1.5
---

# The CPU offers one thing: time

You have many tasks and **limited time**. So does the CPU.

<div class="cols">
<div class="card blue">

### Scheduler = policy

**Decides** which process gets the CPU next

</div>
<div class="card orange">

### Dispatcher = mechanism

**Makes** the switch happen

</div>
</div>

<div class="callout">The OS decides <b>who</b> gets the CPU and <b>for how long</b>.</div>

<!--
Time is the most valuable resource of the CPU. A person with many tasks cannot do them all at the same moment, so the person switches between them. The CPU does the same.

A computer has one processor or a few cores, but many processes. The operating system divides the time between them. This is where policy and mechanism return. The scheduler is the policy: it decides which process is next. The dispatcher is the mechanism: it carries out the switch.

The next slides show time slicing, the dispatcher, the scheduler, and what makes a process change its state.
-->

---
minutes: 2.5
---

# Time slicing: everybody gets a turn

CPU time is cut into **slices** of fixed size, for example **100 ms** (1/10 second).

**Three ways a turn can end:**

1. The process is **finished**
2. The process asks for **input or output**
3. The slice is **used up**

<div class="callout">Each time, <b>another process</b> takes the CPU. Why also in case 2?</div>

<p class="cred">Today: Windows uses slices of about 20 ms (<a href="https://learn.microsoft.com/en-us/windows/win32/procthread/multitasking" target="_blank">Microsoft Learn</a>)</p>

<style>
.cred { margin: 10px 0 0 !important; font-size: 19px !important; }
</style>

<!--
A time slice is a short turn on the CPU. Another name is time quantum. The slide uses 100 milliseconds, which is one tenth of a second, as a typical textbook value. Real systems differ. Microsoft describes a slice of approximately 20 milliseconds for Windows.

A turn can end in three ways. The process finishes its work before the slice ends. Or the process asks for input or output, for example data from a disk. Or the process uses its whole slice and still has more to do. Then the operating system interrupts it, and it goes back to the line.

Why does another process take over in case 2? A disk is very slow compared with the CPU. If a process has to wait two seconds for its data, the CPU would do nothing for two seconds. Instead, another process that is ready can use this time.

The turns are so short that many programs seem to run at the same time, even on a single CPU core.
-->

---
minutes: 3
---

# Try it: one CPU, three processes

<SliceLab />

<!--
Three processes share one CPU: Chrome, Spotify and an updater. A slice is at most 100 milliseconds. The bar shows how the CPU time is used, and the boxes show the state of each process after the turn.

Turn 1: Chrome uses its whole slice of 100 ms and goes back to Ready. Turn 2: Spotify runs for 40 ms, then it asks the disk for a song. It goes to Waiting, and the CPU goes on with another process. Turn 3: the updater needs only 60 ms and is finished. Turn 4: Chrome runs for a full slice again. During this time, the song data arrives, so Spotify is Ready. Turn 5: Spotify runs for 40 ms and then waits for the next part of the song.

All three ways to end a turn appear here: used up, input or output, and finished. The numbers are invented for the example.
-->

---
minutes: 3
---

# The dispatcher switches processes

<SwitchLab />

<div class="callout">The <b>Process Control Block (PCB)</b> remembers everything about one process: program counter, registers, memory and I/O data.</div>

<!--
The dispatcher is the mechanism that replaces one process with another. This is a process switch, also called a context switch.

Every process has its own data structure, the Process Control Block, or PCB. It contains the program counter, the register values, and other data to manage the process, its memory, and its input and output.

The steps in the activity: process A is running with program counter 104 and register value 7. The time slice ends. First, the CPU values of A are written to the PCB of A, the outgoing process. Then the values from the PCB of B, the incoming process, are written into the CPU. B runs, so its values change to 308 and 60. When the turn of B ends, its values are saved too. Then A is loaded again, and it continues at 104, exactly where it stopped.

People do something similar. If you stop writing an essay to do math homework, you save the essay first. Later you open it and continue at the same place. Your brain also needs a moment to adjust when you change from one task to another.
-->

---
minutes: 3.5
---

# The scheduler chooses who is next

It puts the **ready** processes in order. The rule is its **policy**.

<SchedLab />

<!--
The scheduler decides the order of the Ready processes in the queue, which is the waiting line. It follows a scheduling policy. The activity uses three jobs that came in this order: a video job of 7 seconds, an email of 1 second, and an alarm of 4 seconds. The alarm is the most important job, and the video is the least important one. To keep it simple, each job runs to its end.

First-come, first-served works like the line in a coffee shop. The waiting times are 0, 7 and 8 seconds, and the average is 5. It is fair, but the long video makes everybody wait.

Priority: the alarm goes first, then the email, then the video. The waiting times are 0, 4 and 5, and the average is 3. A process with a low priority can wait for a very long time. This problem is called starvation.

Shortest job first: the email goes first, then the alarm, then the video. The waiting times are 0, 1 and 5, and the average is 2. This is the best average for these jobs.
-->

---
minutes: 1.5
---

# Why prefer jobs with lots of I/O?

<div class="cols center">
<div>

**Shortest job first** looks at the **past time slices** of each process.

It likes processes with a lot of input and output (I/O).

**Why?**

</div>
<div>

<Quiz
  :options="['They are more important', 'They use the CPU only briefly', 'They came first']"
  :answer="1"
  explain="They run for a moment, then wait. The CPU is free again."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is B. The operating system cannot know the future, so it looks at the past: how much of its time slices did a process use? A process with a lot of input and output uses the CPU only for a moment and then waits for a disk or for the user. So it counts as a short job.

This is also good for the whole computer. When such a process goes first, it starts its disk work early. Then the disk and the CPU work at the same time, and the system reacts quickly.
-->

---
minutes: 3
---

# What makes a process change state?

<StateLab />

<!--
The diagram has three states and four arrows. Ready to Running: the dispatcher gives the process the CPU. Running to Ready: the time slice ends, so the process goes back to the line. Running to Waiting: the process asks for input or output, for example data from a file. Waiting to Ready: the input or output is complete.

There is no arrow from Waiting to Running. When the data arrives, the CPU is usually busy with another process. So the process goes to Ready first and waits for its turn. There is also no arrow from Ready to Waiting: only a running process can ask for input or output.

A click on an event that is not possible in the current state shows a message instead of a move.
-->

---
minutes: 1.5
---

# Quick check: the download is done

<div class="cols center">
<div>

A process was **waiting** for a download.

Now all the data is here.

**What is its next state?**

</div>
<div>

<Quiz
  :options="['Running', 'Ready', 'It stays in Waiting']"
  :answer="1"
  explain="It goes back to the line. The scheduler decides when it runs."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is B, Ready. The process has its data, so it is not blocked any more. But the CPU may be busy with another process. The process joins the line of ready processes, and the scheduler decides when it runs again.
-->

---
minutes: 1
---

# Four ideas to take home

- The OS stands between **your apps and the hardware**
- **Policy** decides what, **mechanism** does it
- A process is **running, ready or waiting**
- The **scheduler** chooses, the **dispatcher** switches

<!--
Four ideas summarize the lecture. The operating system stands between apps and hardware and controls the CPU, the memory and the devices. A policy is a decision, and a mechanism is the way to carry it out. A process is running, ready or waiting. The scheduler chooses the next process, and the dispatcher makes the switch. Time slices are so short that many programs seem to run at once.
-->

---
hide: true
minutes: 0
---

# How the CPU part connects to CS2023

| In this lecture | CS2023 knowledge unit |
| --- | --- |
| OS between hardware and apps; its functions | OS-Purpose 1, 2 (CS Core) |
| Processes and resources; timer and I/O interrupts | OS-Principles 2, 6 (CS Core) |
| Policy and mechanism | OS-Protection 5 (KA Core) |
| First-come first-served, priority, shortest job first | OS-Scheduling 2, 5 (KA Core) |
| Dispatcher, process switch, PCB | OS-Process 4 (KA Core) |

- **Dispositions:** meticulous, proactive

<p class="small">Numbers are topic numbers. Checked against the CS2023 Body of Knowledge (csed.acm.org). Introductory coverage; not full CS Core or KA Core treatment.</p>

<style>
.slidev-layout.slidev-layout table { font-size: 20px; }
.slidev-layout.slidev-layout .small { font-size: 18px; }
</style>

<!--
How this lecture maps to Computer Science Curricula 2023 (CS2023), checked against the Body of Knowledge published at csed.acm.org.

OS-Purpose: topic 1 says that operating systems mediate between general purpose hardware and application-specific software, and topic 2 is universal operating system functions. OS-Principles: topic 2 is abstractions, processes and resources, and topic 6 is interrupts, with timer interrupts for time slices and I/O interrupts for blocked processes as examples. OS-Protection, topic 5, is policy and mechanism separation. OS-Scheduling: topic 2 is schedulers and policies, and topic 5 is fairness and starvation. OS-Process, topic 4, is dispatching and context switching.

The coverage is introductory and does not complete any CS2023 unit.
-->

---
minutes: 0.5
---

# Next time: memory and safety

<div class="cols">
<div class="card blue">

### Coming up

**Operating systems, continued**: memory, storage, and safe sharing

</div>
<div class="card orange">

### Try this at home

Open **Task Manager** (Windows) or **Activity Monitor** (Mac). Which process uses the most CPU time?

</div>
</div>

<Credit>This slide is prepared from Prof. David Stucki's and Dr. Pete Sanderson's notes</Credit>

<!--
The next lecture continues with operating systems: how they manage memory and storage, and how programs share things safely.

The take-home exercise: Task Manager on Windows and Activity Monitor on a Mac list all processes with the CPU time they use. Most of the time, most processes use almost no CPU time, because they are waiting.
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
