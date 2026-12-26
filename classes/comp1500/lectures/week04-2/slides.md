---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1500 – Memory and the ALU
info: |
  How can a circuit remember a bit, and how does a computer find one cell
  among billions? You will store bits, fetch data from memory, and look inside
  the part of the processor that does the math.
layout: cover
minutes: 0.5
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1500</div>

# Circuits can <span class="hl">remember</span> and calculate

<p class="cover-course">Introduction to Computer Science</p>

<div class="cover-topics">
  <span>Flip-flops</span>
  <span>Memory</span>
  <span>ALU</span>
  <span>Control unit</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <g fill="#fff" stroke="#94a3b8" stroke-width="4"><rect x="60" y="60" width="50" height="50" /><rect x="110" y="60" width="50" height="50" /><rect x="160" y="60" width="50" height="50" /><rect x="210" y="60" width="50" height="50" /><rect x="60" y="110" width="50" height="50" /><rect x="110" y="110" width="50" height="50" /><rect x="210" y="110" width="50" height="50" /><rect x="60" y="160" width="50" height="50" /><rect x="110" y="160" width="50" height="50" /><rect x="160" y="160" width="50" height="50" /><rect x="210" y="160" width="50" height="50" /><rect x="60" y="210" width="50" height="50" /><rect x="110" y="210" width="50" height="50" /><rect x="160" y="210" width="50" height="50" /><rect x="210" y="210" width="50" height="50" /></g>
    <path d="M10 135 H158 M185 14 V108" stroke="#c2410c" stroke-width="7" />
    <rect x="160" y="110" width="50" height="50" fill="#fff7ed" stroke="#c2410c" stroke-width="6" /><text x="185" y="147" text-anchor="middle" class="cover-art-obj" style="font-size: 32px">1</text>
  </svg>
</div>
</div>

<!--
This lecture explains how a circuit can remember a bit, how memory is built from many such bits, and how the processor calculates with the data. At the end it introduces the control unit, which directs all the other parts.

The drawing shows a grid of memory cells. One row line and one column line are switched on. They cross at the selected cell, which holds a 1.

CS2023 area: Architecture and Organization (AR).
-->

---
minutes: 1
---

# After this lecture, you can do four things

<div class="card">

- **Store** a bit in a flip-flop <span class="tag">AR</span>
- **Trace** a fetch and a store in memory <span class="tag">AR</span>
- **Explain** how an address finds its cell <span class="tag">AR</span>
- **Describe** what the ALU and control unit do <span class="tag">AR</span>

</div>

<div class="callout">Last time: circuits that add and choose. Today: circuits that remember.</div>

<!--
There are four goals: store a bit in a flip-flop, trace a fetch and a store step by step, explain how an address leads to one memory cell, and describe the jobs of the arithmetic logic unit (ALU) and the control unit.

AR is the CS2023 code for Architecture and Organization, the area about how computers are built.
-->

---
minutes: 1.5
---

# Warm-up: what does a decoder do?

<div class="cols center">
<div>

A decoder has **3 input lines**.

**How many output lines does it have, and how many of them are 1?**

</div>
<div>

<Quiz
  :options="['3 outputs, and all are 1', '8 outputs, and exactly one is 1', '8 outputs, and any number can be 1']"
  :answer="1"
  explain="Three bits have 8 patterns. Each pattern turns on its own line."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is B. Three input lines have 2 to the power 3, or 8, patterns. Each output line belongs to one pattern, so exactly one output is 1.

A short review of the last lecture. The full adder circuit adds two numbers, one column at a time. The multiplexor is like a traffic officer: a selector signal decides which value passes to the arithmetic unit. The decoder receives a code and activates exactly one output line, which can start one specific circuit, such as ADD. Both circuits are used again today.
-->

---
minutes: 1
---

# Predict first: can an adder remember?

<div class="cols center">
<div>

You give an adder **1 + 1**. Then you change both inputs back to **0**.

**Does the adder still know the answer 10?**

</div>
<div>

<Quiz
  :options="['Yes, it keeps the last answer', 'No, the output changes at once', 'Only if the numbers are small']"
  :answer="1"
  explain="Its output depends only on the inputs right now."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is B. When the inputs change to 0, the output becomes 0 as well. The adder has no memory of the earlier inputs.

A computer must keep results for later, so it needs a different kind of circuit.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# How can a circuit remember?

Send the output back to the input.

<!--
The first part shows how gates can store one bit. The trick is a loop: the output of a gate goes back into the circuit as an input.
-->

---
minutes: 1.5
---

# Two kinds of circuits

<div class="cols">
<div class="card blue">

### Combinational

- Signals only go **forward**
- Output depends on the inputs **now**
- **Cannot** store data

Example: the adder

</div>
<div class="card orange">

### Sequential

- Signals can go **back** in a loop
- Output also depends on the **past**
- **Stores** bits over time

Example: memory

</div>
</div>

<div class="callout">Memory needs two operations: <b>store</b> a value, and <b>fetch</b> it later.</div>

<!--
All the circuits so far are combinational circuits, also called combinatorial circuits. They calculate outputs from inputs. The signals only move forward through the gates, so these circuits cannot store data.

Sequential circuits are designed to store bits, 0s and 1s, over time. They support operations that store a value and fetch it later. The name comes from the word sequence: the order of earlier inputs matters.
-->

---
minutes: 1.5
---

# A flip-flop stores one bit

<div class="cols center">
<div>

An **SR flip-flop** has two inputs:

- **S** for **set**: store a **1**
- **R** for **reset**: store a **0**

The stored bit is the output **Q**.

</div>
<div class="card blue">

### Like a light switch

Push it **up**: the light is on.

Push it **down**: the light is off.

**Let go: it stays as it is.**

</div>
</div>

<div class="callout">When S and R are both 0, the flip-flop <b>keeps</b> its bit.</div>

<!--
A flip-flop is a small sequential circuit that stores one bit. SR stands for set and reset. Storing a 1 is called set, and storing a 0 is called reset. The stored bit is the output Q. The second output, not Q, is the opposite of Q.

A light switch on a wall works in a similar way. A push up or down changes it, and it stays in its position when the hand is gone. In the same way, the flip-flop keeps its bit when both inputs are 0.
-->

---
minutes: 3.5
---

# Try it: set, let go, and it remembers

<FlipFlop mode="nor" />

<!--
This SR flip-flop is made of two NOR gates. The output of each gate goes back to an input of the other gate. NOR gives 1 only when both of its inputs are 0.

At the start S and R are 0 and Q is 0. When S becomes 1, the lower gate gives 0. Then both inputs of the upper gate are 0, so Q becomes 1. This is set. When S goes back to 0, Q stays 1, because the loop holds the value. When R becomes 1, Q becomes 0. This is reset. When R goes back to 0, Q stays 0.

The row 0 0 is special: the same inputs can give two different outputs, depending on what happened before. That is memory.

When S and R are both 1, both outputs are 0. This means set and reset at the same time, so it is avoided.
-->

---
minutes: 2
---

# NAND gates can remember too

<FlipFlop mode="nand" />

<!--
The same idea works with two NAND gates. NAND gives 0 only when both of its inputs are 1. Here the inputs are inverted: they are called not S and not R, and they are normally 1.

When not S goes to 0, the circuit stores a 1. When not R goes to 0, it stores a 0. When both are 1, it keeps its bit. When both are 0, both outputs are 1, and this case is avoided.

Two different circuits give the same result: one bit of memory.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# How does memory work?

Billions of bits, and each one can be found.

<!--
One flip-flop stores one bit. The second part explains how many bits are organized into memory, and how the computer finds the right one.
-->

---
minutes: 1.5
---

# Memory does two jobs: fetch and store

<div class="cols">
<div class="card blue">

### Fetch: read a copy

The value in memory **stays the same**.

It is **nondestructive**.

*Like copying a page from a file.*

</div>
<div class="card orange">

### Store: write a value

The old value is **replaced**.

It is **destructive**.

*Like erasing the page and writing a new one.*

</div>
</div>

<div class="callout">Memory is like a big filing cabinet. The address tells you which drawer.</div>

<!--
Fetch means that the processor gets a copy of a value from memory. The value in memory does not change, so fetch is called nondestructive.

Store means that the processor writes a value to memory. The new value replaces the old one, which is lost, so store is called destructive.

Memory is like a filing cabinet. To fetch is to copy a page from a file, and the file stays the same. To store is to erase the old page and put new information in its place.
-->

---
minutes: 1.5
---

# Two helpers: the MAR and the MDR

<div class="cols">
<div class="card blue">

### MAR

**M**emory **A**ddress **R**egister

Holds the **address**: *where?*

*Like the label on a drawer.*

</div>
<div class="card orange">

### MDR

**M**emory **D**ata **R**egister

Holds the **data**: *what?*

*Like a bucket that carries the data.*

</div>
</div>

<div class="callout">Fetch: data comes <b>into</b> the MDR. Store: data goes <b>out of</b> the MDR.</div>

<!--
A register is a small, very fast storage place in the processor. Two registers help with every memory access.

The MAR, or memory address register, holds the address that is used. It answers the question "where?", like the label on a drawer. The MDR, or memory data register, holds the data. It answers the question "what?", like a bucket that carries data into or out of memory.

For a fetch, the address goes into the MAR and the data comes back into the MDR. For a store, the address goes into the MAR, the data goes into the MDR, and then the data is written to memory.
-->

---
minutes: 3.5
---

# Try it: follow a fetch and a store

<MemoryAccess />

<!--
The memory system has two circuits: a decoder, and a fetch/store controller. The decoder converts the address in the MAR into a signal for one specific memory cell. The controller works like a traffic officer for the MDR. It receives a signal that says fetch or store, and it sends the data in the right direction.

A fetch from address 3 has three steps. The address 3 goes into the MAR. The decoder turns on line 3. The controller copies the value 65 into the MDR. The cell still holds 65.

A store of 42 to address 3 has four steps. The address 3 goes into the MAR. The value 42 goes into the MDR. The decoder turns on line 3. The controller writes 42 to the cell, and the old value 65 is gone.
-->

---
minutes: 2
---

# How long does memory take?

<div class="cols wide-left center">
<div>

**Memory access time:** the time to fetch or store

| | Nanoseconds |
| --- | --- |
| Our course figure for RAM | 5–10 |
| **Measured on real servers** | **about 80–115** |

1 nanosecond = **a billionth of a second**

</div>
<div>

<img src="/ram.jpg" alt="A long green RAM module with two rows of black memory chips and gold contacts along the bottom edge." />

<p class="cred">Photo: <a href="https://commons.wikimedia.org/wiki/File:Micron_MTC40F204681RC48BA1R_20240407_076.jpg" target="_blank">PantheraLeo1359531</a>, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank">CC BY 4.0</a></p>

</div>
</div>

<p class="cred">Measured: <a href="https://arxiv.org/abs/2203.00241" target="_blank">Li et al., ASPLOS 2023</a> (78 and 115 ns); <a href="https://arxiv.org/abs/2409.14317" target="_blank">Liu et al., 2024</a> (111 and 114 ns, DDR5 memory)</p>

<style>
.cred { margin: 8px 0 0 !important; font-size: 18px !important; }
img { width: 100%; }
</style>

<!--
Memory access time is the time that is needed to fetch or store. The figure in the course notes for modern RAM is 5 to 10 nanoseconds. A nanosecond is a billionth of a second. In one nanosecond, light travels only about 30 centimeters, or one foot.

Measurements on real computers give larger numbers. Li and colleagues (ASPLOS 2023) measured 78 nanoseconds on servers with Intel processors and 115 nanoseconds on servers with AMD processors, both with memory in the same processor socket. Liu and colleagues (2024) measured 114 and 111 nanoseconds on two newer Intel servers with DDR5 memory. These numbers count the time that a program on the processor waits for the data, not only the work inside a memory chip. Laptops and phones have their own values.

The faster the memory access, the faster the computer can run. This is why processors keep important data in registers, which are much faster.

The photo shows a DDR5 memory module for servers with 64 GB. The black rectangles are the memory chips.
-->

---
minutes: 2.5
---

# Try it: an address finds its cell

<AddressDecoder mode="1d" />

<!--
The MAR holds a 4-bit address. The four bits go into a 4-to-16 decoder, which has 2 to the power 4, or 16, output lines. Each line leads to one memory cell. The address 0010 is two, so line 2 turns on and cell 2 is selected. The address 1111 selects cell 15.

All the cells are in one long row, so this is called one-dimensional memory. It works, but the decoder needs one output line for every cell.
-->

---
minutes: 2.5
---

# Try it: a grid needs smaller decoders

<AddressDecoder mode="2d" />

<!--
In practice it is more efficient to organize memory as a two-dimensional grid. The address is split in half. The first two bits go to the row decoder and the last two bits go to the column decoder. Each decoder turns on one line, and the selected cell is where the two lines cross.

The address 0110 is six. The first half, 01, selects row 01. The second half, 10, selects column 10. They cross at cell 6.

It is like finding a seat in a theater: the ticket has a row and a seat number.
-->

---
minutes: 1.5
---

# Why split the address in half?

| Address bits | Cells | One decoder | Two decoders |
| --- | --- | --- | --- |
| 4 | 16 | 16 lines | 4 + 4 = **8** lines |
| 20 | 1,048,576 | 1,048,576 lines | 1,024 + 1,024 = **2,048** lines |

<div class="callout">Same memory, but <b>much smaller</b> decoder circuits.</div>

<!--
With 4 address bits there are 16 cells. One decoder needs 16 output lines. Two decoders with 2 bits each need only 4 + 4 = 8 lines.

The difference grows quickly. With 20 address bits there are 1,048,576 cells. One decoder needs more than a million lines. Two decoders with 10 bits each need 1,024 + 1,024 = 2,048 lines.

The address is split in half, and the two halves go to two independent decoders with much smaller circuits.
-->

---
minutes: 1.5
---

# All the parts of memory together

<svg viewBox="0 0 900 390" role="img" aria-label="The MAR sends half of the address to the row decoder and half to the column decoder. They select one cell in the grid. The fetch/store controller moves data between the grid and the MDR.">
  <g fill="none" stroke="#3730a3" stroke-width="4"><path d="M250 50 V96 H140 V130" /><path d="M350 50 V91 H440" /></g>
  <g fill="none" stroke="#0f172a" stroke-width="4"><path d="M200 330 H330 M600 330 H680 V272" /><path d="M465 388 V364" /></g>
  <g fill="#0f172a"><path d="M200 330 l14 -8 v16 z M330 330 l-14 -8 v16 z M600 330 l14 -8 v16 z M680 272 l-8 14 h16 z M465 362 l-8 14 h16 z" /></g>
  <g fill="#eef2ff" stroke="#3730a3" stroke-width="4"><rect x="180" y="6" width="240" height="46" rx="10" /><rect x="50" y="130" width="180" height="120" rx="12" /><rect x="440" y="66" width="360" height="50" rx="12" /></g>
  <g fill="#fff7ed" stroke="#c2410c" stroke-width="4"><rect x="50" y="304" width="150" height="52" rx="10" /><rect x="330" y="300" width="270" height="62" rx="12" /></g>
  <g fill="#fff" stroke="#64748b" stroke-width="2"><rect x="520" y="146" width="280" height="126" /><path d="M590 146 V272 M660 146 V272 M730 146 V272 M520 178 H800 M520 209 H800 M520 241 H800" /></g>
  <rect x="660" y="178" width="70" height="31" fill="#c2410c" />
  <path d="M230 193 H660 M695 116 V178" stroke="#c2410c" stroke-width="5" />
  <path d="M300 8 V50" stroke="#3730a3" stroke-width="3" stroke-dasharray="6 5" />
  <g text-anchor="middle" fill="#0f172a" style="font-size: 22px; font-weight: 700"><text x="240" y="37">MAR</text><text x="360" y="37">address</text><text x="140" y="184">Row</text><text x="140" y="212">decoder</text><text x="620" y="98">Column decoder</text><text x="125" y="338">MDR</text><text x="465" y="339">Fetch/store controller</text></g>
  <g fill="#0f172a" style="font-size: 20px"><text x="484" y="385">fetch or store signal</text><text x="812" y="204">cells</text></g>
</svg>

<style>
.slidev-layout.slidev-layout svg { height: 385px; margin: 0 auto; }
</style>

<!--
This is the complete picture of random access memory, or RAM.

The MAR at the top holds the address. One half of the address goes to the row decoder on the left, and the other half goes to the column decoder. The row line and the column line cross at one cell of the grid.

At the bottom, the fetch/store controller connects the grid with the MDR. A signal tells it whether to fetch or to store. For a fetch, the data moves from the cell to the MDR. For a store, it moves from the MDR to the cell.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# Who does the math?

Meet the ALU, the calculator inside the processor.

<!--
Memory keeps the data. The third part explains the arithmetic logic unit, or ALU, which works with the data.
-->

---
minutes: 1.5
---

# The ALU calculates and compares

<div class="cols">
<div class="card blue">

### Arithmetic circuits

- Addition
- Subtraction
- Multiplication
- Division

</div>
<div class="card orange">

### Comparison and logic

- Are two values **equal**?
- AND
- OR
- NOT

</div>
</div>

<div class="callout"><b>ALU</b> = Arithmetic/Logic Unit. It is part of the <b>processor</b>.</div>

<!--
The ALU, or arithmetic logic unit, is part of the processor. It contains circuits for arithmetic: addition, subtraction, multiplication and division. It also contains circuits for comparison and logic: equality, AND, OR and NOT.

The adder from the last lecture is one of the circuits inside the ALU.
-->

---
minutes: 1.5
---

# Registers sit next to the action

<div class="cols wide-left center">
<div>
<svg viewBox="0 0 570 370" role="img" aria-label="An input device sends data to the processor. The processor contains the control unit, the ALU and registers, and it exchanges data with memory. An output device receives results.">
  <g stroke="#0f172a" stroke-width="4" fill="none"><path d="M88 140 H112 M428 140 H452 M240 272 V306 M300 306 V272" /></g>
  <g fill="#0f172a"><path d="M124 140 l-14 -8 v16 z M464 140 l-14 -8 v16 z M240 310 l-8 -14 h16 z M300 268 l-8 14 h16 z" /></g>
  <rect x="126" y="8" width="302" height="260" rx="14" fill="#eef2ff" stroke="#3730a3" stroke-width="4" />
  <g fill="#fff" stroke="#3730a3" stroke-width="3"><rect x="146" y="46" width="262" height="48" rx="8" /><rect x="146" y="104" width="262" height="48" rx="8" /></g><rect x="146" y="162" width="262" height="92" rx="8" fill="#fff7ed" stroke="#c2410c" stroke-width="4" />
  <g fill="#fff" stroke="#c2410c" stroke-width="3"><rect x="160" y="202" width="72" height="40" rx="6" /><rect x="241" y="202" width="72" height="40" rx="6" /><rect x="322" y="202" width="72" height="40" rx="6" /></g>
  <g fill="#fff" stroke="#64748b" stroke-width="3"><rect x="4" y="112" width="84" height="56" rx="8" /><rect x="464" y="112" width="102" height="56" rx="8" /><rect x="176" y="312" width="200" height="50" rx="8" /></g>
  <g text-anchor="middle" fill="#0f172a" style="font-size: 21px; font-weight: 700"><text x="277" y="35">Processor (CPU)</text><text x="277" y="77">Control unit</text><text x="277" y="135">ALU</text><text x="277" y="191">Registers</text><text x="196" y="229">PC</text><text x="277" y="229">IR</text><text x="358" y="229">DR</text><text x="46" y="147">Input</text><text x="515" y="147">Output</text><text x="276" y="344">Memory</text></g>
</svg>
</div>
<div>

**Registers:** super-fast memory connected to the circuits

- **PC**: address of the **next** instruction
- **IR**: the **current** instruction
- **DR**: the **data**

</div>
</div>

<style>
.slidev-layout.slidev-layout svg { height: 360px; }
</style>

<!--
Registers are super-fast, dedicated memory places that are connected directly to the circuits. There are only a few of them, and each one holds one value.

The drawing shows the processor with the control unit, the ALU and the registers. The processor exchanges data with memory, gets data from input devices, and sends results to output devices.

Three registers have special jobs. The program counter, PC, stores the address of the next instruction that will be fetched. The instruction register, IR, stores the current instruction while the processor works on it, so that the type of operation can be found: arithmetic, data transfer, logic or another one. The data register, DR, holds data that comes from memory or goes to memory. It does the same job as the MDR.
-->

---
minutes: 1.5
---

# Data travels in a loop: the data path

<svg viewBox="0 0 900 330" role="img" aria-label="Registers R1 to R7 are connected to two multiplexors. The multiplexors send two values to the ALU. The result goes back to a register, and a decoder chooses which one.">
  <g fill="none" stroke="#0f172a" stroke-width="4"><path d="M230 90 H330 M230 220 H330 M430 90 H560 M430 220 H560" /></g><path d="M730 155 H820 V312 H20 V155 H76" fill="none" stroke="#c2410c" stroke-width="5" />
  <g fill="#0f172a"><path d="M340 90 l-14 -8 v16 z M340 220 l-14 -8 v16 z M570 90 l-14 -8 v16 z M570 220 l-14 -8 v16 z" /></g><path d="M90 155 l-16 -9 v18 z" fill="#c2410c" />
  <rect x="90" y="24" width="140" height="262" rx="12" fill="#fff7ed" stroke="#c2410c" stroke-width="4" />
  <g fill="#eef2ff" stroke="#3730a3" stroke-width="4" stroke-linejoin="round"><path d="M340 40 L430 66 V114 L340 140 Z" /><path d="M340 170 L430 196 V244 L340 270 Z" /><path d="M570 40 L730 100 V210 L570 270 V184 L594 155 L570 126 Z" /></g>
  <g text-anchor="middle" fill="#0f172a" style="font-size: 23px; font-weight: 700"><text x="160" y="56">Registers</text><text x="160" y="94">R1</text><text x="160" y="126">R2</text><text x="160" y="158">R3</text><text x="160" y="196">• • •</text><text x="160" y="234">R7</text><text x="385" y="98">MUX</text><text x="385" y="228">MUX</text><text x="664" y="163">ALU</text></g>
  <g fill="#0f172a" text-anchor="middle" style="font-size: 20px"><text x="495" y="76">value 1</text><text x="495" y="206">value 2</text><text x="480" y="302" style="font-weight: 700; fill: #c2410c">the result goes back to a register</text></g>
</svg>

<div class="callout">Each <b>MUX</b> picks a value. A <b>decoder</b> picks where the result goes.</div>

<style>
.slidev-layout.slidev-layout svg { height: 310px; margin: 0 auto; }
</style>

<!--
A data path is the way that information flows in the ALU: from registers to circuits, and from circuits back to registers.

On the left are the registers R1 to R7. Each multiplexor selects one of them, so two values go to the ALU. The ALU calculates, and the orange line brings the result back to a register. A 3-to-8 decoder, which is not drawn here, turns on the line of the register that stores the result.

This drawing uses the circuits of the last lectures: multiplexors, decoders, and the adder inside the ALU.
-->

---
minutes: 1.5
---

# How does the ALU choose an operation?

<div class="cols">
<div class="card blue">

### Option 1: choose first

A **decoder** starts **one** circuit.

Only that circuit runs.

*Like ordering one dish.*

</div>
<div class="card orange">

### Option 2: choose last

**All** circuits run.

A **multiplexor** passes **one** result.

*Like a buffet: everything is ready.*

</div>
</div>

<div class="callout">In practice, <b>option 2</b> is usually chosen.</div>

<!--
The ALU has many circuits, but only one result is needed. There are two ways to choose.

In option 1, a decoder sends a signal to one circuit, and only that circuit runs. In option 2, all circuits run at the same time, and a multiplexor selects one of their outputs.

In practice, option 2 is usually chosen. The multiplexor only has to pick a result, and the control signal does not have to start a circuit first. The disadvantage is that circuits do work that nobody uses.
-->

---
minutes: 2.5
---

# Try it: be the selector of an ALU

<AluLab />

<!--
This small ALU uses option 2. Two 4-bit numbers go to four circuits: AND, OR, SUM and XOR. All four calculate at the same time. The selector tells the multiplexor which result to pass: 00 for AND, 01 for OR, 10 for SUM and 11 for XOR.

With 0110 (6) and 0011 (3), the results are: AND 0010, OR 0111, SUM 1001, which is 9, and XOR 0101. The logic operations work on each pair of bits separately.

When the sum is larger than 15, it does not fit in 4 bits, and the last carry is lost. This is called overflow.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 4</div>

# Who is in charge?

Meet the control unit.

<!--
The computer now has memory that stores and an ALU that calculates. Something must tell each part when to work. That is the control unit.
-->

---
minutes: 1.5
---

# The control unit is the conductor

<div class="cols center">
<div class="card blue">

### An orchestra

- **Conductor:** says who plays, and when
- **Musicians:** make the music

Without a conductor: **noise!**

</div>
<div class="card orange">

### A computer

- **Control unit:** says who works, and when
- **ALU, memory, input/output:** do the work

</div>
</div>

<div class="callout">It directs three steps again and again: <b>fetch, decode, execute</b>.</div>

<!--
An orchestra has many talented musicians. If they all start at once, on their own, the result is only noise. The conductor makes sure that everyone comes in at the right time.

In a computer, the control unit is like the conductor. It orchestrates all operations of the processor, but it does not do the actual work. The math is the job of the ALU, and keeping data is the job of memory. The control unit sends signals: now fetch, now decode, now execute. It turns a pile of circuits into a working computer.
-->

---
minutes: 2
---

# Instructions live in memory, as bits

<svg viewBox="0 0 860 150" role="img" aria-label="An instruction has two parts: the opcode, which says what to do, and the addresses, which say where the data is.">
  <rect x="60" y="10" width="260" height="66" fill="#eef2ff" stroke="#3730a3" stroke-width="4" /><rect x="322" y="10" width="480" height="66" fill="#fff7ed" stroke="#c2410c" stroke-width="4" />
  <g text-anchor="middle" fill="#0f172a" style="font-size: 25px; font-weight: 700"><text x="190" y="52">Opcode</text><text x="562" y="52">Addresses (operands)</text></g>
  <g text-anchor="middle" fill="#0f172a" style="font-size: 23px"><text x="190" y="116">What to do</text><text x="562" y="116">Where to read or write the data</text></g>
</svg>

- The **program** and its **data** are both in main memory
- Every instruction is a pattern of **0s and 1s**: machine language
- Example: **COMPARE 100, 101**

<div class="callout">Memory cannot tell them apart: bits are bits!</div>

<!--
In a stored-program computer, the instructions and the data are kept in the same memory. The processor can load and store instructions just like data. Instructions are encoded in binary, and this is called machine language.

An instruction has two parts. The opcode, or operation code, says which operation to perform, for example ADD or COMPARE. The addresses, also called operands, say where to read or write the data. In the example COMPARE 100, 101, the opcode is COMPARE. Memory location 100 holds the first number and location 101 holds the second. People write it with words and decimal numbers, but in memory it is a pattern of bits.

This idea is the von Neumann design from an earlier lecture.
-->

---
minutes: 1.5
---

# Fetch, decode, execute, and again

<div class="cols">
<div class="card blue">

### 1. Fetch

Get the instruction from memory.

The **PC** knows its address. It goes into the **IR**.

</div>
<div class="card orange">

### 2. Decode

Read the **opcode** and the **addresses**.

What must be done, and with which data?

</div>
<div class="card blue">

### 3. Execute

Do it with the **ALU**, **memory** or **input/output**.

Then start again at 1.

</div>
</div>

<div class="callout">Next time, we follow these steps inside the machine.</div>

<style>
.slidev-layout.slidev-layout .cols { grid-template-columns: repeat(3, 1fr); gap: 18px; }
</style>

<!--
The control unit repeats a cycle.

Fetch: the program counter, PC, points to the address of the next instruction. The instruction is fetched from memory into the instruction register, IR.

Decode: the control unit reads the opcode and the operands. The opcode tells it which operation to perform. The addresses tell it where to find the data.

Execute: the instruction is performed by the ALU, by memory, or by an input or output device. Then the cycle starts again with the next instruction.

This model was first described by John von Neumann in 1945, and most modern computers still follow the same basic cycle.
-->

---
minutes: 3
---

# Practice: which part does this job?

<SortIt
  :bins="['Memory', 'ALU', 'Control unit']"
  :items="[
    { text: 'It adds two numbers', bin: 1, why: 'The adder is one of the circuits in the ALU.' },
    { text: 'It holds the program and its data', bin: 0, why: 'Both are stored there as bits.' },
    { text: 'It tells the other parts when to work', bin: 2, why: 'It is the conductor of the orchestra.' },
    { text: 'It checks if two values are equal', bin: 1, why: 'The ALU also compares values.' },
    { text: 'It reads the opcode to find out what to do', bin: 2, why: 'This is the decode step.' },
    { text: 'It uses two decoders to find a row and a column', bin: 0, why: 'The address is split in half.' }
  ]"
/>

<!--
The answers with reasons:

It adds two numbers: ALU. The adder is one of its circuits.

It holds the program and its data: memory. Both are stored there as bits.

It tells the other parts when to work: control unit. It is the conductor of the orchestra.

It checks if two values are equal: ALU. It also compares values.

It reads the opcode to find out what to do: control unit. This is the decode step.

It uses two decoders to find a row and a column: memory. The address is split in half.
-->

---
minutes: 1
---

# Four things to remember about memory

- A **flip-flop** stores one bit: **set** is 1, **reset** is 0
- The **MAR** holds the address, and the **MDR** holds the data
- The **ALU** calculates and compares
- The **control unit** directs: fetch, decode, execute

<!--
Four ideas summarize the lecture. A flip-flop stores one bit with the help of a loop: set stores 1 and reset stores 0. For every memory access, the MAR holds the address and the MDR holds the data. The ALU calculates and compares. The control unit directs all the parts through the cycle of fetch, decode and execute.
-->

---
hide: true
minutes: 0
---

# How memory and the ALU connect to CS2023

| In this lecture | CS2023 knowledge unit |
| --- | --- |
| Combinational and sequential circuits | AR-Logic 1a, 1b (KA Core) |
| Fetch, store, MAR, MDR, 2D memory | AR-Memory 2 (CS Core) |
| Memory access time | AR-Memory 4 (CS Core) |
| Stored program, processor parts | AR-Assembly 1 (CS Core) |
| Control unit: fetch, decode, execute | AR-Assembly 2 (CS Core) |

- **Dispositions:** self-directed, proactive (AR)

<p class="small">Numbers are topic numbers. Checked against the CS2023 Body of Knowledge (csed.acm.org). Introductory coverage; not full CS Core or KA Core treatment.</p>

<style>
.slidev-layout.slidev-layout table { font-size: 20px; }
.slidev-layout.slidev-layout li { font-size: 21px; }
.slidev-layout.slidev-layout .small { font-size: 18px; }
</style>

<!--
How this lecture maps to Computer Science Curricula 2023 (CS2023), checked against the Body of Knowledge published at csed.acm.org.

AR-Logic, topic 1, is combinational and sequential logic. AR-Memory, topic 2, is main memory organization and operations, and topic 4 includes latency. AR-Assembly, topic 1, is the von Neumann machine architecture, and topic 2 is the control unit with instruction fetch, decode and execution.

The coverage is introductory and does not complete any CS Core or KA Core unit.
-->

---
minutes: 0.5
---

# Coming up: inside the control unit

<div class="cols">
<div class="card blue">

### Next time

- Chapter 3, continued
- The **language** that a processor understands

</div>
<div class="card orange">

### Try it at home

- A memory has **6** address bits. How many cells?
- How many lines do **two** 3-bit decoders have?

</div>
</div>

<Credit />

<!--
The next lecture continues Chapter 3 with the control unit and machine language.

Answers to the optional exercises: 6 address bits give 2 to the power 6, or 64, cells. Two 3-bit decoders have 8 + 8 = 16 lines, instead of 64 lines for one decoder.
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
