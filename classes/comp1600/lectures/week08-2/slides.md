---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1600 – StdDraw Controls and Static Methods
info: |
  We finish StdDraw with scales, canvas size, animation, a cannon simulator
  and function plotting. Then we start writing our own static methods:
  packaging code with a name, inputs and a return value so it can be used
  over and over.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1600</div>

# Package code into a <span class="hl">method</span> and reuse it

<p class="cover-course">Introduction to Programming</p>

<div class="cover-topics">
  <span>StdDraw controls</span>
  <span>Plotting</span>
  <span>Static methods</span>
  <span>return</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <defs>
      <marker id="cover-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto">
        <path d="M0,0 L10,5 L0,10 z" fill="#c2410c" />
      </marker>
    </defs>
    <text x="40" y="70" class="cover-art-name" style="font-size: 26px">7, 3</text>
    <path d="M110 62 L 146 100" fill="none" stroke="#c2410c" stroke-width="4" marker-end="url(#cover-arrow)" />
    <rect x="100" y="104" width="140" height="100" rx="18" fill="#fff7ed" stroke="#c2410c" stroke-width="3" />
    <text x="170" y="164" text-anchor="middle" class="cover-art-obj" style="font-size: 30px">min</text>
    <path d="M190 208 L 224 252" fill="none" stroke="#c2410c" stroke-width="4" marker-end="url(#cover-arrow)" />
    <text x="236" y="284" class="cover-art-name" style="font-size: 30px">3</text>
  </svg>
</div>
</div>

<!--
This lecture has two parts after a few words on Project 3. First, back to StdDraw: controlling the drawing area with scales, canvas size, and pause, and two examples, a cannon simulator and function plotting. Second, static methods: what a method is, why methods help, how to declare one, and the difference between value-returning and void methods.

The drawing on the right shows a method as a box labeled min. The inputs 7 and 3 go in at the top, and the answer, 3, comes out at the bottom: a method takes some input and gives back an answer.

CS2023 mapping (indicative, introductory coverage): primary knowledge area is Software Development Fundamentals (SDF) for methods, parameters, return values, and decomposition; secondary is Graphics and Interactive Techniques (GIT) for StdDraw scales and animation.
-->

---
hide: true
minutes: 1
---

# By the end of today, you can do four things

<div class="card">

- **Use** StdDraw's scale, size, and animation controls <span class="tag">GIT</span>
- **Explain** why programs are broken into methods <span class="tag">SDF</span>
- **Write** a static method with parameters and a return type <span class="tag">SDF</span>
- **Distinguish** value-returning methods from void methods <span class="tag">SDF</span>

</div>

<!--
These are the four objectives for today. The tags are CS2023 knowledge area codes: GIT is Graphics and Interactive Techniques and SDF is Software Development Fundamentals.
-->

---
minutes: 2
---

# Predict first: what does this program print?

<div class="cols wide-left center">
<div>

```java
public static int twice(int n) {
    return 2 * n;
}
// in main:
int x = twice(5) + twice(1);
System.out.println(x);
```

</div>
<div>

<Quiz
  :options="['12', '7', 'Nothing: twice prints nothing']"
  :answer="0"
  explain="12. twice(5) gives back 10 and twice(1) gives back 2, so x is 10 + 2. A method's answer can be used anywhere a value can."
/>

</div>
</div>

<!--
The code defines a method named twice that takes an int n and gives back 2 times n. main then computes twice(5) + twice(1) and prints it.

The answer is 12. Each call runs the method with a different input: twice(5) gives back 10, and twice(1) gives back 2. The calls are replaced by their answers, so the line becomes x = 10 + 2.

7 adds the inputs, 5 + 1, plus one; it ignores what the method does. "Nothing" is right that twice does not print anything itself, but main prints x. Today's second part is about writing methods like this.
-->

---
minutes: 1
---

# Last time: StdDraw examples

<div class="cols center">
<div class="card blue">

### Drawing

- Random circles: a screen saver
- A chessboard with two loops

</div>
<div class="card orange">

### Controls

- Scales, canvas size, animation
- Cannons and plots

</div>
</div>

<!--
What did we talk about last time? StdDraw examples: a screen saver of random circles, a chessboard drawn with two loops, the controls for scale, size, and animation, and the start of the cannon simulator and function plotting.
-->

---
layout: center
class: text-center
minutes: 1
hide: true
---

# Questions about last time?

<!--
Time for questions about last lecture: StdDraw and its examples.
-->

---
layout: center
class: text-center
minutes: 3
hide: true
---

# Project 3

<p class="small">Questions about the project.</p>

<!--
Time for Project 3: progress, and questions about it.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# Back to StdDraw

Controlling the draw area.

<!--
Part 1 of 2. Back to StdDraw, and controlling the drawing area.
-->

---
minutes: 1.5
---

# Controls: methods for more control over the display

| Method | Use |
| --- | --- |
| `setXscale(double x0, double x1)` | Set the x scale |
| `setYscale(double y0, double y1)` | Set the y scale |
| `setPenRadius(double r)` | Set the pen radius |
| `setCanvasSize(int w, int h)` | Set canvas size |
| `clear()` | Clear canvas to white |
| `clear(Color c)` | Clear canvas to color c |
| `pause(int delay)` | Delay for delay ms |

<style>
table { font-size: 19px !important; }
td, th { padding-top: 2px !important; padding-bottom: 2px !important; }
</style>

<!--
A number of methods give us more control over the display: setXscale and setYscale set the range of x and y values shown; setPenRadius sets the thickness of lines and points; setCanvasSize sets the window size in pixels; clear erases the canvas to white or to a given color; and pause waits a number of milliseconds. All return void.
-->

---
minutes: 1.5
---

# Scales: choose the range of x and y the canvas shows

- The default scale is **[0, 1]** for both x and y
- `setXscale()` sets the **minimum and maximum x** values
- `setYscale()` sets the **minimum and maximum y** values
- Useful for **plotting functions**

```java
StdDraw.setXscale(-10, 10);   // x from -10 to 10
StdDraw.setYscale(0, 500);    // y from 0 to 500
```

<!--
The default scale of the canvas is the range 0 to 1 for both x and y. setXscale sets the minimum and maximum x values, and setYscale the minimum and maximum y values: after the two calls shown, the canvas runs from x = -10 to 10 and from y = 0 to 500. This is useful for plotting functions, whose values are rarely between 0 and 1.
-->

---
minutes: 1
---

# Canvas size: the window's size in pixels

- Changing the **scale** doesn't change the **window**, just what is shown in it
- `setCanvasSize(w, h)` sets the width and height of the window in **screen pixels**

```java
StdDraw.setCanvasSize(800, 400);
```

<!--
Note that changing the scale doesn't change the size of the window, just what is shown in it. To change the size of the window, use setCanvasSize to set the width and the height of the canvas in screen pixels. setCanvasSize should come before any drawing, because it clears the canvas.
-->

---
minutes: 2
---

# What is this `pause()` thing? Animation without flicker

```java
StdDraw.enableDoubleBuffering();
for (double x = 0; x <= 1; x += 0.01) {
    StdDraw.clear();
    StdDraw.filledCircle(x, 0.5, 0.05);
    StdDraw.show();
    StdDraw.pause(20);
}
```

<!--
The pause method lets you specify a delay in milliseconds before things are drawn on the screen, which slows down or speeds up animations. To use it right, you need to first call StdDraw.enableDoubleBuffering(). Then, whenever you want to actually show all the drawing that's been done, you call StdDraw.show(). Doing so draws everything off-screen and then shows it all at once, which is both more efficient and more attractive for animations.

In the code, each pass of the loop is one frame: clear the canvas, draw the ball a little further right, show the finished frame, and wait 20 milliseconds.
-->

---
minutes: 1
---

# Cannon simulator: can we simulate a cannon being fired?

- The user enters an initial **velocity** in m/s and an **angle** from 0° to 90°
- Each iteration takes **1/30 of a second**; initial height **20 m**
- Draw the **path** of the cannon ball
- Set the x and y scales to both be **[0, 100]**

<!--
Can we simulate a cannon being fired? The user enters an initial velocity in metres per second and an angle between 0 and 90 degrees. Each iteration takes 1/30 of a second, and the cannon starts 20 m up. We draw the path of the cannon ball as it flies through the air, with both scales set to 0 to 100.
-->

---
minutes: 2.5
---

# Try it: the cannon ball, 1/30 of a second at a time

<ProjectileDemo />

<!--
The interactive runs the simulation. The velocity is split into vx = v cos(angle) and vy = v sin(angle). Each step of 1/30 of a second adds vx times dt to x, subtracts 9.8 times dt from vy because of gravity, and adds vy times dt to y, then draws a point; it stops when y drops below 0. The sliders set the velocity and the angle, and the sentence underneath gives the flight time, the highest point, and where the ball lands. At 25 m/s and 45 degrees, it peaks near 36 m and lands near 79 m.
-->

---
minutes: 1
---

# Plotting functions: sample many points, then draw them

- Smooth curves are **hard**: instead, pick **a whole bunch of x** points
- Compute the function's value at each one
- Draw **dots**, or connect them with **lines**
- Let's draw **cubic polynomials**

<!--
Plotting functions is really useful, and getting smooth curves is hard. Instead, we just pick a whole bunch of x points and figure out the function value at each. We can just draw dots to plot those values, or connect them with lines for a more connected look. Let's write some code to draw cubic polynomials.
-->

---
minutes: 1
---

# Function plotting algorithm

1. Ask for the coefficients: a**x³** + b**x²** + c**x** + d
2. Ask for an **x range**
3. Find the **minimum and maximum y** values hit
4. **Rescale** the drawing area to show everything
5. **Plot** the function

<!--
The function plotting algorithm: ask the user for the coefficients of the four terms, a x cubed plus b x squared plus c x plus d; ask for an x range; run through the function and find the minimum and maximum y values hit; rescale the drawing area to show everything; and plot the function.
-->

---
minutes: 2.5
---

# Try it: plot a cubic

<PlotDemo />

<!--
The interactive follows the algorithm: the buttons set the four coefficients, the sliders set the x range and the number of points, and the checkbox chooses dots or connected lines. The y range found and the matching setYscale call are shown underneath, and the plot is rescaled to fit. It starts with x cubed minus 4x from -3 to 3, which crosses zero at -2, 0, and 2.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# Static methods

Packaging code to use over and over.

<!--
Part 2 of 2. Static methods.
-->

---
minutes: 2
---

# M.E.T.H.O.D. man: main can't do everything

- All our code so far has been inside **main()**
- In a big program, main gets **really long** and hard to read
- Sometimes you need to do **similar things several times**:
  - Read input and check that it falls within certain values
  - Draw a green hexagon at several different locations
  - Find the square root of several different numbers

<!--
We have written lots of code so far, and it has all been inside of the main method. What about a big program? The main method is going to get really long and hard to read: thousands of lines in one place.

Sometimes you need to do similar things several times: read some input and check that it falls within certain values, draw a green hexagon at several different locations, or find the square root of several different numbers. Copying the same lines each time makes the program longer, and every copy must be fixed when a bug is found.
-->

---
minutes: 1.5
---

# The idea of a method: packaged code with inputs and an answer

- A method packages up some code to **run over and over**
- It usually takes some **input** (numbers, Strings) so it can be customized
- It often gives back an **answer** (like a square root)
- Called **functions** in some other languages

<!--
Methods allow you to package up some code to run over and over. Methods usually take some input, like numbers or Strings, so that they can be customized: the same method draws a hexagon wherever it is told to. Methods often give back an answer, like the square root of a number. They are also called functions in some other languages, and procedures or subroutines in others. Math.sqrt and System.out.println are methods someone else wrote; today we write our own.
-->

---
minutes: 2
---

# Advantages of methods: modular, reusable, readable

<div class="cols3">
<div class="card blue">

### Modular

Break a program into separate **tasks**; each could go to a different programmer

</div>
<div class="card orange">

### Reusable

Use code over and over, even from other programs, like `Math.sqrt()`: **less duplication**

</div>
<div class="card">

### Readable

Each method does a **few, clear** tasks

</div>
</div>

<style>
.cols3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
</style>

<!--
The advantages of methods. More modular programming: break a program into separate tasks, and each task could be assigned to a different programmer. Code reusability: use code over and over, even from other programs, like Math.sqrt(), with less code duplication. Improved readability: each method can do a few, clear tasks, and a good method name says what it does, so main reads like a list of steps.
-->

---
minutes: 2.5
---

# Anatomy of a static method

<div class="msig"><span class="m1">public static</span> <span class="m2">type</span> <span class="m3">name</span>(<span class="m4">type arg1</span>, …, <span class="m4">type argn</span>) {<br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="m5">statement1; … statementm;</span><br>
}</div>

<div class="mlab">
<div><span class="m1">public static</span> required syntax</div>
<div><span class="m2">type</span> type of the answer</div>
<div><span class="m3">name</span> name of the method</div>
<div><span class="m4">type arg</span> type and name of each argument</div>
<div><span class="m5">statements</span> code done by the method</div>
</div>

<style>
.msig { font-family: var(--slidev-font-mono, monospace); font-size: 19px; font-weight: 700; line-height: 1.9; margin-bottom: 14px; }
.m1, .m2, .m3, .m4, .m5 { padding: 1px 6px; border-radius: 6px; border: 3px solid; }
.m1 { border-color: #94a3b8; color: #475569; }
.m2 { border-color: var(--c-accent-2); color: var(--c-accent-2); }
.m3 { border-color: var(--c-accent); color: var(--c-accent); }
.m4 { border-color: #7c3aed; color: #7c3aed; }
.m5 { border-color: #15803d; color: #15803d; border-style: dashed; }
.mlab { display: grid; grid-template-columns: 1fr 1fr; gap: 8px 18px; font-size: 20px; }
.mlab span { font-family: var(--slidev-font-mono, monospace); font-size: 18px; font-weight: 700; margin-right: 8px; border-width: 2px; }
</style>

<!--
The anatomy of a static method, with each part boxed in its own color. public static, in gray, is required syntax for now. Then the type of the answer, in orange: int, double, String, or void for a method that gives back no answer. Then the name of the method, in indigo. In parentheses, the type and name of the first argument, through the type and name of the last argument, in purple, separated by commas; a method may have no arguments, but the parentheses are still needed. Then, in braces, dashed in green, the code done by the method: statement1 to statementm.

Methods are written inside the class, but outside main, alongside it. The arguments in the declaration are also called parameters: they are variables that receive the values passed in each call.
-->

---
minutes: 2
---

# Simple method example: given two integers, find the smaller

```java {1|2-4|5-7|all}
public static int min(int a, int b) {
    if (a < b) {
        return a;
    }
    else {
        return b;
    }
}
```

<!--
Given two integers, find the smaller. The first line declares a method named min that takes two ints, a and b, and gives back an int. Inside, if a is less than b, it returns a; otherwise it returns b. Every path through the method ends in a return with an int, which the compiler checks: a method declared to give back an int must always give back an int. When a equals b, the else branch returns b, which is the same number.
-->

---
minutes: 3
---

# Try it: follow a call to min

<CallDemo />

<!--
The interactive follows one call, int small = min(x, y), step by step. The buttons set x and y. The left box is main and the right box is min; the box that is running is highlighted. Step 1: the call jumps into min, and the values of x and y are copied into a and b. Step 2: the condition a < b is checked, and the matching return runs. Step 3: return hands the answer back to main, min ends, and its variables a and b are gone; main stores the answer in small.

a and b are copies: if min changed a, x in main would not change. And a and b only exist while min is running.
-->

---
minutes: 1.5
---

# Why static? For now, every method is static

- **static** methods are not connected to a particular **object**
- They perform some **simple task**
- We focus on static methods for the next week or so
- For now, every method definition includes **static**

<!--
Why static? static methods are methods that are not connected to a particular object. They are supposed to perform some simple task, given their inputs, like Math.sqrt: no Math object is needed to call it. Methods that belong to an object, like word.length() on a String, are not static; those come later. We are going to focus on static methods for the next week or so. For now, just take it as a given that the definition of every method will include the static keyword.
-->

---
minutes: 1.5
---

# Value-returning methods give an answer

- Methods come in two types: **value-returning** and **void**
- A value-returning method gives an **answer**:

```java
int small = min(x, y);
```

<div class="callout">The call is replaced by its answer, so it can go anywhere a value can.</div>

<!--
It is possible to divide methods into two types: value-returning methods and void methods. Value-returning methods give an answer: int small = min(x, y) calls min and stores its answer in small. The call can be used anywhere a value of its type can: in arithmetic, in a condition, as the argument to another method, as in min(min(a, b), c) for the smallest of three numbers.
-->

---
minutes: 2
---

# Void methods do something but give back no answer

```java
public static void help(int times) {
    for (int i = 0; i < times; ++i) {
        System.out.println("Help!");
    }
}
```

- Declared with **void** as the return type
- Saving their "answer" is a **compile error**: `int x = help(3);` ✗

<!--
Void methods are declared with void as their return type. Void methods do something, but give back no answer. help takes an int, times, and prints "Help!" that many times: help(3) prints it three times. It needs no return statement.

If you try to save the value they give back, there will be a compiler error: int x = help(3) does not compile, because help gives back nothing. A void method is called as a statement on its own line: help(3);. System.out.println is a void method too.
-->

---
minutes: 2
---

# return statements stop the method and hand back the answer

- Code in a method executes **line by line**, with ifs and loops allowed
- A method stops and **jumps back** to wherever it was called when it hits a **return**
- The value after `return` is **given back to the caller**

```java
public static int firstEven(int a, int b) {
    if (a % 2 == 0) return a;   // leaves here if a is even
    return b;                   // only reached if a is odd
}
```

<!--
Like most code in Java, the code inside of a method executes line by line. Of course, you are allowed to put if statements and loops inside methods. You can also put in return statements. A method will stop executing and jump back to wherever it was called from when it hits a return. The return statement is where you put the value that will be given back to the caller.

The example returns a if a is even. When that return runs, the method ends immediately, so the second line is never reached; it only runs when a is odd. (This example is added to show that a return ends the method.) A void method can use return; with no value, to stop early.
-->

---
layout: center
class: text-center
minutes: 5
---

# Quiz

<!--
Time for the in-class quiz, on StdDraw and static methods.
-->

---
hide: true
minutes: 2
---

# Five things to remember from today

- `setXscale`/`setYscale` change the units; `setCanvasSize` the window
- Animation: double buffering, then clear, draw, `show`, `pause`
- A method packages code with **inputs** and maybe an **answer**
- `public static type name(type arg, …) { … }`
- Value-returning methods `return` an answer; **void** methods don't

<!--
Summary. One: setXscale and setYscale change the units of the canvas, while setCanvasSize changes the window. Two: animate with double buffering, then clear, draw, show, and pause for each frame. Three: a method packages code with inputs and, often, an answer. Four: a static method is declared as public static, the type of the answer, the name, and the arguments in parentheses. Five: value-returning methods give back an answer with return; void methods give back nothing.
-->

---
hide: true
minutes: 0
---

# How this lecture connects to CS2023

<div class="card small" style="color: var(--c-ink)">

- **Primary area:** Software Development Fundamentals (SDF)
- **Related area:** Graphics and Interactive Techniques (GIT)
- **Competency:** decompose a program into static methods with parameters and return values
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

# Next time: more on methods

<div class="cols">
<div class="card blue">

### Next time

- More on methods

</div>
<div class="card orange">

### Reminders

- Keep reading Chapter 8
- Check out **codingbat.com**
- Keep working on **Project 3**

</div>
</div>

<Credit />

<!--
Next time: more on methods. Reminders: keep reading Chapter 8 of the textbook, check out codingbat.com for short practice problems on writing methods, and keep working on Project 3.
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
