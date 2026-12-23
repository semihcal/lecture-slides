---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1800 – Recursion
info: |
  Recursion means defining something in terms of a smaller version of itself.
  We look at base cases and recursive cases, write recursive functions for
  factorial, the sum of a list and the biggest number in a list, and use
  recursion with a turtle to draw nested squares and trees.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1800</div>

# Recursion solves a problem with a <span class="hl">smaller copy</span> of itself

<p class="cover-course">Computing in Python</p>

<div class="cover-topics">
  <span>Base case</span>
  <span>Recursive case</span>
  <span>factorial()</span>
  <span>Recursive drawing</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 300">
      <line x1="160.0" y1="290.0" x2="160.0" y2="206.0" stroke="#78350f" stroke-width="9.0" stroke-linecap="round" />
      <line x1="160.0" y1="206.0" x2="195.0" y2="145.4" stroke="#78350f" stroke-width="7.4" stroke-linecap="round" />
      <line x1="195.0" y1="145.4" x2="243.5" y2="117.4" stroke="#a16207" stroke-width="5.8" stroke-linecap="round" />
      <line x1="243.5" y1="117.4" x2="285.5" y2="117.4" stroke="#a16207" stroke-width="4.2" stroke-linecap="round" />
      <line x1="285.5" y1="117.4" x2="309.7" y2="131.4" stroke="#15803d" stroke-width="2.6" stroke-linecap="round" />
      <line x1="309.7" y1="131.4" x2="316.7" y2="143.5" stroke="#15803d" stroke-width="2.0" stroke-linecap="round" />
      <line x1="309.7" y1="131.4" x2="323.7" y2="131.4" stroke="#15803d" stroke-width="2.0" stroke-linecap="round" />
      <line x1="285.5" y1="117.4" x2="309.7" y2="103.4" stroke="#15803d" stroke-width="2.6" stroke-linecap="round" />
      <line x1="309.7" y1="103.4" x2="323.7" y2="103.4" stroke="#15803d" stroke-width="2.0" stroke-linecap="round" />
      <line x1="309.7" y1="103.4" x2="316.7" y2="91.3" stroke="#15803d" stroke-width="2.0" stroke-linecap="round" />
      <line x1="243.5" y1="117.4" x2="264.5" y2="81.0" stroke="#a16207" stroke-width="4.2" stroke-linecap="round" />
      <line x1="264.5" y1="81.0" x2="288.7" y2="67.0" stroke="#15803d" stroke-width="2.6" stroke-linecap="round" />
      <line x1="288.7" y1="67.0" x2="302.7" y2="67.0" stroke="#15803d" stroke-width="2.0" stroke-linecap="round" />
      <line x1="288.7" y1="67.0" x2="295.7" y2="54.9" stroke="#15803d" stroke-width="2.0" stroke-linecap="round" />
      <line x1="264.5" y1="81.0" x2="264.5" y2="53.0" stroke="#15803d" stroke-width="2.6" stroke-linecap="round" />
      <line x1="264.5" y1="53.0" x2="271.5" y2="40.9" stroke="#15803d" stroke-width="2.0" stroke-linecap="round" />
      <line x1="264.5" y1="53.0" x2="257.5" y2="40.9" stroke="#15803d" stroke-width="2.0" stroke-linecap="round" />
      <line x1="195.0" y1="145.4" x2="195.0" y2="89.4" stroke="#a16207" stroke-width="5.8" stroke-linecap="round" />
      <line x1="195.0" y1="89.4" x2="216.0" y2="53.0" stroke="#a16207" stroke-width="4.2" stroke-linecap="round" />
      <line x1="216.0" y1="53.0" x2="240.2" y2="39.0" stroke="#15803d" stroke-width="2.6" stroke-linecap="round" />
      <line x1="240.2" y1="39.0" x2="254.2" y2="39.0" stroke="#15803d" stroke-width="2.0" stroke-linecap="round" />
      <line x1="240.2" y1="39.0" x2="247.2" y2="26.9" stroke="#15803d" stroke-width="2.0" stroke-linecap="round" />
      <line x1="216.0" y1="53.0" x2="216.0" y2="25.0" stroke="#15803d" stroke-width="2.6" stroke-linecap="round" />
      <line x1="216.0" y1="25.0" x2="223.0" y2="12.9" stroke="#15803d" stroke-width="2.0" stroke-linecap="round" />
      <line x1="216.0" y1="25.0" x2="209.0" y2="12.9" stroke="#15803d" stroke-width="2.0" stroke-linecap="round" />
      <line x1="195.0" y1="89.4" x2="174.0" y2="53.0" stroke="#a16207" stroke-width="4.2" stroke-linecap="round" />
      <line x1="174.0" y1="53.0" x2="174.0" y2="25.0" stroke="#15803d" stroke-width="2.6" stroke-linecap="round" />
      <line x1="174.0" y1="25.0" x2="181.0" y2="12.9" stroke="#15803d" stroke-width="2.0" stroke-linecap="round" />
      <line x1="174.0" y1="25.0" x2="167.0" y2="12.9" stroke="#15803d" stroke-width="2.0" stroke-linecap="round" />
      <line x1="174.0" y1="53.0" x2="149.8" y2="39.0" stroke="#15803d" stroke-width="2.6" stroke-linecap="round" />
      <line x1="149.8" y1="39.0" x2="142.8" y2="26.9" stroke="#15803d" stroke-width="2.0" stroke-linecap="round" />
      <line x1="149.8" y1="39.0" x2="135.8" y2="39.0" stroke="#15803d" stroke-width="2.0" stroke-linecap="round" />
      <line x1="160.0" y1="206.0" x2="125.0" y2="145.4" stroke="#78350f" stroke-width="7.4" stroke-linecap="round" />
      <line x1="125.0" y1="145.4" x2="125.0" y2="89.4" stroke="#a16207" stroke-width="5.8" stroke-linecap="round" />
      <line x1="125.0" y1="89.4" x2="146.0" y2="53.0" stroke="#a16207" stroke-width="4.2" stroke-linecap="round" />
      <line x1="146.0" y1="53.0" x2="170.2" y2="39.0" stroke="#15803d" stroke-width="2.6" stroke-linecap="round" />
      <line x1="170.2" y1="39.0" x2="184.2" y2="39.0" stroke="#15803d" stroke-width="2.0" stroke-linecap="round" />
      <line x1="170.2" y1="39.0" x2="177.2" y2="26.9" stroke="#15803d" stroke-width="2.0" stroke-linecap="round" />
      <line x1="146.0" y1="53.0" x2="146.0" y2="25.0" stroke="#15803d" stroke-width="2.6" stroke-linecap="round" />
      <line x1="146.0" y1="25.0" x2="153.0" y2="12.9" stroke="#15803d" stroke-width="2.0" stroke-linecap="round" />
      <line x1="146.0" y1="25.0" x2="139.0" y2="12.9" stroke="#15803d" stroke-width="2.0" stroke-linecap="round" />
      <line x1="125.0" y1="89.4" x2="104.0" y2="53.0" stroke="#a16207" stroke-width="4.2" stroke-linecap="round" />
      <line x1="104.0" y1="53.0" x2="104.0" y2="25.0" stroke="#15803d" stroke-width="2.6" stroke-linecap="round" />
      <line x1="104.0" y1="25.0" x2="111.0" y2="12.9" stroke="#15803d" stroke-width="2.0" stroke-linecap="round" />
      <line x1="104.0" y1="25.0" x2="97.0" y2="12.9" stroke="#15803d" stroke-width="2.0" stroke-linecap="round" />
      <line x1="104.0" y1="53.0" x2="79.8" y2="39.0" stroke="#15803d" stroke-width="2.6" stroke-linecap="round" />
      <line x1="79.8" y1="39.0" x2="72.8" y2="26.9" stroke="#15803d" stroke-width="2.0" stroke-linecap="round" />
      <line x1="79.8" y1="39.0" x2="65.8" y2="39.0" stroke="#15803d" stroke-width="2.0" stroke-linecap="round" />
      <line x1="125.0" y1="145.4" x2="76.5" y2="117.4" stroke="#a16207" stroke-width="5.8" stroke-linecap="round" />
      <line x1="76.5" y1="117.4" x2="55.5" y2="81.0" stroke="#a16207" stroke-width="4.2" stroke-linecap="round" />
      <line x1="55.5" y1="81.0" x2="55.5" y2="53.0" stroke="#15803d" stroke-width="2.6" stroke-linecap="round" />
      <line x1="55.5" y1="53.0" x2="62.5" y2="40.9" stroke="#15803d" stroke-width="2.0" stroke-linecap="round" />
      <line x1="55.5" y1="53.0" x2="48.5" y2="40.9" stroke="#15803d" stroke-width="2.0" stroke-linecap="round" />
      <line x1="55.5" y1="81.0" x2="31.3" y2="67.0" stroke="#15803d" stroke-width="2.6" stroke-linecap="round" />
      <line x1="31.3" y1="67.0" x2="24.3" y2="54.9" stroke="#15803d" stroke-width="2.0" stroke-linecap="round" />
      <line x1="31.3" y1="67.0" x2="17.3" y2="67.0" stroke="#15803d" stroke-width="2.0" stroke-linecap="round" />
      <line x1="76.5" y1="117.4" x2="34.5" y2="117.4" stroke="#a16207" stroke-width="4.2" stroke-linecap="round" />
      <line x1="34.5" y1="117.4" x2="10.3" y2="103.4" stroke="#15803d" stroke-width="2.6" stroke-linecap="round" />
      <line x1="10.3" y1="103.4" x2="3.3" y2="91.3" stroke="#15803d" stroke-width="2.0" stroke-linecap="round" />
      <line x1="10.3" y1="103.4" x2="-3.7" y2="103.4" stroke="#15803d" stroke-width="2.0" stroke-linecap="round" />
      <line x1="34.5" y1="117.4" x2="10.3" y2="131.4" stroke="#15803d" stroke-width="2.6" stroke-linecap="round" />
      <line x1="10.3" y1="131.4" x2="-3.7" y2="131.4" stroke="#15803d" stroke-width="2.0" stroke-linecap="round" />
      <line x1="10.3" y1="131.4" x2="3.3" y2="143.5" stroke="#15803d" stroke-width="2.0" stroke-linecap="round" />
  </svg>
</div>
</div>

<!--
This lecture introduces recursion: defining something in terms of a smaller version of itself. It covers what makes a recursive definition useful (a base case and a recursive case), the top-down way of solving problems with a "leap of faith", recursive Python functions for factorial, adding up a list and finding the biggest number in a list, how recursion compares with loops, and drawing nested squares and trees with a turtle.

The drawing on the right is a tree drawn recursively, the same idea as the tree() function at the end of the lecture: a brown trunk splits into two branches at 30 degrees to each side, each branch is a smaller tree that splits again, and the last, shortest branches are green.

CS2023 mapping (indicative, introductory coverage): Software Development Fundamentals (SDF) for recursive functions, base cases and recursion compared with iteration; Algorithmic Foundations (AL) for the top-down, divide-the-problem way of thinking; Graphics and Interactive Techniques (GIT) for drawing recursive shapes with a turtle.

See also: last lecture on regular expressions; the turtle and function lectures from the first weeks; next lecture, which finishes recursion.
-->

---
minutes: 1
---

# Last time: regular expressions

<div class="card">

What did we talk about last time?

- Regular expressions

</div>

<!--
Last time covered regular expressions: patterns of text written with symbols such as sets, special sequences, *, + and ?, and the re module's findall(), split() and sub() functions. Today starts a new idea, recursion.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# Recursion

To understand recursion, you must first understand recursion.

<!--
Part 1 is about what recursion is. The joke in the subtitle, "To understand recursion, you must first understand recursion", is itself recursive: it defines understanding recursion in terms of understanding recursion. As the next slide explains, that definition is useless, because it never gets any simpler.
-->

---
minutes: 1
---

# Recursion defines something in terms of itself

<div class="cols wide-left">
<div>

- Defining something in terms of itself
- To be useful, the definition must be based on progressively simpler definitions of the thing being defined

</div>
<div>

<svg viewBox="0 0 320 240" role="img" aria-label="A picture that contains a smaller copy of itself, again and again" style="width: 100%;">
    <rect x="10.0" y="10.0" width="300.0" height="220.0" rx="6.0" fill="#eef2ff" stroke="#3730a3" stroke-width="4.0" />
    <circle cx="70.0" cy="65.0" r="27.0" fill="#f59e0b" />
    <path d="M22.0 212.4 L85.0 131.0 L136.0 212.4 Z" fill="#15803d" />
    <rect x="151.0" y="93.6" width="144.0" height="110.0" rx="2.9" fill="#fff7ed" stroke="#c2410c" stroke-width="1.9" />
    <circle cx="179.8" cy="121.1" r="13.0" fill="#f59e0b" />
    <path d="M156.8 194.8 L187.0 154.1 L211.5 194.8 Z" fill="#15803d" />
    <rect x="218.7" y="135.4" width="69.1" height="55.0" rx="1.4" fill="#eef2ff" stroke="#3730a3" stroke-width="1.0" />
    <circle cx="232.5" cy="149.1" r="6.2" fill="#f59e0b" />
    <path d="M221.4 186.0 L236.0 165.6 L247.7 186.0 Z" fill="#15803d" />
    <rect x="251.2" y="156.3" width="33.2" height="27.5" rx="1.0" fill="#fff7ed" stroke="#c2410c" stroke-width="1.0" />
    <circle cx="257.8" cy="163.2" r="3.0" fill="#f59e0b" />
    <path d="M252.5 181.6 L259.5 171.4 L265.1 181.6 Z" fill="#15803d" />
    <rect x="266.8" y="166.7" width="15.9" height="13.8" rx="1.0" fill="#eef2ff" stroke="#3730a3" stroke-width="1.0" />
    <circle cx="269.9" cy="170.2" r="1.4" fill="#f59e0b" />
    <path d="M267.4 179.4 L270.7 174.3 L273.4 179.4 Z" fill="#15803d" />
</svg>

</div>
</div>

<!--
Recursion means defining something in terms of itself. To be useful, the definition must be based on progressively simpler definitions of the thing being defined, so that it eventually reaches something that needs no further definition.

The drawing shows a picture that contains itself. The outer frame, in indigo, holds a sun, a green hill and, in the lower right, a smaller copy of the whole picture. That copy, in orange, holds a smaller sun, a smaller hill and an even smaller copy, and so on. Each copy is simpler, just smaller, than the one around it. This is often called the Droste effect, after a Dutch cocoa box from the early 1900s whose picture showed a nurse holding a box with the same picture on it.

The joke on the previous slide breaks the rule: "understanding recursion" is defined by "understanding recursion", which is not any simpler, so the definition never ends.
-->

---
minutes: 3
---

# Bottom up: repeat a pattern on every part

- It's possible to define something recursively from the bottom up
- We start with a simple pattern and repeat the pattern, using a copy of the pattern for each part of the starting pattern

<KochSteps />

<!--
One way to build something recursively is from the bottom up. You start with a simple pattern and then repeat it, using a copy of the pattern for each part of the starting pattern.

The interactive shows this with a pattern made of lines. Step 0 is one straight line. The pattern, drawn in orange, is a line with a triangular bump in the middle: four lines, each a third as long as the original. At step 1, the single line is replaced by the pattern, giving 4 lines. At step 2, each of those 4 lines is replaced by a smaller copy of the pattern, giving 16 lines. Step 3 has 64 lines and step 4 has 256. Each step uses the same rule on every part of the previous step, and the shape quickly looks complicated even though the rule is simple. This particular shape is known as the Koch curve, described by the Swedish mathematician Helge von Koch in 1904.
-->

---
minutes: 2
---

# Top down: n! is n times a smaller factorial

<div class="cols">
<div>

Explicitly:

<p class="fact">n! = (n)(n – 1)(n – 2) … (2)(1)</p>

Recursively:

<p class="fact">n! = (n)(n – 1)!<br>1! = 1</p>

</div>
<div class="chain">

<div style="margin-left: 0">6! = 6 ∙ 5!</div>
<div style="margin-left: 28px">5! = 5 ∙ 4!</div>
<div style="margin-left: 56px">4! = 4 ∙ 3!</div>
<div style="margin-left: 84px">3! = 3 ∙ 2!</div>
<div style="margin-left: 112px">2! = 2 ∙ 1!</div>
<div style="margin-left: 140px">1! = 1</div>
<div class="total">6! = 6 ∙ 5 ∙ 4 ∙ 3 ∙ 2 ∙ 1 = 720</div>

</div>
</div>

<style>
.fact { margin: 4px 0 14px 28px; font-family: var(--slidev-font-mono, monospace); font-size: 22px; }
.chain div { font-family: var(--slidev-font-mono, monospace); font-size: 22px; line-height: 1.6; }
.chain .total { margin-top: 10px; color: #c2410c; font-weight: 700; }
</style>

<!--
The other direction is top down: start with the whole thing and describe it with a smaller version of itself.

Factorial is the standard example. Explicitly, n factorial, written n!, is n times n minus 1 times n minus 2 and so on down to 2 times 1. Recursively, n! is n times (n minus 1)!, and 1! is 1. The second line is what stops the definition.

The right side works out 6! with the recursive definition. 6! is 6 times 5!. To know 5!, it is 5 times 4!; 4! is 4 times 3!; 3! is 3 times 2!; 2! is 2 times 1!; and 1! is simply 1. Each line is indented further, because each one is a smaller problem inside the one above. Once 1! is known, the answers come back up: 2! is 2, 3! is 6, 4! is 24, 5! is 120, and 6! is 6 times 5 times 4 times 3 times 2 times 1, which is 720.
-->

---
minutes: 2
---

# A useful recursion has a base case and a recursive case

Two parts:

- **Base case(s)**
  - Tells recursion when to stop
  - For factorial, n = 1 or n = 0 are examples of base cases
- **Recursive case(s)**
  - Allows recursion to progress
  - "Leap of faith"
  - For factorial, n > 1 is the recursive case

<!--
A useful recursion has two parts.

The base case, or base cases, tell the recursion when to stop. They are the simple versions of the problem whose answer is known without any more recursion. For factorial, n equal to 1 or n equal to 0 are base cases: both 1! and 0! are 1.

The recursive case, or cases, let the recursion make progress: they describe the problem using a smaller version of the same problem. Writing one takes a "leap of faith": you assume the smaller problem gets solved correctly and only work out how to use its answer. For factorial, n greater than 1 is the recursive case: n! is n times (n minus 1)!.

Without a base case, the recursion would never stop, like the joke at the start.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# Solving Problems with Recursion

Handle one step, then trust recursion with the smaller problem that is left.

<!--
Part 2 turns recursion into a way of solving problems and writing Python functions: factorial, adding up a list, and finding the biggest number in a list.
-->

---
minutes: 1
---

# Solve the next step, then make the leap of faith

- Top down approach
- Don't try to solve the whole problem
- Deal with the next step in the problem
- Then make the "leap of faith"
- Assume that you can solve any smaller part of the problem

<!--
The approach for recursive problems is top down. Don't try to solve the whole problem at once. Deal with only the next step of the problem. Then make the "leap of faith": assume that you can already solve any smaller part of the problem, and use that solution. The base case makes sure the smaller and smaller problems eventually become one that is solved directly.
-->

---
minutes: 1
---

# Walking to the door: take one step, then walk to the door

<div class="card">

Problem: You want to walk to the door

- **Base case** (if you reach the door):
  - You're done!
- **Recursive case** (if you aren't there yet):
  - Take a step toward the door

</div>

<!--
Walking to the door is a small example of this approach. The problem: you want to walk to the door.

Base case: if you have reached the door, you are done. Recursive case: if you are not there yet, take one step toward the door. After that step, what is left is the same problem, walking to the door, just one step shorter, so the same two rules are used again.
-->

---
minutes: 2
---

# Try it: each step leaves a smaller problem

<DoorWalk />

<!--
This interactive replaces the source's diagram. The person starts five steps from the door, inside an orange box labelled Problem, which covers everything that still has to be walked.

Each click is one more use of the same rules. While the person is not at the door, the recursive case applies: take one step, and a new, smaller Problem box appears, starting where the person now stands. The older boxes stay as dashed outlines, because each of those problems is only finished once the smaller problem inside it is finished. The list underneath shows each call: five steps away, four, three, two, one.

After five steps the person is at the door, zero steps away. That is the base case: you are done, and no smaller problem is created.
-->

---
minutes: 1
---

# Factorial: base case n ≤ 1, recursive case n > 1

- **Base case** (n ≤ 1):
  - 1! = 0! = 1
- **Recursive case** (n > 1):
  - n! = n(n – 1)!

<!--
Implementing factorial uses the same two parts. The base case is n less than or equal to 1: both 1! and 0! are 1. The recursive case is n greater than 1: n! is n times (n minus 1)!.
-->

---
minutes: 2
---

# factorial() calls itself with a smaller n

```python {all|2-3|4-5|all} {lines:true}
def factorial(n):
    if n <= 1:
        return 1
    else:
        return n*factorial(n - 1)
```

<div class="labels">
<div class="card orange">Lines 2–3: <b>base case</b></div>
<div class="card blue">Lines 4–5: <b>recursive case</b></div>
</div>

<style>
.labels { display: flex; gap: 16px; margin-top: 14px; }
</style>

<!--
This is factorial() in Python.

Line 1 defines factorial() with one parameter, n. Lines 2 and 3 are the base case: if n is less than or equal to 1, the function returns 1 straight away, without calling itself. Lines 4 and 5 are the recursive case: otherwise it returns n times factorial(n - 1). That is a call to the same function with a smaller argument, which is the leap of faith: the function trusts that factorial(n - 1) gives the right answer and multiplies it by n.

factorial(6) returns 720, and factorial(0) returns 1, both checked in Python 3.13. Each call works on a smaller n, so the calls always reach the base case.
-->

---
minutes: 3
---

# Try it: watch the calls go down and the answers come back

<CallStack />

<!--
This interactive shows what happens inside the computer when a recursive function runs. Each box is one call of the function, waiting for its own answer.

With factorial and n = 4: factorial(4) is the recursive case, so it needs factorial(3) first and waits. factorial(3) needs factorial(2), which needs factorial(1). factorial(1) reaches the base case and returns 1. Then the answers come back up: factorial(2) returns 2 times 1 = 2, factorial(3) returns 3 times 2 = 6, and factorial(4) returns 4 times 6 = 24, the final answer. With n = 6 the final answer is 720.

The same interactive also runs the two functions from the next slides on the list [3, 5, 2, 7]: recursiveSum() returns 17, and recursiveMax() returns 7. In every case the calls go down until a base case, and only then do the answers come back up, in the reverse order. Each waiting call keeps its own n or its own list, separate from the others.
-->

---
minutes: 2
---

# Recursion and loops can do the same jobs

- Any program that uses loops can be done with recursion
- Any program that uses recursion can be done with loops
- Sometimes it's easier to use loops; sometimes it's easier to use recursion
- A base case is necessary in recursion to tell the process when to stop
  - This is like a condition for while loop or the amount of iteration for a for loop
- A recursive case is necessary so that recursion can continue
  - This is similar to how a loop jumps back up to the top when it gets to the bottom

<!--
Recursion and loops can do the same jobs. Any program that uses loops can be written with recursion instead, and any program that uses recursion can be written with loops. Sometimes loops are easier, and sometimes recursion is.

The parts match up. The base case tells recursion when to stop, like the condition of a while loop or the number of repetitions of a for loop. The recursive case makes the recursion continue, like a loop jumping back to the top when it reaches the bottom of its body.

For example, factorial with a loop starts a result at 1 and multiplies it by every number from 2 to n.
-->

---
minutes: 1
---

# Adding up a list: the first item plus the sum of the rest

- **Base case** (Empty list):
  - 0
- **Recursive case** (At least one thing left in the list):
  - The value of the first thing plus the sum of the rest of the list

<!--
Adding up the numbers in a list recursively. The base case is the empty list, whose sum is 0. The recursive case, when at least one thing is left in the list, is the value of the first thing plus the sum of the rest of the list. "The sum of the rest of the list" is the same problem with a list one item shorter, which is where the leap of faith comes in.
-->

---
minutes: 2
---

# recursiveSum() adds the first item to the sum of the rest

```python {all|2-3|4-5|all} {lines:true}
def recursiveSum(list):
    if len(list) == 0:
        return 0
    else:
        return list[0] + recursiveSum(list[1:])
```

<div class="labels">
<div class="card orange">Lines 2–3: <b>base case</b></div>
<div class="card blue">Lines 4–5: <b>recursive case</b></div>
</div>

<style>
.labels { display: flex; gap: 16px; margin-top: 14px; }
</style>

<!--
This is recursiveSum() in Python.

Lines 2 and 3 are the base case: if the list has length 0, the sum is 0. Lines 4 and 5 are the recursive case: return the first item, list[0], plus recursiveSum() of the rest of the list. list[1:] is a slice from index 1 to the end, a new list without the first item, so every call gets a list one item shorter until it is empty.

recursiveSum([3, 5, 2]) is 3 + recursiveSum([5, 2]), which is 3 + 5 + recursiveSum([2]), which is 3 + 5 + 2 + recursiveSum([]), which is 3 + 5 + 2 + 0 = 10, checked in Python 3.13.

The parameter is called list, as in the source. Inside this function that name hides Python's built-in list() function, which is fine here because the function never needs list(); in larger programs a name such as numbers avoids the problem.
-->

---
minutes: 1
---

# The biggest number: the larger of the first and the rest's biggest

- **Base case** (List with one thing in it):
  - The first (and only) thing in the list
- **Recursive case** (More than one thing left in the list):
  - The maximum of the first thing in the list and whatever is the biggest thing in the rest of the list

<!--
Finding the biggest number in a list recursively. The base case is a list with one thing in it: the biggest is that first and only thing. The recursive case, with more than one thing left, is the maximum of the first thing and whatever is the biggest thing in the rest of the list.

The base case is a one-item list, not an empty list, because an empty list has no biggest number.
-->

---
minutes: 2
---

# recursiveMax() compares the first item with the rest's biggest

```python {all|2-3|4-5|all} {lines:true}
def recursiveMax(list):
    if len(list) == 1:
        return list[0]
    else:
        return max(list[0], recursiveMax(list[1:]))
```

<div class="labels">
<div class="card orange">Lines 2–3: <b>base case</b></div>
<div class="card blue">Lines 4–5: <b>recursive case</b></div>
</div>

<style>
.labels { display: flex; gap: 16px; margin-top: 14px; }
</style>

<!--
This is recursiveMax() in Python.

Lines 2 and 3 are the base case: if the list has one item, return it. Lines 4 and 5 are the recursive case: return the larger of the first item and recursiveMax() of the rest of the list, using the built-in max() function with two arguments.

recursiveMax([3, 9, 2]) is max(3, recursiveMax([9, 2])), and recursiveMax([9, 2]) is max(9, recursiveMax([2])) = max(9, 2) = 9, so the answer is max(3, 9) = 9, checked in Python 3.13.

Calling recursiveMax() with an empty list never reaches the base case: the slices stay empty and list[0] fails with IndexError: list index out of range.
-->

---
minutes: 2
---

# Recursion is short and impressive, but use it with care

- Use it only in special circumstances, since it's usually slower than loops
- Recursive solutions are often impressive for how short the code is
- Some people love it, but it can be hard to think about
- Instead of trying to solve the entire problem, we think about unwrapping one layer of the problem
  - Don't think too much about what's going on in the other recursive calls since you can't access those variables
- You usually don't want to change the values of variables with `=` since that can make the recursion harder to think about

<!--
Some tips for recursion. Use it only in special circumstances, because it is usually slower than a loop: every call takes time and memory to set up. Recursive solutions are often impressive for how short the code is, and some people love recursion, but it can be hard to think about.

Instead of trying to solve the entire problem, think about unwrapping one layer of it. Don't think too much about what is going on in the other recursive calls, because you cannot access their variables anyway: each call has its own parameters and local variables, as the call boxes in the interactive showed.

You usually don't want to change the values of variables with = inside a recursive function, because that makes the recursion harder to think about. The functions today never change a variable: each one just returns a value computed from its parameters.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# Drawing Recursively

A little recursive code can draw complex, organic-looking shapes.

<!--
Part 3 uses recursion with a turtle to draw nested squares and trees.
-->

---
minutes: 1
---

# Many natural shapes are recursive

- Many natural things have recursive shapes:
  - Trees
  - Spiral shells
  - Blood vessels
  - Mountains
  - Snowflakes
- Using recursion, we can draw some complex, organic-looking shapes with only a little code

<!--
Many natural things have recursive shapes: a tree branch looks like a small tree, a spiral shell grows by adding a larger copy of the same curve, blood vessels split into smaller vessels that split again, a mountain's rocky outline looks similar at every scale, and a snowflake's arms have smaller arms. Using recursion, a few lines of code can draw complex shapes that look natural.
-->

---
minutes: 2
---

# drawSquare() draws a square and returns the turtle to its start

- Let's start with a simple (non-recursive) function that draws a square with a turtle called `yertle` and a side length called `side`
- It works by going clockwise around the square
- It (importantly) returns `yertle` to the starting point

```python {all|1|2|3|4|all}
def drawSquare(yertle, side):
    for i in range(4):
        yertle.forward(side)
        yertle.right(90)
```

<!--
The first drawing function is not recursive. drawSquare() draws a square with a turtle called yertle and a side length called side.

Line 1 defines the function with two parameters. Line 2 repeats four times, once per side. Line 3 moves the turtle forward by the side length, drawing one side, and line 4 turns it 90 degrees to the right, so the turtle goes clockwise around the square.

After four sides and four right turns of 90 degrees, the turtle is back where it started, facing the same direction. That matters for the recursive functions next: each drawing call leaves the turtle exactly where it found it, so the next call starts from a known place.
-->

---
minutes: 1
---

# Nested squares: draw a square, then smaller nested squares

- We can use the `drawSquare()` function repeatedly to draw a series of nested squares with progressively smaller sides
- **Base case** (Side length < 1):
  - Do nothing (Seems odd but is not an unusual base case)
- **Recursive case** (Side length ≥ 1):
  - Draw a square with the given side length
  - Continue drawing nested squares with a side length that's 5 units smaller

<!--
drawSquare() can be used again and again to draw nested squares with smaller and smaller sides.

The base case is a side length less than 1: do nothing. That seems odd, but doing nothing is a common base case, because there is simply nothing left to draw. The recursive case is a side length of 1 or more: draw a square with that side length, then continue by drawing nested squares with a side length 5 units smaller.
-->

---
minutes: 2
---

# nestedSquares() hides its base case

Here is that function implemented in Python:

```python {all|1|2|3|4|all}
def nestedSquares(yertle, side):
    if side >= 1: # hidden base case
        drawSquare(yertle, side)
        nestedSquares(yertle, side - 5)
```

This function is called like any normal function:

```python
nestedSquares(someTurtle, 200)
```

<!--
Line 1 defines nestedSquares() with a turtle and a side length. Line 2 checks the recursive case, side at least 1. The comment says "hidden base case" because the base case has no code of its own: when side is less than 1, the if is False and the function does nothing. Line 3 draws a square of the current size, and line 4 calls nestedSquares() again with a side 5 units smaller.

It is called like any other function: nestedSquares(someTurtle, 200) draws squares with sides 200, 195, 190 and so on down to 5, which is 40 squares. All of them share the same starting corner, because drawSquare() returns the turtle to where it started.
-->

---
minutes: 1
---

# A tree is a Y whose branches are smaller Y's

- Squares are fine, but they're not very exciting (or very organic looking)
- We can extend the idea into drawing a tree shape
- A tree looks kind of like a capital Y
- But then, instead of straight lines, we can replace the two branches of the Y with smaller Y's
  - And so on …
    - And so on …

<!--
Squares are fine, but not very exciting or natural looking. The same idea can draw a tree. A tree looks a bit like a capital Y: a trunk with two branches. Instead of straight lines, each of the two branches of the Y can be a smaller Y, and each branch of those can be a smaller Y again, and so on.
-->

---
minutes: 2
---

# A tree: trunk, two smaller trees, back down

- **Base case** (Trunk length < 5):
  - Do nothing
- **Recursive case** (Trunk length ≥ 5):
  - Move forward trunk length
  - Turn right 30°
  - Draw a tree (recursively) with a trunk length 15 units shorter
  - Turn left 60° (which turns back to the original heading plus another 30°)
  - Draw a tree (recursively) with a trunk length 15 units shorter
  - Turn right 30° (which turns back to the original heading)
  - Move backward the trunk length (returning to the starting point)

<style>
.slidev-layout li { font-size: 21px; line-height: 1.3; }
</style>

<!--
The base case is a trunk length less than 5: do nothing.

The recursive case, a trunk length of 5 or more, has seven steps. Move forward by the trunk length, drawing the trunk. Turn right 30 degrees and draw a tree with a trunk 15 units shorter: that is the right branch. Turn left 60 degrees, which undoes the 30 to the right and turns another 30 to the left, and draw another tree 15 units shorter: the left branch. Turn right 30 degrees, back to the original heading. Finally move backward by the trunk length, back to the starting point.

The last two steps put the turtle back exactly where the call started, facing the same way, just as drawSquare() did. That is what lets each smaller tree be drawn from the right place: each recursive call trusts that the smaller tree returns the turtle to the top of the trunk.
-->

---
minutes: 2
---

# tree() draws two smaller trees on top of its trunk

Here is that function implemented in Python:

```python {all|1|2|3|4|5|6|7|8|9|all}
def tree(yertle, trunkLength):
    if trunkLength >= 5: # hidden base case
        yertle.forward(trunkLength)
        yertle.right(30)
        tree(yertle, trunkLength - 15)
        yertle.left(60)
        tree(yertle, trunkLength - 15)
        yertle.right(30)
        yertle.backward(trunkLength)
```

<style>
.slidev-code { font-size: 20px !important; line-height: 1.3 !important; }
</style>

<!--
Line 1 defines tree() with a turtle and a trunk length. Line 2 checks the recursive case; again the base case is hidden, because a trunk shorter than 5 makes the if False and nothing happens. Line 3 draws the trunk. Line 4 turns right 30 degrees, and line 5 draws the right branch as a tree 15 units shorter. Line 6 turns left 60 degrees, and line 7 draws the left branch. Line 8 turns right 30 degrees, back to the starting heading, and line 9 moves backward down the trunk to the starting point.

Each call makes two recursive calls, so the number of calls doubles at every level. tree(yertle, 100) draws trunks of 100, 85, 70, 55, 40, 25 and 10: seven levels, and 1 + 2 + 4 + 8 + 16 + 32 + 64 = 127 calls that draw something.

The turtle starts facing east by default, so to get an upright tree the turtle is first turned to face up, for example with yertle.left(90).
-->

---
minutes: 3
---

# Try it: draw the tree one call at a time

<TreeDrawer />

<!--
This interactive draws with the same turtle moves as tree() and nestedSquares(), one call at a time. The turtle is the green dot, and it starts facing up for the tree.

With tree(), a trunk length of 100 and branches 15 shorter, the first call draws the trunk. The next calls go up the right side first: tree(yertle, 85), then 70, 55, 40, 25 and 10, each on the right branch of the one before. Only when a call reaches the base case does the drawing return and fill in the left branches, which shows the order recursion really works in. In total 127 calls draw something, seven levels deep. Changing the trunk length or the amount each branch is shorter changes how many levels and calls there are: branches 10 shorter make ten levels and 1023 calls.

With nestedSquares(), a side of 200 and squares 5 smaller, each call draws one square from the same corner, 40 squares in all, alternating indigo and orange so they can be told apart.
-->

---
minutes: 1
---

# Next time: finish recursion

<div class="card blue">

### Next time…

- Finish recursion

</div>

<Credit />

<!--
Next time finishes recursion.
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
