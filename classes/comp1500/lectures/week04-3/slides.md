---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1500 – Machine Language and Real Processors
info: |
  What language does a processor understand, and how does it run a program? You
  will run small programs one instruction at a time, follow the eight steps of
  the fetch-execute algorithm, and see why real processors need a cache.
layout: cover
minutes: 0.5
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1500</div>

# How a processor <span class="hl">runs a program</span>

<p class="cover-course">Introduction to Computer Science</p>

<div class="cover-topics">
  <span>Machine language</span>
  <span>Control unit</span>
  <span>Cache</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <path d="M160 42 A118 118 0 0 1 262 219 M242 246 A118 118 0 0 1 78 246 M58 219 A118 118 0 0 1 160 42" fill="none" stroke="#c2410c" stroke-width="6" />
    <g fill="#eef2ff" stroke="#3730a3" stroke-width="5"><rect x="92" y="14" width="136" height="58" rx="14" /><rect x="186" y="204" width="130" height="58" rx="14" /><rect x="4" y="204" width="130" height="58" rx="14" /></g>
    <g text-anchor="middle"><text x="160" y="52" class="cover-art-obj" style="font-size: 26px">Fetch</text><text x="251" y="242" class="cover-art-obj" style="font-size: 26px">Decode</text><text x="69" y="242" class="cover-art-obj" style="font-size: 26px">Execute</text></g>
  </svg>
</div>
</div>

<!--
This lecture continues with the control unit. It explains the language that a processor understands, how the control unit runs a program step by step, and what is different in real processors.

The drawing shows the cycle that every processor repeats: fetch an instruction, decode it, execute it, and start again.

CS2023 area: Architecture and Organization (AR).
-->

---
minutes: 1
---

# Today you will learn to do four things

<div class="card">

- **Explain** what machine language is <span class="tag">AR</span>
- **Trace** a small program in memory <span class="tag">AR</span>
- **Follow** the fetch-execute algorithm <span class="tag">AR</span>
- **Explain** why a cache makes computers faster <span class="tag">AR</span>

</div>

<div class="callout">Last time: memory and the ALU. Today: the control unit.</div>

<!--
There are four goals: explain what machine language is, trace a small program that is stored in memory, follow the steps of the fetch-execute algorithm, and explain why a cache makes computers faster.

AR is the CS2023 code for Architecture and Organization, the area about how computers are built.
-->

---
minutes: 1.5
---

# Warm-up: where does the address go?

<div class="cols center">
<div>

The processor wants to **fetch** the value at address **100**.

**Which register holds the number 100?**

</div>
<div>

<Quiz
  :options="['MDR, the memory data register', 'MAR, the memory address register', 'IR, the instruction register']"
  :answer="1"
  explain="The MAR holds the address. The value comes back into the MDR."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is B. The MAR holds the address of the memory cell. The data arrives in the MDR.

A short review of the last lecture. A flip-flop, also called a latch in this simple form, stores one bit. Fetch reads a copy from memory and is nondestructive. Store writes to memory and is destructive. The ALU is the part of the processor with circuits for arithmetic, comparison and logic. It uses registers, which are super-fast memory, and data paths between registers and circuits. To choose an operation, a decoder can start one circuit, or all circuits run and a multiplexor selects one output.
-->

---
minutes: 1
---

# Predict first: one pattern, one meaning?

<div class="cols center">
<div>

<div class="ex">1010 0001</div>

This is one instruction for a processor.

**Does it mean the same on every computer?**

</div>
<div>

<Quiz
  :options="['Yes, bits are bits', 'No, it depends on the processor', 'It is not an instruction']"
  :answer="1"
  explain="Each family of processors has its own instructions."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
.ex { margin: 14px 0; padding: 14px 20px; font-family: var(--slidev-font-mono); font-size: 38px; text-align: center; border-radius: 12px; background: #eef2ff; }
</style>

<!--
The answer is B. On one processor, 1010 0001 could mean "add register 1 and register 2". On another processor, the same bits could mean something completely different.

This is the same idea as in the lecture about data: a pattern of bits has a meaning only when we know the rule for reading it.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# What language does it speak?

Only 0s and 1s, in its own dialect.

<!--
The first part is about machine language, the only language that a processor understands.
-->

---
minutes: 2
---

# Machine language is its native tongue

<svg viewBox="0 0 880 150" role="img" aria-label="A program written with words goes into an assembler. The assembler translates it to machine language, which is made of zeros and ones.">
  <g stroke="#0f172a" stroke-width="4"><path d="M250 65 H316 M560 65 H626" /></g><g fill="#0f172a"><path d="M330 65 l-16 -9 v18 z M640 65 l-16 -9 v18 z" /></g>
  <rect x="20" y="10" width="230" height="110" rx="12" fill="#fff" stroke="#64748b" stroke-width="3" /><rect x="330" y="10" width="230" height="110" rx="12" fill="#eef2ff" stroke="#3730a3" stroke-width="4" /><rect x="640" y="10" width="230" height="110" rx="12" fill="#fff7ed" stroke="#c2410c" stroke-width="4" />
  <g text-anchor="middle" fill="#0f172a" style="font-size: 22px"><text x="135" y="57" style="font-family: var(--slidev-font-mono)">LOAD 101</text><text x="135" y="93" style="font-family: var(--slidev-font-mono)">ADD 102</text><text x="445" y="60" style="font-size: 24px; font-weight: 700">Assembler</text><text x="445" y="92" style="font-size: 20px">translates</text><text x="755" y="57" style="font-family: var(--slidev-font-mono)">0110 1101</text><text x="755" y="93" style="font-family: var(--slidev-font-mono)">1100 0110</text><text x="135" y="146" style="font-size: 20px">text for people</text><text x="755" y="146" style="font-size: 20px">bits for the processor</text></g>
</svg>

- An instruction is a **binary string**, for example **1010 0001**
- Each processor has its own **instruction set architecture (ISA)**
- A **program** is a sequence of instructions that encodes an **algorithm**

<div class="callout">Different processors are like people who speak <b>different dialects</b>.</div>

<!--
A processor does not understand Python, Java or C++. At the hardware level it understands only machine language: strings of 0s and 1s.

For example, 1010 0001 could mean ADD R1, R2 on one processor, and something completely different on another one. The set of instructions that a processor understands is its instruction set architecture, or ISA. It is like a dialect of a language.

People write programs with words. The drawing shows assembly language, where each instruction has a short name. A program called an assembler translates it to machine language. For high-level languages, a compiler does the translation. The bits in the drawing are only an example, and not a real translation of the words.

A program is a sequence of instructions, and it encodes an algorithm.
-->

---
minutes: 2.5
---

# Two styles: RISC and CISC

| | RISC | CISC |
| --- | --- | --- |
| Name | **Reduced** Instruction Set Computer | **Complex** Instruction Set Computer |
| Instructions | few and simple | many and complex |
| Each one | about 1 clock cycle (ideally) | can do several operations |
| Hardware | easier to design | more complex |
| Like | **Lego blocks** | a **Swiss Army knife** |
| Example | ARM: phones, tablets | Intel x86: laptops, desktops |

<div class="callout">Modern processors are a <b>hybrid</b>: they mix both styles.</div>

<style>
.slidev-layout.slidev-layout table { font-size: 21px; margin: 0; }
.slidev-layout.slidev-layout td, .slidev-layout.slidev-layout th { padding: 5px 12px; }
.slidev-layout.slidev-layout .callout { margin-top: 12px; }
</style>

<!--
RISC means Reduced Instruction Set Computer. The instruction set is small and highly optimized. Each instruction is simple and ideally finishes in one clock cycle, which is one tick of the processor's clock. The hardware is easier to design. RISC is like simple Lego blocks: each block does one thing, and together they can build anything. An example is the ARM processors in smartphones and tablets. Many newer laptops use ARM processors too.

CISC means Complex Instruction Set Computer. The instruction set is larger, and one instruction can do several operations. A program may need fewer instructions, but the hardware is more complex. CISC is like a Swiss Army knife: one tool can do a lot, but it is harder to design and build. An example is the Intel x86 family in many desktops and laptops.

Today's processors are not purely one or the other. For example, Intel x86 chips look like CISC from the outside, but inside they translate instructions into small, simple steps that are similar to RISC.
-->

---
minutes: 2
---

# Practice: is it RISC or CISC?

<SortIt
  :bins="['RISC', 'CISC']"
  :items="[
    { text: 'Like simple Lego blocks', bin: 0, why: 'Each instruction does one small thing.' },
    { text: 'One instruction can do several operations', bin: 1, why: 'C stands for complex.' },
    { text: 'The ARM processor in a smartphone', bin: 0, why: 'ARM uses a reduced instruction set.' },
    { text: 'More complex hardware', bin: 1, why: 'Complex instructions need more circuits.' }
  ]"
/>

<!--
The answers with reasons:

Like simple Lego blocks: RISC. Each instruction does one small thing.

One instruction can do several operations: CISC. The C stands for complex.

The ARM processor in a smartphone: RISC. ARM uses a reduced instruction set.

More complex hardware: CISC. Complex instructions need more circuits.
-->

---
minutes: 2.5
---

# Four kinds of instructions do it all

| Kind | What it does | Example |
| --- | --- | --- |
| **Data transfer** | move data between memory and registers | `LOAD R1, 100` |
| **Arithmetic / logic** | calculate | `ADD R1, R2, R3` |
| **Comparison** | compare values and set a flag | `CMP R1, R2` |
| **Branch** | jump to another instruction | `JUMPLT x` |

<div class="callout"><b>Move, compute, compare, branch</b>: enough for any algorithm!</div>

<p class="small">These examples name their registers. Our own programs use the shorter style: LOAD 101.</p>

<style>
.slidev-layout.slidev-layout table { font-size: 22px; }
.slidev-layout.slidev-layout td code { white-space: nowrap; }
</style>

<!--
All programs are made of a few kinds of instructions, like the basic moves in a video game.

Data transfer moves information. LOAD R1, 100 puts the value from memory address 100 into register R1.

Arithmetic and logic instructions calculate. ADD R1, R2, R3 means R1 = R2 + R3.

Comparison instructions, also called relational instructions, compare values and set condition flags, so the processor knows if a value is greater, equal or less. CMP R1, R2 compares R1 and R2.

Branch instructions change the order of execution. JUMPLT x means "jump if less than": if the first value was less than the second one, go to address x. Branches make conditions and loops possible.

With move, compute, compare and branch, any algorithm can be expressed.

Every ISA has its own notation. The examples in this table write the names of the registers. The programs in this course use a shorter textbook style with a single register R, for example LOAD 101 and ADD 102.
-->

---
minutes: 2
---

# Practice: what kind of instruction?

<SortIt
  :bins="['Data transfer', 'Arithmetic', 'Comparison', 'Branch']"
  :items="[
    { text: 'LOAD 101', bin: 0, why: 'It copies a value from memory to register R.' },
    { text: 'JUMP 55', bin: 3, why: 'It changes which instruction comes next.' },
    { text: 'ADD 102', bin: 1, why: 'It adds a value to register R.' },
    { text: 'COMPARE 100, 101', bin: 2, why: 'It checks if a value is greater, equal or less.' },
    { text: 'STORE 100', bin: 0, why: 'It copies a value from register R to memory.' }
  ]"
/>

<!--
The answers with reasons:

LOAD 101: data transfer. It copies a value from memory address 101 to register R.

JUMP 55: branch. It changes which instruction comes next.

ADD 102: arithmetic. It adds the value at address 102 to register R.

COMPARE 100, 101: comparison. It checks if the first value is greater than, equal to, or less than the second.

STORE 100: data transfer. It copies the value of register R to memory address 100.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# How does it run a program?

One instruction at a time.

<!--
The second part runs two small programs and then looks inside the control unit.
-->

---
minutes: 3.5
---

# Try it: run a program that adds

<RunProgram mode="add" />

<!--
Memory holds data at the addresses 100 to 102: a, b and c. The program starts at address 50. It performs the algorithm "set a to the value b + c", and it needs three machine instructions.

LOAD 101 puts the value of b, 5, into register R. ADD 102 adds c, 7, to register R, which now holds 12. STORE 100 stores the contents of register R into a. At the end a is 12, and its old value 1 is gone.

The program counter, PC, always holds the address of the next instruction: 50, 51, 52, 53.

One line of the algorithm became three instructions. In real machine language, each instruction would be a pattern of bits.
-->

---
minutes: 4
---

# Try it: run a program that decides

<RunProgram mode="max" />

<!--
This program performs a decision: if a > b then set c to a, else set c to b. At the end, c holds the larger value.

COMPARE 100, 101 compares a and b and remembers the result in condition codes. JUMPGT 54 means "jump if greater than": if a > b, go to address 54.

With a = 9 and b = 4, a is greater. The program jumps to 54, and MOVE 100, 102 copies a into c. The result is 9.

With a = 2 and b = 6, a is not greater, so there is no jump. MOVE 101, 102 at address 52 copies b into c. Then JUMP 55 skips the other MOVE instruction. Without this jump, the program would also run address 54 and replace the correct answer.

This is how a processor performs the building block called selection.
-->

---
minutes: 2
---

# What is inside the control unit?

<div class="grid4">
<div class="card blue">

### Program counter (PC)

The address of the **next** instruction

*Like a bookmark*

</div>
<div class="card blue">

### Instruction register (IR)

The **current** instruction

*What am I doing now?*

</div>
<div class="card orange">

### Instruction decoder

Reads the **opcode**

*What must be done?*

</div>
<div class="card orange">

### Helper circuits

Send addresses and start the ALU, memory or input/output

*Like assistants*

</div>
</div>

<style>
.grid4 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.slidev-layout.slidev-layout .card { padding: 10px 18px; }
.slidev-layout.slidev-layout .card p { margin: 2px 0; font-size: 22px; }
.slidev-layout.slidev-layout .card h3 { margin: 0; }
</style>

<!--
The control unit has four key parts that work together.

The program counter is like a bookmark. It always points to the address of the next instruction. The instruction register holds the instruction that is being executed right now. The instruction decoder looks at the opcode, the part that says what to do, and translates it into signals for the hardware. The helper circuits are like assistants. They send addresses to memory, registers or input/output, and they trigger the ALU, the memory or the input/output controllers.

Together these parts answer three questions: Which step am I on? What is the instruction? Who does the work?
-->

---
minutes: 2
---

# Try it: decode an opcode

<OpcodeDecoder />

<!--
The instruction register holds one instruction: an opcode with three bits, and an address. The three bits go to the instruction decoder. It is the same circuit as the 3-to-8 decoder from an earlier lecture.

In this example, opcode 000 turns on the line that enables ADD, 001 enables LOAD, 010 enables JUMP, and 111 enables HALT. The other four patterns belong to other instructions. Exactly one line is on at any time.

The opcodes are an example. Every ISA has its own.
-->

---
minutes: 2
---

# All together: the von Neumann machine

<VonNeumann />

<!--
This diagram combines the pieces of the last lectures into one von Neumann machine.

Each part of the diagram can be clicked to show a short explanation. The dark bar at the top is the system bus, a shared road for data between the parts. On the left is the main memory, RAM, with its two registers, the MDR for data and the MAR for the address.

In the middle is the control unit. The instruction register, IR, gives the current instruction to the decoder. The decoder works like a machine that moves from one state to the next, so engineers call it a finite state machine, or FSM. A circuit finds the next instruction and puts its address in the program counter, PC.

P, Z and N are flags. They remember if the last result was positive, zero or negative. The decoder uses them for conditional jumps. For example, if Z is 1, the last result was zero, and the machine may decide to jump.

On the right are the general-purpose registers. They hold temporary data, such as operands, intermediate results or addresses. They send two values to the ALU, and the result goes back over the bus.
-->

---
minutes: 4.5
---

# Try it: the eight steps of fetch-execute

<FetchExecute />

<!--
This is the algorithm that the control unit repeats for every instruction. The example instruction is ADD 102 at address 51. Register R already holds 5, and address 102 holds 7. Each step has a partner in a kitchen, where a chef follows a recipe.

1. The address in the PC, 51, is copied to the MAR. The chef checks which recipe step comes next.
2. The instruction is fetched from memory into the MDR. The chef reads the step in the recipe book.
3. The MDR is copied to the IR. The chef focuses on this step.
4. PC++ adds 1 to the PC, so it holds 52. The chef moves the bookmark to the next step.
5. The opcode in the IR is decoded: it is ADD. The chef understands what the step means.
6. The operands are interpreted and the ALU circuits are activated. The value 7 is fetched from address 102. The chef gets the ingredients and tools.
7. The instruction is executed: 5 + 7 = 12. The chef performs the action.
8. The results are updated: register R now holds 12. In general, results can go to registers, to memory or to the PC. The bowl is ready for the next step.

Then the cycle starts again with address 52.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# What do real processors do?

More instructions, more registers, and a clever trick.

<!--
The machine so far is a simple model. The last part looks at real processors and at one important problem: memory is much slower than the processor.
-->

---
minutes: 1.5
---

# Real processors are bigger, not different

<div class="cols wide-left center">
<div>

- A few **dozen** to a few **hundred** instructions
- Instructions and data often take **2 to 8 bytes**, so several memory cells
- Often **16 or 32 registers** for results, not just one R

**Computer architecture** is the field that designs processors and their connections.

</div>
<div>

<img src="/cpu.jpg" alt="The underside of an Intel Core i7 processor: a flat square with more than a thousand small gold contacts." />

<p class="cred">Photo: <a href="https://commons.wikimedia.org/wiki/File:Intel_CPU_Core_i7_6700K_Skylake_perspective.jpg" target="_blank">Eric Gaba</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank">CC BY-SA 4.0</a></p>

</div>
</div>

<style>
.cred { margin: 8px 0 0 !important; font-size: 18px !important; }
img { width: 100%; border-radius: 10px; }
</style>

<!--
A typical processor has a few dozen to a few hundred different instructions. Instructions and data occupy several memory locations, often 2 to 8 bytes.

A real processor has more than one register for results. Such a register is also called an accumulator. There are often 16 or 32 of them, so the processor can hold more than one intermediate result in extremely fast memory.

Computer architecture is the discipline that deals with designing the processor and its connections to the rest of the machine. In universities, it is often a subfield on the border of computer science and electrical engineering.

The photo shows an Intel Core i7 processor from 2015. This is its underside. The small gold contacts connect the processor to the rest of the computer: this type has 1,151 of them. The chip itself is on the other side, under a metal cover.
-->

---
minutes: 2
---

# The processor has to wait for memory

| Task | Time in nanoseconds |
| --- | --- |
| Processor: run one instruction | **less than 1** |
| Memory: get data (our course figure) | **10–20** |
| Memory: measured on real servers | **about 80–115** |

<div class="callout">If an instruction took <b>1 second</b>, data could take <b>over a minute</b>!</div>

<p class="cred">Measured: <a href="https://arxiv.org/abs/2203.00241" target="_blank">Li et al., ASPLOS 2023</a> (78 and 115 ns); <a href="https://arxiv.org/abs/2409.14317" target="_blank">Liu et al., 2024</a> (111 and 114 ns)</p>

<style>
.cred { margin: 14px 0 0 !important; font-size: 18px !important; }
</style>

<!--
A processor executes an instruction in less than one nanosecond, which is a billionth of a second. The course figure for getting data from memory is 10 to 20 nanoseconds. Measurements on real servers, from the research papers of the last lecture, are even longer: about 80 to 115 nanoseconds.

From the processor's point of view, memory is excruciatingly slow. If one instruction took one second, then getting data from memory would take 10 to 20 seconds with the course figure, and about 80 to 115 seconds with the measured values.

Without a solution, the processor would spend most of its time waiting.
-->

---
minutes: 1.5
---

# A cache keeps useful data close

<svg viewBox="0 0 880 170" role="img" aria-label="The cache is between the processor and main memory. The processor asks the cache first. Main memory is used only when the data is not in the cache.">
  <g stroke="#0f172a" stroke-width="4"><path d="M224 60 H306 M534 60 H616" /></g><g fill="#0f172a"><path d="M210 60 l16 -9 v18 z M320 60 l-16 -9 v18 z M520 60 l16 -9 v18 z M630 60 l-16 -9 v18 z" /></g>
  <rect x="10" y="10" width="200" height="100" rx="14" fill="#eef2ff" stroke="#3730a3" stroke-width="4" /><rect x="320" y="24" width="200" height="72" rx="14" fill="#fed7aa" stroke="#c2410c" stroke-width="4" /><rect x="630" y="4" width="240" height="112" rx="14" fill="#fff" stroke="#64748b" stroke-width="4" />
  <g text-anchor="middle" fill="#0f172a" style="font-size: 24px; font-weight: 700"><text x="110" y="68">Processor</text><text x="420" y="68">Cache</text><text x="750" y="68">Main memory</text></g><g text-anchor="middle" fill="#0f172a" style="font-size: 20px"><text x="420" y="146">small, very fast</text><text x="750" y="146">large, slow</text></g>
</svg>

- The cache stores **recently used** instructions and data
- **Hit:** the data is in the cache, so access is **fast**
- **Miss:** it is not there, so get it from **main memory**

<div class="callout">Like the snacks on your desk: faster than a trip to the store!</div>

<!--
Modern computers use cache memory. It is a small, very fast memory between the processor and the main memory. It stores recently used instructions and data.

When the processor needs data, it looks in the cache first. If the data is there, this is called a hit, and the access is much faster. If the data is not there, this is called a miss, and it must be fetched from the slower main memory.

Caches bridge the speed gap. They keep the processor from idling while it waits for data.

Snacks on a desk work in the same way. Only a few fit there, but they are quick to reach. For everything else, a trip to the store is needed.
-->

---
minutes: 3
---

# Try it: how often do we hit the cache?

<CacheLab />

<!--
This small model has 12 memory cells and a cache with three places. Each place holds two neighboring cells. When the cache is full, the pair that was used longest ago is replaced. A hit costs 1 unit of time and a miss costs 10. These numbers are a simple model, not measurements.

The loop uses the cells 1, 2, 3 and 4 again and again. The first use of cell 1 is a miss, and the cells 0 and 1 are copied to the cache. Cell 2 is a miss, and the cells 2 and 3 are copied. Cell 3 is a hit, because it came together with its neighbor. Cell 4 is a miss. After the first round every use is a hit.

Two ideas are visible here. Data that was used recently is likely to be used again soon: this is temporal locality. Data that is stored nearby is often used together: this is spatial locality.

Jumping to cells that are far apart, such as 0, 4, 8, 11, 2 and 6, gives many misses.
-->

---
minutes: 2
---

# The memory hierarchy: fast to slow

<svg viewBox="0 0 900 300" role="img" aria-label="From left to right: two processor cores, each with its own L1 and L2 cache, then a shared L3 cache, main memory and storage. Speed decreases and size increases from left to right.">
  <g stroke="#0f172a" stroke-width="4"><path d="M204 70 H246 M204 188 H246 M372 128 H434 M624 128 H686" /></g><g fill="#0f172a"><path d="M194 70 l14 -8 v16 z M256 70 l-14 -8 v16 z M194 188 l14 -8 v16 z M256 188 l-14 -8 v16 z M360 128 l14 -8 v16 z M446 128 l-14 -8 v16 z M612 128 l14 -8 v16 z M698 128 l-14 -8 v16 z" /></g>
  <g stroke-width="3"><rect x="10" y="14" width="184" height="112" rx="12" fill="#fff7ed" stroke="#c2410c" /><rect x="10" y="132" width="184" height="112" rx="12" fill="#fff7ed" stroke="#c2410c" /><rect x="26" y="22" width="152" height="70" rx="10" fill="#fed7aa" stroke="#c2410c" /><rect x="26" y="140" width="152" height="70" rx="10" fill="#fed7aa" stroke="#c2410c" /><rect x="256" y="14" width="104" height="230" rx="12" fill="#eef2ff" stroke="#3730a3" /><rect x="446" y="48" width="166" height="160" rx="12" fill="#fff" stroke="#64748b" /><rect x="698" y="14" width="192" height="230" rx="12" fill="#fff" stroke="#64748b" /></g>
  <g fill="#0f172a"><rect x="42" y="28" width="120" height="34" rx="7" /><rect x="42" y="146" width="120" height="34" rx="7" /></g>
  <g text-anchor="middle" fill="#fff" style="font-size: 19px; font-weight: 700"><text x="102" y="52">Core</text><text x="102" y="170">Core</text></g>
  <g text-anchor="middle" fill="#0f172a" style="font-size: 19px; font-weight: 700"><text x="102" y="84">L1 cache</text><text x="102" y="202">L1 cache</text><text x="102" y="115">L2 cache</text><text x="102" y="234">L2 cache</text><text x="308" y="122" style="font-size: 22px">L3</text><text x="308" y="150" style="font-size: 22px">cache</text><text x="529" y="122" style="font-size: 22px">Main</text><text x="529" y="150" style="font-size: 22px">memory</text><text x="794" y="110" style="font-size: 22px">Storage</text><text x="794" y="140" style="font-weight: 400">SSD, hard drive</text></g>
  <g text-anchor="middle" fill="#c2410c" style="font-size: 21px; font-weight: 700"><text x="102" y="284">fastest, smallest</text><text x="308" y="284">faster</text><text x="529" y="284">fast</text><text x="794" y="284">slowest, largest</text></g>
</svg>

<div class="callout">Why it works: we reuse the <b>same</b> data, and data <b>nearby</b>.</div>

<style>
.slidev-layout.slidev-layout svg { height: 295px; margin: 0 auto; }
</style>

<!--
The memory of a computer is organized as a hierarchy, from small and fast to large and slow.

A processor often has several cores. A core is one complete unit that runs instructions. In the drawing, each core has its own L1 cache, the fastest and smallest, and its own L2 cache. The cores share the L3 cache, which is larger and a little slower. Next comes the main memory. The last level is storage: an SSD is slow, and a hard drive is the slowest.

Caches work because of two patterns. Temporal locality means that recently used data is likely to be used again soon. Spatial locality means that nearby data is often used together.
-->

---
minutes: 1.5
---

# You use caches every day

<div class="grid4">
<div class="card blue">

### Loops

The processor keeps the instructions and data of a loop.

</div>
<div class="card blue">

### Files

Main memory keeps data from the disk.

</div>
<div class="card orange">

### Web browser

It keeps images and files, so pages reload faster.

</div>
<div class="card orange">

### Recent files

Programs list the files that you opened last.

</div>
</div>

<div class="callout">Same idea every time: keep what you will probably need <b>close</b>.</div>

<style>
.grid4 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.slidev-layout.slidev-layout .card { padding: 12px 18px; }
.slidev-layout.slidev-layout .card p { margin: 4px 0; }
.slidev-layout.slidev-layout .card h3 { margin: 0; }
</style>

<!--
The idea of a cache is used in many places.

The processor caches the instructions and data of a loop, because a loop repeats them. Main memory caches data from the disk. A web browser caches images and files, so a page loads faster on the next visit. Many programs show a list of recently used files, because people often open the same files again.

A browser cache can also show an old version of a page, or tell other users of the same computer which sites were visited. That is why browsers have a button to clear the cache.
-->

---
minutes: 1
---

# Four things to take home today

- Each processor has its own **machine language**
- Four kinds of instructions: **move, compute, compare, branch**
- The control unit repeats **fetch, decode, execute**
- A **cache** keeps the processor from waiting for memory

<!--
Four ideas summarize the lecture. Each family of processors has its own machine language, defined by its instruction set architecture. All programs are made of four kinds of instructions: move, compute, compare and branch. The control unit repeats the fetch-execute algorithm for each instruction. A cache is a small, fast memory that keeps the processor from waiting for the slower main memory.
-->

---
hide: true
minutes: 0
---

# How processors connect to CS2023

| In this lecture | CS2023 knowledge unit |
| --- | --- |
| Von Neumann machine | AR-Assembly 1 (CS Core) |
| Control unit, fetch-execute algorithm | AR-Assembly 2 (CS Core) |
| ISA, instruction formats, simple programs | AR-Assembly 5 (KA Core) |
| Memory hierarchy, locality | AR-Memory 1 (CS Core) |
| Processor and memory speed; cache | AR-Memory 4, 5 (CS Core) |

- **Dispositions:** self-directed, proactive (AR)

<p class="small">Numbers are topic numbers. Checked against the CS2023 Body of Knowledge (csed.acm.org). Introductory coverage; not full CS Core or KA Core treatment.</p>

<style>
.slidev-layout.slidev-layout table { font-size: 20px; }
.slidev-layout.slidev-layout li { font-size: 21px; }
.slidev-layout.slidev-layout .small { font-size: 18px; }
</style>

<!--
How this lecture maps to Computer Science Curricula 2023 (CS2023), checked against the Body of Knowledge published at csed.acm.org.

AR-Assembly, topic 1, is the von Neumann machine architecture, topic 2 is the control unit with instruction fetch, decode and execution, and topic 5 is instruction set architecture, including instruction formats, machine language and assembly language programming. AR-Memory, topic 1, is the memory hierarchy with temporal and spatial locality, topic 4 includes latency, and topic 5 is cache memories.

The coverage is introductory and does not complete any CS Core or KA Core unit.
-->

---
minutes: 0.5
---

# Coming up: Chapter 4

<div class="cols">
<div class="card blue">

### Next time

- **Chapter 4**
- We start with **algorithms**

</div>
<div class="card orange">

### Try it at home

- Write a program with LOAD, ADD and STORE for <b style="white-space: nowrap">a = a + b</b>
- a is at 100, b is at 101

</div>
</div>

<Credit />

<!--
The next lecture starts Chapter 4, which is about algorithms.

Answer to the optional exercise: LOAD 100, ADD 101, STORE 100. The first instruction copies a to register R, the second adds b, and the third stores the result in a.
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
