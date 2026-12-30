---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1500 – High-Level Programming Languages
info: |
  Nobody writes a phone app in 0s and 1s. You will see why people invented
  high-level languages, how a compiler translates them, and how the same
  algorithm looks in Fortran, COBOL, Pascal, C, Java and Python.
layout: cover
minutes: 0.5
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1500</div>

# High-level programming <span class="hl">languages</span>

<p class="cover-course">Introduction to Computer Science</p>

<div class="cover-topics">
  <span>Compilers</span>
  <span>Paradigms</span>
  <span>Euclid’s algorithm</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <circle cx="160" cy="160" r="62" fill="#0f172a" /><text x="160" y="153" text-anchor="middle" style="font-size: 23px; font-weight: 700; fill: #fff">One</text><text x="160" y="181" text-anchor="middle" style="font-size: 23px; font-weight: 700; fill: #fff">idea</text>
    <path d="M112 116 L92 84 M208 116 L228 84 M112 204 L92 236 M208 204 L228 236" stroke="#0f172a" stroke-width="5" />
    <rect x="14" y="26" width="130" height="58" rx="14" fill="#eef2ff" stroke="#3730a3" stroke-width="5" /><text x="79" y="64" text-anchor="middle" class="cover-art-obj" style="font-size: 25px">Python</text>
    <rect x="176" y="26" width="130" height="58" rx="14" fill="#fff7ed" stroke="#c2410c" stroke-width="5" /><text x="241" y="64" text-anchor="middle" class="cover-art-obj" style="font-size: 25px">Java</text>
    <rect x="14" y="236" width="130" height="58" rx="14" fill="#fff7ed" stroke="#c2410c" stroke-width="5" /><text x="79" y="274" text-anchor="middle" class="cover-art-obj" style="font-size: 25px">COBOL</text>
    <rect x="176" y="236" width="130" height="58" rx="14" fill="#eef2ff" stroke="#3730a3" stroke-width="5" /><text x="241" y="274" text-anchor="middle" class="cover-art-obj" style="font-size: 25px">C</text>
  </svg>
</div>
</div>

<!--
This lecture is about high-level programming languages: why people invented them, how they are translated, and how they shape the way we think about a problem.

The drawing shows one idea in the middle and four languages around it: Python, Java, COBOL and C. The same algorithm can be written in all of them.

CS2023 areas: Foundations of Programming Languages (FPL) and Software Development Fundamentals (SDF).
-->

---
minutes: 1
---

# Today you will learn to do four things

<div class="card">

- **Explain** what high-level languages improve <span class="tag">FPL</span>
- **Follow** a program from source code to result <span class="tag">FPL</span>
- **Compare** five ways to think about a program <span class="tag">FPL</span>
- **Trace** one algorithm in different forms <span class="tag">SDF</span>

</div>

<div class="callout">You will <b>read</b> code in seven languages. You do not have to write any.</div>

<!--
There are four goals: explain what high-level languages improve, follow a program from source code to its result, compare five ways to think about a program, and trace one algorithm in different forms.

The seven languages are Fortran, COBOL, Pascal, C, Java, Python and Prolog. The details of each language are not important here. What matters is what they have in common.

FPL is the CS2023 code for Foundations of Programming Languages. SDF is the code for Software Development Fundamentals.
-->

---
minutes: 1.5
---

# Warm-up: how much work is one line?

<div class="cols center">
<div>

A high-level language says:

**total = price + tax**

**How many assembly instructions does it need?**

</div>
<div>

<Quiz
  :options="['1', '3', '10']"
  :answer="1"
  explain="LOAD PRICE, ADD TAX, STORE TOTAL."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is B, three instructions: LOAD PRICE, ADD TAX, STORE TOTAL. The assembly version also needs three .DATA lines for PRICE, TAX and TOTAL.

A short review of the last lectures: the assembler translates each assembly instruction into one machine instruction, and the loader puts the program in memory.
-->

---
minutes: 1
---

# Predict first: which one is longer?

<div class="cols center">
<div>

The **same algorithm**, written in two languages:

- **Python**, from 1991
- **COBOL**, from 1959

**Which program is longer?**

</div>
<div>

<Quiz
  :options="['Both are about the same', 'Python needs more lines', 'COBOL needs far more lines']"
  :answer="2"
  explain="Python needs 4 lines, and COBOL needs about 26."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is C. The Python version later in this lecture has 4 lines. The COBOL version has about 26. Both do the same job, although the COBOL program also asks the user for the numbers and prints the result.

COBOL was made for business. Its designers wanted programs that read almost like English, so it uses many words.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# Why do we need another language?

Assembly was a big step. It was not enough.

<!--
The first part explains the problems of assembly language, the goals of high-level languages, and the price we pay for them.
-->

---
minutes: 2
---

# What is wrong with assembly?

| Problem | It is like … |
| --- | --- |
| **Too close to the hardware**: you move all data yourself | driving without power steering |
| **Microscopic view**: many tiny steps | painting a wall through a magnifying glass |
| **Machine specific**: other processors cannot run it | a dialect that only locals understand |
| **Far from natural language**: you cannot say “sort this list” | spelling every word, letter by letter |

<div class="callout">Assembly is better than 0s and 1s, but it is not a perfect solution.</div>

<!--
Assembly language improves on machine language, but it is not a perfect solution. It has four problems.

First, it is too close to the hardware. The programmer manages every movement of data between memory cells and registers. It is like driving a car without power steering.

Second, it gives a microscopic view of the task. Even a simple loop can take six or seven instructions, which is tedious. It is like painting a large wall while looking through a magnifying glass: every dot is visible, but not the whole picture.

Third, it is machine specific. A program for an Intel processor does not run on an ARM processor. We say that it is not portable.

Fourth, it is far from natural language. It is not possible to say "sort this list" or "print the names". Each small step must be described. The language is not abstract enough.
-->

---
minutes: 2.5
---

# High-level languages let us think big

<div class="cols">
<div class="card blue">

### In assembly

- **Addresses** and registers
- LOAD B, ADD C, STORE A
- One kind of processor
- Looks like the machine

</div>
<div class="card orange">

### In a high-level language

- **Variables**: boxes with names
- **a = b + c**
- **Portable**: many machines
- Looks like English and math

</div>
</div>

<div class="callout">They also bring <b>ready tools</b>: text for writers, tables for scientists, pictures for designers.</div>

<!--
High-level languages have five goals.

First, the programmer does not need to manage data in memory. Addresses become variables, which are like boxes with names.

Second, the programmer gets a macroscopic view of the task. "Add B and C" is one step. It is like building with large ready-made pieces instead of one small brick at a time.

Third, programs are portable. They can move from one machine to another with little or no change, like a recipe that works in every kitchen.

Fourth, the statements are closer to natural language and to mathematical notation, for example: if x is greater than y.

Fifth, the language offers tools for a problem or a field. They are called problem-oriented or domain-oriented primitives. Examples are strings for text, matrices for science, and graphics for design.
-->

---
minutes: 1.5
---

# Practice: assembly or high-level?

<SortIt
  :bins="['Assembly', 'High-level language']"
  :items="[
    { text: 'You decide what goes into register R.', bin: 0, why: 'High-level languages hide the registers.' },
    { text: 'The same program works on a Mac and on a PC.', bin: 1, why: 'High-level programs are portable.' },
    { text: 'One line often does the work of many instructions.', bin: 1, why: 'You see the big picture, not every small step.' },
  ]"
/>

<!--
Deciding what goes into a register is part of assembly language. High-level languages hide registers. A program that works on a Mac and on a PC is portable, which is typical for high-level languages. One line that does the work of many instructions is also typical for high-level languages.
-->

---
minutes: 1.5
---

# Nothing comes without a cost

- The processor understands **only** machine language
- So high-level **source code** must be **translated**
- This is much **harder** than translating assembly
- There are **hundreds** of languages, each with its own style
- “Write once, run anywhere” is **hard** to achieve

<div class="callout">Assembly to bits: word by word. High-level to bits: like translating a <b>poem</b>.</div>

<!--
High-level languages have a price. The text that a programmer writes is called source code. Source code is not machine language, so the computer cannot understand it until it is translated.

High-level languages are much more complex than assembly, and they are more difficult to translate. An assembler replaces each instruction with bits, almost word by word. A compiler must understand whole sentences and find good instructions for them, like a person who translates a poem.

There is a wide variety of languages, with different features, idioms, cultures and metaphors. Python uses indentation to show blocks, C uses curly braces, and Lisp uses many parentheses.

Platform independence is also difficult to achieve. Different machines and different operating systems can make the same program behave differently.
-->

---
minutes: 3.5
---

# From your code to the result

<CompilePipeline />

<!--
The activity shows the whole way from a high-level program to its result. The square boxes are forms of the program, and the round boxes are tools that work on it.

The first row: your program is the source program, for example total = price + tax. The compiler translates it into assembly language or other low-level code: LOAD PRICE, ADD TAX, STORE TOTAL. The assembler translates this into object code in machine language.

The second row: the linker joins the object code with library code, which is ready-made code by other people, for example the code that prints on the screen. The result is the complete object code. The loader copies it into memory. Then the hardware executes it, and the result appears. With a price of 20 and a tax of 2, the result is 22.

The addresses in the object code box are examples: PRICE is at 12, TAX at 13 and TOTAL at 14.

Two of these tools are known from the last lecture: the assembler and the loader. The compiler and the linker are new.
-->

---
minutes: 1.5
---

# Java takes a different road

<div class="flow">
<div class="step"><b>Hello.java</b><span>Source code</span></div><i>→</i>
<div class="step orange"><b>javac</b><span>Compiler</span></div><i>→</i>
<div class="step"><b>Hello.class</b><span>Bytecode</span></div><i>→</i>
<div class="step orange"><b>JVM</b><span>On each computer</span></div>
</div>

- **Bytecode** is not for one real processor. It is the same everywhere
- The **Java Virtual Machine** (JVM) loads it and links it
- It translates bytecode to machine language **while the program runs**

<div class="callout">Every computer with a JVM can run the same file.</div>

<style>
.flow { display: flex; align-items: center; justify-content: space-between; margin-bottom: 18px; }
.flow i { font-style: normal; font-size: 30px; font-weight: 700; }
.step { display: flex; flex-direction: column; align-items: center; width: 188px; padding: 8px 0; border: 3px solid var(--c-accent); border-radius: 8px; background: #fff; }
.step b { font-size: 22px; }
.step span { font-size: 18px; }
.step.orange { border-color: var(--c-accent-2); border-radius: 30px; background: var(--c-accent-2-soft); }
</style>

<!--
The drawing shows four boxes from left to right: Hello.java is the source code, javac is the compiler, Hello.class is the bytecode, and the JVM runs it on each computer.

Java is a little different from the way on the last slide. Its compiler, javac, does not produce machine language for one processor. It produces bytecode, an intermediate language that is the same on every machine. It is saved in files that end with .class.

The Java Virtual Machine, JVM, is a program on each computer. It loads the .class files, links them, and runs them. While the program runs, the JVM translates the busy parts of the bytecode into machine language. This is called Just-In-Time compilation, or JIT.

So the JVM does the jobs of the linker, the loader and the last translation. This makes Java programs very portable.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# Different ways to think

A language also shapes how you see a problem.

<!--
The second part is about programming paradigms: five different ways to think about a program.
-->

---
minutes: 2
---

# A paradigm is a way of thinking

Three people clean the same messy room. One sorts things by **size**, one by **color**, one by **purpose**. Same problem, different **paradigms**.

A **programming paradigm** is a way of thinking about programs. It guides how we:

- organize the **instructions**
- store the **data**
- think about the **solution**

<div class="callout">No paradigm is always the best. Choose the right tool for the problem.</div>

<!--
The word paradigm means "a way of looking at something". Changing the paradigm means changing how you approach a problem. Three people can clean the same messy room in three ways: by size, by color, or by purpose. The problem is the same, but the thinking is different.

A programming paradigm is a way of thinking about programming: a model, a pattern or a philosophy for writing code. It determines how we structure instructions, represent data, and reason about solutions.

A paradigm affects the design of a program, how easy it is to read, how efficient it is, and how we solve problems. Each paradigm offers different tools for different types of problems. A hammer is good for a nail but not for a screw. No paradigm is automatically the fastest or the best.
-->

---
minutes: 4.5
---

# Five paradigms, five ways to think

<ParadigmExplorer />

<!--
Historically, languages were developed within programming paradigms. The activity shows five of them.

Imperative: a program is a sequence of commands that change the state of the machine. In C, count = count + 1 changes the value of the variable count. It is like giving directions, step by step.

Structured: the code is organized with blocks, loops and functions. In C, a for loop repeats a task cleanly. The example prints the numbers from 0 to 9. The three basic structures are sequence, selection and iteration.

Object-oriented: a program is a collection of objects that work together. Each object has data and behavior. In Java, Car is a class, and myCar is an object that can drive. Encapsulation means that an object keeps its data and its actions together and protects its data.

Functional: a program is made of mathematical functions that turn an input into an output. The Python example makes a new list in which every number is doubled. The old list does not change. A pure function always gives the same output for the same input, and it has no side effects.

Logic: a program is a set of facts and rules, and the computer draws conclusions. The Prolog example says that Alex is a parent of Bob, and Bob is a parent of Carl. The rules say that X is an ancestor of Y if X is a parent of Y, or if X is a parent of some Z who is an ancestor of Y. So Alex is an ancestor of Carl.
-->

---
minutes: 1
---

# One language, one paradigm?

<div class="cols center">
<div>

Java is famous for **objects**. It also has loops, commands and functions.

**How many paradigms can you use in Java?**

</div>
<div>

<Quiz
  :options="['Only one: object-oriented', 'Several']"
  :answer="1"
  explain="Many languages mix paradigms. A language is not a paradigm."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is B. Java supports several styles. It is imperative, because assignments change variables. It is structured, because it has loops, conditions and methods. It is object-oriented, because it has classes and objects. It also has functional features, such as lambda expressions and streams.

So a programming language and a programming paradigm are not the same thing. The languages on the last slide are only examples. Most of them support more than one paradigm.
-->

---
minutes: 2
---

# Practice: which paradigm is it?

<SortIt
  :bins="['Imperative', 'Object-oriented', 'Functional', 'Logic']"
  :items="[
    { text: 'Add 1 to count. Then print count.', bin: 0, why: 'These are commands that change a value, step by step.' },
    { text: 'Here are facts and rules. Who are the cousins of Ana?', bin: 3, why: 'You describe what is true, and the computer finds the answer.' },
    { text: 'A Student has a name and grades, and can enroll in a class.', bin: 1, why: 'Data and actions live together in one object.' },
    { text: 'Give me 5, and I return 25. Nothing else changes.', bin: 2, why: 'The same input always gives the same output.' },
  ]"
/>

<!--
"Add 1 to count, then print count" is imperative, because it is a list of commands that change a value.

"Here are facts and rules. Who are the cousins of Ana?" is logic programming. The program describes what is true, and the computer finds the answer.

"A Student has a name and grades, and can enroll in a class" is object-oriented. The data and the actions belong together.

"Give me 5, and I return 25" is functional. The function squares a number and changes nothing else.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# One algorithm, many languages

gcd(48, 18) = 6: the biggest number that divides both.

<!--
The third part looks at one very old algorithm, Euclid’s algorithm, in several forms and languages.

The greatest common divisor, gcd, of two numbers is the biggest number that divides both without a remainder. For example, 48 and 18 can both be divided by 1, 2, 3 and 6. The biggest is 6. A practical question: two ribbons are 48 cm and 18 cm long. What is the longest piece that cuts both ribbons with nothing left over? The answer is 6 cm.
-->

---
minutes: 3
---

# Euclid 1: keep subtracting

<GcdTrace mode="sub" />

<div class="para"><b>Imperative:</b> commands change a and b. <b>Structured:</b> a clean while and if, no jumps.</div>

<style>
.para { margin-top: 12px; padding: 7px 18px; font-size: 20px; border: 2px dashed #64748b; border-radius: 10px; background: #fff; }
</style>

<!--
Euclid was a Greek mathematician who lived about 2,300 years ago. His method uses repeated subtraction: subtract the smaller number from the larger one. When the two numbers become equal, that value is the gcd.

With 48 and 18: 48 – 18 is 30, 30 – 18 is 12, 18 – 12 is 6, and 12 – 6 is 6. Now both numbers are 6, so the gcd is 6. That is 4 subtractions. With 20 and 8: 12 and 8, 4 and 8, 4 and 4, so the gcd is 4 after 3 subtractions.

The primary paradigm is imperative. Each line is a direct command that changes the state of the machine: subtract, assign, compare, repeat. The secondary paradigm is structured. The program uses a while loop and an if/else block. There are no jumps, so the flow is clean and well organized.
-->

---
minutes: 2.5
---

# Euclid 2: one division, many steps

<GcdTrace mode="mod" />

<div class="para"><b>a mod b</b> is the remainder of a ÷ b. It replaces many subtractions with one step.</div>

<style>
.para { margin-top: 12px; padding: 7px 18px; font-size: 20px; border: 2px dashed #64748b; border-radius: 10px; background: #fff; }
</style>

<!--
The second version replaces repeated subtraction with the remainder operation, mod. a mod b is the remainder after dividing a by b. This is the same as many subtractions in one step.

With 48 and 18: 48 mod 18 is 12. Then 18 mod 12 is 6. Then 12 mod 6 is 0. b is 0, so the gcd is 6. That is 3 divisions instead of 4 subtractions. For very different numbers, such as 1,000,000 and 3, the difference is enormous.

The variable t keeps the old value of b for a moment, because b gets a new value before a does.

This version is also imperative and structured: a loop changes the variables until b is 0.
-->

---
minutes: 2.5
---

# Euclid 3: a function that calls itself

<GcdTrace mode="rec" />

<div class="para"><b>Functional:</b> no loop, and no variable changes. This is <b>recursion</b>.</div>

<style>
.para { margin-top: 12px; padding: 7px 18px; font-size: 20px; border: 2px dashed #64748b; border-radius: 10px; background: #fff; }
</style>

<!--
The third version has no loop. If b is 0, the answer is a. Otherwise the answer is the same as the gcd of b and a mod b, which is an easier question. A function that calls itself is called recursive.

With 48 and 18: gcd(48, 18) is the same as gcd(18, 12), which is the same as gcd(12, 6), which is the same as gcd(6, 0). b is 0, so the answer is 6, and it goes back through every call.

This version is functional. It expresses the mathematical definition of the gcd directly. It uses recursion instead of loops, no variable changes, and each call returns a new value. The same input always gives the same output, without side effects.

It also has some imperative and structured features. There is still an if/else and an order of evaluation, and the logic is clearly organized without jumps.
-->

---
minutes: 5
---

# Euclid’s algorithm in five languages

<CodeTabs set="gcd" />

<!--
The same algorithm appears in Fortran, COBOL, Pascal, C and Python. The orange lines do the same step in each language: they calculate the remainder.

Fortran (1957) was made for science and engineering. It has a ready-made mod function. "do while" and "enddo" mark the loop.

COBOL (1959) was made for business. It represents early structured, procedural and imperative programming. The program has divisions for its name, its data and its steps. PIC 9(10) means a number with up to 10 digits. If A is smaller than B, the program swaps them. PERFORM UNTIL is the loop, and DIVIDE … REMAINDER calculates the remainder.

Pascal (1970) was made for teaching. "begin" and "end" mark the blocks, and := assigns a value.

C (1972) was made for writing operating systems. The first version is a very short loop. The % sign means remainder, and u %= v replaces u with u mod v. In the end, one of the two numbers is 0, so u + v is the answer. The second version uses recursion. The question mark means: if v is not 0, take the first value, otherwise the second one.

Python (1991) changes two values in one line, so it does not need the variable t. The spaces at the start of the lines show what belongs to the loop.
-->

---
minutes: 2
---

# A new job: is it a palindrome?

A **palindrome** reads the same forward and backward.

<PaliLab />

<!--
A palindrome is a word that reads the same forward and backward. The method compares the first letter with the last letter, then the second with the second to last, and so on toward the middle. One different pair is enough to stop.

LEVEL: L and L match, E and E match, and the V in the middle has no partner, so it is a palindrome. NOON: N and N match, O and O match, so it is a palindrome. HELLO: H and O are different, so it is not. BANANA: B and A are different, so it is not.
-->

---
minutes: 3.5
---

# Three languages, three ways to think

<CodeTabs set="pali" />

<!--
The orange lines do the comparison in each version.

The Java version uses recursion. A word with one letter or no letters is always a palindrome. If the first and the last letter are different, the answer is false. Otherwise, the program cuts off both ends and asks the same question about the middle.

The C version uses a loop. It walks from both ends to the middle. If one pair is different, it returns 0, which means no. If all pairs match, it returns 1, which means yes.

The Python version has only two lines. s[::-1] is the word backward. The program compares the word with its reverse. This is easy to read, although Python does the detailed work in the background.

All three are correct. The shortest program is not always the easiest one to understand for everybody.
-->

---
minutes: 1
---

# Four ideas to take home

- High-level languages let us think about the **problem**, not the hardware
- A **compiler** translates, a **linker** joins, a **loader** starts
- A **paradigm** is a way of thinking about programs
- One **algorithm** can be written in many languages

<!--
Four ideas summarize the lecture. High-level languages hide the hardware, so people can think about the problem. A compiler translates the source code, a linker joins it with library code, and a loader puts it in memory and starts it. A paradigm is a way of thinking about programs, and many languages support several paradigms. An algorithm does not depend on a language: Euclid’s idea is much older than every computer.
-->

---
hide: true
minutes: 0
---

# How languages connect to CS2023

| In this lecture | CS2023 knowledge unit |
| --- | --- |
| Compiler, bytecode, virtual machine; linking, loading | FPL-Translation 1, 2, 7, 8 (CS Core) |
| Objects with data and behavior; classes | FPL-OOP 2a, 3 (CS Core) |
| Functions without side effects; recursion or loops | FPL-Functional 2a, 2c (CS Core) |
| Facts and goals in Prolog | FPL-Logic 4 (KA Core) |
| State changes, if and while, recursion | SDF-Fundamentals 2, 3, 8 (CS Core) |

- **Dispositions:** meticulous, persistent

<p class="small">Numbers are topic numbers. Checked against the CS2023 Body of Knowledge (csed.acm.org). Introductory coverage; not full CS Core or KA Core treatment.</p>

<style>
.slidev-layout.slidev-layout table { font-size: 20px; }
.slidev-layout.slidev-layout .small { font-size: 18px; }
</style>

<!--
How this lecture maps to Computer Science Curricula 2023 (CS2023), checked against the Body of Knowledge published at csed.acm.org.

FPL-Translation: topic 1 is execution models such as compiler and JIT, topic 2 is intermediate code such as bytecode, topic 7 is execution within a virtual machine, and topic 8 is the language translation pipeline with linking and loading. FPL-OOP: topic 2a is decomposition into objects with state and behavior, and topic 3 is the definition of classes. FPL-Functional: topic 2 is effect-free programming, including recursion instead of loops. FPL-Logic, topic 4, includes facts and goals. SDF-Fundamentals: topic 2 is how imperative programs work, topic 3 is basic constructs, and topic 8 is recursion.

The coverage is introductory and does not complete any CS2023 unit.
-->

---
minutes: 0.5
---

# Next time: operating systems

<div class="cols">
<div class="card blue">

### Coming up

**Operating systems**: the software that manages the whole computer.

</div>
<div class="card orange">

### Try this at home

Find **gcd(84, 36)** with version 2. Write down a and b after each step.

</div>
</div>

<Credit />

<!--
The next lecture is about operating systems.

The take-home exercise: 84 mod 36 is 12, so a is 36 and b is 12. Then 36 mod 12 is 0, so a is 12 and b is 0. The gcd is 12.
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
