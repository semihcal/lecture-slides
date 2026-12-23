---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1800 – The Sierpinski Triangle
info: |
  We review what makes recursion useful and then draw a famous recursive
  shape, the Sierpinski triangle: a triangle made of three smaller copies of
  itself. Along the way we write drawTriangle() and mid(), and see how to make
  big turtle drawings appear quickly.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1800</div>

# A triangle made of <span class="hl">three smaller triangles</span>

<p class="cover-course">Computing in Python</p>

<div class="cover-topics">
  <span>Recursion</span>
  <span>drawTriangle()</span>
  <span>mid()</span>
  <span>sierpinski()</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="-150 -150 300 315">
      <polygon points="-135.0,150.0 -101.2,150.0 -118.1,114.4" fill="none" stroke="#3730a3" stroke-width="2" />
      <polygon points="-67.5,150.0 -84.4,114.4 -101.2,150.0" fill="none" stroke="#3730a3" stroke-width="2" />
      <polygon points="-101.2,78.8 -118.1,114.4 -84.4,114.4" fill="none" stroke="#3730a3" stroke-width="2" />
      <polygon points="0.0,150.0 -16.9,114.4 -33.8,150.0" fill="none" stroke="#3730a3" stroke-width="2" />
      <polygon points="-33.8,78.8 -50.6,114.4 -16.9,114.4" fill="none" stroke="#3730a3" stroke-width="2" />
      <polygon points="-67.5,150.0 -33.8,150.0 -50.6,114.4" fill="none" stroke="#3730a3" stroke-width="2" />
      <polygon points="-67.5,7.5 -84.4,43.1 -50.6,43.1" fill="none" stroke="#3730a3" stroke-width="2" />
      <polygon points="-101.2,78.8 -67.5,78.8 -84.4,43.1" fill="none" stroke="#3730a3" stroke-width="2" />
      <polygon points="-33.8,78.8 -50.6,43.1 -67.5,78.8" fill="none" stroke="#3730a3" stroke-width="2" />
      <polygon points="135.0,150.0 118.1,114.4 101.2,150.0" fill="none" stroke="#c2410c" stroke-width="2" />
      <polygon points="101.2,78.8 84.4,114.4 118.1,114.4" fill="none" stroke="#c2410c" stroke-width="2" />
      <polygon points="67.5,150.0 101.2,150.0 84.4,114.4" fill="none" stroke="#c2410c" stroke-width="2" />
      <polygon points="67.5,7.5 50.6,43.1 84.4,43.1" fill="none" stroke="#c2410c" stroke-width="2" />
      <polygon points="33.8,78.8 67.5,78.8 50.6,43.1" fill="none" stroke="#c2410c" stroke-width="2" />
      <polygon points="101.2,78.8 84.4,43.1 67.5,78.8" fill="none" stroke="#c2410c" stroke-width="2" />
      <polygon points="0.0,150.0 33.8,150.0 16.9,114.4" fill="none" stroke="#c2410c" stroke-width="2" />
      <polygon points="67.5,150.0 50.6,114.4 33.8,150.0" fill="none" stroke="#c2410c" stroke-width="2" />
      <polygon points="33.8,78.8 16.9,114.4 50.6,114.4" fill="none" stroke="#c2410c" stroke-width="2" />
      <polygon points="0.0,-135.0 -16.9,-99.4 16.9,-99.4" fill="none" stroke="#047857" stroke-width="2" />
      <polygon points="-33.8,-63.8 0.0,-63.8 -16.9,-99.4" fill="none" stroke="#047857" stroke-width="2" />
      <polygon points="33.8,-63.8 16.9,-99.4 0.0,-63.8" fill="none" stroke="#047857" stroke-width="2" />
      <polygon points="-67.5,7.5 -33.8,7.5 -50.6,-28.1" fill="none" stroke="#047857" stroke-width="2" />
      <polygon points="0.0,7.5 -16.9,-28.1 -33.8,7.5" fill="none" stroke="#047857" stroke-width="2" />
      <polygon points="-33.8,-63.8 -50.6,-28.1 -16.9,-28.1" fill="none" stroke="#047857" stroke-width="2" />
      <polygon points="67.5,7.5 50.6,-28.1 33.8,7.5" fill="none" stroke="#047857" stroke-width="2" />
      <polygon points="33.8,-63.8 16.9,-28.1 50.6,-28.1" fill="none" stroke="#047857" stroke-width="2" />
      <polygon points="0.0,7.5 33.8,7.5 16.9,-28.1" fill="none" stroke="#047857" stroke-width="2" />
  </svg>
</div>
</div>

<!--
This lecture finishes recursion. It reviews the two parts of a useful recursion and the tips from last time, then uses recursion to draw the Sierpinski triangle: a triangle made of three smaller copies of itself, each made of three smaller copies, and so on. It writes two helper functions, drawTriangle(), which draws a triangle through three points, and mid(), which finds the point halfway between two points, and then the recursive sierpinski() function. It ends with a way to make a large turtle drawing appear quickly.

The drawing on the right is a Sierpinski triangle three levels deep: 27 small triangles. The nine in the bottom-left corner are indigo, the nine in the bottom-right corner are orange and the nine at the top are green, showing the three smaller copies that make up the whole.

CS2023 mapping (indicative, introductory coverage): Software Development Fundamentals (SDF) for recursive functions with more than one recursive call, helper functions and tuples; Graphics and Interactive Techniques (GIT) for drawing a fractal with a turtle.

See also: last lecture, which introduced recursion and drew nested squares and trees; next lecture, which starts objects.
-->

---
minutes: 1
---

# Last time: recursion

<div class="card">

What did we talk about last time?

- Recursion

</div>

<!--
Last time introduced recursion: a base case that stops it, a recursive case that solves the problem with a smaller version of itself, recursive functions for factorial, the sum of a list and the biggest number in a list, and recursive turtle drawings of nested squares and trees. Today draws one more recursive shape, the Sierpinski triangle.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# Recursion

To understand recursion, you must first understand recursion.

<!--
This part reviews recursion before using it to draw. The subtitle is the same joke as last time: a definition in terms of itself that never gets any simpler, which is exactly what a useful recursion must avoid.
-->

---
minutes: 1.5
---

# Reminder: a useful recursion has a base and a recursive case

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
minutes: 1.5
---

# Reminder: recursion is short, but use it with care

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
minutes: 1
---

# Reminder: many natural shapes are recursive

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

# drawTriangle() draws a triangle through three points

The following function draws a triangle, using the three points (which are given as lists that contain two elements each: an x and a y value)

```python {all|1|2|3|4|5|6|7|all} {lines:true}
def drawTriangle(yertle, p1, p2, p3):
    yertle.up()
    yertle.goto(p1)
    yertle.down()
    yertle.goto(p2)
    yertle.goto(p3)
    yertle.goto(p1)
```

<!--
drawTriangle() draws a triangle through three points. Each point is a list of two numbers, an x value and a y value, such as [-225, -250].

Line 1 defines the function with the turtle and the three points. Line 2 lifts the turtle's tail with up(), so line 3 can move it to the first point with goto(p1) without drawing a line from wherever it was. Line 4 puts the tail down. Lines 5, 6 and 7 draw the three sides: from p1 to p2, from p2 to p3, and from p3 back to p1, which closes the triangle.

goto() was introduced with two numbers, as goto(x, y). It also accepts one pair of numbers, a list or a tuple holding x and y, which is how it is used here.
-->

---
minutes: 2
---

# Try it: run drawTriangle() one line at a time

<TriangleDemo />

<!--
This interactive steps through drawTriangle() with the points p1 = [-200, -150], p2 = [200, -150] and p3 = [0, 180]. The turtle is the green circle: filled when its tail is down and drawing, hollow when its tail is up.

The turtle starts at (0, 0). Line 2, up(), lifts the tail. Line 3, goto(p1), moves the turtle to the bottom-left corner without drawing anything, which is the reason for the up(): without it there would be a line from (0, 0) to p1. Line 4, down(), puts the tail down. Lines 5, 6 and 7 draw the bottom side, the right side and the left side, and the turtle ends back at p1.
-->

---
minutes: 1
---

# Sierpinski triangles contain smaller copies

<div class="cols">
<div>

- The Sierpinski triangle draws a triangle with other smaller triangles inside of it
- Here's a representation:

</div>
<div>

<svg viewBox="-235 -235 470 495" role="img" aria-label="A Sierpinski triangle four levels deep: 81 small triangles in three corner groups, with an empty upside-down triangle in the middle of every group" style="height: 390px; display: block; margin: 0 auto;">
      <polygon points="-225.0,250.0 -196.9,250.0 -210.9,220.3" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="-168.8,250.0 -182.8,220.3 -196.9,250.0" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="-196.9,190.6 -210.9,220.3 -182.8,220.3" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="-112.5,250.0 -126.6,220.3 -140.6,250.0" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="-140.6,190.6 -154.7,220.3 -126.6,220.3" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="-168.8,250.0 -140.6,250.0 -154.7,220.3" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="-168.8,131.2 -182.8,160.9 -154.7,160.9" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="-196.9,190.6 -168.8,190.6 -182.8,160.9" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="-140.6,190.6 -154.7,160.9 -168.8,190.6" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="0.0,250.0 -14.1,220.3 -28.1,250.0" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="-28.1,190.6 -42.2,220.3 -14.1,220.3" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="-56.2,250.0 -28.1,250.0 -42.2,220.3" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="-56.2,131.2 -70.3,160.9 -42.2,160.9" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="-84.4,190.6 -56.2,190.6 -70.3,160.9" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="-28.1,190.6 -42.2,160.9 -56.2,190.6" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="-112.5,250.0 -84.4,250.0 -98.4,220.3" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="-56.2,250.0 -70.3,220.3 -84.4,250.0" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="-84.4,190.6 -98.4,220.3 -70.3,220.3" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="-112.5,12.5 -126.6,42.2 -98.4,42.2" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="-140.6,71.9 -112.5,71.9 -126.6,42.2" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="-84.4,71.9 -98.4,42.2 -112.5,71.9" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="-168.8,131.2 -140.6,131.2 -154.7,101.6" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="-112.5,131.2 -126.6,101.6 -140.6,131.2" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="-140.6,71.9 -154.7,101.6 -126.6,101.6" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="-56.2,131.2 -70.3,101.6 -84.4,131.2" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="-84.4,71.9 -98.4,101.6 -70.3,101.6" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="-112.5,131.2 -84.4,131.2 -98.4,101.6" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="225.0,250.0 210.9,220.3 196.9,250.0" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="196.9,190.6 182.8,220.3 210.9,220.3" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="168.8,250.0 196.9,250.0 182.8,220.3" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="168.8,131.2 154.7,160.9 182.8,160.9" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="140.6,190.6 168.8,190.6 154.7,160.9" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="196.9,190.6 182.8,160.9 168.8,190.6" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="112.5,250.0 140.6,250.0 126.6,220.3" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="168.8,250.0 154.7,220.3 140.6,250.0" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="140.6,190.6 126.6,220.3 154.7,220.3" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="112.5,12.5 98.4,42.2 126.6,42.2" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="84.4,71.9 112.5,71.9 98.4,42.2" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="140.6,71.9 126.6,42.2 112.5,71.9" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="56.2,131.2 84.4,131.2 70.3,101.6" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="112.5,131.2 98.4,101.6 84.4,131.2" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="84.4,71.9 70.3,101.6 98.4,101.6" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="168.8,131.2 154.7,101.6 140.6,131.2" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="140.6,71.9 126.6,101.6 154.7,101.6" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="112.5,131.2 140.6,131.2 126.6,101.6" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="0.0,250.0 28.1,250.0 14.1,220.3" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="56.2,250.0 42.2,220.3 28.1,250.0" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="28.1,190.6 14.1,220.3 42.2,220.3" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="112.5,250.0 98.4,220.3 84.4,250.0" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="84.4,190.6 70.3,220.3 98.4,220.3" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="56.2,250.0 84.4,250.0 70.3,220.3" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="56.2,131.2 42.2,160.9 70.3,160.9" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="28.1,190.6 56.2,190.6 42.2,160.9" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="84.4,190.6 70.3,160.9 56.2,190.6" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="0.0,-225.0 -14.1,-195.3 14.1,-195.3" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="-28.1,-165.6 0.0,-165.6 -14.1,-195.3" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="28.1,-165.6 14.1,-195.3 0.0,-165.6" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="-56.2,-106.2 -28.1,-106.2 -42.2,-135.9" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="0.0,-106.2 -14.1,-135.9 -28.1,-106.2" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="-28.1,-165.6 -42.2,-135.9 -14.1,-135.9" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="56.2,-106.2 42.2,-135.9 28.1,-106.2" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="28.1,-165.6 14.1,-135.9 42.2,-135.9" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="0.0,-106.2 28.1,-106.2 14.1,-135.9" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="-112.5,12.5 -84.4,12.5 -98.4,-17.2" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="-56.2,12.5 -70.3,-17.2 -84.4,12.5" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="-84.4,-46.9 -98.4,-17.2 -70.3,-17.2" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="0.0,12.5 -14.1,-17.2 -28.1,12.5" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="-28.1,-46.9 -42.2,-17.2 -14.1,-17.2" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="-56.2,12.5 -28.1,12.5 -42.2,-17.2" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="-56.2,-106.2 -70.3,-76.6 -42.2,-76.6" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="-84.4,-46.9 -56.2,-46.9 -70.3,-76.6" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="-28.1,-46.9 -42.2,-76.6 -56.2,-46.9" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="112.5,12.5 98.4,-17.2 84.4,12.5" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="84.4,-46.9 70.3,-17.2 98.4,-17.2" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="56.2,12.5 84.4,12.5 70.3,-17.2" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="56.2,-106.2 42.2,-76.6 70.3,-76.6" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="28.1,-46.9 56.2,-46.9 42.2,-76.6" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="84.4,-46.9 70.3,-76.6 56.2,-46.9" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="0.0,12.5 28.1,12.5 14.1,-17.2" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="56.2,12.5 42.2,-17.2 28.1,12.5" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
      <polygon points="28.1,-46.9 14.1,-17.2 42.2,-17.2" fill="#eef2ff" stroke="#3730a3" stroke-width="1.5" />
</svg>

</div>
</div>

<!--
The Sierpinski triangle, named after the Polish mathematician Wacław Sierpiński, who described it in 1915, is a triangle made of smaller triangles inside it.

The drawing is four levels deep. The big triangle is made of three half-size triangles, one in each corner, with an empty upside-down triangle in the middle. Each of those three is again made of three smaller triangles around an empty middle, and so on: 3 times 3 times 3 times 3, which is 81 small filled triangles. Every part looks like a smaller copy of the whole, which is what makes it a recursive shape.
-->

---
minutes: 2
---

# mid() finds the point halfway between two points

- To make a Sierpinski triangle, we need another function that finds the midpoint between two points
- This function takes two points (both lists of two numbers) and makes a new point whose first value is the average of the first values from the original points and whose second value is the average of the second values from the original points

```python {all|1|2|all} {lines:true}
def mid(p1, p2):
    return ((p1[0] + p2[0])/2, (p1[1] + p2[1])/2)
```

<!--
The Sierpinski triangle needs one more helper: a function that finds the point halfway between two points.

Line 1 defines mid() with two points, each a list of two numbers. Line 2 returns a new point. Its first value is the average of the two first values, (p1[0] + p2[0])/2, which is the x halfway between, and its second value is the average of the two second values, which is the y halfway between. The two values are wrapped in parentheses with a comma between them, so the function returns a tuple. A tuple works as a point just as well as a list, because drawTriangle() and mid() only read the two values with [0] and [1].

For example, mid([-225, -250], [225, -250]) returns (0.0, -250.0), checked in Python 3.13. The values are floats, such as 0.0 instead of 0, because dividing with / always gives a float.
-->

---
minutes: 2
---

# Try it: find the midpoints of the triangle's sides

<MidExplorer />

<!--
This interactive uses the three corners of the example call at the end of the lecture: p1 = [-225, -250], p2 = [225, -250] and p3 = [0, 225]. Each button calls mid() on two of them, works out the two averages and marks the midpoint in orange on the drawing.

mid(p1, p2) returns (0.0, -250.0), the middle of the bottom side. mid(p1, p3) returns (-112.5, -12.5), the middle of the left side. mid(p2, p3) returns (112.5, -12.5), the middle of the right side. All three results match Python 3.13.

Joining the three midpoints cuts the big triangle into four smaller ones: three in the corners and an upside-down one in the middle. The Sierpinski triangle keeps the three corner triangles and leaves the middle one empty.
-->

---
minutes: 2
---

# Sierpinski: three half-size triangles, one at each corner

- We will use a recursive depth that keeps getting smaller until we decide to stop drawing triangles
- **Base case** (Depth is 0):
  - Draw a triangle with the given corner points
- **Recursive case** (Depth > 0):
  - Make a Sierpinski triangle at point 1, the midpoint of point 1 and point 2, and the midpoint of point 1 and point 3, at a depth one level lower
  - Make a Sierpinski triangle at point 2, the midpoint of point 2 and point 3, and the midpoint of point 2 and point 1, at a depth one level lower
  - Make a Sierpinski triangle at point 3, the midpoint of point 3 and point 1, and the midpoint of point 3 and point 2, at a depth one level lower

<style>
.slidev-layout li { font-size: 21px; line-height: 1.3; }
</style>

<!--
The recursion uses a depth, a number that gets one smaller with every level of recursion until it reaches 0, where the drawing stops dividing.

The base case is a depth of 0: just draw a triangle through the three corner points.

The recursive case is a depth greater than 0. It makes three Sierpinski triangles, each one level less deep. The first sits in the corner at point 1: its corners are point 1, the midpoint of point 1 and point 2, and the midpoint of point 1 and point 3. The second sits in the corner at point 2, with the midpoints of the two sides that meet at point 2, and the third sits in the corner at point 3 in the same way. Each of the three is half as wide and half as tall as the original, and the middle quarter is never drawn.

Unlike the recursive functions from last time, which each made one recursive call, this one makes three, so the number of triangles triples with every extra level of depth.
-->

---
minutes: 3
---

# sierpinski() calls itself three times, one level lower

Here is that function implemented in Python:

```python {all|1|2|3|4|5|6|7|all} {lines:true}
def sierpinski(yertle, p1, p2, p3, depth):
    if depth > 0:
        sierpinski(yertle, p1, mid (p1, p2), mid(p1, p3), depth - 1)
        sierpinski(yertle, p2, mid(p2, p3), mid(p2, p1), depth - 1)
        sierpinski(yertle, p3, mid(p3, p1), mid(p3, p2), depth - 1)
    else:
        drawTriangle(yertle, p1, p2, p3)
```

A nice looking call that covers most of the turtle drawing space is:

```python {lines:true}
sierpinski(yertle, [-225, -250], [225, -250], [0, 225], 5)
```

<style>
.slidev-code { font-size: 19px !important; line-height: 1.3 !important; }
</style>

<!--
Line 1 defines sierpinski() with a turtle, three corner points and a depth. Line 2 checks for the recursive case, a depth greater than 0. Lines 3, 4 and 5 make the three smaller Sierpinski triangles at the corners p1, p2 and p3, each with two midpoints as its other corners and a depth one lower. Line 6 starts the base case, and line 7 draws a single triangle through the three points with drawTriangle(). The space in mid (p1, p2) on line 3 makes no difference to Python.

The example call draws with corners [-225, -250], [225, -250] and [0, 225], which fill most of the turtle's drawing space, at depth 5. Each level triples the number of triangles, so depth 5 draws 3 × 3 × 3 × 3 × 3 = 243 triangles. Only the base case draws anything: all the other calls just divide the triangle and pass the pieces on.
-->

---
minutes: 3
---

# Try it: draw the triangles one at a time

<SierpinskiStepper />

<!--
This interactive follows sierpinski() on the example corners and draws each drawTriangle() call in the order the recursion makes them. The newest triangle is filled yellow. The triangles in the p1 corner are outlined in indigo, those in the p2 corner in orange and those in the p3 corner in green.

At depth 3 there are 27 triangles. The first nine fill the bottom-left corner, because the first recursive call, at p1, has to finish completely, all the way down, before the second call starts. The first triangle drawn has the corners [-225, -250], (-168.75, -250.0) and (-196.875, -190.625): the original list p1 and two tuples made by mid(), matching Python 3.13. Then the bottom-right nine are drawn, then the top nine.

Choosing a different depth shows the tripling: depth 0 is one triangle, then 3, 9, 27, 81, 243 at depth 5 and 729 at depth 6.
-->

---
minutes: 2
---

# tracer(0) and update() show a big drawing at once

```python {all|1|2|3|4|all} {lines:true}
screen = turtle.Screen()
screen.tracer(0)   # don't show each step
sierpinski(yertle, [-225, -250], [225, -250], [0, 225], 5)
screen.update()    # show the finished drawing
```

- Depth 5 draws 243 triangles, which takes a long time to watch
- `tracer(0)` turns off the drawing animation; `update()` shows the result

<!--
Drawing 243 triangles one line at a time takes the turtle a long time. The turtle screen can skip the animation.

Line 1 gets the screen object, as in the Monte Carlo lecture: turtle.Screen() returns the screen the turtles draw on. Line 2, screen.tracer(0), turns off the animation, so the turtle no longer redraws the screen after every move. Line 3 runs the drawing as usual, but nothing appears yet. Line 4, screen.update(), redraws the screen once and shows the finished picture.

With tracer(0) the depth 5 Sierpinski triangle appears almost instantly. Without line 4, the screen would not show the drawing, because it is never redrawn.
-->

---
minutes: 1
---

# Next time: objects

<div class="cols">
<div class="card blue">

### Next time…

- Objects

</div>
<div class="card orange">

### Reminders

- Read 10.1 through 10.5

</div>
</div>

<Credit />

<!--
Next time starts objects.

Reminder: read sections 10.1 through 10.5 of the textbook.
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
