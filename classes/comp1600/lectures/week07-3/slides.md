---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1600 – Swapping, Shuffling and StdDraw
info: |
  We swap values inside arrays and use that to shuffle a deck of cards, and
  meet linear search. Then we start drawing with the StdDraw library: lines,
  points, circles, squares and colors on a canvas that runs from (0, 0) to
  (1, 1).
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1600</div>

# Shuffle a deck, then <span class="hl">draw</span> with StdDraw

<p class="cover-course">Introduction to Programming</p>

<div class="cover-topics">
  <span>Array swap</span>
  <span>Shuffling</span>
  <span>Linear search</span>
  <span>StdDraw</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <rect x="20" y="20" width="280" height="280" fill="#ffffff" stroke="#94a3b8" stroke-width="3" />
    <line x1="80" y1="240" x2="240" y2="240" stroke="#0f172a" stroke-width="3" />
    <line x1="240" y1="240" x2="240" y2="80" stroke="#0f172a" stroke-width="3" />
    <line x1="240" y1="80" x2="80" y2="80" stroke="#0f172a" stroke-width="3" />
    <line x1="80" y1="80" x2="80" y2="240" stroke="#0f172a" stroke-width="3" />
    <line x1="160" y1="80" x2="160" y2="240" stroke="#0f172a" stroke-width="3" />
    <circle cx="120" cy="160" r="26" fill="#3730a3" />
    <rect x="178" y="138" width="44" height="44" fill="#c2410c" />
    <text x="20" y="316" class="cover-art-name" style="font-size: 18px">(0,0)</text>
    <text x="300" y="14" text-anchor="end" class="cover-art-name" style="font-size: 18px">(1,1)</text>
  </svg>
</div>
</div>

<!--
This lecture has three parts. First, array examples: swapping two elements of an array, using swaps to shuffle a deck of cards, and a first look at linear search. Second, the StdDraw library and drawing lines and points. Third, circles and squares, in color.

The drawing on the right is a StdDraw canvas: a square with (0,0) at the bottom left and (1,1) at the top right. Inside it, a box drawn with four lines and divided in half by a fifth line, with a filled indigo circle in the left half and a filled orange square in the right half. By the end of the lecture, that picture can be written in about eight lines of Java.

CS2023 mapping (indicative, introductory coverage): primary knowledge area is Software Development Fundamentals (SDF) for array algorithms and using a library; secondary are Algorithmic Foundations (AL) for shuffling and searching, and Graphics and Interactive Techniques (GIT) for drawing.
-->

---
hide: true
minutes: 1
---

# By the end of today, you can do four things

<div class="card">

- **Swap** two elements of an array <span class="tag">SDF</span>
- **Explain** how swapping with a random later element shuffles a deck <span class="tag">AL</span>
- **Draw** lines and points on StdDraw's unit canvas <span class="tag">GIT</span>
- **Draw** circles and squares in color <span class="tag">GIT</span>

</div>

<!--
These are the four objectives for today. The tags are CS2023 knowledge area codes: SDF is Software Development Fundamentals, AL is Algorithmic Foundations, and GIT is Graphics and Interactive Techniques.
-->

---
minutes: 2
---

# Predict first: where does this point appear?

<div class="cols wide-left center">
<div>

```java
StdDraw.point(0.9, 0.1);
```

<p class="small">StdDraw's canvas runs from 0 to 1 in each direction. Decide with a neighbor, then click.</p>

</div>
<div>

<Quiz
  :options="['Top right', 'Bottom right', 'Top left']"
  :answer="1"
  explain="Bottom right. x = 0.9 is near the right edge, and y = 0.1 is near the bottom, because StdDraw puts (0, 0) at the bottom left, like a graph in math."
/>

</div>
</div>

<!--
StdDraw draws on a canvas that runs from 0 to 1 in each direction. Where does the point (0.9, 0.1) appear?

The answer is the bottom right. x is 0.9, close to the right edge. y is 0.1, close to the bottom: StdDraw puts (0, 0) at the bottom left corner and y grows upwards, like Quadrant I of a graph in math class.

"Top right" is a common answer from screen coordinates in many other graphics systems, where y starts at the top and grows downwards. StdDraw does not work that way. "Top left" swaps x and y.
-->

---
minutes: 1
---

# Last time: array examples

<div class="cols center">
<div class="card blue">

### Variance

- Needs the numbers **twice**: average first, then distances

</div>
<div class="card orange">

### Swapping

- `temp = x; x = y; y = temp;`

</div>
</div>

<!--
What did we talk about last time? Array examples: the variance, which needs to see the numbers twice, once for the average and once for the distances from it; and the three-line swap with a temporary variable.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# Array examples

Swaps, shuffles, and searches.

<!--
Part 1 of 3. More array examples.
-->

---
minutes: 1
---

# Swapping values: use a third, temporary location

- Swapping two variables is a **fundamental** operation
- The simplest way uses a **third variable** as a temporary location
- Like switching the contents of two **flasks**: you need an empty third flask

<!--
Swapping the values of two variables is a fundamental operation in programming. The simplest way to swap two variables involves using a third variable as a temporary location, just as switching the contents of two flasks of chemicals needs an empty third flask: pour x into temp, y into x, and temp into y.
-->

---
minutes: 1
---

# Three-line swap in code

```java
int temp = x;
x = y;
y = temp;
```

<div class="callout">Save x first; then x can be overwritten safely.</div>

<!--
We can implement this algorithm in code, using a temporary variable; this is often called a three-line swap. temp saves x, x takes y's value, and y takes the saved value from temp. Without temp, the second assignment would copy the value that was just overwritten.
-->

---
minutes: 1.5
---

# Array swap: the order of an array's elements matters

- The same idea swaps values **inside arrays**
- Even more useful, because in an array **order matters**
- Again, a third variable is the temporary location

<!--
We can use the same idea to swap values inside of arrays. This idea is even more useful for arrays, because the order of variables inside an array matters: sorting puts elements in order, and shuffling puts them out of order, and both are built from swaps. Just like before, we use a third variable as a temporary location.
-->

---
minutes: 2
---

# Swap code: exchange the Strings at indexes i and j

```java {1-2|3|4|5}
int i = in.nextInt();
int j = in.nextInt();
String temp = array[i];
array[i] = array[j];
array[j] = temp;
```

<div class="callout">temp has the same type as the elements: <code>String</code> for a <code>String[]</code>.</div>

<!--
Here is an example of swapping two Strings, at indexes i and j, in an array of Strings called array. The program reads the two indexes. temp, a String because the elements are Strings, saves array[i]. Then array[i] takes array[j]'s value, and array[j] takes the saved value. If array was {"red", "green", "blue"} and the user typed 0 and 2, it becomes {"blue", "green", "red"}. If i and j are equal, the swap does nothing, harmlessly.
-->

---
minutes: 1.5
---

# Cards: a deck is an array of 52 Strings

- A deck of cards can be an **array of 52** items
- One easy way: each item is a **String** naming the card
- We can extend the lab with cards and store each name in an array

```java
String[] deck = {"Ace of Spades", "2 of Spades",
                 /* … 49 more … */ "King of Hearts"};
```

<!--
We can represent a deck of cards as an array of 52 items. One easy way is to make each item a String giving the name of the card, such as "Ace of Spades" or "7 of Diamonds". We can extend the lab with cards and store each of these names in an array, as in the line shown, written out in full with all 52 names, or built with nested loops over the four suits and thirteen ranks.
-->

---
minutes: 3
---

# Shuffling cards: swap each card with a random later one

```java {1|2-3|4-6|all}
for (int i = 0; i < deck.length; ++i) {
    int exchange = i + (int)(Math.random() *
                             (deck.length - i));
    String temp = deck[i];
    deck[i] = deck[exchange];
    deck[exchange] = temp;
}
```

<!--
Using the swap code, we can do a random shuffling of a deck. To do so, we go through each element of the array, and randomly swap it with any of the later elements, or with itself.

Line 1 visits every index i. Lines 2 and 3 pick exchange: Math.random() is a double from 0 up to, but not including, 1; multiplied by deck.length - i and cast to int, it becomes a whole number from 0 to deck.length - i - 1; adding i gives an index from i to the last index. Lines 4 to 6 are the three-line swap of deck[i] and deck[exchange].

After the first pass, deck[0] holds a random card from the whole deck. After the second, deck[1] holds a random card from the remaining 51, and so on. Every possible order of the deck is equally likely. This method is known as the Fisher-Yates shuffle. (The original slide declares temp elsewhere; here it is declared as a String inside the loop.) Picking exchange from the whole deck every time instead of from i onwards would be a subtle bug: some orders would come up more often than others.
-->

---
minutes: 3
---

# Try it: shuffle 8 cards, one i at a time

<ShuffleDemo />

<!--
The interactive runs the shuffle on a deck of 8 cards: the aces to fours of spades and hearts, at indexes 0 to 7. Each press of "Next i" picks a random exchange index from i to 7 and swaps the two cards, which are outlined; the message gives the index chosen. Cards before i, shaded, are final: they never move again. After 8 steps the deck is shuffled. Sometimes exchange equals i and the card stays where it is, which is needed so that every order is possible. Reset starts over with the deck in order.
-->

---
minutes: 1.5
---

# Searching: linear search checks every element

- Searching an array is an **important** operation
- The simplest way: **linear search**, check **every** element
- Searching and sorting are key to all kinds of problems
- Both are covered in depth **in a few weeks**

```java
for (int i = 0; i < deck.length; ++i)
    if (deck[i].equals("Queen of Hearts"))
        System.out.println("Found at " + i);
```

<!--
Searching through an array is an important operation. The simplest way to do so is linear search: check every element in the array, from the first to the last, until the one you want turns up. The code shown looks through the deck for "Queen of Hearts" and prints its index; it uses equals, because the elements are Strings.

In the worst case, linear search looks at every element: for 52 cards, 52 comparisons. Searching and sorting are really key to all kinds of problems, and we'll cover both topics in depth in a few weeks, including a much faster search for sorted arrays.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# StdDraw

Lines and points.

<!--
Part 2 of 3. The StdDraw library: lines and points.
-->

---
minutes: 1.5
---

# StdDraw: a library for drawing on the screen

- Developed by **Robert Sedgewick** and **Kevin Wayne**
- Draw **points, lines, and polygons** in various colors
- **Clear**, **resize**, and even **save** the drawing
- Not standard Java, but a nice tool for graphics

<!--
StdDraw is a library of Java code developed by Robert Sedgewick and Kevin Wayne, the authors of the textbook, like StdAudio. StdDraw allows you to draw output on the screen easily: you can draw points, lines, and polygons in various colors, clear and resize the drawing area, and even save the results as an image. StdDraw is not standard Java that everyone uses, but it's a nice tool for graphics. As with StdAudio, StdDraw.java must be added to the project.
-->

---
minutes: 1.5
---

# Lines and points: the canvas is like Quadrant I

<div class="cols center">
<div>

- The simplest things to draw: **lines** and **points**
- The canvas is drawn like **Quadrant I** of a Cartesian plane
- **(0,0)** is at the **bottom left**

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
The simplest things you can draw with StdDraw are lines and points. The first thing you should be aware of is that the canvas is drawn like Quadrant I of a Cartesian plane. The diagram shows the canvas as a square: (0,0) at the bottom left corner, (1,0) at the bottom right, (0,1) at the top left, and (1,1) at the top right. x grows to the right and y grows upwards, and every coordinate is a double between 0 and 1. The point (0.5, 0.5) is the center.
-->

---
minutes: 1.5
---

# Line and point methods

| Method | Use |
| --- | --- |
| `void line(double x0, double y0, double x1, double y1)` | Draw a line from (x0, y0) to (x1, y1) |
| `void point(double x, double y)` | Draw a point at (x, y) |

<!--
The following methods can be used to draw lines and points. line takes four doubles: the x and y of one end, then the x and y of the other end, and draws a straight line between them. point takes an x and a y and draws a small dot there. Both are called with the class name, as in StdDraw.line(0, 0, 1, 1), which draws a diagonal across the whole canvas.
-->

---
minutes: 2.5
---

# Line example: a box divided into two halves

<div class="cols center">
<div>

```java {1-4|5}
StdDraw.line(0.2, 0.2, 0.8, 0.2);
StdDraw.line(0.8, 0.2, 0.8, 0.8);
StdDraw.line(0.8, 0.8, 0.2, 0.8);
StdDraw.line(0.2, 0.8, 0.2, 0.2);
StdDraw.line(0.5, 0.2, 0.5, 0.8);
```

</div>
<div>
<svg viewBox="0 0 240 240" class="bx" role="img" aria-label="A square from 0.2 to 0.8 on both axes, divided by a vertical line at x = 0.5.">
  <rect x="0" y="0" width="240" height="240" fill="#fff" stroke="#94a3b8" stroke-width="2" />
  <rect x="48" y="48" width="144" height="144" fill="none" stroke="#0f172a" stroke-width="3" />
  <line v-click="1" x1="120" y1="48" x2="120" y2="192" stroke="#c2410c" stroke-width="3" />
</svg>
</div>
</div>

<style>
.bx { width: 100%; max-height: 260px; }
</style>

<!--
Let's draw a box, then divide it into two halves. (The original slide shows only the picture; this is one way to write it.)

The first four lines draw the four sides of a square whose corners are (0.2, 0.2), (0.8, 0.2), (0.8, 0.8), and (0.2, 0.8): the bottom, the right side, the top, and the left side, each starting where the previous one ended. The fifth line, revealed in orange on the drawing, runs from (0.5, 0.2) to (0.5, 0.8): a vertical line through the middle, dividing the box into two halves.

Five lines of code for one simple picture is a lot, which is the point of the next part.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# Circles and polygons

Built-in shapes and colors.

<!--
Part 3 of 3. StdDraw's built-in shapes and colors.
-->

---
minutes: 1
---

# Who wants to take all that time to make a square?

- Built-in commands draw **circles**, **squares**, and **arbitrary polygons**
- And **filled** versions of each
- We won't bother with arbitrary polygons
- We can also set the **color**

<!--
Who wants to take all that time to make a square? There are built-in commands for drawing circles, squares, and arbitrary polygons, and filled versions of each one of these. We won't bother with the arbitrary polygons. It is also possible to set the color.
-->

---
minutes: 2
---

# Shape methods: circles, squares, and pen color

| Method | Use |
| --- | --- |
| `circle(double x, double y, double r)` | Circle centered at (x, y) with radius r |
| `filledCircle(double x, double y, double r)` | Filled circle centered at (x, y) with radius r |
| `square(double x, double y, double r)` | Square centered at (x, y) with edges 2r |
| `filledSquare(double x, double y, double r)` | Filled square centered at (x, y) with edges 2r |
| `setPenColor(Color c)` | Start drawing with color c |

<p class="small">All return <code>void</code>.</p>

<style>
table { font-size: 19px !important; }
</style>

<!--
Here are some methods for drawing circles and squares and setting the color. circle draws a circle centered at (x, y) with radius r; filledCircle draws the same circle filled in. square draws a square centered at (x, y) whose edges are 2r long, so r is half the side, the distance from the center to an edge; filledSquare fills it in. setPenColor sets the color for everything drawn after it, until the color is changed again.

So the box from the line example is one call: StdDraw.square(0.5, 0.5, 0.3), centered at the middle with half-side 0.3, giving sides from 0.2 to 0.8.
-->

---
minutes: 1.5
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

<style>
.swatches { display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px 14px; margin-bottom: 14px; }
.sw { display: flex; align-items: center; gap: 10px; }
.chip { width: 34px; height: 34px; flex: none; border-radius: 8px; border: 2px solid #94a3b8; }
.sw code { font-size: 18px !important; }
</style>

```java
StdDraw.setPenColor(StdDraw.MAGENTA);
StdDraw.filledCircle(0.5, 0.5, 0.25);
```

<!--
Eventually you will be able to define your own colors. For now you are limited to 13 presets, each shown with a square of its actual color: black, blue, cyan, dark gray, gray, green, light gray, magenta, orange, pink, red, white, and yellow. For example, to make something magenta, you would use the value StdDraw.MAGENTA, as in the code shown: set the pen color to magenta, then draw a filled circle of radius 0.25 in the middle of the canvas. The default pen color is black.
-->

---
minutes: 4
---

# Try it: build a StdDraw picture

<StdDrawDemo />

<!--
The interactive is a StdDraw canvas, with (0,0) at the bottom left and (1,1) at the top right. The menus choose a shape (line, point, circle, filledCircle, square, or filledSquare) and one of the 13 colors; the sliders set x, y, and r, or both ends for a line. Add draws the shape, and the box underneath lists the Java calls that would draw the same picture, including setPenColor whenever the color changes. "Box example" draws the five lines from the line example; Clear empties the canvas.

A few things to try: a filledSquare at (0.5, 0.5) with r = 0.5 covers the whole canvas. A circle at (1, 1) with r = 0.25 shows only a quarter, because the rest is off the canvas. Shapes are drawn in order, so a later shape covers an earlier one.
-->

---
hide: true
minutes: 2
---

# Five things to remember from today

- Array swap: `temp = a[i]; a[i] = a[j]; a[j] = temp;`
- Shuffle: swap each `deck[i]` with a random index from i to the end
- Linear search checks **every** element
- StdDraw's canvas: **(0,0)** bottom left, **(1,1)** top right
- `line`, `point`, `circle`, `square` (filled too), `setPenColor`

<!--
Summary. One: to swap two array elements, save one in temp first. Two: to shuffle, swap each element with a random element from its own index to the end. Three: linear search checks every element. Four: StdDraw's canvas runs from (0,0) at the bottom left to (1,1) at the top right. Five: StdDraw draws lines, points, circles, and squares, filled or not, in the current pen color.
-->

---
hide: true
minutes: 0
---

# How this lecture connects to CS2023

<div class="card small" style="color: var(--c-ink)">

- **Primary area:** Software Development Fundamentals (SDF)
- **Related areas:** Algorithmic Foundations (AL), Graphics and Interactive Techniques (GIT)
- **Competency:** rearrange arrays with swaps, and draw with a graphics library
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

# Next time: StdDraw examples and static methods

<div class="cols">
<div class="card blue">

### Next time

- Finish StdDraw examples
- **Static methods**

</div>
<div class="card orange">

### Reminders

- Read Chapter 8
- Keep working on **Project 3**

</div>
</div>

<Credit />

<!--
Next time: finishing the StdDraw examples, and static methods. Reminders: read Chapter 8 of the textbook, and keep working on Project 3.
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
