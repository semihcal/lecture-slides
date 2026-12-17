---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1800 – Selection Statements and Monte Carlo
info: |
  We use Pólya's four problem-solving steps on Wallis's product for π. Then
  we learn to make choices with if statements, comparisons, and, or and not.
  Finally we use random numbers to estimate π by throwing virtual darts.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1800</div>

# An if statement lets a program <span class="hl">make a choice</span>

<p class="cover-course">Computing in Python</p>

<div class="cover-topics">
  <span>Pólya's four steps</span>
  <span>if statements</span>
  <span>Comparisons</span>
  <span>and, or, not</span>
  <span>Monte Carlo π</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <defs>
      <marker id="cover-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto">
        <path d="M0,0 L10,5 L0,10 z" fill="#3730a3" />
      </marker>
    </defs>
    <path d="M160 40 L250 130 L160 220 L70 130 Z" fill="#eef2ff" stroke="#3730a3" stroke-width="4" />
    <text x="160" y="140" text-anchor="middle" class="cover-art-name">x &lt; 5?</text>
    <path d="M70 130 L40 130 L40 262" fill="none" stroke="#3730a3" stroke-width="4" marker-end="url(#cover-arrow)" />
    <path d="M250 130 L280 130 L280 262" fill="none" stroke="#3730a3" stroke-width="4" marker-end="url(#cover-arrow)" />
    <rect x="4" y="266" width="72" height="44" rx="12" fill="#fff7ed" stroke="#c2410c" stroke-width="3" />
    <text x="40" y="295" text-anchor="middle" class="cover-art-obj">True</text>
    <rect x="236" y="266" width="80" height="44" rx="12" fill="#fff7ed" stroke="#c2410c" stroke-width="3" />
    <text x="276" y="295" text-anchor="middle" class="cover-art-obj">False</text>
  </svg>
</div>
</div>

<!--
This lecture returns to π with Wallis's product and works through it with Pólya's four problem-solving steps. Then it introduces selection statements: the if statement, conditions, the relational operators, the difference between = and ==, and joining conditions with and, or and not. It ends with the random module and a Monte Carlo approximation of π.

The drawing on the right is a decision diamond containing the question x < 5?, with one arrow leading to a box labeled True and another to a box labeled False: a program choosing between two paths.

CS2023 mapping (indicative, introductory coverage): Software Development Fundamentals (SDF) for selection, Boolean conditions and the accumulator pattern, with links to Algorithmic Foundations (AL) through randomized (Monte Carlo) approximation.

See also: last lecture on approximating π and the accumulator pattern; next lecture on more selection statements and visualizing the Monte Carlo simulation.
-->

---
layout: center
class: text-center
minutes: 1
---

# Questions?

<!--
Time for questions about last lecture's approximations of π, the math module, return statements, range() or the accumulator pattern.
-->

---
layout: section
minutes: 0.5
---

# Back to π

<!--
We return to approximating π, this time focusing on how to solve the problem, not just on the formula.
-->

---
minutes: 2
---

# Pólya's four steps solve problems, including programming problems

<div class="cols center">
<div>

The famous mathematics educator **George Pólya** outlined a series of steps for solving problems:

</div>
<div class="card blue">

1. **Understand** the problem
2. **Make** a plan
3. **Execute** the plan
4. **Look back** and reflect

</div>
</div>

<!--
The famous mathematics educator George Pólya outlined a series of steps for solving problems. First, understand the problem: what is given, and what is being asked for? Second, make a plan: decide on the steps that lead from what you have to what you want. Third, execute the plan: carry out the steps, which in programming means writing the code. Fourth, look back and reflect: check that the answer makes sense and think about what could be done better.

These steps work for math problems and for programs alike. The rest of this part applies them to Wallis's approximation of π.
-->

---
minutes: 1
---

# John Wallis approximated π with an endless product

<div class="pcols">
<div>

- 17th-century British mathematician
- Believed to have come up with the **∞** symbol for infinity
- He also found an approximation for π:

$$
\frac{\pi}{2} = \frac{2}{1} \cdot \frac{2}{3} \cdot \frac{4}{3} \cdot \frac{4}{5} \cdot \frac{6}{5} \cdot \frac{6}{7} \cdot \frac{8}{7} \cdots
$$

</div>
<div class="portrait">
  <img src="/wallis.jpg" alt="Engraved portrait of John Wallis in an oval frame, wearing a skullcap and a dark gown with white collar bands.">
  <p class="credit">Wallis, engraving by D. Loggan, 1678. <a href="https://commons.wikimedia.org/wiki/File:John_Wallis._Line_engraving_by_D._Loggan,_1678,_after_himsel_Wellcome_V0006130.jpg">Wellcome Collection</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></p>
</div>
</div>

<style>
.pcols { display: grid; grid-template-columns: minmax(0, 1fr) 240px; gap: 24px; align-items: center; }
.portrait { text-align: center; }
.portrait img { height: 250px; margin: 0 auto; border-radius: 8px; }
.portrait .credit { font-size: 18px; line-height: 1.25; color: var(--c-muted); margin: 6px 0 0; }
</style>

<!--
John Wallis was a 17th-century British mathematician who is believed to have come up with the ∞ symbol for infinity. Of course, he also found an approximation for π: π/2 equals 2/1 times 2/3 times 4/3 times 4/5 times 6/5 times 6/7 times 8/7, and so on forever.

The portrait is a line engraving by David Loggan from 1678, from the Wellcome Collection, licensed CC BY 4.0.
-->

---
minutes: 2
---

# The Wallis product needs an accumulator that multiplies

$$
\frac{\pi}{2} = \frac{2}{1} \cdot \frac{2}{3} \cdot \frac{4}{3} \cdot \frac{4}{5} \cdot \frac{6}{5} \cdot \frac{6}{7} \cdot \frac{8}{7} \cdots
$$

<div class="cols">
<div class="card blue">

- As with Leibniz: the **accumulator pattern**, but **multiplying**
- Summing: start with **0**
- Multiplying: start with **1**

</div>
<div class="card orange">

- Numerator and denominator are each used **twice in a row** before increasing by 2
- But they change on **opposite turns**!

</div>
</div>

<div class="callout">How can we apply Pólya's problem solving approach?</div>

<style>
.katex-display { margin: 4px 0 !important; }
.card { padding-top: 8px; padding-bottom: 8px; }
.card li { margin: 2px 0; }
.callout { margin-top: 10px; }
</style>

<!--
As with Leibniz, we use the accumulator pattern. Although the accumulator pattern often adds things up, here we multiply as we go. When summing, we start with 0, because adding 0 changes nothing. When multiplying, we start with 1, because multiplying by 1 changes nothing.

Note that both the numerator and the denominator are used twice in a row before increasing by two, but they change on opposite turns. The numerators go 2, 2, 4, 4, 6, 6, 8; the denominators go 1, 3, 3, 5, 5, 7, 7.

The question at the bottom, how to apply Pólya's approach, is answered step by step on the next slide.
-->

---
minutes: 3
---

# Pólya's steps turn the Wallis product into a function

<div class="steps">

<div v-click class="card blue">

**1. Understand**

The product approaches π/2. Numerators 2, 2, 4, 4, …; denominators 1, 3, 3, 5, …

</div>

<div v-click class="card blue">

**2. Make a plan**

Accumulator starts at 1. Each loop: multiply by `num/(num-1)` and `num/(num+1)`, then add 2 to `num`.

</div>

<div v-click class="card orange">

**3. Execute**

Write `wallis(pairs)` with a for loop; return the product times 2.

</div>

<div v-click class="card orange">

**4. Look back**

`wallis(10)` ≈ 3.0677, `wallis(1000)` ≈ 3.1408: closer to π, but slowly.

</div>

</div>

<style>
.steps { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.steps .card { font-size: 21px; padding-top: 10px; padding-bottom: 10px; }
.steps .card p { margin: 4px 0; }
</style>

<!--
Pólya's four steps applied to the Wallis product; each step appears on a click.

Step 1, understand the problem. The endless product approaches π/2, so we will compute the product and multiply it by 2 to get π. Looking at the fractions, the numerators go 2, 2, 4, 4, 6, 6 and the denominators go 1, 3, 3, 5, 5, 7. If we take the fractions in pairs, each pair shares a numerator, num: the first fraction of the pair is num over num minus 1 and the second is num over num plus 1.

Step 2, make a plan. Use the accumulator pattern with multiplication, so the accumulator starts at 1. Each time through a for loop, multiply the accumulator by num/(num-1) and by num/(num+1), then add 2 to num. The number of pairs controls how many fractions are used.

Step 3, execute the plan. One complete version:

def wallis(pairs):
    acc = 1
    num = 2
    for aPair in range(pairs):
        leftTerm = num / (num - 1)
        rightTerm = num / (num + 1)
        acc = acc * leftTerm * rightTerm
        num = num + 2
    return acc * 2

Step 4, look back and reflect. wallis(10) returns about 3.0677 and wallis(1000) about 3.1408, so the answers get closer to π as the number of pairs grows, which is a good sign the code is right. They get closer slowly, though: a thousand pairs still only gives three correct digits. Checking a small case by hand also helps: wallis(1) is 2/1 times 2/3 times 2, which is 2.67, and the function returns 2.6666666666666665.
-->

---
layout: section
minutes: 0.5
---

# Selection Statements

<!--
Selection statements let a program choose whether to run some code, based on a condition.
-->

---
minutes: 2
---

# An if statement runs code only when its condition is true

<div class="cols center">
<div>

```python {all|1|2|3|all}
x = 4
if x < 5:
    print('x is small!')
```

</div>
<div>

- `x is small!` prints only if `x` is less than 5
- Here we know it is, but `x` could come from **user input**, a **file** or elsewhere

</div>
</div>

<!--
Behold! To make choices in our program, we can use an if statement. Each click highlights the next line.

Line 1 stores 4 in x. Line 2 is the if statement: it checks whether x is less than 5. Line 3, which is indented, runs only if that check is true, and prints x is small!

In this case we know that x is 4, so the message prints. But in a real program x could come from user input, a file or elsewhere, and then the program does not know ahead of time whether the message will print.
-->

---
minutes: 3
---

# Anatomy of an if: keyword, condition, colon, indented body

<IfAnatomy />

<!--
The anatomy of an if statement. The top row is the general form: the keyword if, then a condition, shown in the indigo box, which can be any Boolean expression, anything that is either True or False; then a colon; and below them the statements to run when the condition is true. They can be any executable statements, and they must be indented, the same way the body of a function or a for loop is indented.

Under the general form is a short example program: line 1 sets temperature to 30; line 2 is if temperature > 25 followed by a colon; line 3, indented, is print('It is hot!'). Because 30 is greater than 25, the condition is True and the output is It is hot!

Clicking a part of the general form outlines the matching part of the example in orange and explains it below: the keyword if; the condition temperature > 25; the colon; and the indented print line, which is the body. Clicking the same part again clears the highlight.

When the colon or the body is selected, a button lets you leave that part out. Without the colon, the output box shows the error Python 3 gives, SyntaxError: expected ':'. Without the indentation, it shows IndentationError: expected an indented block after 'if' statement on line 2. In both cases the program stops before running any line. The Put it back button restores the code.

Note: the colon after the condition and the indentation before the statement are required; the sentence under the example says so until a part is clicked. Leaving out either one is an error.
-->

---
minutes: 2
---

# Any expression that gives a Boolean can be a condition

<div class="cols">
<div>

**Examples**

- `x <= y`
- `True`
- `s == 'Help me!' and z < 4`

</div>
<div class="card orange">

Almost anything works as a condition:

- Numbers are True unless they are **zero**
- Strings are True unless **empty** (`''`)
- **Avoid** non-Booleans: they are confusing

</div>
</div>

<!--
Any statement that evaluates to a Boolean, True or False, is legal as the condition. Examples: x <= y; the value True itself; and s == 'Help me!' and z < 4, which is true only when s holds that exact text and z is less than 4.

In actual fact, almost anything can be used for the condition. Integers and floating-point values are considered True as long as they are not zero. Most strings, except the empty string written as two quote marks, are considered True. Avoid using things that are not Booleans, since it is confusing to someone reading the code.
-->

---
minutes: 1
---

# Six relational operators compare two values

| Operator | Meaning |
| --- | --- |
| `==` | equals |
| `!=` | does not equal |
| `<` | less than |
| `<=` | less than or equal to |
| `>` | greater than |
| `>=` | greater than or equal to |

<p class="small">The most common condition is a comparison between two things.</p>

<!--
The most common condition you will find is a comparison between two things. In Python, that comparison can be: double equals, equals; exclamation mark equals, does not equal; less than; less than or equal to; greater than; and greater than or equal to. These are called relational operators. Each one gives True or False.
-->

---
minutes: 2
---

# == compares two values for equality

<div class="cols center">
<div>

- Compare any two things of the **same type**
- Different numeric types work too: `3 == 3.0`
- Careful with floating-point: `0.33333333` is not equal to `0.33333332`

</div>
<div>

```python {all|1|2|3|all}
x = 3
if x == 4:
    print("This doesn't print")
```

</div>
</div>

<!--
You can use the double-equals operator to compare any two things of the same type. Different numerical types can be compared as well: 3 == 3.0 is True. Be careful with floating-point types: 0.33333333 is not equal to 0.33333332, so two calculations that should give the same decimal can fail an == test because of tiny rounding differences.

In the code, x is 3, so the condition x == 4 is False and the message This doesn't print is indeed never printed. The text is in double quotes because it contains an apostrophe; with single quotes, the apostrophe in doesn't would end the string early.
-->

---
minutes: 2
---

# != is the opposite of ==

- Anywhere you can use `==`, you can use `!=`
- If `==` gives True, `!=` gives False, and vice versa
- To negate any condition, use `not`

<div class="cols center">
<div>

```python
if x != 4:
```

</div>
<div>

is the same as

```python
if not(x == 4):
```

</div>
</div>

<!--
Any place you could have used the == operator, you can use the != operator. If == gives True, the != operator will always give False, and vice versa.

If you want to negate a condition, you can always use the not operator. So if x != 4 is the same as if not(x == 4): both are true exactly when x is anything other than 4.
-->

---
minutes: 2
---

# = assigns a value; == compares two values

<div class="cols center">
<div>

- `=` is **assignment** (think of a left-pointing arrow)
- `==` is **comparison**
- Assigning variables in if statements is **not allowed**

</div>
<div>

<p class="ex-lab">Example 1</p>

```python {all|1|2|3|all}
y = 10
if y = 6:        # syntax error
    print('Oh, no!')
```

<p class="ex-lab">Example 2</p>

```python {all|1|2|3|all}
b = False
if b = False:    # syntax error
    print('Not this?')
```

</div>
</div>

<style>
.ex-lab { font-size: 18px; color: var(--c-muted); margin: 4px 0 2px; }
</style>

<!--
Remember, a single equal sign is the assignment operator: think of it as a left-pointing arrow that puts the value on the right into the variable on the left. A double equals is a comparison operator. Assigning variables in if statements is not allowed.

The two examples are in separate boxes, and each click highlights the next line, first in Example 1 and then in Example 2. In Example 1, the first line assigns 10 to y, which is fine. The second line, if y = 6, uses a single equals sign where a comparison is needed, so Python stops with a syntax error before running anything; the fix is if y == 6. Example 2 makes the same mistake: b = False on its own line is a correct assignment, but if b = False is a syntax error; it should be if b == False.
-->

---
minutes: 2
---

# < and <= test whether a value is below a threshold

<div class="cols center">
<div>

- Take an action while a value is **below a threshold**
- Example: keep bidding at an auction until the price is more than you can afford
- Watch for **strict** (`<`) vs. **non-strict** (`<=`)

</div>
<div>

```python {all|1|2|all}
if x <= 4:
    print('x is less than 5')
```

</div>
</div>

<!--
Inequality is very important in programming. You may want to take an action as long as a value is below a certain threshold. For example, you might want to keep bidding at an auction until the price is greater than what you can afford.

Watch for strict inequality, less than, versus non-strict inequality, less than or equal to. x < 5 is strict: 5 itself does not count. x <= 4 is non-strict: 4 itself counts.

In the code, the condition x <= 4 is used to print x is less than 5. For whole numbers those mean the same thing, because the whole numbers less than 5 are exactly the ones less than or equal to 4. For floating-point values they differ: if x is 4.5, then x < 5 is True but x <= 4 is False, so nothing prints even though 4.5 is less than 5. Choosing between < and <= means thinking about exactly which values should count.
-->

---
minutes: 2
---

# > and >= are the opposites of <= and <

- Just like less than or equal to, except the opposite
- Because of the All-Powerful Math Gods, the opposite of `<=` is `>` and the opposite of `>=` is `<`

<div class="cols">
<div class="card blue">

`not(x <= y)` is equivalent to `(x > y)`

</div>
<div class="card blue">

`not(x >= y)` is equivalent to `(x < y)`

</div>
</div>

<!--
Greater than, and greater than or equal to, are just like less than or equal to, except the opposite. Note that, because of the All-Powerful Math Gods, the opposite of <= is > and the opposite of >= is <. The opposite of "at most" is "more than", not "at least".

Thus, not(x <= y) is equivalent to (x > y), and not(x >= y) is equivalent to (x < y). For example, with x = 3 and y = 3, x <= y is True, so not(x <= y) is False, and x > y is also False.
-->

---
minutes: 3
---

# Try it: which lines run for this value of x?

<IfTracer />

<!--
This interactive traces a four-line program: line 1 sets x, line 2 is an if statement, line 3 is the indented print('Yes!'), and line 4 is print('Done'), which is not indented.

The minus and plus buttons next to x change x by 0.5 between 0 and 9, so it can hold whole numbers and values like 4.5. The six operator buttons choose the relational operator, and the buttons next to n change the number on the right of the comparison. The badge next to line 2 shows whether the condition is True or False.

Lines that run are shaded and marked with a check mark; a skipped line is greyed out, crossed out and marked with a cross. Line 3 runs only when the condition is True. Line 4 runs every time, because it is not indented under the if. The output box shows Yes! only when the condition is True, and always shows Done. The sentence at the bottom explains the result in words.

A useful case: with x = 4.5, the condition x < 5 is True but x <= 4 is False, which is the strict versus non-strict difference from two slides ago.
-->

---
minutes: 2
---

# and needs both conditions; or needs at least one

- Join several Boolean conditions in one if statement:
  - `and`: True only if **both** conditions are True
  - `or`: True if **either** condition is True

```python {all|1|2|all}
if attempts < 5 and password == 'open sesame':
    print('You know the secret!')
```

<!--
You can also have multiple Boolean conditions in an if statement. You can join them together with and, which results in a True value only if both of the conditions it joins are True, or with or, which results in a True value if either of the conditions it joins is True.

In the code, the message You know the secret! prints only if both conditions hold: fewer than 5 attempts have been made, and the password is exactly open sesame. If either one is False, the whole condition is False. With or instead of and, the message would print if either one were true, which would be a very weak password check.
-->

---
minutes: 2
---

# The random module makes random integers and decimals

<div class="cols">
<div>

- `randint(a, b)`: a random integer $n$ with $a \le n \le b$
- `random()`: a random floating-point value from $[0, 1)$
- Import `random`, then write `random.` before the function

</div>
<div>

```python {all|1|2|3|all}
import random
dice = random.randint(1, 6)
percentage = random.random()
```

</div>
</div>

<!--
Another useful library: the random library lets us produce random numbers. It has two functions that will be useful to us. randint(a, b) returns a random integer n where a ≤ n ≤ b; both ends are included. random() returns a random floating-point value from the interval [0, 1): it can be 0 but is always less than 1.

To use them, import random and then call the functions qualified by random followed by a period. Line 1 imports the module. Line 2 rolls a die: dice gets a whole number from 1 to 6. Line 3 stores a random decimal between 0 and 1 in percentage. Running the code again gives different values.
-->

---
minutes: 3
---

# Monte Carlo: random darts estimate π

<div class="mcgrid">
<div>

- "Throw" darts at a **1 × 1 square**, the upper-right corner of a **circle with radius 1**
- Count the darts **inside** the circle, divide by the total thrown
- That fraction estimates the area of **one fourth** of the circle
- Multiply by **4** to approximate π

</div>
<div>

<MonteCarloDarts />

</div>
</div>

<style>
.mcgrid { display: grid; grid-template-columns: minmax(0, 1fr) 566px; gap: 20px; align-items: start; }
.mcgrid li { font-size: 21px; line-height: 1.35; margin: 6px 0; }
</style>

<!--
We can do something called a Monte Carlo approximation of π. A Monte Carlo method uses random numbers to estimate an answer.

We "throw" darts at a 1 by 1 square, which is the upper-right corner of a circle with radius 1. In the interactive on the right, the square has x and y running from 0 to 1, and the quarter circle, centered at the bottom-left corner, is shaded inside it. We count the darts that fall inside the circle and divide by the total number of darts thrown. Because the darts land evenly at random, that fraction is an estimate of the area of one fourth of the circle compared with the area of the square, which is 1. A full circle of radius 1 has area π, so one fourth of it has area π/4. By multiplying the fraction by 4, we approximate π.

The buttons throw 1, 10, 100 or 1000 more darts, up to 10,000 in all, and Reset clears the square and starts again with new random darts. Darts inside the quarter circle are drawn as filled indigo dots and darts outside it as orange crosses. The table counts the darts thrown, the darts inside and outside, and shows the estimate, 4 times inside divided by darts, next to π; the sentence under the drawing says how far the estimate is from π. A dart is inside exactly when x times x plus y times y is at most 1, the same test the monteCarlo function on the next slide uses. With only a few darts the estimate jumps around a lot; with thousands of darts it usually lands within a few hundredths of π, but it is different every time because the darts are random.
-->

---
minutes: 3
---

# monteCarlo() throws darts and counts the hits

```python {all|1|2|3|4|5|6|7|8|9|all}
import random
def monteCarlo(darts):
    hits = 0
    for i in range(darts):
        x = random.random()
        y = random.random()
        if x*x + y*y <= 1.0: # see if dart is in circle
            hits += 1
    return 4.0 * hits / darts
```

<!--
Here is a function that performs the Monte Carlo approximation. Each click highlights the next line.

Line 1 imports the random module. Line 2 defines monteCarlo, which takes the number of darts to throw. Line 3 starts the accumulator hits at 0. Line 4 repeats the body once per dart. Lines 5 and 6 pick a random x and a random y between 0 and 1: the spot where the dart lands in the square. Line 7 checks whether the dart is inside the circle: a point is inside a circle of radius 1 centered at (0, 0) when x squared plus y squared is at most 1, which comes from the Pythagorean theorem. Line 8 counts the hit; hits += 1 is a short way of writing hits = hits + 1. Line 9 returns 4 times the fraction of darts that hit.

Because the darts are random, every run gives a different answer. In test runs, 100 darts gave values such as 3.24, 3.2 and 2.96; 1,000 darts gave 3.216, 3.144 and 3.188; and 100,000 darts gave 3.1451, 3.13 and 3.148. More darts usually means a closer estimate.
-->

---
minutes: 1
---

# Next time: more selection and a picture of Monte Carlo

<div class="cols">
<div class="card blue">

### Next time

- More on selection statements
- Visualization of the Monte Carlo simulation

</div>
<div class="card orange">

### Reminders

- Review Chapter 2 of the textbook

</div>
</div>

<Credit />

<!--
Next time: more on selection statements, and a visualization of the Monte Carlo simulation. Reminder: review Chapter 2 of the textbook.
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
