---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1500 – Adders, Multiplexors and Decoders
info: |
  How can gates add two numbers, and how does a computer choose what to do
  next? You will build a circuit that adds, and meet two circuits that make
  choices: the multiplexor and the decoder.
layout: cover
minutes: 0.5
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1500</div>

# Gates can <span class="hl">add and choose</span>

<p class="cover-course">Introduction to Computer Science</p>

<div class="cover-topics">
  <span>Adders</span>
  <span>Multiplexors</span>
  <span>Decoders</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <path d="M110 96 V130 M210 96 V130 M160 200 V232 M84 165 H40" fill="none" stroke="#c2410c" stroke-width="6" />
    <rect x="84" y="128" width="152" height="74" rx="14" fill="#eef2ff" stroke="#3730a3" stroke-width="5" />
    <text x="160" y="176" text-anchor="middle" class="cover-art-obj" style="font-size: 32px">ADD</text>
    <g fill="#fff7ed" stroke="#c2410c" stroke-width="4"><rect x="84" y="44" width="52" height="52" rx="10" /><rect x="184" y="44" width="52" height="52" rx="10" /><circle cx="160" cy="258" r="27" /><circle cx="34" cy="165" r="27" /></g>
    <g text-anchor="middle"><text x="110" y="81" class="cover-art-obj" style="font-size: 32px">1</text><text x="210" y="81" class="cover-art-obj" style="font-size: 32px">1</text><text x="160" y="269" class="cover-art-obj" style="font-size: 32px">0</text><text x="34" y="176" class="cover-art-obj" style="font-size: 32px">1</text></g>
  </svg>
</div>
</div>

<!--
This lecture uses the gates from the last lecture to build three useful circuits. The first one adds numbers. The other two make choices: a multiplexor chooses a value, and a decoder chooses an output line.

The drawing shows a small adder. Both inputs at the top are 1. The sum digit below is 0 and the carry on the left is 1, because 1 + 1 is 10 in binary.

CS2023 area: Architecture and Organization (AR).
-->

---
minutes: 1
---

# By the end of today, you can do four things

<div class="card">

- **Add** two binary numbers with carries <span class="tag">AR</span>
- **Build** a one-bit adder from a truth table <span class="tag">AR</span>
- **Explain** how one-bit adders form a bigger adder <span class="tag">AR</span>
- **Compare** a multiplexor and a decoder <span class="tag">AR</span>

</div>

<div class="callout">Last time: what gates are. Today: what gates can do together.</div>

<!--
There are four goals: add two binary numbers with carries, build a one-bit adder from its truth table, explain how one-bit adders are connected to add bigger numbers, and compare a multiplexor with a decoder.

AR is the CS2023 code for Architecture and Organization, the area about how computers are built.
-->

---
minutes: 1.5
---

# Warm-up: what do you remember?

<div class="cols center">
<div>

A **circuit** has input wires, gates and output wires.

**What decides the output of the circuits we built last time?**

</div>
<div>

<Quiz
  :options="['Only the inputs right now', 'The inputs now and the inputs before', 'The time of day']"
  :answer="0"
  explain="These circuits have no memory of the past."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is A. The outputs depend only on the current inputs. The circuit does not remember anything, which is also described as having no state.

A short review of the last lecture. A logic statement is either true or false. AND is true when both parts are true, OR is true when at least one part is true, and NOT gives the opposite. Transistors are tiny electrical switches, and a modern chip has billions of them. Transistors form gates. A circuit is made of input wires, gates and output wires.
-->

---
minutes: 1
---

# Predict first: what is 1 + 1 in binary?

<div class="cols center">
<div>

<div class="ex">1 + 1 = ?</div>

A wire can only carry **0** or **1**.

</div>
<div>

<Quiz
  :options="['2', '11', '10', '0']"
  :answer="2"
  explain="10 in binary is two. The answer needs two digits, so it needs two wires."
/>

</div>
</div>

<style>
.ex { margin: 14px 0; padding: 14px 20px; font-family: var(--slidev-font-mono); font-size: 40px; text-align: center; border-radius: 12px; background: #eef2ff; }
</style>

<!--
The answer is C, 10. In binary, 10 means one two and zero ones, which is two. The digit 2 does not exist in binary, and 11 is three.

The result has two digits. A wire carries one digit, so even the smallest adder needs two output wires: one for the sum digit and one for the carry.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# How can gates add?

Start with one column, then repeat it.

<!--
The first part builds a circuit that adds. The plan is to solve a small problem first, adding one column of digits, and then to repeat that solution for every column.
-->

---
minutes: 2
---

# The goal: a circuit that adds two numbers

<div class="cols center">
<div>

- **Input:** two unsigned **N-bit** numbers
- **Output:** one unsigned number, their **sum**

Unsigned means zero or more, with no minus sign.

</div>
<div>
<svg viewBox="0 0 430 300" role="img" aria-label="A box named ADD. The inputs 00101 and 01001 go in at the top. The output 01110 comes out at the bottom.">
  <path d="M120 66 V112 M310 66 V112 M215 192 V232" stroke="#0f172a" stroke-width="4" />
  <rect x="50" y="112" width="330" height="80" rx="14" fill="#eef2ff" stroke="#3730a3" stroke-width="4" />
  <g text-anchor="middle" fill="#0f172a"><text x="215" y="163" style="font-size: 32px; font-weight: 700">ADD</text><text x="120" y="52" style="font-size: 32px; font-weight: 700; font-family: var(--slidev-font-mono)">00101</text><text x="310" y="52" style="font-size: 32px; font-weight: 700; font-family: var(--slidev-font-mono)">01001</text><text x="215" y="268" style="font-size: 32px; font-weight: 700; font-family: var(--slidev-font-mono); fill: #c2410c">01110</text><text x="120" y="18" style="font-size: 20px">5</text><text x="310" y="18" style="font-size: 20px">9</text><text x="215" y="294" style="font-size: 20px">14</text></g>
</svg>
</div>
</div>

<div class="callout">First step: a one-bit adder, called <b>1-ADD</b>.</div>

<!--
The full adder circuit takes two unsigned numbers with N bits each and gives their sum. Unsigned means that the numbers have no sign, so they are zero or positive.

In the drawing N is 5. The inputs are 00101, which is 5, and 01001, which is 9. The output is 01110, which is 14.

A circuit with ten inputs would need a truth table with 1,024 rows. That is too much work, so the problem is divided into smaller parts. The first part is a circuit that adds only one column. It is called 1-ADD.
-->

---
minutes: 3
---

# Try it: add one column at a time

<AddByHand />

<!--
Binary addition works like decimal addition on paper. It starts on the right, and a carry moves to the next column on the left.

For 5 + 9, the ones column is 1 + 1, which is 10 in binary: write 0 and carry 1. The next column is 1 + 0 + 0 = 1. The third column is 1 + 0 = 1. The fourth column is 0 + 1 = 1. The last column is 0. The result is 01110, which is 14.

For 6 + 7, the columns from right to left are: 0 + 1 = 1, then 1 + 1 = 10 (write 0, carry 1), then 1 + 1 + 1 = 11 (write 1, carry 1), then 1 + 0 + 0 = 1, then 0. The result is 01101, which is 13.

Every column does the same job: add up to three bits, write one digit, and pass on a carry.
-->

---
minutes: 1.5
---

# One column: three inputs, two outputs

<div class="cols wide-left center">
<div>
<svg viewBox="0 0 520 300" role="img" aria-label="The 1-ADD box. a and b enter at the top, the carry in enters on the right, the sum leaves at the bottom and the carry out leaves on the left.">
  <path d="M210 56 V100 M310 56 V100 M380 145 H430 M140 145 H90 M260 190 V234" stroke="#0f172a" stroke-width="4" />
  <rect x="140" y="100" width="240" height="90" rx="14" fill="#eef2ff" stroke="#3730a3" stroke-width="4" />
  <g text-anchor="middle" fill="#0f172a"><text x="260" y="156" style="font-size: 32px; font-weight: 700">1-ADD</text><g style="font-size: 30px; font-weight: 700"><text x="210" y="44">aᵢ</text><text x="310" y="44">bᵢ</text><text x="458" y="154">cᵢ</text></g><g style="font-size: 30px; font-weight: 700; fill: #c2410c"><text x="260" y="266">sᵢ</text><text x="50" y="154">cᵢ₊₁</text></g><g style="font-size: 20px"><text x="458" y="184">carry in</text><text x="50" y="184">carry out</text><text x="260" y="293">sum digit</text></g></g>
</svg>
</div>
<div>

**Input**

- **aᵢ** and **bᵢ**: one bit of each number
- **cᵢ**: the carry that comes in

**Output**

- **sᵢ**: the sum digit
- **cᵢ₊₁**: the new carry digit

</div>
</div>

<!--
The 1-ADD circuit does the work of one column. The small letter i is the number of the column.

It has three inputs: a i and b i are the bits of the two numbers in this column, and c i is the carry from the column on the right. It has two outputs: s i is the sum digit that is written under the column, and c i plus 1 is the new carry for the next column on the left.
-->

---
minutes: 3.5
---

# Your turn: fill in the table for 1-ADD

<AdderTable />

<!--
The truth table has three inputs, so it has eight rows. For each row, count the 1s and write the count in binary with two digits. The left digit is the carry and the right digit is the sum.

The rows in order: 0 0 0 gives sum 0 and carry 0. 0 0 1 gives sum 1 and carry 0. 0 1 0 gives sum 1 and carry 0. 0 1 1 gives sum 0 and carry 1. 1 0 0 gives sum 1 and carry 0. 1 0 1 gives sum 0 and carry 1. 1 1 0 gives sum 0 and carry 1. 1 1 1 gives sum 1 and carry 1.

The sum is 1 when the number of 1s is odd. The carry is 1 when there are at least two 1s.
-->

---
minutes: 2.5
---

# Sum of products turns the table into gates

<div class="cols">
<div class="card blue">

### Sum: 4 true rows

| a b c | Product |
| --- | --- |
| 0 0 1 | ~a · ~b · c |
| 0 1 0 | ~a · b · ~c |
| 1 0 0 | a · ~b · ~c |
| 1 1 1 | a · b · c |

</div>
<div class="card orange">

### Carry: 4 true rows

| a b c | Product |
| --- | --- |
| 0 1 1 | ~a · b · c |
| 1 0 1 | a · ~b · c |
| 1 1 0 | a · b · ~c |
| 1 1 1 | a · b · c |

</div>
</div>

<div class="callout">Then combine the four products of each output with <b>OR</b>.</div>

<style>
.slidev-layout.slidev-layout table { font-size: 22px; margin: 0; }
.slidev-layout.slidev-layout td, .slidev-layout.slidev-layout th { padding: 5px 12px; }
</style>

<!--
This is the sum-of-products algorithm from the last lecture. It finds the rows where the output is 1, writes a product for each row, and combines the products with OR. In these tables c is the carry in.

Sum = (~a · ~b · c) + (~a · b · ~c) + (a · ~b · ~c) + (a · b · c).

Carry out = (~a · b · c) + (a · ~b · c) + (a · b · ~c) + (a · b · c).

There are two outputs, so the algorithm runs twice.
-->

---
minutes: 2.5
---

# Try it: the complete 1-ADD circuit

<AdderCircuit mode="sop" />

<!--
This is the 1-ADD circuit from sum of products. The inputs a, b and c are at the top, and c is the carry in. Each input has a second line with a NOT gate, which carries the opposite value. Orange lines carry 1 and gray lines carry 0.

Each of the eight rows of gates makes one product. The upper four make the sum and the lower four make the carry. The OR gates on the right combine them.

The circuit has 3 NOT gates, 16 AND gates and 6 OR gates, 25 in total. For any input, at most one product in each group is 1, because the inputs match only one row of the table.
-->

---
minutes: 2.5
---

# The same job with only five gates

<AdderCircuit mode="xor" />

<div class="callout"><b>XOR</b>: the output is 1 when the two inputs are <b>different</b>.</div>

<style>
.slidev-layout.slidev-layout .callout { margin-top: 10px; }
</style>

<!--
This circuit does the same job as the previous one, with 5 gates instead of 25. It uses a new gate called XOR, which is short for exclusive or. Its output is 1 when exactly one input is 1, so when the inputs are different. Its symbol looks like OR with an extra curved line.

The upper path makes the sum: a XOR b, and then the result XOR the carry in. The lower path makes the carry out: it is 1 when a and b are both 1, or when the carry in is 1 and exactly one of a and b is 1.

Two different circuits can have the same truth table. Fewer gates usually mean less space and less energy.
-->

---
minutes: 2.5
---

# To add N bits, repeat 1-ADD N times

<div class="card">
<ol>
<li><b>Input:</b> aₙ₋₁ … a₁ a₀ and bₙ₋₁ … b₁ b₀</li>
<li><b>Pair up</b> the bits: a₀ with b₀, a₁ with b₁, and so on</li>
<li>Run 1-ADD on <b>a₀ and b₀</b>, with the carry in <b>c₀ = 0</b></li>
<li>Send the carry out <b>c₁</b> to the next 1-ADD</li>
<li><b>Repeat</b> for every pair</li>
</ol>
</div>

<div class="callout">a₀ and b₀ are the <b>least significant</b> bits: the ones place.</div>

<!--
This is the algorithm for adding two N-bit numbers. The bits of the first number are named a n minus 1 down to a 0, and the bits of the second number are named the same way with b. The bits a 0 and b 0 are the least significant bits, which means the ones place on the right.

Bits in the same place are paired. The first 1-ADD gets a 0, b 0 and a fixed carry of 0, because nothing comes before the first column. Its carry out, c 1, goes into the second 1-ADD, and so on.

The algorithm uses sequence and iteration, two of the building blocks from the first lecture.
-->

---
minutes: 3
---

# Try it: a 4-bit adder

<RippleAdder />

<!--
Four 1-ADD boxes are connected in a row. The inputs are switches: a and b for each column. The column on the right is the ones place, and its carry in is always 0. Each box sends its carry to the box on its left.

The starting example is 0101 + 0011, which is 5 + 3. A carry moves through three boxes, and the result is 01000, which is 8.

The largest possible example is 1111 + 1111, which is 15 + 15 = 30, or 11110. The result needs five bits, so the last carry becomes the fifth output.
-->

---
minutes: 1.5
---

# The complete ADD circuit is a chain

<svg viewBox="0 0 900 290" role="img" aria-label="A chain of 1-ADD boxes from right to left. The first carry is 0. Each carry goes to the next box. The last carry is the highest output bit.">
  <g stroke="#0f172a" stroke-width="3" fill="none"><path d="M196 52 V100 M264 52 V100 M476 52 V100 M544 52 V100 M676 52 V100 M744 52 V100 M230 168 V222 M510 168 V222 M710 168 V222" /></g>
  <g stroke="#c2410c" stroke-width="4" fill="none"><path d="M818 134 H770 M650 134 H570 M450 134 H408 M332 134 H290 M170 134 H80 V222" /></g>
  <g fill="#eef2ff" stroke="#3730a3" stroke-width="4"><rect x="170" y="100" width="120" height="68" rx="12" /><rect x="450" y="100" width="120" height="68" rx="12" /><rect x="650" y="100" width="120" height="68" rx="12" /></g>
  <g text-anchor="middle" fill="#0f172a" style="font-size: 25px; font-weight: 700"><text x="230" y="143">1-ADD</text><text x="510" y="143">1-ADD</text><text x="710" y="143">1-ADD</text><text x="370" y="140">• • •</text>
  <text x="190" y="40">aₙ₋₁</text><text x="270" y="40">bₙ₋₁</text><text x="476" y="40">a₁</text><text x="544" y="40">b₁</text><text x="676" y="40">a₀</text><text x="744" y="40">b₀</text><text x="230" y="252">sₙ₋₁</text><text x="510" y="252">s₁</text><text x="710" y="252">s₀</text></g>
  <g text-anchor="middle" fill="#c2410c" style="font-size: 25px; font-weight: 700"><text x="840" y="143">0</text><text x="610" y="122">c₁</text><text x="428" y="122">c₂</text><text x="125" y="122">cₙ</text><text x="80" y="252">sₙ</text></g>
</svg>

<div class="callout"><b>N</b> bits in, <b>N + 1</b> bits out: the last carry is the extra bit.</div>

<!--
This is the general picture of the ADD circuit for any number of bits. The chain goes from right to left, like addition on paper. The first carry on the right is 0. Each box sends its carry to the next box. The dots stand for the boxes in between.

The inputs have N bits. The result can need one more bit, so the last carry c n becomes the highest output bit, s n. If a computer keeps only N bits, the last carry does not fit. That is called overflow.

The same circuit also adds two's complement numbers, without knowing that they have a sign. This is the reason why two's complement is the standard.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# How does a circuit choose a value?

Meet the multiplexor.

<!--
An adder calculates. A computer also needs circuits that make choices. The second part explains the multiplexor, which chooses one value from many.
-->

---
minutes: 1.5
---

# Control circuits make the decisions

<div class="cols">
<div>

Control circuits:

- **Make decisions**
- Set the **order of operations**
- **Select** data values

</div>
<div class="card blue">

### Like a traffic officer

Many numbers want to go to the arithmetic unit.

A control circuit decides **which one goes now**.

</div>
</div>

<div class="callout">Two important ones: the <b>multiplexor</b> and the <b>decoder</b>.</div>

<!--
Control circuits do not calculate results. They make decisions, determine the order of operations, and select the data values that are used.

The arithmetic logic unit, or ALU, does the calculations. Sometimes it adds two registers. Sometimes it adds a register and a fixed number that is written in the instruction, which is called an immediate value. Something must choose which number goes to the ALU. That circuit works like a traffic officer, who lets one car pass while the others wait. The control unit sends the signal that says which one.
-->

---
minutes: 2
---

# A multiplexor selects one of many inputs

<div class="cols wide-left center">
<div>
<svg viewBox="0 0 520 320" role="img" aria-label="A multiplexor. Many input lines enter on the left, selector lines enter at the bottom, and one output line leaves on the right.">
  <g stroke="#64748b" stroke-width="4"><path d="M130 60 H210 M130 160 H210 M130 210 H210" /></g>
  <path d="M130 110 H210 M330 135 H400" stroke="#c2410c" stroke-width="6" />
  <path d="M245 236 V282 M290 214 V282" stroke="#3730a3" stroke-width="4" />
  <path d="M210 24 L330 74 V196 L210 246 Z" fill="#eef2ff" stroke="#3730a3" stroke-width="4" stroke-linejoin="round" />
  <path d="M212 110 Q270 110 328 135" fill="none" stroke="#c2410c" stroke-width="5" stroke-dasharray="8 6" />
  <g fill="#0f172a" style="font-size: 22px; font-weight: 700"><text x="248" y="172">MUX</text><text x="0" y="128">2ᴺ inputs</text><text x="408" y="143">1 output</text><text x="180" y="308">N selector lines</text></g>
</svg>
</div>
<div>

- **2ᴺ** input lines
- **N** selector lines
- **1** output line

Each input line has its own **selector pattern**. The selected value goes to the output.

</div>
</div>

<!--
A multiplexor, or MUX for short, selects one of many inputs. It has 2 to the power N input lines, N selector lines and one output line. With 2 selector lines there are 4 input lines. With 3 selector lines there are 8.

Each input line corresponds to a unique pattern on the selector lines. The value of that input line is passed to the output. The other inputs are ignored.

In the drawing, the orange line is the selected input. A TV remote is a similar idea: many channels are available, and the channel number chooses the one that is shown.
-->

---
minutes: 2.5
---

# Try it: one selector, two inputs

<SelectLab kind="mux" :n="1" />

<!--
This is a 2-to-1 multiplexor. The data inputs are IN1 and IN2, and the selector is SEL. When SEL is 0 the output is IN1. When SEL is 1 the output is IN2.

As an expression: Output = (IN1 · ~SEL) + (IN2 · SEL). The upper AND gate gets the opposite of SEL, so it lets IN1 pass only when SEL is 0. The lower AND gate gets SEL, so it lets IN2 pass only when SEL is 1. The OR gate combines the two.

An AND gate works like a door: with a 0 on one input the output is always 0, and with a 1 the other input passes through.
-->

---
minutes: 2.5
---

# Try it: two selectors, four inputs

<SelectLab kind="mux" :n="2" />

<!--
This is a 4-to-1 multiplexor. The data inputs are D0, D1, D2 and D3, and the selectors are S1 and S0. The pattern 00 selects D0, 01 selects D1, 10 selects D2, and 11 selects D3. The pattern is the number of the input in binary.

Output = (D0 · ~S1 · ~S0) + (D1 · ~S1 · S0) + (D2 · S1 · ~S0) + (D3 · S1 · S0).

Each AND gate here has three inputs. It gives 1 only when all three are 1, so it does the work of two ordinary AND gates. The OR gate has four inputs.

Changing a data input that is not selected does not change the output. Real multiplexor chips often have one more input called enable, E, which switches the whole circuit on or off.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# How does a circuit choose a line?

Meet the decoder.

<!--
The third part explains the decoder. A multiplexor chooses which value comes in. A decoder chooses which output line is switched on.
-->

---
minutes: 1.5
---

# A decoder turns on exactly one output

<div class="cols wide-left center">
<div>
<svg viewBox="0 0 570 300" role="img" aria-label="A decoder. N input lines enter on the left. Many output lines leave on the right, and only one of them is 1.">
  <path d="M120 110 H190 M120 180 H190" stroke="#3730a3" stroke-width="4" />
  <g stroke="#64748b" stroke-width="4"><path d="M340 60 H400 M340 175 H400 M340 230 H400" /></g><path d="M340 117 H400" stroke="#c2410c" stroke-width="6" />
  <rect x="190" y="26" width="150" height="238" rx="14" fill="#eef2ff" stroke="#3730a3" stroke-width="4" />
  <g fill="#0f172a" style="font-size: 23px; font-weight: 700"><text x="265" y="153" text-anchor="middle">Decoder</text><text x="0" y="153">N inputs</text><text x="410" y="68">0</text><text x="410" y="126" style="fill: #c2410c">1</text><text x="410" y="183">0</text><text x="410" y="238">0</text><text x="436" y="153">2ᴺ outputs</text></g>
</svg>
</div>
<div>

- **N** input lines
- **2ᴺ** output lines

Each output line has its own **input pattern**.

The chosen line is **1**. All others are **0**.

</div>
</div>

<div class="callout">Like a mail sorter: read the address, choose one mailbox.</div>

<!--
A decoder sends a signal out on only one output line, and its input chooses which one. It has N input lines and 2 to the power N output lines. Each output line corresponds to a unique pattern on the input lines. The chosen output is 1 and all the others are 0.

A decoder works like a mail sorter who reads the address on a letter and puts it into one mailbox. Computers use decoders in memory in the same way: the address goes in, and one memory cell is selected.
-->

---
minutes: 2
---

# Try it: two inputs, four outputs

<SelectLab kind="decoder" :n="2" />

<!--
This is a 2-to-4 decoder. The inputs are i1 and i0. The outputs are d0, d1, d2 and d3.

The input 00 turns on d0, 01 turns on d1, 10 turns on d2, and 11 turns on d3. The input is the number of the output line in binary.

Each output is one product: d0 = ~i1 · ~i0, d1 = ~i1 · i0, d2 = i1 · ~i0, and d3 = i1 · i0. Exactly one of these is true for any input.
-->

---
minutes: 2
---

# Three inputs give eight outputs

<SelectLab kind="decoder" :n="3" />

<!--
This is a 3-to-8 decoder. The inputs are x, y and z, and the outputs are D0 to D7. The idea is the same as before: there is one AND gate for each pattern. An AND gate with three inputs gives 1 only when all three are 1.

D0 = ~x · ~y · ~z, D1 = ~x · ~y · z, D2 = ~x · y · ~z, D3 = ~x · y · z, D4 = x · ~y · ~z, D5 = x · ~y · z, D6 = x · y · ~z, and D7 = x · y · z.

For example, the input 101 is five, so only D5 is 1. One more input line doubles the number of outputs. With 4 inputs there would be 16 outputs.
-->

---
minutes: 1.5
---

# Decoders pick the right operation

<svg viewBox="0 0 900 300" role="img" aria-label="The code 0010 enters a decoder. Output line 2 turns on and activates the ADD circuit. The other circuits stay off.">
  <path d="M170 150 H270" stroke="#3730a3" stroke-width="5" />
  <g stroke="#64748b" stroke-width="3"><path d="M430 46 H610 M430 116 H610 M430 256 H610" /></g><path d="M430 186 H610" stroke="#c2410c" stroke-width="6" />
  <rect x="270" y="16" width="160" height="270" rx="14" fill="#eef2ff" stroke="#3730a3" stroke-width="4" />
  <g fill="#fff" stroke="#64748b" stroke-width="3"><rect x="610" y="20" width="250" height="52" rx="10" /><rect x="610" y="90" width="250" height="52" rx="10" /><rect x="610" y="230" width="250" height="52" rx="10" /></g>
  <rect x="610" y="160" width="250" height="52" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="4" />
  <g fill="#0f172a" text-anchor="middle" style="font-size: 23px; font-weight: 700"><text x="350" y="158">Decoder</text><text x="85" y="160" style="font-size: 34px; font-weight: 700; font-family: var(--slidev-font-mono)">0010</text><text x="85" y="194" style="font-size: 20px">operation code</text><text x="735" y="194">ADD circuit: on</text><text x="735" y="54" style="font-weight: 400; font-size: 21px">another circuit: off</text><text x="735" y="124" style="font-weight: 400; font-size: 21px">another circuit: off</text><text x="735" y="264" style="font-weight: 400; font-size: 21px">another circuit: off</text></g>
  <g fill="#0f172a" text-anchor="middle" style="font-size: 20px; font-weight: 700"><text x="520" y="36">line 0</text><text x="520" y="106">line 1</text><text x="520" y="174" style="fill: #c2410c">line 2 = 1</text><text x="520" y="246">line 3</text></g>
</svg>

<div class="callout">The <b>code</b> turns on one line. The line turns on one <b>arithmetic circuit</b>.</div>

<!--
One use of a decoder is to select a single arithmetic instruction from its code. Every instruction has a number called the operation code, or opcode. The code goes into the decoder and activates one output line. That output line activates the corresponding arithmetic circuit.

In this example the code is 0010, which is two. Output line 2 becomes 1, and the ADD circuit is enabled. The other circuits stay off. A code with four bits has 16 possible patterns, so the full decoder has 16 output lines. The drawing shows only the first four. The numbers are an example, because every type of processor has its own codes.
-->

---
minutes: 2
---

# Multiplexors pick the right data

<svg viewBox="0 0 900 270" role="img" aria-label="Four registers enter a multiplexor. The selector 01 passes the value of register 1 to the arithmetic unit.">
  <g stroke="#64748b" stroke-width="3"><path d="M230 34 H360 M230 154 H360 M230 214 H360" /></g><path d="M230 94 H360 M470 124 H600" stroke="#c2410c" stroke-width="6" />
  <path d="M415 216 V240" stroke="#3730a3" stroke-width="4" />
  <path d="M360 8 L470 50 V198 L360 240 Z" fill="#eef2ff" stroke="#3730a3" stroke-width="4" stroke-linejoin="round" />
  <g fill="#fff" stroke="#64748b" stroke-width="3"><rect x="30" y="10" width="200" height="48" rx="10" /><rect x="30" y="130" width="200" height="48" rx="10" /><rect x="30" y="190" width="200" height="48" rx="10" /></g><rect x="30" y="70" width="200" height="48" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="4" />
  <rect x="600" y="74" width="250" height="100" rx="14" fill="#eef2ff" stroke="#3730a3" stroke-width="4" />
  <g fill="#0f172a" text-anchor="middle" style="font-size: 22px; font-weight: 700"><text x="130" y="42">Register 0</text><text x="130" y="102">Register 1</text><text x="130" y="162">Register 2</text><text x="130" y="222">Register 3</text><text x="415" y="132">MUX</text><text x="725" y="118">ALU</text><text x="725" y="150" style="font-size: 20px; font-weight: 400">does the arithmetic</text><text x="415" y="262">selector = 01</text></g>
</svg>

<div class="cols">
<div class="card orange">

**Multiplexor:** which **data**?

</div>
<div class="card blue">

**Decoder:** which **operation**?

</div>
</div>

<style>
.slidev-layout.slidev-layout .cols { margin-top: 16px; }
</style>

<!--
A multiplexor chooses one data value from a set, based on the selector pattern. Many data values flow into the multiplexor, and only the selected one comes out.

In the drawing, four registers are connected to a multiplexor. A register is a small, very fast storage place inside the processor. The selector is 01, so the value of register 1 goes to the ALU, the arithmetic logic unit.

The two circuits work together. The decoder uses the operation code to choose the operation, for example ADD. The multiplexor chooses the data for it. The control unit coordinates both, and the ALU performs the operation.
-->

---
minutes: 2.5
---

# Practice: adder, multiplexor or decoder?

<SortIt
  :bins="['Adder', 'Multiplexor', 'Decoder']"
  :items="[
    { text: 'Many values come in and one value goes out', bin: 1, why: 'The selector lines choose which value passes.' },
    { text: 'Exactly one output line is 1', bin: 2, why: 'The input pattern chooses the line.' },
    { text: 'It passes a carry to the next column', bin: 0, why: 'Each 1-ADD sends its carry to the left.' },
    { text: 'An address goes in and one mailbox is chosen', bin: 2, why: 'Memory uses a decoder in this way.' },
    { text: 'It sends register 1 to the ALU, and not register 2', bin: 1, why: 'It selects one data value from a set.' }
  ]"
/>

<!--
The answers with reasons:

Many values come in and one value goes out: multiplexor. The selector lines choose which value passes.

Exactly one output line is 1: decoder. The input pattern chooses the line.

It passes a carry to the next column: adder. Each 1-ADD sends its carry to the next one on the left.

An address goes in and one mailbox is chosen: decoder. Memory uses a decoder in this way.

It sends register 1 to the ALU, and not register 2: multiplexor. It selects one data value from a set.
-->

---
minutes: 1
---

# Four things to remember about today

- **1-ADD** adds one column: a sum digit and a carry
- A **chain** of 1-ADD circuits adds numbers of any size
- A **multiplexor** selects one of many **inputs**
- A **decoder** turns on one of many **outputs**

<!--
Four ideas summarize the lecture. The 1-ADD circuit adds one column and gives a sum digit and a carry. Connecting many 1-ADD circuits in a chain adds bigger numbers. A multiplexor selects one of many inputs and passes its value to the output. A decoder turns on exactly one of many outputs.
-->

---
hide: true
minutes: 0
---

# How today's circuits connect to CS2023

| In this lecture | CS2023 knowledge unit |
| --- | --- |
| Adder, multiplexor, decoder | AR-Logic 1a (KA Core) |
| Fewer gates for the same job | AR-Logic 5 (KA Core) |
| Adding unsigned numbers | AR-Representation 3 (CS Core) |
| Choosing operations and data | AR-Assembly 2 (CS Core) |

- **Dispositions:** self-directed, proactive (AR)

<p class="small">Numbers are topic numbers. Checked against the CS2023 Body of Knowledge (csed.acm.org). Introductory coverage; not full CS Core or KA Core treatment.</p>

<style>
.slidev-layout.slidev-layout table { font-size: 20px; }
.slidev-layout.slidev-layout li { font-size: 21px; }
.slidev-layout.slidev-layout .small { font-size: 18px; }
</style>

<!--
How this lecture maps to Computer Science Curricula 2023 (CS2023), checked against the Body of Knowledge published at csed.acm.org.

AR-Logic, topic 1a, is fundamental combinational logic, and topic 5 is physical constraints such as energy. Both are KA Core. AR-Representation, topic 3, covers unsigned, signed and two's complement numbers, and its seventh learning outcome is about a single adder that handles both signed and unsigned input. AR-Assembly, topic 2, is the control unit.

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
- Circuits that can **remember** a bit

</div>
<div class="card orange">

### Try it at home

- Add **0110 + 0011** on paper
- How many outputs does a decoder with **4** inputs have?

</div>
</div>

<Credit />

<!--
The next lecture continues Chapter 3. The circuits so far forget everything when their inputs change. The next circuits can remember a bit, and that is how memory works.

Answers to the optional exercises: 0110 + 0011 is 6 + 3 = 9, which is 1001. A decoder with 4 inputs has 2 to the power 4, or 16, outputs.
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
