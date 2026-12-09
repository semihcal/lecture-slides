---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1800 – Functions and for Loops
info: |
  We learn to package code into functions that we can use over and over,
  and we write a function that makes a turtle draw a square. Then we use a
  for loop to repeat statements and make that function shorter.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1800</div>

# A function packages code you can <span class="hl">use over and over</span>

<p class="cover-course">Computing in Python</p>

<div class="cover-topics">
  <span>Functions</span>
  <span>Calling functions</span>
  <span>Turtle methods</span>
  <span>for loops</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <rect x="55" y="55" width="70" height="70" fill="none" stroke="#3730a3" stroke-width="5" />
    <rect x="55" y="55" width="140" height="140" fill="none" stroke="#3730a3" stroke-width="5" />
    <rect x="55" y="55" width="210" height="210" fill="none" stroke="#3730a3" stroke-width="5" />
    <g transform="translate(55 55)">
      <path d="M22 0 L-14 -15 L-7 0 L-14 15 Z" fill="#c2410c" stroke="#7c2d12" stroke-width="3" />
    </g>
  </svg>
</div>
</div>

<!--
This lecture introduces functions: how to define one, how to call one, and why they are useful. We write a function that uses a turtle to draw a square, look at one more turtle method, goto(), and then meet the for loop, which repeats statements and makes the square function shorter.

The drawing on the right shows three squares of different sizes that share their top-left corner, the kind of picture drawn by calling one square-drawing function three times. The orange arrowhead at the shared corner is the turtle.

CS2023 mapping (indicative, introductory coverage): Software Development Fundamentals (SDF), for functions, parameters and iteration.

See also: last lecture on turtle methods, and next lecture on the math module and the accumulator pattern.
-->

---
minutes: 1
---

# Last time: Python basics and Turtle

<div class="card">

What did we talk about last time?

- Python basics
  - Integers and floating-point numbers
  - Variables
  - Comments
  - Print statements
- Turtle

</div>

<!--
Last time covered Python basics: integers and floating-point numbers, variables, comments and print statements. We also met turtle, an object we can tell to move and draw with methods such as forward() and left(). Today we put turtle method calls inside functions of our own.
-->

---
layout: center
class: text-center
minutes: 1
---

# Questions?

<!--
Time for questions about last lecture's Python basics and turtle before starting on functions.
-->

---
minutes: 2
---

# A function packages code into a chunk you can use over and over

<div class="cols center">
<div>

- One of the most powerful tools in most programming languages
- Takes **zero or more arguments** that tell it to do different things

</div>
<div class="card blue">

**Different names, same idea**

- Function
- Method
- Subroutine
- Procedure

</div>
</div>

<!--
A really powerful tool in most programming languages is the ability to package up some code into a chunk that you can use over and over.

This idea has different names in different languages: function, method, subroutine and procedure all mean roughly the same thing. In Python, a function is the general name; a method is a function that belongs to an object, like forward() belongs to a turtle.

A key feature of functions is that they can take zero or more arguments. Arguments are values passed in when the function runs, and they allow you to tell the function to do different things, such as draw a small square or a big one.
-->

---
minutes: 2
---

# def defines a function: a header, then an indented body

<div class="fdef" role="img" aria-label="The general form of a function definition. The first line is: def, the function name, an opening parenthesis, arg1, comma, dots, comma, argn, a closing parenthesis and a colon. The keyword def, the parentheses, commas and the colon are required syntax. name is the function name. arg1 is the name of the first argument and argn is the name of the last argument. Below are indented lines statement1, statement2, dots, statementm, labeled code done by the function, which must be indented.">
  <div class="fdef-row">
    <span class="tok syn">def<span class="lab">Required syntax</span></span>
    <span class="tok name">name<span class="lab">Function name</span></span>
    <span class="tok syn">(</span>
    <span class="tok arg">arg1<span class="lab">Name of 1st argument</span></span>
    <span class="tok syn">, … ,</span>
    <span class="tok arg">argn<span class="lab">Name of last argument</span></span>
    <span class="tok syn">):<span class="lab">Required syntax</span></span>
  </div>
  <div class="fdef-body">
    <pre>    statement1
    statement2
    …
    statementm</pre>
    <span class="body-lab">Code done by function<br>(must be indented)</span>
  </div>
</div>

<style>
.fdef { margin-top: 18px; font-family: var(--slidev-font-mono, monospace); }
.fdef-row { display: flex; align-items: flex-start; gap: 6px; flex-wrap: nowrap; }
.tok { white-space: nowrap; display: inline-flex; flex-direction: column; align-items: center; font-size: 28px; font-weight: 700; padding: 4px 8px; border-radius: 8px; }
.tok .lab { white-space: normal; font-family: 'Lexend', sans-serif; font-size: 18px; font-weight: 400; color: var(--c-muted); margin-top: 6px; text-align: center; line-height: 1.2; max-width: 125px; }
.tok.syn { color: var(--c-ink); background: #e2e8f0; }
.tok.name { color: var(--c-accent); background: var(--c-accent-soft); border: 2px solid var(--c-accent); }
.tok.arg { color: var(--c-accent-2); background: var(--c-accent-2-soft); border: 2px solid var(--c-accent-2); }
.fdef-body { display: flex; align-items: center; gap: 24px; margin-top: 18px; }
.fdef-body pre { margin: 0; font-size: 26px; line-height: 1.35; padding: 8px 20px 8px 0; border-right: 4px solid var(--c-accent); }
.body-lab { font-family: 'Lexend', sans-serif; font-size: 20px; color: var(--c-ink); }
</style>

<!--
This is the general form of a function definition. The first line, called the header, starts with the keyword def, which is required syntax. Then comes the name of the function, in the indigo box. Then, inside parentheses and separated by commas, come the names of the arguments, in the orange boxes: arg1 is the name of the first argument and argn is the name of the last one. The header ends with a closing parenthesis and a colon, which are also required syntax.

Below the header come the statements, statement1 through statementm. They are the code done by the function, and they must be indented. The indentation is how Python knows which lines belong to the function.
-->

---
minutes: 2
---

# drawSquare() uses any turtle to draw a square of any size

<div class="cols center">
<div>

```python
def drawSquare(anyTurtle, side):
    anyTurtle.forward(side)
    anyTurtle.right(90)
    anyTurtle.forward(side)
    anyTurtle.right(90)
    anyTurtle.forward(side)
    anyTurtle.right(90)
    anyTurtle.forward(side)
    anyTurtle.right(90)
```

</div>
<div>

- Takes a **turtle** and a **side length**
- Uses the turtle to draw a square with sides of that length

</div>
</div>

<!--
The function takes a turtle and a side length, and uses the turtle to draw a square whose sides have that length.

The header says the function is named drawSquare and has two arguments: anyTurtle, the turtle to draw with, and side, the side length. The body repeats the same pair of lines four times: move forward by side, then turn right 90 degrees. Four sides with a right-angle turn after each one makes a square, and the turtle ends up where it started, pointing the same way.

The argument is called anyTurtle because the function works with whatever turtle is passed in.
-->

---
minutes: 2
---

# Calling a function tells it to run

<div class="cols center">
<div>

- Defining a function is just half the story
- `drawSquare()` expects a turtle and a number

```python
yertle = turtle.Turtle()
drawSquare(yertle, 50)
```

</div>
<div class="card orange">

The function has to be **defined before** the code that calls it.

</div>
</div>

<!--
Defining a function is just half the story. We have to call the function, meaning tell it to run, in order to use it.

In this case, the function expects a turtle and a number. The first line creates a turtle named yertle. The second line calls drawSquare with yertle and 50: inside the function, anyTurtle is yertle and side is 50, so yertle draws a square with sides of 50.

Note that the function has to be defined before the code that calls it. Python runs a file from top to bottom, so if the call comes first, Python does not know the name drawSquare yet and stops with an error.
-->

---
minutes: 2
---

# Functions let us repeat work and make code readable

<div class="cols center">
<div>

- We write functions to do something **many times**
- Lots of squares, different sizes, one function
- Meaningful names make code **readable**

</div>
<div>

```python
yertle = turtle.Turtle()
drawSquare(yertle, 50)
drawSquare(yertle, 100)
drawSquare(yertle, 150)
```

</div>
</div>

<!--
We usually write functions because we want to do something many times. For example, we can draw lots of squares with different sizes using the same function. The code calls drawSquare three times with the same turtle and side lengths 50, 100 and 150. That draws three squares that share a corner, one inside the next, like the picture on the title slide.

Functions are also good because they make code more readable, if you give them meaningful names. The line drawSquare(yertle, 100) says what it does; the eight lines inside the function do not say that by themselves.
-->

---
minutes: 2
---

# goto() joins the turtle methods we already know

| Method | Parameter(s) | Description |
| --- | --- | --- |
| `forward()` | Distance | Move forward |
| `backward()` | Distance | Move backward |
| `left()` | Angle | Turn counter-clockwise |
| `right()` | Angle | Turn clockwise |
| `up()` | None | Pick up the turtle's tail (stop drawing) |
| `down()` | None | Put down the turtle's tail (draw again) |
| `heading()` | None | Return the angle the turtle is pointing |
| `position()` | None | Return the position of the turtle |
| `goto()` | x, y | Move the turtle to (x, y) |

<style>
table { font-size: 20px; }
td, th { padding-top: 2px !important; padding-bottom: 2px !important; }
</style>

<!--
The book has a much longer list, but here are a few useful turtle methods. All of them except the last were on last lecture's list.

forward() and backward() take a distance. left() and right() take an angle in degrees; left() turns counter-clockwise and right() turns clockwise. up() and down() pick up and put down the turtle's tail, which stops and restarts drawing. heading() and position() return the angle the turtle is pointing and its position.

The new one is goto(), which takes two parameters, x and y, and moves the turtle straight to the point (x, y). If the tail is down, it draws a line along the way.
-->

---
minutes: 2
---

# A better square function also takes the center point

- Can we write a function that also draws a square but:
  - lets us specify the **center point**
  - also specifies the **side length**
- Here's the header; we'll fill in the rest:

```python
def betterSquare(anyTurtle, x, y, side):
```

<!--
Can we write a function that also draws a square, but lets us specify the center point of the square and also its side length? drawSquare always starts drawing wherever the turtle happens to be, so the square's position depends on where the turtle was.

The header gives the new function four arguments: anyTurtle, the turtle to draw with; x and y, the coordinates of the center point; and side, the side length. The body is filled in together in class.
-->

---
minutes: 2
---

# A for loop repeats its statements n times

<div class="cols center">
<div>

```python
for i in range(n):
    statement1
    statement2
    statement3
    …
```

</div>
<div>

- Often, we want to **repeat** something
- The easiest way in Python: a **for loop**

</div>
</div>

<div class="callout">All the statements in the for loop are repeated n times.</div>

<!--
Often, we want to repeat something. The easiest way to do that in Python is with a for loop.

The first line is for i in range(n), followed by a colon. The indented statements below it are the body of the loop. All the statements in the for loop are repeated n times. Just like the body of a function, the body of a loop must be indented; that is how Python knows which statements are repeated.
-->

---
minutes: 3
---

# Each time through the loop, i takes the next value from range(n)

<ForLoopDemo />

<!--
This interactive steps through a three-line program one line at a time. Line 1 is for i in range(n), with a colon. Line 2, indented, is print(i), the body of the loop. Line 3, not indented, is print('Done'), which comes after the loop.

range(n) produces the whole numbers from 0 up to, but not including, n. With n equal to 4 the values are 0, 1, 2 and 3: four values, so the body runs four times. The row of boxes on the right shows these values.

The loop works like this. At line 1, i takes the next value from range(n); the current value is outlined in orange and labeled i, and the box named i shows it. Then line 2, the body, runs with that value of i, and its output appears in the output box. Then Python goes back to line 1 for the next value; values already used are greyed out with a dashed border. When there are no values left, the loop ends and Python continues at line 3, which prints Done. For n equal to 4 the output is 0, 1, 2, 3, then Done, each on its own line; when there are more than four lines, the output box continues them in a second column.

The marker at the left of the code, an arrow on a shaded line, shows which line runs now, and the sentence under the buttons describes each step in words. Step moves one step, Run steps automatically a little more than once per second, and Reset starts over. The n minus and n plus buttons change n from 0 to 6 before the program starts. With n equal to 0, range(0) has no values, so the body never runs and the program only prints Done.

The variable i counts from 0, not from 1. In drawSquare the value of i is never used; range(4) is only there to make the body run four times.
-->

---
minutes: 2
---

# A for loop makes drawSquare() shorter

<div class="cols compare">
<div>

**Before:** 8 lines in the body

```python
def drawSquare(anyTurtle, side):
    anyTurtle.forward(side)
    anyTurtle.right(90)
    anyTurtle.forward(side)
    anyTurtle.right(90)
    anyTurtle.forward(side)
    anyTurtle.right(90)
    anyTurtle.forward(side)
    anyTurtle.right(90)
```

</div>
<div>

**After:** a for loop

```python
def drawSquare(anyTurtle, side):
    for i in range(4):
        anyTurtle.forward(side)
        anyTurtle.right(90)
```

</div>
</div>

<style>
.compare { gap: 20px; }
.compare pre, .compare code { font-size: 20px !important; }
</style>

<!--
We will use for loops for lots of things, but for now we can make the original drawSquare function shorter.

On the left is the original function: the same two lines, forward(side) and right(90), written out four times. On the right is the new version: a for loop with range(4) repeats those two lines four times. Both functions draw exactly the same square.

Notice the two levels of indentation in the new version: the for loop is indented inside the function, and the two turtle method calls are indented again inside the for loop.
-->

---
minutes: 1
---

# Practice: shorten betterSquare() with a for loop

- `betterSquare()` is a little more complicated than `drawSquare()`
- It is still possible to make it shorter using a for loop

<div class="callout">Try it out on your own time!</div>

<!--
Our betterSquare function is a little more complicated than drawSquare, but it is still possible to make it shorter using a for loop, the same way drawSquare was shortened. This is a practice exercise to try on your own time.
-->

---
layout: section
minutes: 2
---

# Assignment 1

<!--
Assignment 1.
-->

---
minutes: 1
---

# Next time: the math module and computing pi

<div class="cols">
<div class="card blue">

### Next time

- `math` module
- Accumulator pattern
- Computing pi

</div>
<div class="card orange">

### Reminders

- Read Chapter 2 of the textbook

</div>
</div>

<Credit />

<!--
Next time: the math module, the accumulator pattern, and computing pi. Reminder: read Chapter 2 of the textbook.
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
