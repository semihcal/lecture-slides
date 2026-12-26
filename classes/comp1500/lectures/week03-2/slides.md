---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1500 – Logic, Gates and Circuits
info: |
  How can a machine made of switches make decisions? You will decide what is
  true and what is false, meet the gates AND, OR and NOT, and design your own
  circuit from a table.
layout: cover
minutes: 0.5
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1500</div>

# Tiny switches can <span class="hl">make decisions</span>

<p class="cover-course">Introduction to Computer Science</p>

<div class="cover-topics">
  <span>True or false</span>
  <span>Transistors</span>
  <span>Gates</span>
  <span>Circuits</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <path d="M60 110 H100 V148 H126 M60 230 H100 V192 H126" fill="none" stroke="#c2410c" stroke-width="6" />
    <path d="M214 170 H262" stroke="#c2410c" stroke-width="6" />
    <path d="M118 120 H168 A50 50 0 0 1 168 220 H118 Z" fill="#eef2ff" stroke="#3730a3" stroke-width="5" stroke-linejoin="round" />
    <text x="158" y="180" text-anchor="middle" class="cover-art-obj" style="font-size: 30px">AND</text>
    <g fill="#fff7ed" stroke="#c2410c" stroke-width="4"><rect x="10" y="84" width="52" height="52" rx="10" /><rect x="10" y="204" width="52" height="52" rx="10" /><circle cx="286" cy="170" r="27" /></g>
    <g text-anchor="middle"><text x="36" y="121" class="cover-art-obj" style="font-size: 32px">1</text><text x="36" y="241" class="cover-art-obj" style="font-size: 32px">1</text><text x="286" y="181" class="cover-art-obj" style="font-size: 32px">1</text></g>
  </svg>
</div>
</div>

<!--
This lecture shows how a computer can make decisions. It starts with logic, which is about statements that are true or false. Then it shows how tiny electrical switches called transistors form gates, and how gates form circuits.

The drawing shows an AND gate. Both inputs on the left are 1, so the output on the right is also 1.

CS2023 areas: Mathematical and Statistical Foundations (MSF) and Architecture and Organization (AR).
-->

---
minutes: 1
---

# By the end of today, you can do four things

<div class="card">

- **Decide** if a logic statement is true or false <span class="tag">MSF</span>
- **Use** AND, OR and NOT with truth tables <span class="tag">MSF</span>
- **Read** a circuit as an expression <span class="tag">AR</span>
- **Design** a circuit from a truth table <span class="tag">AR</span>

</div>

<div class="callout">Last time: numbers as 0s and 1s. Today: decisions with 0s and 1s.</div>

<!--
There are four goals: decide whether a logic statement is true or false, use AND, OR and NOT with truth tables, read a circuit and write it as an expression, and design a circuit from a truth table.

The labels are CS2023 area codes. MSF is Mathematical and Statistical Foundations, which includes logic. AR is Architecture and Organization, which includes circuits.
-->

---
minutes: 1.5
---

# Warm-up: why not sign & magnitude?

<div class="cols center">
<div>

In **sign & magnitude**, the first bit is the sign:

<div class="ex">0110 = +6<br>1110 = –6</div>

**What is the disadvantage?**

</div>
<div>

<Quiz
  :options="['It cannot store negative numbers', 'It has two zeros, and adding goes wrong', 'It needs more than two symbols']"
  :answer="1"
  explain="Two’s complement fixes both: flip the bits, then add 1."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
.ex { margin: 14px 0; padding: 10px 20px; font-family: var(--slidev-font-mono); font-size: 30px; line-height: 1.5; border-radius: 12px; background: #eef2ff; }
</style>

<!--
The answer is B. Sign and magnitude has two patterns for zero, 0000 and 1000, and ordinary adding gives wrong results with negative numbers.

A short review of the last lecture. The radix, or base, is the number of unique digits, including zero. To convert binary to decimal, add the places that have a 1. To convert decimal to binary, divide by 2 and read the remainders from the bottom up. The three ways to store negative numbers are sign and magnitude, one's complement (flip all the bits), and two's complement (flip all the bits and add 1), which is the modern standard.
-->

---
minutes: 1.5
---

# Predict first: do you get the discount?

<div class="cols center">
<div>

A movie theater has this rule:

<div class="rule">A discount if you are a <b>student</b> OR <b>over 65</b></div>

You are a **70-year-old student**.

**Do you get the discount?**

</div>
<div>

<Quiz
  :options="['Yes', 'No, only one of them may be true', 'The rule does not say']"
  :answer="0"
  explain="In logic, OR means at least one part is true. Both is fine too."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
.rule { margin: 14px 0; padding: 14px 20px; font-size: 26px; border: 3px solid var(--c-accent); border-radius: 12px; background: #eef2ff; }
</style>

<!--
The answer is A, yes. In logic, OR means that at least one part is true. Being a student is true and being over 65 is also true, so the whole condition is true.

In everyday language, "or" sometimes means only one of the two, as in "soup or salad". Computers need one exact meaning. In computer science, OR always allows both.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# What is logic?

Statements that are true or false, and nothing in between.

<!--
The first part introduces logic statements and the words AND, OR and NOT.
-->

---
minutes: 2.5
---

# A logic statement is either true or false

| Statement | True or false? |
| --- | --- |
| “Abraham Lincoln was the last Czar of Russia” | **False** |
| “I have a Mac computer” | Depends on who says it |
| 2 + 2 = 4 | **True** |
| x > 10 | Depends on **x** |
| t = "AATC" **or** (t = "TCCG" **and** s = "CTA") | Depends on **t** and **s** |
| **if** mammal(X) **then** hasFur(X) | Depends on **X** |

- Never both, and never “maybe”
- The last two **combine** smaller statements into one

<style>
.slidev-layout.slidev-layout table { font-size: 21px; margin-bottom: 8px; }
.slidev-layout.slidev-layout td { padding: 6px 12px; }
</style>

<!--
A logic statement is a sentence or assertion that can be either true or false. It cannot be both, it cannot be "maybe", and it must be clear.

"Abraham Lincoln was the last Czar of Russia" is a logic statement, and it is false. Lincoln was a president of the United States. "I have a Mac computer" depends on the speaker, but for the person who says it, it is either true or false. 2 + 2 = 4 is a mathematical truth, so it is true.

x > 10 is a condition. It has a truth value when x has a value. If x is 12, it is true. If x is 8, it is false.

The last two are combined from smaller statements. In the first one, t and s are pieces of text, here letters of DNA. If t is "AATC", the whole statement is true. If t is "TCCG", s must also be "CTA". "If mammal(X) then hasFur(X)" says: if X is a mammal, then X has fur. It has the form "if A, then B", and we can test it for each X.

Statements are combined with Boolean operators, such as and, or and not. The name comes from the mathematician George Boole.
-->

---
minutes: 2.5
---

# Practice: true, false or not a statement?

<SortIt
  :bins="['True', 'False', 'Not a statement']"
  :items="[
    { text: 'A byte has 8 bits.', bin: 0, why: 'It is a clear statement, and it is true.' },
    { text: 'Close the door, please!', bin: 2, why: 'A request cannot be true or false.' },
    { text: '5 > 7', bin: 1, why: 'It is a clear statement. It is just false.' },
    { text: 'Is it raining?', bin: 2, why: 'A question cannot be true or false.' },
    { text: '10 > 3 and 2 > 5', bin: 1, why: 'AND needs both parts, and 2 > 5 is false.' },
  ]"
/>

<style>
.slidev-layout.slidev-layout h1 { font-size: 34px; }
</style>

<!--
1. "A byte has 8 bits" is a logic statement, and it is true.
2. "Close the door, please!" is a request. It cannot be true or false, so it is not a logic statement.
3. "5 > 7" is a logic statement. It is false, but a false statement is still a statement.
4. "Is it raining?" is a question, so it is not a logic statement. "It is raining" would be one.
5. "10 > 3 and 2 > 5" combines two statements. The first part is true and the second is false. AND needs both parts to be true, so the whole statement is false.
-->

---
minutes: 1.5
---

# Algorithms use logic to make decisions

<div class="cols">
<div class="card blue">

### if: do it or skip it

```text
if temperature > 30
    print "Drink water!"
```

</div>
<div class="card orange">

### while: do it again

```text
while password is wrong
    ask again
```

</div>
</div>

<div class="callout">The <b>test condition</b> is a logic statement: true or false.</div>

<!--
Logic appears in algorithms as the test condition of if statements and while loops. These are the building blocks from the first lecture: selection and iteration.

On the left, "temperature > 30" is the test condition. If it is true, the message is printed. If it is false, the step is skipped.

On the right, "password is wrong" is the test condition. While it is true, the algorithm asks again. When it becomes false, the loop ends.
-->

---
minutes: 2.5
---

# Truth tables show every possible case

<div class="tts">
<div class="card blue">

### AND: both

| A | B | A AND B |
| :-: | :-: | :-: |
| True | True | **True** |
| True | False | False |
| False | True | False |
| False | False | False |

</div>
<div class="card blue">

### OR: at least one

| A | B | A OR B |
| :-: | :-: | :-: |
| True | True | **True** |
| True | False | **True** |
| False | True | **True** |
| False | False | False |

</div>
<div class="card orange">

### NOT: opposite

| A | NOT A |
| :-: | :-: |
| True | False |
| False | **True** |

</div>
</div>

<div class="callout">Logic defines the meaning of each word exactly.</div>

<style>
.tts { display: grid; grid-template-columns: 1.15fr 1.15fr 0.9fr; gap: 14px; }
.tts .card { padding: 12px 12px; }
.tts h3 { font-size: 23px; text-align: center; white-space: nowrap; }
.slidev-layout.slidev-layout .tts table { font-size: 20px; margin: 4px 0; }
.slidev-layout.slidev-layout .tts th, .slidev-layout.slidev-layout .tts td { padding: 7px 6px; white-space: nowrap; }
</style>

<!--
The rules of logic define the meaning of the connectives very carefully. A truth table lists every possible combination of inputs and the result for each one.

AND means that both parts must be true. Only the first row, True and True, gives True. OR means that at least one part is true. Only the last row, False and False, gives False. NOT means the opposite: NOT True is False, and NOT False is True.

With two inputs there are four rows, because each input has two possible values and 2 times 2 is 4. With three inputs there are eight rows.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# How can electricity do logic?

True and false become 1 and 0, and 1 and 0 become on and off.

<!--
The second part connects logic to hardware. True is written as 1 and false as 0. In a circuit, 1 is high voltage and 0 is low voltage.
-->

---
minutes: 2
---

# Physics meets logic: the transistor

<div class="cols center">
<div>

- A **solid-state switch**: no moving parts
- Turns **on** or **off** when its **control line** gets power
- **Extremely small:** billions fit on one chip
- They make computers with **gigabytes** of data possible

</div>
<div>

<img src="/transistors.jpg" alt="Four single transistors of different sizes: a tiny one, two with three metal legs, and a large round metal one." />

<p class="cred">Photo: <a href="https://commons.wikimedia.org/wiki/File:Transistorer_(cropped).jpg" target="_blank">Mister rf</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank">CC BY-SA 3.0</a></p>

</div>
</div>

<div class="callout">These are single transistors. On a chip they are far too small to see.</div>

<style>
.slidev-layout.slidev-layout img { height: 270px; margin: 0 auto; border-radius: 12px; }
.slidev-layout.slidev-layout .cred { margin: 6px 0 0; font-size: 18px; text-align: center; }
</style>

<!--
A transistor is a solid-state switch. Solid-state means that it is made of solid material and has no moving parts. It changes between on and off when the control line is given power.

The photo shows four single transistors in their cases, from a very small one on the left to a large one for high power on the right. Most have three connections. The transistors on a computer chip are much smaller: billions of them fit on a chip the size of a fingernail. In the lecture on Moore's Law we saw how this number grew.

Because transistors are so small, a computer can have enough of them to work with gigabytes of data.
-->

---
minutes: 1.5
---

# Try it: a switch without moving parts

<SwitchDemo />

<!--
The demo shows a transistor as a switch between a power source and the ground, with a lamp in the path. When the control line has no power, the switch is open: no electricity flows and the lamp is off. When the control line gets power, the switch closes: electricity flows and the lamp is on.

The parts of this kind of transistor have names. The control line is called the base, the side toward the power source is the collector, and the side toward the ground is the emitter. In a real circuit there is also a resistor, which limits the electricity.

If the output is measured at the collector, between the resistor and the transistor, it does the opposite of the input: when the control is on, the output is low. This is exactly a NOT gate, built from one transistor.

The drawing is simplified. The switch inside a real transistor is not a moving piece of metal.
-->

---
minutes: 2
---

# A gate computes with 0s and 1s

- **Gate:** an electronic device that takes **inputs** and produces an **output**
- Each gate matches one **Boolean operator**

<div class="five">
  <div class="card"><svg viewBox="0 0 120 64"><path d="M6 21 H40 M6 43 H40 M80 32 H114" stroke="#0f172a" stroke-width="3" /><LogicGate type="AND" :x="34" :y="10" /></svg><b>AND</b><span>A · B</span></div>
  <div class="card"><svg viewBox="0 0 120 64"><path d="M6 21 H42 M6 43 H42 M86 32 H114" stroke="#0f172a" stroke-width="3" /><LogicGate type="OR" :x="34" :y="10" /></svg><b>OR</b><span>A + B</span></div>
  <div class="card"><svg viewBox="0 0 120 64"><path d="M6 32 H36 M82 32 H114" stroke="#0f172a" stroke-width="3" /><LogicGate type="NOT" :x="34" :y="10" /></svg><b>NOT</b><span>~A or <i class="over">A</i></span></div>
  <div class="card"><svg viewBox="0 0 120 64"><path d="M2 21 H28 M2 43 H28 M84 32 H118" stroke="#0f172a" stroke-width="3" /><LogicGate type="NAND" :x="24" :y="10" /></svg><b>NAND</b><span class="over">A · B</span></div>
  <div class="card"><svg viewBox="0 0 120 64"><path d="M2 21 H28 M2 43 H28 M88 32 H118" stroke="#0f172a" stroke-width="3" /><LogicGate type="NOR" :x="20" :y="10" /></svg><b>NOR</b><span class="over">A + B</span></div>
</div>

<div class="callout">In logic, <b>·</b> means AND and <b>+</b> means OR. The small circle means NOT.</div>

<style>
.five { display: grid; grid-template-columns: repeat(5, 1fr); gap: 12px; margin: 12px 0; }
.five .card { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 14px 6px; font-size: 24px; }
.five svg { width: 100%; }
.five i { font-style: normal; }
.over { border-top: 3px solid currentColor; line-height: 1.2; }
</style>

<!--
A gate is an electronic device that operates on inputs to produce an output. Each gate corresponds to a Boolean operator, and it is built from a few transistors.

The five symbols are AND with a flat back and a round front, OR with a curved back and a pointed front, NOT as a triangle with a small circle, NAND as an AND with a small circle, and NOR as an OR with a small circle. The small circle always means NOT.

The notation is different from ordinary mathematics. A · B means A AND B. A + B means A OR B, not a sum. NOT can be written in two ways: with a tilde, ~A, or with a line over the letter. We use the tilde in circuit expressions because it is easy to type. A line over a whole expression means NOT of the complete result.

NAND means NOT AND, and NOR means NOT OR.
-->

---
minutes: 2.5
---

# Try it: switch the inputs of a gate

<GateLab />

<!--
The demo has five gates. Each input can be 0 or 1. The highlighted row in the truth table shows the current inputs.

AND gives 1 only when both inputs are 1. OR gives 1 when at least one input is 1. NOT has only one input and gives the opposite.

NAND is the opposite of AND: it gives 0 only when both inputs are 1. NOR is the opposite of OR: it gives 1 only when both inputs are 0.

NAND and NOR are important in practice, because they need only a few transistors. Every other gate can be built from NAND gates alone.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# How do gates become a circuit?

Connect a few gates, and they can answer harder questions.

<!--
The third part connects gates into circuits. It shows how to read a circuit as an expression and how to design a circuit from a truth table.
-->

---
minutes: 1.5
---

# A circuit connects gates with wires

<svg viewBox="0 0 860 220" role="img" aria-label="Circuit C is a box. Input 1, input 2 to input m go in on the left. Output 1, output 2 to output n come out on the right.">
  <defs><marker id="cir-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#0f172a" /></marker></defs>
  <rect x="300" y="8" width="260" height="204" rx="16" fill="#eef2ff" stroke="#3730a3" stroke-width="4" />
  <g fill="none" stroke="#0f172a" stroke-width="3"><path d="M150 44 H296" marker-end="url(#cir-arrow)" /><path d="M150 92 H296" marker-end="url(#cir-arrow)" /><path d="M150 182 H296" marker-end="url(#cir-arrow)" /><path d="M562 44 H700" marker-end="url(#cir-arrow)" /><path d="M562 92 H700" marker-end="url(#cir-arrow)" /><path d="M562 182 H700" marker-end="url(#cir-arrow)" /></g>
  <g style="font-size: 23px; fill: #0f172a"><text x="138" y="52" text-anchor="end">Input 1</text><text x="138" y="100" text-anchor="end">Input 2</text><text x="138" y="190" text-anchor="end">Input m</text><text x="712" y="52">Output 1</text><text x="712" y="100">Output 2</text><text x="712" y="190">Output n</text><text x="222" y="144" text-anchor="middle">⋮</text><text x="632" y="144" text-anchor="middle">⋮</text><text x="430" y="104" text-anchor="middle" style="font-size: 28px; font-weight: 700">Circuit</text><text x="430" y="138" text-anchor="middle">gates and wires</text></g>
</svg>

- **Input wires** go in, **gates** connected by wires do the work, **output wires** come out
- The outputs depend **only on the current inputs**. The circuit remembers nothing: it has **no state**

<!--
A circuit has input wires, contains gates connected by wires, and has output wires. The drawing shows a circuit as a box with m inputs on the left and n outputs on the right. A circuit can have any number of inputs and outputs.

The outputs depend only on the current inputs. The circuit has no state, which means that it does not remember anything from before. The same inputs always give the same outputs. A circuit of this kind is called a combinational circuit.
-->

---
minutes: 2.5
---

# Try it: make the output 1

<CircuitLab mode="sim" />

<!--
The circuit has three inputs, a, b and c, two NOT gates, four AND gates and one OR gate. An orange wire carries a 1 and a gray wire carries a 0. A dot shows where wires are connected. Wires that cross without a dot are not connected.

There are eight combinations of inputs. The output is 1 for two of them: a = 0, b = 1, c = 0, and a = 1, b = 1, c = 0. In both, b is 1 and c is 0.

For a = 0, b = 1, c = 0, the upper half works: NOT a is 1, so the first AND gives 1, and with NOT c = 1 the second AND also gives 1. For a = 1, b = 1, c = 0, the lower half works in the same way. The OR gate gives 1 when one of the halves gives 1.
-->

---
minutes: 4
---

# Read a circuit backward, from the output

<CircuitLab mode="trace" />

<!--
To convert a circuit to a Boolean expression, start with the output and work backward. Find the next gate back, convert it to its Boolean operator, and repeat for each input, filling in the left and the right side.

1. The last gate is OR, with inputs x and y. Output = x + y.
2. x comes from an AND gate with inputs p and q. Output = p · q + y.
3. p comes from an AND gate with inputs m and b. Output = m · b · q + y.
4. m is NOT a, and q is NOT c. Output = ~a · b · ~c + y.
5. In the lower half, y comes from an AND gate with inputs n and q. Output = ~a · b · ~c + n · q.
6. n comes from an AND gate with inputs a and b, and q is NOT c. Output = ~a · b · ~c + a · b · ~c.

The letters x, y, p, q, m and n are only temporary names for the wires. At the end, only the inputs a, b and c are left.

AND is done before OR, in the same way that multiplication is done before addition.
-->

---
minutes: 2
---

# An expression can become a circuit

Example: **a · b + ~c**

<div class="cols center">
<div>

1. Find the operator that is done **last**: that gate goes at the **output**. Here it is **OR**
2. Do the same for its **left** side: **a · b** is an AND gate
3. And its **right** side: **~c** is a NOT gate

</div>
<svg viewBox="0 0 440 240" role="img" aria-label="a and b go into an AND gate, c goes into a NOT gate, and both results go into an OR gate.">
  <path d="M40 34 H80 V51 H112 M40 94 H80 V73 H112 M158 62 H220 V109 H258 M40 172 H112 M158 172 H220 V131 H258 M304 120 H352" fill="none" stroke="#0f172a" stroke-width="3" />
  <LogicGate type="AND" :x="110" :y="40" /><LogicGate type="NOT" :x="110" :y="150" /><LogicGate type="OR" :x="250" :y="98" />
  <g style="font-size: 26px; font-weight: 700; fill: #0f172a"><text x="14" y="42">a</text><text x="14" y="102">b</text><text x="14" y="180">c</text><text x="360" y="128" style="font-size: 22px">Output</text></g>
  <g style="font-size: 23px; fill: #c2410c; font-weight: 700"><text x="172" y="50">a · b</text><text x="176" y="200">~c</text><text x="282" y="172" text-anchor="middle">+</text></g>
</svg>
</div>

<!--
To convert a Boolean expression to a circuit, the approach is similar: start with the operator that is done last and work back to the inputs.

In a · b + ~c, the AND and the NOT are done first and the OR is done last. So the OR gate goes at the output. Its left input is a · b, which is an AND gate with inputs a and b. Its right input is ~c, which is a NOT gate with input c.

The drawing shows the finished circuit: a and b go into the AND gate, c goes into the NOT gate, and both results go into the OR gate.
-->

---
minutes: 2
---

# Sum of products: from a table to a circuit

What if we know only the **result we want**? Follow this algorithm:

<div class="algo">

<ol>
<li><b>Construct</b> the truth table of the circuit you want</li>
<li><b>While</b> there is still an output column, do steps 3 to 6:</li>
<li class="in"><b>Select</b> an output column</li>
<li class="in">Make <b>subexpressions</b> with <b>AND</b> and <b>NOT</b> gates</li>
<li class="in"><b>Combine</b> the subexpressions with <b>OR</b> gates</li>
<li class="in"><b>Draw</b> the circuit diagram</li>
<li><b>Done</b></li>
</ol>

</div>

<style>
.slidev-layout.slidev-layout h1 { font-size: 34px; }
.algo { padding: 12px 24px; border: 3px solid var(--c-accent); border-radius: 14px; background: #fff; }
.slidev-layout.slidev-layout .algo li { font-size: 23px; margin: 5px 0; }
.slidev-layout.slidev-layout .algo li.in { margin-left: 44px; }
</style>

<!--
To build a circuit from the outcomes we want, there is a standard method called the sum-of-products algorithm. "Product" refers to AND, which is written like multiplication. "Sum" refers to OR, which is written with a plus.

Step 1: construct the truth table that describes the behavior of the circuit. Step 2: while there is still an output column in the truth table, do steps 3 through 6. Step 3: select an output column. Step 4: construct subexpressions using AND and NOT gates. Step 5: combine the subexpressions using OR gates. Step 6: produce the circuit diagram. Step 7: done.

This is an algorithm in the sense of the first lecture. Its steps are in order, step 2 is a loop, and it stops when no output column is left.
-->

---
minutes: 3.5
---

# Example: build the expression for Output1

<SopBuilder :out="1" />

<style>
.slidev-layout.slidev-layout h1 { font-size: 34px; }
</style>

<!--
The truth table has three inputs, a, b and c, and two outputs. This example uses Output1.

First, find the true rows, where Output1 is 1. There are two: a = 0, b = 1, c = 0, and a = 1, b = 1, c = 0.

Second, for each true row, AND the inputs to make an expression that is 1 only for that row. An input that is 1 is used as it is. An input that is 0 needs a NOT. The row 0 1 0 gives (~a · b · ~c). The row 1 1 0 gives (a · b · ~c).

Third, combine the row subexpressions with OR: (~a · b · ~c) + (a · b · ~c). The output is 1 when the inputs match one of the two rows.
-->

---
minutes: 1.5
---

# Look: we already know this circuit!

<div class="exp">Output1 = <b class="up">(~a · b · ~c)</b> + <b class="lo">(a · b · ~c)</b></div>

<svg viewBox="0 0 880 320" role="img" aria-label="The circuit for Output1. The upper half makes not a and b and not c. The lower half makes a and b and not c. An OR gate combines them.">
  <rect x="345" y="22" width="262" height="98" rx="14" fill="#eef2ff" stroke="#3730a3" stroke-width="3" stroke-dasharray="9 7" /><rect x="345" y="240" width="262" height="76" rx="14" fill="#fff7ed" stroke="#c2410c" stroke-width="3" stroke-dasharray="9 7" />
  <path d="M40 50 H200 M130 50 V281 H372 M40 140 H330 V71 H372 M95 140 V303 H372 M40 220 H150 M248 49 H372 M198 220 H480 V92 H540 M440 220 V270 H540 M420 60 H480 V70 H540 M420 292 H540 M590 81 H650 V165 H700 M590 281 H650 V187 H700 M750 176 H790" fill="none" stroke="#0f172a" stroke-width="3" />
  <g fill="#0f172a"><circle cx="130" cy="50" r="6" /><circle cx="95" cy="140" r="6" /><circle cx="440" cy="220" r="6" /></g>
  <LogicGate type="NOT" :x="200" :y="28" /><LogicGate type="NOT" :x="150" :y="198" /><LogicGate type="AND" :x="370" :y="38" /><LogicGate type="AND" :x="540" :y="59" /><LogicGate type="AND" :x="370" :y="270" /><LogicGate type="AND" :x="540" :y="259" /><LogicGate type="OR" :x="694" :y="154" />
  <g style="font-size: 26px; font-weight: 700; fill: #0f172a"><text x="14" y="59">a</text><text x="14" y="149">b</text><text x="14" y="229">c</text><text x="796" y="184" style="font-size: 21px">Output1</text></g>
</svg>

<div class="callout">One group of AND gates for each true row, then one OR.</div>

<style>
.exp { font-size: 27px; text-align: center; }
.up { color: var(--c-accent); }
.lo { color: var(--c-accent-2); }
.slidev-layout.slidev-layout svg { height: 285px; margin: 6px auto; }
</style>

<!--
The expression for Output1 gives the circuit that we explored earlier. The upper dashed box makes (~a · b · ~c), and the lower dashed box makes (a · b · ~c). The OR gate on the right combines them.

An AND gate has two inputs, so an expression with three parts needs two AND gates in a row.

The sum-of-products algorithm always gives a correct circuit, but not always the smallest one. In both true rows b is 1 and c is 0, and a does not matter. So b · ~c gives the same output with only one AND gate and one NOT gate. Engineers simplify circuits to save space and energy.
-->

---
minutes: 4
---

# Your turn: repeat it for Output2

<SopBuilder :out="2" />

<!--
Output2 has four true rows: 0 0 0, 0 1 0, 0 1 1 and 1 1 0.

The row 0 0 0 gives (~a · ~b · ~c). The row 0 1 0 gives (~a · b · ~c). The row 0 1 1 gives (~a · b · c). The row 1 1 0 gives (a · b · ~c).

Combined with OR: (~a · ~b · ~c) + (~a · b · ~c) + (~a · b · c) + (a · b · ~c).

The circuit has one group of AND gates for each of the four rows, and OR gates that combine them. After this output there is no column left in the table, so the algorithm is done.
-->

---
minutes: 1
---

# Four things to remember about logic

- A **logic statement** is either true or false
- **AND** needs both, **OR** needs at least one, **NOT** is the opposite
- **Transistors** make gates, and **gates** make circuits
- **Sum of products:** find the true rows, AND each row, then OR them all

<!--
Four ideas summarize the lecture. A logic statement is either true or false. AND needs both parts, OR needs at least one part, and NOT gives the opposite. Transistors are tiny switches that make gates, and gates connected by wires make circuits. With the sum-of-products algorithm, we can build a circuit from any truth table: find the rows where the output is 1, AND the inputs of each row, and combine the rows with OR.
-->

---
hide: true
minutes: 0
---

# How this lecture connects to CS2023

| In this lecture | CS2023 knowledge unit |
| --- | --- |
| Statements, connectives, truth tables | MSF-Discrete 6 (CS Core) |
| Sum of products (a normal form) | MSF-Discrete 6 (CS Core) |
| Gates and circuits without state | AR-Logic 1a (KA Core) |
| Conditions in if and while | SDF-Fundamentals 3 (CS Core) |
| Warm-up: sign & magnitude | AR-Representation 3 (CS Core) |

- **Dispositions:** self-directed, proactive (AR)

<p class="small">Numbers are topic numbers. Checked against the CS2023 Body of Knowledge (csed.acm.org). Introductory coverage; not full CS Core or KA Core treatment.</p>

<style>
.slidev-layout.slidev-layout table { font-size: 20px; }
.slidev-layout.slidev-layout li { font-size: 21px; }
.slidev-layout.slidev-layout .small { font-size: 18px; }
</style>

<!--
How this lecture maps to Computer Science Curricula 2023 (CS2023), checked against the Body of Knowledge published at csed.acm.org.

MSF-Discrete, topic 6, is logic: truth tables, connectives, inference rules, formulas, normal forms and simple predicate logic. The lecture covers truth tables, connectives and one normal form, the sum of products. AR-Logic, topic 1a, is fundamental combinational logic, which is KA Core. SDF-Fundamentals, topic 3, includes selection and iteration, which use conditions. AR-Representation, topic 3, is reviewed in the warm-up.

The coverage is introductory and does not complete any CS Core or KA Core unit.
-->

---
minutes: 0.5
---

# Coming up: Chapter 3, continued

<div class="cols">
<div class="card blue">

### Next time

- Chapter 3, continued
- A circuit that can **add** numbers

</div>
<div class="card orange">

### Try it at home

- Find a rule in your day that uses **AND**, **OR** or **NOT**
- Write its **truth table**

</div>
</div>

<Credit />

<!--
The next lecture continues Chapter 3 and builds a circuit that adds numbers.

An optional exercise for home is to find a rule from daily life and write its truth table. For example: "I take an umbrella if it is raining AND I am walking" has two inputs and four rows, and only one row is true.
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
