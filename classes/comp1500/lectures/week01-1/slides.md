---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1500 – What Is an Algorithm? What Is a Computer?
info: |
  We start with the big idea behind computer science: the algorithm. You will
  learn what makes a good one and test it on everyday tasks, then meet the
  first machines that people called "giant brains". No experience needed.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1500</div>

# Computers follow <span class="hl">algorithms</span>, one step at a time

<p class="cover-course">Introduction to Computer Science</p>

<div class="cover-topics">
  <span>What is an algorithm?</span>
  <span>Five properties</span>
  <span>The first computers</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <defs>
      <marker id="cover-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto">
        <path d="M0,0 L10,5 L0,10 z" fill="#3730a3" />
      </marker>
    </defs>
    <g fill="#eef2ff" stroke="#3730a3" stroke-width="3">
      <rect x="6" y="30" width="108" height="50" rx="12" />
      <rect x="6" y="122" width="108" height="50" rx="12" />
      <rect x="6" y="214" width="108" height="50" rx="12" />
    </g>
    <text x="60" y="63" text-anchor="middle" class="cover-art-name">step 1</text>
    <text x="60" y="155" text-anchor="middle" class="cover-art-name">step 2</text>
    <text x="60" y="247" text-anchor="middle" class="cover-art-name">step 3</text>
    <g fill="none" stroke="#3730a3" stroke-width="4">
      <path d="M60 80 V120" marker-end="url(#cover-arrow)" />
      <path d="M60 172 V212" marker-end="url(#cover-arrow)" />
      <path d="M114 239 H140 V147 H164" marker-end="url(#cover-arrow)" />
    </g>
    <rect x="168" y="84" width="148" height="118" rx="16" fill="#fff7ed" stroke="#c2410c" stroke-width="4" />
    <circle cx="217" cy="130" r="8" fill="#c2410c" />
    <circle cx="267" cy="130" r="8" fill="#c2410c" />
    <path d="M214 156 Q242 182 270 156" fill="none" stroke="#c2410c" stroke-width="5" stroke-linecap="round" />
    <path d="M242 202 V228 M206 230 H278" stroke="#c2410c" stroke-width="6" stroke-linecap="round" />
  </svg>
</div>
</div>

<!--
Welcome to COMP 1500, Introduction to Computer Science. This lecture answers two questions. What is an algorithm, and what makes a good one? And what is a computer, and where did computers come from? No programming experience is needed.

The drawing on the right shows three boxes, step 1, step 2 and step 3, joined by arrows. The last arrow leads to a smiling computer. The picture is the main idea of the day: a computer works by following steps, one at a time.

CS2023 areas: Software Development Fundamentals (SDF), Algorithmic Foundations (AL), Architecture and Organization (AR), and Society, Ethics, and the Profession (SEP).
-->

---
minutes: 1
---

# By the end of today, you can do four things

<div class="card">

- **Explain** what an algorithm is, in your own words <span class="tag">SDF</span>
- **Apply** five properties to test if something is an algorithm <span class="tag">AL</span>
- **Describe** how the first computers worked <span class="tag">AR</span>
- **Discuss** how computers changed society <span class="tag">SEP</span>

</div>

<div class="callout">New to computer science? Perfect. This class starts from zero.</div>

<!--
There are four goals. Explain what an algorithm is in your own words. Apply five properties to decide whether a set of instructions is really an algorithm. Describe how the first computers worked. Discuss how computers changed society.

The small labels are codes from CS2023, a set of international guidelines for teaching computer science. SDF is Software Development Fundamentals, AL is Algorithmic Foundations, AR is Architecture and Organization, and SEP is Society, Ethics, and the Profession.

The course assumes no earlier experience with computer science or programming.
-->

---
minutes: 2
---

# Predict first: what will the robot do?

<div class="cols center">
<div>

You are making a sandwich with a robot. It does **exactly** what you say.

<div class="card orange">

You say: **“Put the peanut butter on the bread.”**

</div>

<p class="small">Decide with a neighbor, then click an answer.</p>

</div>
<div>

<Quiz
  :options="['Spreads it neatly with a knife', 'Puts the closed jar on the bread', 'Asks you what you mean']"
  :answer="1"
  explain="The robot does only what the words say. You never mentioned opening the jar, a knife or spreading!"
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
A robot does exactly what it is told and nothing more. The instruction is "Put the peanut butter on the bread."

The answer is B: the robot puts the closed jar on top of the bread. The instruction never said to open the jar, pick up a knife or spread anything. A person fills in those missing steps from experience. A robot, like a computer, cannot. It also would not ask what we mean, unless somebody had given it an instruction to ask.

This is why computer science cares so much about writing clear steps. A clear set of steps is called an algorithm.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# What is an algorithm?

You already use them every day.

<!--
Part 1 explains what an algorithm is: first with dictionary definitions, then with three building blocks, and finally with a formal definition.
-->

---
minutes: 2
---

# An algorithm is steps that solve a problem

<div class="defs">
<div class="card">

**Merriam-Webster**

“A step-by-step procedure for solving a problem or accomplishing some end.”

</div>
<div class="card">

**Oxford English Dictionary**

“A process or set of rules to be followed in calculations or other problem-solving operations, especially by a computer.”

</div>
</div>

<div class="card blue informal">

**Our informal definition:** “An **ordered sequence of instructions** that is **guaranteed to solve** a specific problem.”

</div>

<style>
.defs { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px; }
.defs .card { font-size: 22px; }
.informal { font-size: 26px; }
</style>

<!--
Two dictionaries describe the word algorithm. Merriam-Webster calls it "a step-by-step procedure for solving a problem or accomplishing some end." The Oxford English Dictionary calls it "a process or set of rules to be followed in calculations or other problem-solving operations, especially by a computer."

Our informal definition combines these: an ordered sequence of instructions that is guaranteed to solve a specific problem. Three ideas matter here. The instructions are in order. They are guaranteed to work, not just likely to. And they solve one specific problem.

By this definition, a recipe, directions to the library and the steps for long division can all be algorithms. An algorithm does not have to involve a computer.
-->

---
minutes: 1
---

# We can study algorithms in four ways

<div class="four">
<div class="card blue">

### Mathematical properties

Is it correct? Is it fast?

</div>
<div class="card orange">

### Hardware realizations

Which machine can run it?

</div>
<div class="card blue">

### Programming language realizations

How do we write it for a computer?

</div>
<div class="card orange">

### Applications

What problems can it solve for people?

</div>
</div>

<style>
.four { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
.four .card { min-height: 150px; }
</style>

<!--
Computer science can be described as the study of algorithms, seen from four sides.

Mathematical properties: is the algorithm correct, and how fast is it? Hardware realizations: how do we build machines that can carry it out? "Realization" just means making the idea real. Programming language realizations: how do we write the algorithm so that a computer can follow it? Applications: which real problems does it solve, such as finding a route, sending a message or recommending a song?

This course visits all four sides.
-->

---
minutes: 2
---

# Three building blocks make every algorithm

<div class="blocks">
<div class="card">

### Sequence

<svg viewBox="0 0 220 130" role="img" aria-label="Three boxes in a row, joined by arrows.">
  <defs><marker id="b-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#3730a3" /></marker></defs>
  <g fill="#eef2ff" stroke="#3730a3" stroke-width="4"><rect x="6" y="6" width="40" height="32" rx="6" /><rect x="86" y="48" width="40" height="32" rx="6" /><rect x="166" y="90" width="40" height="32" rx="6" /></g>
  <g fill="none" stroke="#3730a3" stroke-width="4"><path d="M26 38 V64 H84" marker-end="url(#b-arrow)" /><path d="M106 80 V106 H164" marker-end="url(#b-arrow)" /></g>
</svg>

Do this, **then** that

<p class="small">Getting dressed</p>

</div>
<div class="card">

### Selection

<svg viewBox="0 0 220 130" role="img" aria-label="A question mark with two arrows, one for yes and one for no.">
  <path d="M110 4 L142 34 L110 64 L78 34 Z" fill="#fff7ed" stroke="#c2410c" stroke-width="4" />
  <text x="110" y="43" text-anchor="middle" style="font-size: 26px; font-weight: 700; fill: #0f172a">?</text>
  <g fill="none" stroke="#3730a3" stroke-width="4"><path d="M78 34 H44 V92" marker-end="url(#b-arrow)" /><path d="M142 34 H176 V92" marker-end="url(#b-arrow)" /></g>
  <text x="44" y="119" text-anchor="middle" style="font-size: 22px; font-weight: 700; fill: #0f172a">yes</text>
  <text x="176" y="119" text-anchor="middle" style="font-size: 22px; font-weight: 700; fill: #0f172a">no</text>
</svg>

**If** this, do that; **else**, do something else

<p class="small">If it is raining, bring an umbrella</p>

</div>
<div class="card">

### Iteration

<svg viewBox="0 0 220 130" role="img" aria-label="A box with an arrow that loops back to the same box.">
  <rect x="80" y="82" width="60" height="38" rx="8" fill="#eef2ff" stroke="#3730a3" stroke-width="4" />
  <path d="M140 101 H172 A16 16 0 0 0 188 85 V34 A20 20 0 0 0 168 14 H52 A20 20 0 0 0 32 34 V85 A16 16 0 0 0 48 101 H78" fill="none" stroke="#3730a3" stroke-width="4" marker-end="url(#b-arrow)" />
</svg>

**Repeat** a task (a **loop**)

<p class="small">Keep brushing until your teeth are clean</p>

</div>
</div>

<style>
.blocks { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.blocks .card { text-align: center; padding: 14px 16px; min-height: 340px; }
.blocks svg { height: 130px; margin: 8px auto 12px; }
.blocks h3 { color: var(--c-accent); }
.blocks p { line-height: 1.3 !important; }
</style>

<!--
Every algorithm can be expressed with three building blocks.

Sequence means doing things in order: do this, then that. The drawing shows three boxes joined by arrows. Getting dressed is a sequence, because socks go on before shoes.

Selection means making a decision, often written as if and else. The drawing shows a question with two arrows, yes and no. "If it is raining, bring an umbrella" is a selection. Only one path is followed.

Iteration means repeating a task. In programming this is called a loop. The drawing shows a box with an arrow that returns to the same box. "Keep brushing until your teeth are clean" is an iteration.
-->

---
minutes: 3
---

# Practice: spot the building block

<SortIt
  :bins="['Sequence', 'Selection', 'Iteration']"
  :items="[
    { text: 'Put on your socks, then put on your shoes.', bin: 0, why: 'Two steps in a fixed order: that is a sequence.' },
    { text: 'If the light is red, stop. Else, go.', bin: 1, why: 'The word “if” gives a choice between two paths.' },
    { text: 'Do 10 push-ups.', bin: 2, why: 'The same action is repeated 10 times, so it is a loop.' },
    { text: 'If your phone battery is under 20%, plug it in.', bin: 1, why: 'You plug it in only when the condition is true.' },
    { text: 'Stir the soup until 5 minutes have passed.', bin: 2, why: '“Until” tells you when to stop repeating.' },
  ]"
/>

<!--
Five everyday instructions, each matching one of the three building blocks.

1. "Put on your socks, then put on your shoes" is a sequence: two steps in a fixed order.
2. "If the light is red, stop. Else, go" is a selection: a condition chooses between two paths.
3. "Do 10 push-ups" is an iteration: the same action repeats 10 times.
4. "If your phone battery is under 20%, plug it in" is a selection: the action happens only when the condition is true.
5. "Stir the soup until 5 minutes have passed" is an iteration: stirring repeats, and "until" says when to stop.

Words such as "then" suggest a sequence, "if" and "else" suggest a selection, and "repeat", "until" or a number of times suggest an iteration.
-->

---
minutes: 2
---

# The formal definition holds five ideas

<DefinitionExplorer />

<!--
The formal definition of an algorithm: a well-ordered collection of unambiguous and effectively computable operations that, when executed, produces a result and halts in a finite amount of time.

It sounds complicated, but it contains just five ideas, and each highlighted phrase on the slide is one of them.

1. Well-ordered: the steps have a clear order, so you always know what comes next.
2. Unambiguous: each step has exactly one meaning, so nobody has to guess.
3. Effectively computable: each step is something the machine can really do.
4. Produces a result: you get an output, or the problem is solved.
5. Halts in a finite amount of time: it stops. "Halts" is another word for stops, and "finite" means not endless.

Part 2 looks at these five properties one at a time.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# Five properties make it an algorithm

If even one is missing, it is not an algorithm.

<!--
Part 2 takes the five properties from the formal definition one at a time. For each one there is a definition, some examples and the reason it matters. A set of instructions must have all five to be an algorithm.
-->

---
minutes: 3
---

# 1. Well-ordered: the next step is always clear

<div class="cols order">
<div>

- The steps follow a **clear order**
- **Recipe:** peanut butter → then jelly → then put the bread together
- **Programming:** run line 1, then line 2, and so on

<div class="callout">

**Why it matters:** without order, an algorithm becomes confusing or meaningless.

</div>
</div>
<StepOrder />
</div>

<style>
.order { grid-template-columns: 0.72fr 1fr; gap: 26px; }
.order li, .order .callout { font-size: 22px; }
</style>

<!--
Well-ordered means the steps of an algorithm follow a clear order. At any point, you should always know what step comes next.

A recipe is one example: spread peanut butter, then jelly, then put the bread together. A program is another: the computer executes line 1, then line 2, and so on.

It matters because steps without an order can become confusing or meaningless.

The activity has four sandwich steps in mixed-up order. The working order is: take two slices of bread, spread the peanut butter, spread the jelly, put the slices together. If a spread comes first, there is no bread yet and it lands on the table. If the slices are put together too early, the next spread goes on the outside. Swapping peanut butter and jelly still makes a sandwich, so a problem can have more than one correct algorithm. Each algorithm must still pick one clear order.
-->

---
minutes: 2
---

# 2. Unambiguous: each step has one meaning

<div class="cols">
<div class="card orange">

### ✗ Ambiguous

- “Do it again until it **looks right**.”
- “Brush until your teeth are **clean**.”

</div>
<div class="card blue">

### ✓ Precise

- “Repeat **5 times**.”
- “Repeat until **counter = 0**.”
- “Brush for **2 minutes**.”

</div>
</div>

- Each step is **precisely defined**
- There is no room for more than one interpretation

<div class="callout">

**Why it matters:** computers cannot “fill in the blanks” or guess what you mean.

</div>

<style>
.callout { margin-top: 8px; padding: 4px 18px; }
.card { padding: 10px 20px; }
</style>

<!--
Unambiguous means each step is precisely defined, with no room for multiple interpretations. Ambiguous is the opposite: a sentence that different people could understand in different ways.

"Do it again until it looks right" is ambiguous, because "looks right" is an opinion. "Repeat 5 times" and "Repeat until counter = 0" are precise. A counter is simply a number that the algorithm keeps track of, so everyone agrees on when it reaches 0.

A real-life case is "Brush until your teeth are clean". We used that sentence earlier as an example of iteration, and it does describe a loop, but it is vague because nobody has said what counts as clean. "Brush for 2 minutes" is better.

This matters because computers cannot fill in the blanks or guess what we mean. The robot with the peanut butter jar had exactly this problem.
-->

---
minutes: 1.5
---

# Practice: which step has only one meaning?

<div class="cols center">
<div>

You are teaching a robot to make tea.

**Which step is unambiguous?**

<p class="small">Bonus: how would you fix the other three?</p>

</div>
<div>

<Quiz
  :options="['Add some sugar', 'Heat the water to 90 °C', 'Wait a little while', 'Use a big cup']"
  :answer="1"
  explain="90 °C is one exact temperature. “Some”, “a little” and “big” mean different things to different people."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is B, "Heat the water to 90 °C", because it names one exact temperature that can be measured.

The other three are ambiguous. "Some sugar" could become "Add 1 teaspoon of sugar". "Wait a little while" could become "Wait 3 minutes". "A big cup" could become "Use a 400 mL cup". Each fix replaces an opinion with something that can be measured.
-->

---
minutes: 3
---

# 3. Effectively computable: it can be done

<p class="lead">Every step must be <b>feasible</b> (possible to do) with the resources you have.</p>

<SortIt
  :bins="['Computable', 'Not computable']"
  :items="[
    { text: 'Add two numbers.', bin: 0, why: 'Adding is a basic operation of every computer.' },
    { text: 'Divide a number by zero.', bin: 1, why: 'Division by zero has no answer, so no machine can do it.' },
    { text: 'Guess the professor’s favorite color.', bin: 1, why: 'The machine has no information to work it out from.' },
    { text: 'Check whether one number is bigger than another.', bin: 0, why: 'Comparing two numbers is a basic operation too.' },
  ]"
/>

<div class="callout why">

**Why it matters:** the algorithm uses only operations its executor can perform.

</div>

<style>
.lead { margin: -8px 0 10px !important; }
.why { margin-top: 0; padding: 4px 18px; font-size: 21px; }
:deep(.si) { gap: 8px; }
:deep(.si-item) { min-height: 76px; }
</style>

<!--
Effectively computable means every step must be something the machine can actually do. The operation must be feasible, which means possible, with the given resources.

Adding two numbers is feasible for a computer. Dividing by zero is not computable, because it has no answer in mathematics. Guessing the professor's favorite color is not computable either, because the machine has no information that leads to the answer. Checking whether one number is bigger than another is computable: comparing numbers is one of the basic things computers do.

This matters because it keeps the algorithm grounded in actual operations that the executor can perform. The executor is whoever or whatever carries out the steps: a person, a robot or a computer.
-->

---
minutes: 1.5
---

# 4. Produces a result: you get an answer

<div class="io">
  <div class="io-name">Sorting algorithm</div>
  <div class="io-box">31, 8, 17</div>
  <div class="io-arrow" aria-hidden="true">→</div>
  <div class="io-box out">8, 17, 31<span>a sorted list</span></div>
  <div class="io-name">Search algorithm</div>
  <div class="io-box">Find 17 in 8, 17, 31</div>
  <div class="io-arrow" aria-hidden="true">→</div>
  <div class="io-box out">position 2<span>or “not found”</span></div>
</div>

- It must generate an **output** or solve the problem it was designed for

<div class="callout">

**Why it matters:** without a result, the algorithm serves no purpose.

</div>

<style>
.io { display: grid; grid-template-columns: 210px 1fr 40px 1fr; gap: 16px; align-items: center; margin-bottom: 18px; }
.io-name { font-weight: 700; }
.io-box { display: grid; place-items: center; min-height: 84px; padding: 6px; text-align: center; border: 3px solid var(--c-accent); border-radius: 14px; background: var(--c-accent-soft); font-weight: 600; }
.io-box.out { border-color: var(--c-accent-2); background: var(--c-accent-2-soft); }
.io-box span { font-size: 19px; font-weight: 400; color: var(--c-muted); }
.io-arrow { font-size: 34px; font-weight: 700; color: var(--c-accent); text-align: center; }
</style>

<!--
An algorithm must generate an output or solve the problem it was designed for.

The first row shows a sorting algorithm. The input is 31, 8, 17 and the output is the sorted list 8, 17, 31. The second row shows a search algorithm. It looks for 17 in the list 8, 17, 31 and outputs its position, 2. If the number were not in the list, the output would be "not found".

"Not found" is a real result. It is useful to know that something is not there.

This matters because an algorithm without a result serves no purpose.
-->

---
minutes: 2
---

# 5. Halts: an algorithm must eventually stop

<div class="cols">
<div class="card blue">

### ✓ It halts

**Binary search** stops when the item is found or the list is empty.

</div>
<div class="card orange">

### ✗ It may never halt

“Keep searching **forever** until you get lucky.”

</div>
</div>

- No **infinite loops** (loops that never end)
  - Unless specifically intended, and even then, that’s usually a **bug** (a mistake in a program)

<div class="callout">

**Why it matters:** an algorithm that never halts wastes resources and never gives a result.

</div>

<style>
.callout { margin-top: 8px; padding: 2px 18px; }
.card { padding: 10px 20px; }
.card p { margin: 0; }
</style>

<!--
An algorithm must eventually stop. In computer science, stopping is called halting.

Binary search is a method for searching a sorted list by checking the middle again and again. It halts once the item is found or there is nothing left to check. "Keep searching forever until you get lucky" is a bad example, because it may never stop.

A loop that never ends is called an infinite loop. There should be no infinite loops unless one is specifically intended, and even then, that is usually a bug, which is a mistake in a program. When an app freezes, an infinite loop is one possible cause.

This matters because algorithms that do not halt waste resources, such as time and electricity, and never provide a result.
-->

---
minutes: 3
---

# Try it: which search always stops?

<SearchHalts />

<!--
The demo searches a sorted list of seven numbers: 8, 12, 17, 25, 31, 44, 60. It has two methods.

Binary search checks the middle number. If that is not the target, it throws away the half that cannot contain it and repeats. With seven numbers there is always one exact middle, and three checks are always enough. To find 17, it checks 25, then 12, then 17. To find 60, it checks 25, then 44, then 60. The number 20 is not in the list: binary search checks 25, then 12, then 17, and then nothing is left, so it halts with the result "not found" after three checks. Each check removes at least one number, so binary search must always stop.

"Until you get lucky" picks a box at random every time. For 17 or 60 it usually finds the number sooner or later, but nobody can promise when. For 20 it never stops, because 20 is not there and the method has no rule for giving up. It breaks the fifth property, so it is not an algorithm.
-->

---
minutes: 4
---

# Be the detective: which property is broken?

<SortIt
  :bins="['Well-ordered', 'Unambiguous', 'Computable', 'Result', 'Halts']"
  :items="[
    { text: '“Add a pinch of salt and cook until it tastes good.”', bin: 1, why: 'It is ambiguous: “a pinch” and “tastes good” differ from person to person.' },
    { text: '“Start at 1. Add 1. Repeat forever.”', bin: 4, why: 'It never halts. It needs a stopping rule, such as “until you reach 100”.' },
    { text: '“Write down the largest whole number.”', bin: 2, why: 'It is not computable: there is no largest whole number. You can always add 1.' },
    { text: '“Add the numbers 1 to 10 in your head. Then forget the answer.”', bin: 3, why: 'It is ordered and it stops, but there is no result to use.' },
    { text: '“Do these in any order: bake the cake, mix the batter, turn on the oven.”', bin: 0, why: 'It is not well-ordered: you cannot tell which step comes first.' },
  ]"
/>

<p class="small">Work with a partner. Say how you would fix each one!</p>

<!--
Each set of instructions breaks one of the five properties.

1. "Add a pinch of salt and cook until it tastes good" is ambiguous. A fix is "Add 2 grams of salt and cook for 10 minutes".
2. "Start at 1. Add 1. Repeat forever" never halts. A fix is "Repeat until you reach 100".
3. "Write down the largest whole number" is not computable, because there is no largest whole number: adding 1 always gives a larger one. A fix is "Write down the largest number in this list".
4. "Add the numbers 1 to 10 in your head. Then forget the answer" produces no result. A fix is to write the answer down. It is 55.
5. "Do these in any order: bake the cake, mix the batter, turn on the oven" is not well-ordered. A fix is to turn on the oven, mix the batter, then bake the cake.

Some instructions break more than one property. For example, "Repeat forever" also gives no result, because it never finishes. The answer marked correct is the property that is broken most directly.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# What is a computer?

Meet the first “giant brains”.

<!--
An algorithm needs somebody or something to carry it out. Part 3 is about the machines that do it: where computers came from, how the early ones worked, and how they changed society.
-->

---
minutes: 1
---

# People built machines to help them calculate

<div class="cols center">
<div>

- Calculating by hand was **slow** and full of **mistakes**
- People imagined machines that could follow the steps for them
- The first ones were **mechanical**: gears, wheels and cards

</div>
<div class="path" role="img" aria-label="Three stages from top to bottom: people calculating by hand, mechanical machines, electronic computers.">
  <div class="stage">By hand</div>
  <div class="down" aria-hidden="true">↓</div>
  <div class="stage">Mechanical machines</div>
  <div class="down" aria-hidden="true">↓</div>
  <div class="stage last">Electronic computers</div>
</div>
</div>

<div class="callout">“Computer” used to be a job title: a person who did calculations!</div>

<style>
.path { display: flex; flex-direction: column; align-items: center; }
.stage { width: 290px; padding: 12px; text-align: center; font-weight: 700; border: 3px solid var(--c-accent); border-radius: 14px; background: var(--c-accent-soft); }
.stage.last { border-color: var(--c-accent-2); background: var(--c-accent-2-soft); }
.down { font-size: 26px; line-height: 1.3; font-weight: 700; color: var(--c-accent); }
</style>

<!--
The origins of computers lie in calculation. Sailors, engineers and scientists needed long tables of numbers. People calculated them by hand, which was slow and led to mistakes. The people who did this work were called computers.

Inventors imagined machines that could follow the steps instead. The first ones were mechanical, built from gears, wheels and cards. Electronic machines came later. The drawing shows these three stages from top to bottom: by hand, mechanical machines, electronic computers.
-->

---
minutes: 3
---

# Five machines take us from gears to electronics

<ComputerTimeline />

<!--
Five machines, from oldest to newest.

1822, the Difference Engine. Charles Babbage designed a machine of gears and wheels to calculate tables of numbers without human mistakes. It showed that a machine could follow steps, but the full-size engine was never finished in his lifetime. The Science Museum in London later built a working one from his plans for a second version.

1890, punched cards. Herman Hollerith stored each person's census answers as holes in a card, and a machine counted the holes. His machines were used in the 1890 U.S. Census, which finished months ahead of schedule. The 1880 census had taken about eight years to process.

1943, Colossus. This British electronic machine used vacuum tubes, which are glass parts that switch electric current on and off, and read coded messages from paper tape. It helped break German codes in World War II. It was kept secret until the 1970s.

1945, ENIAC. This American machine used about 18,000 vacuum tubes and did 5,000 additions per second. It was built to calculate tables for the army, but it could be set up for many different problems. Its first six programmers were women: Kay McNulty, Betty Jennings, Betty Snyder, Marlyn Wescoff, Fran Bilas and Ruth Lichterman. They set up problems with cables and switches.

1951, UNIVAC. This machine kept its program in memory and stored data on magnetic tape. It was built for business and government offices, and the first one went to the U.S. Census Bureau. In 1952, on television, it correctly predicted that Eisenhower would win the presidential election.
-->

---
minutes: 1.5
---

# The first computers were “giant brains”?

<div class="cols center">
<div>

- In the **1940s**, some popular media called computers like **ENIAC** “giant brains”
- They processed information in ways that **seemed human-like**

</div>
<div class="card orange">

### But remember the robot!

A computer follows its algorithm. It does not know what a sandwich **is**.

</div>
</div>

<div class="callout">Fast is not the same as smart.</div>

<!--
In the 1940s, some popular media described electronic computers like ENIAC as "giant brains", because they could process information in ways that seemed human-like. ENIAC filled a large room and calculated far faster than any person, so the name was easy to believe.

The name is also misleading. ENIAC followed instructions that people had prepared. Like the robot with the peanut butter jar, it had no idea what its numbers meant.
-->

---
minutes: 5
---

# Watch: The Machine That Changed the World

<div class="cols video">
<div>

<iframe src="https://www.youtube-nocookie.com/embed/8KnkeON3UEE" title="The Machine That Changed the World, episode 1: Giant Brains" allow="fullscreen; encrypted-media; picture-in-picture" allowfullscreen></iframe>

<p class="small">Episode 1, “Giant Brains” (1992). <a href="https://www.youtube.com/watch?v=8KnkeON3UEE&ab_channel=Datassette" target="_blank">Watch the full episode on YouTube</a></p>

</div>
<div class="card blue">

### Impact

From **calculators** to **general-purpose computers**

</div>
</div>

<style>
.video { grid-template-columns: 1.9fr 1fr; gap: 24px; align-items: center; }
.video iframe { width: 100%; aspect-ratio: 16 / 9; border: 1px solid #cbd5e1; border-radius: 14px; background: #0f172a; }
</style>

<!--
This is part of "Giant Brains", the first episode of The Machine That Changed the World, a documentary series from 1992 made by WGBH Boston and the BBC. The episode covers the history before and during the first electronic computers. We see a part of it in class; the link opens the full episode on YouTube.

The impact on society was a change in imagination: people stopped seeing these machines as calculators and began to see general-purpose computers, which can do many different jobs.
-->

---
minutes: 1.5
---

# One machine for many jobs changed society

<div class="cols">
<div class="card orange">

### Calculator

Built for **one kind** of job: arithmetic

</div>
<div class="card blue">

### General-purpose computer

Give it a new **algorithm** and it does a new job

</div>
</div>

- These machines shifted people’s imagination from calculators to something **more powerful**
- Your phone is a general-purpose computer: camera, map, game, bank

<div class="callout">

**A computer is a machine that follows algorithms.** Change the algorithm, change the job.

</div>

<style>
.callout { margin-top: 10px; padding: 4px 18px; }
</style>

<!--
The biggest impact on society was a new idea. People had thought of these machines as calculators, built for one kind of job. The new machines led people to imagine something more powerful: a general-purpose computer, which can do many different jobs.

A general-purpose computer does a new job when it is given a new algorithm. A phone is an everyday example. The same device is a camera, a map, a game and a bank, because each app gives it different instructions.

This connects the two halves of the lecture. A computer is a machine that follows algorithms.
-->

---
minutes: 1
---

# Quick check: is this an algorithm?

<div class="cols wide-left center">
<div>

```text
1. Set counter to 3
2. Print counter
3. Add 1 to counter
4. If counter is not 0, go back to step 2
5. Print "Liftoff!"
```

</div>
<div>

<Quiz
  :options="['Yes, it has all five', 'No, it is ambiguous', 'No, it never halts']"
  :answer="2"
  explain="The counter goes 3, 4, 5… and never reaches 0. Fix: subtract 1 in step 3."
/>

</div>
</div>

<style>
.slidev-layout { --slidev-code-font-size: 19px !important; }
.wide-left { grid-template-columns: 1.3fr 1fr; gap: 24px; }
:deep(.opt .text) { font-family: var(--slidev-font-sans); font-size: 20px; }
</style>

<!--
The steps are written in pseudocode, which means instructions written in plain words but laid out like a program.

Step 1 sets the counter to 3. Step 2 prints it. Step 3 adds 1. Step 4 goes back to step 2 if the counter is not 0. Step 5 prints "Liftoff!"

The answer is C: it never halts. The counter goes 3, 4, 5, 6 and so on. It moves away from 0, so step 4 always goes back and "Liftoff!" is never printed. The writer wanted a countdown. Changing step 3 to "Subtract 1 from counter" prints 3, 2, 1, Liftoff! and then halts.

The steps are not ambiguous. Each one has exactly one meaning; it is just the wrong instruction.
-->

---
minutes: 1
---

# Four things to remember from today

- An **algorithm** is an ordered set of steps that solves a problem
- Its building blocks are **sequence**, **selection** and **iteration**
- It is well-ordered, unambiguous and computable, gives a result and **halts**
- A **computer** is a machine that follows algorithms

<div class="callout">Computers are fast, but people write the steps.</div>

<!--
Four ideas summarize the lecture. An algorithm is an ordered set of steps that solves a problem. Algorithms are built from sequence, selection and iteration. An algorithm has five properties: it is well-ordered, unambiguous and effectively computable, it produces a result, and it halts in a finite amount of time. A computer is a machine that follows algorithms, and it became general-purpose once it could be given new ones.
-->

---
hide: true
minutes: 0
---

# How this lecture connects to CS2023

| In this lecture | CS2023 knowledge unit (all CS Core) |
| --- | --- |
| What an algorithm is; searching, sorting | SDF-Algorithms 1, 2 |
| Selection and iteration | SDF-Fundamentals 3 |
| Computable steps; halting | AL-Models 4 |
| Early machines and “giant brains” | AR-Representation 1, SEP-History 1, 2 |

- **Dispositions:** meticulous (SDF, AL), persistent (SDF, AL)

<p class="small">Numbers are topic numbers. Checked against the CS2023 Body of Knowledge (csed.acm.org). Introductory coverage; not full CS Core or KA Core treatment.</p>

<style>
.slidev-layout.slidev-layout table { font-size: 20px; }
.slidev-layout.slidev-layout li { font-size: 21px; }
.slidev-layout.slidev-layout .small { font-size: 18px; }
</style>

<!--
How this lecture maps to Computer Science Curricula 2023 (CS2023), checked against the Body of Knowledge published at csed.acm.org.

SDF-Algorithms, topic 1, is the "concept of algorithm and notion of algorithm efficiency"; topic 2 is common algorithms, such as sorting and searching. SDF-Fundamentals, topic 3, includes conditional and iterative statements, which this lecture calls selection and iteration. AL-Models, topic 4, is "decidability, (un)computability, and halting"; the lecture introduces only the everyday idea behind the last two. AR-Representation, topic 1, is the overview and history of computer architecture. SEP-History, topics 1 and 2, cover the history of computing and its role in the present; its KA Core topics 3 and 4 name Babbage, human-calculated number tables, ENIAC and UNIVAC.

Meticulous and persistent are listed as professional dispositions for both SDF and AL. They appear here as writing precise steps and repairing broken instructions.

The five-property definition of an algorithm comes from the course material. CS2023 lists the concept of algorithm but does not prescribe a definition. The coverage is introductory and does not complete any CS Core or KA Core unit.
-->

---
minutes: 0.5
---

# Next time: we continue Chapter 1

<div class="cols">
<div class="card blue">

### Next time

- Chapter 1, continued

</div>
<div class="card orange">

### Try it at home

- Write an algorithm for something you do every day
- Test it against the five properties

</div>
</div>

<Credit />

<!--
The next lecture continues Chapter 1.

An optional exercise for home: write an algorithm for an everyday task, such as making coffee or packing a bag, and test it. Is it well-ordered? Is every step unambiguous? Can every step really be done? Does it produce a result? Does it halt? Trying the steps on a friend who follows them literally is a good way to find missing steps.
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
