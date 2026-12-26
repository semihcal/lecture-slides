---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1500 – Karel the Robot, Searching and Sorting
info: |
  How do you turn a big problem into pseudocode? You will guide a robot through
  a race with hurdles, one small instruction at a time. Then you will compare
  ways to search and sort, and see why some are much faster than others.
layout: cover
minutes: 0.5
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1500</div>

# Small steps, <span class="hl">big problems</span>

<p class="cover-course">Introduction to Computer Science</p>

<div class="cover-topics">
  <span>Karel the Robot</span>
  <span>Searching</span>
  <span>Sorting</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <path d="M10 262 H310" stroke="#0f172a" stroke-width="7" /><path d="M120 262 V130 M220 262 V196" stroke="#0f172a" stroke-width="10" />
    <path d="M40 230 H90 V92 H150 V230 H190 V160 H250 V230 H284" fill="none" stroke="#c2410c" stroke-width="7" stroke-linejoin="round" />
    <path d="M62 230 L18 204 L30 230 L18 256 Z" fill="#3730a3" />
    <circle cx="286" cy="230" r="20" fill="#fed7aa" stroke="#c2410c" stroke-width="5" />
  </svg>
</div>
</div>

<!--
This lecture uses top-down design to write pseudocode for a robot. Then it compares two ways to search a list, and looks at how to measure the work of an algorithm.

The drawing shows a robot, the blue arrow, that jumps over two hurdles and reaches the finish.

CS2023 areas: Software Development Fundamentals (SDF) and Algorithmic Foundations (AL).
-->

---
minutes: 1
---

# Today you will learn to do four things

<div class="card">

- **Break** a race into small instructions <span class="tag">SDF</span>
- **Trace** a robot program step by step <span class="tag">SDF</span>
- **Compare** sequential and binary search <span class="tag">AL</span>
- **Explain** how the work of an algorithm grows <span class="tag">AL</span>

</div>

<div class="callout">Last time: Pólya's four steps. Today: we use them to write pseudocode.</div>

<!--
There are four goals: break a race into small instructions, trace a robot program step by step, compare sequential search and binary search, and explain how the work of an algorithm grows when the list gets longer.

SDF is the CS2023 code for Software Development Fundamentals. AL is the code for Algorithmic Foundations.
-->

---
minutes: 1.5
---

# Warm-up: which step do people forget?

<div class="cols center">
<div>

Pólya: **understand**, **plan**, **carry out**, and one more step.

**What is the last step?**

</div>
<div>

<Quiz
  :options="['Start the next problem', 'Memorize the solution', 'Look back: check it and reuse it']"
  :answer="2"
  explain="Check the solution, think about it, and use it for new problems."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is C. The last step is to look back: verify the solution, reflect on it, and generalize it to new problems.

A short review of the last lecture. Understand the problem: what is asked, and what are the inputs and outputs? Devise a plan: choose a strategy, such as guess and check, working backwards, or pattern recognition. Carry out the plan: follow the algorithm systematically. Look back.

Effective problem solvers use flexibility, creativity and judgment. Algorithms are tools to apply rules with mastery, not pedantry.
-->

---
minutes: 1
---

# Predict first: find one name in 1,000

<div class="cols center">
<div>

1,000 names are **sorted** from A to Z. You may look at one name at a time.

**With a clever method, how many looks do you need at most?**

</div>
<div>

<Quiz
  :options="['10', '500', '1,000']"
  :answer="0"
  explain="Each look at the middle removes half of the names."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is A. The clever method looks at the name in the middle. If the wanted name comes earlier in the alphabet, the second half is ruled out. If it comes later, the first half is ruled out. Each look removes about half of the names: 1,000, then 500, 250, 125, and so on. After 10 looks, nothing is left.

This method is called binary search, and it is explained later in this lecture. It works only because the names are sorted.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# How do we build something big?

In small parts, with a good design.

<!--
The first part shows why a good design matters, and uses top-down design to write a program for a robot.
-->

---
minutes: 2.5
---

# Richard Pattis: fail early, fix it cheaply

<div class="quote">“…having <b>crackerjack programmers</b> (who can make any design work, even a bad one) can be a <b>liability</b>. The result, after lots of effort, is a working system that <b>cannot be easily maintained or upgraded</b>.”</div>

<p class="cred">Richard Pattis, who created Karel the Robot (<a href="https://www.cs.cmu.edu/~pattis/quotations.html">source of the quote</a>)</p>

- **Good, but not great** programmers fail **early**, so the system is **redesigned**
- They pay the extra cost **once, early**, when it is **cheap**
- A bad design costs **again and again**, later, when it is **expensive**

<style>
.quote { padding: 16px 22px; font-size: 24px; line-height: 1.45; border-left: 6px solid #c2410c; border-radius: 10px; background: #fff7ed; }
.cred { margin: 8px 0 14px !important; font-size: 18px !important; }
</style>

<!--
Richard Pattis is a computer scientist who created Karel the Robot, a small world for learning to program. "Crackerjack" means extremely good. A "liability" is something that causes problems.

The full quote is: "When building a complex system, having crackerjack programmers (who can make any design work, even a bad one) can be a liability. The result, after lots of effort, is a working system that cannot be easily maintained or upgraded. Good -but not great- programmers would fail early, causing a realization that the system must be redesigned, and then reimplemented. The extra cost is paid once, early in the system's cycle (when it is cheap), instead of repeatedly paid late in the system's cycle (when it is more expensive)."

The main idea: a program that works is not enough. It must also have a design that other people can understand and change.
-->

---
minutes: 1.5
---

# Whose notes would you borrow?

<div class="cols">
<div class="card orange">

### The genius with messy notes

- Paper, phone, screenshots, voice memos
- Gets an **A** anyway
- **Nobody else** can use the notes

</div>
<div class="card blue">

### The organized student

- Also **starts** with messy notes
- Gets confused, **stops and reorganizes**
- **Everybody** can use the notes

</div>
</div>

<div class="callout">Good work is <b>clear to others</b>, and to you next semester.</div>

<!--
Two students explain the quote from Pattis.

The first student has an incredible memory. The notes are scattered: some on paper, some on the phone, some in screenshots and voice memos. The student still gets an A in the exam. But a friend who borrows the notes cannot understand them. Next semester, even the student will have trouble with them. This is the crackerjack programmer with a bad design.

The second student starts in the same way, but quickly gets confused. So the student stops, reorganizes, and uses one notebook with headings, diagrams, summaries and colors. This is failing early and redesigning. It costs a little time once, and the notes stay useful.
-->

---
minutes: 2.5
---

# Meet Karel the Robot

<div class="kn">
<div>
<img src="/capek.jpg" alt="Black and white portrait of Karel Čapek, a man with short dark hair, a suit and a tie" />
<p class="cred">Karel Čapek. Photo: <a href="https://commons.wikimedia.org/wiki/File:Karel-capek.jpg">Wikimedia</a>, public domain</p>
</div>
<div>

- Named after **Karel Čapek**, whose play introduced the word **robot** in 1920
- Lives in a flat world of **streets** and **avenues**
- Stands only at **intersections**, facing **N, S, E or W**
- Three cameras **see walls**: ahead, left and right
- **Hears a beeper** at the same intersection

<div class="ins"><b>Karel can only:</b> <code>move</code> <code>turnleft</code> <code>turnoff</code></div>

</div>
</div>

<style>
.kn { display: grid; grid-template-columns: 200px 1fr; gap: 32px; align-items: start; }
.kn img { width: 100%; border-radius: 14px; }
.cred { margin: 8px 0 0 !important; font-size: 18px !important; line-height: 1.35 !important; }
.ins { margin-top: 12px; padding: 12px 18px; font-size: 23px; border: 3px solid #3730a3; border-radius: 12px; background: #eef2ff; }
.ins code { margin-left: 10px; font-size: 22px; }
</style>

<!--
Karel the Robot is named after the Czech writer Karel Čapek. The word robot first appeared in his play "R.U.R." in 1920. Čapek later explained that his brother Josef had suggested the word.

Karel lives in a two-dimensional world made up of streets and avenues. Streets go from west to east, and avenues go from south to north. Karel can stand only at an intersection, where a street and an avenue meet, and can face only north, south, east or west.

Karel has three cameras. They point ahead, to the left and to the right, and they can see half a block, so they detect a wall next to the intersection. Karel can also hear a beeper at the same intersection.

In this lecture Karel knows three instructions: move one block forward, turn left, and turn off. Karel does not know how to turn right. We will build that instruction ourselves. The original Karel can also pick up and put down beepers, but the race does not need that.
-->

---
minutes: 2
---

# Understand: the race with hurdles

<KarelRace still />

- Karel starts at **avenue 1, street 1**, facing **east**
- **Unknown:** the length, and the number and heights of the hurdles
- A **beeper (B)** marks the finish

<style>
.slidev-layout.slidev-layout ul { margin-top: 8px; }
</style>

<!--
Pólya's first step: understand the problem. The race is called a steeplechase, which means a race with hurdles.

The drawing shows one possible race. The blue arrow is Karel at the corner of 1st street and 1st avenue, facing east. The thick black lines are walls: the hurdles. The circle with the letter B is the beeper at the finish. The orange line is the path that Karel should follow: up, over and down each hurdle.

The length of the race is unknown. The number and the heights of the hurdles are unknown too. So the algorithm must work for every race, and not only for this one.
-->

---
minutes: 2
---

# Plan: run the race one block at a time

<div class="cols">
<div>

**Is there a part that repeats?**

Yes: go **one block east**, again and again, until Karel hears the beeper.

</div>
<div>

```text
while not-next-to-a-beeper do begin
    advance-one-block;
end;
turnoff;
```

</div>
</div>

<div class="callout"><code>advance-one-block</code> does not exist yet. We <b>name it now</b> and <b>write it later</b>: abstraction!</div>

<style>
.slidev-layout.slidev-layout pre code { font-size: 19px !important; }
</style>

<!--
Pólya's second step: make a plan, with top-down design. Three questions help. How can we decompose the problem? Are there parts that repeat? Are there phases?

The part that repeats is to advance to the east by one block. So the whole race is one loop: while Karel is not next to a beeper, advance one block. When Karel hears the beeper, the loop ends, and Karel turns off.

Karel does not know the instruction advance-one-block. That is not a problem. We give the subproblem a name and solve it on the next slide. This is abstraction: the details come later.

The words begin and end show where a block of steps starts and stops.
-->

---
minutes: 1.5
---

# Advance one block: walk or jump?

<div class="cols">
<div>

This is **much easier** than the whole race!

There are only **two possibilities**:

- The way is **clear**: move
- There is a **hurdle**: jump

</div>
<div>

```text
define-new-instruction
advance-one-block as begin
    if front-is-clear then begin
        move;
    end else begin
        jump;
    end;
end;
```

</div>
</div>

<div class="callout">Two possibilities, so we need <b>selection</b>: if, else.</div>

<style>
.slidev-layout.slidev-layout pre code { font-size: 19px !important; }
</style>

<!--
The new problem is smaller: how does Karel advance by one block? This is progress.

It is time for a decision, because there are two possibilities. If the front is clear, there is no wall, and Karel can simply move. If the front is not clear, there is a hurdle, and Karel must jump over it.

"define-new-instruction" teaches Karel a new word. After that, the word can be used like move or turnleft. The instruction jump is still missing, so it is the next subproblem.
-->

---
minutes: 2
---

# Jump: five phases in a row

<div class="cols">
<div>

```text
define-new-instruction
jump as begin
    turnleft;
    jump-up;
    cross-over;
    fall-down;
    turnleft;
end;
```

</div>
<div>

<svg viewBox="0 0 420 300" role="img" aria-label="The path over a hurdle. 1: turn left at the bottom. 2: jump up. 3: cross over the top. 4: fall down. 5: turn left at the bottom on the other side.">
  <path d="M20 280 H400" stroke="#0f172a" stroke-width="7" /><path d="M210 280 V120" stroke="#0f172a" stroke-width="12" />
  <path d="M110 240 V70 H310 V240" fill="none" stroke="#c2410c" stroke-width="6" stroke-linejoin="round" />
  <g fill="#c2410c"><path d="M110 140 l-12 20 h24 z M222 70 l-20 -12 v24 z M310 176 l-12 -20 h24 z" /></g>
  <g fill="#eef2ff" stroke="#3730a3" stroke-width="4"><circle cx="110" cy="240" r="21" /><circle cx="68" cy="152" r="21" /><circle cx="210" cy="29" r="21" /><circle cx="352" cy="160" r="21" /><circle cx="310" cy="240" r="21" /></g>
  <g text-anchor="middle" fill="#0f172a" style="font-size: 24px; font-weight: 700"><text x="110" y="248">1</text><text x="68" y="160">2</text><text x="210" y="37">3</text><text x="352" y="168">4</text><text x="310" y="248">5</text></g>
</svg>

</div>
</div>

<div class="callout">Steps that follow each other: this is a <b>sequence</b>.</div>

<style>
.slidev-layout.slidev-layout pre code { font-size: 20px !important; }
.slidev-layout svg { display: block; height: 270px; margin: 0 auto; }
</style>

<!--
Learning to jump is easy if we see that it has several phases, one after the other.

The numbers in the drawing match the five steps. 1: turn left, so Karel faces north. 2: jump up along the hurdle. 3: cross over the top. 4: fall down on the other side. 5: turn left again, so Karel faces east and is ready for the next block.

Three of these instructions do not exist yet: jump-up, cross-over and fall-down.
-->

---
minutes: 2.5
---

# The last pieces are very small

<div class="g4">

```text
define jump-up as begin
    while right-is-blocked do
        move;
end;
```

```text
define cross-over as begin
    turnright; move; turnright;
end;
```

```text
define fall-down as begin
    while front-is-clear do
        move;
end;
```

```text
define turnright as begin
    turnleft; turnleft; turnleft;
end;
```

</div>

- **Up:** move until the hurdle ends. **Down:** move until the ground.
- **Turn right** is the same as turning left **three times**

<style>
.g4 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px 18px; }
.g4 pre { margin: 0 !important; }
.slidev-layout.slidev-layout pre, .slidev-layout.slidev-layout pre code { font-size: 18px !important; line-height: 1.4 !important; }
</style>

<!--
The last subproblems are so small that they are easy to write. To save space, "define-new-instruction" is shortened to "define", and the begin and end of the short loops are left out.

jump-up: Karel faces north, and the hurdle is on the right. While the right side is blocked, Karel moves up. This works for a hurdle of any height, so the unknown height is not a problem.

cross-over: Karel turns right to face east, moves over the hurdle, and turns right again to face south.

fall-down: while the front is clear, Karel moves down. The loop ends at the ground.

turnright: Karel knows only turnleft. Three left turns, each a quarter of a circle, give the same direction as one right turn.

Now every instruction is defined, and the program is complete.
-->

---
minutes: 4
---

# Carry it out: Karel runs the race

<KarelRace />

<!--
Pólya's third step: carry out the plan. "Next step" runs one instruction. "Next block" runs one advance-one-block. The line that starts with "Now" shows which instruction is running inside which other instruction, for example race, advance-one-block, jump, jump-up, move.

To keep the race short, turnright is shown as one step, although it is three left turns.

The fourth step is to look back: does the same program work for another race? Race 2 has hurdles in other places, one of them 4 blocks high, and the finish is at avenue 10. The program is the same, and Karel still reaches the beeper. The program does not depend on the length of the race, or on the number or the heights of the hurdles.
-->

---
minutes: 1.5
---

# Practice: which building block is it?

<SortIt
  :bins="['Sequence', 'Selection', 'Repetition']"
  :items="[
    { text: 'advance-one-block: move if the way is clear, else jump', bin: 1, why: 'Karel chooses one of two possibilities.' },
    { text: 'jump-up: move while the right side is blocked', bin: 2, why: 'The same step repeats until the hurdle ends.' },
    { text: 'turnright: turnleft, turnleft, turnleft', bin: 0, why: 'Always three steps in a row, with no question.' },
  ]"
/>

<!--
The answers: advance-one-block is selection, because Karel chooses one of two possibilities. jump-up is repetition, because the same step repeats while a condition is true. turnright is a sequence: three steps in a row. It could also be written as a loop that repeats three times, but here it is a simple list of steps.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# How do we find something fast?

Two ways to search a list.

<!--
The second part compares two ways to search for a value in a list, and shows how to measure the work of an algorithm.
-->

---
minutes: 2
---

# Two standard ways to search a list

<div class="cols">
<div class="card blue">

### Sequential search

- Check **every element**, one at a time
- Works for **any list**
- Like looking for a sock in a **messy drawer**

</div>
<div class="card orange">

### Binary search

- Start in the **middle**, then drop **half**
- The list must be **sorted**
- Like looking up a word in a **dictionary**

</div>
</div>

<div class="callout">See them move: <a href="https://algorithm-visualizer.seancoughlin.me/">Algorithm Visualizer</a></div>

<!--
Sequential search makes no assumptions about the data. It simply walks down the list, one element at a time, and examines each one. The phone number search in an earlier lecture was a sequential search.

Binary search assumes that the data is sorted in ascending order. It works like looking for a word in a printed dictionary: open it in the middle, decide if the word comes before or after, and continue with that half. Each step cuts the places to look by half.

The link opens a website that shows searching and sorting algorithms as animations.
-->

---
minutes: 3
---

# Try it: which search is faster?

<SearchRace />

<!--
Both searches look for the same number in the same sorted list of 15 numbers. Each step makes one comparison in each list. The orange number is being checked, and the grey, crossed-out numbers are ruled out.

Find 60: sequential search needs 12 comparisons. Binary search needs 2: it checks 34 in the middle, then 60.

Find 3: sequential search needs only 1, because 3 is the first number. Binary search needs 4. So binary search is not always faster.

Find 88: this is the worst case for sequential search, with 15 comparisons. Binary search needs 4.

Find 50: the number is not in the list. Sequential search checks all 15 numbers. Binary search needs 4 comparisons to be sure.
-->

---
minutes: 2.5
---

# Compare them: best, average, worst case

| For a list of n elements | Sequential search | Binary search |
| --- | --- | --- |
| Before we start | Nothing to do | The list must be **sorted** |
| **Best case** | 1 comparison | 1 comparison |
| **Average case** | about n / 2 | about lg n − 1 |
| **Worst case** | n | about lg n |
| **Worst case, n = 1,000** | **1,000** | **10** |

<div class="callout"><b>lg n</b>: how many times can we cut n in half until we reach 1?</div>

<style>
.slidev-layout.slidev-layout table { font-size: 22px; }
</style>

<!--
Sequential search needs no preparation. Binary search needs a sorted list, so an unsorted list must be sorted first. That is extra work.

The best case is the luckiest input. For both searches, the first element that is checked is the right one: 1 comparison.

The worst case is the unluckiest input. Sequential search checks all n elements. Binary search cuts the list in half each time, so it needs about lg n comparisons.

The average case is what we expect if every position is equally likely: about half of the list for sequential search, and about one less than the worst case for binary search.

lg n is the logarithm with base 2. It answers the question: how many times can n be cut in half until 1 is left? For example, 8, 4, 2, 1 takes 3 cuts, so lg 8 is 3. For 1,000, lg n is almost 10.

If a list is searched only once, sequential search may be the better choice. If it is searched many times, it is worth sorting it first.
-->

---
minutes: 2.5
---

# Big O: how does the work grow?

<GrowthLab />

<!--
Big O notation describes how the work of an algorithm grows when the input gets larger. The letter n is the size of the input, for example the length of the list. Small details are ignored. Only the shape of the growth matters.

In the graph, O(1) is flat: the work is always the same. O(log n) grows very slowly: binary search in the worst case. O(n) is a straight line: sequential search in the worst case. O(n log n) is a little steeper: good sorting methods, such as merge sort. O(n²) is a curve that climbs quickly: insertion sort in the worst case. O(n³), O(2ⁿ) and O(n!) climb even faster.

The table shows rounded values for n = 10, 100 and 1,000. For 1,000 elements, binary search needs about 10 steps, and an O(n²) method about one million. For O(2ⁿ) with n = 100, the number has 31 digits. No computer could ever finish that.

For small inputs, the order can be different: in the graph, the curve for O(n³) is above the curve for O(2ⁿ) at first. For large inputs, O(2ⁿ) is always worse.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# How do we sort a list?

You already did it, with birthdays.

<!--
The last part returns to sorting. It uses the birthday line-up from the last lecture and asks how efficient that method is.
-->

---
minutes: 1.5
---

# Sorting, with Pólya's four steps

There are many standard ways to sort: **bubble**, **insertion**, **selection**, **merge**, **heap sort** and **quicksort**.

| Step | For the birthday line |
| --- | --- |
| **Understand** | Put the line in order, from January to December |
| **Plan** | Take one person at a time, compare with the left neighbor |
| **Act** | Swap until the place is right |
| **Reflect** | Is it correct? **How much work was it?** |

<style>
.slidev-layout.slidev-layout table { font-size: 22px; margin-top: 10px; }
</style>

<!--
There are many standard approaches to sorting a list: bubble sort, insertion sort, selection sort, merge sort, quicksort, heap sort and more.

The birthday line-up solved the problem from scratch with the four steps. Understand: the line must be in order of birthdays. Plan: take one person at a time and compare with the neighbor on the left. Act: swap places until the person stands in the right place. Reflect: the line is correct, but how efficient is this algorithm, and how can we know?

One way to find out is to count the comparisons.
-->

---
minutes: 2.5
---

# Count the work: easy line or hard line?

<AlgoTrace algo="birthday" count />

<!--
This is the insertion sort from the last lecture, with a counter for the comparisons between two birthdays.

If the line is already sorted, each person asks the left neighbor once and stays in place. For 5 people, that is 4 comparisons. This is the best case.

If the line is in reverse order, each person must walk to the front. The comparisons are 1 + 2 + 3 + 4 = 10. This is the worst case.

So the same algorithm, with the same number of people, can need different amounts of work.
-->

---
minutes: 1.5
---

# Sorting gets slow for a long line

| People in the line | Best case: n − 1 | Worst case: n(n − 1) / 2 |
| --- | --- | --- |
| 5 | 4 | 10 |
| 10 | 9 | 45 |
| 100 | 99 | 4,950 |
| 1,000 | 999 | **499,500** |

- **10 times** more people, about **100 times** more work: **O(n²)**
- Merge sort is **O(n log n)**, much faster for long lists

<style>
.slidev-layout.slidev-layout table { font-size: 22px; }
</style>

<!--
The table shows the number of comparisons of insertion sort.

In the best case, the line is already sorted, and each person after the first makes one comparison: n − 1 in total.

In the worst case, the line is in reverse order. The second person makes 1 comparison, the third makes 2, and so on. The sum is n times (n − 1), divided by 2.

From 100 to 1,000 people, the size grows 10 times, but the work grows from 4,950 to 499,500, which is about 100 times. When the work grows like the square of n, we write O(n²).

Merge sort splits the list in halves, sorts them and combines them: divide and conquer. Its work grows like n log n. For short lists, insertion sort is still a good choice, because it is simple.
-->

---
minutes: 1.5
---

# Practice: which method fits?

<SortIt
  :bins="['Sequential search', 'Binary search', 'Sort first']"
  :items="[
    { text: 'Find one receipt in a bag of 20 unsorted receipts.', bin: 0, why: 'The bag is small and unsorted. Just check each one.' },
    { text: 'Find a name in a sorted list of a million names.', bin: 1, why: 'It is sorted: about 20 looks are enough.' },
    { text: 'You get 10,000 unsorted cards and need to find cards all day.', bin: 2, why: 'Sort once, then every search is fast.' },
  ]"
/>

<!--
The answers: for one receipt in a small unsorted bag, sequential search is best. Sorting would take longer than searching. For a sorted list of a million names, binary search needs about 20 looks, because 2 to the power of 20 is a little more than a million. For 10,000 unsorted cards and many searches, it is worth sorting first, and then using binary search.
-->

---
minutes: 1
---

# Four things to remember from today

- **Name** a small problem now, **solve** it later
- Build instructions from **sequence, selection, repetition**
- **Binary search** is fast, but the list must be **sorted**
- **Big O** shows how the work grows with the size

<!--
Four ideas summarize the lecture. Top-down design gives each subproblem a name and solves it later. All of Karel's instructions are made of sequence, selection and repetition. Binary search needs only about lg n comparisons, but the list must be sorted. Big O notation describes how the work of an algorithm grows when the input gets larger.
-->

---
hide: true
minutes: 0
---

# How Karel and searching connect to CS2023

| In this lecture | CS2023 knowledge unit |
| --- | --- |
| Karel's instructions: flow of control, loops, selection | SDF-Fundamentals 2, 3 (CS Core) |
| New instructions as named parts | SDF-Fundamentals 4 (CS Core) |
| Efficiency; searching and sorting | SDF-Algorithms 1, 2 (CS Core) |
| Sequential and binary search; insertion sort | AL-Foundational 11a, 11b, 12a (CS Core) |
| Best, average, worst case; Big O classes | AL-Complexity 1a, 1b, 2 (CS Core) |

- **Dispositions:** meticulous, persistent (SDF)

<p class="small">Numbers are topic numbers. Checked against the CS2023 Body of Knowledge (csed.acm.org). Introductory coverage; not full CS Core treatment.</p>

<style>
.slidev-layout.slidev-layout table { font-size: 19px; }
.slidev-layout.slidev-layout .small { font-size: 18px; }
</style>

<!--
How this lecture maps to Computer Science Curricula 2023 (CS2023), checked against the Body of Knowledge published at csed.acm.org.

SDF-Fundamentals, topic 2, is flow of control, topic 3 is assignment, conditional and iterative statements, and topic 4 is modularity with functions and abstraction. SDF-Algorithms, topics 1 and 2, are the notion of efficiency and common algorithms. AL-Foundational, topics 11a and 11b, are sequential and binary search, and topic 12a is insertion sort. AL-Complexity, topic 1a, is best, average and worst case, topic 1b is order of growth, and topic 2 is complexity classes.

CS2023 also lists Big-Omega and Big-Theta in AL-Complexity, topic 2a. This lecture leaves them out. The coverage is introductory and does not complete any CS Core unit.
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

- Write a Karel instruction **turnaround**
- Think of a number from 1 to 100. How many **yes or no** questions find it?

</div>
</div>

<Credit />

<!--
The next lecture continues with Chapter 4.

Answers to the optional exercises. The instruction turnaround is turnleft, turnleft. For a number from 1 to 100, 7 questions are enough, because each question can cut the possibilities in half, and 2 to the power of 7 is 128. A good first question is: "Is it larger than 50?"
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
