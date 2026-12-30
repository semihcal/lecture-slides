---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1500 – The Halting Problem
info: |
  Your app does not answer. Is it only slow, or will it never stop? You will
  try to predict simple loops, play against a robot that cannot be predicted,
  and see a proof that some problems can never be solved by any computer.
layout: cover
minutes: 0.5
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1500</div>

# Will it ever <span class="hl">stop?</span>

<p class="cover-course">Introduction to Computer Science</p>

<div class="cover-topics">
  <span>Halting</span>
  <span>Proof</span>
  <span>Undecidable</span>
  <span>Limits</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
<circle cx="160" cy="160" r="104" fill="none" stroke="#c7d2fe" stroke-width="24" /><path d="M160 56 A104 104 0 1 1 60 188" fill="none" stroke="#3730a3" stroke-width="24" stroke-linecap="round" /><path d="M36 214 L58 176 L92 208 Z" fill="#3730a3" />
    <text x="160" y="196" text-anchor="middle" style="font-size: 104px; font-weight: 700" fill="#c2410c">?</text>
  </svg>
</div>
</div>

<!--
This lecture is about the limits of computing. Computers are fast and powerful, but there are problems that no computer can ever solve. The most famous one asks if a program will stop.

The drawing shows a loop that goes round and round, with a question mark in the middle. Will it ever stop?
-->

---
minutes: 1
---

# Today you will learn to do four things

<div class="card">

- **State** the halting problem in simple words <span class="tag">AL</span>
- **Explain** why running a program is not enough <span class="tag">AL</span>
- **Follow** a proof by contradiction <span class="tag">AL</span>
- **Name** a real tool that has this limit <span class="tag">SEC</span>

</div>

<!--
The four goals follow the lecture. We first repeat how a Turing machine halts. Then we meet the halting problem and try to solve it. After that, we see a proof that nobody can solve it completely. At the end, we look at what this means for real tools, such as antivirus programs.

AL is the CS2023 knowledge area Algorithmic Foundations, and SEC is Security.
-->

---
minutes: 1.5
---

# Frozen, or just slow?

Your app shows **&ldquo;Not responding&rdquo;**. What do you do?

<div class="cols">
<div class="card blue">

### Wait

Maybe it finishes in one minute

</div>
<div class="card orange">

### End it

Maybe it is stuck **forever**

</div>
</div>

<div class="callout">Could a <b>computer</b> tell you which one is right?</div>

<!--
Everybody knows this situation. A program stops answering, and Windows shows "Not responding". There are two choices: wait, or end the program.

If you end it too early, you may lose your work, although it needed only a little more time. If you wait, you may wait forever.

It would be great to have a tool that tells us: "This program will finish" or "This program will never finish". Can somebody write such a tool? This is the question of the whole lecture.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# Quick recap: Turing machines

A machine halts when no rule fits.

<!--
Part 1 repeats the most important points about Turing machines from the last lecture.
-->

---
minutes: 1
---

# Four things to remember

- **Rule (S, X, Y, T, D):** in state S, reading X: write Y, go to state T, move L or R
- **Start:** state 1, on the leftmost symbol
- **No confusion:** at most one rule fits
- **Halt:** when **no rule** fits, the machine stops

<!--
A Turing machine has a tape, a head, a state and rules.

Each rule has five parts. S is the state now, and X is the symbol that the head reads. Y is the symbol that it writes, T is the next state, and D is the direction, left or right.

The machine starts in state 1 on the leftmost symbol of the input. There are never two rules for the same state and symbol.

The most important word for today is halt. The machine halts when no rule fits.
-->

---
minutes: 1.5
---

# It adds 2 + 1, and then it halts

<TuringLab name="recap-add" :rules="[[1, '1', 'b', 2, 'R'], [2, '1', 'b', 3, 'R'], [3, '1', '1', 3, 'R'], [3, 'b', '1', 4, 'R']]" :inputs="[{ t: '111b11', m: '2 + 1 = 3!' }]" />

<!--
This is the addition machine from the last lecture. The tape holds 111 b 11, which means 2 and 1. A number n is written with n + 1 ones.

Step 1 erases the first 1. Step 2 erases the second 1. Step 3 walks over the last 1 of the first number. Step 4 fills the gap with a 1 and goes to state 4.

There is no rule for state 4, so the machine halts after four steps. The result is 1111, the number 3.

For this machine, it is easy to see that it always halts. It only walks to the right until it finds the gap. But is it always so easy?
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# One machine to run them all

Why one proof is enough for every computer.

<!--
Part 2 explains why a result about Turing machines is true for every computer.
-->

---
minutes: 2
---

# A universal machine runs any program

<svg viewBox="0 0 860 170" role="img" aria-label="The rules of a machine M and an input x go into the universal machine. It gives the same output as M." text-anchor="middle" fill="#0f172a">
  <defs><marker id="h1" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#0f172a" /></marker></defs>
  <rect x="4" y="8" width="190" height="66" rx="10" fill="#f1f5f9" stroke="#475569" stroke-width="3" /><text x="99" y="37" style="font-size: 22px; font-weight: 700">Program M</text><text x="99" y="62" style="font-size: 18px">its rules</text>
  <rect x="4" y="96" width="190" height="66" rx="10" fill="#f1f5f9" stroke="#475569" stroke-width="3" /><text x="99" y="125" style="font-size: 22px; font-weight: 700">Input x</text><text x="99" y="150" style="font-size: 18px">its data</text>
  <rect x="272" y="28" width="290" height="114" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="417" y="81" style="font-size: 22px; font-weight: 700">Universal machine</text><text x="417" y="106" style="font-size: 18px">follows the rules of M</text>
  <rect x="640" y="42" width="216" height="86" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="748" y="81" style="font-size: 22px; font-weight: 700">Output</text><text x="748" y="106" style="font-size: 18px">the same as M gives</text>
  <path d="M198 41 L268 72" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#h1)"/>
  <path d="M198 129 L268 98" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#h1)"/>
  <path d="M566 85 H636" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#h1)"/>
</svg>

- A program is **data**, too. So one machine can **read** it and **run** it
- **Your laptop** is like this: one machine, any program
- **Example:** one game console, many games

<style>
.slidev-layout svg { width: 100%; margin: 4px 0 16px; }
</style>

<!--
Our Turing machines could do only one thing each. One machine flips bits, another one adds. Do we need a new machine for every problem?

No. In 1936, Turing also described a universal machine. It gets two things on its tape: the rules of another machine, here called M, and the input for M. Then it follows the rules of M, step by step. At the end, it gives the same output as M.

This works because rules can be written down as symbols. So a program is data that another program can read. We saw this idea before: a compiler reads a program as its input.

Every computer that you own works like this. It is one machine that runs any program. A game console is an example: you do not buy a new console for each game.

This idea is important for the proof later: a program can be the input of another program.
-->

---
minutes: 1.5
---

# The Church&ndash;Turing thesis

<div class="card orange">

If **no Turing machine** can solve a problem, then **no computer** can solve it.

</div>

- Alonzo Church and Alan Turing had this idea in **1936**
- **Thesis:** it is not proved, but almost everybody accepts it
- **For us:** one proof about Turing machines covers **every** computer

<!--
In 1936, Alonzo Church in the United States and Alan Turing in England worked on the same question, independently: what can be computed with a clear, step-by-step method? They used different models, but both models can compute exactly the same things.

The Church-Turing thesis says that everything that can be computed step by step can also be computed by a Turing machine. The other way round: if no Turing machine can solve a problem, no computer can solve it.

It is called a thesis and not a theorem, because "a clear, step-by-step method" is an idea in our heads, not a mathematical object. So it cannot be proved. But all models that people have invented since then can compute only the same things.

This helps us today. We only need one proof about Turing machines. Then the result is true for a phone, a laptop and a supercomputer, now and in the future.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# Will it ever stop?

Sometimes it is easy to see. Sometimes nobody knows.

<!--
Part 3 introduces the halting problem.
-->

---
minutes: 3
---

# Will this loop stop?

<LoopLab mode="minus2" :starts="[10, 9, 7]" />

<!--
The code is a short loop. As long as n is not 0, it subtracts 2. The sign != means "is not equal to".

Start with 10: the numbers are 10, 8, 6, 4, 2, 0. After 5 steps, n is 0, and the loop halts.

Start with 9: the numbers are 9, 7, 5, 3, 1, −1, −3 and so on. The number jumps from 1 to −1. It never becomes exactly 0. So the loop runs forever.

Start with 7: the same thing happens, because 7 is an odd number, too.

The code is the same, but a different input gives a different answer. So it is not enough to ask "does this program halt?" We must ask "does this program halt with this input?"

In mathematics, numbers never end. A real computer has limits for the size of a number, so a real program could behave differently after a very long time.
-->

---
minutes: 1.5
---

# The halting problem

<svg viewBox="0 0 860 170" role="img" aria-label="A program M and an input x go into the checker HM. It answers yes, it halts, or no, it runs forever." text-anchor="middle" fill="#0f172a">
  <defs><marker id="h2" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#0f172a" /></marker></defs>
  <rect x="4" y="8" width="190" height="66" rx="10" fill="#f1f5f9" stroke="#475569" stroke-width="3" /><text x="99" y="37" style="font-size: 22px; font-weight: 700">Program M</text><text x="99" y="62" style="font-size: 18px">any program</text>
  <rect x="4" y="96" width="190" height="66" rx="10" fill="#f1f5f9" stroke="#475569" stroke-width="3" /><text x="99" y="125" style="font-size: 22px; font-weight: 700">Input x</text><text x="99" y="150" style="font-size: 18px">any input</text>
  <rect x="282" y="34" width="250" height="102" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="407" y="81" style="font-size: 26px; font-weight: 700">HM</text><text x="407" y="106" style="font-size: 18px">the perfect checker</text>
  <rect x="626" y="8" width="230" height="66" rx="10" fill="#fff" stroke="#0f172a" stroke-width="3" /><text x="741" y="37" style="font-size: 22px; font-weight: 700">YES</text><text x="741" y="62" style="font-size: 18px">it halts</text>
  <rect x="626" y="96" width="230" height="66" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="741" y="125" style="font-size: 22px; font-weight: 700">NO</text><text x="741" y="150" style="font-size: 18px">it runs forever</text>
  <path d="M198 41 L278 72" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#h2)"/>
  <path d="M198 129 L278 98" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#h2)"/>
  <path d="M536 72 L622 41" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#h2)"/>
  <path d="M536 98 L622 129" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#h2)"/>
</svg>

- **The question:** will program M halt with input x?
- The checker must **always** answer, always be **correct**, and always **finish**

<style>
.slidev-layout svg { width: 100%; margin: 4px 0 16px; }
</style>

<!--
This is the halting problem. We want a checker that works for all programs. We call it HM, for halting machine.

The input of HM has two parts: a program M and an input x for this program. HM looks at both and answers. YES means that M halts with the input x. NO means that M runs forever with the input x.

There are three rules. HM must always answer, for every program and every input, not only for easy ones. The answer must always be correct. And HM itself must finish. A checker that runs forever does not help us.

The question of this lecture is: can such a checker exist?
-->

---
minutes: 1.5
---

# Why not just run it and watch?

<div class="cols">
<div class="card blue">

### It halts

We watch, and at some point it stops: **YES**

</div>
<div class="card orange">

### It does not halt

Still running after 1 hour … after 1,000 hours … **no answer!**

</div>
</div>

- **Everyday example:** you wait for a bus. How long until you know that it will **never** come?

<div class="callout">Waiting can never prove <b>&ldquo;forever&rdquo;</b>.</div>

<!--
The first idea is simple: run the program and look.

If the program halts, this works. At some point it stops, and we can answer YES.

If it does not halt, we have a problem. After one hour, it is still running. Is it stuck, or does it need two hours? After 1,000 hours, we still do not know. No waiting time is long enough to prove "forever".

The bus is a similar case. When the bus comes, you know the answer. But as long as you only wait, you never know if it will come in the next minute.

So a perfect checker cannot simply run the program. It must look at the program and find the answer by thinking.
-->

---
minutes: 3
---

# Even experts do not know this one

<LoopLab mode="collatz" :starts="[6, 7, 27]" />

<p class="small">The <b>Collatz problem</b>: does it halt for <b>every</b> positive n? Nobody has proved it.</p>

<!--
This loop has only a few lines. If n is even, divide it by 2. If n is odd, multiply it by 3 and add 1. Stop when n is 1.

Start with 6: 6, 3, 10, 5, 16, 8, 4, 2, 1. It halts after 8 steps.

Start with 7: it halts after 16 steps.

Start with 27: the numbers go up and down for a long time. The largest one is 9,232. After 111 steps, the loop halts.

Does this loop halt for every positive whole number? Nobody knows! It is called the Collatz problem, after the mathematician Lothar Collatz, who worked on such problems in the 1930s. Computers have tested a huge number of starting values, and all of them reached 1. But a test of many numbers is not a proof for all numbers.

So even for a tiny program, the question "will it always halt?" can be extremely hard.
-->

---
minutes: 2
---

# Practice: does it halt?

<SortIt
  :bins="['It halts', 'It runs forever']"
  :items="[
    { text: 'Start with n = 5. Repeat until n is 0: subtract 1.', bin: 0, why: '5, 4, 3, 2, 1, 0. Then it stops.' },
    { text: 'Start with n = 1. Repeat until n is 0: add 1.', bin: 1, why: 'n only grows, so it never becomes 0.' },
    { text: 'Start with n = 3. Repeat until n is 10: add 2.', bin: 1, why: '3, 5, 7, 9, 11: it jumps over 10.' },
    { text: 'Print “Hello” one thousand times.', bin: 0, why: 'It takes a moment, but 1,000 is a finite number.' },
  ]"
/>

<!--
Program 1 halts. The numbers are 5, 4, 3, 2, 1, 0.

Program 2 runs forever. The number starts at 1 and grows, so it never becomes 0.

Program 3 runs forever. The numbers are 3, 5, 7, 9, 11. They are all odd, so 10 is never reached. A better condition is "until n is 10 or more".

Program 4 halts, because it repeats a fixed number of times.

We solved all four by thinking and not by running. The question is if one machine can do this for all programs.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 4</div>

# The proof

Why a perfect checker cannot exist.

<!--
Part 4 shows the proof that a perfect halting checker is impossible.
-->

---
minutes: 1.5
---

# Warm-up: proof by contradiction

**Claim:** there is no largest whole number.

1. **Assume the opposite:** there is a largest number. Call it N
2. **Think:** N + 1 is also a whole number, and it is **larger**
3. **Impossible!** So our assumption was **wrong**

<div class="callout">Our plan: assume that a perfect <b>HM</b> exists, and reach something impossible.</div>

<!--
The proof uses a method with the name proof by contradiction. A contradiction means that two things cannot both be true.

The method has three steps. First, we assume the opposite of what we want to show. Second, we think carefully about what follows. Third, we reach something impossible. Then our assumption must be wrong.

The example: we want to show that there is no largest whole number. We assume that there is one and call it N. But then N + 1 is a whole number, too, and it is larger than N. So N is not the largest. This is impossible. The assumption was wrong, and there is no largest number.

Detectives and lawyers use the same idea: "Assume that he was at the bank at 9 o'clock. But at 9 o'clock, a camera shows him in another city. So he was not at the bank."
-->

---
minutes: 1.5
---

# The robot that you cannot predict

<OppositeBot />

<!--
This little game contains the main idea of the proof.

You predict what the robot will do, and you say it out loud. The robot hears your prediction and then does the opposite. If you say that it will raise its arm, it keeps its arms down. If you say that it will not, it raises its arm.

You can never be right, and this is not because you are not smart enough. The robot uses your own answer against you.

In the proof, we build a program that does the same thing. It listens to the prediction of the checker HM and then does the opposite.
-->

---
minutes: 2
---

# Steps 1 and 2: build the opposite program

<svg viewBox="0 0 860 226" role="img" aria-label="A program M goes into HMI. Inside, HM predicts if M halts when it gets itself as input. If yes, HMI loops forever. If no, HMI halts." text-anchor="middle" fill="#0f172a">
  <defs><marker id="h3" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#0f172a" /></marker></defs>
  <rect x="4" y="76" width="150" height="74" rx="10" fill="#f1f5f9" stroke="#475569" stroke-width="3" /><text x="79" y="109" style="font-size: 21px; font-weight: 700">Program M</text><text x="79" y="134" style="font-size: 18px">any program</text>
  <rect x="206" y="4" width="650" height="218" rx="14" fill="#fff7ed" stroke="#c2410c" stroke-width="4" />
  <text x="248" y="40" style="font-size: 26px; font-weight: 700; text-anchor: middle; fill: #c2410c">HMI</text>
  <rect x="262" y="72" width="180" height="82" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="352" y="109" style="font-size: 24px; font-weight: 700">HM</text><text x="352" y="134" style="font-size: 18px">will M halt?</text>
  <rect x="610" y="20" width="230" height="64" rx="10" fill="#fff" stroke="#0f172a" stroke-width="3" /><text x="725" y="59.7" style="font-size: 22px; font-weight: 700">loop forever</text>
  <rect x="610" y="142" width="230" height="64" rx="10" fill="#fff" stroke="#0f172a" stroke-width="3" /><text x="725" y="181.7" style="font-size: 22px; font-weight: 700">halt</text>
  <path d="M158 113 H258" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#h3)"/>
  <path d="M446 98 L606 56" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#h3)"/>
  <path d="M446 128 L606 170" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#h3)"/>
  <text x="512" y="62" style="font-size: 22px; font-weight: 700; text-anchor: middle; fill: #0f172a">YES</text>
  <text x="512" y="176" style="font-size: 22px; font-weight: 700; text-anchor: middle; fill: #0f172a">NO</text>
</svg>

1. **Assume** that a perfect checker **HM** exists
2. **Build** a new program **HMI** (&ldquo;HM inverted&rdquo;). It asks HM about M, and then does the **opposite**

<style>
.slidev-layout svg { width: 100%; margin: 4px 0 16px; }
</style>

<!--
Step 1: we assume that the perfect checker HM exists. It always gives the correct answer.

Step 2: we use HM as a part of a new program. We call it HMI, for HM inverted. Inverted means turned around.

HMI gets a program M. It asks HM: will M halt if it gets its own code as input? Then HMI does the opposite. If HM says YES, it will halt, then HMI goes into an endless loop. If HM says NO, it will run forever, then HMI halts.

Is it strange that a program gets its own code as input? No, because a program is only data. For example, a compiler can compile its own source code. We saw this in the lecture about Ken Thompson.

HMI is like the robot. It hears the prediction and does the opposite.
-->

---
minutes: 1.5
---

# HMI in five lines

```python
def HMI(M):
    if HM(M, M) == "YES":   # M halts on itself?
        while True: pass    # then loop forever
    else:
        return              # else halt
```

- Only simple parts: one **if** and one **loop**
- So if **HM** exists, then **HMI** exists, too

<!--
This is the same program as code. It looks like Python.

Line 1: the program HMI gets a program M.

Line 2: it asks HM if M halts when M gets itself as input. The first M is the program, and the second M is the input.

Line 3: if the answer is YES, it starts an endless loop. "while True" means repeat forever, and "pass" means do nothing.

Lines 4 and 5: if the answer is not YES, the program returns. This means that it halts.

There is nothing special in this code, only an if and a loop. The only unusual part is HM. So if somebody gives us a perfect HM, we can write HMI in one minute.

This code cannot run, because HM does not exist. The proof shows why.
-->

---
minutes: 3.5
---

# Step 3: give HMI to itself

<ParadoxLab />

<!--
Now comes the trick. HMI accepts any program as input, and HMI is a program, too. So we give HMI to itself.

Inside HMI, the checker HM must now answer: will HMI halt if it gets itself as input? HM has only two possible answers.

Case 1: HM says YES, HMI will halt. HMI hears YES and does the opposite: it loops forever. So HMI does not halt. HM was wrong.

Case 2: HM says NO, HMI will run forever. HMI hears NO and does the opposite: it halts. HM was wrong again.

There is no third answer, because HM must always say YES or NO. Both answers are wrong. But we assumed that HM is always correct. This is a contradiction.
-->

---
minutes: 1.5
---

# So a perfect checker cannot exist

1. We **assumed** a perfect checker HM
2. We **built** HMI with simple steps
3. **Every** answer about HMI is **wrong**

<div class="card orange">

The halting problem is **undecidable**: no algorithm can solve it for **every** program.

</div>

<p class="small">Based on Alan Turing&rsquo;s ideas from 1936.</p>

<!--
We assumed that a perfect checker HM exists. With it, we built HMI, and every part of HMI is simple. Then we found a question that HM always answers incorrectly. So the assumption was wrong. A perfect halting checker cannot exist.

A problem is called undecidable if no algorithm can give the correct YES or NO for every input. The halting problem is the most famous undecidable problem.

With the Church-Turing thesis, this is true for every computer. A faster computer, more memory or a better programmer does not help.

It does not mean that we can never know the answer. For many single programs, we can find it, as in our practice. But there is no method that works for all programs.

A note on the history: in 1936, Turing proved that some questions about his machines cannot be decided by any machine. The halting problem in today's form comes from the mathematician Martin Davis in the 1950s. It is often simply called Turing's proof, because it uses his ideas.
-->

---
minutes: 1.5
---

# Check: what did we prove?

<div class="cols center">
<div>

Which sentence is correct?

</div>
<div>

<Quiz
  :options="['We can never know if a program halts', 'No single program can answer it for all programs', 'Today&rsquo;s computers are too slow to answer it']"
  :answer="1"
  explain="Many single cases are easy. But no program is right for all of them."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The second answer is correct. No program can answer the halting question correctly for all programs and all inputs.

The first answer is wrong. For many programs, we know the answer. The loop that starts with 10 and subtracts 2 halts. The loop that starts with 9 does not.

The third answer is wrong, too. The problem is not speed. The proof does not use speed at all, so it is also true for all computers of the future.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 5</div>

# Why it matters today

The limit is real, and engineers work around it.

<!--
Part 5 shows what the halting problem means for real programs.
-->

---
minutes: 1.5
---

# No perfect tools

| Tool | What the limit means |
| --- | --- |
| **Bug finder** | It finds some bugs, but never **all** bugs in all programs |
| **Antivirus** | A **perfect** virus detector cannot exist |
| **&ldquo;Not responding&rdquo;** | The system cannot always know, so it asks **you** |

<div class="callout">Same reason: no program can predict <b>all</b> programs.</div>

<style>
.slidev-layout.slidev-layout table { font-size: 22px; }
</style>

<!--
The halting problem is not only about halting. In 1953, Henry Rice published a more general result. Roughly, it says that no algorithm can decide interesting questions about what programs do, correctly for all programs. Examples are "does this program ever print a password?" or "does it ever crash?"

Bug finders are tools that read code and warn about mistakes. They are very useful, but no tool can find all bugs in all programs without mistakes.

Antivirus programs have the same limit. Fred Cohen showed in the 1980s that a perfect virus detector is impossible. His argument is like our robot: a program could ask the detector "am I a virus?" and then do the opposite.

"Not responding" is the case from the beginning. The operating system cannot always know if the app will finish. So it asks the user.
-->

---
minutes: 1.5
---

# Engineers work around the limit

- **Timeout:** stop waiting after a fixed time
- **Good enough:** answer **yes**, **no**, or **not sure**
- **Simple programs only:** allow only loops that must end

<div class="card">

**Example:** a website does not load. After some seconds, your browser gives up: &ldquo;The connection has timed out.&rdquo;

</div>

<!--
Undecidable does not mean that we can do nothing. Engineers use three ideas.

The first one is a timeout. The program waits for a fixed time and then gives up. A browser does this when a website does not answer. The disadvantage is that sometimes it gives up too early.

The second one is a tool with three answers: yes, no, or not sure. An antivirus program works in a similar way. It finds many viruses, but it sometimes misses one, and sometimes it warns about a harmless file.

The third one is to limit the programs. If a language allows only loops with a fixed number of repetitions, every program halts. This is used in some systems where safety is very important.
-->

---
minutes: 2
---

# Discuss: can you trust this ad?

<div class="card orange">

**&ldquo;Our antivirus detects 100% of all threats!&rdquo;**

</div>

1. Can this be **true**? Use today&rsquo;s lecture
2. Which **ACM principle** does the ad break?
3. Write an **honest** sentence for the ad

<!--
Possible answers:

1. No. A perfect virus detector cannot exist, because no program can predict all programs. A detector could mark every file as a virus. Then it would find 100 percent of the threats, but it would also block all good programs, so it would be useless.

2. Principle 1.3, be honest and trustworthy. The company makes a claim that cannot be true. It can also cause harm, principle 1.2, because people feel safe and become careless.

3. An example: "Our antivirus found 99 percent of the threats in an independent test. Please also install updates and be careful with attachments." This is only an example sentence and not a real test result.
-->

---
minutes: 1
---

# Four ideas about the halting problem

1. **Halting problem:** will program M halt with input x?
2. Running it cannot prove **&ldquo;forever&rdquo;**
3. A perfect checker leads to a **contradiction**
4. **Undecidable:** no computer can solve it for all programs

<!--
These are the four main ideas of the lecture.

First, the halting problem asks if a program will stop with a given input.

Second, watching a program can show that it halts, but it can never show that it runs forever.

Third, if a perfect checker existed, we could build a program that does the opposite of its prediction. So a perfect checker cannot exist.

Fourth, such a problem is called undecidable. No computer can solve it for all programs, now or in the future.
-->

---
hide: true
minutes: 0
---

# How the halting problem connects to CS2023

| In this lecture | CS2023 knowledge unit |
| --- | --- |
| The halting problem, undecidable | AL-Models 4 (CS Core) |
| Church&ndash;Turing thesis | AL-Models 5 (CS Core) |
| Universal machine | AL-Models 1d (CS Core) |
| Perfect antivirus and honest ads | SEP-Security 4; SEP-Professional-Ethics 4 (CS Core) |

- **Dispositions:** collaborative, meticulous

<p class="small">Numbers are topic numbers. Checked against the CS2023 Body of Knowledge (csed.acm.org). Introductory coverage; not full CS Core or KA Core treatment.</p>

<style>
.slidev-layout.slidev-layout table { font-size: 20px; }
.slidev-layout.slidev-layout .small { font-size: 18px; }
</style>

<!--
How this lecture maps to Computer Science Curricula 2023 (CS2023), checked against the Body of Knowledge published at csed.acm.org.

AL-Models is Computational Models and Formal Languages. Topic 1d is the Turing machine, topic 4 is decidability, computability and halting, and topic 5 is the Church-Turing thesis. SEP-Security topic 4 is malware, viruses and worms. SEP-Professional-Ethics topic 4 is codes of ethics such as the one of the ACM.

Sources of the facts: A. M. Turing, "On Computable Numbers, with an Application to the Entscheidungsproblem", 1936; Stanford Encyclopedia of Philosophy, "The Church-Turing Thesis" (also for the role of Martin Davis) and "Computability and Complexity"; J. C. Lagarias, "The 3x+1 Problem: An Overview", 2010; H. G. Rice, "Classes of Recursively Enumerable Sets and Their Decision Problems", 1953; F. Cohen, "Computer Viruses: Theory and Experiments", 1987.

The coverage is introductory and does not complete any CS2023 unit.
-->

---
minutes: 0.5
---

# Next time: artificial intelligence

<div class="cols">
<div class="card blue">

### Try this at home

Start the **3n + 1** loop with **n = 11**. How many steps until 1?

Then write a short loop that **never** halts.

</div>
<div class="card orange">

### Think about it

No program can predict **every** program.

What can we expect from an **AI** that makes predictions?

</div>
</div>

<Credit />

<!--
The next lecture is about artificial intelligence.

The solution of the first exercise: 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1. These are 14 steps. A loop that never halts is, for example: start with n = 1, repeat until n is 0: add 1.

The second question is a bridge to the next lecture. An AI can make useful predictions, but it can also be wrong. So we should not expect perfect answers.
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
