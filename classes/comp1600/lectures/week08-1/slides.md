---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1600 – StdDraw Examples
info: |
  We review StdDraw's lines, shapes and colors, then take control of the
  drawing area with scales, canvas size, clearing and animation. We put it
  to work: random circles, a chessboard, a cannon simulator, and plotting
  cubic functions.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1600</div>

# Loops plus StdDraw <span class="hl">make pictures</span>

<p class="cover-course">Introduction to Programming</p>

<div class="cover-topics">
  <span>Random circles</span>
  <span>Scales</span>
  <span>Chessboard</span>
  <span>Plotting</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <rect x="20" y="20" width="280" height="280" fill="#ffffff" stroke="#94a3b8" stroke-width="3" />
    <g>
      <rect x="20" y="230" width="70" height="70" fill="#0f172a" /><rect x="160" y="230" width="70" height="70" fill="#0f172a" />
      <rect x="90" y="160" width="70" height="70" fill="#0f172a" /><rect x="230" y="160" width="70" height="70" fill="#0f172a" />
    </g>
    <path d="M30 150 C 90 30, 170 10, 290 120" fill="none" stroke="#c2410c" stroke-width="4" stroke-dasharray="2 8" stroke-linecap="round" />
    <circle cx="230" cy="70" r="20" fill="#3730a3" />
    <circle cx="80" cy="70" r="12" fill="#ff00ff" />
  </svg>
</div>
</div>

<!--
This lecture has three parts after a few words on Project 3. First, a review of StdDraw: the canvas, lines and points, shapes, and colors, with a screen saver that draws 100 random circles. Second, controlling the drawing area: scales, canvas size, clearing, pen radius, and pausing for animation. Third, examples: a chessboard, a cannon simulator, and plotting functions.

The drawing on the right is a StdDraw canvas with part of a chessboard in its lower half, a dotted orange arc like the path of a cannon ball, and two filled circles, one indigo and one magenta.

CS2023 mapping (indicative, introductory coverage): primary knowledge area is Software Development Fundamentals (SDF) for loops and using a library; secondary is Graphics and Interactive Techniques (GIT) for coordinate systems, animation, and plotting.
-->

---
hide: true
minutes: 1
---

# By the end of today, you can do four things

<div class="card">

- **Draw** random shapes in random colors with a loop and a switch <span class="tag">SDF</span>
- **Change** the scale and size of the drawing area <span class="tag">GIT</span>
- **Animate** with `pause`, `show`, and double buffering <span class="tag">GIT</span>
- **Plot** a function by sampling points <span class="tag">GIT</span>

</div>

<!--
These are the four objectives for today. The tags are CS2023 knowledge area codes: SDF is Software Development Fundamentals and GIT is Graphics and Interactive Techniques.
-->

---
minutes: 2
---

# Predict first: where does this circle appear?

<div class="cols wide-left center">
<div>

```java
StdDraw.setXscale(0, 100);
StdDraw.setYscale(0, 100);
StdDraw.filledCircle(50, 90, 5);
```

<p class="small">Decide with a neighbor, then click.</p>

</div>
<div>

<Quiz
  :options="['Off the canvas', 'Top middle', 'Bottom middle']"
  :answer="1"
  explain="Top middle. After setXscale(0, 100) and setYscale(0, 100), the canvas runs from 0 to 100, so (50, 90) is halfway across and near the top."
/>

</div>
</div>

<!--
The code changes the scale of the canvas so that x and y both run from 0 to 100, then draws a filled circle at (50, 90) with radius 5.

The answer is the top middle. After the scale change, 50 is halfway across and 90 is near the top, because y still grows upwards. The circle has radius 5 in the new units, one twentieth of the width.

"Off the canvas" is what would happen without the setXscale and setYscale calls: the default canvas only goes from 0 to 1, and 50 and 90 are far outside it. Scales are today's Part 2.
-->

---
minutes: 1
---

# Last time: we started StdDraw

<div class="cols center">
<div class="card blue">

### The canvas

- Like Quadrant I: (0,0) bottom left, (1,1) top right

</div>
<div class="card orange">

### Drawing

- `line`, `point`, `circle`, `square`, `setPenColor`

</div>
</div>

<!--
What did we talk about last time? We started StdDraw: the canvas, which works like Quadrant I of a graph, from (0,0) at the bottom left to (1,1) at the top right; and drawing lines, points, circles, and squares in color.
-->

---
layout: center
class: text-center
minutes: 1
---

# Questions about last time?

<!--
Time for questions about last lecture: swapping, shuffling, and StdDraw.
-->

---
layout: center
class: text-center
minutes: 3
---

# Project 3

<p class="small">Questions about the project.</p>

<!--
Time for Project 3: what it asks for, and questions about it.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# StdDraw review

The canvas, lines, shapes, and colors.

<!--
Part 1 of 3. A review of StdDraw, ending with a screen saver.
-->

---
minutes: 1
---

# StdDraw: a library for drawing on the screen

- Developed by **Robert Sedgewick** and **Kevin Wayne**
- Draw **points, lines, and polygons** in various colors
- **Clear**, **resize**, and even **save** the drawing
- Not standard Java, but a nice tool for graphics

<!--
StdDraw is a library of Java code developed by Robert Sedgewick and Kevin Wayne. It allows you to draw output on the screen easily: points, lines, and polygons in various colors. You can clear and resize the drawing area and even save the results. StdDraw is not standard Java that everyone uses, but it's a nice tool for graphics.
-->

---
minutes: 1.5
---

# Lines and points on a canvas like Quadrant I

<div class="cols center">
<div>

| Method | Use |
| --- | --- |
| `line(x0, y0, x1, y1)` | Line from (x0, y0) to (x1, y1) |
| `point(x, y)` | Point at (x, y) |

</div>
<div>
<svg viewBox="0 0 300 260" class="q1" role="img" aria-label="A square canvas with corners labeled (0,0) bottom left, (1,0) bottom right, (0,1) top left, and (1,1) top right.">
  <rect x="60" y="20" width="200" height="200" class="q1-sq" />
  <text x="54" y="244" class="q1-t" text-anchor="end">(0,0)</text>
  <text x="266" y="244" class="q1-t">(1,0)</text>
  <text x="54" y="24" class="q1-t" text-anchor="end">(0,1)</text>
  <text x="266" y="24" class="q1-t">(1,1)</text>
</svg>
</div>
</div>

<style>
.q1 { width: 100%; max-height: 270px; }
.q1-sq { fill: #fff; stroke: var(--c-accent); stroke-width: 3; }
.q1-t { font-family: var(--slidev-font-mono, monospace); font-size: 18px; font-weight: 700; fill: var(--c-ink); }
</style>

<!--
The simplest things you can draw with StdDraw are lines and points. The canvas is drawn like Quadrant I of a Cartesian plane: the diagram shows (0,0) at the bottom left, (1,0) at the bottom right, (0,1) at the top left, and (1,1) at the top right. line draws a line from (x0, y0) to (x1, y1), and point draws a point at (x, y); all the coordinates are doubles, and all these methods return void.
-->

---
minutes: 1.5
---

# Shape methods: circles, squares, and pen color

| Method | Use |
| --- | --- |
| `circle(x, y, r)` | Circle centered at (x, y) with radius r |
| `filledCircle(x, y, r)` | Filled circle centered at (x, y) with radius r |
| `square(x, y, r)` | Square centered at (x, y) with edges 2r |
| `filledSquare(x, y, r)` | Filled square centered at (x, y) with edges 2r |
| `setPenColor(Color c)` | Start drawing with color c |

<!--
The shape methods: circle and filledCircle draw a circle, outlined or filled, centered at (x, y) with radius r. square and filledSquare draw a square centered at (x, y) with edges 2r long, so r is half the side. setPenColor changes the color used for everything drawn after it.
-->

---
minutes: 1
---

# Colors: 13 presets, such as `StdDraw.MAGENTA`

<div class="swatches" role="list" aria-label="The 13 StdDraw preset colors">
  <div class="sw"><span class="chip" style="background: #000000"></span><code>BLACK</code></div>
  <div class="sw"><span class="chip" style="background: #0000ff"></span><code>BLUE</code></div>
  <div class="sw"><span class="chip" style="background: #00ffff"></span><code>CYAN</code></div>
  <div class="sw"><span class="chip" style="background: #404040"></span><code>DARK_GRAY</code></div>
  <div class="sw"><span class="chip" style="background: #808080"></span><code>GRAY</code></div>
  <div class="sw"><span class="chip" style="background: #00ff00"></span><code>GREEN</code></div>
  <div class="sw"><span class="chip" style="background: #c0c0c0"></span><code>LIGHT_GRAY</code></div>
  <div class="sw"><span class="chip" style="background: #ff00ff"></span><code>MAGENTA</code></div>
  <div class="sw"><span class="chip" style="background: #ffc800"></span><code>ORANGE</code></div>
  <div class="sw"><span class="chip" style="background: #ffafaf"></span><code>PINK</code></div>
  <div class="sw"><span class="chip" style="background: #ff0000"></span><code>RED</code></div>
  <div class="sw"><span class="chip" style="background: #ffffff"></span><code>WHITE</code></div>
  <div class="sw"><span class="chip" style="background: #ffff00"></span><code>YELLOW</code></div>
</div>

<p class="small">Eventually you will define your own colors; for now there are 13 presets.</p>

<style>
.swatches { display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px 14px; margin-bottom: 14px; }
.sw { display: flex; align-items: center; gap: 10px; }
.chip { width: 34px; height: 34px; flex: none; border-radius: 8px; border: 2px solid #94a3b8; }
.sw code { font-size: 18px !important; }
</style>

<!--
Eventually you will be able to define your own colors. For now you are limited to 13 presets, each shown with a square of its actual color: black, blue, cyan, dark gray, gray, green, light gray, magenta, orange, pink, red, white, and yellow. For example, to make something magenta, you would use the value StdDraw.MAGENTA.
-->

---
minutes: 3
---

# Screen saver? 100 circles, random places, sizes, and colors

```java {1|2-4|5-11|12}
for (int i = 0; i < 100; ++i) {
    double x = Math.random();
    double y = Math.random();
    double r = 0.02 + Math.random() * 0.08;
    switch ((int)(Math.random() * 13)) {
        case 0 -> StdDraw.setPenColor(StdDraw.BLACK);
        case 1 -> StdDraw.setPenColor(StdDraw.BLUE);
        // … cases 2 to 11 …
        case 12 -> StdDraw.setPenColor(StdDraw.YELLOW);
    }
    StdDraw.filledCircle(x, y, r);
}
```

<style>
.slidev-layout .slidev-code { font-size: 18px !important; line-height: 1.35 !important; }
</style>

<!--
Let's write some code for making 100 circles at random locations with random sizes and random colors. (The original slide describes the plan; this is one way to write it.)

Location is easy: Math.random() gives x and y between 0 and 1, which is the whole canvas. Size is easy: we just decide on the range of sizes we want and do some math. Here the radius should be between 0.02 and 0.1, so 0.02 plus Math.random() times 0.08, because 0.08 is the width of that range.

Color is more painful: we need a switch statement with 13 choices. (int)(Math.random() * 13) is a random whole number from 0 to 12, and each case sets one preset color; the slide shows the first two and the last, and the other ten follow the same pattern. Then the filled circle is drawn in that color.
-->

---
minutes: 2
---

# Try it: run the screen saver

<ScreenSaverDemo />

<!--
The interactive draws the result: 100 filled circles at random positions, with random radii from 0.02 to 0.1 and random preset colors. Each press of the button draws 100 new ones. The note under it gives the call that drew the first circle, with its exact numbers and color. Some circles are white: they are drawn too, but on a white background they only show where they cover another circle.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# Controlling the draw area

Scales, size, and animation.

<!--
Part 2 of 3. Methods that control the drawing area.
-->

---
minutes: 2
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
A number of methods give us more control over the display. setXscale and setYscale set the smallest and largest x and y values on the canvas. setPenRadius sets how thick lines and points are drawn; the default is 0.002. setCanvasSize sets the window size in pixels. clear erases the canvas to white, or to a given color. pause waits for the given number of milliseconds. All of them return void.
-->

---
minutes: 2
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
As you have seen, the default scale of the canvas is the range 0 to 1 for both x and y. We can use the setXscale method to set the minimum and maximum x values, and the setYscale method to set the minimum and maximum y values. After the two calls shown, the left edge is x = -10, the right edge is x = 10, the bottom is y = 0, and the top is y = 500, so the program can draw in whatever units make sense for its data. This is useful for plotting functions. The two scales do not have to match.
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
Note that changing the scale doesn't change the size of the window, just what is shown in it: the same window can show 0 to 1 or 0 to 1,000. If you want to change the size of the window, use the setCanvasSize method to set the width and the height of the canvas in screen pixels, as in setCanvasSize(800, 400) for a window twice as wide as it is tall. setCanvasSize should be called before drawing anything, because it clears the canvas.
-->

---
minutes: 2.5
---

# What is this `pause()` thing? Animation without flicker

```java {1|3|4-5|6|7}
StdDraw.enableDoubleBuffering();
for (double x = 0; x <= 1; x += 0.01) {
    StdDraw.clear();
    StdDraw.filledCircle(x, 0.5, 0.05);
    // …draw everything else in this frame…
    StdDraw.show();
    StdDraw.pause(20);
}
```

<!--
The pause method lets you specify a delay in milliseconds before things are drawn on the screen. You can use it to slow down or speed up animations. To use it right, you need to first call StdDraw.enableDoubleBuffering(). Then, whenever you want to actually show all the drawing that's been done, you call StdDraw.show(). Doing so draws everything off-screen and then shows it all at once, which is both more efficient and more attractive for animations.

The code animates a ball moving across the canvas. After enabling double buffering, each pass of the loop is one frame: clear the canvas, draw the ball at its new x, draw anything else, then show() puts the finished frame on the screen all at once, and pause(20) waits 20 milliseconds, giving about 50 frames per second. Without double buffering, the viewer would see the canvas being cleared and redrawn, which flickers. (The original slide describes these steps; the loop is an example.)
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# StdDraw examples

A chessboard, a cannon, and plots.

<!--
Part 3 of 3. Three larger examples.
-->

---
minutes: 2
---

# What about a chessboard? Hint: we need two loops

```java {1-2|3-4|5-8}
StdDraw.setXscale(0, 8);
StdDraw.setYscale(0, 8);
for (int row = 0; row < 8; ++row)
    for (int col = 0; col < 8; ++col) {
        if ((row + col) % 2 == 0) StdDraw.setPenColor(StdDraw.BLACK);
        else StdDraw.setPenColor(StdDraw.WHITE);
        StdDraw.filledSquare(col + 0.5, row + 0.5, 0.5);
    }
```

<style>
.slidev-layout .slidev-code { font-size: 19px !important; }
</style>

<!--
We want to make a pattern of black and white squares on the screen. Hint: we need two loops. (The original slide gives the problem; this is one solution.)

The first two lines set both scales to 0 to 8, so each square is exactly 1 unit wide. The outer loop goes through the 8 rows and the inner loop through the 8 columns of each row: 64 squares in all. A square is black when row + col is even, and white when it is odd; that is what makes the colors alternate along both rows and columns. Each square is drawn centered at (col + 0.5, row + 0.5) with half-side 0.5, so it fills the cell from col to col + 1 and row to row + 1.
-->

---
minutes: 2.5
---

# Try it: watch the nested loops draw the board

<ChessDemo />

<!--
The interactive draws the board the way the nested loops do. The slider sets the size, n by n, from 2 to 10. Clear empties the board; Step draws one square at a time in loop order, outlining the last one drawn; and the message shows that square's row and column, the value of (row + col) % 2, and so whether it is black or white. The first row is drawn left to right along the bottom, then the next row above it, because row 0 is at the bottom of a StdDraw canvas.
-->

---
minutes: 1.5
---

# Cannon simulator: can we simulate a cannon being fired?

- The user enters an initial **velocity** in m/s and an **angle** from 0° to 90°
- Each iteration takes **1/30 of a second**
- Initial height: **20 m**
- Draw the **path** of the cannon ball through the air
- Set the x and y scales to both be **[0, 100]**

<!--
Can we simulate a cannon being fired? Let the user enter an initial velocity in metres per second, and an angle between 0 and 90 degrees. Assume each iteration of the loop takes 1/30 of a second and that the cannon starts at a height of 20 m. We draw the path of the cannon ball as it flies through the air, with the x and y scales both set to 0 to 100, so the units on the canvas are metres.
-->

---
minutes: 3
---

# Try it: the cannon ball, 1/30 of a second at a time

<ProjectileDemo />

<!--
The interactive runs the simulation. Before the loop, the velocity is split into its horizontal part, vx = v times the cosine of the angle, and its vertical part, vy = v times the sine, as in Week 2's cannon example. Then each step of 1/30 of a second does three things, shown in the code box: x grows by vx times dt; gravity reduces vy by 9.8 times dt; and y changes by vy times dt. A point is drawn at each new position, until y drops below 0, when the ball hits the ground.

The sliders set the velocity, from 5 to 40 m/s, and the angle. The sentence underneath gives the number of steps and seconds, the highest point, and where the ball lands. With 25 m/s at 45 degrees, the ball rises to about 36 m and lands about 80 m away. The dots spread out where the ball moves fastest. Moving step by step in small time slices like this is called simulation, and the same idea runs physics in games.
-->

---
minutes: 1.5
---

# Plotting functions: sample many points, then draw them

- Plotting functions is really useful, but smooth curves are **hard**
- Instead, pick **a whole bunch of x** points and compute the function's value at each
  - Draw **dots** to plot those values
  - Or connect them with **lines** for a more connected look
- Let's draw **cubic polynomials**

<!--
Plotting functions is really useful, and getting smooth curves is hard. Instead, we just pick a whole bunch of x points and figure out the function value at each. We can just draw dots to plot those values, or connect neighboring dots with lines for a more connected look. With enough points, the lines are short enough that the result looks smooth. Let's write some code to draw cubic polynomials.
-->

---
minutes: 1.5
---

# Function plotting algorithm

1. Ask the user for the coefficients of the four terms: a**x³** + b**x²** + c**x** + d
2. Ask the user for an **x range**
3. Run through the function and find the **minimum and maximum y** values hit
4. **Rescale** the drawing area to show everything
5. **Plot** the function

<!--
The function plotting algorithm. One: ask the user for the coefficients of the four terms, a x cubed plus b x squared plus c x plus d. Two: ask the user for an x range. Three: run through the function, computing y at many x values, and find the minimum and maximum y values hit. Four: rescale the drawing area, with setXscale for the x range and setYscale for the y range found, to show everything. Five: plot the function, going through the x values again and drawing points or lines.

Step three needs a loop before any drawing happens, just as the variance needed the average first; step five loops over the same x values again.
-->

---
minutes: 3
---

# Try it: plot a cubic

<PlotDemo />

<!--
The interactive follows the algorithm. The plus and minus buttons set the four coefficients, the sliders set the x range and the number of points, and the checkbox chooses between dots alone and dots joined by lines. The line underneath gives the smallest and largest y values found, and the setYscale call that would fit them; the canvas is rescaled to match, so the whole curve always fills it.

It starts with x cubed minus 4x, from -3 to 3, which rises, dips, and rises again, crossing zero at -2, 0, and 2. With only 5 points, the lines are visibly straight segments; with 50 or more, the curve looks smooth.
-->

---
hide: true
minutes: 2
---

# Five things to remember from today

- Random location and size: `Math.random()`; random color: a **switch** on 0 to 12
- `setXscale` and `setYscale` change the **units**, not the window size
- `setCanvasSize` changes the **window** in pixels
- Animation: `enableDoubleBuffering()`, then each frame `clear`, draw, `show`, `pause`
- Plot a function by **sampling** points, finding the y range, and rescaling

<!--
Summary. One: Math.random() gives random locations and sizes, and a switch on a random number from 0 to 12 picks a random preset color. Two: setXscale and setYscale change the units of the canvas, not the window size. Three: setCanvasSize changes the window size in pixels. Four: for animation, enable double buffering, then for each frame clear, draw, show, and pause. Five: plot a function by sampling many points, finding the range of y values, and rescaling to fit.
-->

---
hide: true
minutes: 0
---

# How this lecture connects to CS2023

<div class="card small" style="color: var(--c-ink)">

- **Primary area:** Software Development Fundamentals (SDF)
- **Related area:** Graphics and Interactive Techniques (GIT)
- **Competency:** use loops with a graphics library for patterns, simulation, and plotting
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

# Next time: finish StdDraw examples, then static methods

<div class="cols">
<div class="card blue">

### Next time

- Finish StdDraw examples
- **Static methods**

</div>
<div class="card orange">

### Reminders

- Keep reading Chapter 8

</div>
</div>

<Credit />

<!--
Next time: finishing the StdDraw examples, and static methods. Reminder: keep reading Chapter 8 of the textbook.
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
