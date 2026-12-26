---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1500 – Numbers in Binary
info: |
  How does a computer write 42, –6 or a number with 23 zeros using only 0s and
  1s? You will convert numbers to binary and back, and see how negative, very
  big and very small numbers are stored.
layout: cover
minutes: 0.5
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1500</div>

# Every number fits into <span class="hl">0s and 1s</span>

<p class="cover-course">Introduction to Computer Science</p>

<div class="cover-topics">
  <span>Binary and decimal</span>
  <span>Negative numbers</span>
  <span>Floating point</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <g text-anchor="middle" style="font-size: 24px; font-weight: 700; fill: #c2410c"><text x="37" y="72">32</text><text x="86" y="72">16</text><text x="135" y="72">8</text><text x="184" y="72">4</text><text x="233" y="72">2</text><text x="282" y="72">1</text></g>
    <g fill="#eef2ff" stroke="#3730a3" stroke-width="4"><rect x="16" y="86" width="42" height="62" rx="8" /><rect x="65" y="86" width="42" height="62" rx="8" /><rect x="114" y="86" width="42" height="62" rx="8" /><rect x="163" y="86" width="42" height="62" rx="8" /><rect x="212" y="86" width="42" height="62" rx="8" /><rect x="261" y="86" width="42" height="62" rx="8" /></g>
    <g text-anchor="middle"><text x="37" y="129" class="cover-art-obj" style="font-size: 34px">1</text><text x="86" y="129" class="cover-art-obj" style="font-size: 34px">0</text><text x="135" y="129" class="cover-art-obj" style="font-size: 34px">1</text><text x="184" y="129" class="cover-art-obj" style="font-size: 34px">0</text><text x="233" y="129" class="cover-art-obj" style="font-size: 34px">1</text><text x="282" y="129" class="cover-art-obj" style="font-size: 34px">0</text></g>
    <text x="160" y="204" text-anchor="middle" style="font-size: 28px; font-weight: 600; fill: #0f172a">32 + 8 + 2 =</text>
    <rect x="105" y="222" width="110" height="74" rx="14" fill="#fff7ed" stroke="#c2410c" stroke-width="4" />
    <text x="160" y="275" text-anchor="middle" class="cover-art-obj" style="font-size: 46px">42</text>
  </svg>
</div>
</div>

<!--
This lecture is about numbers. It shows how a computer writes whole numbers, negative numbers, and very big or very small numbers with only 0s and 1s.

The drawing shows six bits, 1 0 1 0 1 0, under the values 32, 16, 8, 4, 2 and 1. The bits that are 1 are worth 32, 8 and 2, and together they make 42.

CS2023 area: Architecture and Organization (AR).
-->

---
minutes: 1
---

# By the end of today, you can do four things

<div class="card">

- **Convert** binary to decimal <span class="tag">AR</span>
- **Convert** decimal to binary <span class="tag">AR</span>
- **Write** a negative number in two’s complement <span class="tag">AR</span>
- **Explain** the three parts of a floating point number <span class="tag">AR</span>

</div>

<div class="callout">Last time: many meanings. Today: the rules for numbers.</div>

<!--
There are four goals: convert a binary number to decimal, convert a decimal number to binary, write a negative number with the two's complement rule, and explain the three parts of a floating point number.

A short review of last time. Symbols are empty vessels: their meaning comes from the rules that we create, and the choice of a representation is powerful. Telling two states apart, high or low, on or off, is easy and robust. Pictures can be raster, stored as a grid of pixel values, or vector, stored as functions. Sound is sampled: more samples and more bits for each sample give a more accurate copy.

Today we look at the rules for numbers. AR is the CS2023 code for Architecture and Organization.
-->

---
minutes: 1.5
---

# Predict first: what comes after 0 and 1?

<div class="cols center">
<div>

You count in **binary**. You may use only the symbols **0** and **1**.

<div class="count">0, 1, ?</div>

**What comes next?**

</div>
<div>

<Quiz
  :options="['2', '10', '11', 'Nothing, we are out of symbols']"
  :answer="1"
  explain="After 9 we write 10, because we run out of digits. In binary that happens after 1."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
.count { margin: 14px 0; padding: 10px; font-family: var(--slidev-font-mono); font-size: 44px; font-weight: 700; text-align: center; border: 3px solid var(--c-accent); border-radius: 12px; background: #eef2ff; }
</style>

<!--
The answer is B, 10. In decimal, after 9 there are no more digits, so we put a 1 in the next place and start again with 0: 10. In binary the digits run out after 1, so the same thing happens much earlier. The binary number 10 means two. It is read "one zero", not "ten".

2 is not possible, because it is not a binary symbol. 11 is the number after 10, and it means three.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# How do we write numbers in binary?

The same idea as our own numbers, with fewer digits.

<!--
The first part is about positive whole numbers: how binary numbers work, and how to convert in both directions.
-->

---
minutes: 1.5
---

# The radix tells how many digits we have

<div class="cols">
<div class="card orange">

### Decimal: radix 10

Ten digits: **0 1 2 3 4 5 6 7 8 9**

Places: 1, 10, 100, 1000 …

</div>
<div class="card blue">

### Binary: radix 2

Two digits: **0 1**

Places: 1, 2, 4, 8, 16 …

</div>
</div>

- The **radix** (or **base**) is the number of different digits, **including zero**
- A digit’s **position** decides its value
- Each place is worth a **power of the radix**

<!--
Radix notation, also called a base system, is a way of writing numbers. The radix, or base, is the total number of unique digits, including zero. The decimal system has radix 10, with the digits 0 to 9. The binary system has radix 2, with only 0 and 1.

The value of a digit depends on its position. In 505, the first 5 means five hundred and the last 5 means five. Each place value is a power of the radix: 1, 10, 100, 1000 in decimal and 1, 2, 4, 8, 16 in binary.

To avoid confusion we can write the base as a small number at the end: 10₂ is binary and means two, while 10₁₀ is decimal and means ten.
-->

---
minutes: 1.5
---

# Counting from 0 to 32 in binary

<div class="three">

| Binary | Decimal |
| ---: | ---: |
| 0 | 0 |
| **1** | **1** |
| **10** | **2** |
| 11 | 3 |
| **100** | **4** |
| 101 | 5 |
| 110 | 6 |
| 111 | 7 |
| **1000** | **8** |
| 1001 | 9 |
| 1010 | 10 |

| Binary | Decimal |
| ---: | ---: |
| 1011 | 11 |
| 1100 | 12 |
| 1101 | 13 |
| 1110 | 14 |
| 1111 | 15 |
| **10000** | **16** |
| 10001 | 17 |
| 10010 | 18 |
| 10011 | 19 |
| 10100 | 20 |
| 10101 | 21 |

| Binary | Decimal |
| ---: | ---: |
| 10110 | 22 |
| 10111 | 23 |
| 11000 | 24 |
| 11001 | 25 |
| 11010 | 26 |
| 11011 | 27 |
| 11100 | 28 |
| 11101 | 29 |
| 11110 | 30 |
| 11111 | 31 |
| **100000** | **32** |

</div>

<p class="small">The <b>bold</b> rows are 1, 2, 4, 8, 16, 32. What do their binary numbers have in common?</p>

<style>
.three { display: grid; grid-template-columns: repeat(3, 1fr); gap: 36px; }
.slidev-layout.slidev-layout .three table { margin: 0; font-size: 19px; }
.slidev-layout.slidev-layout .three td { padding: 2px 14px; font-family: var(--slidev-font-mono); line-height: 1.33; }
.slidev-layout.slidev-layout .three tr:has(td strong) { background: #fff7ed; }
.slidev-layout.slidev-layout .three th { padding: 2px 14px; }
</style>

<!--
The table counts from 0 to 32 in binary and in decimal.

The bold rows are the powers of two: 1, 2, 4, 8, 16 and 32. In binary each of them is a 1 followed only by zeros: 1, 10, 100, 1000, 10000 and 100000. In the same way, the decimal numbers 10, 100 and 1000 are a 1 followed by zeros.

The row just before a bold row contains only 1s. For example, 111 is 7 and 1111 is 15. All places are full, so the next number needs one more place.

Another pattern: every odd number ends in 1, and every even number ends in 0.
-->

---
minutes: 2
---

# Each place is worth more than the last

<div class="cols">
<div class="card orange">

### Decimal (base 10): 472

| 100 | 10 | 1 |
| :---: | :---: | :---: |
| **4** | **7** | **2** |

(4×100) + (7×10) + (2×1)

= 400 + 70 + 2 = **472**

</div>
<div class="card blue">

### Binary (base 2): 1011

| 2³ = 8 | 2² = 4 | 2¹ = 2 | 2⁰ = 1 |
| :---: | :---: | :---: | :---: |
| **1** | **0** | **1** | **1** |

(1×8) + (0×4) + (1×2) + (1×1)

= 8 + 0 + 2 + 1 = **11**

</div>
</div>

<div class="callout">Places grow by <b>10</b> times in decimal, and by <b>2</b> times in binary.</div>

<style>
.slidev-layout.slidev-layout .card { padding: 14px 18px; }
.slidev-layout.slidev-layout .card p { font-size: 22px; white-space: nowrap; }
.slidev-layout.slidev-layout th { font-size: 20px; white-space: nowrap; padding: 6px 8px; }
.slidev-layout.slidev-layout td { font-size: 28px; }
</style>

<!--
Each digit tells how many of its place value we have, and place values grow as powers of the radix.

In decimal, 472 is 4 hundreds, 7 tens and 2 ones: 400 + 70 + 2.

In binary, the places from right to left are 1, 2, 4, 8, 16 and so on. The number 1011 has one 8, no 4, one 2 and one 1. The sum is 8 + 0 + 2 + 1 = 11.

The place on the right is 2 to the power 0, which is 1. Any number except zero, raised to the power 0, is 1.
-->

---
minutes: 1.5
---

# Binary to decimal: add the places with a 1

<div class="work">

| Place | 2⁵ = 32 | 2⁴ = 16 | 2³ = 8 | 2² = 4 | 2¹ = 2 | 2⁰ = 1 |
| --- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Bit** | **1** | **0** | **1** | **0** | **1** | **0** |
| **Worth** | 32 | 0 | 8 | 0 | 2 | 0 |

</div>

<div class="ans">32 + 8 + 2 = <b>42</b></div>

1. Write the place values, starting with **1 on the right**
2. **Add** the places where the bit is **1**

<style>
.slidev-layout.slidev-layout .work th { font-size: 21px; white-space: nowrap; }
.slidev-layout.slidev-layout .work td { font-size: 26px; padding: 6px 10px; }
.ans { margin: 14px 0; font-size: 34px; text-align: center; }
</style>

<!--
The example converts 101010 to decimal. The place values are written above the bits, starting with 1 on the right and doubling each time: 1, 2, 4, 8, 16, 32.

Each bit is multiplied by its place value. From right to left: 0 times 1 is 0, 1 times 2 is 2, 0 times 4 is 0, 1 times 8 is 8, 0 times 16 is 0, and 1 times 32 is 32. The sum is 0 + 2 + 0 + 8 + 0 + 32 = 42.

There is a shortcut: a bit is only 0 or 1, so there is nothing to multiply. We add the places where the bit is 1.
-->

---
minutes: 2.5
---

# Try it: turn bits on to make a number

<BitSwitches />

<!--
Eight bits are shown with their place values from 128 down to 1. A bit that is on adds its place value to the sum.

The number 5 is 4 + 1, so the bits are 00000101. The number 19 is 16 + 2 + 1, or 00010011. The number 100 is 64 + 32 + 4, or 01100100.

A good way to find the bits is to start with the largest place that fits and then continue with what is left. For 100: 64 fits, 36 is left. 32 fits, 4 is left. 4 fits, and nothing is left.

There is only one way to make each number. With all eight bits on, the sum is 255, the largest number in one byte.
-->

---
minutes: 4
---

# Practice: binary to decimal

<ConvertPractice
  id="b2d"
  label="in decimal"
  :items="[
    { q: '10101', a: '21', steps: ['Places: 16  8  4  2  1', '16 + 4 + 1 = 21'] },
    { q: '110010', a: '50', steps: ['Places: 32  16  8  4  2  1', '32 + 16 + 2 = 50'] },
    { q: '11111111', a: '255', steps: ['Places: 128  64  32  16  8  4  2  1', '128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 255', 'Shortcut: one less than 256'] },
  ]"
/>

<!--
1. 10101 has five bits with the places 16, 8, 4, 2 and 1. The bits that are 1 are worth 16, 4 and 1, and the sum is 21.
2. 110010 has six bits. The places with a 1 are 32, 16 and 2, and the sum is 50.
3. 11111111 has eight bits, all 1. The sum of all places is 255. A shortcut: the next number is 100000000, which is 256, so eight 1s are one less, 255. This is the largest number that fits in one byte.
-->

---
minutes: 2.5
---

# Decimal to binary: keep dividing by 2

<DivideByTwo />

<style>
.slidev-layout.slidev-layout h1 { font-size: 34px; }
</style>

<!--
To convert a decimal number to binary, divide it by 2 and write down the remainder, which is always 0 or 1. Then divide the result by 2, and continue until the result is 0. The remainders, read from the bottom to the top, are the binary number.

For 47: 47 ÷ 2 = 23, remainder 1. 23 ÷ 2 = 11, remainder 1. 11 ÷ 2 = 5, remainder 1. 5 ÷ 2 = 2, remainder 1. 2 ÷ 2 = 1, remainder 0. 1 ÷ 2 = 0, remainder 1. From bottom to top the remainders are 1 0 1 1 1 1, so 47 is 101111. Check: 32 + 8 + 4 + 2 + 1 = 47.

For 10 the remainders are 0, 1, 0, 1. From bottom to top this gives 1010.

Why from the bottom? The first remainder tells whether the number is odd or even, which is the ones place, so it belongs on the right. The last remainder is the largest place, so it belongs on the left.
-->

---
minutes: 5
---

# Practice: decimal to binary

<ConvertPractice
  id="d2b"
  label="in binary"
  :items="[
    { q: '13', a: '1101', steps: ['13 → 6 r 1,  6 → 3 r 0,  3 → 1 r 1,  1 → 0 r 1', 'Read from the last to the first: 1101', 'Check: 8 + 4 + 1 = 13'] },
    { q: '42', a: '101010', steps: ['42 → 21 r 0,  21 → 10 r 1,  10 → 5 r 0', '5 → 2 r 1,  2 → 1 r 0,  1 → 0 r 1', 'Read from the last to the first: 101010', 'Check: 32 + 8 + 2 = 42'] },
    { q: '155', a: '10011011', steps: ['155 → 77 r 1,  77 → 38 r 1,  38 → 19 r 0,  19 → 9 r 1', '9 → 4 r 1,  4 → 2 r 0,  2 → 1 r 0,  1 → 0 r 1', 'Read from the last to the first: 10011011', 'Check: 128 + 16 + 8 + 2 + 1 = 155'] },
  ]"
/>

<!--
In the steps, "13 → 6 r 1" means that 13 divided by 2 is 6 with remainder 1.

1. 13: the remainders are 1, 0, 1, 1. Read from the last to the first they are 1101. Check: 8 + 4 + 1 = 13.
2. 42: the remainders are 0, 1, 0, 1, 0, 1. Read from the last to the first they are 101010. Check: 32 + 8 + 2 = 42. This is the same number as in the first example, now in the other direction.
3. 155: 155 ÷ 2 = 77 remainder 1, 77 ÷ 2 = 38 remainder 1, 38 ÷ 2 = 19 remainder 0, 19 ÷ 2 = 9 remainder 1, 9 ÷ 2 = 4 remainder 1, 4 ÷ 2 = 2 remainder 0, 2 ÷ 2 = 1 remainder 0, and 1 ÷ 2 = 0 remainder 1. Read from the last to the first they are 10011011. Check: 128 + 16 + 8 + 2 + 1 = 155.

Converting the answer back to decimal is the best way to check it.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# How do we store negative numbers?

There is no minus sign inside a computer.

<!--
The second part is about negative numbers. Memory holds only 0s and 1s, so there is no place for a minus sign.
-->

---
minutes: 1.5
---

# The challenge: how do we store –6?

A computer knows only **0** and **1**. We cannot just write “–” in front.

We need a **representation system**. There are three approaches:

<div class="ways">
<div class="card orange">

### 1. Sign & magnitude

The first bit is the sign

</div>
<div class="card orange">

### 2. One’s complement

Flip all the bits

</div>
<div class="card blue">

### 3. Two’s complement

Flip, then add 1: the **modern standard**

</div>
</div>

<style>
.ways { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 18px; }
.ways .card { padding: 16px; text-align: center; }
.ways h3 { font-size: 23px; white-space: nowrap; }
.slidev-layout.slidev-layout .ways p { font-size: 22px; }
</style>

<!--
Computers only know 0s and 1s. To store -6 in binary, putting a minus sign in front does not work, because a bit cannot be a minus sign. We need a representation system: a rule that decides which patterns stand for negative numbers.

There are three approaches: sign and magnitude, one's complement and two's complement. Almost all computers today use two's complement for whole numbers. The next slides show how each rule works and why the third one won.

In all three, the first bit shows the sign: 0 for positive and 1 for negative.
-->

---
minutes: 2.5
---

# Sign & magnitude: the first bit is the sign

<div class="cols center wheel">
<div>

- First bit: **0** = positive, **1** = negative
- The other bits: the size

<div class="ex"><b>0</b>110 = +6<br><b>1</b>110 = –6</div>

**Problem:** there are two zeros, **0** and **–0**, and adding goes wrong

</div>
<NumberWheel mode="sign" />
</div>

<style>
.slidev-layout.slidev-layout h1 { font-size: 34px; }
.wheel { grid-template-columns: 1fr 1fr; }
.ex { margin: 12px 0; padding: 10px 20px; font-family: var(--slidev-font-mono); font-size: 28px; line-height: 1.5; border-radius: 12px; background: #eef2ff; }
.ex b { color: var(--c-accent-2); }
</style>

<!--
In sign and magnitude, the leftmost bit is the sign: 0 is positive and 1 is negative. The other bits are the magnitude, which means the size. With four bits, 0110 is +6 and 1110 is -6.

The circle shows all eight patterns of three bits. The value of each pattern is in the box outside the circle. 000 is 0, 001 is 1, 010 is 2, 011 is 3, 100 is -0, 101 is -1, 110 is -2 and 111 is -3.

There are two problems. The first is that zero appears twice, as 000 and 100. The second appears when we add 1, which moves to the next pattern. From 0 to 3 it works, but -1 plus 1 gives -2 instead of 0. The computer would need special rules for negative numbers.

Adding 1 to 3 never works with three bits, in any of the three systems, because 4 is too big. This is called overflow.
-->

---
minutes: 2.5
---

# One’s complement: flip all the bits

<div class="cols center wheel">
<div>

- To make a number negative, **flip every bit**
- 0 becomes 1, and 1 becomes 0

<div class="ex">0110 = +6<br>1001 = –6</div>

**Better:** adding works more often

**Problem:** there are still two zeros

</div>
<NumberWheel mode="ones" />
</div>

<style>
.slidev-layout.slidev-layout h1 { font-size: 34px; }
.wheel { grid-template-columns: 1fr 1fr; }
.ex { margin: 12px 0; padding: 10px 20px; font-family: var(--slidev-font-mono); font-size: 28px; line-height: 1.5; border-radius: 12px; background: #eef2ff; }
</style>

<!--
In one's complement, a number becomes negative when all its bits are flipped: every 0 becomes 1 and every 1 becomes 0. With four bits, 0110 is +6 and 1001 is -6.

On the circle of three bits, 000 is 0, 001 is 1, 010 is 2, 011 is 3, 100 is -3, 101 is -2, 110 is -1 and 111 is -0.

Adding 1 now works for most negative numbers: -3 plus 1 is -2, and -2 plus 1 is -1. But zero still appears twice, as 000 and 111. Because of the second zero, -0 plus 1 gives 0 instead of 1.
-->

---
minutes: 2.5
---

# Two’s complement: flip the bits, then add 1

<div class="cols center wheel">
<div>

- **Flip** every bit, then **add 1**

<div class="ex">0110 = +6<br>1010 = –6</div>

**Advantages**

- Only **one zero**
- Arithmetic is **simpler and faster**

</div>
<NumberWheel mode="twos" />
</div>

<style>
.slidev-layout.slidev-layout h1 { font-size: 34px; }
.wheel { grid-template-columns: 1fr 1fr; }
.ex { margin: 12px 0; padding: 10px 20px; font-family: var(--slidev-font-mono); font-size: 28px; line-height: 1.5; border-radius: 12px; background: #eef2ff; }
</style>

<!--
Two's complement is the modern standard. To make a number negative, flip all the bits and add 1. With four bits, +6 is 0110. Flipping gives 1001, and adding 1 gives 1010, which is -6.

On the circle of three bits, 000 is 0, 001 is 1, 010 is 2, 011 is 3, 100 is -4, 101 is -3, 110 is -2 and 111 is -1.

There is only one zero. Its second pattern is now used for one more negative number, so three bits go from -4 to 3. Adding 1 is always correct, except from 3, where the result 4 does not fit in three bits. From 111, which is -1, adding 1 gives 000, which is 0.

Because of this, the computer can use the same adding circuit for positive and negative numbers. Arithmetic is simpler and faster.
-->

---
minutes: 2.5
---

# Try it: make a number negative

<FlipAddOne />

<!--
The demo shows the method with four bits. For 6: start with 0110, flip all the bits to get 1001, and add 1 to get 1010. This is -6.

Adding 1 in binary works like adding 1 in decimal. If the last bit is 0, it becomes 1. If it is 1, it becomes 0 and the 1 is carried to the next place. For example, for 4: 0100 is flipped to 1011, and adding 1 gives 1100. For 1: 0001 is flipped to 1110, and adding 1 gives 1111.

The same method also works backward. Flipping 1010 gives 0101, and adding 1 gives 0110, which is 6. This is how to read a negative number.
-->

---
minutes: 1.5
---

# In two’s complement, adding just works

<div class="cols center">
<div class="sum">

<div><span>+6</span><code>0110</code></div>
<div><span>–6</span><code>1010</code></div>
<div class="line"><span>0</span><code><s>1</s>0000</code></div>

</div>
<div>

**6 + (–6) = 0**, exactly as it should be

- We keep only **four bits**, so the extra 1 is dropped
- The **same circuit** adds positive and negative numbers

</div>
</div>

<div class="callout">Simple parts again: one adder does both jobs.</div>

<style>
.sum { padding: 16px 28px; border: 3px solid var(--c-accent); border-radius: 16px; background: #eef2ff; }
.sum div { display: flex; justify-content: space-between; align-items: center; padding: 4px 0; font-size: 34px; font-weight: 700; }
.sum .line { margin-top: 6px; padding-top: 10px; border-top: 4px solid #0f172a; }
.slidev-layout.slidev-layout .sum code { padding: 0; font-size: 38px; background: none; color: #0f172a; }
.sum s { color: #64748b; }
</style>

<!--
The example adds 6 and -6 in two's complement with four bits. From right to left: 0 + 0 = 0. 1 + 1 = 10 in binary, so write 0 and carry 1. 1 + 0 + 1 = 10, so write 0 and carry 1. 0 + 1 + 1 = 10, so write 0 and carry 1. The result is 1 0000. Only four bits are kept, so the extra 1 on the left is dropped, and the answer is 0000, which is 0.

The processor needs only one adding circuit for positive and negative numbers. With sign and magnitude, 0110 + 1110 would give 0100, which is 4, so extra circuits would be needed.

This is the engineering principle from the last lecture: build complex systems out of simple parts.
-->

---
minutes: 2.5
---

# Practice: which system is it?

<SortIt
  :bins="['Sign & magnitude', 'One’s complement', 'Two’s complement']"
  :items="[
    { text: '–6 is 1110', bin: 0, why: 'The first bit is the sign, and 110 is 6.' },
    { text: '–6 is 1001', bin: 1, why: 'All the bits of 0110 are flipped.' },
    { text: '–6 is 1010', bin: 2, why: 'The bits of 0110 are flipped, and 1 is added.' },
    { text: 'It has only one zero', bin: 2, why: 'The other two also have –0.' },
    { text: '–5 is 1010', bin: 1, why: 'All the bits of 0101 are flipped. The same pattern was –6 before!' },
  ]"
/>

<!--
1. 1110 as -6 is sign and magnitude: the first 1 is the sign, and 110 is 6.
2. 1001 as -6 is one's complement: it is 0110 with all bits flipped.
3. 1010 as -6 is two's complement: 0110 is flipped to 1001, and 1 is added.
4. Only two's complement has a single zero. Sign and magnitude and one's complement also have a pattern for -0.
5. 1010 as -5 is one's complement: +5 is 0101, and flipping gives 1010. In question 3 the same pattern meant -6. The bits alone do not tell us the value. We must know the rule.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# What about very big and very small numbers?

And numbers with a decimal point, like 6.5?

<!--
The third part is about numbers that are extremely big, extremely small, or not whole.
-->

---
minutes: 1.5
---

# Some numbers are awkward to write

<div class="card orange">

### Too big: Avogadro’s number

<div class="long">602,214,076,000,000,000,000,000</div>

</div>
<div class="card blue">

### Too small: the mass of an electron, in kg

<div class="long">0.00000000000000000000000000000091093837139</div>

</div>

<div class="callout">All those zeros! Scientists use <b>scientific notation</b> instead.</div>

<style>
.slidev-layout.slidev-layout .card { margin-bottom: 16px; padding: 14px 22px; }
.long { font-family: var(--slidev-font-mono); font-size: 27px; font-weight: 700; white-space: nowrap; }
</style>

<!--
Some numbers are too big to write comfortably. Avogadro's number, from chemistry, is 602,214,076,000,000,000,000,000. It is the number of particles in one mole of a substance.

Others are too small. The mass of an electron is 0.00000000000000000000000000000091093837139 kilograms. There are 30 zeros between the decimal point and the first 9. The value is from the 2022 CODATA list, published by NIST. A measured value always has a small uncertainty, here in the last digits.

Writing such numbers out is awkward, and it is easy to lose a zero. That is why scientists use scientific notation.
-->

---
minutes: 2
---

# Scientific notation moves the point

1. Move the point until **one digit** (not 0) is in front
2. Count the moves: that is the **exponent**

<div class="card orange">

602,214,076,000,000,000,000,000 = <b class="r">6.02214076 × 10²³</b>

<p class="how">The point moves 23 places to the <b>left</b>: exponent <b>23</b></p>

</div>
<div class="card blue">

0.00000000000000000000000000000091093837139 = <b class="r">9.1093837139 × 10⁻³¹</b>

<p class="how">The point moves 31 places to the <b>right</b>: exponent <b>–31</b></p>

</div>

<style>
.slidev-layout.slidev-layout .card { margin-top: 14px; padding: 12px 20px; }
.slidev-layout.slidev-layout .card p { margin: 2px 0; font-size: 20px; }
.r { display: block; font-size: 32px; }
</style>

<!--
In scientific notation we move the decimal point until exactly one digit, which is not zero, is in front of it. The exponent keeps track of how far the point moved.

For Avogadro's number the point moves 23 places to the left, so the exponent is 23, and the number is 6.02214076 times 10 to the power 23.

For the mass of an electron the point moves 31 places to the right, so the exponent is negative, -31. The mass is 9.1093837139 times 10 to the power -31 kilograms.

A large number has a positive exponent, and a number smaller than 1 has a negative exponent.
-->

---
minutes: 1.5
---

# Floating point: scientific notation in binary

<svg viewBox="0 0 870 196" role="img" aria-label="The number minus 1.101 times 2 to the power 2. The minus is the sign, the digits 101 after the point are the mantissa, and the small 2 at the top is the exponent.">
  <rect x="196" y="22" width="50" height="78" rx="10" fill="#eef2ff" stroke="#3730a3" stroke-width="4" /><rect x="326" y="22" width="148" height="78" rx="10" fill="#dcfce7" stroke="#166534" stroke-width="5" /><rect x="634" y="4" width="46" height="54" rx="10" fill="#fff7ed" stroke="#c2410c" stroke-width="4" />
  <g text-anchor="middle" style="font-size: 62px; font-weight: 700; fill: #0f172a"><text x="221" y="82">–</text><text x="286" y="82">1.</text><text x="400" y="82" style="font-size: 62px; letter-spacing: 6px; fill: #166534">101</text><text x="532" y="82">×</text><text x="604" y="82">2</text><text x="657" y="46" style="font-size: 38px; fill: #c2410c">2</text></g>
  <g fill="none" stroke-width="4"><path d="M221 102 V136 H140 V194" stroke="#3730a3" /><path d="M400 103 V194" stroke="#166534" stroke-width="5" /><path d="M657 60 V136 H730 V194" stroke="#c2410c" /></g>
</svg>

<div class="parts">
<div class="card blue">

### Sign

**+** or **–**

</div>
<div class="card man">

### Mantissa (fraction)

The **digits** after the point: **101**

</div>
<div class="card orange">

### Exponent

How far the **point** moves

</div>
</div>

<div class="callout">The <b>1</b> in front is always there, so it is not stored. Standard: <b>IEEE 754</b></div>

<style>
.slidev-layout.slidev-layout h1 { font-size: 34px; }
.slidev-layout.slidev-layout svg { display: block; width: 100%; }
.parts { display: grid; grid-template-columns: 1fr 1.25fr 1fr; gap: 16px; }
.parts .card { padding: 12px 14px; text-align: center; }
.parts h3 { font-size: 24px; white-space: nowrap; }
.slidev-layout.slidev-layout .parts p { font-size: 22px; }
.parts .man { border: 4px solid #166534; background: #dcfce7; }
.parts .man h3 { color: #166534; }
</style>

<!--
Floating point is scientific notation in binary. A number has three parts. The sign bit says whether the number is positive or negative. The exponent says how far to move the binary point. The mantissa, also called the fraction, holds the digits of the number in binary.

So: floating point = sign + digits + where the point floats.

The example is minus 1.101 times 2 to the power 2. Each part has its own box and a line to its explanation. The minus, in the blue box, is the sign. The digits 101 after the point, in the green box, are the mantissa. The small 2 at the top, in the orange box, is the exponent. The 1 in front of the point is not in the green box: in binary the first digit is always 1, so the computer does not store it. Some books use the word mantissa for all the digits, 1.101. The number uses powers of 2 instead of powers of 10, because the number is in binary.

IEEE 754 is the standard that almost all computers follow, so a number has the same bits on different machines. IEEE, pronounced "I triple E", is an organization of engineers.
-->

---
minutes: 3.5
---

# Try it: how –6.5 is stored

<FloatParts />

<!--
The demo stores -6.5 as a 32-bit floating point number in five steps.

1. In binary, 6.5 is 110.1. The part before the point, 110, is 6. The first place after the point is worth one half, so .1 is 0.5.
2. The point moves two places to the left, until one digit is in front: 1.101 times 2 to the power 2.
3. The number is negative, so the sign bit is 1.
4. The exponent is 2. The standard adds 127 to every exponent: 2 + 127 = 129, which is 10000001 in binary. Without this step, negative exponents would need their own sign. This is called excess-127.
5. The mantissa stores the digits after the point, 101, followed by zeros up to 23 bits. The 1 in front of the point is not stored, because in binary the first digit is always 1.

Together: 1 bit for the sign, 8 bits for the exponent and 23 bits for the mantissa make 32 bits, or 4 bytes: 1 10000001 10100000000000000000000.
-->

---
hide: true
minutes: 1.5
---

# Quick check: what does the exponent do?

<div class="cols center">
<div>

A floating point number has a **sign**, an **exponent** and a **mantissa**.

**What does the exponent tell us?**

</div>
<div>

<Quiz
  :options="['If the number is negative', 'How far the point moves', 'The digits of the number']"
  :answer="1"
  explain="The sign says plus or minus, and the mantissa has the digits."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is B. The exponent tells how far the binary point moves. Option A describes the sign bit, and option C describes the mantissa.
-->

---
minutes: 1
---

# See it for yourself

<div class="cols">
<div class="card blue">

### Converter

Type any number and see its sign, exponent and mantissa

<a href="https://numeral-systems.com/ieee-754-converter/" target="_blank">Open the IEEE 754 converter</a>

</div>
<div class="card orange">

### Watch at home (22 min)

A step-by-step video by Computer Science Lessons

<a href="https://www.youtube.com/watch?v=RuKkePyo9zk" target="_blank">Watch “IEEE 754 Standard for Floating Point Binary Arithmetic”</a>

</div>
</div>

<div class="callout">Try <b>–6.5</b> in the converter. Do you get the same bits?</div>

<!--
Two resources show more about floating point numbers.

The converter at numeral-systems.com shows the sign, the exponent and the mantissa of any number. For -6.5 it gives the bits from the last demo: 1, 10000001 and 101 followed by zeros.

The video "IEEE 754 Standard for Floating Point Binary Arithmetic", from the channel Computer Science Lessons, is about 22 minutes long. It explains the topic step by step and goes further than this lecture.
-->

---
minutes: 1
---

# Four things to remember about numbers

- **Binary to decimal:** add the places that have a 1
- **Decimal to binary:** divide by 2 and read the remainders **from the bottom up**
- **Two’s complement:** flip the bits, then add 1
- **Floating point:** sign, exponent and mantissa

<!--
Four ideas summarize the lecture. To read a binary number, add the place values where the bit is 1. To write a number in binary, divide by 2 again and again and read the remainders from the last to the first. To make a number negative in two's complement, flip all the bits and add 1. Floating point numbers store a sign, an exponent and a mantissa, like scientific notation in binary.
-->

---
hide: true
minutes: 0
---

# How this lecture connects to CS2023

| In this lecture | CS2023 knowledge unit |
| --- | --- |
| Radix, binary and decimal, conversion | AR-Representation 4 (CS Core) |
| Sign & magnitude, one’s and two’s complement | AR-Representation 3 (CS Core) |
| Floating point (IEEE 754) | AR-Representation 4b (CS Core) |
| Largest number in a byte, 32-bit layout | AR-Representation 2 (CS Core) |

- **Dispositions:** self-directed, proactive (AR)

<p class="small">Numbers are topic numbers. Checked against the CS2023 Body of Knowledge (csed.acm.org). Introductory coverage; not full CS Core or KA Core treatment.</p>

<style>
.slidev-layout.slidev-layout table { font-size: 20px; }
.slidev-layout.slidev-layout li { font-size: 21px; }
.slidev-layout.slidev-layout .small { font-size: 18px; }
</style>

<!--
How this lecture maps to Computer Science Curricula 2023 (CS2023), checked against the Body of Knowledge published at csed.acm.org.

AR-Representation, topic 2, is bits, bytes and words. Topic 3 is unsigned, signed and two's complement representations. Topic 4 is numeric data representation and number bases, and 4b is floating point. The lecture also works toward the unit's learning outcomes on how negative integers are stored in sign-magnitude and two's complement, and on translating numerical data from one format to another.

The coverage is introductory and does not complete any CS Core or KA Core unit.
-->

---
minutes: 0.5
---

# Coming up: Chapter 3

<div class="cols">
<div class="card blue">

### Next time

- We start **Chapter 3**

</div>
<div class="card orange">

### Try it at home

- Write your **age** in binary
- Last time, 10110001 was **–79** in two’s complement. Can you show why?

</div>
</div>

<Credit />

<!--
The next lecture starts Chapter 3.

Two optional questions for home. The first is to write your age in binary. For example, 19 is 10011, because 16 + 2 + 1 = 19.

The second returns to the last lecture, where 10110001 meant -79 in two's complement. The first bit is 1, so the number is negative. Flip the bits to get 01001110, and add 1 to get 01001111. This is 64 + 8 + 4 + 2 + 1 = 79, so the number is -79.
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
