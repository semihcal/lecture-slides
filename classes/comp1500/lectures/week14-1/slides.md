---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1500 – Turing Machines
info: |
  A paper tape, a few rules, and one number to remember: can that be a computer?
  You will run a Turing machine by hand and let it flip bits, count and even
  add. It is the simplest model of everything a computer can do.
layout: cover
minutes: 0.5
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1500</div>

# The simplest computer: a <span class="hl">Turing machine</span>

<p class="cover-course">Introduction to Computer Science</p>

<div class="cover-topics">
  <span>Tape</span>
  <span>Head</span>
  <span>State</span>
  <span>Rules</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
<g stroke="#0f172a" stroke-width="5"><rect x="-10" y="90" width="68" height="68" fill="#fff" /><rect x="58" y="90" width="68" height="68" fill="#c7d2fe" /><rect x="126" y="90" width="68" height="68" fill="#fed7aa" /><rect x="194" y="90" width="68" height="68" fill="#c7d2fe" /><rect x="262" y="90" width="68" height="68" fill="#fff" /></g>
    <path d="M160 166 l-24 34 h48 z" fill="#c2410c" /><rect x="90" y="200" width="140" height="56" rx="12" fill="#c2410c" />
    <g text-anchor="middle" style="font-size: 36px; font-weight: 700" fill="#0f172a"><text x="24" y="137">0</text><text x="92" y="137">1</text><text x="160" y="137">1</text><text x="228" y="137">0</text><text x="296" y="137">1</text><text x="160" y="238" fill="#fff" style="font-size: 28px">state 1</text></g>
  </svg>
</div>
</div>

<!--
This lecture is about the Turing machine. It is a very simple machine that exists mostly as an idea. It helps us to understand what a computer can do.

The drawing shows a tape with 0s and 1s. The orange part is the head. It looks at one cell of the tape and is in state 1.
-->

---
minutes: 1
---

# Today you will learn to do four things

<div class="card">

- **Name** the parts of a Turing machine <span class="tag">AL</span>
- **Read** a rule and predict the next step <span class="tag">AL</span>
- **Run** a machine by hand on a short input <span class="tag">AL</span>
- **Explain** why its programs are algorithms <span class="tag">AL</span>

</div>

<!--
The four goals follow the lecture. We first learn the parts of the machine and how to read its rules. Then we run four machines by hand. At the end, we compare their programs with our definition of an algorithm from the first lecture.

AL is the CS2023 knowledge area Algorithmic Foundations.
-->

---
minutes: 1.5
---

# Which one can solve more problems?

<div class="cols">
<div class="card blue">

### Your laptop

Billions of transistors, memory, a screen

</div>
<div class="card orange">

### A Turing machine

A paper tape, a head, a few rules

</div>
</div>

1. The laptop
2. The Turing machine
3. Both can solve the **same** problems

<div class="callout">Choose one answer. We check it at the end of the lecture!</div>

<!--
Most people choose the laptop, because it is much more powerful. It is certainly much faster.

But the question is not about speed. It asks which problems can be solved at all, if we have as much time and paper as we need.

The answer comes near the end of the lecture: both can solve the same problems.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# Why we need a model

To understand all computers, we look at a very simple one.

<!--
Part 1 explains why computer scientists use a very simple model of a computer.
-->

---
minutes: 1
---

# The course so far: back to algorithms

<svg viewBox="0 0 860 96" role="img" aria-label="Four steps: hardware, architecture, software, algorithms." text-anchor="middle" fill="#0f172a">
  <defs><marker id="t1" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#0f172a" /></marker></defs>
  <rect x="4" y="10" width="190" height="76" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="99" y="44" style="font-size: 22px; font-weight: 700">Hardware</text><text x="99" y="69" style="font-size: 18px">gates and circuits</text>
  <rect x="226" y="10" width="190" height="76" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="321" y="44" style="font-size: 22px; font-weight: 700">Architecture</text><text x="321" y="69" style="font-size: 18px">CPU and memory</text>
  <rect x="448" y="10" width="190" height="76" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="543" y="44" style="font-size: 22px; font-weight: 700">Software</text><text x="543" y="69" style="font-size: 18px">programs</text>
  <rect x="670" y="10" width="186" height="76" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="763" y="44" style="font-size: 22px; font-weight: 700">Algorithms</text><text x="763" y="69" style="font-size: 18px">where we started</text>
  <path d="M196 48 H224" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#t1)"/>
  <path d="M418 48 H446" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#t1)"/>
  <path d="M640 48 H668" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#t1)"/>
</svg>

- We started this course with one question: what is an **algorithm**?
- Now we know hardware, architecture and software
- **New question:** what can algorithms do, on **any** computer?

<style>
.slidev-layout svg { width: 100%; margin: 4px 0 16px; }
</style>

<!--
The course has come full circle. In the first week, we asked what an algorithm is. Then we built a computer from the bottom to the top.

Hardware: transistors, gates and circuits that work with binary numbers. Architecture: the processor, the memory, and input and output. Software: from machine language up to high-level languages.

Now we return to algorithms with a bigger question. What can algorithms do on any computer, today or in the future? Real computers are too complicated for this question. So we use a model, which is a simplified version that keeps only the important parts. A map is a model of a city in the same way.
-->

---
minutes: 1.5
---

# Every computer does four things

1. **Read:** take in input
2. **Remember:** store information and find it again
3. **Act:** follow instructions
4. **Output:** give a result

<div class="card">

**Example:** a pocket calculator **reads** the keys, **remembers** the numbers, **acts** by adding them, and **shows** the result.

</div>

<!--
In the first week, we called the thing that carries out an algorithm a computing agent. A computing agent can be a person, a robot or a computer.

Every computing agent must be able to do four things. It reads input data. It remembers information and can find it again. It acts: it follows instructions, and what it does depends on the input and on what it remembers. And it produces output.

The calculator is an example. A laptop does the same four things, only with much more data.

If we want to build the simplest possible model of a computer, it must do these four things and nothing else.
-->

---
minutes: 1.5
---

# Alan Turing imagined it in 1936

<div class="cols wide-left center">
<div>

- **Who?** Alan Turing, a mathematician, only 24 years old
- **When?** 1936, **before** electronic computers
- **What?** A very simple machine that can still compute
- **Why?** To study what can be computed **at all**

</div>
<div class="ph">
<img src="/turing.jpg" alt="Black-and-white portrait of Alan Turing as a young man" style="height: 310px" />
<p>Alan Turing, 1936. Photo: <a href="https://commons.wikimedia.org/wiki/File:Alan_Turing_(1912-1954)_in_1936_at_Princeton_University.jpg" target="_blank">unknown photographer</a>, public domain</p>
</div>
</div>

<style>
.ph img { display: block; margin: 0 auto; border-radius: 12px; }
.slidev-layout.slidev-layout .ph p { margin: 6px 0 0; font-size: 18px; line-height: 1.35; color: #475569; }
</style>

<!--
Alan Turing was a British mathematician. You know him from the lecture about Enigma. A few years before the war, in 1936, he wrote a paper with the title "On Computable Numbers". He was born in June 1912, so he was 23 when he finished the work and 24 when it was published.

At that time, there were no electronic computers. Turing did not want to build a machine. He wanted to answer a question of mathematics: what can be computed by following fixed rules?

To answer it, he imagined a machine that is as simple as possible. Today, we call it a Turing machine. The Turing Award, one of the highest prizes in computer science, has its name from him.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# Parts of a Turing machine

A tape, a head, a state, and rules.

<!--
Part 2 shows the parts of a Turing machine and how to read its rules.
-->

---
minutes: 2.5
---

# Meet the machine

<TuringParts />

<!--
A click on a part highlights it.

The tape is a long strip of cells. It never ends on the left or on the right. A real tape cannot be endless, but this is only a model.

Each cell holds one symbol. In this lecture, the symbols are 0, 1 and b. The b stands for blank, which means that the cell is empty. The set of allowed symbols is called the alphabet.

The head is the working part. It sees only one cell at a time. It can read the symbol, write a new one, and then move one cell to the left or to the right.

The state is one number that the machine keeps in mind. In the picture, it is 1. The state is like a small note: "where am I in my work?"

The rules are the program. They say what the machine does in each situation.
-->

---
minutes: 1
---

# The tape does three jobs

| Job | When? | What is on the tape? |
| --- | --- | --- |
| **Input** | before the start | the question |
| **Memory** | while it runs | notes that it writes and reads again |
| **Output** | after it stops | the answer |

<div class="callout">Like one sheet of paper for a math problem: question, notes, and answer.</div>

<style>
.slidev-layout.slidev-layout table { font-size: 22px; }
</style>

<!--
A laptop has a keyboard, memory and a screen. A Turing machine has only the tape for all of this.

Before the start, the input is written on the tape. While the machine runs, it can write symbols and read them again later, so the tape is its memory. When the machine stops, the tape holds the output.

A sheet of paper in a math class is similar. The question is on the paper, you write your notes on the same paper, and at the end the answer is there, too.
-->

---
minutes: 1.5
---

# One rule: if this, then do three things

<svg viewBox="0 0 860 176" role="img" aria-label="If in state S reading X, then write Y, go to state T, and move one cell." text-anchor="middle" fill="#0f172a">
  <defs><marker id="t2" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#0f172a" /></marker></defs>
  <rect x="4" y="46" width="300" height="84" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="154" y="84" style="font-size: 22px; font-weight: 700">If: state S, reading X</text><text x="154" y="109" style="font-size: 18px">the situation</text>
  <rect x="480" y="2" width="376" height="50" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="668" y="34.7" style="font-size: 22px; font-weight: 700">1. Write symbol Y</text>
  <rect x="480" y="63" width="376" height="50" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="668" y="95.7" style="font-size: 22px; font-weight: 700">2. Go to state T</text>
  <rect x="480" y="124" width="376" height="50" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="668" y="156.7" style="font-size: 22px; font-weight: 700">3. Move one cell: left or right</text>
  <path d="M306 80 L474 30" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#t2)"/>
  <path d="M306 88 H474" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#t2)"/>
  <path d="M306 96 L474 146" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#t2)"/>
</svg>

- Short form: **(S, X, Y, T, D)**, where D is the direction, L or R
- **Example:** at a red light (X), a driver (S) stops. One situation, one clear reaction

<style>
.slidev-layout svg { width: 100%; margin: 4px 0 16px; }
</style>

<!--
Each rule has two parts: a situation and a reaction.

The situation is on the left of the drawing: the machine is in state S and reads the symbol X.

The reaction always has three steps. The machine writes the symbol Y, it goes to state T, and it moves the head one cell to the left or to the right. The new symbol can be the same as the old one, and the new state can be the same as the old one. The head always moves.

The short form lists all five parts in this order: state, symbol that is read, symbol that is written, next state, direction. L means left and R means right.

The traffic light is a comparison. When a driver sees red, the reaction is always the same. The driver does not have to think about it.
-->

---
minutes: 1
---

# Watch one rule run

<TuringLab name="one-rule" :start="5" :at="2" :rules="[[5, '1', '0', 7, 'L']]" :inputs="[{ t: '0110', m: '' }]" />

<!--
This machine has only one rule: (5, 1, 0, 7, L).

At the start, the machine is in state 5 and the head is on a 1. The rule fits, because it is for state 5 and the symbol 1.

One step does three things. The 1 becomes a 0. The state becomes 7. The head moves one cell to the left.

Now the machine is in state 7 and reads a 1. There is no rule for state 7, so the machine stops. This is called a halt.
-->

---
minutes: 1
---

# How to read (1, 0, 1, 1, R)

| 1 | 0 | 1 | 1 | R |
| --- | --- | --- | --- | --- |
| in state 1 | reading 0 | write 1 | stay in state 1 | move right |
| **S** | **X** | **Y** | **T** | **D** |

<div class="callout">In words: in state 1, reading 0: write 1 and move right.</div>

<style>
.slidev-layout.slidev-layout table { font-size: 22px; }
</style>

<!--
The table shows the five parts of a rule, from left to right.

The first 1 is the state. The 0 is the symbol that the head reads. The next 1 is the symbol that it writes. The last 1 is the next state. It is the same state as before, so the machine stays in state 1. R means that the head moves right.

It helps to put a word in front of each part: in state, reading, write, go to state, move.
-->

---
minutes: 1
---

# Your turn: read the rule

<div class="cols center">
<div>

What does this rule say?

<div class="card">

**(2, 1, 0, 3, L)**

</div>

</div>
<div>

<Quiz
  :options="['In state 2, reading 1: write 0, go to state 3, move left', 'In state 2, reading 0: write 1, go to state 3, move left', 'In state 3, reading 1: write 0, go to state 2, move left']"
  :answer="0"
  explain="The order is: state, read, write, next state, direction."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The first answer is correct. The machine is in state 2 and reads a 1. It writes a 0, goes to state 3 and moves left.

The second answer mixes up the symbols. The symbol that is read comes first, then the symbol that is written.

The third answer mixes up the states. The first number is the state now, and the fourth part is the next state.
-->

---
minutes: 1.5
---

# A program is a set of rules

1. **Start:** in state 1, on the **leftmost** symbol of the input
2. **No confusion:** at most **one rule** for each state and symbol
3. **Halt:** if **no rule** fits, the machine stops

<div class="callout">We leave out a rule <b>on purpose</b> to tell the machine where to stop.</div>

<!--
A program for a Turing machine is simply a set of rules. The order of the rules does not matter, because the machine always looks for the one that fits.

Three conventions make sure that a program always runs in the same way. A convention is something that everybody agreed on.

First, the machine starts in state 1, and the head is on the leftmost symbol of the input.

Second, there are never two rules for the same state and the same symbol. So the machine never has to choose.

Third, if no rule fits, the machine halts. This is not an error. It is the normal way to finish.

The example with state 5 a few slides ago was an exception: it showed only one single step from the middle of a run.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# First machine: the bit inverter

It turns every 0 into 1, and every 1 into 0.

<!--
Part 3 is our first complete machine.
-->

---
minutes: 2
---

# Two rules are enough

<div class="cols center">
<div>

- **Problem:** flip every bit, so **1001** becomes **0110**
- **Idea:** walk to the right and flip each bit
- **Stop:** there is no rule for a blank

</div>
<div>

<svg viewBox="0 0 400 230" role="img" aria-label="State diagram: one circle, state 1, with two arrows back to itself: 0 becomes 1, move right, and 1 becomes 0, move right." text-anchor="middle" fill="#0f172a">
  <defs><marker id="t3" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#0f172a" /></marker></defs>
  <circle cx="110" cy="115" r="48" fill="#e0e7ff" stroke="#3730a3" stroke-width="4" />
  <text x="110" y="125" style="font-size: 30px; font-weight: 700; text-anchor: middle; fill: #0f172a">1</text>
  <path d="M80 74 C50 0 170 0 142 70" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#t3)"/>
  <path d="M142 156 C170 230 50 230 80 160" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#t3)"/>
  <text x="180" y="44" style="font-size: 24px; font-weight: 700; text-anchor: start; fill: #0f172a">0 → 1, R</text>
  <text x="180" y="204" style="font-size: 24px; font-weight: 700; text-anchor: start; fill: #0f172a">1 → 0, R</text>
</svg>

</div>
</div>

<p class="small">In the picture, the circle is a state. &ldquo;0 → 1, R&rdquo; means: read 0, write 1, move right.</p>

<style>
.slidev-layout svg { width: 100%; margin: 4px 0 16px; }
</style>

<!--
The bit inverter changes every 0 to a 1 and every 1 to a 0.

The idea is simple. The head starts at the left. It flips the bit, moves right, flips the next bit, and so on.

There are two rules: (1, 0, 1, 1, R) and (1, 1, 0, 1, R). Both stay in state 1. There is no rule for a blank. So when the head reaches the first blank after the input, the machine halts.

The picture is called a state diagram. Each circle is a state. Each arrow is a rule. The label shows what is read, what is written, and the direction. Here, both arrows go back to the same circle, because the machine always stays in state 1.
-->

---
minutes: 3
---

# Run the bit inverter

<TuringLab name="inverter" :rules="[[1, '0', '1', 1, 'R'], [1, '1', '0', 1, 'R']]" :inputs="[{ t: '1001', m: 'Every bit is flipped!' }, { t: '110', m: 'Every bit is flipped!' }]" />

<!--
The two boxes below the tape are the rules. The rule that fits can be clicked, or the button Next step does the same. A wrong rule gives a hint.

The run for the input 1001:

Start: state 1, reading 1. The second rule fits.
Step 1: read 1, wrote 0, moved right.
Step 2: read 0, wrote 1, moved right.
Step 3: read 0, wrote 1, moved right.
Step 4: read 1, wrote 0, moved right.

Now the head reads a blank. There is no rule for state 1 and a blank, so the machine halts. The output is 0110.

The input 110 gives the output 001 after three steps.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 4</div>

# Machines that remember

The state is the memory of the machine.

<!--
Part 4 shows machines that do more: they remember something, count and add.
-->

---
minutes: 2
---

# Parity: is the number of 1s even or odd?

<div class="cols">
<div class="card blue">

### State 1

An **even** number of 1s so far (0, 2, 4, …)

</div>
<div class="card orange">

### State 2

An **odd** number of 1s so far (1, 3, 5, …)

</div>
</div>

- Read **0**: stay in the same state
- Read **1**: switch to the other state
- At the **blank**: write **1** if even, **0** if odd. Then stop

<p class="small">Why? Extra bits like this help to find errors when data is sent.</p>

<!--
Parity means even or odd. The machine checks if the number of 1s in the input is even or odd. If it is even, it adds a 1 at the end. If it is odd, it adds a 0.

The machine has no counter. But it does not need the exact number. It only needs to remember one thing: even or odd so far. This is exactly what the state is for. A light switch works the same way. It does not know how often you pressed it, but it knows if the light is on or off.

At the start, there are zero 1s. Zero is an even number, so state 1 means even.

After the machine is finished, the whole string always has an odd number of 1s. If one bit changes on the way to another computer, the number of 1s becomes even, and the receiver knows that something is wrong. This is called a parity bit.
-->

---
minutes: 1.5
---

# The parity machine as a picture

<svg viewBox="0 0 860 300" role="img" aria-label="State diagram with states 1, even, 2, odd, and 3, halt. Reading 0 stays in the same state. Reading 1 switches between state 1 and 2. A blank leads to state 3." text-anchor="middle" fill="#0f172a">
  <defs><marker id="t4" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#0f172a" /></marker></defs>
  <circle cx="190" cy="120" r="50" fill="#e0e7ff" stroke="#3730a3" stroke-width="4" />
  <text x="190" y="120" style="font-size: 28px; font-weight: 700; text-anchor: middle; fill: #0f172a">1</text>
  <text x="190" y="146" style="font-size: 20px; font-weight: 600; text-anchor: middle; fill: #0f172a">even</text>
  <circle cx="670" cy="120" r="50" fill="#fed7aa" stroke="#c2410c" stroke-width="4" />
  <text x="670" y="120" style="font-size: 28px; font-weight: 700; text-anchor: middle; fill: #0f172a">2</text>
  <text x="670" y="146" style="font-size: 20px; font-weight: 600; text-anchor: middle; fill: #0f172a">odd</text>
  <circle cx="430" cy="244" r="50" fill="#fff" stroke="#0f172a" stroke-width="4" />
  <text x="430" y="244" style="font-size: 28px; font-weight: 700; text-anchor: middle; fill: #0f172a">3</text>
  <text x="430" y="270" style="font-size: 20px; font-weight: 600; text-anchor: middle; fill: #0f172a">halt</text>
  <path d="M160 78 C130 4 250 4 222 74" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#t4)"/>
  <text x="92" y="40" style="font-size: 22px; font-weight: 700; text-anchor: middle; fill: #0f172a">0 → 0, R</text>
  <path d="M638 74 C610 4 730 4 700 78" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#t4)"/>
  <text x="764" y="40" style="font-size: 22px; font-weight: 700; text-anchor: middle; fill: #0f172a">0 → 0, R</text>
  <path d="M240 104 H618" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#t4)"/>
  <text x="430" y="92" style="font-size: 22px; font-weight: 700; text-anchor: middle; fill: #0f172a">1 → 1, R</text>
  <path d="M620 136 H242" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#t4)"/>
  <text x="430" y="164" style="font-size: 22px; font-weight: 700; text-anchor: middle; fill: #0f172a">1 → 1, R</text>
  <path d="M232 148 L380 230" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#t4)"/>
  <text x="240" y="218" style="font-size: 22px; font-weight: 700; text-anchor: middle; fill: #0f172a">b → 1, R</text>
  <path d="M628 148 L480 230" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#t4)"/>
  <text x="620" y="218" style="font-size: 22px; font-weight: 700; text-anchor: middle; fill: #0f172a">b → 0, R</text>
</svg>

- **Six arrows = six rules.** State 3 has no rules, so the machine **halts** there

<style>
.slidev-layout svg { width: 100%; margin: 4px 0 16px; }
</style>

<!--
This state diagram shows the whole parity machine. There are three states and six arrows. Each arrow is one rule.

State 1 means even so far. State 2 means odd so far.

The arrow from a state back to itself is for the symbol 0. A 0 does not change the number of 1s, so the state stays the same.

The two arrows between state 1 and state 2 are for the symbol 1. One more 1 changes even to odd, and odd to even.

The two arrows down to state 3 are for the blank, at the end of the input. From state 1, the machine writes a 1. From state 2, it writes a 0. State 3 has no arrows that leave it. So no rule fits there, and the machine halts.

The six rules are (1, 0, 0, 1, R), (1, 1, 1, 2, R), (2, 0, 0, 2, R), (2, 1, 1, 1, R), (1, b, 1, 3, R) and (2, b, 0, 3, R).
-->

---
minutes: 3
---

# Run the parity machine

<TuringLab name="parity" :rules="[[1, '0', '0', 1, 'R'], [2, '0', '0', 2, 'R'], [1, '1', '1', 2, 'R'], [2, '1', '1', 1, 'R'], [1, 'b', '1', 3, 'R'], [2, 'b', '0', 3, 'R']]" :inputs="[{ t: '1001', m: 'Even, so it added 1.' }, { t: '1011', m: 'Odd, so it added 0.' }]" />

<!--
The state under the head shows what the machine remembers: 1 for even, 2 for odd.

The run for the input 1001:

Step 1: read 1. The number of 1s is now odd, so the state is 2.
Step 2: read 0. Nothing changes.
Step 3: read 0. Nothing changes.
Step 4: read 1. The number of 1s is even again, so the state is 1.
Step 5: read the blank in state 1. Write 1 and go to state 3.

The machine halts. The output is 10011.

The input 1011 has three 1s, which is odd. The machine ends with state 2 at the blank and writes a 0. The output is 10110.
-->

---
minutes: 1.5
---

# Unary: numbers with only one symbol

| Number | On the tape |
| --- | --- |
| 0 | 1 |
| 1 | 11 |
| 2 | 111 |
| 3 | 1111 |

<div class="callout">The number <b>n</b> needs <b>n + 1</b> ones. So we can still see the zero!</div>

<style>
.slidev-layout.slidev-layout table { font-size: 22px; }
</style>

<!--
The next two machines work with numbers. We use a very simple way to write them, called unary. It has only one symbol, the 1. Tally marks, for example to count points in a game, are similar.

There is one special thing. If the number 0 had no 1s, the tape would be empty, and we could not see that there is a number. So each number gets one extra 1. The number 0 is written as one 1, the number 1 as two 1s, and the number 3 as four 1s.

Unary is not good for large numbers. The number one million would need more than a million cells. But the rules of the machine are very simple.
-->

---
minutes: 2
---

# Add one: walk right, write a 1

<TuringLab name="increment" :rules="[[1, '1', '1', 1, 'R'], [1, 'b', '1', 2, 'R']]" :inputs="[{ t: '1111', m: '1111 is 3, 11111 is 4. So 3 + 1 = 4!' }, { t: '11', m: '11 is 1, 111 is 2. So 1 + 1 = 2!' }]" />

<!--
This machine adds 1 to a number. This is called increment.

The idea: walk to the right over all the 1s. At the first blank, write a 1. Then stop.

The first rule, (1, 1, 1, 1, R), walks over the 1s and does not change them. The second rule, (1, b, 1, 2, R), writes the new 1 and goes to state 2. State 2 has no rules, so the machine halts.

For the input 1111, which is the number 3, the machine needs four steps to walk over the 1s and one step to write. After five steps, the tape holds 11111, which is the number 4.

For the input 11, which is 1, it needs three steps. The result is 111, which is 2.
-->

---
minutes: 1.5
---

# Addition: join the two numbers

**Example:** 2 + 1 is written as **111 b 11**

1. **Erase** the first 1
2. **Erase** the next 1
3. **Walk** right to the blank between the numbers
4. **Write** a 1 there: now it is **one** number

<div class="callout">Why erase two? Each number has an extra 1, and we <b>add</b> one more in the gap.</div>

<!--
Now we add two numbers. They are on the tape with one blank between them. The number 2 is 111, and the number 1 is 11.

The idea is to fill the gap. Then the two groups of 1s become one group.

But then there are too many 1s. The first number has 3 ones, the second has 2 ones, and the gap gives one more. This makes 6. The result 3 is written with 4 ones. So two 1s are too many, and we erase them at the beginning.

This works for all numbers. For a + b, there are (a + 1) + (b + 1) + 1 = a + b + 3 ones. The result needs a + b + 1 ones. The difference is always two.
-->

---
minutes: 3
---

# Run the addition

<TuringLab name="addition" :rules="[[1, '1', 'b', 2, 'R'], [2, '1', 'b', 3, 'R'], [3, '1', '1', 3, 'R'], [3, 'b', '1', 4, 'R']]" :inputs="[{ t: '111b11', m: '1111 is 3. So 2 + 1 = 3!' }, { t: '11b111', m: '1111 is 3. So 1 + 2 = 3!' }]" />

<!--
Four rules do the addition, one for each step of the idea. Here, the states are like a to-do list. State 1: nothing is erased yet. State 2: one 1 is erased. State 3: both are erased, and the machine looks for the gap. State 4: finished.

The run for 111 b 11, which is 2 + 1:

Step 1: read 1, erase it, go to state 2.
Step 2: read 1, erase it, go to state 3.
Step 3: read 1, leave it, stay in state 3.
Step 4: read the blank in the gap, write 1, go to state 4.

State 4 has no rules, so the machine halts. The output is 1111, the number 3.

For 11 b 111, which is 1 + 2, both 1s of the first number are erased. The gap comes next. The machine needs only three steps, and the output is again 1111.
-->

---
minutes: 3
---

# Think, pair, share

1. The **bit inverter** gets the input **10**. What is the output?
2. The inverter needs **one** state, but parity needs **two**. Why?
3. The **add one** machine gets the input **111**. How many steps does it need?

<WorkTimer :minutes="2" />

<!--
Answers:

1. The output is 01. The machine flips the 1 to 0 and the 0 to 1. It halts at the blank after two steps.

2. The inverter treats every bit in the same way, so it has nothing to remember. The parity machine must remember if the number of 1s so far is even or odd. These are two different situations, so it needs two states for them. A third state is used to halt.

3. It needs four steps. 111 is the number 2. The head walks over three 1s in three steps. In step 4, it writes a 1 at the blank. The result is 1111, the number 3.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 5</div>

# Is it really an algorithm?

We test our machines with the definition from the first lecture.

<!--
Part 5 compares the programs of Turing machines with the definition of an algorithm.
-->

---
minutes: 1.5
---

# Four tests for an algorithm

| Test | On a Turing machine |
| --- | --- |
| **Well-ordered:** you know the next step | ✓ Fixed start, at most one rule fits |
| **Unambiguous:** each step is clear | ✓ Each rule says exactly what to do |
| **Halts** in a finite time | **?** Only if we design it well |
| **Result:** it gives an answer | ✓ What is on the tape at the end |

<div class="callout">If it halts, a Turing machine program <b>is an algorithm</b>.</div>

<style>
.slidev-layout.slidev-layout table { font-size: 22px; }
</style>

<!--
In the first lecture, we defined an algorithm. It is a well-ordered collection of unambiguous and effectively computable operations that produces a result and halts in a finite amount of time.

Well-ordered: we always know what comes next. The machine has a fixed start, and at most one rule fits.

Unambiguous: every step is clear, and the machine can do it. Each rule says exactly what to write, which state comes next, and where to move.

Halts: this test needs attention. Our four machines halt, but only because we left out a rule on purpose. The next slide shows a machine that does not halt.

Result: when the machine halts, the answer is on the tape.

So a Turing machine program that always halts is a model of an algorithm.
-->

---
minutes: 2
---

# Careful: some machines never halt

<TuringLab name="never" endless :rules="[[1, 'b', 'b', 1, 'R']]" :inputs="[{ t: '', m: '' }]" />

<!--
This machine has only one rule: (1, b, b, 1, R). It starts on an empty tape.

It is in state 1 and reads a blank. The rule fits. It writes a blank, stays in state 1 and moves right. There it reads a blank again, and the same rule fits again.

The tape never ends, so there is always another blank. The machine runs forever. It never gives a result, so its program is not an algorithm.

Here, we can see the problem immediately. For a machine with thousands of rules, this is much harder. The next lecture asks if we can always find out in advance.
-->

---
minutes: 1.5
---

# One model for two ideas

<div class="cols">
<div class="card blue">

### The machine

A model of a **computer**: it reads, remembers, acts and gives output

</div>
<div class="card orange">

### The program

A model of an **algorithm**: clear rules in a clear order, with a result

</div>
</div>

**The answer to our first question:** both can solve the **same problems**!

<div class="callout">The laptop is much <b>faster</b>. But it cannot compute anything that a Turing machine cannot.</div>

<!--
The Turing machine gives us two models.

The machine itself is a model of a computer, or of any computing agent. It reads the tape, remembers with its state and with the tape, acts by following rules, and leaves the output on the tape.

The program, meaning the set of rules, is a model of an algorithm.

At the beginning, we asked if a laptop can solve more problems than a Turing machine. The answer is no. Everything that a laptop can compute, a Turing machine can compute, too, if it has enough tape and time. The rules would be very long, and it would be extremely slow. But the question was what is possible, not how fast it is.

A Turing machine even has one advantage: its tape is endless, while the memory of a laptop is limited.
-->

---
minutes: 1
---

# Four ideas about Turing machines

1. A Turing machine has a **tape**, a **head**, a **state** and **rules**
2. Each rule: **read**, then **write**, change the **state**, and **move**
3. The **state** is how the machine remembers
4. Its programs are models of algorithms, **if they halt**

<!--
These are the four main ideas of the lecture.

First, the machine has only a few parts: a tape, a head, a state and rules.

Second, every rule starts with a situation, which is the state and the symbol that is read. Then come three actions: write, change the state, move.

Third, the state is the memory for the current situation, for example even or odd.

Fourth, the programs of a Turing machine are models of algorithms, but only if the machine halts.
-->

---
hide: true
minutes: 0
---

# How Turing machines connect to CS2023

| In this lecture | CS2023 knowledge unit |
| --- | --- |
| Tape, head, state and rules | AL-Models 1d (CS Core) |
| State diagrams | AL-Models 1 (CS Core) |
| A machine that never halts | AL-Models 4 (CS Core) |
| A laptop and a Turing machine | AL-Models 5 (CS Core) |

- **Dispositions:** collaborative, meticulous

<p class="small">Numbers are topic numbers. Checked against the CS2023 Body of Knowledge (csed.acm.org). Introductory coverage; not full CS Core or KA Core treatment.</p>

<style>
.slidev-layout.slidev-layout table { font-size: 20px; }
.slidev-layout.slidev-layout .small { font-size: 18px; }
</style>

<!--
How this lecture maps to Computer Science Curricula 2023 (CS2023), checked against the Body of Knowledge published at csed.acm.org.

AL-Models is Computational Models and Formal Languages. Topic 1 is formal automata, and 1d is the Turing machine. Topic 4 is decidability, computability and halting. Topic 5 is the Church-Turing thesis, which is only prepared here and named in the next lecture. The learning outcome that fits best is 1b: explain step by step how the automaton operates on input.

Sources of the facts: A. M. Turing, "On Computable Numbers, with an Application to the Entscheidungsproblem", 1936; Stanford Encyclopedia of Philosophy, "Alan Turing" and "Turing Machines".

The coverage is introductory and does not complete any CS2023 unit.
-->

---
minutes: 0.5
---

# Next time: the limits of computing

<div class="cols">
<div class="card blue">

### Try this at home

Write the rules for a machine that changes **every** bit to 0.

Test it on **101**. How many rules do you need?

</div>
<div class="card orange">

### Think about it

A program does not answer. Is it only **slow**, or will it run **forever**?

Can a computer tell you?

</div>
</div>

<Credit />

<!--
The next lecture is about the limits of computing: problems that no computer can solve.

The solution of the first exercise needs two rules: (1, 0, 0, 1, R) and (1, 1, 0, 1, R). For the input 101, the machine makes three steps and halts at the blank. The output is 000.

The second question is the topic of the next lecture. It is called the halting problem.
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
