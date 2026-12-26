---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1500 – Problem Solving with Pólya's Four Steps
info: |
  What do you do when you do not know the answer? You will learn four steps for
  solving any problem, sort your classmates by birthday, and turn your solution
  into an algorithm.
layout: cover
minutes: 0.5
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1500</div>

# From a problem to <span class="hl">an algorithm</span>

<p class="cover-course">Introduction to Computer Science</p>

<div class="cover-topics">
  <span>Four steps</span>
  <span>Sorting</span>
  <span>Top-down design</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <path d="M150 85 H170 M240 135 V168 M170 235 H150 M80 185 V152" stroke="#c2410c" stroke-width="7" /><path d="M240 184 l-13 -20 h26 z M80 136 l-13 20 h26 z" fill="#c2410c" />
    <g stroke-width="5"><rect x="10" y="35" width="140" height="100" rx="16" fill="#eef2ff" stroke="#3730a3" /><rect x="170" y="35" width="140" height="100" rx="16" fill="#eef2ff" stroke="#3730a3" /><rect x="170" y="185" width="140" height="100" rx="16" fill="#eef2ff" stroke="#3730a3" /><rect x="10" y="185" width="140" height="100" rx="16" fill="#fff7ed" stroke="#c2410c" /></g>
    <g text-anchor="middle"><text x="80" y="93" class="cover-art-obj" style="font-size: 19px">Understand</text><text x="240" y="93" class="cover-art-obj" style="font-size: 24px">Plan</text><text x="240" y="243" class="cover-art-obj" style="font-size: 24px">Do it</text><text x="80" y="243" class="cover-art-obj" style="font-size: 21px">Look back</text></g>
  </svg>
</div>
</div>

<!--
This lecture is about solving problems. It presents George Pólya's four steps, uses them to sort a line of students by birthday, and shows how a solution becomes an algorithm in pseudocode.

The drawing shows the four steps as a cycle: understand the problem, make a plan, carry it out, and look back.

CS2023 areas: Software Development Fundamentals (SDF) and Algorithmic Foundations (AL).
-->

---
minutes: 1
---

# Today you will learn to do four things

<div class="card">

- **Use** Pólya's four steps to solve a problem <span class="tag">SDF</span>
- **Sort** a line of people with simple rules <span class="tag">AL</span>
- **Write** a solution as pseudocode <span class="tag">SDF</span>
- **Break** a big problem into small ones <span class="tag">AL</span>

</div>

<div class="callout">Last time: how to write an algorithm. Today: how to <b>find</b> one.</div>

<!--
There are four goals: use Pólya's four steps to solve a problem, sort a line of people with simple rules, write a solution as pseudocode, and break a big problem into smaller ones.

SDF is the CS2023 code for Software Development Fundamentals. AL is the code for Algorithmic Foundations.
-->

---
minutes: 1.5
---

# Warm-up: why use pseudocode?

<div class="cols center">
<div>

We can write an algorithm in English, in math or in real code.

**Why do we often choose pseudocode?**

</div>
<div>

<Quiz
  :options="['A computer can run it directly', 'It is clear, without strict syntax rules', 'It is the shortest way to write a formula']"
  :answer="1"
  explain="Clearer than English, and easier than real code."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is B. Pseudocode is a structured subset of English. It removes the ambiguity of plain English and strips away the syntax rules of real programming languages.

A short review of the last lecture. Knuth says that algorithms are a way of thinking that helps in many subjects. English is ambiguous and verbose, but it is easy to start with. Equations are good for formulas, but they do not show the steps. Real code is precise, but heavy in syntax and tied to one language.

Pseudocode has three control structures: sequence, selection and repetition. A flowchart shows the same thing as a picture: an oval for start or end, a rectangle for an action, a diamond for a decision, and arrows for the flow of control.
-->

---
minutes: 1
---

# Predict first: a problem you never saw

<div class="cols center">
<div>

You get a new, difficult problem.

**What should you do first?**

</div>
<div>

<Quiz
  :options="['Start writing the solution', 'Make sure you understand the question', 'Try something and hope']"
  :answer="1"
  explain="A perfect answer to the wrong question does not help."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is B. Before a problem can be solved, it must be understood: what is asked, what information is given, and what a correct answer looks like.

Starting at once feels faster, but it often leads to a solution for a different problem.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# How do good solvers think?

With rules, but also with judgment.

<!--
The first part introduces George Pólya, a mathematician who studied how people solve problems.
-->

---
minutes: 2
---

# George Pólya: one problem, many ways

<div class="kn">
<div>
<img src="/polya.jpg" alt="Black and white portrait of George Pólya, a man with short hair, round glasses, a suit and a tie" />
<p class="cred">Photo: <a href="https://commons.wikimedia.org/wiki/File:ETH-BIB-Polya,_Georg_(1887-1985)-Portrait-Portr_13887-19-AL.tif">ETH Library Zurich</a>, public domain</p>
</div>
<div>

<div class="quote">“It is better to solve <b>one problem five different ways</b>, than to solve five problems one way.”</div>

<p class="cred">Often attributed to George Pólya</p>

- A **mathematician** who studied how people solve problems
- Each new way teaches you **something new**
- With only one tool, you miss **better ideas**

</div>
</div>

<style>
.kn { display: grid; grid-template-columns: 250px 1fr; gap: 32px; align-items: start; }
.kn img { width: 100%; height: 310px; object-fit: cover; object-position: top; border-radius: 14px; }
.quote { padding: 16px 22px; font-size: 25px; line-height: 1.45; border-left: 6px solid #c2410c; border-radius: 10px; background: #fff7ed; }
.cred { margin: 8px 0 14px !important; font-size: 18px !important; }
</style>

<!--
George Pólya lived from 1887 to 1985. He was a Hungarian mathematician and a professor in Zurich and at Stanford University. He wrote the famous book "How to Solve It".

The quote says that real understanding does not come only from finding an answer. It comes from exploring different paths to the answer, because each path teaches something new. A person who always uses the same tool misses creativity, flexibility and deeper insight.

This sentence is on many lists of Pólya's quotes, but its original source is not known. That is why the slide says "often attributed to".
-->

---
minutes: 2
---

# Use rules with judgment, not blindly

<div class="cols">
<div class="card orange">

### Pedantry

Applying a rule “to the letter, **rigidly, unquestioningly**, in cases where it fits and in cases where it does not fit”

</div>
<div class="card blue">

### Mastery

Applying a rule “with natural ease, **with judgment**, noticing the cases where it fits”

</div>
</div>

<p class="src">George Pólya, <i>How to Solve It</i></p>

<div class="callout">Algorithms are <b>tools</b>. Good problem solvers are flexible, creative and use judgment.</div>

<style>
.src { margin: 12px 0 0 !important; font-size: 20px !important; }
</style>

<!--
In "How to Solve It", Pólya writes: "Pedantry and mastery are opposite attitudes toward rules."

Pedantry means to follow a rule blindly, even when it does not fit. Mastery means to know when a rule helps and when it does not. The full sentence about mastery is: "To apply a rule with natural ease, with judgment, noticing the cases where it fits, and without ever letting the words of the rule obscure the purpose of the action or the opportunities of the situation, is mastery."

For algorithms, this means: do not only memorize them. Understand what they are for, choose the one that fits, and change it when the problem is different. Effective problem solvers use flexibility, creativity and judgment.
-->

---
minutes: 1.5
---

# Practice: pedantry or mastery?

<SortIt
  :bins="['Pedantry', 'Mastery']"
  :items="[
    { text: 'The GPS says “turn left” into a lake, and the driver turns left.', bin: 0, why: 'The rule is followed even where it does not fit.' },
    { text: 'A cook has no lemons, so she uses vinegar.', bin: 1, why: 'The cook knows the purpose of the step: to add something sour.' },
    { text: 'I sort 3 cards by hand, not with a 5-page method.', bin: 1, why: 'The tool fits the size of the problem.' },
  ]"
/>

<!--
The answers: a driver who follows the GPS into a lake shows pedantry, because the rule is applied where it does not fit. A cook who replaces lemons with vinegar shows mastery, because the cook knows the purpose of the step. Sorting three cards by hand is mastery too, because the method fits the size of the problem.
-->

---
minutes: 1.5
---

# Why computer science needs this skill

An algorithm is a **structured solution** to a problem. To find one, we must:

<div class="q3">
<div class="card blue">

### 1. Represent

Describe the problem **clearly**

</div>
<div class="card blue">

### 2. Design

Find **more than one** strategy

</div>
<div class="card orange">

### 3. Communicate

Explain it with **no ambiguity**

</div>
</div>

<div class="callout">Watch after class: <a href="https://www.youtube.com/watch?v=XKu_SEDAykw&t=298s">an example coding interview at Google</a> (YouTube, starts at 4:58)</div>

<style>
.q3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 14px; }
</style>

<!--
An algorithm is a structured solution to a problem: a step-by-step way to go from the problem to the answer.

Three things matter. First, represent the problem clearly, because a problem that is not well defined cannot be solved well. Second, design more than one strategy, because the first idea is often not the best one. Third, communicate the solution without ambiguity, because computers do not accept vague instructions, and teams do not work well with them either.

The link opens a video for watching after class: "How to: Work at Google — Example Coding/Engineering Interview". It shows how a person thinks aloud, asks questions about the problem, and compares solutions. The whole video is 24 minutes long, and the link starts at 4 minutes 58 seconds.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# What are Pólya's four steps?

A plan that works in math, in computer science and in life.

<!--
The second part presents the four steps of problem solving from Pólya's book.
-->

---
minutes: 2.5
---

# Four steps to solve any problem

| Step | Ask yourself | “I lost my keys” |
| --- | --- | --- |
| **1. Understand** | What is asked? What goes in and out? | Which keys? Where was I? |
| **2. Plan** | Which strategy can work? | Work backwards from now |
| **3. Carry out** | Am I following the plan, step by step? | Check each place in order |
| **4. Look back** | Is it correct? Can I use it again? | Found! Next time: use a hook |

<div class="callout">Strategies: <b>guess and check</b>, <b>work backwards</b>, <b>look for a pattern</b></div>

<style>
.slidev-layout.slidev-layout table { font-size: 21px; }
.slidev-layout.slidev-layout td:first-child { white-space: nowrap; }
</style>

<!--
Pólya's four steps. The last column uses lost keys as an example.

Step 1, understand the problem: what is being asked, and what are the inputs and the outputs? Here, the input is what I remember about today, and the output is the place where the keys are.

Step 2, devise a plan: choose a strategy. Guess and check means to try an answer and test it. Work backwards means to start from the end. Pattern recognition means to look for something similar to a known problem.

Step 3, carry out the plan: follow the chosen algorithm systematically, without jumping around.

Step 4, look back: verify the solution, think about it, and generalize it to new problems. This step is often forgotten.

The steps form a cycle: if the check fails, go back to an earlier step. The cycle works for math problems and for algorithms.
-->

---
minutes: 2
---

# Practice: which step is this?

<SortIt
  :bins="['Understand', 'Plan', 'Carry out', 'Look back']"
  :items="[
    { text: 'I test my answer with an empty list.', bin: 3, why: 'Checking the solution is part of looking back.' },
    { text: 'I ask: can the list have the same number twice?', bin: 0, why: 'Questions about the input help to understand the problem.' },
    { text: 'I follow my steps for each number in the list.', bin: 2, why: 'The plan is ready, and now you follow it.' },
    { text: 'This is like finding the smallest. I can use that idea.', bin: 1, why: 'Looking for a pattern is a way to make a plan.' },
  ]"
/>

<!--
The answers: testing an answer with an empty list is looking back. Asking whether the list can have the same number twice is understanding the problem. Following the steps for each number is carrying out the plan. Seeing that the problem is like finding the smallest is planning, because the strategy is pattern recognition.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# Can you sort yourselves?

Now you are the data, and you are the computer too.

<!--
The third part uses the four steps on a real problem: to sort a line of people by birthday.
-->

---
minutes: 9
---

# Line up by birthday, with one rule

<div class="cols wide-left">
<div>

- **Start:** stand in a line, in any order
- **Goal:** the line is sorted by birthday, from January to December
- **Rule:** you may **speak only** to the person on your **left**
- You may **listen** to the person on your **right**

<svg viewBox="0 0 520 130" role="img" aria-label="Three people in a line. Each person speaks only to the person on the left.">
  <g fill="#eef2ff" stroke="#3730a3" stroke-width="4"><circle cx="80" cy="38" r="22" /><path d="M40 118 a40 48 0 0 1 80 0 Z" /><circle cx="260" cy="38" r="22" /><path d="M220 118 a40 48 0 0 1 80 0 Z" /><circle cx="440" cy="38" r="22" /><path d="M400 118 a40 48 0 0 1 80 0 Z" /></g>
  <g stroke="#c2410c" stroke-width="5"><path d="M212 60 H144 M392 60 H324" /></g><path d="M128 60 l18 -10 v20 z M308 60 l18 -10 v20 z" fill="#c2410c" />
  <g text-anchor="middle" fill="#c2410c" style="font-size: 20px; font-weight: 700"><text x="172" y="44">speak</text><text x="352" y="44">speak</text></g>
</svg>

</div>
<div>

<WorkTimer :minutes="8" />

**First, talk about it:**

What do you need to know? What is your plan?

</div>
</div>

<!--
The class stands in a line in random order. The goal is a line that is sorted by birthday, from January to December. Only the month and the day matter, not the year.

There is one constraint, which means a rule that limits the solution. Each person may speak only to the person on the left, with words or gestures, and may listen to the person on the right. Nobody can see the whole line and tell everyone where to go. In the drawing, the arrows show who speaks to whom.

This is similar to a computer: it cannot look at the whole list at once. It compares two values at a time.
-->

---
minutes: 2
---

# Look back at what you just did

<div class="grid4">
<div class="card blue">

### Understand

You needed the **month and day**. The goal was a **sorted** line.

</div>
<div class="card blue">

### Plan

Did you compare **pairs**? Did you pass information along?

</div>
<div class="card orange">

### Carry out

What worked? How did the rule change your plan?

</div>
<div class="card orange">

### Look back

How could it be **faster**?

</div>
</div>

<div class="callout">Your method probably has a name: <b>insertion</b>, <b>bubble</b> or <b>selection sort</b>.</div>

<style>
.grid4 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.slidev-layout.slidev-layout .card { padding: 12px 18px; }
.slidev-layout.slidev-layout .card p { margin: 4px 0; }
.slidev-layout.slidev-layout .card h3 { margin: 0; }
</style>

<!--
The line-up followed Pólya's four steps.

Understand: the needed information was the month and the day of each birthday. The goal was sorted order. The constraint was local communication, which means talking only to a neighbor.

Plan: many groups compare pairs and swap when the order is wrong. Others pass information down the line.

Carry out: some ideas work, and others must change because of the rule.

Look back: is every pair in order? Could it be done faster?

The methods have names. In insertion sort, each person moves left until the place is right. In bubble sort, neighbors swap again and again until nobody needs to move. In selection sort, the earliest birthday goes first, then the next one. If all pairs work at the same time, it is a distributed sort.
-->

---
minutes: 4
---

# The line-up as an algorithm

<AlgoTrace algo="birthday" />

<!--
This is insertion sort in pseudocode. The input is a line of n students, and the output is the same line in order of birthdays. The arrow ← means "gets the value". Positions start at 0, as in many programming languages, so the last position is n − 1. The names and birthdays are invented.

Step 1: the FOR loop takes one student after the other, starting at position 1. This student is like a new card in a hand of cards. The algorithm remembers the birthday and the position.

Step 2: the WHILE loop compares with the neighbor on the left. If the neighbor's birthday is later, the two swap places, and currentIndex goes down by 1. The loop stops when the neighbor's birthday is not later, or when the student is first in line, at position 0.

Step 3: the student is in the correct position, and the FOR loop takes the next one.

The random line is Ana, Ben, Maya, Omar and Li. The result is Ben, Li, Ana, Omar and Maya. The left part of the line is always sorted, and it grows by one student each time.
-->

---
minutes: 2
---

# The same algorithm as a flowchart

<svg viewBox="0 0 880 372" role="img" aria-label="Flowchart of insertion sort. Start. Set i to 1. Is i less than n? No: end. Yes: take student i. Is the left neighbor's birthday later? Yes: swap, move one place left, and ask again. No: add 1 to i and go back to the first question.">
  <g fill="none" stroke="#0f172a" stroke-width="4"><path d="M100 170 H116 M222 170 H238 M410 170 H434 M600 170 H616 M325 232 V292 M740 242 V262 M740 302 V318" /><path d="M830 340 H866 V170 H862" stroke="#c2410c" /><path d="M740 98 V34 H610 M430 34 H325 V92" stroke="#c2410c" /></g>
  <g fill="#0f172a"><path d="M128 170 l-15 -9 v18 z M250 170 l-15 -9 v18 z M446 170 l-15 -9 v18 z M628 170 l-15 -9 v18 z M325 304 l-9 -15 h18 z M740 272 l-9 -15 h18 z M740 328 l-9 -15 h18 z" /><path d="M850 170 l15 -9 v18 z M598 34 l15 -9 v18 z M325 104 l-9 -15 h18 z" fill="#c2410c" /></g>
  <g stroke-width="3" fill="#fff" stroke="#3730a3"><rect x="128" y="147" width="94" height="46" /><rect x="446" y="140" width="154" height="60" /><rect x="650" y="272" width="180" height="38" /><rect x="650" y="328" width="180" height="38" /><rect x="430" y="12" width="168" height="44" /></g>
  <g stroke-width="3" fill="#fff7ed" stroke="#c2410c"><rect x="8" y="147" width="92" height="46" rx="23" /><rect x="279" y="304" width="92" height="46" rx="23" /></g>
  <path d="M250 170 L325 106 L410 170 L325 234 Z M628 170 L740 98 L850 170 L740 244 Z" fill="#eef2ff" stroke="#3730a3" stroke-width="3" stroke-linejoin="round" />
  <g text-anchor="middle" fill="#0f172a" style="font-size: 20px"><text x="54" y="177">Start</text><text x="175" y="177">i ← 1</text><text x="328" y="177">i &lt; n ?</text><text x="523" y="165">Take</text><text x="523" y="189">student i</text><text x="740" y="164">Left neighbor</text><text x="740" y="188">born later?</text><text x="740" y="298">Swap the two</text><text x="740" y="354">Go 1 place left</text><text x="514" y="41">i ← i + 1</text><text x="325" y="334">End</text><text x="424" y="150">Yes</text><text x="346" y="266">No</text><text x="766" y="262">Yes</text><text x="762" y="84">No</text></g>
</svg>

<div class="callout">Two arrows go back, so there are <b>two loops</b>: one inside the other.</div>

<style>
.slidev-layout svg { display: block; width: 100%; height: 350px; }
.slidev-layout.slidev-layout .callout { margin-top: 8px; }
</style>

<!--
The flowchart shows the same insertion sort. It starts on the left with a line of n students and sets i to 1.

The first diamond asks if i is less than n. No leads to End: the students are sorted. Yes leads to the action "take student i", which sets currentBirthday and currentIndex.

The second diamond asks if there is a left neighbor whose birthday is later. In the pseudocode, this is "currentIndex > 0 AND BirthdayOf(currentIndex − 1) is later than currentBirthday". Yes leads to a swap, then currentIndex goes down by 1, and the question is asked again. No means that the student stands in the right place, so i goes up by 1, and the first question is asked again. If the student is first in line, there is no left neighbor, and the answer is No.

The orange arrows go back to a question. Each one is a loop. The WHILE loop is inside the FOR loop.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 4</div>

# What if the problem is too big?

Do not solve it all at once.

<!--
The last part is about large problems: abstraction and top-down design.
-->

---
minutes: 2
---

# Hide the details, then split the problem

<div class="cols">
<div class="card blue">

### Abstraction

- Look at the **big picture** first
- **Hide** the details, or leave them for later

</div>
<div class="card orange">

### Top-down design

- **Decompose:** split into subproblems
- **Solve** each one
- **Combine** the solutions

</div>
</div>

<div class="callout">Also called <b>divide and conquer</b>. Good parts are <b>natural</b> and do <b>one job</b> each.</div>

<!--
A complex problem can be overwhelming. The solution is not to do everything at once.

Abstraction means to focus on the high-level design and to hide details, or defer them, which means to leave them for later. For example, a driver uses the steering wheel and does not think about the engine.

Top-down design means to break a big problem into subproblems, solve each one, and combine the solutions. This strategy is called divide and conquer: decompose, solve, combine.

The subproblems should be natural and cohesive. Cohesive means that each part makes sense as a unit and does one job.
-->

---
minutes: 1.5
---

# Example: a program for student grades

<svg viewBox="0 0 880 250" role="img" aria-label="The problem, manage student grades, is split into three subproblems: input grades, calculate averages, output results.">
  <path d="M440 70 V110 M145 140 V110 H735 V140 M440 110 V140" fill="none" stroke="#0f172a" stroke-width="4" />
  <g fill="#0f172a"><path d="M145 152 l-9 -15 h18 z M440 152 l-9 -15 h18 z M735 152 l-9 -15 h18 z" /></g>
  <rect x="270" y="10" width="340" height="60" rx="12" fill="#fff7ed" stroke="#c2410c" stroke-width="4" />
  <g fill="#eef2ff" stroke="#3730a3" stroke-width="4"><rect x="20" y="152" width="250" height="84" rx="12" /><rect x="315" y="152" width="250" height="84" rx="12" /><rect x="610" y="152" width="250" height="84" rx="12" /></g>
  <g text-anchor="middle" fill="#0f172a" style="font-size: 22px"><text x="440" y="49" style="font-weight: 700">Manage student grades</text><text x="145" y="203">1. Input grades</text><text x="440" y="203">2. Calculate averages</text><text x="735" y="203">3. Output results</text></g>
</svg>

- Each part is **small** and does **one job**
- We build each part with the same three blocks: **sequence, selection, repetition**

<!--
The problem is a program that manages student grades. It can be split into three subproblems: input grades, calculate averages, and output results. Each one is self-contained, and together they form the full solution.

Each subproblem is then written with the three building blocks. Sequence means steps that run one after another. Selection means decisions, such as IF. Repetition means loops.
-->

---
minutes: 2
---

# New problem: the average of each line

<div class="cols center">
<div>

A file is full of numbers. Print the **average of each line**.

The file ends with **−1** alone on a line.

**Understand it first:**

- What is the **input**? The **output**?
- How do we know when to **stop**?

</div>
<div>

```text
20 5 13 104 38 12
4 1000
2 4 6 8 10
97 91 89 87 83 79 73 71
-1
```

</div>
</div>

<!--
The problem: given a file full of numbers, compute the average of each line. The file ends with −1 alone on a line.

Pólya's first step is to understand. The input is the file: lines of numbers, and the lines have different lengths. The output is one average for each line. The algorithm stops at the line that contains only −1. A value like this, which marks the end of the data, is called a sentinel. No average is printed for it.

For example, the second line has two numbers, 4 and 1000. The sum is 1004, and the average is 502.
-->

---
minutes: 2
---

# Make a plan: split it, then combine

<svg viewBox="0 0 880 262" role="img" aria-label="The problem, averages of a file, is repeated for each line and split into three parts: get a line, compute its average, print it. Computing the average is split again into add the numbers, count them, and divide.">
  <path d="M440 56 V76 M145 96 V76 H735 V96 M440 76 V96 M440 152 V176 M240 196 V176 H640 V196 M440 176 V196" fill="none" stroke="#0f172a" stroke-width="4" />
  <rect x="210" y="4" width="460" height="52" rx="12" fill="#fff7ed" stroke="#c2410c" stroke-width="4" />
  <g fill="#eef2ff" stroke="#3730a3" stroke-width="4"><rect x="20" y="96" width="250" height="56" rx="12" /><rect x="315" y="96" width="250" height="56" rx="12" /><rect x="610" y="96" width="250" height="56" rx="12" /></g>
  <g fill="#fff" stroke="#64748b" stroke-width="3"><rect x="150" y="196" width="180" height="50" rx="10" /><rect x="350" y="196" width="180" height="50" rx="10" /><rect x="550" y="196" width="180" height="50" rx="10" /></g>
  <g text-anchor="middle" fill="#0f172a" style="font-size: 23px"><text x="440" y="38" style="font-weight: 700">Repeat for each line, until −1</text><text x="145" y="132">Get a line</text><text x="440" y="132">Compute its average</text><text x="735" y="132">Print it</text><text x="240" y="229">Add them</text><text x="440" y="229">Count them</text><text x="640" y="229">Divide</text></g>
</svg>

- **Decompose:** three small jobs for each line
- **Abstraction:** “compute its average” hides three smaller steps
- **Combine:** a loop puts the parts together

<!--
Pólya's second step is to make a plan, here with top-down design.

The work for one line has three parts: get a line, compute its average, and print it. A loop repeats these parts until the line is −1.

"Compute its average" is an abstraction. At first we only write its name. Later we split it into smaller steps: add the numbers, count them, and divide the sum by the count.
-->

---
minutes: 4
---

# Solve it: the averages algorithm

<AlgoTrace algo="average" />

<!--
Pólya's third step is to carry out the plan. The algorithm gets the first line. While the line is not −1, it computes the average, prints it, and gets the next line.

The last step inside the loop is important. Without "Get next line of numbers", the line never changes, and the loop repeats forever.

The four results: 192 divided by 6 is 32. 1004 divided by 2 is 502. 30 divided by 5 is 6. 670 divided by 8 is 83.75. Then the line is −1, and the algorithm stops.

Pólya's fourth step is to look back. If the first line is already −1, the loop never starts and nothing is printed, which is correct. An empty line would be a problem, because the algorithm would divide by 0.
-->

---
minutes: 1
---

# Quick check: one step is missing

<div class="cols center">
<div>

```text
Get line of numbers
While line is not -1 Do
    Compute average of line
    Print average
End While
```

**What happens?**

</div>
<div>

<Quiz
  :options="['It prints all the averages', 'It prints the first average forever', 'It prints nothing']"
  :answer="1"
  explain="The line never changes, so it is never −1."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
.slidev-layout.slidev-layout pre code { font-size: 19px !important; }
</style>

<!--
The answer is B. The step "Get next line of numbers" is missing. The algorithm reads the first line once, computes its average and prints it. Then the loop asks again if the line is −1. It is still the first line, so the algorithm prints the same average again, forever. This is called an infinite loop.
-->

---
minutes: 1
---

# Four things to remember from today

- **Understand, plan, carry out, look back**
- Use rules with **judgment**: mastery, not pedantry
- Your birthday line-up was a **sorting algorithm**
- Big problem? **Decompose, solve, combine**

<!--
Four ideas summarize the lecture. Pólya's four steps are: understand the problem, make a plan, carry it out, and look back. Rules and algorithms are tools, and mastery means using them with judgment. The birthday line-up can be written as insertion sort. A big problem becomes easier when it is split into small, natural parts.
-->

---
hide: true
minutes: 0
---

# How problem solving connects to CS2023

| In this lecture | CS2023 knowledge unit |
| --- | --- |
| Algorithms as solutions; sorting | SDF-Algorithms 1, 2 (CS Core) |
| Tracing loops, conditions and variables | SDF-Fundamentals 1, 2, 3 (CS Core) |
| Insertion sort | AL-Foundational 12a (CS Core) |
| Divide and conquer as an idea | AL-Strategies 1c (CS Core) |

- **Dispositions:** meticulous, persistent (SDF)

<p class="small">Numbers are topic numbers. Checked against the CS2023 Body of Knowledge (csed.acm.org). Introductory coverage; not full CS Core treatment.</p>

<style>
.slidev-layout.slidev-layout table { font-size: 20px; }
.slidev-layout.slidev-layout .small { font-size: 18px; }
</style>

<!--
How this lecture maps to Computer Science Curricula 2023 (CS2023), checked against the Body of Knowledge published at csed.acm.org.

SDF-Algorithms, topic 1, is the concept of algorithm, and topic 2 is common algorithms such as sorting. SDF-Fundamentals, topics 1 to 3, are variables, flow of control, and assignment, conditional and iterative statements. AL-Foundational, topic 12a, names insertion sort. AL-Strategies, topic 1c, is divide and conquer.

CS2023 does not name Pólya's four steps. They are used here as a teaching tool. The coverage is introductory and does not complete any CS Core unit.
-->

---
minutes: 0.5
---

# Next time: a robot runs a race

<div class="cols">
<div class="card blue">

### Next time

- **Karel the Robot** and top-down design
- **Searching** and **sorting**

</div>
<div class="card orange">

### Try it at home

- Use the four steps on a real problem, such as **packing for a trip**
- Write “compute average of line” in pseudocode

</div>
</div>

<Credit />

<!--
The next lecture uses top-down design to guide Karel the Robot through a race, and then compares ways to search and sort.

One answer to the second optional exercise: set sum to 0 and count to 0. While there are more numbers in the line, add the next number to sum, and add 1 to count. Then set average to sum divided by count.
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
