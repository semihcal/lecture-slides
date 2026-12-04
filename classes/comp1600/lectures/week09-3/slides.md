---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1600 – Higher-Dimensional Arrays, Overloading and the Game of Life
info: |
  We finish the chess example, then go beyond two dimensions with 3D arrays
  and when (not) to use them. We overload methods, giving several methods
  the same name, and meet Conway's Game of Life, stored as a 2D array of
  booleans.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1600</div>

# One name, <span class="hl">many methods</span>

<p class="cover-course">Introduction to Programming</p>

<div class="cover-topics">
  <span>3D arrays</span>
  <span>Overloading</span>
  <span>Game of Life</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <g>
      <rect x="40" y="40" width="200" height="56" rx="12" fill="#eef2ff" stroke="#3730a3" stroke-width="3" />
      <text x="140" y="76" text-anchor="middle" class="cover-art-name" style="font-size: 20px">max(int, int)</text>
      <rect x="80" y="120" width="220" height="56" rx="12" fill="#fff7ed" stroke="#c2410c" stroke-width="3" />
      <text x="190" y="156" text-anchor="middle" class="cover-art-obj" style="font-size: 20px">max(int, int, int)</text>
    </g>
    <g fill="#0f172a">
      <rect x="40" y="210" width="26" height="26" /><rect x="66" y="236" width="26" height="26" /><rect x="14" y="262" width="26" height="26" /><rect x="40" y="262" width="26" height="26" /><rect x="66" y="262" width="26" height="26" />
    </g>
  </svg>
</div>
</div>

<!--
This lecture has four parts. First, back to the 2D chessboard: can a queen capture a pawn? Second, arrays with three or more dimensions, and when to use them. Third, method overloading: several methods with the same name but different parameters. Fourth, Conway's Game of Life, which stores its world in a 2D array of booleans.

The drawing on the right shows two boxes, max(int, int) and max(int, int, int): two methods with the same name, told apart by their parameters. Below them, five black squares in the shape of a glider, a pattern from the Game of Life.

CS2023 mapping (indicative, introductory coverage): primary knowledge area is Software Development Fundamentals (SDF) for multidimensional arrays and methods; secondary are Foundations of Programming Languages (FPL) for overload resolution, and Algorithmic Foundations (AL) for cellular automata.
-->

---
hide: true
minutes: 1
---

# By the end of today, you can do four things

<div class="card">

- **Create** and fill a 3D array with three nested loops <span class="tag">SDF</span>
- **Decide** when a high-dimensional array is worth it <span class="tag">SDF</span>
- **Overload** a method and predict which version a call uses <span class="tag">FPL</span>
- **Apply** the Game of Life rules to a cell <span class="tag">AL</span>

</div>

<!--
These are the four objectives for today. The tags are CS2023 knowledge area codes: SDF is Software Development Fundamentals, FPL is Foundations of Programming Languages, and AL is Algorithmic Foundations.
-->

---
minutes: 2
---

# Predict first: how many ints does this array hold?

<div class="cols wide-left center">
<div>

```java
int[][][] rubiksCube = new int[3][3][3];
```

<p class="small">Three pairs of brackets: three dimensions. Decide with a neighbor, then click.</p>

</div>
<div>

<Quiz
  :options="['9', '27', '333']"
  :answer="1"
  explain="27. The total size is the product of the dimensions: 3 × 3 × 3 = 27, like the 27 small cubes of a Rubik's cube."
/>

</div>
</div>

<!--
The code creates a three-dimensional array of ints with sizes 3, 3, and 3. How many ints does it hold?

The answer is 27. The total size of an array is the product of the lengths of all its dimensions: 3 times 3 times 3 is 27, like the 27 small cubes that make up a Rubik's cube. 9 is one layer, 3 by 3. 333 reads the three sizes as digits.
-->

---
minutes: 1
---

# Last time: a star, 2D arrays, and a queen attacking a pawn

<div class="cols center">
<div class="card blue">

### 2D arrays

- `int[][] table = new int[5][10];`
- `table[i][j]`: row i, column j

</div>
<div class="card orange">

### Examples

- Drawing a star
- Queen attacking pawn

</div>
</div>

<!--
What did we talk about last time? Drawing a star; two-dimensional arrays, with rows and columns, indexed table[i][j]; and the example of a queen attacking a pawn on a chessboard.
-->

---
layout: center
class: text-center
minutes: 1
---

# Questions about last time?

<!--
Time for questions about last lecture: 2D arrays and the chess example.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# Back to 2D arrays

The chessboard.

<!--
Part 1 of 4. Back to the chessboard example.
-->

---
minutes: 1
---

# Chessboard: an 8 × 8 array of chars

<div class="cols center">
<div>

```java
char[][] board = new char[8][8];
```

- **Uppercase** for **black** pieces
- **Lowercase** for **white** pieces

</div>
<div>

| Char | Piece |
| --- | --- |
| `'P'` | pawn |
| `'N'` | knight |
| `'B'` | bishop |
| `'R'` | rook |
| `'Q'` | queen |
| `'K'` | king |

</div>
</div>

<!--
We could represent a chessboard as an 8 by 8 array of chars, using the encoding in the table: P for pawn, N for knight, B for bishop, R for rook, Q for queen, and K for king. Uppercase characters are black pieces and lowercase characters are white ones.
-->

---
minutes: 1
---

# Algorithm: can the queen capture the pawn?

1. Find the **row and column** of both the queen and the pawn
2. The pawn is in danger if:
   - they have the **same row**, or
   - they have the **same column**, or
   - **|row difference| == |column difference|** (a diagonal)

<!--
Imagine there is a pawn randomly set on the board and a queen of the opposite color. Can the queen capture the pawn in the next move? Find the row and column location of both pieces. The pawn is in danger if they have the same row, the same column, or if the absolute value of the difference between their rows equals the absolute value of the difference between their columns, which means they are on a diagonal.
-->

---
minutes: 2.5
---

# Try it: move the queen or the pawn

<QueenDemo />

<!--
The interactive is the board, starting with the example from last time: queen at row 1, column 4, pawn at row 4, column 2, which is safe. The buttons choose which piece to move, and clicking a square moves it. The queen's row, column, and diagonals are shaded, and the three tests are shown with the actual numbers. Moving the pawn to row 4, column 1 puts it on a diagonal, since the row difference, -3, and the column difference, 3, have the same absolute value.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# 3D and higher-dimension arrays

More brackets.

<!--
Part 2 of 4. Arrays with three or more dimensions.
-->

---
minutes: 2
---

# 4th dimensional rocketships going up: arrays can have 3 or more dimensions

```java {1|2|3-5|6-7}
int[][][] rubiksCube = new int[3][3][3];
int count = 1;
for (int i = 0; i < 3; ++i)
    for (int j = 0; j < 3; ++j)
        for (int k = 0; k < 3; ++k) {
            rubiksCube[i][j][k] = count;
            count++;
        }
```

<!--
It doesn't have to stop at 2 dimensions! You can have 3 or more. Here's an example with 3 dimensions: int[][][], with three pairs of brackets, creates a 3 by 3 by 3 array called rubiksCube. Three nested loops, one per dimension, visit all 27 cells, i on the outside, then j, then k on the inside, and store the numbers 1 to 27 in order, just as the 2D table was filled row by row.
-->

---
minutes: 2.5
---

# Try it: the 27 numbers in the cube, layer by layer

<CubeDemo />

<!--
The interactive shows the filled array as three 3 by 3 layers, one for each value of the first index, i. Inside each layer, j picks the row and k picks the column. In the top right corner, a small cube is drawn as three stacked slices: clicking a cell highlights its layer, both around the grid and as the matching slice of the cube, top slice for i = 0, middle for 1, and bottom for 2. Clicking a cell names it, as rubiksCube[i][j][k], and gives its value with the formula: i times 9 plus j times 3 plus k plus 1, because each layer holds 9 numbers and each row 3. It starts at rubiksCube[1][2][0], which is 16.
-->

---
minutes: 1
---

# What does a 3D array look like? Whatever you want it to

- You can visualize it in **3D** if you want
- There are other techniques, like the **layers** on the last slide
- It's just a way to **store data**
- It doesn't actually look like anything **inside the computer**

<!--
What does a 3D array look like? It looks like whatever you want it to. You can visualize it in 3D, as a cube, if you want. There are other techniques, like the side-by-side layers on the last slide. It's just a way to store data. It doesn't actually look like anything inside the computer: in memory, it is stored as arrays of arrays of arrays.
-->

---
minutes: 2
---

# Why use a high-dimensional array? Data categorized several ways

<div class="cols3">
<div class="card blue">

### Year

0 Freshman · 1 Sophomore · 2 Junior · 3 Senior · 4 Other

</div>
<div class="card orange">

### Gender

0 Female · 1 Male · 2 Nonbinary

</div>
<div class="card">

### Race

0 African American · 1 American Indian · 2 Asian · 3 Caucasian · 4 Latin · 5 Other

</div>
</div>

```java
int[][][] counts = new int[5][3][6];
counts[0][2][4]++;   // one more freshman, nonbinary, Latin
```

<style>
.cols3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; font-size: 19px; }
</style>

<!--
Why use a high-dimensional array? Sometimes you have data categorized in several different ways. For example, Otterbein might keep some statistics according to year, gender, and race. Year has 5 categories, 0 freshman to 4 other; gender has 3, 0 female to 2 nonbinary; race has 6, 0 African American to 5 other. That makes it a reasonable candidate for a 3D array: new int[5][3][6], with one counter for every combination, 90 in all. Recording one more freshman, nonbinary, Latin student is counts[0][2][4]++. (The code is an example added to the original slide.)
-->

---
minutes: 1.5
---

# Why not to use a high-dimensional array

- Too many **brackets**
- Too much **stuff**: total size is the **product** of all the lengths
  - 100 × 100 × 100 = **1,000,000**
- Hard to **visualize**, hard to imagine
- Up to **4** is occasionally useful; don't go beyond **2** regularly

<!--
Why not to use a high-dimensional array? Too many brackets, which are easy to get wrong. Too much stuff: the total size used is the product of the lengths of all the dimensions, so a modest 100 by 100 by 100 array already holds 1,000,000 values, and a 4D one of the same width would hold 100 million. They are hard to visualize and hard to imagine. Up to 4 dimensions is occasionally useful; don't go beyond 2 on a regular basis.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# Method overloading

One name, several methods.

<!--
Part 3 of 4. Method overloading.
-->

---
minutes: 1
---

# Overloading: start with max of two values

```java
public static int max(int a, int b) {
    if (a > b)
        return a;
    else
        return b;
}
```

<!--
By now, everyone should be familiar with the simple method that returns the maximum of two values: if a is greater than b, return a; otherwise return b.
-->

---
minutes: 1.5
---

# A rose by any other name: max of three values, same name

```java
public static int max(int a, int b, int c) {
    if (a >= b && a >= c)
        return a;
    else if (b >= a && b >= c)
        return b;
    else
        return c;
}
```

<!--
What if we wanted to have a method with the same name that took three arguments and gave the maximum of them? This version takes three ints. If a is at least as big as both others, it returns a; else if b is at least as big as both others, it returns b; otherwise c must be the largest, so it returns c. The >= comparisons handle ties: if two values are equal and largest, either one is a correct answer.
-->

---
minutes: 1.5
---

# Is that allowed? Yes, if the parameters differ

- The parameters must be **different**, so the compiler can tell which method to use
- The **number** or **types** (or both) of the parameters must differ
- A different **return type** is **not** enough!

<!--
Is that allowed? Yes! All that we need is for the parameters to be different, so that the compiler can figure out which method to use. The number or the types, or both, of the parameters must be different: max(int, int) and max(int, int, int) differ in number. A different return type is not enough: int max(int a, int b) and double max(int a, int b) cannot both exist, because a call like max(3, 9) would not say which one it means. Giving several methods the same name like this is called overloading. Java's own Math.max is overloaded for int, long, float, and double.
-->

---
minutes: 1.5
---

# Russian stacking dolls: one overload can call another

```java
public static int max(int a, int b, int c) {
    return max(max(a, b), c);
}
```

<div class="callout">The inner <code>max(a, b)</code> has two arguments, so it calls the two-parameter version.</div>

<!--
We can even call one overloaded method from another. This shorter version of the three-argument max calls the two-argument max twice: max(a, b) finds the larger of the first two, and max of that and c finds the largest of all three. Each call has two arguments, so the compiler picks the two-parameter version; it is not calling itself. Building one method out of another like this avoids repeating logic.
-->

---
minutes: 3
---

# Try it: which method does each call use?

<OverloadDemo />

<!--
The interactive lists four declared methods: max with two ints, max with three ints, flibble with an int and a double, and flibble with a double and an int. The buttons choose a call; the method Java picks is highlighted, with the result and the reason.

max(3, 9) and max(3, 9, 4) are chosen by the number of arguments. flibble(4, 5.0) and flibble(4.0, 5) are chosen by the types: each matches exactly one version. flibble(4, 5) is a compile error: both versions would work after widening one int to a double, and neither is a better match, so the call is ambiguous. flibble(4.0, 5.0) is also an error: no version takes two doubles, and a double cannot become an int without a cast.
-->

---
minutes: 1.5
---

# Confusion! Are these legally overloaded?

```java
public static int flibble(int a, double b) {
    return 10;
}
public static int flibble(double a, int b) {
    return 20;
}
```

<!--
Consider the following two methods: flibble(int a, double b), which returns 10, and flibble(double a, int b), which returns 20. Are they legally overloaded methods? Yes: they have the same number of parameters, but the types are in a different order, so the parameter lists are different. The declarations compile.
-->

---
minutes: 1.5
---

# Which one? `flibble(4, 5)`: no one knows

```java
int x;
x = flibble(4, 5);
```

<div class="callout">Both need one int widened to a double, so neither is better: the compiler reports <b>reference to flibble is ambiguous</b>.</div>

<!--
But which one gets called if a line of code says x = flibble(4, 5)? No one knows! Both arguments are ints. The first version needs 5 widened to 5.0; the second needs 4 widened to 4.0. Each needs exactly one conversion, so neither is a better match, and the compiler refuses to guess: the code does not compile, with the error "reference to flibble is ambiguous". Writing flibble(4, 5.0) or flibble(4.0, 5) makes the choice clear. Overloads that differ only in the order of types invite this confusion.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 4</div>

# Game of Life

A 2D array that evolves.

<!--
Part 4 of 4. Conway's Game of Life.
-->

---
minutes: 2
---

# Conway's Game of Life: simple rules for living and dying

<div class="cols center">
<div>

- A cell is a **block in a grid**, with **8 neighbors**
- Live, **fewer than 2** live neighbors: dies of **loneliness**
- Live, **more than 3**: dies of **overcrowding**
- Live, **exactly 2 or 3**: keeps living
- Dead, **exactly 3**: comes to life

</div>
<div>

<LifeRuleExplorer />

</div>
</div>

<!--
Conway's Game of Life, invented by the mathematician John Conway in 1970. A cell is represented by a block in a grid, and each cell has 8 neighbors. There are simple rules for a cell coming to life or dying. A live cell with fewer than 2 live neighbors dies from loneliness. A live cell with more than 3 live neighbors dies from overcrowding. A live cell with exactly 2 or 3 neighbors keeps living. A dead cell with exactly 3 living neighbors comes to life.

The interactive on the right is one cell, outlined, and its 8 neighbors. Clicking a cell toggles it; dark means alive. The text underneath gives the live neighbor count and which rule applies.
-->

---
minutes: 2
---

# Check: what happens to this cell?

<div class="cols wide-left center">
<div>

- The cell is **alive**
- It has **4** live neighbors

</div>
<div>

<Quiz
  :options="['It stays alive', 'It dies', 'It splits in two']"
  :answer="1"
  explain="It dies. More than 3 live neighbors means death by overcrowding; only 2 or 3 keep a live cell alive."
/>

</div>
</div>

<!--
A live cell has 4 live neighbors. What happens to it in the next generation?

It dies: more than 3 live neighbors is overcrowding. Only exactly 2 or 3 neighbors keep a live cell alive. Cells never split; new cells appear only in dead squares with exactly 3 live neighbors.
-->

---
minutes: 3
---

# Try it: every cell follows the same rules at once

<LifeGrid />

<!--
This is a live Game of Life. It starts paused with a random grid. Dark cells are alive, light cells are dead. Step advances one generation; Play runs the simulation. Clicking a cell toggles it, and Clear empties the grid, for example to draw three cells in a row, which flips between horizontal and vertical, or the glider from the cover, which travels diagonally. Every cell's next state depends only on the current generation, so all cells update at once. Cells on the edge have fewer neighbors, because the grid does not wrap around.
-->

---
minutes: 2
---

# Implementing the Game of Life: a 2D array of booleans

- The grid of cells is a **2D array of booleans**: true is alive, false is dead
- Each iteration, **draw** the grid with StdDraw: black alive, white dead
- Then **update** the grid to the new values
- The grid **stores** the state; StdDraw only **draws** it

```java
boolean[][] grid = new boolean[rows][cols];
```

<!--
Implementing Conway's Game of Life. We can represent the grid of cells with a 2D array of boolean values: true means alive and false means dead. Each iteration, we draw the grid onto the screen with StdDraw, black for alive and white for dead, using filled squares as in the chessboard example. Then, we update the grid to contain the new values.

The grid stores the state of the game; we still have to use StdDraw to draw that state. Keeping the data separate from the drawing is a good habit. One detail for next time: the update must not change cells while their neighbors are still being counted, so the new generation is computed into a second array.
-->

---
hide: true
minutes: 2
---

# Five things to remember from today

- Arrays can have 3 or more dimensions; the size is the **product** of the lengths
- Use high dimensions for data **categorized several ways**, but rarely beyond 2
- **Overloading**: same name, different parameter **number or types**
- A different **return type** alone is not enough; ambiguous calls don't compile
- Game of Life: a **boolean[][]** grid, simple neighbor rules, draw then update

<!--
Summary. One: arrays can have three or more dimensions, and their size is the product of the lengths. Two: high-dimensional arrays suit data categorized several ways, but rarely go beyond 2. Three: overloading gives several methods the same name with different numbers or types of parameters. Four: a different return type alone is not enough, and a call that matches two overloads equally well does not compile. Five: the Game of Life keeps a boolean 2D grid, applies simple neighbor rules, and draws then updates each generation.
-->

---
hide: true
minutes: 0
---

# How this lecture connects to CS2023

<div class="card small" style="color: var(--c-ink)">

- **Primary area:** Software Development Fundamentals (SDF)
- **Related areas:** Foundations of Programming Languages (FPL), Algorithmic Foundations (AL)
- **Competency:** use multidimensional arrays, overload methods, and model a simple cellular automaton
- **Dispositions:** meticulous, persistent
- **Society and ethics:** student demographic data is sensitive; collect and store only what is needed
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

# Next time: implement the Game of Life, then objects

<div class="cols">
<div class="card blue">

### Next time

- Implement the **Game of Life**
- Reference types
- Calling methods on objects
- Classes

</div>
<div class="card orange">

### Reminders

- Start reading Chapter 9

</div>
</div>

<Credit />

<!--
Next time: implementing the Game of Life, then reference types, calling methods on objects, and classes. Reminder: start reading Chapter 9 of the textbook.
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
