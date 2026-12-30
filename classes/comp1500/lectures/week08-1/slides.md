---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1500 – How an Assembler Translates
info: |
  The processor reads only bits, but we write words. Who translates? You will
  see how people programmed without any help, and then play the assembler
  yourself: count lines, collect labels and write the machine code.
layout: cover
minutes: 0.5
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1500</div>

# How an <span class="hl">assembler</span> translates

<p class="cover-course">Introduction to Computer Science</p>

<div class="cover-topics">
  <span>Assembler</span>
  <span>Loader</span>
  <span>Two passes</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <rect x="50" y="20" width="220" height="70" rx="14" fill="#eef2ff" stroke="#3730a3" stroke-width="5" /><text x="160" y="66" text-anchor="middle" class="cover-art-obj" style="font-size: 32px">LOAD X</text>
    <path d="M160 94 V120 M150 112 L160 124 L170 112" fill="none" stroke="#0f172a" stroke-width="5" />
    <rect x="30" y="128" width="260" height="70" rx="35" fill="#0f172a" /><text x="160" y="173" text-anchor="middle" style="font-size: 29px; font-weight: 700; fill: #fff">Assembler</text>
    <path d="M160 202 V228 M150 220 L160 232 L170 220" fill="none" stroke="#0f172a" stroke-width="5" />
    <rect x="20" y="236" width="280" height="70" rx="14" fill="#fff7ed" stroke="#c2410c" stroke-width="5" /><text x="160" y="281" text-anchor="middle" class="cover-art-obj" style="font-size: 27px">0000 … 1001</text>
  </svg>
</div>
</div>

<!--
This lecture is about language translation: how a program that people can read becomes a program that the processor can run.

The drawing shows the line LOAD X on its way through the assembler. At the bottom it comes out as bits. The middle bits are left out to save space.

CS2023 areas: Architecture and Organization (AR) and Foundations of Programming Languages (FPL).
-->

---
minutes: 1
---

# Today you will learn to do four things

<div class="card">

- **Explain** why a computer without software is hard to use <span class="tag">AR</span>
- **Name** the parts of an assembly language line <span class="tag">AR</span>
- **Describe** the jobs of the assembler and the loader <span class="tag">FPL</span>
- **Translate** a small program in two passes <span class="tag">FPL</span>

</div>

<div class="callout">Last time we used an assembler. Today <b>you are</b> the assembler.</div>

<!--
There are four goals: explain why a computer without software is hard to use, name the parts of an assembly language line, describe the jobs of the assembler and the loader, and translate a small program in two passes.

AR is the CS2023 code for Architecture and Organization. FPL is the code for Foundations of Programming Languages.
-->

---
minutes: 1
---

# Warm-up: can the processor run this?

<div class="cols center">
<div>

You write **ADD B** and save it in a file.

**Can the processor run it?**

</div>
<div>

<Quiz
  :options="['Yes, ADD is an instruction', 'Only if B is a small number', 'No, first it must become bits']"
  :answer="2"
  explain="The processor reads only machine language, so we need a translator."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is C. ADD B is text for people. The processor reads only machine language, so ADD must become 0011, and B must become the binary address of a memory cell.

A short review of the last lecture: a mnemonic such as ADD stands for an op code, a label stands for an address, and .DATA creates a memory cell with a starting value.
-->

---
minutes: 1.5
---

# Predict first: a name you do not know yet

<div class="cols center">
<div>

You translate from top to bottom.

Line 4 says **JUMPGT DONE**, but DONE comes **later**, in line 7.

**What do you do?**

</div>
<div>

<Quiz
  :options="['Guess an address', 'Stop with an error', 'Read it all first, then translate']"
  :answer="2"
  explain="Read once to find the names. Read again to translate."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is C. In line 4, the translator does not know the address of DONE yet, because DONE appears only in line 7. A good solution is to read the whole program once and write down the address of every label. Then the translation is easy when the program is read a second time.

This is exactly how the assembler in this lecture works. It uses two passes.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# Programming without any help

What if a computer had no software at all?

<!--
The first part shows how one programmed a computer from the 1970s with switches and paper tape.
-->

---
minutes: 1.5
---

# In 1970, you programmed with switches

<div class="cols center">
<div>

This is a **PDP-11**, a small computer from 1970.

- Each switch is **one bit**: up or down
- The lights show an **address** and its **data**
- A longer program came from **paper tape**

</div>
<div>

<img src="/pdp11.jpg" alt="The front of a PDP-11 computer: a dark panel with two rows for lights and a long row of red and pink switches at the bottom." />

<p class="cred">Photo: <a href="https://commons.wikimedia.org/wiki/File:DEC_PDP-11_20_computer_at_the_Computer_History_Museum.jpg" target="_blank">Don DeBold</a>, <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank">CC BY 2.0</a></p>

</div>
</div>

<style>
.cred { margin: 8px 0 0 !important; font-size: 18px !important; }
img { width: 100%; border-radius: 10px; }
</style>

<!--
The photo shows a PDP-11/20 from the Digital Equipment Corporation at the Computer History Museum. It appeared in 1970 and was called a minicomputer, because it was much smaller than the room-sized machines before it.

The row of switches at the bottom is an input device. Each switch is one bit. The lights above show an address and the data in memory. A longer program could be loaded from paper tape, a long strip of paper with holes.

The four short videos after this slide show the whole process on a real PDP-11.
-->

---
minutes: 5.5
---

# Watch: programming the PDP-11, part 1

<div class="video">

<iframe src="https://www.youtube-nocookie.com/embed/XV-7J5y1TQc" title="Programming the PDP11, part 1 of 4" allow="fullscreen; encrypted-media; picture-in-picture" allowfullscreen></iframe>

<p class="small">“Programming the PDP11”, part 1 of 4 (5:32), channel DouglasHarms. <a href="https://www.youtube.com/watch?v=XV-7J5y1TQc" target="_blank">Watch on YouTube</a></p>

</div>

<style>
.video { text-align: center; }
.video iframe { display: block; height: 366px; aspect-ratio: 16 / 9; margin: 0 auto 8px; border: 1px solid #cbd5e1; border-radius: 14px; background: #0f172a; }
.slidev-layout.slidev-layout .video .small { margin: 0; font-size: 19px; }
</style>

<!--
This is the first of four videos. They demonstrate how one programmed a minicomputer from the 1970s with switches and paper tape. The project is described on a page of DePauw University.

The video connects to the word "naked machine": a computer without tools that help the user.
-->

---
minutes: 3.5
---

# Watch: programming the PDP-11, part 2

<div class="video">

<iframe src="https://www.youtube-nocookie.com/embed/7zaaD_xP6nU" title="Programming the PDP11, part 2 of 4" allow="fullscreen; encrypted-media; picture-in-picture" allowfullscreen></iframe>

<p class="small">“Programming the PDP11”, part 2 of 4 (3:14), channel DouglasHarms. <a href="https://www.youtube.com/watch?v=7zaaD_xP6nU" target="_blank">Watch on YouTube</a></p>

</div>

<style>
.video { text-align: center; }
.video iframe { display: block; height: 366px; aspect-ratio: 16 / 9; margin: 0 auto 8px; border: 1px solid #cbd5e1; border-radius: 14px; background: #0f172a; }
.slidev-layout.slidev-layout .video .small { margin: 0; font-size: 19px; }
</style>

<!--
This is the second of four videos about programming the PDP-11 with switches and paper tape.
-->

---
minutes: 5.5
---

# Watch: programming the PDP-11, part 3

<div class="video">

<iframe src="https://www.youtube-nocookie.com/embed/xiE2QldpQRQ" title="Programming the PDP11, part 3 of 4" allow="fullscreen; encrypted-media; picture-in-picture" allowfullscreen></iframe>

<p class="small">“Programming the PDP11”, part 3 of 4 (5:19), channel DouglasHarms. <a href="https://www.youtube.com/watch?v=xiE2QldpQRQ" target="_blank">Watch on YouTube</a></p>

</div>

<style>
.video { text-align: center; }
.video iframe { display: block; height: 366px; aspect-ratio: 16 / 9; margin: 0 auto 8px; border: 1px solid #cbd5e1; border-radius: 14px; background: #0f172a; }
.slidev-layout.slidev-layout .video .small { margin: 0; font-size: 19px; }
</style>

<!--
This is the third of four videos about programming the PDP-11 with switches and paper tape.
-->

---
minutes: 2
---

# Watch: programming the PDP-11, part 4

<div class="video">

<iframe src="https://www.youtube-nocookie.com/embed/NUSn59iY8U8" title="Programming the PDP11, part 4 of 4" allow="fullscreen; encrypted-media; picture-in-picture" allowfullscreen></iframe>

<p class="small">“Programming the PDP11”, part 4 of 4 (1:45), channel DouglasHarms. <a href="https://www.youtube.com/watch?v=NUSn59iY8U8" target="_blank">Watch on YouTube</a></p>

</div>

<style>
.video { text-align: center; }
.video iframe { display: block; height: 366px; aspect-ratio: 16 / 9; margin: 0 auto 8px; border: 1px solid #cbd5e1; border-radius: 14px; background: #0f172a; }
.slidev-layout.slidev-layout .video .small { margin: 0; font-size: 19px; }
</style>

<!--
This is the last of four videos about programming the PDP-11 with switches and paper tape.

A small program needs many steps by hand. An assembler and a loader do most of these steps today.
-->

---
minutes: 2
---

# A naked machine gives you no help

<div class="cols">
<div class="card blue">

### You must do it all

1. Write instructions in **binary**
2. Write data in **binary**
3. Load memory **one cell at a time**
4. Start the program

</div>
<div class="card orange">

### So we build an interface

- It **hides** the details
- It makes the computer **easier to use**
- Like a car: a pedal, not an engine manual

</div>
</div>

<div class="callout">A <b>naked machine</b> is a computer without helpful programs.</div>

<!--
A naked machine is a computer that has no tools or programs to help the user. Everything is done by hand: write the instructions in binary, write the data in binary, load them into memory one cell at a time, and start the program.

This is too difficult for people. So we build an interface, a layer between the person and the machine. It hides the details and makes the computer easier to use. A car is similar. The driver uses pedals and a steering wheel and does not need to know how the engine works.

The assembler and the loader are two of the first pieces of this interface.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# Words for people, bits for machines

Two helpers stand between us and the hardware.

<!--
The second part reviews assembly language and introduces the two helper programs: the assembler and the loader.
-->

---
minutes: 2
---

# Low-level or high-level language?

<div class="cols">
<div class="card blue">

### Low-level: assembly

- One line is **one** machine instruction
- **Words** for op codes
- **Names** for addresses
- `.DATA` for everyday numbers

</div>
<div class="card orange">

### High-level: Java, C, Python

- One line can be **many** instructions
- Closer to **human** thinking
- The same program can run on **different** processors

</div>
</div>

<div class="callout"><b>Low</b> means close to the hardware. It does not mean bad.</div>

<!--
In assembly language, instructions map one-to-one to machine language. One line of assembly becomes one machine instruction. It uses symbolic op codes such as ADD instead of binary, and symbolic addresses such as X for instructions and data. Pseudo-ops such as .DATA let the programmer write data in human-friendly terms, for example 5 instead of 0000 0000 0000 0101.

Assembly is a low-level programming language, because it is close to the hardware. Java, C and Python are high-level languages. One line, such as c = a + b, can become several machine instructions. An assembly program works only for one kind of processor, but a high-level program can usually be translated for many kinds.
-->

---
minutes: 2
---

# One line of assembly has four parts

<DefinitionExplorer :parts="[
  { pre: '', t: 'NEXT:', post: '  ', say: 'The label: an optional name for the address of this line.' },
  { pre: '', t: 'LOAD', post: '  ', say: 'The op code mnemonic: it becomes 4 bits, here 0000.' },
  { pre: '', t: 'X', post: '  ', say: 'The address field: a name that becomes a 12-bit address.' },
  { pre: '', t: '-- Put X into R', post: '', say: 'The comment: only for people. The assembler ignores it.' },
]" />

<p class="small">Only the op code and the address field become machine language.</p>

<!--
The example line is NEXT: LOAD X, followed by the comment "Put X into R".

NEXT is a label. It is an optional name for the location of this instruction, and it ends with a colon. LOAD is the op code mnemonic. X is the address field. Everything after the two dashes is a comment.

The op code mnemonic and the address field are translated into machine language. The assembler ignores comments. They are only for people. The label does not appear in the machine code either, but other lines can use it, for example JUMP NEXT.
-->

---
minutes: 2.5
---

# From your code to a running program

<div class="flow">
<div class="step"><b>Your code</b><span>Assembly language</span></div><i>→</i>
<div class="step blue"><b>Assembler</b><span>Translates it</span></div><i>→</i>
<div class="step"><b>Object file</b><span>Machine language</span></div><i>→</i>
<div class="step orange"><b>Loader</b><span>Puts it in memory</span></div>
</div>

<div class="cols">
<div class="card blue">

### The assembler

- Op codes → **binary**
- Labels → **addresses**
- Obeys pseudo-ops (`.DATA`)
- Writes the **object file**

</div>
<div class="card orange">

### The loader

- Copies the instructions into **memory**
- Tells the hardware to **start**

</div>
</div>

<style>
.flow { display: flex; align-items: center; justify-content: space-between; margin-bottom: 18px; }
.flow i { font-style: normal; font-size: 30px; font-weight: 700; }
.step { display: flex; flex-direction: column; align-items: center; width: 188px; padding: 8px 0; border: 3px solid #64748b; border-radius: 12px; background: #fff; }
.step b { font-size: 22px; }
.step span { font-size: 18px; }
.step.blue { border-color: var(--c-accent); background: var(--c-accent-soft); }
.step.orange { border-color: var(--c-accent-2); background: var(--c-accent-2-soft); }
.slidev-layout.slidev-layout li { margin: 3px 0; }
</style>

<!--
The drawing shows four boxes from left to right: your code in assembly language, the assembler, the object file in machine language, and the loader.

The assembler has four jobs. It converts symbolic op codes to binary, converts symbolic labels to memory addresses, performs the actions of pseudo-ops, and writes an object file with the machine instructions.

The loader gets the program ready to run. It places the instructions in memory and then triggers the hardware to run the program. Without a loader, a person would do this with switches, one cell at a time, as on the PDP-11.

When you double-click a program today, a loader also copies it from storage into memory.
-->

---
minutes: 2
---

# Practice: assembler or loader?

<SortIt
  :bins="['Assembler', 'Loader']"
  :items="[
    { text: 'Changes ADD to 0011.', bin: 0, why: 'Translating op codes is the job of the assembler.' },
    { text: 'Copies the instructions into memory.', bin: 1, why: 'The program must be in memory before it runs.' },
    { text: 'Finds the address of the label DONE.', bin: 0, why: 'Labels become addresses during the translation.' },
    { text: 'Tells the hardware to start.', bin: 1, why: 'This is the last step before the program runs.' },
  ]"
/>

<!--
Changing ADD to 0011 is a job of the assembler, because it translates op codes. Copying the instructions into memory is a job of the loader. Finding the address of a label belongs to the assembler. Telling the hardware to start belongs to the loader.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# How does the assembler do it?

It needs two tables and two passes.

<!--
The third part looks inside the assembler. It uses an op code table and a symbol table, and it reads the program two times.
-->

---
minutes: 2.5
---

# Table 1: every op code and its bits

<OpLookup />

<!--
The assembler has a table with every op code and its binary value. It looks up the word from the program and replaces it with the 4 bits.

The table is in alphabetical order, so the assembler can use binary search. It checks the middle word first. If the word it needs comes earlier in the alphabet, it continues with the first half, otherwise with the second half. The numbered circles show the order of the checks.

With 16 words, binary search never needs more than 5 checks. For example, STORE needs 4 checks: JUMP, JUMPNEQ, OUT, STORE. A sequential search would need 15.

The values are ADD 0011, CLEAR 0010, COMPARE 0111, DECREMENT 0110, HALT 1111, IN 1101, INCREMENT 0100, JUMP 1000, JUMPEQ 1010, JUMPGT 1001, JUMPLT 1011, JUMPNEQ 1100, LOAD 0000, OUT 1110, STORE 0001 and SUBTRACT 0101.
-->

---
minutes: 1.5
---

# Two passes: read twice, translate once

<div class="cols">
<div class="card blue">

### Pass 1: find the names

- **Count** the lines: 0, 1, 2, …
- See a label? Save it with its number
- Result: the **symbol table**

</div>
<div class="card orange">

### Pass 2: translate

- Replace **op codes** with bits
- Replace **labels** with addresses
- Result: the **object file**

</div>
</div>

<div class="callout">Like a book: first make the <b>index</b>, then look up the pages.</div>

<!--
To convert symbolic labels to memory addresses, the assembler looks over the code two times. Each time is called a pass.

In the first pass, it keeps a count of the instructions from the start. This count is called the location counter. When it finds a label, it adds the label and the value of the location counter to the symbol table.

In the second pass, it looks up and replaces the op codes, and it replaces each label with its location from the symbol table. It also prepares the .DATA lines with their location and binary value, and it writes everything to the object file.

Two passes are necessary because a program can use a label before the line where it is defined.
-->

---
minutes: 3
---

# Pass 1: you collect the labels

<AssemblerLab :pass="1" />

<!--
The program reads two numbers, X and Y. If Y is greater than X, it prints Y and stops. Otherwise it prints X and starts again.

Pass 1 goes through the lines and counts them. Line 0 has the label LOOP, so LOOP = 0 goes into the symbol table. Lines 1 to 6 have no label at the front, so they are only counted. Line 4 uses DONE, and line 6 uses LOOP, but pass 1 looks only at the names in front of the lines.

Line 7 has the label DONE, so DONE = 7. Line 8 is HALT. Line 9 has the label X, and line 10 has the label Y. The line .END finishes pass 1.

The symbol table at the end: LOOP 0, DONE 7, X 9, Y 10.
-->

---
minutes: 2
---

# Pass 1 as a flowchart

<PassFlow :pass="1" />

<!--
Pass 1 starts with the location counter at 0. Then it gets the next line of the program.

If the line is .END, pass 1 is done, and pass 2 can begin. If not, the assembler asks if the line has a label at the front. Without a label, it only adds 1 to the location counter and gets the next line.

With a label, it checks if the label is already in the symbol table. If it is not there, the assembler saves the label together with the location counter. If it is there, the programmer used the same name twice. This is an error, because one name cannot stand for two addresses. In both cases, it adds 1 to the counter and continues.
-->

---
minutes: 3
---

# Pass 2: you write the machine code

<AssemblerLab :pass="2" />

<!--
Pass 2 uses both tables. For each line, it writes an address and 16 bits into the object file. The first 4 bits are the op code, and the other 12 bits are the address.

Line 0, IN X: IN is 1101, and X is address 9, so the result is 1101 0000 0000 1001. Line 1, IN Y: 1101 0000 0000 1010. Line 2, LOAD X: 0000 0000 0000 1001. Line 3, COMPARE Y: 0111 0000 0000 1010. Line 4, JUMPGT DONE: 1001 0000 0000 0111. Line 5, OUT X: 1110 0000 0000 1001. Line 6, JUMP LOOP: 1000 0000 0000 0000. Line 7, OUT Y: 1110 0000 0000 1010. Line 8, HALT: 1111 0000 0000 0000.

Lines 9 and 10 are data. .DATA 0 becomes 16 zeros. The line .END closes the object file.
-->

---
minutes: 2
---

# Pass 2 as a flowchart

<PassFlow :pass="2" />

<!--
Pass 2 starts with a new, empty object file. Then it gets the next line.

If the line is .END, the assembler closes the object file, and the translation is done. If the line is .DATA, it converts the number to binary, saves it in the object file with its address, and gets the next line.

Any other line is an instruction. The assembler looks up the op code in the op code table. If it is not there, it prints an error message and uses 1111, the code of HALT. Then it looks up the address field in the symbol table. If the label is not there, it prints an error message and uses an address of all zeros.

Then it builds the instruction from the op code and the address, writes it to the object file together with its address, and gets the next line.

After an error, the assembler does not stop. It goes on, so the programmer can see all the mistakes at once. HALT has no address field, and the assembler simply writes zeros for it.
-->

---
minutes: 1.5
---

# Practice: which pass finds the mistake?

<SortIt
  :bins="['Pass 1', 'Pass 2']"
  :items="[
    { text: 'The label LOOP is in front of two lines.', bin: 0, why: 'Pass 1 collects labels, so it sees the same name twice.' },
    { text: 'You wrote LAOD instead of LOAD.', bin: 1, why: 'Pass 2 looks up op codes. LAOD is not in the table.' },
    { text: 'JUMP FINISH, but there is no label FINISH.', bin: 1, why: 'Pass 2 looks for FINISH in the symbol table.' },
  ]"
/>

<!--
Pass 1 finds a label that is used in front of two lines, because it builds the symbol table. Pass 2 finds a misspelled op code such as LAOD, because it looks up every op code. Pass 2 also finds a label that does not exist, because it looks up every address field in the symbol table.

The assembler cannot find every mistake. If a programmer writes ADD instead of SUBTRACT, the translation works, but the result of the program is wrong.
-->

---
minutes: 1
---

# Four things to take with you

- A **naked machine** gives no help, so we build an interface
- The **assembler** translates words into bits
- **Pass 1** collects labels, and **pass 2** writes the code
- The **loader** puts the program in memory and starts it

<!--
Four ideas summarize the lecture. A naked machine has no helpful programs, so people build an interface that hides the details. The assembler translates assembly language into machine language. In pass 1 it builds the symbol table, and in pass 2 it writes the object file. The loader places the program in memory and starts it.
-->

---
hide: true
minutes: 0
---

# How translation connects to CS2023

| In this lecture | CS2023 knowledge unit |
| --- | --- |
| Op code and address in one 16-bit word | AR-Assembly 5b (KA Core) |
| Machine language and assembly language programs | AR-Assembly 5e, 5f (KA Core) |
| Instructions in a symbolic assembler | AR-Assembly, learning outcome 4 (KA Core) |
| Translation, loading and execution as a pipeline | FPL-Translation 8 (CS Core) |

- **Dispositions:** meticulous, persistent

<p class="small">Numbers are topic numbers. Checked against the CS2023 Body of Knowledge (csed.acm.org). Introductory coverage; not full CS Core or KA Core treatment.</p>

<style>
.slidev-layout.slidev-layout table { font-size: 20px; }
.slidev-layout.slidev-layout .small { font-size: 18px; }
</style>

<!--
How this lecture maps to Computer Science Curricula 2023 (CS2023), checked against the Body of Knowledge published at csed.acm.org.

AR-Assembly, topic 5, is the instruction set architecture: 5b is instruction formats, 5e is machine language programming, and 5f is assembly language programming. Learning outcome 4 is to discuss how instructions are represented at the machine level and in the context of a symbolic assembler.

FPL-Translation, topic 8, is the language translation pipeline, which includes translation, linking, loading and execution. This lecture covers only translation by an assembler, loading and execution. Parsing, optimization and linking are not covered.

The coverage is introductory and does not complete any CS2023 unit.
-->

---
minutes: 0.5
---

# Next time: high-level languages

<div class="cols">
<div class="card blue">

### Coming up

**High-level programming languages**: one line can do the work of many instructions.

</div>
<div class="card orange">

### Try this at home

Be the assembler: translate **JUMPLT DONE** into 16 bits. DONE is at address 7.

</div>
</div>

<Credit />

<!--
The next lecture is about high-level programming languages.

The take-home exercise: JUMPLT is 1011, and address 7 is 0000 0000 0111 with 12 bits. So the answer is 1011 0000 0000 0111, or B007 in hex.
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
