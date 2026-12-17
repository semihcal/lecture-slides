---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1800 – Else, Elif and Drawing Monte Carlo
info: |
  We learn else, which runs when an if's condition is False, and elif, which
  checks a list of choices in order. Then we return to the Monte Carlo
  approximation of π and draw its darts with turtle.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1800</div>

# else and elif let a program <span class="hl">choose one path</span>

<p class="cover-course">Computing in Python</p>

<div class="cover-topics">
  <span>if-else</span>
  <span>elif chains</span>
  <span>Monte Carlo π</span>
  <span>Drawing with turtle</span>
  <span>setworldcoordinates()</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <defs>
      <marker id="cover-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto">
        <path d="M0,0 L10,5 L0,10 z" fill="#3730a3" />
      </marker>
    </defs>
    <rect x="8" y="8" width="132" height="48" rx="24" fill="#eef2ff" stroke="#3730a3" stroke-width="3" />
    <text x="74" y="41" text-anchor="middle" class="cover-art-name">== 1?</text>
    <rect x="8" y="94" width="132" height="48" rx="24" fill="#eef2ff" stroke="#3730a3" stroke-width="3" />
    <text x="74" y="127" text-anchor="middle" class="cover-art-name">== 2?</text>
    <rect x="8" y="180" width="132" height="48" rx="24" fill="#eef2ff" stroke="#3730a3" stroke-width="3" />
    <text x="74" y="213" text-anchor="middle" class="cover-art-name">== 3?</text>
    <rect x="8" y="266" width="132" height="48" rx="24" fill="#eef2ff" stroke="#3730a3" stroke-width="3" />
    <text x="74" y="299" text-anchor="middle" class="cover-art-name">else</text>
    <path d="M74 56 L74 90" stroke="#3730a3" stroke-width="4" marker-end="url(#cover-arrow)" />
    <path d="M74 142 L74 176" stroke="#3730a3" stroke-width="4" marker-end="url(#cover-arrow)" />
    <path d="M74 228 L74 262" stroke="#3730a3" stroke-width="4" marker-end="url(#cover-arrow)" />
    <path d="M140 32 L196 32" stroke="#3730a3" stroke-width="4" marker-end="url(#cover-arrow)" />
    <path d="M140 118 L196 118" stroke="#3730a3" stroke-width="4" marker-end="url(#cover-arrow)" />
    <path d="M140 204 L196 204" stroke="#3730a3" stroke-width="4" marker-end="url(#cover-arrow)" />
    <path d="M140 290 L196 290" stroke="#3730a3" stroke-width="4" marker-end="url(#cover-arrow)" />
    <rect x="196" y="10" width="118" height="44" rx="12" fill="#fff7ed" stroke="#c2410c" stroke-width="3" />
    <text x="255" y="40" text-anchor="middle" class="cover-art-obj">First</text>
    <rect x="196" y="96" width="118" height="44" rx="12" fill="#fff7ed" stroke="#c2410c" stroke-width="3" />
    <text x="255" y="126" text-anchor="middle" class="cover-art-obj">Second</text>
    <rect x="196" y="182" width="118" height="44" rx="12" fill="#fff7ed" stroke="#c2410c" stroke-width="3" />
    <text x="255" y="212" text-anchor="middle" class="cover-art-obj">Third</text>
    <rect x="196" y="268" width="118" height="44" rx="12" fill="#fff7ed" stroke="#c2410c" stroke-width="3" />
    <text x="255" y="298" text-anchor="middle" class="cover-art-obj">4th</text>
  </svg>
</div>
</div>

<!--
This lecture adds else to the if statement, so a program can choose between two outcomes, and elif, so it can choose one of several. Then it returns to the Monte Carlo approximation of π and shows how to draw the darts with turtle: scaling the screen with setworldcoordinates() and drawing colored dots with goto(), dot() and color(). The lecture ends with work time for Assignments 1 and 2.

The drawing on the right is an if / elif / else chain. Down the left are four checks: == 1?, == 2?, == 3? and else, joined by downward arrows, because Python checks them in order from the top. Each check has an arrow to the right leading to its result: First, Second, Third and 4th. Only one result is reached each time.

CS2023 mapping (indicative, introductory coverage): Software Development Fundamentals (SDF) for selection with if, else and elif and for using library functions, with links to Algorithmic Foundations (AL) through randomized (Monte Carlo) approximation, and Graphics and Interactive Techniques (GIT) through drawing data with turtle.

See also: last lecture on if statements, relational operators and the Monte Carlo idea; next lecture on strings.
-->

---
minutes: 1
---

# Last time: if statements, random and Monte Carlo

<div class="card">

What did we talk about last time?

- Selection statements (`if`)
- `random` library
- Monte Carlo approximation

</div>

<!--
Last time covered selection statements: the if statement runs its indented block only when its condition is True. We also met the random library, which produces random numbers, and used it for a Monte Carlo approximation of π, which throws random darts at a square and counts how many land inside a quarter circle. Today we extend the if statement with else and elif, and then draw the darts.
-->

---
layout: center
class: text-center
minutes: 1
---

# Questions?

<!--
Time for questions about last lecture's if statements, relational operators, and, or and not, the random library or the Monte Carlo approximation.
-->

---
layout: section
minutes: 0.5
---

# Else

<!--
An if statement on its own either runs its block or does nothing. else adds a second block that runs when the condition is False.
-->

---
minutes: 1
---

# Sometimes a decision has exactly two outcomes

<div class="cols center">
<div>

- Sometimes you have to make a decision
- If a condition is **true**, you go one way; if not, you go the **other**

</div>
<div class="card blue">

**For example:**

If I win the lottery,<br>
&nbsp;&nbsp;&nbsp;&nbsp;I'll buy a Lamborghini

Otherwise,<br>
&nbsp;&nbsp;&nbsp;&nbsp;I'll cry myself to sleep

</div>
</div>

<!--
Sometimes you have to make a decision. If a condition is true, you go one way; if not, you go the other.

For example: if I win the lottery, I'll buy a Lamborghini. Otherwise, I'll cry myself to sleep. The condition is "I win the lottery". When it is true, the first action happens; when it is false, the second action happens. The word "otherwise" is what Python calls else.
-->

---
minutes: 1
---

# The two outcomes exclude each other: never both

- Note the nature of this kind of condition
- **Both outcomes cannot happen**
- Either you buy a Lamborghini or cry yourself to sleep, never both

<div class="callout">For these situations, we use the <code>else</code> construct.</div>

<!--
Note the nature of this kind of condition: both outcomes cannot happen. Either you buy a Lamborghini or you cry yourself to sleep, never both, and never neither. Exactly one of the two actions happens.

For these situations, we use the else construct. It is not the same as writing two separate if statements: with two ifs, Python checks two conditions, and if they were written carelessly both blocks could run, or neither. With if and else, there is only one condition, and it guarantees that exactly one block runs.
-->

---
minutes: 3
---

# Anatomy of an if-else: two blocks, one runs

<IfElseAnatomy />

<!--
The anatomy of an if-else statement: two different outcomes. On the left is the general form, as four rows of clickable parts. Row one is the keyword if, a condition, shown in the indigo box, which is any Boolean expression, and a colon. Row two, indented, is the A statements, which run when the condition is True. Row three is the keyword else, lined up with the if, followed by its own colon. Row four, indented, is the B statements, which run when the condition is False.

On the right is a five-line example program. Line 1 sets temperature to 30. Line 2 is if temperature > 25 with a colon. Line 3, indented, prints It is hot!. Line 4 is else with a colon. Line 5, indented, prints It is not hot. The lines that run are shaded. With temperature = 30, the condition is True, so lines 1, 2 and 3 run and the output is It is hot!. The button under the program switches temperature to 18; then the condition is False, lines 4 and 5 run instead of line 3, and the output is It is not hot. Either way, exactly one of the two print lines runs.

Clicking a part of the general form outlines the matching part of the example in orange and explains it underneath. Clicking it again clears the highlight.

Four parts are required, and selecting one shows a button that leaves it out. Without the colon after the condition, or without the colon after else, Python 3 stops with SyntaxError: expected ':'. Without the indentation of the A block, it stops with IndentationError: expected an indented block after 'if' statement on line 2. Without the indentation of the B block, it stops with IndentationError: expected an indented block after 'else' statement on line 4. Python checks the whole program before running it, so in every one of these cases no line runs at all, not even line 1. The Put it back button restores the code.
-->

---
minutes: 2
---

# else runs when the if condition is False

```python {all|1|2|3|4|all}
if balance < 0:
    print('You are in debt!')
else:
    print('You have $' + str(balance))
```

| `balance` | Output |
| --- | --- |
| `-20` | `You are in debt!` |
| `50` | `You have $50` |

<!--
An else example. Each click highlights the next line.

Line 1 checks whether balance is less than 0. Line 2, indented under the if, runs only when it is, and prints You are in debt!. Line 3 is else, lined up with the if. Line 4, indented under the else, runs only when balance is not less than 0, and prints You have $ followed by the balance.

On line 4, balance is a number, and Python cannot join a string and a number with +. str(balance) turns the number into a string first, so 'You have $' + str(50) becomes 'You have $50'.

The table shows two runs. With balance = -20, the condition is True and the output is You are in debt!. With balance = 50, the condition is False and the output is You have $50. A balance of exactly 0 is not less than 0, so it also goes to the else block and prints You have $0.
-->

---
minutes: 2
---

# elif checks mutually exclusive conditions in order

<div class="cols center">
<div>

- What if you have a **list** of mutually exclusive conditions?
- Start with `if`, use `elif` for each additional condition, and optionally end with `else` if none were met

</div>
<div>

```python {all|1|2|3|4|5|6|7|8|all}
if index == 1:
    print('First')
elif index == 2:
    print('Second')
elif index == 3:
    print('Third')
else:
    print(str(index) + "th")
```

</div>
</div>

<!--
What if you have a list of mutually exclusive conditions? You can tie all the possibilities together starting with if, then for each additional condition, you use elif to check it, and then you can optionally end with an else if none of the other conditions were met. elif is short for "else if".

Each click highlights the next line. Line 1 checks whether index is 1; if so, line 2 prints First. Line 3 is checked only if the first condition was False: if index is 2, line 4 prints Second. Line 5 is checked only if both earlier conditions were False: if index is 3, line 6 prints Third. Line 7, else, catches every other value, and line 8 prints the number followed by th, so an index of 4 prints 4th. As in the balance example, str() turns the number into a string so it can be joined to "th" with +.

Exactly one of the four print lines runs. Python checks the conditions from top to bottom and stops at the first one that is True; the remaining conditions are not even checked.
-->

---
minutes: 3
---

# Try it: Python stops at the first True condition

<ElifTracer />

<!--
This interactive traces the same chain, with a first line that sets index. The minus and plus buttons change index from 0 to 9.

Each line is marked. A condition that Python checks shows a badge: True with a check mark, or False with a cross. A condition Python never reaches is greyed out and labeled not checked. The one print line that runs is shaded with a check mark; the print lines that do not run are greyed out and crossed out. The output box shows what the program prints, and the sentence under it explains the result in words.

With index = 1, the very first condition is True, First prints, and the two elif conditions and the else are not checked at all. With index = 3, index == 1 and index == 2 are False, index == 3 is True, and Third prints. With index = 5, or 0, or any value other than 1, 2 and 3, all three conditions are False and the else block prints 5th, or 0th. That last case shows the limit of the else: it does not know English, so it gives 0th rather than something sensible, and it would also give 21th for 21.
-->

---
layout: section
minutes: 0.5
---

# Back to Monte Carlo

<!--
We return to the Monte Carlo approximation of π from last lecture, and this time we draw the darts.
-->

---
minutes: 2
---

# Recall: random gives random integers and decimals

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
Recall the random library: it lets us produce random numbers. It has two functions that will be useful to us. randint(a, b) returns a random integer n where a ≤ n ≤ b; both ends are included. random() returns a random floating-point value from the interval [0, 1): it can be 0 but is always less than 1.

To use them, import random and then call the functions qualified by random followed by a period. Line 1 imports the module. Line 2 stores a random whole number from 1 to 6 in dice, like rolling a die. Line 3 stores a random decimal between 0 and 1 in percentage. Running the code again gives different values.
-->

---
minutes: 3
---

# Darts in a quarter circle estimate π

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
We can do something called a Monte Carlo approximation of π. We "throw" darts at a 1 by 1 square, which is the upper-right corner of a circle with radius 1. We count the darts that fall inside the circle and divide by the total number of darts thrown. That fraction is an estimation of the area of one fourth of the circle, because the square has area 1 and the darts land evenly at random. A full circle of radius 1 has area π, so one fourth of it has area π/4. By multiplying the fraction by 4, we approximate π.

The interactive on the right is the same one as last lecture. The square has x and y running from 0 to 1, and the quarter circle, centered at the bottom-left corner, is shaded inside it. The buttons throw 1, 10, 100 or 1000 more darts, up to 10,000 in all, and Reset starts again with new random darts. Darts inside the quarter circle are drawn as filled indigo dots and darts outside it as orange crosses. The table counts the darts thrown, inside and outside, and shows the estimate, 4 times inside divided by darts, next to π. With a few darts the estimate jumps around; with thousands it usually lands within a few hundredths of π.

This picture is exactly what we will draw ourselves with turtle in a few slides.
-->

---
minutes: 2
---

# monteCarlo() counts the darts that land in the circle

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
Here is a function that performs the Monte Carlo approximation, the same one as last lecture. Each click highlights the next line.

Line 1 imports the random module. Line 2 defines monteCarlo, which takes the number of darts to throw. Line 3 starts the accumulator hits at 0. Line 4 repeats the body once per dart. Lines 5 and 6 pick a random x and a random y between 0 and 1: the spot where the dart lands. Line 7 checks whether the dart is in the circle: a point is inside a circle of radius 1 centered at (0, 0) when x squared plus y squared is at most 1, from the Pythagorean theorem. Line 8 counts the hit; hits += 1 is short for hits = hits + 1. Line 9 returns 4 times the fraction of darts that hit.

To draw the darts, line 7 is where the decision happens: a dart that passes the test should be drawn in one color, and a dart that fails it in another. That is a job for if-else.
-->

---
minutes: 2
---

# Turtle can draw every dart we throw

<div class="cols center">
<div>

We can use the `turtle` package to draw the darts. We need to do two things:

1. **Scale the screen** so it goes from (0, 0) up to (1, 1)
2. Draw a **blue** dot when the dart is in the circle and a **red** dot when it's not

</div>
<div>

<svg class="screen" viewBox="-20 0 390 330" role="img" aria-label="A square turtle screen with corners labeled (0, 0) at bottom left, (1, 0) at bottom right and (0, 1) at top left. A quarter circle centered at (0, 0) is drawn inside. Blue dots lie inside the quarter circle and red dots lie outside it, near the top-right corner.">
  <rect x="60" y="20" width="260" height="260" fill="#fff" stroke="#475569" stroke-width="3" />
  <path d="M60 20 A260 260 0 0 1 320 280" fill="none" stroke="#475569" stroke-width="2" stroke-dasharray="6 6" />
  <g fill="#1d4ed8">
    <circle cx="90" cy="250" r="6" /><circle cx="140" cy="200" r="6" /><circle cx="110" cy="120" r="6" />
    <circle cx="200" cy="240" r="6" /><circle cx="170" cy="150" r="6" /><circle cx="240" cy="190" r="6" />
    <circle cx="80" cy="70" r="6" /><circle cx="260" cy="260" r="6" /><circle cx="130" cy="60" r="6" />
  </g>
  <g fill="#dc2626">
    <circle cx="290" cy="50" r="6" /><circle cx="250" cy="90" r="6" /><circle cx="300" cy="130" r="6" />
    <circle cx="220" cy="45" r="6" />
  </g>
  <text x="54" y="306" text-anchor="middle" class="lab">(0, 0)</text>
  <text x="320" y="306" text-anchor="middle" class="lab">(1, 0)</text>
  <text x="16" y="30" text-anchor="middle" class="lab">(0, 1)</text>
</svg>
<p class="small key">Blue: in the circle · Red: outside</p>

</div>
</div>

<style>
.screen { width: 100%; max-width: 390px; display: block; margin: 0 auto; }
.screen .lab { font-family: var(--slidev-font-mono, monospace); font-size: 20px; fill: var(--c-ink, #0f172a); }
.key { text-align: center; margin: 4px 0 0; }
</style>

<!--
We can use the turtle package to draw the darts that we "throw" when doing the Monte Carlo approximation. We need to do two things. First, scale the screen so that it is the right size for the dots we are drawing: we want the screen to go from (0, 0) up to (1, 1), the same square the darts land in. Second, draw a blue dot when the dart is in the circle and a red dot when it is not.

The drawing on the right shows the goal. It is a square screen whose bottom-left corner is (0, 0), bottom-right corner is (1, 0), and top-left corner is (0, 1). A dashed quarter circle, centered at (0, 0) with radius 1, runs from the top-left corner to the bottom-right corner. Blue dots are scattered inside the quarter circle, and a few red dots lie outside it, in the top-right corner of the square. The next two slides show the turtle commands for each of the two steps.
-->

---
minutes: 2
---

# setworldcoordinates() sets the screen's corners

- How far do the coordinates stretch on the normal turtle screen? **Who knows?!**
- Get the screen (after `import turtle`)
- Then set minimum x, minimum y, maximum x and maximum y with `setworldcoordinates()`

```python {all|1|2|all}
screen = turtle.Screen()
screen.setworldcoordinates(0, 0, 1, 1) # (0,0) to (1,1)
```

<!--
How far do the coordinates stretch on the normal turtle screen? Who knows?! It depends on the size of the window, and (0, 0) is in the middle. With darts between 0 and 1, every dot would land in a tiny patch next to the center.

However, we can get the screen with the command on line 1, as long as we already imported turtle. turtle.Screen() returns the screen object that the turtles draw on, and we store it in the variable screen.

Then, on line 2, we can set the minimum x, minimum y, maximum x, and maximum y with the setworldcoordinates() method. The four arguments 0, 0, 1, 1 make the bottom-left corner of the window (0, 0) and the top-right corner (1, 1), so the whole window shows exactly the square the darts land in.
-->

---
minutes: 2
---

# goto(), dot() and color() draw a colored dot

<div class="cols center">
<div>

- `up()`: tail up first, so it doesn't draw lines everywhere
- `color()`: set the color before drawing a dot
- `goto()` then `dot()`: draw a dot at a location

</div>
<div>

```python {all|1|2|3|4|all}
yertle.up()
yertle.color('blue')
yertle.goto(x, y)
yertle.dot()
```

</div>
</div>

<!--
Assuming you have a turtle object named yertle, these are the methods that draw one dart. Each click highlights the next line.

Line 1: before drawing dots, put the turtle's tail up with the up() method, so that it does not draw lines everywhere as it moves from dart to dart. Line 2: before drawing a dot, you can set the color to draw by calling the color() method with a color, here 'blue'; for a dart outside the circle it would be 'red'. Line 3: to draw a dot at a location, use the goto() method to move to the point (x, y). Line 4: the dot() method then draws a filled dot where the turtle is.

With the tail up, dot() still draws: up() only stops the lines between points. Put together with monteCarlo(), the color choice is an if-else: if the dart is in the circle, the color is blue; else, it is red.
-->

---
layout: center
class: text-center
minutes: 15
---

# Work time for Assignments 1 and 2

<WorkTimer :minutes="15" />

<!--
Work time for Assignments 1 and 2. The timer counts down from 15 minutes: its Start button begins the countdown, and the plus and minus buttons adjust the time.
-->

---
minutes: 1
---

# Next time: strings

<div class="cols">
<div class="card blue">

### Next time

Strings:

- Concatenation
- Repetition
- Indexing
- Slicing
- Searching

</div>
<div class="card orange">

### Reminders

- Read Section 3.2 of the textbook

</div>
</div>

<Credit />

<!--
Upcoming. Next time is about strings: concatenation, which joins strings with +; repetition, which repeats a string with *; indexing, which picks out one character by its position; slicing, which picks out a piece of a string; and searching, which finds text inside a string.

Reminder: read Section 3.2 of the textbook.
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
