---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1500 – What Makes an Algorithm Good?
info: |
  Two algorithms solve the same problem. Which one should you choose? You will
  learn what "good" means for an algorithm, what resources it uses, and how to
  compare algorithms fairly, on any computer.
layout: cover
minutes: 0.5
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1500</div>

# What makes an algorithm <span class="hl">good</span>?

<p class="cover-course">Introduction to Computer Science</p>

<div class="cover-topics">
  <span>Quality</span>
  <span>Resources</span>
  <span>Efficiency</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <path d="M30 20 V290 H300" fill="none" stroke="#0f172a" stroke-width="6" />
    <path d="M30 290 L290 150" fill="none" stroke="#3730a3" stroke-width="8" /><path d="M30 290 Q170 280 232 30" fill="none" stroke="#c2410c" stroke-width="8" />
    <circle cx="177" cy="211" r="12" fill="#0f172a" />
    <g><text x="246" y="136" class="cover-art-obj" style="font-size: 28px">n</text><text x="250" y="52" class="cover-art-obj" style="font-size: 28px">n²</text></g>
  </svg>
</div>
</div>

<!--
This lecture is about the quality of algorithms, with a focus on efficiency: how to compare two algorithms that solve the same problem.

The drawing shows two graphs. The straight line is a linear function, and the curve is a quadratic function. The curve starts lower, but after they cross, it is always higher.

CS2023 area: Algorithmic Foundations (AL).
-->

---
minutes: 1
---

# Today you will learn to do four things

<div class="card">

- **Judge** an algorithm by more than one quality <span class="tag">AL</span>
- **Explain** why its cost is hard to predict <span class="tag">AL</span>
- **Compare** linear and quadratic growth <span class="tag">AL</span>
- **Choose** an algorithm for a large problem <span class="tag">AL</span>

</div>

<div class="callout">Last time: searching, sorting and Big O. Today: how to <b>choose</b>.</div>

<!--
There are four goals: judge an algorithm by more than one quality, explain why its cost is hard to predict, compare linear and quadratic growth, and choose an algorithm for a large problem.

AL is the CS2023 code for Algorithmic Foundations.
-->

---
minutes: 1.5
---

# Warm-up: a line that is 10 times longer

<div class="cols center">
<div>

Insertion sort is **O(n²)** in the worst case.

The list gets **10 times** longer.

**About how much more work is it?**

</div>
<div>

<Quiz
  :options="['10 times more', '20 times more', '100 times more']"
  :answer="2"
  explain="10 times longer means 10 × 10 = 100 times more work."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is C. For O(n²), the work grows with the square of the size. If the list is 10 times longer, the work is 10 times 10, so about 100 times more.

A short review of the last lecture. Karel the Robot ran a race with small instructions. Sequential search checks up to n elements, and binary search about log n, but it needs a sorted list. Insertion sort was the birthday line-up. The best case is the luckiest input, the worst case is the unluckiest one, and the average case is what we expect. Big O describes how the work grows.
-->

---
minutes: 1
---

# Predict first: which one is faster?

<div class="cols center">
<div>

For a list of **n** items:

- Algorithm A needs **10n** steps
- Algorithm B needs **0.25n²** steps

**Which one is faster?**

</div>
<div>

<Quiz
  :options="['Always A', 'Always B', 'It depends on n']"
  :answer="2"
  explain="For small lists it is B. For large lists it is A."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is C. For n = 10, algorithm A needs 100 steps, and algorithm B needs only 25. For n = 100, A needs 1,000 steps, and B needs 2,500. They need the same number of steps for n = 40.

Later in this lecture, a graph shows why A wins for every list that is long enough.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# What does “good” mean?

Working is not enough, but it comes first.

<!--
The first part looks at the qualities of an algorithm. For one problem there are often many algorithms, so we need reasons to choose one.
-->

---
minutes: 3
---

# A good algorithm is like a good recipe

| Quality | Ask yourself | A cake recipe |
| --- | --- | --- |
| **Correctness** (required!) | Does it give the right answer? | You get a real cake |
| **Elegance** | Is it natural, with nothing extra? | No “stir 1,000 times” |
| **Efficiency** | Does it save time and memory? | 30 minutes, not 5 hours |
| **Simplicity** | Is it easy to follow? | A few clear steps |
| **Extendability** | Can it do something new? | From vanilla to chocolate |
| **Maintenance** | Is it easy to update and fix? | It works with a new oven |

<div class="callout">Others: <b>compatibility</b>, <b>security</b> and <b>cost</b></div>

<style>
.slidev-layout.slidev-layout table { font-size: 21px; }
</style>

<!--
What do we mean by a good algorithm? A cake recipe helps to explain the qualities.

Correctness is required. A recipe that does not give a cake has failed, no matter how nice it looks.

Elegance means that the solution feels natural and concise, without unnecessary steps such as "stir the batter 1,000 times clockwise".

Efficiency is about time and memory. If one recipe takes 30 minutes and another takes 5 hours for the same cake, the faster one is more efficient.

Simplicity means a few clear steps. A simple algorithm is easier to code, to debug and to explain.

Extendability means that the algorithm can be adapted to new needs without starting again, like a vanilla recipe that becomes chocolate or gluten-free.

Maintenance means that other people can understand it, update it and fix it later.

There are other reasons too. A cook may choose a recipe because the ingredients are already in the kitchen. In computing, compatibility, security and cost can decide.

These qualities can be in conflict. The fastest algorithm is often not the simplest one.
-->

---
minutes: 2
---

# Practice: which quality is it?

<SortIt
  :bins="['Correctness', 'Efficiency', 'Extendability', 'Maintenance']"
  :items="[
    { text: 'It forgets to check the last number in the list.', bin: 0, why: 'It can give a wrong answer.' },
    { text: 'It sorts a million names in one second.', bin: 1, why: 'It uses little time.' },
    { text: 'It sorts by name today. We can easily add sorting by age.', bin: 2, why: 'It can be adapted to something new.' },
    { text: 'A new teammate can read it and fix a mistake.', bin: 3, why: 'Other people can keep it working.' },
  ]"
/>

<!--
The answers: forgetting the last number is a problem of correctness, because the result can be wrong. Sorting a million names in one second is about efficiency. Adding a new way of sorting is extendability. A new teammate who can read and fix the algorithm shows good maintenance.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# How much does it cost?

A simple question with a very hard answer.

<!--
The second part asks what resources are needed to solve a problem, and which resource matters most.
-->

---
minutes: 3
---

# Why the cost is so hard to predict

<CostLayers />

<!--
Given a problem, how do we determine the resources that are necessary to solve it? This is a very hard question, because there are choices at every level. Building a house has the same difficulty.

For each problem, there are many algorithms. For sorting, there are bubble, selection, heap, quick and merge sort. For a house, there are many designs: a log cabin, a ranch house, a skyscraper.

For each algorithm, there are many ways to implement it, which means to write it as a program. Wikipedia alone shows several versions of bubble sort. A log cabin can be built from pine, cedar or prefabricated logs.

For each implementation, there are many platforms, both hardware and software: Java or Python, Windows, macOS, Linux, iOS or Android. The same house can stand on a hill, on sand, in the desert or in a city.

For each platform, many environmental factors influence the performance: memory, clock speed, the load of the operating system, which is the software that manages the computer, and other running programs. For a house, these are the weather, the soil and local rules.

So the answer depends on the algorithm, the implementation, the platform and the environment.
-->

---
minutes: 1.5
---

# Practice: what changed the speed?

<SortIt
  :bins="['Algorithm', 'Platform', 'Environment']"
  :items="[
    { text: 'The game runs faster on a new phone.', bin: 1, why: 'The program is the same, but the device is different.' },
    { text: 'The app is slow while 20 other programs are open.', bin: 2, why: 'Other programs share the processor and the memory.' },
    { text: 'We use binary search now, not sequential search.', bin: 0, why: 'The method itself is different.' },
  ]"
/>

<!--
The answers: a new phone is a different platform, because the program did not change. Twenty other open programs are part of the environment. Changing from sequential search to binary search changes the algorithm.

Only the last change helps on every computer. That is why computer scientists study the algorithm separately from the machine.
-->

---
minutes: 2
---

# Efficiency: use resources wisely

<div class="cols">
<div class="card blue">

### Space

- How much **memory (RAM)** it needs
- Like the **size of your backpack**

</div>
<div class="card orange">

### Time

- How many **CPU cycles** it needs
- Like the **hours of your hike**

</div>
</div>

<div class="callout"><b>Wisely</b> does not mean “as little as possible, at all costs”.</div>

<!--
Efficiency means the judicious use of resources. Judicious means wise. It does not mean to use as little as possible at all costs, because saving too much of one resource can waste another one.

Two resources matter most in computing. Space is the memory, RAM, that a program needs. It is like the size of a backpack. Time is the number of CPU cycles that are needed to finish the job. It is like the time that a hike takes.

There is often a trade-off. For example, a cache uses extra memory to save time.
-->

---
minutes: 1.5
---

# Time usually matters more than space

<div class="cols">
<div class="card blue">

### Not enough memory?

You can **add more**, like a second backpack.

</div>
<div class="card orange">

### Not enough time?

You **cannot buy** more hours in a day.

</div>
</div>

<div class="ex">10 hours or 10 minutes? Extra memory cannot fix that.</div>

<style>
.ex { margin-top: 22px; padding: 14px 22px; font-size: 24px; text-align: center; border-radius: 12px; background: #f1f5f9; }
</style>

<!--
Which resource is more important? Usually time. More memory can be added to a computer, like carrying an extra backpack or renting a bigger storage locker. But nobody can buy more hours in a day or more cycles in a second. Time that is spent does not come back.

If an algorithm takes 10 hours and another one takes 10 minutes, extra memory does not bring the lost time back. So in practice we often choose the faster algorithm, even if it uses a little more space.

There are exceptions. A very small device, such as a sensor or a smart watch, may have so little memory that space becomes the main problem.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# How can we compare fairly?

Forget the computer. Look at the growth.

<!--
The third part shows how to compare algorithms without measuring seconds on one computer. The idea is called order of magnitude.
-->

---
minutes: 3
---

# Linear family: double n, double the work

<FamilyGraph :power="1" />

<div class="callout">One family: <b>O(n)</b>. The number in front does not matter.</div>

<style>
.slidev-layout.slidev-layout .callout { margin-top: 10px; }
</style>

<!--
Order of magnitude groups functions into families, based on their shape and on how quickly they grow.

The graph shows three functions: one half n, n, and 2n. The lines are more or less steep, but all of them are straight. They are linear: the work is directly proportional to n. If n doubles, the work doubles, for each of the three lines.

It is like driving. One car needs 1 minute per mile, and a slower one needs 2 minutes per mile. For both of them, twice the distance takes twice the time.

We call this family O(n). We do not care about the number in front of n, because it depends on details such as the speed of the computer. The big picture is the shape: are we walking, riding a bike or flying? Some books write this family with another symbol, the Greek letter theta: Θ(n).
-->

---
minutes: 2.5
---

# Quadratic family: double n, 4 × the work

<FamilyGraph :power="2" />

<div class="callout">This family is <b>O(n²)</b>: the work grows with the <b>square</b> of n.</div>

<style>
.slidev-layout.slidev-layout .callout { margin-top: 10px; }
</style>

<!--
These three functions are quadratic: one half n squared, n squared, and 2 n squared. The work is proportional to the square of n, so the graphs are curves that bend upward.

If n doubles, the work becomes 4 times larger, because 2 times 2 is 4. This is true for each of the three curves.

The family is called O(n²). Insertion sort in the worst case belongs to it.
-->

---
minutes: 1.5
---

# Practice: linear or quadratic?

<SortIt
  :bins="['Linear: O(n)', 'Quadratic: O(n²)']"
  :items="[
    { text: 'Read every page of a book once.', bin: 0, why: 'Twice as many pages take twice the time.' },
    { text: 'Everyone in the room shakes hands with everyone else.', bin: 1, why: 'Each of n people meets almost n others.' },
    { text: 'Compare every photo with every other photo.', bin: 1, why: 'For each photo, you look at all the others.' },
    { text: 'Add up all the prices on a receipt.', bin: 0, why: 'One addition for each price.' },
  ]"
/>

<!--
The answers: reading each page once is linear, because twice as many pages take twice the time. Handshakes are quadratic: with n people, there are n times (n − 1), divided by 2, handshakes. Comparing every photo with every other photo is quadratic for the same reason. Adding up the prices is linear, with one addition for each price.

A loop over all items is a sign of linear work. A loop inside a loop is a sign of quadratic work.
-->

---
minutes: 3
---

# In the end, quadratic always loses

<CrossOver />

<!--
This is the question from the beginning: 10n steps or 0.25n² steps?

For small lists, the quadratic function needs less work. For n = 10, it is 25 against 100. The two graphs cross at n = 40, where both need 400 steps. After that point, the quadratic function always needs more work. For n = 100, it is 2,500 against 1,000.

The second pair is 100n and n². The numbers are different, but the story is the same: they cross at n = 100, and then the quadratic one is always higher.

This is true for every pair. Eventually, every quadratic function is larger than every linear function, no matter which numbers are in front.

For a small list, a simple O(n²) algorithm can be the better choice.
-->

---
minutes: 2
---

# Every family has a name

| Family | Name | If n doubles, the work |
| --- | --- | --- |
| O(log n) | **Logarithmic** | grows by just 1 step |
| O(n) | **Linear** | × 2 |
| O(n log n) | **Linearithmic** | a little more than × 2 |
| O(n²) | **Quadratic** | × 4 |
| O(n³) | **Cubic** | × 8 |
| O(2ⁿ) | **Exponential** | is squared: 1,000 becomes 1,000,000 |
| O(n!) | **Factorial** | grows even faster |

<style>
.slidev-layout.slidev-layout table { font-size: 22px; }
</style>

<!--
The last lecture showed the curves of these families. This table gives their names and one easy way to compare them: what happens to the work when n doubles?

Logarithmic: one more step, because a list that is twice as long needs only one more cut in half. Linear: twice the work. Linearithmic, n log n: a little more than twice. Quadratic: 4 times the work. Cubic: 8 times the work, because 2 times 2 times 2 is 8.

Exponential: the work is squared. For n = 10, 2ⁿ is about 1,000. For n = 20, it is about 1,000,000. Even one more item doubles the work. Factorial means n times (n − 1) times (n − 2), and so on, down to 1. It grows even faster.

The word exponential is often used for anything that grows fast. In computer science it has this exact meaning.
-->

---
minutes: 3
---

# 100 billion steps per second: enough?

<RunTimes />

<!--
Suppose that a computer can perform 10 to the power of 11 steps per second, which is 100 billion. The activity shows the run time for six function families. The values are rounded, and log means the logarithm with base 2.

For n = 10, everything finishes in much less than a second. For n = 100, 2ⁿ already needs about 400 billion years. The universe is about 14 billion years old. For n!, the time is more than 10 to the power of 100 years.

For n = 1,000,000, n log n needs 0.2 milliseconds, and n² needs 10 seconds. That is 50,000 times longer. This is why a good sorting algorithm matters for large lists.

A faster computer does not solve the problem. If it were 1,000 times faster, 2ⁿ could handle only about 10 more items in the same time.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 4</div>

# Can we use this to choose?

One new sorting algorithm, and one decision.

<!--
The last part uses these ideas on a new algorithm, selection sort, and compares it with insertion sort.
-->

---
minutes: 3
---

# Selection sort: find the smallest, repeat

<AlgoTrace algo="selection" />

<!--
Selection sort uses an idea from an earlier lecture: find the smallest. It finds the smallest number in the list and exchanges it with the first one. Then it finds the smallest of the remaining numbers and exchanges it with the second one, and so on.

In the pseudocode, i is the position that we want to fill. The variable smallest stores the position of the smallest number so far. The inner loop, with j, looks at all the numbers after position i. After the inner loop, the two numbers are exchanged.

The unit of work here is comparisons and exchanges. For 7, 4, 9, 2 there are 3 + 2 + 1 = 6 comparisons and 3 exchanges. For 2, 4, 7, 9, which is already sorted, there are also 6 comparisons and 3 exchanges. In that case, each number is exchanged with itself, so nothing moves. Selection sort does the same work for every list of the same length.
-->

---
minutes: 1.5
---

# Which sort would you choose?

| | Best case | Average case | Worst case |
| --- | --- | --- | --- |
| **Insertion sort**: comparisons | O(n) | O(n²) | O(n²) |
| **Selection sort**: comparisons | O(n²) | O(n²) | O(n²) |
| **Selection sort**: exchanges | O(n) | O(n) | O(n) |

- The list is **almost sorted**? Insertion sort is quick.
- **Moving** things is hard, like heavy boxes? Selection sort moves less.
- The list is **very long**? Neither one: use merge sort, **O(n log n)**.

<style>
.slidev-layout.slidev-layout table { font-size: 22px; }
</style>

<!--
The table compares the two sorting algorithms. The unit of work is comparisons and exchanges.

Insertion sort is fast in the best case: a sorted list needs only n − 1 comparisons, which is O(n). Selection sort always makes n times (n − 1), divided by 2, comparisons, which is O(n²) in every case. But it makes only n − 1 exchanges, and insertion sort can need many more.

So the best choice depends on the situation. For an almost sorted list, insertion sort is quick. If moving the items is expensive, selection sort is a good choice. For a very long list, both are too slow, and merge sort is much better.

The question "which algorithm is best?" has no single answer. A better question is: best for what?
-->

---
minutes: 1
---

# Quick check: how long will it take?

<div class="cols center">
<div>

An **O(n²)** program needs **1 second** for 1,000 photos.

**About how long for 10,000 photos?**

</div>
<div>

<Quiz
  :options="['10 seconds', '100 seconds', '1,000 seconds']"
  :answer="1"
  explain="10 times more photos, 10 × 10 = 100 times more work."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is B. The number of photos is 10 times larger. For a quadratic algorithm, the work grows by 10 times 10, which is 100. So the program needs about 100 seconds.

For a linear algorithm, the answer would be 10 seconds.
-->

---
minutes: 1
---

# Four things to remember from today

- A good algorithm is **correct** first, then efficient, simple and easy to change
- **Time** usually matters more than **space**
- **Families** compare algorithms on any computer
- For large n, a **better family** beats a faster computer

<Credit />

<!--
Four ideas summarize the lecture. Correctness is required, and then other qualities matter: elegance, efficiency, simplicity, extendability and maintenance. Time is usually more important than space, because lost time does not come back. Function families, such as linear and quadratic, compare algorithms independently of the computer. For large problems, a better algorithm helps more than a faster computer.
-->

---
hide: true
minutes: 0
---

# How efficiency connects to CS2023

| In this lecture | CS2023 knowledge unit |
| --- | --- |
| Best, average and worst case | AL-Complexity 1a (CS Core) |
| Order of growth; units of work; time and space | AL-Complexity 1b, 1c, 1d (CS Core) |
| Families from O(log n) to O(n!) | AL-Complexity 2b (CS Core) |
| Selection sort | AL-Foundational 12a (CS Core) |
| Algorithm efficiency; comparing algorithms | SDF-Algorithms 1, 3 (CS Core) |

- **Dispositions:** meticulous, persistent

<p class="small">Numbers are topic numbers. Checked against the CS2023 Body of Knowledge (csed.acm.org). Introductory coverage; not full CS Core treatment.</p>

<style>
.slidev-layout.slidev-layout table { font-size: 20px; }
.slidev-layout.slidev-layout .small { font-size: 18px; }
</style>

<!--
How this lecture maps to Computer Science Curricula 2023 (CS2023), checked against the Body of Knowledge published at csed.acm.org.

AL-Complexity, topic 1, is the complexity analysis framework: best, average and worst case (1a), order of growth (1b), input size and primitive operations (1c), and time and space efficiency (1d). Topic 2b is the foundational complexity classes. AL-Foundational, topic 12a, names selection sort. SDF-Algorithms, topic 1, includes the notion of algorithm efficiency, and topic 3 is the impact of algorithms on time and space.

CS2023 also lists the formal notations Big-Omega and Big-Theta in topic 2a. This lecture uses only Big O. The coverage is introductory and does not complete any CS Core unit.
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
