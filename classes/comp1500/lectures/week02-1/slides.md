---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1500 – Inside a Computer
info: |
  What makes something a computer? You will write your own definition, look at
  the parts inside, and see how memory stores numbers. Then you will follow
  one small program through the machine, step by step.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1500</div>

# Every computer has the <span class="hl">same basic parts</span>

<p class="cover-course">Introduction to Computer Science</p>

<div class="cover-topics">
  <span>What is a computer?</span>
  <span>Von Neumann</span>
  <span>Memory</span>
  <span>Fetch, decode, execute</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <defs>
      <marker id="cover-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto">
        <path d="M0,0 L10,5 L0,10 z" fill="#3730a3" />
      </marker>
    </defs>
    <rect x="85" y="20" width="150" height="116" rx="18" fill="#eef2ff" stroke="#3730a3" stroke-width="4" />
    <text x="160" y="88" text-anchor="middle" class="cover-art-obj">CPU</text>
    <g stroke="#3730a3" stroke-width="5"><path d="M112 6 V20 M144 6 V20 M176 6 V20 M208 6 V20" /></g>
    <g fill="none" stroke="#3730a3" stroke-width="4">
      <path d="M140 136 V206" marker-end="url(#cover-arrow)" />
      <path d="M180 208 V138" marker-end="url(#cover-arrow)" />
    </g>
    <rect x="30" y="210" width="260" height="92" rx="14" fill="#fff7ed" stroke="#c2410c" stroke-width="4" />
    <path d="M95 210 V260 M160 210 V260 M225 210 V260 M30 260 H290" stroke="#c2410c" stroke-width="3" />
    <text x="62" y="243" text-anchor="middle" class="cover-art-name">2</text>
    <text x="127" y="243" text-anchor="middle" class="cover-art-name">3</text>
    <text x="192" y="243" text-anchor="middle" class="cover-art-name">5</text>
    <text x="160" y="290" text-anchor="middle" class="cover-art-obj">Memory</text>
  </svg>
</div>
</div>

<!--
This lecture answers the question "What is a computer?" It starts with a definition, then opens the machine and looks at its parts, then looks closely at memory, and finally follows a small program through the computer.

The drawing on the right shows a box labeled CPU above a box labeled Memory. Two arrows connect them, one in each direction. The memory has small cells holding 2, 3 and 5. The CPU takes numbers from memory, works on them and sends the answer back.

CS2023 areas: Architecture and Organization (AR) and Systems Fundamentals (SF).
-->

---
minutes: 1
---

# By the end of today, you can do four things

<div class="card">

- **Define** a computer in one clear sentence <span class="tag">SF</span>
- **Name** the main parts and explain what each one does <span class="tag">AR</span>
- **Use** addresses and units to describe memory <span class="tag">AR</span>
- **Trace** one instruction through the computer <span class="tag">AR</span>

</div>

<div class="callout">Last time: what is an algorithm? Today: the machine that runs it.</div>

<!--
There are four goals. Define a computer in one clear sentence. Name the main parts of a computer and explain what each one does. Use addresses and units, such as KB and GB, to describe memory. Trace one instruction as it moves through the computer.

The labels are CS2023 area codes. SF is Systems Fundamentals and AR is Architecture and Organization.

Last time we asked what an algorithm is. A computer is the machine that carries algorithms out.
-->

---
minutes: 2.5
---

# Warm-up: which property is it?

<SortIt
  :bins="['Well-ordered', 'Unambiguous', 'Computable', 'Result', 'Halts']"
  :items="[
    { text: 'You always know which step comes next.', bin: 0, why: 'The steps follow a clear order.' },
    { text: 'Each step has only one possible meaning.', bin: 1, why: 'Each step is precisely defined, so nobody has to guess.' },
    { text: 'Every step is something the machine can actually do.', bin: 2, why: 'Each step must be feasible with the given resources.' },
    { text: 'You get an output, or the problem is solved.', bin: 3, why: 'An algorithm produces a result.' },
    { text: 'It must eventually stop.', bin: 4, why: 'An algorithm halts in a finite amount of time.' },
  ]"
/>

<p class="small">Remember the building blocks too: <b>sequence</b>, <b>selection</b> and <b>iteration</b>.</p>

<!--
A review of last time. The formal definition of an algorithm: a well-ordered collection of unambiguous and effectively computable operations that, when executed, produces a result and halts in a finite amount of time.

The five statements match its five properties in order.
1. Well-ordered: the steps follow a clear order, so you always know what comes next.
2. Unambiguous: each step is precisely defined, with no room for multiple interpretations.
3. Effectively computable: every step must be something the machine can actually do with the given resources.
4. Produces a result: it generates an output or solves the problem it was designed for.
5. Halts: it must eventually stop.

The three building blocks are sequence (do this, then that), selection (making decisions with if and else) and iteration (repeating tasks with loops).
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# What is a computer?

You use one every day. Can you define it?

<!--
Part 1 builds a definition of a computer, starting from our own ideas and ending with a definition that we can use for the rest of the course.
-->

---
minutes: 3
---

# Your turn: how would you define a computer?

<div class="cols center">
<div>

1. **Write** your own definition in **one sentence**
2. **Pair up** and share it with a neighbor
3. **Compare:** what is the same? What is different?

<div class="callout">There is no wrong answer yet. Just try!</div>

</div>
<WorkTimer :minutes="1" />
</div>

<!--
The task is to write a definition of a computer in one sentence, then share it with a neighbor and compare. The clock counts down one minute of writing time.

Many first definitions mention a screen, a keyboard, the internet or calculations. The next slides test whether such definitions fit every computer, and only computers.
-->

---
minutes: 2
---

# A good definition is not too narrow or too broad

<div class="three">
<div class="card orange">

### ✗ Too specific

**“A laptop”**

Leaves out phones, servers and game consoles

</div>
<div class="card blue">

### ✓ Just right

**Precise** and **general**

Fits all computers, and only computers

</div>
<div class="card orange">

### ✗ Too general

**“A machine”**

Could mean a blender!

</div>
</div>

<div class="callout">A good definition balances precision and generality.</div>

<style>
.three { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.three .card { min-height: 230px; padding: 14px 18px; }
.three h3 { white-space: nowrap; font-size: 24px; }
.slidev-layout.slidev-layout h1 { font-size: 34px; }
</style>

<!--
Some definitions are too narrow, or too specific. "A laptop" leaves out phones, game consoles and servers. A server is a computer that provides something, such as a web page, to other computers.

Other definitions are too broad, or too general. "A machine" could mean a blender.

A good definition balances precision and generality, so that it fits all computers but not everything else.
-->

---
minutes: 2.5
---

# Practice: test these definitions

<SortIt
  :bins="['Too specific', 'Just right', 'Too general']"
  :items="[
    { text: '“A computer is something that uses electricity.”', bin: 2, why: 'A lamp uses electricity too.' },
    { text: '“A computer is a box with a screen and a keyboard.”', bin: 0, why: 'It leaves out tablets, servers and the computer inside a car.' },
    { text: '“A computer is a thing that helps people.”', bin: 2, why: 'So does an umbrella!' },
    { text: '“A computer takes input, follows instructions, stores information and gives output.”', bin: 1, why: 'It fits phones, laptops and servers, but not a lamp or an umbrella.' },
  ]"
/>

<p class="small">Now look at your own definition. Which group is it in?</p>

<!--
1. "Something that uses electricity" is too general, because a lamp uses electricity too.
2. "A box with a screen and a keyboard" is too specific. Many tablets have no keyboard, many servers have no screen, and a car contains small computers with neither.
3. "A thing that helps people" is too general. An umbrella helps people as well.
4. "Takes input, follows instructions, stores information and gives output" is just right. It describes what every computer does without naming one kind of computer. It is close to the definition on the next slide.
-->

---
minutes: 2
---

# Our definition of a computer has four parts

<DefinitionExplorer :parts="[
  { pre: 'A computer is a device that ', t: 'accepts input', post: ', ', say: 'Information goes in: a tap, a key press, a photo, a temperature.' },
  { pre: '', t: 'processes it', post: ' according to instructions, ', say: 'It works on the input by following an algorithm.' },
  { pre: '', t: 'stores information', post: ', and ', say: 'It keeps numbers, text and instructions to use later.' },
  { pre: '', t: 'produces output', post: '.', say: 'Information comes out: on a screen, on paper or as sound.' },
]" />

<p class="small">Without all four parts, it is not really a computer.</p>

<!--
A widely used working definition: a computer is a device that accepts input, processes it according to instructions, stores information, and produces output.

It has four essential parts, and each highlighted phrase explains one.
1. Accepts input: information goes in, such as a tap, a key press, a photo or a temperature.
2. Processes it: the computer works on the input by following instructions. Those instructions are an algorithm.
3. Stores information: it keeps numbers, text and instructions to use later.
4. Produces output: information comes out, on a screen, on paper or as sound.

Without all four, it is not really a computer.
-->

---
minutes: 1.5
---

# We can look at a computer in two ways

<div class="cols">
<div class="card orange">

### Physical view

The **hardware**: parts you can touch

- Circuits
- Chips
- Storage devices

</div>
<div class="card blue">

### Conceptual view

The **function**: what it does

- Input → process → output
- Storage

</div>
</div>

<div class="callout">Same computer, two views: what it is made of, and what it does.</div>

<!--
There are two viewpoints on the same machine.

The physical view looks at the hardware, which means the parts you can touch: circuits, chips and storage devices.

The conceptual view, also called the functional view, looks at what the computer does: it takes input, processes it, produces output, and stores information. "Conceptual" means that we think about the idea and not about the material.

A keyboard is a physical part. "Accepting input" is its conceptual role. A touchscreen is a different physical part with the same conceptual role.
-->

---
minutes: 2.5
---

# Practice: input, processing, storage or output?

<SortIt
  :bins="['Input', 'Processing', 'Storage', 'Output']"
  :items="[
    { text: 'You type on the keyboard.', bin: 0, why: 'Information goes into the computer.' },
    { text: 'The CPU calculates the answer to your math problem.', bin: 1, why: 'The computer works on the information.' },
    { text: 'You save a file to disk.', bin: 2, why: 'The information is kept for later.' },
    { text: 'The screen displays your essay.', bin: 3, why: 'Information comes out to you.' },
    { text: 'Your phone hears you say a command.', bin: 0, why: 'The microphone brings your voice in as input.' },
  ]"
/>

<!--
1. Typing on the keyboard is input: information goes into the computer.
2. The CPU calculating a math problem is processing. CPU stands for central processing unit, the part that does the work.
3. Saving a file to disk is storage: the information is kept for later.
4. The screen displaying an essay is output: information comes out.
5. A phone hearing a spoken command is input, because the microphone brings sound in. Recognizing the words afterwards is processing, and the spoken reply is output.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# What is inside?

One design, from 1945, is still in your pocket.

<!--
Part 2 looks at the parts inside a computer and how they are connected. The design was described by John von Neumann in 1945, and almost every modern computer, including phones, still follows its main idea.
-->

---
minutes: 3
---

# Von Neumann: programs live in memory

<div class="vn">
<svg viewBox="0 0 540 340" role="img" aria-label="An input device sends information to the computer. Inside the computer, a CPU containing a control unit and an arithmetic logic unit exchanges information in both directions with one memory unit. The computer sends information to an output device.">
  <defs><marker id="vn-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#0f172a" /></marker></defs>
  <rect x="130" y="4" width="280" height="332" rx="16" fill="#f1f5f9" stroke="#475569" stroke-width="3" />
  <rect x="148" y="18" width="244" height="190" rx="12" fill="#eef2ff" stroke="#3730a3" stroke-width="4" />
  <rect x="166" y="58" width="208" height="60" rx="8" fill="#fff" stroke="#3730a3" stroke-width="3" />
  <rect x="166" y="132" width="208" height="60" rx="8" fill="#fff" stroke="#3730a3" stroke-width="3" />
  <rect x="148" y="262" width="244" height="60" rx="12" fill="#fff7ed" stroke="#c2410c" stroke-width="4" />
  <rect x="4" y="138" width="86" height="64" rx="10" fill="#fff" stroke="#475569" stroke-width="3" />
  <rect x="450" y="138" width="86" height="64" rx="10" fill="#fff" stroke="#475569" stroke-width="3" />
  <g class="lbl" text-anchor="middle"><text x="270" y="46">CPU</text><text x="270" y="95">Control Unit</text><text x="270" y="160">Arithmetic</text><text x="270" y="182">Logic Unit (ALU)</text><text x="270" y="299">Memory</text><text x="47" y="177">Input</text><text x="493" y="177">Output</text></g>
  <g fill="none" stroke="#0f172a" stroke-width="4"><path d="M90 170 H128" marker-end="url(#vn-arrow)" /><path d="M410 170 H448" marker-end="url(#vn-arrow)" /><path d="M248 208 V260" marker-end="url(#vn-arrow)" /><path d="M292 262 V210" marker-end="url(#vn-arrow)" /></g>
</svg>
<div>

- **Stored program:** the instructions are kept in memory
- **One memory** holds both **instructions** and **data**
- **Control Unit + ALU = CPU**

<div class="callout">New program in memory, new job for the same machine.</div>

</div>
</div>

<style>
.vn { display: grid; grid-template-columns: 1.35fr 1fr; gap: 26px; align-items: center; }
.vn svg { width: 100%; }
.lbl text { font-size: 20px; font-weight: 700; fill: #0f172a; }
.vn li, .vn .callout { font-size: 22px; }
.slidev-layout.slidev-layout h1 { font-size: 34px; }
</style>

<!--
The von Neumann architecture is the foundation of almost every modern computer. "Architecture" here means the design of the machine.

It is based on the stored program concept: the instructions of a program are kept in memory, just like the numbers they work on. A single memory holds both the instructions and the data. To give the computer a new job, we put a new program in memory. We do not have to rebuild the machine. On early machines such as ENIAC, programmers had to move cables to change the program.

The diagram shows an input device on the left with an arrow into the computer, and an arrow out to an output device on the right. Inside the computer are two boxes. The upper one is the CPU, the central processing unit. It contains the control unit, which directs the work, and the arithmetic logic unit or ALU, which does calculations and comparisons. The control unit plus the ALU make the CPU. The lower box is the memory. Two arrows between the CPU and the memory show that information travels both ways.
-->

---
minutes: 2.5
---

# Trace it: which part does each job in 2 + 3?

<SortIt
  :bins="['Memory', 'Control Unit', 'ALU', 'Output']"
  :items="[
    { text: 'Keeps the numbers 2 and 3, and the instructions', bin: 0, why: 'One memory holds both data and instructions.' },
    { text: 'Gets each instruction and works out what it means', bin: 1, why: 'It fetches and decodes instructions, then directs the other parts.' },
    { text: 'Performs the addition', bin: 2, why: 'The arithmetic logic unit does the math: 2 + 3 = 5.' },
    { text: 'Shows the 5', bin: 3, why: 'An output device, such as the screen, shows the result.' },
  ]"
/>

<!--
To add 2 + 3, four parts work together.

1. Memory stores the numbers and the instructions.
2. The control unit fetches each instruction, which means it gets it from memory, and decodes it, which means it works out what the instruction says.
3. The ALU performs the addition: 2 + 3 = 5.
4. An output device, such as the screen, shows the result.

If a person types the numbers, an input device is involved as well. The last part of the lecture shows the same calculation in more detail.
-->

---
minutes: 2.5
---

# A computer system has four components

<div class="comp">
<div class="card">

### Input

Keyboard, mouse, sensors

</div>
<div class="card">

### Output

Screen, printer, speakers

</div>
<div class="card blue">

### Processor (CPU)

- **Control Unit (CU):** directs
- **Arithmetic Logic Unit (ALU):** calculates

<p class="small">Think: the “brain”</p>

</div>
<div class="card orange">

### Memory

RAM, cache, registers, storage

<p class="small">Think: a notepad</p>

</div>
</div>

<div class="callout">Which of these do <b>you</b> interact with most every day?</div>

<style>
.comp { display: grid; grid-template-columns: 1.25fr 1fr; gap: 14px; }
.comp .card { padding: 8px 20px; }
.comp .card p { margin: 2px 0; }
.comp li { margin: 1px 0 !important; font-size: 22px; }
</style>

<!--
A computer system has four big pieces.

Input devices bring information in: keyboard, mouse and sensors. A sensor measures something, such as light, movement or temperature. Output devices bring information out: screen, printer and speakers.

The processor, or CPU, has two parts: the control unit, CU, which directs the work, and the arithmetic logic unit, ALU, which calculates. The CPU is often called the brain of the computer. It is only a nickname, because the CPU follows instructions and does not understand them.

Memory includes several kinds. RAM, random access memory, holds what the computer is using right now, like a short-term notepad. Cache is a small, very fast memory that keeps copies of what the CPU needs often. Registers are tiny memories inside the CPU itself. Storage, such as a disk, keeps files even when the power is off.

Which part do people interact with most? Input and output are the ones we touch and see: the keyboard, the touchscreen and the speakers. Memory and the processor work out of sight, for example when an app opens quickly or a game runs smoothly.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# How does memory work?

Think of a long street of numbered houses.

<!--
Part 3 looks closely at memory. A useful picture is a street with numbered houses: every house has an address, and something is inside each house.
-->

---
minutes: 2
---

# Memory is a row of cells, each with an address

<div class="street" role="img" aria-label="Five memory cells with addresses 0 to 4 holding the values 12, 7, 200, 65 and 0.">
  <div v-for="(v, i) in [12, 7, 200, 65, 0]" :key="i"><span>address {{ i }}</span><b>{{ v }}</b></div>
</div>

- **Memory** is the part that stores data and gets it back
- **RAM** = random access memory
  - Organized into **cells**, each with a **unique address**
  - **Equal time** to access any cell
  - Values may be **read** and **changed**
  - A cell is typically **8 bits** wide (a bit is a 0 or a 1)

<style>
.street { display: flex; gap: 12px; margin-bottom: 14px; }
.street div { flex: 1; border: 3px solid var(--c-accent); border-radius: 12px; overflow: hidden; text-align: center; background: #fff; }
.street span { display: block; font-size: 18px; background: var(--c-accent-soft); color: var(--c-accent); }
.street b { display: block; font-size: 26px; padding: 4px 0; }
.slidev-layout.slidev-layout li { margin: 3px 0; font-size: 23px; }
.slidev-layout.slidev-layout h1 { font-size: 34px; }
</style>

<!--
Memory is the functional unit for storing data and getting it back, which is called storage and retrieval.

The main memory is RAM, random access memory. It is organized into cells, and each cell has a unique address. The picture shows five cells with addresses 0 to 4, holding the values 12, 7, 200, 65 and 0. The address is where the cell is, like a house number. The value is what is inside. Address 1 holds the value 7; they are two different things. Addresses start at 0.

"Random access" means that it takes equal time to access any cell. The computer does not have to walk past cell 0 and cell 1 to reach cell 1,000,000. Cell values may be read, which means looked at, and changed.

The cell size, also called the memory width, is typically 8 bits. A bit is a single 0 or 1. Eight bits together are called one byte.
-->

---
minutes: 3.5
---

# Try it: read and write memory cells

<MemoryCells />

<!--
The demo shows eight cells with addresses 0 to 7. Clicking a cell chooses its address. The strip below shows the eight bits stored in that cell. For example, address 3 holds 65, which is stored as 01000001. How bits represent numbers is a topic of its own; here it is enough to see that there are always eight.

Reading a cell gives its value and does not change it. Reading address 3 gives 65, and the cell still holds 65.

Writing replaces the value. After writing 42 to address 3, the old value 65 is gone. A cell remembers only its latest value.

Trying to write 300 fails, because 8 bits can hold only 256 different values, from 0 to 255. Larger numbers need more than one cell.
-->

---
minutes: 2.5
---

# Each unit of memory is 1,024 times the last

<div class="units">

| Unit | Name | Exact number of bytes | Close to |
| --- | --- | --- | --- |
| 1 KB | kilobyte | 2<sup>10</sup> = 1,024 | 10<sup>3</sup> |
| 1 MB | megabyte | 2<sup>20</sup> = 1,048,576 | 10<sup>6</sup> |
| 1 GB | gigabyte | 2<sup>30</sup> = 1,073,741,824 | 10<sup>9</sup> |
| 1 TB | terabyte | 2<sup>40</sup> = 1,099,511,627,776 | 10<sup>12</sup> |
| 1 PB | petabyte | 2<sup>50</sup> = 1,125,899,906,842,624 | 10<sup>15</sup> |
| 1 EB | exabyte | 2<sup>60</sup> = 1,152,921,504,606,846,976 | 10<sup>18</sup> |
| 1 ZB | zettabyte | 2<sup>70</sup> | 10<sup>21</sup> |
| 1 YB | yottabyte | 2<sup>80</sup> | 10<sup>24</sup> |

</div>

<p class="small">1 byte = 8 bits. You do not need to memorize the long numbers!</p>

<style>
.slidev-layout.slidev-layout .units table { font-size: 20px; margin: 0; }
.slidev-layout.slidev-layout .units td, .slidev-layout.slidev-layout .units th { padding: 3px 12px 3px 0; line-height: 1.3; }
.units td:first-child { font-weight: 700; }
.units sup { font-size: 0.75em; line-height: 0; }
.small { margin-top: 10px !important; }
</style>

<!--
Memory is measured in bytes. One byte is 8 bits, usually one cell. Because computers count in twos, the units are powers of 2, and each unit is 1,024 times the one before it.

One kilobyte, KB, is 2 to the 10th power, 1,024 bytes, close to a thousand. One megabyte, MB, is 2 to the 20th, 1,048,576 bytes, close to a million. One gigabyte, GB, is 2 to the 30th, 1,073,741,824 bytes, close to a billion. One terabyte, TB, is 2 to the 40th, 1,099,511,627,776 bytes, close to a trillion. One petabyte, PB, is 2 to the 50th, close to 10 to the 15th. One exabyte, EB, is 2 to the 60th, close to 10 to the 18th. One zettabyte, ZB, is 2 to the 70th, close to 10 to the 21st. One yottabyte, YB, is 2 to the 80th, close to 10 to the 24th.

The order of the units and the idea of "about a thousand times bigger each time" matter more than the exact numbers.

Companies that sell disks often use exactly 1,000 for each step. That is one reason a new 1 TB disk can show up as about 931 GB on a computer that divides by 1,024.
-->

---
minutes: 2.5
---

# Try it: how big is that, really?

<MemoryUnits />

<!--
The demo climbs from kilobytes to yottabytes. Each step up multiplies the size by 1,024.

To picture the sizes, the demo uses a small photo of about 1 MB. One KB is about half a page of plain text, because one character takes about one byte. One GB is about a thousand small photos, one TB about a million, one PB about a billion and one EB about a trillion. One ZB would be more than 100,000 small photos for every person on Earth, and one YB more than 100 million for every person.

Phones usually store a few hundred GB, and laptops often store around 1 TB. Real photos from a new phone are often larger than 1 MB, so fewer of them fit.
-->

---
minutes: 1.5
---

# More address bits reach many more cells

<div class="cols center">
<div>

| Bits | Number of different addresses |
| --- | --- |
| 16 | 2<sup>16</sup> = 65,536 |
| 24 | 2<sup>24</sup> = 16,777,216 |
| 32 | 2<sup>32</sup> = 4,294,967,296 |
| 64 | 2<sup>64</sup> = 18,446,744,073,709,551,616 |

</div>
<div class="card blue">

### One more bit = twice as many

- 1 bit: 0 or 1 → **2**
- 2 bits: 00, 01, 10, 11 → **4**
- 3 bits → **8**

</div>
</div>

<div class="callout">With 32 bits and one byte per cell, a computer can reach <b>4 GB</b> of memory.</div>

<style>
.cols { grid-template-columns: 1.4fr 1fr; gap: 24px; }
.slidev-layout.slidev-layout table { font-size: 21px; }
.slidev-layout.slidev-layout td { white-space: nowrap; }
sup { font-size: 0.75em; line-height: 0; }
.card { padding: 12px 16px; }
.card h3 { font-size: 21px; white-space: nowrap; }
.card li { font-size: 21px; }
</style>

<!--
An address is also stored as bits. The number of bits decides how many different addresses are possible.

One bit gives 2 choices, 0 or 1. Two bits give 4: 00, 01, 10 and 11. Three bits give 8. Each extra bit doubles the number of choices, so n bits give 2 to the nth power.

With 16 bits there are 65,536 addresses. With 24 bits there are 16,777,216. With 32 bits there are 4,294,967,296. With 64 bits there are 18,446,744,073,709,551,616.

If every address refers to one byte, 32 bits can reach 4,294,967,296 bytes, which is exactly 4 GB. This is one reason why modern computers and phones moved from 32 to 64 bits.
-->

---
minutes: 1.5
---

# Practice: how many photos fit?

<div class="cols center">
<div>

One photo is **4 MB**.

Your phone has **1 GB** free.

**About how many photos fit?**

<p class="small">Hint: 1 GB = 1,024 MB</p>

</div>
<div>

<Quiz
  :options="['About 25', 'About 250', 'About 4,000']"
  :answer="1"
  explain="1,024 MB ÷ 4 MB = 256 photos. First use the same unit, then divide."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is B, about 250. One GB is 1,024 MB, and 1,024 divided by 4 is 256 photos.

The first step is to write both sizes in the same unit. The answer 4,000 comes from multiplying 1,024 by 4 instead of dividing. The answer 25 is ten times too small.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 4</div>

# How does it run a program?

One small cycle, repeated billions of times a second.

<!--
Part 4 puts the pieces together. The CPU runs a program by repeating one small cycle. Modern CPUs repeat it billions of times every second.
-->

---
minutes: 2.5
---

# The CPU repeats fetch, decode, execute

<div class="cycle">
<div class="card blue">

### 1. Fetch

The CPU gets an instruction from memory

</div>
<div class="arr" aria-hidden="true">→</div>
<div class="card blue">

### 2. Decode

The Control Unit works out what it means

</div>
<div class="arr up" aria-hidden="true">↑</div>
<div></div>
<div class="arr" aria-hidden="true">↓</div>
<div class="card orange">

### 4. Store

The result may go back into memory

</div>
<div class="arr" aria-hidden="true">←</div>
<div class="card orange">

### 3. Execute

The ALU or other hardware carries it out

</div>
</div>

<div class="callout">Then it fetches the next instruction, and the cycle starts again.</div>

<style>
.cycle { display: grid; grid-template-columns: 1fr 60px 1fr; gap: 4px 10px; align-items: center; }
.cycle .card { min-height: 118px; padding: 10px 20px; }
.cycle .card p { margin: 0; }
.arr { text-align: center; font-size: 32px; line-height: 1.1; font-weight: 700; color: var(--c-accent); }
</style>

<!--
The CPU runs every program with the fetch-decode-execute cycle. The four boxes form a loop.

1. Fetch: the CPU gets an instruction from memory.
2. Decode: the control unit interprets the instruction, which means it works out what to do.
3. Execute: the ALU or other hardware carries it out.
4. Store: the result may go back into memory. Not every instruction has a result to store.

An arrow leads from store back to fetch, because the CPU then gets the next instruction. The cycle is itself an iteration, one of the three building blocks of algorithms.

A cook with a recipe works the same way: read the next line, understand it, do it, put the result on the counter, and read the next line.
-->

---
minutes: 4
---

# Try it: be the CPU and run a program

<CycleStepper />

<!--
The demo runs a program with three instructions. The memory has six cells. Addresses 0, 1 and 2 hold the instructions: add cells 3 and 4 and put the answer in cell 5; show cell 5 on the screen; stop. Addresses 3 and 4 hold the numbers 2 and 3. Address 5 is empty. Instructions and data are in the same memory: this is the stored program idea. The instructions are written in plain words here. A real computer stores them as bits.

First instruction. Fetch: the control unit gets the instruction at address 0. Decode: it works out that it must add two numbers. Execute: 2 and 3 come from memory and the ALU adds them, giving 5. Store: 5 goes into address 5.

Second instruction. Fetch: address 1. Decode: a value must be shown. Execute: the 5 goes to the screen. There is nothing to store.

Third instruction. Fetch: address 2. Decode: stop. Execute: the program halts.

"Cells 3 and 4" are addresses, not numbers to add. The computer adds what is inside those cells, 2 and 3.
-->

---
minutes: 1
---

# Quick check: what happens next?

<div class="cols center">
<div>

The CPU has just **fetched** this instruction:

<div class="card orange">

**“Add cells 3 and 4”**

</div>

**What happens next?**

</div>
<div>

<Quiz
  :options="['The ALU adds the numbers', 'The Control Unit decodes it', 'The result is stored']"
  :answer="1"
  explain="Fetch, then decode. The CPU must know what the instruction means before it can execute it."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is B: the control unit decodes the instruction. The order is fetch, decode, execute, store.

The ALU adds the numbers in the execute step, after decoding, because the CPU must first know that the instruction means "add". Storing the result comes last.
-->

---
minutes: 1
---

# Four things to remember about computers

- A computer takes **input**, **processes** it, **stores** information and gives **output**
- **CPU** = Control Unit + ALU
- One **memory** holds instructions and data, in cells with **addresses**
- The CPU repeats **fetch, decode, execute** (and store)

<div class="callout">Your phone, a game console and a giant server all work this way.</div>

<!--
Four ideas summarize the lecture. A computer accepts input, processes it according to instructions, stores information and produces output. The CPU is made of the control unit and the arithmetic logic unit. In the von Neumann design, one memory holds both instructions and data, in cells that each have an address. The CPU runs a program by repeating the cycle of fetch, decode, execute and, when there is a result, store.
-->

---
hide: true
minutes: 0
---

# How this lecture connects to CS2023

| In this lecture | CS2023 knowledge unit (all CS Core) |
| --- | --- |
| Definition and parts of a computer | SF-Overview 1 |
| Von Neumann design; fetch, decode, execute | AR-Assembly 1, 2 |
| Cells, addresses, reading and writing | AR-Memory 2 |
| Bits, bytes and memory units | AR-Representation 2 |
| Warm-up: properties of an algorithm | SDF-Algorithms 1 |

- **Dispositions:** meticulous, persistent (AL); self-directed (AR)

<p class="small">Numbers are topic numbers. Checked against the CS2023 Body of Knowledge (csed.acm.org). Introductory coverage; not full CS Core or KA Core treatment.</p>

<style>
.slidev-layout.slidev-layout table { font-size: 20px; }
.slidev-layout.slidev-layout li { font-size: 21px; }
.slidev-layout.slidev-layout .small { font-size: 18px; }
</style>

<!--
How this lecture maps to Computer Science Curricula 2023 (CS2023), checked against the Body of Knowledge published at csed.acm.org.

SF-Overview, topic 1, is the basic building blocks and components of a computer. AR-Assembly, topic 1, is the von Neumann machine architecture, and topic 2 is the control unit: instruction fetch, decode and execution. AR-Memory, topic 2, is main memory organization and operations. AR-Representation, topic 2, is bits, bytes and words. SDF-Algorithms, topic 1, is the concept of algorithm, reviewed in the warm-up.

The coverage is introductory and does not complete any CS Core or KA Core unit.
-->

---
minutes: 0.5
---

# Coming up: more of Chapter 1

<div class="cols">
<div class="card blue">

### Next time

- Chapter 1, continued

</div>
<div class="card orange">

### Try it at home

- Find how much **memory** and **storage** your phone has
- Think: who else can see what you store there?

</div>
</div>

<Credit />

<!--
The next lecture continues Chapter 1.

An optional exercise for home: find the memory (RAM) and the storage of a phone or laptop in its settings or on the maker's web page. Storage is usually many times larger than memory.

The second question is about privacy. Photos and messages may be stored on the phone, and also on a company's computers if they are backed up online. Knowing where information is stored is the first step in deciding who should be able to see it.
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
