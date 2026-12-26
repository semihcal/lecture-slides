---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1500 – From Machine Language to Assembly Language
info: |
  A processor only reads 0s and 1s, but nobody wants to write them. You will
  turn a real binary program into words, step by step. Then you will read, run
  and write your own assembly language.
layout: cover
minutes: 0.5
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1500</div>

# From machine language to <span class="hl">assembly</span>

<p class="cover-course">Introduction to Computer Science</p>

<div class="cover-topics">
  <span>Binary and hex</span>
  <span>Mnemonics</span>
  <span>Labels</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <rect x="20" y="24" width="280" height="68" rx="14" fill="#fff" stroke="#0f172a" stroke-width="5" /><text x="160" y="68" text-anchor="middle" class="cover-art-obj" style="font-size: 27px">0011 0000 1101</text>
    <path d="M160 98 V122 M150 114 L160 126 L170 114" fill="none" stroke="#0f172a" stroke-width="5" />
    <rect x="20" y="132" width="280" height="68" rx="14" fill="#eef2ff" stroke="#3730a3" stroke-width="5" /><text x="160" y="176" text-anchor="middle" class="cover-art-obj" style="font-size: 32px">ADD 13</text>
    <path d="M160 206 V230 M150 222 L160 234 L170 222" fill="none" stroke="#0f172a" stroke-width="5" />
    <rect x="20" y="240" width="280" height="68" rx="14" fill="#fff7ed" stroke="#c2410c" stroke-width="5" /><text x="160" y="285" text-anchor="middle" class="cover-art-obj" style="font-size: 34px">ADD B</text>
  </svg>
</div>
</div>

<!--
This lecture shows how programming moved from 0s and 1s to words that people can read. One program is followed all the way: from binary to hex, to instruction names, to labels, and finally to Java.

The drawing shows one instruction three times: first as bits, then as ADD 13, and then as ADD B. The meaning is the same each time, but it gets easier to read. The bits on the cover are shortened to fit.

CS2023 area: Architecture and Organization (AR).
-->

---
minutes: 1
---

# Today you will learn to do four things

<div class="card">

- **Decode** a binary instruction with the help of hex <span class="tag">AR</span>
- **Explain** what an assembler does and why we need it <span class="tag">AR</span>
- **Trace** an assembly program step by step <span class="tag">AR</span>
- **Write** a few lines of assembly language <span class="tag">AR</span>

</div>

<div class="callout">You have already seen LOAD, ADD and STORE. Today you get <b>all 16</b>.</div>

<!--
There are four goals: decode a binary instruction with the help of hex, explain what an assembler does, trace an assembly program step by step, and write a few lines of assembly language.

AR is the CS2023 code for Architecture and Organization.
-->

---
minutes: 1
---

# Warm-up: who knows what comes next?

<div class="cols center">
<div>

A program runs inside the processor.

**Which part holds the address of the next instruction?**

</div>
<div>

<Quiz
  :options="['IR, the instruction register', 'PC, the program counter', 'ALU, the calculator']"
  :answer="1"
  explain="The PC points to the next instruction. The IR holds the current one."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is B. The program counter, PC, holds the address of the next instruction. The instruction register, IR, holds the instruction that is running now. The ALU calculates and compares.

Normally the PC grows by 1 after each instruction. A jump puts a different address into the PC. Both ideas are used in every program today.
-->

---
minutes: 1.5
---

# Predict first: one wrong hole in a card

<div class="cols center">
<div>

An early program is a pattern of holes. Each hole is a bit.

You punch **0001** instead of **0011**.

**What happens?**

</div>
<div>

<Quiz
  :options="['The computer fixes it', 'You see an error message', 'It does something else']"
  :answer="2"
  explain="0011 means ADD, but 0001 means STORE. The computer simply obeys."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is C. On our machine, 0011 is the code for ADD, and 0001 is the code for STORE. One missing hole changes the instruction. The computer does not know what the programmer wanted, so it stores a value and does not add anything.

This is why programming with 0s and 1s was so difficult, and why people looked for a better way.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# How did people program with numbers?

The first programmers spoke the computer’s language.

<!--
The first part looks at the early days of programming and at the complete instruction set of our machine.
-->

---
minutes: 2.5
---

# Early programs were holes in cards

<div class="cols wide-left">
<div>

How it worked:

1. Write instructions and data in **binary**
2. **Punch** the bits into cards or paper tape
3. **Load** the cards into memory

Why it was hard:

- Even tiny programs had **mistakes**
- Mistakes were hard to **find and fix**
- A change meant **punching again**

</div>
<div>

<img src="/card.jpg" alt="One punched card with many small rectangular holes. Its red background shows through the holes." />
<img src="/deck.jpg" class="second" alt="A thick stack of punched cards held by a rubber band, with handwritten names on the top edge." />

<p class="cred">Photos: Arnold Reinhold, <a href="https://commons.wikimedia.org/wiki/File:IBM1130CopyCard.agr.jpg" target="_blank">card</a> (<a href="https://creativecommons.org/licenses/by-sa/2.5/" target="_blank">CC BY-SA 2.5</a>), <a href="https://commons.wikimedia.org/wiki/File:Punched_card_program_deck.agr.jpg" target="_blank">deck</a> (<a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank">CC BY-SA 3.0</a>)</p>

</div>
</div>

<style>
.cred { margin: 6px 0 0 !important; font-size: 18px !important; line-height: 1.3 !important; }
img { width: 100%; border-radius: 10px; }
img.second { height: 170px; margin-top: 8px; object-fit: cover; object-position: 50% 40%; }
.slidev-layout.slidev-layout li { margin: 2px 0; }
</style>

<!--
For the first programmable computers, programmers had to convert instructions and data into binary, 0s and 1s. The binary codes became readable for the machine when holes were punched into cards or paper tape. Then the punched cards or tape were loaded into the memory of the computer.

This was difficult. Writing even a tiny program was error-prone. It was hard to correct a mistake or to make a change. Adding or changing an instruction meant punching new cards or a new tape.

The first photo shows one card from an IBM 1130 computer. It holds a complete small program in binary, which copies other cards. The second photo shows a whole program from about 1969: a stack of cards with a rubber band around it. The handwriting on the edge shows where each part of the program starts.
-->

---
minutes: 2
---

# Words are easier than numbers

<div class="cols">
<div class="card blue">

### Numeric: for the machine

- Instructions and memory cells are **numbers**
- **3** means ADD, and **14** is a memory cell
- Hard to read and remember

</div>
<div class="card orange">

### Symbolic: for people

- Instructions and memory cells are **words**
- **ADD** instead of 3, and **SUM** instead of 14
- Easier to understand and change

</div>
</div>

<div class="callout">Your phone does the same: you tap <b>Mom</b>, not her number.</div>

<!--
In the 1950s, software made an important step forward. Before that, everything was numeric, which is good for the machine. An instruction such as ADD was the number 3, and a place in memory was a number such as 14. Such programs are hard to read and remember.

A symbolic name is good for people. It uses a word or a label for an instruction or a memory cell: ADD instead of 3, and SUM instead of 14. This is easier to understand and to modify.

A contact list works the same way. The phone network needs a number, but a person looks for a name. The phone translates the name into the number.
-->

---
minutes: 2
---

# Review: the machine that runs our code

<VonNeumann />

<!--
This is the von Neumann machine from an earlier lecture. Each part can be clicked to show a short explanation.

The program counter, PC, holds the address of the next instruction. This address goes to the memory address register, MAR. The instruction comes from RAM into the memory data register, MDR, and then moves into the instruction register, IR.

The decoder, which is part of the control unit, examines the instruction and tells the other parts what to do. The general-purpose registers hold the values that the processor uses now. The ALU adds, subtracts and compares, and its result can go back into a register or to memory.

The ALU also sets flags, which remember if the last result was positive, zero or negative. A conditional jump uses them. The next instruction circuit normally moves the PC to the following instruction, but a jump puts another address into it. The system bus connects the parts. Then everything repeats: fetch, decode, execute.

The programs in this lecture use a simpler version with one register, called R, and three flags for comparisons: GT, EQ and LT.
-->

---
minutes: 3
---

# Our machine knows only 16 instructions

<InstructionSet />

<!--
This is the complete instruction set of the machine in this course. Every instruction has a name and a 4-bit code. Four bits give 16 codes, from 0000 to 1111. X stands for the address of a memory cell, and R is the register.

0000 LOAD X copies cell X into R. 0001 STORE X copies R into cell X. 0010 CLEAR X puts 0 into cell X. 0011 ADD X adds cell X to R. 0100 INCREMENT X adds 1 to cell X. 0101 SUBTRACT X subtracts cell X from R. 0110 DECREMENT X subtracts 1 from cell X.

0111 COMPARE X compares cell X with R and sets three flags: GT, EQ and LT.

1000 JUMP X always continues at address X. 1001 JUMPGT X jumps only if GT is 1. 1010 JUMPEQ X jumps only if EQ is 1. 1011 JUMPLT X jumps only if LT is 1. 1100 JUMPNEQ X jumps only if EQ is 0.

1101 IN X reads a whole number from the user into cell X. 1110 OUT X shows the number in cell X. 1111 HALT stops the program.

An earlier lecture used a small decoder with 3-bit codes. This machine has more instructions, so it needs 4 bits.
-->

---
minutes: 1.5
---

# COMPARE X puts the memory cell first

| COMPARE X finds | Flag that becomes 1 | Then this one jumps |
| --- | --- | --- |
| **X > R** | GT, greater than | JUMPGT |
| **X = R** | EQ, equal | JUMPEQ |
| **X < R** | LT, less than | JUMPLT |

<div style="margin-top: 16px">Example: R = 7 and X = 3. 3 &lt; 7, so <b>LT = 1</b>.</div>

<div class="callout">Read it as “Is <b>X</b> greater than R?”, never the other way around.</div>

<!--
COMPARE X looks at two values: the memory cell X and the register R. The memory cell comes first. If X is greater than R, then GT becomes 1. If they are equal, EQ becomes 1. If X is less than R, LT becomes 1. The other two flags are 0.

In the example, R holds 7 and X holds 3. The question is "Is 3 greater than 7?" No, 3 is less than 7, so LT is 1. A JUMPLT would jump now, but a JUMPGT would not.

In an earlier lecture, COMPARE had two addresses, and the first one came first. This machine has only one address per instruction, so the second value is always in R. Mixing up the order is the most common mistake in these programs.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# From 0s and 1s to words

One program, written in better and better ways.

<!--
The second part takes one real program in binary and makes it readable, one small step at a time.
-->

---
minutes: 3
---

# Hex: four bits become one symbol

<HexLab />

<!--
Hexadecimal, or hex, is a shorter way to write bits. Every group of 4 bits becomes one symbol. The values 0 to 9 use the normal digits. The values 10 to 15 need one symbol each, so hex uses the letters A to F.

The table shows all 16 groups: 0000 is 0, 1001 is 9, 1010 is A, and 1111 is F.

The activity has four words with 16 bits each. The first is 1000 0000 0000 1010, which is 800A. The second is 0011 0000 0000 1101, which is 300D. The third is 1110 0000 0000 1111, which is E00F. The fourth is 0101 1011 0010 1100, which is 5B2C.

The first three words are instructions from the program on the next slide. Hex does not change anything for the computer. It is only a shorter way for people to write the same bits.
-->

---
minutes: 4.5
---

# One program, written in four ways

<ProgramViews />

<!--
This is a complete program with 17 memory cells. The buttons show it in four ways, and a click on a line follows that line through all of them.

Binary: each line has an 8-bit address and 16 bits of contents. For an instruction, the first 4 bits are the code of the operation, the op code, and the other 12 bits are an address.

Hex: the same bits, but much shorter. For example, 0011 0000 0000 1101 becomes 300D.

Mnemonics: the first hex digit is replaced by the name of the instruction. 0 is LOAD, 1 is STORE, 3 is ADD, and so on. 300D becomes ADD 00D.

Decimal: the addresses and the data are written as everyday numbers, without zeros in front. 00D becomes 13. Now the program needs a translator that turns the names and the decimal numbers back into binary.

The complete program is: 0 LOAD 12, 1 ADD 13, 2 STORE 14, 3 COMPARE 16, 4 JUMPGT 7, 5 STORE 15, 6 JUMP 10, 7 LOAD 16, 8 SUBTRACT 14, 9 STORE 15, 10 OUT 15, 11 HALT. Cells 12 to 16 hold 6, 7, 0, 0 and 0.
-->

---
minutes: 1
---

# Why do the last 5 cells have no names?

<div class="cols center">
<div>

Cells 0 to 11 became LOAD, ADD, STORE and so on.

Cells **12 to 16** are only numbers: 6, 7, 0, 0, 0.

**Why?**

</div>
<div>

<Quiz
  :options="['They are empty', 'They hold data', 'The program is broken']"
  :answer="1"
  explain="They hold the numbers that the program uses and its results."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is B. The last five cells hold data, not instructions. Cells 12 and 13 hold the numbers 6 and 7. Cells 14 and 15 wait for results, and cell 16 holds the constant 0.

Instructions and data live in the same memory. The machine does not know the difference. HALT is important here: it stops the program before the processor tries to run the data. That is why data comes after HALT.
-->

---
minutes: 2
---

# Mnemonics help us, but need a translator

**Mnemonics** are short words for machine instructions, such as ADD for 3.

<div class="cols">
<div class="card blue">

### What we win

- Easier to **remember**
- Easier to **understand**
- **Fewer** mistakes

</div>
<div class="card orange">

### What it costs

- Hardware **cannot run** it
- An **assembler** translates
- Someone must **maintain** it

</div>
</div>

<div class="callout">Is the program slower? <b>No.</b> After translation, it is just as fast.</div>

<!--
Mnemonics are short codes that people can read. Each one represents one machine instruction. The first letter is silent: "nemonics".

The advantages: ADD is easier to remember than 3, a program is easier to understand at a glance, and programmers make fewer mistakes.

There is a trade-off. A program with mnemonics cannot run directly on the hardware. It needs an assembler, a program that translates it into machine code. This is an extra step, and the assembler itself must be written, maintained and stored in memory.

What about performance? After the translation, the program runs just as fast as machine code written by hand, because it is the same machine code. The cost is the time and the resources for the translation, not for running the program.
-->

---
minutes: 4
---

# What does this program do?

<AsmRun program="abs" numeric />

<!--
The program adds the numbers in cells 12 and 13. If the sum is negative, it changes the sign. Then it shows the result. So it prints the absolute value of the sum.

With 6 and 7: LOAD 12 puts 6 into R. ADD 13 makes R 13. STORE 14 saves the sum. COMPARE 16 compares cell 16, which holds 0, with R. 0 is less than 13, so LT is 1. JUMPGT 7 does not jump. STORE 15 saves 13 as the result, and JUMP 10 skips the next part. OUT 15 shows 13, and HALT stops the program.

With –9 and 4: the sum is –5. COMPARE 16 finds that 0 is greater than –5, so GT is 1. JUMPGT 7 jumps to line 7. LOAD 16 puts 0 into R, and SUBTRACT 14 calculates 0 minus –5, which is 5. STORE 15 saves it, OUT 15 shows 5, and HALT stops the program.

The jumps create a selection: one of two paths runs, as with IF and ELSE in pseudocode.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# Assembly language

Now the memory cells get names too.

<!--
In the third part, the addresses become names as well. The result is a real assembly language. Then it is compared with Java, and small programs are written in it.
-->

---
minutes: 2
---

# Labels: give every address a name

<ProgramViews :views="['Decimal', 'Labels']" :row="4" />

<!--
A label is a name for an address. In the decimal version, JUMPGT 7 means "jump to line 7". If one new instruction is added at the top, every address below it changes, and many numbers must be corrected.

With labels, address 7 is called NEGATE, and address 10 is called OUTPUT. The data cells are A, B, C, D and ZERO. JUMPGT 7 becomes JUMPGT NEGATE, and LOAD 12 becomes LOAD A. If a line is added, the assembler finds the new addresses, and the programmer changes nothing.

Now the program tells its own story: load A, add B, store C, compare ZERO, and if ZERO is greater, jump to NEGATE.
-->

---
minutes: 1.5
---

# Some lines talk to the assembler

| You write | What it means |
| --- | --- |
| `.BEGIN` | The program starts here |
| `X: .DATA 5` | Keep a cell with the name X. It starts with 5 |
| `.END` | The program ends here |
| `-- a comment` | A note for people. The assembler skips it |

<div class="callout">A dot means: <b>an order for the assembler</b>, not for the processor. Put data after HALT.</div>

<!--
Not every line in an assembly program is an instruction for the processor. Lines that start with a dot are orders for the assembler. They are called pseudo-ops, or directives.

.BEGIN marks the start of the program, and .END marks the end. .DATA creates a memory cell with a starting value. X: .DATA 5 means that a cell gets the name X and starts with 5.

Two dashes start a comment. Comments explain the program to people, and the assembler ignores them.

The data lines come after HALT, so the processor never tries to run a number as an instruction.
-->

---
minutes: 3
---

# The same program in Java

<JavaMatch />

<!--
This is the same program in Java, a high-level language. It is not necessary to know Java to read it.

int a = 6 and int b = 7 create two variables, like the .DATA lines for A and B. int c, d creates two more, like C and D.

c = a + b is one line in Java, but three instructions in assembly: LOAD A, ADD B and STORE C.

if (c >= 0) becomes COMPARE ZERO and JUMPGT NEGATE. The assembly version asks the opposite question: if 0 is greater than c, then c is negative, so jump to the else part.

d = c is just STORE D, because c is still in R. The else is a JUMP to OUTPUT, which skips the other path. d = -c becomes LOAD ZERO, SUBTRACT C and STORE D. System.out.println(d) shows the result, like OUT D.

HALT and the constant ZERO have no line of their own in Java. A translator called a compiler takes care of such details.
-->

---
minutes: 3
---

# Your turn: write three instructions

<AsmBuild />

<!--
The activity builds two small programs by choosing the next instruction.

x = y + 3: first LOAD Y, because the math happens in R. Then ADD THREE, and then STORE X. The number 3 needs its own memory cell, because ADD always takes a value from memory. The data after HALT is X: .DATA 0, Y: .DATA 5, and THREE: .DATA 3. At the end, X holds 8.

d = a – b: LOAD A, SUBTRACT B, STORE D. The order matters, because 9 – 4 is not the same as 4 – 9. At the end, D holds 5.

Most calculations follow this pattern: load, calculate, store.
-->

---
minutes: 3.5
---

# A while loop is a compare and two jumps

<AsmRun program="loop" />

<!--
The pseudocode in the box reads two numbers, a and b. While a is greater than b, it prints a and subtracts 2.

IN A and IN B read the two numbers. The label LOOP1 marks the start of the loop. LOAD A and COMPARE B test the condition. The loop must stop if a is not greater than b, which means that B is greater than A or equal to A. So JUMPGT and JUMPEQ both go to LOOP1END.

If the loop continues, OUT A prints a. LOAD A, SUBTRACT TWO and STORE A make a smaller. JUMP LOOP1 goes back to the test.

With 7 and 3: the program prints 7 and then 5. Then a is 3, which is equal to b, so the loop ends. With 2 and 5: a is smaller at the start, so the program prints nothing.

The data cells after HALT are A: .DATA 0, B: .DATA 0, and TWO: .DATA 2.
-->

---
minutes: 1.5
---

# Plan first: add numbers, then stop

<div class="cols center">
<div class="card">

1. Set **Sum** to 0
2. Input the first number **N**
3. While N is **not negative** do
4. &nbsp;&nbsp;&nbsp;&nbsp;Add N to Sum
5. &nbsp;&nbsp;&nbsp;&nbsp;Input the next number N
6. End of the loop
7. Print **Sum**
8. Stop

</div>
<div>

A **negative** number means “stop”.

- Which steps need **more than one** instruction?
- Where do we need a **jump**?
- What does it print for **5, 8, –1**?

</div>
</div>

<style>
.slidev-layout.slidev-layout li { margin: 3px 0; }
</style>

<!--
The algorithm comes first, and then the code. This one adds numbers until the user types a negative number. The negative number is a signal to stop. It is not added to the sum.

Step 1 is one instruction: CLEAR SUM. Steps 2 and 5 are IN N. Step 3 needs three instructions: load zero, compare, and jump. Step 4 also needs three: load, add, and store. Step 6 is a jump back to step 3. Step 7 is OUT SUM, and step 8 is HALT.

For 5, 8 and –1, the program prints 13.
-->

---
minutes: 3.5
---

# Run it: the sum program in assembly

<AsmRun program="sum" />

<!--
Every step of the plan becomes one or more instructions.

CLEAR SUM sets the sum to 0, and IN N reads the first number. The label AGAIN marks the test: LOAD ZERO puts 0 into R, COMPARE N compares N with 0, and JUMPLT NEG leaves the loop if N is less than 0.

If N is not negative, LOAD SUM, ADD N and STORE SUM add it to the sum. IN N reads the next number, and JUMP AGAIN goes back to the test. The label NEG marks the end: OUT SUM prints the result, and HALT stops.

With 5, 8 and –1: the sum becomes 5, then 13, and the program prints 13. With only –1: the loop does not run at all, and the program prints 0.

The full program has .BEGIN at the start and .END at the end. The data lines are SUM: .DATA 0, N: .DATA 0, and ZERO: .DATA 0.
-->

---
minutes: 1
---

# Four things to keep from this lecture

- The processor runs only **machine language**: 0s and 1s
- **Hex** is a short way to write bits
- **Assembly** uses words, and an **assembler** translates them
- **Jumps** build our IF and WHILE

<!--
Four ideas summarize the lecture. The processor runs only machine language. Hexadecimal is a shorter way to write the same bits, with one symbol for 4 bits. Assembly language uses mnemonics for instructions and labels for addresses, and an assembler translates them into machine language. Compare and jump instructions build selection and loops.
-->

---
hide: true
minutes: 0
---

# How assembly language connects to CS2023

| In this lecture | CS2023 knowledge unit |
| --- | --- |
| Von Neumann machine; fetch, decode, execute | AR-Assembly 1, 2 (CS Core) |
| Op code and address in one 16-bit word | AR-Assembly 5b (KA Core) |
| Machine language and assembly language programs | AR-Assembly 5e, 5f (KA Core) |
| Java and pseudocode patterns in assembly | AR-Assembly, learning outcome 5 (KA Core) |

- **Dispositions:** meticulous, persistent

<p class="small">Numbers are topic numbers. Checked against the CS2023 Body of Knowledge (csed.acm.org). Introductory coverage; not full CS Core or KA Core treatment.</p>

<style>
.slidev-layout.slidev-layout table { font-size: 20px; }
.slidev-layout.slidev-layout .small { font-size: 18px; }
</style>

<!--
How this lecture maps to Computer Science Curricula 2023 (CS2023), checked against the Body of Knowledge published at csed.acm.org.

AR-Assembly, Assembly Level Machine Organization: topic 1 is the von Neumann machine architecture, and topic 2 is the control unit with instruction fetch, decode and execution. Topic 5 is the instruction set architecture: 5b is instruction formats, 5e is machine language programming, and 5f is assembly language programming. Learning outcome 5 is to map an example of high-level language patterns into assembly or machine language.

The coverage is introductory and does not complete any CS2023 unit.
-->

---
minutes: 0.5
---

# Try this at home

<div class="cols">
<div class="card blue">

### Decode it

What does the instruction **500E** do? Use the hex table and the list of 16 instructions.

</div>
<div class="card orange">

### Write it

Write **total = price + tax** in assembly. Do not forget the three data lines.

</div>
</div>

<Credit />

<!--
500E: the first digit is 5, or 0101, which is SUBTRACT. 00E is address 14. So the instruction subtracts the value in cell 14 from R.

total = price + tax: LOAD PRICE, ADD TAX, STORE TOTAL, HALT. The data lines after HALT are PRICE: .DATA, TAX: .DATA and TOTAL: .DATA, for example with the values 20, 2 and 0.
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
