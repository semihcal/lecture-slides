---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1600 – StdAudio Review and Array Examples
info: |
  We review StdAudio and the basics of arrays, then use arrays for things a
  single loop over input cannot do: computing the variance of a list of
  numbers. We finish with the three-line swap, a building block for
  rearranging arrays.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1600</div>

# Some answers need to see the numbers <span class="hl">twice</span>

<p class="cover-course">Introduction to Programming</p>

<div class="cover-topics">
  <span>StdAudio</span>
  <span>Arrays</span>
  <span>Variance</span>
  <span>Swapping</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <defs>
      <marker id="cover-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto">
        <path d="M0,0 L10,5 L0,10 z" fill="#c2410c" />
      </marker>
    </defs>
    <rect x="20" y="40" width="110" height="80" rx="14" fill="#eef2ff" stroke="#3730a3" stroke-width="3" />
    <text x="75" y="92" text-anchor="middle" class="cover-art-name" style="font-size: 30px">5</text>
    <text x="75" y="146" text-anchor="middle" class="cover-art-name" style="font-size: 22px">x</text>
    <rect x="190" y="40" width="110" height="80" rx="14" fill="#eef2ff" stroke="#3730a3" stroke-width="3" />
    <text x="245" y="92" text-anchor="middle" class="cover-art-name" style="font-size: 30px">9</text>
    <text x="245" y="146" text-anchor="middle" class="cover-art-name" style="font-size: 22px">y</text>
    <rect x="105" y="200" width="110" height="80" rx="14" fill="#fff7ed" stroke="#c2410c" stroke-width="3" />
    <text x="160" y="300" text-anchor="middle" class="cover-art-obj" style="font-size: 22px">temp</text>
    <path d="M90 124 L 130 194" fill="none" stroke="#c2410c" stroke-width="4" marker-end="url(#cover-arrow)" />
    <path d="M188 80 L 136 80" fill="none" stroke="#c2410c" stroke-width="4" marker-end="url(#cover-arrow)" />
    <path d="M190 194 L 230 126" fill="none" stroke="#c2410c" stroke-width="4" marker-end="url(#cover-arrow)" />
  </svg>
</div>
</div>

<!--
This lecture has three parts. First, a review of StdAudio and the sound-halves example. Second, back to arrays: creating them, indexing, and length. Third, array examples: computing the variance of a list of numbers, which needs to look at the numbers twice, and swapping two values with a three-line swap.

The drawing on the right shows the swap: two boxes, x holding 5 and y holding 9, and an orange box named temp below them. Three arrows show the three moves: x's value goes into temp, y's value goes into x, and temp's value goes into y.

CS2023 mapping (indicative, introductory coverage): primary knowledge area is Software Development Fundamentals (SDF) for arrays and basic algorithms; secondary is Mathematical and Statistical Foundations (MSF) for mean and variance.
-->

---
hide: true
minutes: 1
---

# By the end of today, you can do three things

<div class="card">

- **Explain** why some calculations need an array instead of a single pass over input <span class="tag">SDF</span>
- **Compute** the variance of an array of doubles <span class="tag">MSF</span>
- **Swap** two values with a temporary variable <span class="tag">SDF</span>

</div>

<!--
These are the three objectives for today. The tags are CS2023 knowledge area codes: SDF is Software Development Fundamentals and MSF is Mathematical and Statistical Foundations.
-->

---
minutes: 2
---

# Predict first: what are x and y at the end?

<div class="cols wide-left center">
<div>

```java
int x = 5;
int y = 9;
x = y;
y = x;
```

<p class="small">The goal was to swap them. Decide with a neighbor, then click.</p>

</div>
<div>

<Quiz
  :options="['x = 9, y = 5', 'x = 9, y = 9', 'x = 5, y = 5']"
  :answer="1"
  explain="x = 9, y = 9. x = y overwrites the 5 with 9, so when y = x runs, x already holds 9. The 5 is gone."
/>

</div>
</div>

<!--
The code sets x to 5 and y to 9, then tries to swap them with x = y followed by y = x.

The answer is that both end up 9. x = y copies 9 into x, overwriting the 5. Then y = x copies x, which is now 9, into y. The original 5 was never saved anywhere, so it is lost.

"x = 9, y = 5" is what was intended; getting it needs a third variable, which is today's last topic. "x = 5, y = 5" would happen if the lines ran in the other order.
-->

---
minutes: 1
---

# Last time: sound

<div class="cols center">
<div class="card blue">

### Sound waves

- Frequency is pitch, amplitude is volume

</div>
<div class="card orange">

### Sampling

- 44,100 doubles per second, from −1.0 to 1.0
- StdAudio: read, save, play

</div>
</div>

<!--
What did we talk about last time? Sound: waves, whose frequency sets the pitch and whose amplitude sets the volume; sampling a wave into 44,100 doubles per second, from -1.0 to 1.0; and the StdAudio class for reading, saving, and playing sound.
-->

---
layout: center
class: text-center
minutes: 1
---

# Questions about last time?

<!--
Time for questions about last lecture: sound, sampling, and StdAudio.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# StdAudio class

A quick review.

<!--
Part 1 of 3. A quick review of StdAudio.
-->

---
minutes: 1.5
---

# StdAudio methods: everything you'd want to do with sound

| Method | Use |
| --- | --- |
| `double[] read(String file)` | Read a WAV file into an array of doubles |
| `void save(String file, double[] input)` | Save an array of samples into a WAV file |
| `void play(String file)` | Play a WAV file |
| `void play(double[] input)` | Play an array of samples |

<p class="small">To do interesting things, manipulate the array. Add <code>StdAudio.java</code> to your project first.</p>

<!--
The StdAudio methods: read turns a WAV file into an array of doubles, save writes an array of samples to a WAV file, and the two play methods play either a file or an array. To do interesting things, you have to manipulate the array of samples. Make sure you added StdAudio.java to your project before trying to use it.
-->

---
minutes: 2
---

# Breaking a sound into parts: second half first, then first half

```java
double[] samples = StdAudio.read(file);
double[] switched = new double[samples.length];
for (int i = 0; i < samples.length / 2; ++i)
    switched[i + samples.length / 2] = samples[i];
for (int i = samples.length / 2; i < samples.length; ++i)
    switched[i - samples.length / 2] = samples[i];
StdAudio.play(switched);
```

<style>
.slidev-layout .slidev-code { font-size: 19px !important; }
</style>

<!--
What if we wanted to play the second half of a sound followed by the first half? I know: why would we want to do that? The code reads the samples and makes a new array, switched, of the same length. The first loop copies the first half of samples into the second half of switched, by adding half the length to each index. The second loop copies the second half of samples into the first half of switched, by subtracting half the length. Then switched is played. Last lecture's interactive showed these two loops on 20 samples.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# Back to arrays

Creating, indexing, and length.

<!--
Part 2 of 3. A review of array basics.
-->

---
minutes: 1
---

# Instantiating an array: `new` creates it with a specific size

```java
int[] list = new int[100];
```

- Declaring only makes a variable that **can hold** an array
- `new` **creates** the array: here, 100 ints

<!--
When you declare an array, you are only creating a variable that can hold an array. To use it, you have to create an array, supplying a specific size. int[] list = new int[100] creates an array of 100 ints, all starting at 0.
-->

---
minutes: 1
---

# Accessing elements: index with square brackets, from 0

<div class="cols center">
<div>

```java
list[9] = 142;
System.out.println(list[9]);
```

</div>
<div>

- `list[9]` behaves exactly like an **int variable**
- You can **read** from it and **store** into it
- Indexes go from **0** to **length − 1**

</div>
</div>

<!--
You can access an element of an array by indexing into it, using square brackets and a number. Once you have indexed into an array, that element behaves exactly like any other variable of that type: you can read values from it and store values into it. list[9] = 142 stores 142 in the tenth element, and the println prints it. Indexing starts at 0 and stops at 1 less than the length.
-->

---
minutes: 1
---

# The length of an array: `list.length`

```java
int[] list = new int[42];
int size = list.length;
// Prints 42
System.out.println("List has " + size + " elements");
```

<!--
When you instantiate an array, you specify the length. Sometimes, like in the case of args, you are given an array of unknown length; you can use its length member to find out. For new int[42], list.length is 42, and the code prints "List has 42 elements". Remember: no parentheses after length for arrays.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# Array examples

Variance and swapping.

<!--
Part 3 of 3. Two examples of what arrays make possible.
-->

---
minutes: 2
---

# Statistics: what needs to see the numbers more than once?

- We already **summed** numbers as a user typed them
- Sum and average need to see each number **only once**
- Not every operation works that way
- What operation needs to see the numbers **more than once**?

<!--
Recently, we showed you how to add a set of numbers together as they were input by a user. Although this is a useful technique, not every operation is possible that way. We can find the sum or the average of the numbers because we only need to see each number once: add it to a running total, then forget it.

What operation needs to see the numbers more than once? One that needs the average before it can process the numbers, and the average is only known after all the numbers have been seen. That operation is the variance, next. An array keeps all the numbers, so a program can go through them again.
-->

---
minutes: 2
---

# Variance: the average squared distance from the average

$$\sigma^2 = \frac{1}{n}\sum_{i=0}^{n-1}\left(x_i - \mu\right)^2$$

- μ is the **average** of the numbers
- Each number's **distance** from the average is squared, then those are averaged
- Small variance: numbers are **close together**; large: **spread out**

<!--
The variance measures how spread out a list of numbers is. In the formula, mu is the average of the n numbers. For each number x sub i, take its distance from the average, x sub i minus mu, and square it; then average those squares by adding them up and dividing by n. The result is sigma squared, the variance. (The original slide shows this formula as an equation image.)

Squaring makes every distance positive, so numbers below the average do not cancel out numbers above it. If all the numbers are equal, every distance is 0 and the variance is 0. The more spread out they are, the larger the variance. The square root of the variance is the standard deviation, sigma.

The formula needs mu before it can use any x sub i: that is why the numbers must be seen twice, once to find the average and once to measure the distances.
-->

---
minutes: 3
---

# Code for variance: two loops over the same array

```java {1-2|3-5|6-9|10}
double average = 0;
double variance = 0;
for (int i = 0; i < numbers.length; ++i)
    average += numbers[i];
average /= numbers.length;
for (int i = 0; i < numbers.length; ++i) {
    double temp = numbers[i] - average;
    variance += temp * temp;
}
variance /= numbers.length;
```

<style>
.slidev-layout .slidev-code { font-size: 19px !important; line-height: 1.4 !important; }
</style>

<!--
Given an array of doubles called numbers, here's the code for finding their variance.

Lines 1 and 2 start average and variance at 0. The first loop, lines 3 to 5, adds every number to average and then divides by the length: average now holds the mean, mu. The second loop, lines 6 to 9, goes through the same array again: for each number it computes temp, the distance from the average, and adds temp times temp, its square, to variance. Line 10 divides by the length, giving the average of the squares.

The second loop could not run without the first: it needs average, which is only correct after every number has been added. With input typed by a user, the numbers would be gone after the first pass; with an array, they are still there.
-->

---
minutes: 3
---

# Try it: move the numbers and watch the variance

<VarianceDemo />

<!--
The interactive has five numbers, each set with a slider from 0 to 10, shown as colored dots on a number line. The dashed line marks the average, and a colored bar shows each number's distance from it. The table lists each number, its distance from the average, and that distance squared; the variance underneath is the average of the squares.

It starts with 2, 4, 5, 6, and 8: the average is 5, the distances are -3, -1, 0, 1, and 3, the squares are 9, 1, 0, 1, and 9, and the variance is 20 divided by 5, which is 4. "All equal" makes every number 5: every distance is 0, and so is the variance. "Spread out" uses 0, 1, 5, 9, and 10: the average is still 5, but the variance jumps to 16.4.
-->

---
minutes: 2
---

# Swapping values: use a third, temporary location

- Swapping two variables is a **fundamental** operation
- The simplest way uses a **third variable** as a temporary location
- Like switching the contents of two **flasks** of chemicals: you need an empty third flask

<!--
Swapping the values of two variables is a fundamental operation in programming; sorting an array, for example, is mostly swapping. The simplest way to swap two variables involves using a third variable as a temporary location.

Think about what you would do if you had two flasks of chemicals and you wanted to switch their contents. Pouring one into the other would mix them. You need an empty third flask: pour x into temp, pour y into x, and pour temp into y. (The original slide shows this as a three-step drawing of flasks labeled x, y, and temp.)
-->

---
minutes: 2
---

# Three-line swap in code

```java {1|2|3}
int temp = x;
x = y;
y = temp;
```

<div class="callout">Save x first; then x can be overwritten safely.</div>

<!--
We can implement this algorithm in code, using a temporary variable. This kind of swap is often referred to as a three-line swap.

Line 1 copies x into temp: now the value of x is saved. Line 2 copies y into x: x's old value is overwritten, but temp still has it. Line 3 copies temp into y: y gets x's old value. With x = 5 and y = 9 at the start, temp becomes 5, x becomes 9, and y becomes 5.

Compared with the opening question, the only difference is saving x before overwriting it. Swapping two elements of an array works the same way, for example temp = list[i]; list[i] = list[j]; list[j] = temp.
-->

---
minutes: 3
---

# Try it: run the swap one line at a time

<SwapDemo />

<!--
The interactive runs the three-line swap with x = 5 and y = 9. "Run next line" runs one line; the line that will run next is marked, and the box that just changed is highlighted. After three lines, x is 9 and y is 5.

The checkbox "try it without temp" switches to the broken version from the opening question: x = y; y = x. After two lines, both boxes hold 9, and the message explains that the 5 was overwritten before it was saved anywhere.
-->

---
minutes: 2
---

# Check: what does this array look like afterwards?

<div class="cols wide-left center">
<div>

```java
int[] a = {3, 8, 1};
int temp = a[0];
a[0] = a[2];
a[2] = temp;
```

</div>
<div>

<Quiz
  :options="['{3, 8, 1}', '{1, 8, 3}', '{1, 8, 1}']"
  :answer="1"
  explain="{1, 8, 3}. The three-line swap exchanges a[0] and a[2]; a[1] is untouched."
/>

</div>
</div>

<!--
The code applies the three-line swap to the first and last elements of the array {3, 8, 1}.

The answer is {1, 8, 3}. temp saves a[0], which is 3. a[0] becomes a[2], which is 1. a[2] becomes temp, which is 3. The middle element, 8, is never touched.

{1, 8, 1} is what happens without temp, as in the opening question. {3, 8, 1} would mean nothing changed.
-->

---
hide: true
minutes: 2
---

# Four things to remember from today

- Sum and average need each number **once**; variance needs them **twice**
- An array keeps all the values so a program can **go through them again**
- Variance = the **average squared distance** from the average
- Swap with a **temporary variable**: `temp = x; x = y; y = temp;`

<!--
Summary. One: sum and average need to see each number once, but variance needs to see them twice. Two: an array keeps all the values, so a program can go through them as many times as it needs. Three: the variance is the average squared distance from the average. Four: to swap two values, save one in a temporary variable first: temp = x, x = y, y = temp.
-->

---
hide: true
minutes: 0
---

# How this lecture connects to CS2023

<div class="card small" style="color: var(--c-ink)">

- **Primary area:** Software Development Fundamentals (SDF)
- **Related area:** Mathematical and Statistical Foundations (MSF)
- **Competency:** process arrays with multiple passes, and swap values
- **Dispositions:** meticulous, persistent
- **Society and ethics:** not covered in this lecture
- **Accessibility:** labeled diagrams, text alternatives, full speaker notes

</div>

<p class="small">Indicative mapping. Introductory coverage; not full CS Core or KA Core treatment.</p>

<!--
This slide records how this lecture maps to Computer Science Curricula 2023 (CS2023), the ACM, IEEE Computer Society, and AAAI curricular guidelines.

The knowledge area mapping is indicative and has not been checked against the official Body of Knowledge at csed.acm.org. This lecture is introductory coverage and does not claim to satisfy CS Core or KA Core.
-->

---
minutes: 1
---

# Next time: more array examples and StdDraw

<div class="cols">
<div class="card blue">

### Next time

- More array examples
- **StdDraw**

</div>
<div class="card orange">

### Reminders

- Keep reading Chapter 6
- Keep working on **Project 3**

</div>
</div>

<Credit />

<!--
Next time: more array examples, and the StdDraw library for drawing. Reminders: keep reading Chapter 6 of the textbook, and keep working on Project 3.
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
