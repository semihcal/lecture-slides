---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1500 – Writing Algorithms with Pseudocode and Flowcharts
info: |
  How do you write an algorithm so that everyone understands it the same way?
  You will compare English, math and code, learn pseudocode and flowcharts, and
  run three small algorithms one step at a time.
layout: cover
minutes: 0.5
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1500</div>

# How to <span class="hl">write down</span> an algorithm

<p class="cover-course">Introduction to Computer Science</p>

<div class="cover-topics">
  <span>Pseudocode</span>
  <span>Flowcharts</span>
  <span>Examples</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <path d="M150 58 V84 M150 206 V244 M242 145 H286 V273 H232" fill="none" stroke="#c2410c" stroke-width="6" />
    <rect x="90" y="8" width="120" height="50" rx="25" fill="#fff7ed" stroke="#c2410c" stroke-width="5" />
    <path d="M58 145 L150 84 L242 145 L150 206 Z" fill="#eef2ff" stroke="#3730a3" stroke-width="5" stroke-linejoin="round" />
    <rect x="68" y="244" width="164" height="58" fill="#eef2ff" stroke="#3730a3" stroke-width="5" />
    <g text-anchor="middle"><text x="150" y="42" class="cover-art-obj" style="font-size: 24px">Start</text><text x="150" y="154" class="cover-art-obj" style="font-size: 26px">Yes or no?</text><text x="150" y="282" class="cover-art-obj" style="font-size: 26px">Do it</text></g>
  </svg>
</div>
</div>

<!--
This lecture starts Chapter 4, which is about algorithms. It explains why algorithms matter, and how to write them so that they are clear: with pseudocode and with flowcharts. It ends with three complete algorithms.

The drawing is a small flowchart: a start, a question, and an action.

CS2023 area: Software Development Fundamentals (SDF).
-->

---
minutes: 1
---

# Today you will learn to do four things

<div class="card">

- **Explain** why algorithms are useful beyond programming <span class="tag">SDF</span>
- **Compare** ways to write an algorithm <span class="tag">SDF</span>
- **Read** pseudocode and flowcharts <span class="tag">SDF</span>
- **Trace** three algorithms step by step <span class="tag">SDF</span>

</div>

<div class="callout">Last time: how a processor runs a program. Today: how we plan one.</div>

<!--
There are four goals: explain why algorithms are useful beyond programming, compare different ways to write an algorithm, read pseudocode and flowcharts, and trace three algorithms step by step.

To trace an algorithm means to follow it one step at a time and write down how each value changes.

SDF is the CS2023 code for Software Development Fundamentals.
-->

---
minutes: 1.5
---

# Warm-up: why do we need a cache?

<div class="cols center">
<div>

A processor repeats **fetch, decode, execute**.

**What problem does a cache solve?**

</div>
<div>

<Quiz
  :options="['Memory is slower than the processor', 'Memory loses data without power', 'The processor cannot add']"
  :answer="0"
  explain="A cache keeps recently used data close, so the processor waits less."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is A. A processor can execute an instruction in less than one nanosecond, but getting data from main memory takes much longer. A cache is a small, very fast memory between the processor and main memory. It stores recently used instructions and data.

A short review of the last lecture. Fetch gets the next instruction from memory. Decode finds out what the instruction does. Execute performs it, and then the cycle starts again. A typical processor has a few dozen to a few hundred different instructions. Instructions and data often take 2 to 8 bytes. A real processor has many registers, often 16 or 32, to hold values in use. Computer architecture is the field that designs the processor and its connections to the rest of the machine.
-->

---
minutes: 1
---

# Predict first: “Sort the list”

<div class="cols center">
<div>

<div class="ex">3, 1, 2</div>

You say only: **“Sort the list.”**

**What is the correct result?**

</div>
<div>

<Quiz
  :options="['1, 2, 3', '3, 2, 1', 'The instruction is not clear enough']"
  :answer="2"
  explain="Smallest first or largest first? The sentence does not say."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
.ex { margin: 14px 0; padding: 14px 20px; font-family: var(--slidev-font-mono); font-size: 38px; text-align: center; border-radius: 12px; background: #eef2ff; }
</style>

<!--
The answer is C. Many people would write 1, 2, 3, which is ascending order. But 3, 2, 1 is also sorted, in descending order. The sentence does not say which one is wanted.

People guess the missing part. A computer cannot. This lecture is about writing instructions that leave nothing to guess.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# Why do algorithms matter?

They are a way of thinking, not only a way of programming.

<!--
The first part explains why algorithms are useful, even for people who will never write a program.
-->

---
minutes: 2
---

# Donald Knuth: a tool for thinking

<div class="kn">
<div>
<img src="/knuth.jpg" alt="Donald Knuth, an older man with glasses, smiling at the camera" />
<p class="cred">Photo: <a href="https://commons.wikimedia.org/wiki/File:KnuthAtOpenContentAlliance.jpg">Jacob Appelbaum</a>, <a href="https://creativecommons.org/licenses/by-sa/2.5">CC BY-SA 2.5</a></p>
</div>
<div>

<div class="quote">“…it is a <b>general-purpose mental tool</b> that will be a definite aid to the understanding of other subjects, whether they be chemistry, linguistics, or music, etc.”</div>

<p class="cred">Donald Knuth, about algorithms (<a href="https://cs.lmu.edu/~ray/notes/algorithms/">source of the quote</a>)</p>

- A **pioneer** of computer science
- “It” means knowing how to work with **algorithms**

</div>
</div>

<style>
.kn { display: grid; grid-template-columns: 290px 1fr; gap: 32px; align-items: start; }
.kn img { width: 100%; height: 320px; object-fit: cover; object-position: top; border-radius: 14px; }
.quote { padding: 16px 22px; font-size: 25px; line-height: 1.45; border-left: 6px solid #c2410c; border-radius: 10px; background: #fff7ed; }
.cred { margin: 8px 0 14px !important; font-size: 18px !important; }
</style>

<!--
Donald Knuth is one of the pioneers of computer science. The photo shows him in 2005.

The quote is about knowing how to work with algorithms. Knuth writes that this knowledge is preparation for much more than writing good computer programs. It is a general-purpose mental tool, which means a way of thinking that helps in many subjects.

For example, a chemist follows exact steps in an experiment, a linguist describes the rules of a language, and a musician works with patterns that repeat and change.
-->

---
minutes: 1.5
---

# Four skills of a computer scientist

<div class="grid4">
<div class="card blue">

### Construct

Build a new algorithm for a problem.

</div>
<div class="card blue">

### Manipulate

Change an algorithm to fit a new problem.

</div>
<div class="card orange">

### Understand

Explain what it does, and why it works.

</div>
<div class="card orange">

### Analyze

Ask if it is correct, and how fast it is.

</div>
</div>

<div class="callout">More than programming: it is a <b>general-purpose way of thinking</b>.</div>

<style>
.grid4 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.slidev-layout.slidev-layout .card { padding: 12px 18px; }
.slidev-layout.slidev-layout .card p { margin: 4px 0; }
.slidev-layout.slidev-layout .card h3 { margin: 0; }
</style>

<!--
Knuth names four things that a well-trained computer scientist can do with algorithms.

Construct means to build an algorithm. Manipulate means to change it, for example to turn "find the smallest" into "find the largest". Understand means to explain what it does and why it works. Analyze means to study it: is it correct for every input, and how many steps does it need?

These skills are useful outside programming, because they train clear thinking.
-->

---
minutes: 2
---

# To teach a computer, be exact

<div class="cols">
<div class="card blue">

### Teach a person

- Shows that **you understand**
- The person can **guess** what you mean
- The person can **ask** questions

</div>
<div class="card orange">

### Teach a computer

- Needs **absolute clarity**
- Needs **every step** written down
- Allows **no ambiguity**

</div>
</div>

<div class="callout">Writing an idea as an algorithm makes you <b>analyze</b> it, <b>refine</b> it and <b>master</b> it.</div>

<!--
People often say that you understand something only after you teach it to someone else. Knuth goes further: "a person does not really understand something until after teaching it to a computer, i.e., expressing it as an algorithm."

A person fills in the gaps. A computer does not. To teach a computer, everything must be absolutely clear, written step by step, with no ambiguity. Ambiguity means that a sentence can have more than one meaning.

This work leads to a deeper understanding. To write an idea as an algorithm, we must analyze it, which means to take it apart, refine it, which means to improve it, and finally master it.
-->

---
minutes: 1.5
---

# Three questions about every algorithm

<div class="q3">
<div class="card blue">

### 1. Represent

How do we **write it down**?

Pseudocode, flowcharts

</div>
<div class="card blue">

### 2. Communicate

How do we make it **clear**?

Precise steps with one meaning

</div>
<div class="card orange">

### 3. Discover

How do we **find** one?

Strategies: see the next slide

</div>
</div>

<div class="callout">Today is mostly about questions 1 and 2.</div>

<style>
.q3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
</style>

<!--
There are three basic questions about algorithms.

First, how should we represent an algorithm? Two good answers are pseudocode and flowcharts, which come later in this lecture.

Second, how do we communicate it clearly? The steps must be precise, clear and unambiguous, so every reader understands them the same way.

Third, how do we discover or design an algorithm? There are strategies that help, and the next slide shows four of them.
-->

---
minutes: 2
---

# Four strategies to design an algorithm

| Strategy | What you do | Planning a party |
| --- | --- | --- |
| **Decomposition** | Break it into smaller problems | Food, music, guests |
| **Pattern recognition** | Look for a solution you know | Use last year's list |
| **Start simple, refine** | Make a basic version, add details | First a date, then a menu |
| **Iterate and test** | Try it, fix it, try again | Taste the soup, add salt |

<div class="callout">Nobody writes a perfect algorithm the first time.</div>

<style>
.slidev-layout.slidev-layout table { font-size: 21px; }
</style>

<!--
Four strategies help to discover an algorithm. The last column uses planning a party as an example.

Decomposition breaks a problem into subproblems, for example food, music and guests. Each one is easier than the whole problem.

Pattern recognition looks for patterns or earlier solutions. If last year's shopping list worked, it can be used again.

Start simple, then refine: first make a basic version, and add details later.

Iterate and test: try the solution, find what is wrong, improve it, and try again.
-->

---
minutes: 2
---

# Practice: which strategy is it?

<SortIt
  :bins="['Decomposition', 'Pattern', 'Start simple', 'Test']"
  :items="[
    { text: 'I split my essay into introduction, body and conclusion.', bin: 0, why: 'One big problem became three smaller ones.' },
    { text: 'This problem is like one that we solved last week.', bin: 1, why: 'You use a solution that you already know.' },
    { text: 'My first game has one level. I will add more later.', bin: 2, why: 'A basic version comes first, details come later.' },
    { text: 'I try my steps with the number 0 to see if they still work.', bin: 3, why: 'Trying unusual inputs is a way to find mistakes.' },
  ]"
/>

<!--
The answers: splitting an essay into parts is decomposition. Seeing that a problem is like an earlier one is pattern recognition. A first game with only one level is starting simple and refining later. Trying the steps with the number 0 is testing.

Zero is a good test value, because many algorithms work for normal numbers and fail for special ones. The multiplication algorithm later in this lecture has a special case for 0.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# How should we write it?

English, math or code? Each one has a problem.

<!--
The second part compares three ways to write an algorithm: plain English, mathematical equations and programming languages. Then it introduces pseudocode.
-->

---
minutes: 2
---

# Plain English is not a good choice

<div class="cols">
<div class="card orange">

### The problem

- **Ambiguous:** words can mean different things
- **Too verbose:** too many words for exact steps

</div>
<div class="card blue">

### Still good for

- An **easy** start
- **Brainstorming**
- Explaining to **non-programmers**

</div>
</div>

<div class="ex">“Buy a loaf of bread. If they have eggs, buy six.” <b>Six what?</b></div>

<style>
.ex { margin-top: 22px; padding: 14px 22px; font-size: 24px; text-align: center; border-radius: 12px; background: #f1f5f9; }
</style>

<!--
Plain English has two problems. It is ambiguous: words can mean different things to different people. "Sort the list" was one example. The sentence on the slide is another one: a person buys six eggs, but a very literal reader could buy six loaves of bread.

English is also verbose, which means that it uses too many words. Long text makes it easy to lose precision.

English still has strengths. It is the easiest way to start, it is good for brainstorming, and it works well for explaining an idea to people who do not program.
-->

---
minutes: 1.5
---

# Math equations are not a good choice

<div class="cols">
<div class="card orange">

### The problem

- **Too abstract:** hard to show the steps
- **Not intuitive** for beginners

</div>
<div class="card blue">

### Still good for

- **Formulas**, such as the area of a circle
- A short, **universal** language of science

</div>
</div>

<div class="ex"><b>max(x₁, x₂, …, xₙ)</b> says <b>what</b> we want, but not <b>how</b> to find it.</div>

<style>
.ex { margin-top: 22px; padding: 14px 22px; font-size: 24px; text-align: center; border-radius: 12px; background: #f1f5f9; }
</style>

<!--
Mathematics is concise, which means short and exact, and scientists all over the world understand it. For a formula, such as the area of a circle, an equation is perfect.

But an equation is abstract. It usually says what the result is, and not how to get it step by step. The example, max of x1 to xn, means "the largest of these numbers". It does not say which number to look at first, or what to remember. Equations are also not always intuitive for beginners.
-->

---
minutes: 1.5
---

# Real code is not a good choice yet

<div class="cols">
<div class="card orange">

### The problem

- **Heavy syntax:** beginners get lost in details
- **Tied to one language**, so less general

</div>
<div class="card blue">

### Still good for

- **Precise:** a computer can run it
- The **final version**, after the design

</div>
</div>

<div class="ex">
<div><b>Java</b><code>System.out.println("Hi");</code></div>
<div><b>Python</b><code>print("Hi")</code></div>
</div>

<style>
.ex { display: grid; grid-template-columns: 1.3fr 1fr; gap: 16px; margin-top: 20px; }
.ex div { display: flex; gap: 14px; align-items: center; padding: 12px 18px; font-size: 22px; border-radius: 12px; background: #f1f5f9; }
.ex code { font-size: 20px; background: none !important; }
</style>

<!--
Programming languages, such as Java, C# and Python, are precise and unambiguous. A computer can execute the code directly. That makes them good for the final version of an algorithm.

For designing an algorithm, they can be a distraction. Syntax means the writing rules of a language: brackets, colons and semicolons. Beginners spend their energy on these rules and not on the idea. Code is also tied to one language. The two examples do the same thing, they show the word Hi, but they look different.
-->

---
minutes: 2
---

# Practice: which one has this problem?

<SortIt
  :bins="['English', 'Math', 'Code']"
  :items="[
    { text: 'One missing semicolon, and nothing works.', bin: 2, why: 'Real languages have strict syntax rules.' },
    { text: 'Two people read it and do two different things.', bin: 0, why: 'English can be ambiguous.' },
    { text: 'It says what the answer is, but not how to get it.', bin: 1, why: 'Equations do not show the steps.' },
    { text: 'I must rewrite it for another programming language.', bin: 2, why: 'Code is tied to one language.' },
  ]"
/>

<!--
The answers: a missing semicolon that stops everything is a problem of code, because real languages have strict syntax. Two people doing two different things is a problem of English, because it is ambiguous. Saying what the answer is but not how to get it is a problem of math. Rewriting for another language is a problem of code.
-->

---
minutes: 2
---

# Pseudocode is the middle way

<div class="mid"><span>English<small>easy, not exact</small></span><i>+</i><span>Code<small>exact, not easy</small></span><i>=</i><span class="on">Pseudocode<small>easy and exact enough</small></span></div>

- **Structured English** that looks a little like code
- Shows three structures: **sequence**, **selection**, **repetition**
- Keeps the **idea**, drops the strict syntax rules
- **Easier** to write and read than code, **clearer** than English

<div class="callout">Pseudocode is a <b>bridge</b> from the design to the real code.</div>

<style>
.mid { display: flex; justify-content: center; align-items: center; gap: 18px; margin-bottom: 16px; }
.mid span { display: flex; flex-direction: column; align-items: center; min-width: 210px; padding: 8px 18px; font-size: 25px; font-weight: 700; border: 3px solid #3730a3; border-radius: 12px; background: #eef2ff; }
.mid small { font-size: 18px; font-weight: 400; }
.mid i { font-style: normal; font-size: 32px; font-weight: 700; }
.mid .on { border-color: #c2410c; background: #fff7ed; }
</style>

<!--
Pseudocode is a structured subset of English with a style that looks like programming. "Pseudo" means "not real": it looks like code, but no computer runs it.

It is consistent but flexible. It can express three control structures. Sequence means do this, then that. Selection means a choice, with if and else. Repetition means a loop. In the first lecture, repetition was called iteration.

Pseudocode keeps the essence of the computation and leaves out the syntax rules of real languages. It is easier to write and read than real code, it removes the ambiguity of plain English, and it is a bridge between the design of an algorithm and the actual code.
-->

---
minutes: 3
---

# The building blocks of pseudocode

<PseudoConstructs />

<!--
Six buttons show the common forms of pseudocode, each with an everyday example.

Sequence uses simple action words. For input: READ, OBTAIN or GET. For output: PRINT, DISPLAY or SHOW. To compute: COMPUTE, CALCULATE or DETERMINE. To give a first value: SET or INIT. To add one: INCREMENT or BUMP. To subtract one: DECREMENT.

If chooses one of two paths. Case chooses one of many paths, and OTHERS is used when no condition fits. If and Case are both selection.

While, Repeat and For are repetition. While checks the condition first, so it may do nothing at all. Repeat does the steps once and then checks, and it stops when the condition becomes true. For repeats a known number of times.

ENDIF, ENDCASE, ENDWHILE and ENDFOR show where a block ends. The indentation, the space at the start of a line, shows which steps belong together. Pseudocode has no official rules, so books use slightly different words.
-->

---
minutes: 1.5
---

# Practice: which structure is it?

<SortIt
  :bins="['Sequence', 'Selection', 'Repetition']"
  :items="[
    { text: 'GET name, then PRINT name', bin: 0, why: 'Two steps, one after the other.' },
    { text: 'WHILE the bag is not full, add an apple', bin: 2, why: 'The step repeats while the condition is true.' },
    { text: 'IF age is 18 or more THEN print “adult” ELSE print “minor”', bin: 1, why: 'Only one of the two paths happens.' },
    { text: 'REPEAT roll the dice UNTIL you get a six', bin: 2, why: 'You roll again and again until the condition is true.' },
  ]"
/>

<!--
The answers: GET and then PRINT is a sequence. WHILE the bag is not full is repetition. IF, THEN, ELSE is selection, because only one of the two paths happens. REPEAT, UNTIL is repetition.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# Can we draw it instead?

A flowchart is an algorithm as a picture.

<!--
The third part is about flowcharts, which show an algorithm as a drawing.
-->

---
minutes: 2
---

# A flowchart uses four symbols

<svg viewBox="0 0 880 200" role="img" aria-label="Four flowchart symbols. Oval: start or end. Rectangle: action. Diamond: decision, yes or no. Arrow: flow of control.">
  <g stroke-width="4" stroke-linejoin="round"><rect x="20" y="35" width="180" height="70" rx="35" fill="#fff7ed" stroke="#c2410c" /><rect x="240" y="35" width="180" height="70" fill="#eef2ff" stroke="#3730a3" /><path d="M460 70 L560 12 L660 70 L560 128 Z" fill="#eef2ff" stroke="#3730a3" /><path d="M705 70 H838" stroke="#0f172a" stroke-width="6" /></g><path d="M860 70 l-24 -14 v28 z" fill="#0f172a" />
  <g text-anchor="middle" fill="#0f172a"><g style="font-size: 24px; font-weight: 700"><text x="110" y="78">Oval</text><text x="330" y="78">Rectangle</text><text x="560" y="78">Diamond</text><text x="780" y="50">Arrow</text></g><g style="font-size: 22px"><text x="110" y="165">Start or end</text><text x="330" y="165">Action</text><text x="560" y="165">Decision (yes / no)</text><text x="780" y="165">What comes next</text></g></g>
</svg>

- Great for **visual learners**
- Shows the **whole structure** at a glance
- Easy to share with **non-programmers**

<div class="callout">Like a <b>map</b>: tasks to do, forks in the road, and paths between them.</div>

<!--
A flowchart is a visual representation of an algorithm. It uses standard symbols.

An oval marks the start or the end. A rectangle is a process, which means an action. A diamond is a decision: a question with the answer yes or no. An arrow shows the flow of control, which means what comes next.

A flowchart is like a map or a recipe. The ovals are the beginning and the end of the journey. The rectangles are tasks, such as "chop the vegetables". The diamonds are forks in the road, such as "Is the soup thick enough?". The arrows are the paths between them.

Flowcharts are good for visual learners, they show the overall structure at a glance, and they help to talk with people who do not program.
-->

---
minutes: 2.5
---

# Follow the arrows: a phone problem

<PhoneFlow />

<!--
This flowchart helps with one problem: my phone does not charge. It starts in the oval on the left. Each diamond is a question. The answer yes leads to the right, and the answer no leads down to an action.

Question 1: is the cable plugged in? No: plug it in. Question 2: does the outlet work? No: use another outlet. Question 3: does another cable work? No: the phone itself may be broken, so go to a repair shop. Yes: the old cable is the problem, so buy a new cable. Every path ends in the oval called End.

The flowchart is simplified. For example, it does not check again after the cable is plugged in.
-->

---
minutes: 1.5
---

# The same three structures, as pictures

<svg viewBox="0 0 880 345" role="img" aria-label="Three flowcharts. Sequence: step 1, then step 2, then step 3. Selection: a diamond leads to one of two steps, and the paths join again. Repetition: a diamond leads to a step, and an arrow goes back to the diamond. When the answer is no, the loop ends.">
  <g text-anchor="middle" style="font-size: 24px; font-weight: 700"><text x="110" y="24" fill="#3730a3">Sequence</text><text x="400" y="24" fill="#3730a3">Selection</text><text x="720" y="24" fill="#c2410c">Repetition</text></g>
  <g fill="none" stroke="#0f172a" stroke-width="4"><path d="M110 40 V62 M110 112 V142 M110 192 V222 M110 272 V306" /><path d="M400 40 V52 M320 105 H290 V188 M480 105 H510 V188 M290 238 V280 H510 V238 M400 280 V306" /><path d="M700 40 V52 M700 158 V188 M700 238 V268 H590 V105 H606 M780 105 H830 V306" stroke="#c2410c" /></g>
  <g fill="#0f172a"><path d="M110 74 l-9 -15 h18 z M110 154 l-9 -15 h18 z M110 234 l-9 -15 h18 z M110 318 l-9 -15 h18 z M400 62 l-9 -15 h18 z M290 200 l-9 -15 h18 z M510 200 l-9 -15 h18 z M400 318 l-9 -15 h18 z" /><path d="M700 62 l-9 -15 h18 z M700 200 l-9 -15 h18 z M620 105 l-15 -9 v18 z M830 318 l-9 -15 h18 z" fill="#c2410c" /></g>
  <g fill="#fff" stroke="#3730a3" stroke-width="3"><rect x="40" y="74" width="140" height="40" /><rect x="40" y="154" width="140" height="40" /><rect x="40" y="234" width="140" height="40" /><rect x="225" y="200" width="130" height="40" /><rect x="445" y="200" width="130" height="40" /><rect x="635" y="200" width="130" height="40" /></g>
  <g fill="#eef2ff" stroke="#3730a3" stroke-width="3"><path d="M320 105 L400 60 L480 105 L400 150 Z M620 105 L700 60 L780 105 L700 150 Z" /></g><path d="M700 150 V160" stroke="#c2410c" stroke-width="4" />
  <g text-anchor="middle" fill="#0f172a" style="font-size: 20px"><text x="110" y="101">Step 1</text><text x="110" y="181">Step 2</text><text x="110" y="261">Step 3</text><text x="400" y="112">True?</text><text x="700" y="112">True?</text><text x="290" y="227">Step A</text><text x="510" y="227">Step B</text><text x="700" y="227">Step</text><text x="300" y="94">Yes</text><text x="500" y="94">No</text><text x="728" y="180">Yes</text><text x="806" y="94">No</text></g>
</svg>

<div class="callout">See an arrow that goes <b>back</b>? That is a loop.</div>

<style>
.slidev-layout svg { display: block; width: 100%; height: 325px; }
</style>

<!--
The three control structures can be drawn as flowcharts.

Sequence: step 1, step 2 and step 3 follow each other.

Selection: a diamond asks a question. If the answer is yes, step A happens. If it is no, step B happens. Then the two paths join again.

Repetition: a diamond asks a question. If the answer is yes, the step happens, and an arrow goes back to the question. If the answer is no, the loop ends. This is the same as a WHILE loop.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 4</div>

# Three algorithms to run

Now you are the computer: one step at a time.

<!--
The last part shows three complete algorithms in pseudocode: multiply by repeated addition, sequential search, and find the smallest.
-->

---
minutes: 4
---

# Multiply by adding again and again

<AlgoTrace algo="multiply" />

<!--
This algorithm multiplies two numbers and uses only addition. For example, 7 times 3 is 7 + 7 + 7.

First it gets a and b. If one of them is 0, the product is 0. Else it sets count and product to 0. The variable count remembers how many additions are done. While count is less than b, it adds a to product and adds 1 to count. When count reaches b, the loop ends. Then it prints the product and halts, which means stops.

With a = 7 and b = 3, the product becomes 7, 14 and 21. With a = 5 and b = 0, the algorithm goes to the Then part and prints 0.

The algorithm works for whole numbers that are 0 or larger. It has all three structures: sequence, selection with If, and repetition with While.
-->

---
minutes: 1.5
---

# Find a phone number in a list of 1,000

```text
Get values for key, N₁, ..., N₁₀₀₀ and P₁, ..., P₁₀₀₀
Set i to 1 and set Found to No
While Found = No and i < 1001 Do
    If key = Nᵢ Then              # is the key at position i?
        Print Pᵢ, the phone number of person Nᵢ
        Set the value of Found to Yes
    Else                          # the key is not at position i
        Set the value of i to i + 1
End While
If Found = No Then
    Print the message 'That key is not found in the list'
Halt
```

<div class="callout"><b>Sequential search:</b> check every name, one after the other.</div>

<style>
.slidev-layout.slidev-layout pre, .slidev-layout.slidev-layout pre code { font-size: 18px !important; line-height: 1.35 !important; }
.slidev-layout.slidev-layout .callout { margin-top: 4px; padding-top: 6px; padding-bottom: 6px; }
</style>

<!--
This is sequential search. It looks for one person in a list of 1,000 names and prints the phone number.

The key is the name that we look for. N₁ to N₁₀₀₀ are the names, and P₁ to P₁₀₀₀ are the phone numbers. Nᵢ, read "N sub i", means the name at position i, and Pᵢ is the phone number of the same person.

i starts at 1 and Found starts at No. The loop repeats while the key is not found and i is less than 1001, so there are still names to check. If the key is the name at position i, the algorithm prints the number and sets Found to Yes. Else it goes to the next position. After the loop, if Found is still No, it prints a message.

The text after the # sign is a comment: a note for people. It is not a step.
-->

---
minutes: 3
---

# Try it: search a list of 5 people

<AlgoTrace algo="search" />

<!--
This is the same algorithm with 5 people, so the loop condition is i < 6 and not i < 1001. The names and numbers are invented.

For the key Maya, the algorithm checks Ana, Ben and then Maya. It finds her at position 3, prints 555-0103, and sets Found to Yes. The loop ends without checking Omar and Li.

For the key Zoe, it checks all five names. Then i is 6, so the loop ends. Found is still No, so it prints "That key is not found in the list".

The second part of the condition, i < 6, is important. Without it, the search for Zoe would continue after the end of the list.
-->

---
minutes: 3.5
---

# Find the smallest number in a list

<AlgoTrace algo="smallest" />

<!--
This algorithm finds the smallest number in a list, and its position.

n is the size of the list, and A1 to An are the numbers. At the start, the first number is the smallest so far, its location is 1, and i is 2. While i is less than or equal to n, the algorithm compares Ai with the smallest. If Ai is smaller, we found something smaller: it remembers the new value and where it was found. Then it goes to the next position.

For 7, 4, 9, 2, the smallest changes from 7 to 4 and then to 2. The result is 2 at position 4. For 3, 8, 5, 6, the smallest never changes, and the result is 3 at position 1.

The condition is i ≤ n, and not i < n. With i < n, the loop would stop before it checks the last number. For 7, 4, 9, 2 the result would be 4, which is wrong.
-->

---
minutes: 1
---

# Quick check: how many times?

<div class="cols center">
<div>

We multiply by repeated addition with **a = 6** and **b = 4**.

**How many times does the loop repeat?**

</div>
<div>

<Quiz
  :options="['4 times', '6 times', '24 times']"
  :answer="0"
  explain="The loop repeats while count < b, so count goes 0, 1, 2, 3."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is A. The loop repeats while count is less than b, and b is 4. It runs with count equal to 0, 1, 2 and 3, which is 4 times. Each time it adds 6, so the product is 6, 12, 18 and 24.

24 is the result, and not the number of repetitions.
-->

---
minutes: 1
---

# Four things to remember from today

- Writing an algorithm helps you **understand** the problem
- **English** is ambiguous, **math** hides the steps, **code** has strict rules
- **Pseudocode** and **flowcharts** are in the middle
- Every algorithm today used **sequence, selection and repetition**

<!--
Four ideas summarize the lecture. Writing an idea as an algorithm leads to a deeper understanding. English is ambiguous, mathematical equations do not show the steps, and real code has strict syntax rules. Pseudocode and flowcharts are clear without these details. The three algorithms, multiply, sequential search and find the smallest, all use sequence, selection and repetition.
-->

---
hide: true
minutes: 0
---

# How writing algorithms connects to CS2023

| In this lecture | CS2023 knowledge unit |
| --- | --- |
| What algorithms are for | SDF-Algorithms 1 (CS Core) |
| Sequential search | SDF-Algorithms 2 (CS Core) |
| Variables that change step by step | SDF-Fundamentals 1, 2 (CS Core) |
| Assignment, selection, loops, input and output | SDF-Fundamentals 3 (CS Core) |

- **Dispositions:** meticulous, persistent (SDF)

<p class="small">Numbers are topic numbers. Checked against the CS2023 Body of Knowledge (csed.acm.org). Introductory coverage; not full CS Core treatment.</p>

<style>
.slidev-layout.slidev-layout table { font-size: 20px; }
.slidev-layout.slidev-layout .small { font-size: 18px; }
</style>

<!--
How this lecture maps to Computer Science Curricula 2023 (CS2023), checked against the Body of Knowledge published at csed.acm.org.

SDF-Algorithms, topic 1, is the concept of algorithm, and topic 2 is common algorithms such as searching. SDF-Fundamentals, topic 1, is basic concepts such as variables, topic 2 is state and flow of control, and topic 3 is assignment, conditional and iterative statements and basic input and output.

CS2023 does not name pseudocode or flowcharts as topics. They are used here as tools to teach these topics. The coverage is introductory and does not complete any CS Core unit.
-->

---
minutes: 0.5
---

# Next time: more of Chapter 4

<div class="cols">
<div class="card blue">

### Next time

- **Chapter 4** continues
- More about **algorithms**

</div>
<div class="card orange">

### Try it at home

- Change “find the smallest” so that it finds the **largest**
- Draw a flowchart for your **morning**

</div>
</div>

<Credit />

<!--
The next lecture continues with Chapter 4.

Answer to the first optional exercise: change the comparison to "If Ai > largest", and rename the variable smallest to largest everywhere. Everything else stays the same.

For the second exercise, a morning flowchart could start with "Wake up", then ask "Is it a school day?". Yes leads to "Get dressed", and no leads to "Sleep more".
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
