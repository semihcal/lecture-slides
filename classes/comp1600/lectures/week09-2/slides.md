---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1600 – 2D Arrays
info: |
  Arrays can have two dimensions: a table of rows and columns. We declare
  and create 2D arrays, fill one with nested loops, and use an 8 by 8 array
  of chars as a chessboard to decide whether a queen can capture a pawn.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1600</div>

# A 2D array is a table: <span class="hl">rows, then columns</span>

<p class="cover-course">Introduction to Programming</p>

<div class="cover-topics">
  <span>int[][]</span>
  <span>Nested loops</span>
  <span>Chessboard</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <g font-family="JetBrains Mono, monospace" font-weight="700" text-anchor="middle">
      <g v-for="i in 4" :key="i">
        <rect v-for="j in 4" :key="j" :x="40 + (j - 1) * 62" :y="40 + (i - 1) * 62" width="58" height="58" rx="6" :fill="i === 3 && j === 2 ? '#fff7ed' : '#eef2ff'" :stroke="i === 3 && j === 2 ? '#c2410c' : '#3730a3'" stroke-width="3" />
      </g>
      <text x="131" y="306" style="font-size: 20px" fill="#c2410c">table[2][1]</text>
      <text x="22" y="76" style="font-size: 18px" fill="#475569">0</text>
      <text x="22" y="138" style="font-size: 18px" fill="#475569">1</text>
      <text x="22" y="200" style="font-size: 18px" fill="#475569">2</text>
      <text x="22" y="262" style="font-size: 18px" fill="#475569">3</text>
      <text x="69" y="30" style="font-size: 18px" fill="#475569">0</text>
      <text x="131" y="30" style="font-size: 18px" fill="#475569">1</text>
      <text x="193" y="30" style="font-size: 18px" fill="#475569">2</text>
      <text x="255" y="30" style="font-size: 18px" fill="#475569">3</text>
    </g>
  </svg>
</div>
</div>

<!--
This lecture has two parts. First, two-dimensional arrays: a table of values of one type, declared with two pairs of square brackets, visualized as rows and columns, and filled with nested loops. Second, an example: an 8 by 8 array of chars as a chessboard, used to decide whether a queen can capture a pawn.

The drawing on the right is a 4 by 4 grid with row numbers 0 to 3 down the left and column numbers 0 to 3 across the top. The cell in row 2, column 1 is highlighted, with the label table[2][1] underneath: the first index picks the row and the second picks the column.

CS2023 mapping (indicative, introductory coverage): primary knowledge area is Software Development Fundamentals (SDF) for multidimensional arrays and nested iteration; secondary is Algorithmic Foundations (AL) for the board-checking algorithm.
-->

---
hide: true
minutes: 1
---

# By the end of today, you can do three things

<div class="card">

- **Declare** and **create** a 2D array of a given size <span class="tag">SDF</span>
- **Fill** and **read** a 2D array with nested loops, row by row <span class="tag">SDF</span>
- **Decide** whether a queen can capture a pawn on an 8 × 8 board <span class="tag">AL</span>

</div>

<!--
These are the three objectives for today. The tags are CS2023 knowledge area codes: SDF is Software Development Fundamentals and AL is Algorithmic Foundations.
-->

---
minutes: 2
---

# Predict first: what does this print?

<div class="cols wide-left center">
<div>

```java
int[][] t = new int[3][4];
System.out.println(t.length);
```

<p class="small">t has 3 rows and 4 columns. Decide with a neighbor, then click.</p>

</div>
<div>

<Quiz
  :options="['3', '4', '12']"
  :answer="0"
  explain="3. A 2D array is an array of rows, so t.length is the number of rows. Each row, such as t[0], has length 4."
/>

</div>
</div>

<!--
The code creates a 2D array of ints with 3 rows and 4 columns, and prints t.length.

The answer is 3. In Java, a 2D array is an array of arrays: t is an array of 3 rows, and each row is an array of 4 ints. So t.length is the number of rows, 3, and t[0].length, the length of one row, is 4.

12 is the total number of cells, 3 times 4, which Java does not store directly. 4 is the number of columns.
-->

---
minutes: 1
---

# Last time: static methods

<div class="cols center">
<div class="card blue">

### Writing methods

- `public static type name(args)`
- `return` gives back an answer

</div>
<div class="card orange">

### Calling methods

- Scope: only a method's own variables
- Binding: arguments are **copied**

</div>
</div>

<!--
What did we talk about last time? Static methods: writing them with public static, a return type, a name, and parameters; and calling them, with scope, where a method sees only its own variables, and binding, where the arguments' values are copied into the parameters.
-->

---
layout: center
class: text-center
minutes: 1
---

# Questions about last time?

<!--
Time for questions about last lecture: calling methods, scope, and binding.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# 2D arrays

Tables of one type.

<!--
Part 1 of 2. Two-dimensional arrays.
-->

---
minutes: 1.5
---

# 2D arrays: a table instead of a list

- A 1D array is a **list** of one data type
- We can also make a **table** of one data type
- The syntax is very similar to the arrays you know, with **two dimensions**

<!--
Just as it is possible to make a one-dimensional list out of a single data type, it is also possible to make a table out of one data type: rows and columns, like a spreadsheet, a seating chart, the pixels of an image, or a game board. We can extend the arrays you know to have two dimensions, with very similar syntax.
-->

---
minutes: 2
---

# Declaration: two pairs of square brackets

```java
int[][] table;
table = new int[5][10];
```

- `int[][]` makes a variable that can hold a **2D array of ints**
- As before, we must **instantiate** it with a specific size: here **5 rows, 10 columns**

<!--
To declare a two-dimensional array, we just use two sets of square brackets: int[][] table. Doing so creates a variable that can hold a 2D array of ints. As before, we still need to instantiate the array to have a specific size: table = new int[5][10] creates 5 rows of 10 ints each, 50 ints in all, all starting at 0. Both lines can be combined into one, as with 1D arrays: int[][] table = new int[5][10].
-->

---
minutes: 2
---

# Visualization: first dimension rows, second dimension columns

<div class="viz">
<div class="vz-top">second dimension (columns) →</div>
<div class="vz-row">
<div class="vz-side">first dimension (rows) ↓</div>
<div class="vz-grid">
  <span></span><span v-for="j in 10" :key="'h' + j" class="vz-h">{{ j - 1 }}</span>
  <template v-for="i in 5" :key="i">
    <span class="vz-h">{{ i - 1 }}</span>
    <span v-for="j in 10" :key="`${i}-${j}`" class="vz-c" :class="{ hl: i === 3 && j === 8 }"></span>
  </template>
</div>
</div>
<p class="small">The highlighted cell is <code>table[2][7]</code>: row 2, column 7.</p>
</div>

<style>
.viz { display: flex; flex-direction: column; gap: 6px; }
.vz-top { font-size: 20px; font-weight: 700; color: var(--c-accent-2); text-align: center; padding-left: 120px; }
.vz-row { display: flex; align-items: center; gap: 10px; }
.vz-side { writing-mode: vertical-rl; transform: rotate(180deg); font-size: 20px; font-weight: 700; color: var(--c-accent); }
.vz-grid { flex: 1; display: grid; grid-template-columns: 28px repeat(10, 1fr); gap: 3px; }
.vz-h { font-family: var(--slidev-font-mono, monospace); font-size: 18px; color: var(--c-muted); text-align: center; }
.vz-c { height: 40px; border: 2px solid var(--c-accent); border-radius: 4px; background: var(--c-accent-soft); }
.vz-c.hl { background: var(--c-accent-2-soft); border-color: var(--c-accent-2); border-width: 3px; }
</style>

<!--
Like matrices, we usually visualize the first dimension as the rows and the second dimension as the columns. The diagram shows table, created with new int[5][10], as a grid of 5 rows numbered 0 to 4 down the left side, the first dimension, and 10 columns numbered 0 to 9 across the top, the second dimension.

The highlighted cell is table[2][7]: the first index, 2, picks row 2, the third row; the second index, 7, picks column 7 in that row. Each cell is an int variable, just like an element of a 1D array.
-->

---
minutes: 2.5
---

# Let's write a little code to put data into the table

```java {1|2|3|4|5-6|all}
int[][] table = new int[5][10];
int label = 1;
for (int i = 0; i < 5; i++) {
    for (int j = 0; j < 10; j++) {
        table[i][j] = label;
        label++;
    }
}
```

<!--
Let's write a little code to put data into the table. It creates the 5 by 10 table and a counter, label, starting at 1. The outer loop goes through the rows, i from 0 to 4. For each row, the inner loop goes through the columns, j from 0 to 9. The body stores label in table[i][j] and adds 1 to label.

So the inner loop fills row 0 completely, columns 0 to 9 getting 1 to 10, before the outer loop moves to row 1, which gets 11 to 20, and so on. The outer loop picks the row and the inner loop picks the column, matching the order of the two indexes. Using table.length and table[i].length instead of 5 and 10 would make the loops work for any size.
-->

---
minutes: 3
---

# The result: 1 to 50, filled row by row

<TableFill />

<!--
The result of that code: the table holds 1 to 10 in row 0, 11 to 20 in row 1, 21 to 30 in row 2, 31 to 40 in row 3, and 41 to 50 in row 4.

The interactive builds it the way the loops do. It starts as 50 zeros, the default for a new int array. Step runs the inner loop body once, outlining the cell just filled and giving i, j, and the new value of label; "Finish row" runs the rest of the inner loop; All runs both loops to the end. Clicking a filled cell names it: table[i][j] and its value. The value of any cell is i times 10 plus j plus 1.
-->

---
minutes: 2
---

# Check: after the loops, what is `table[2][3]`?

<div class="cols wide-left center">
<div>

- Row 0 holds 1 to 10, row 1 holds 11 to 20, …
- `table[i][j]` is in **row i**, **column j**

</div>
<div>

<Quiz
  :options="['24', '33', '14']"
  :answer="0"
  explain="24. Row 2 holds 21 to 30; column 3 is the fourth of them: 21, 22, 23, 24. In general, table[i][j] = 10i + j + 1."
/>

</div>
</div>

<!--
After the loops, what is table[2][3]?

The answer is 24. Row 2 is the third row, holding 21 to 30. Column 3 is the fourth value in that row: 21, 22, 23, 24. In general, table[i][j] holds 10 times i plus j plus 1.

33 swaps the indexes, reading row 3 and column 2. 14 is table[1][3], counting rows from 1 instead of 0.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# Chessboard

An 8 × 8 array of chars.

<!--
Part 2 of 2. A chessboard as a 2D array.
-->

---
minutes: 2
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
We could represent a chessboard as an 8 by 8 array of chars. Use the encoding in the table: P for pawn, N for knight, because K is taken, B for bishop, R for rook, Q for queen, and K for king. Use uppercase characters for black pieces and lowercase characters for white ones: 'Q' is the black queen and 'p' is a white pawn. Empty squares can hold a space character; a new char array starts filled with the null character.
-->

---
minutes: 2
---

# Checking a pawn for danger: can the queen capture it?

<div class="cols center">
<div>

- A **pawn** is set randomly on the board, with a **queen** of the opposite color
- Write a program: can the queen capture the pawn **in the next move**?

</div>
<div>
<svg viewBox="0 0 240 240" class="cb" role="img" aria-label="An 8 by 8 board with a black queen Q in row 1, column 4, and a white pawn p in row 4, column 2.">
  <template v-for="r in 8" :key="r">
    <rect v-for="c in 8" :key="c" :x="(c - 1) * 30" :y="(r - 1) * 30" width="30" height="30" :fill="(r + c) % 2 ? '#cbd5e1' : '#f8fafc'" />
  </template>
  <text x="135" y="52" class="cb-q">Q</text>
  <text x="75" y="142" class="cb-p">p</text>
</svg>
</div>
</div>

<style>
.cb { width: 100%; max-height: 260px; }
.cb-q, .cb-p { text-anchor: middle; font-family: var(--slidev-font-mono, monospace); font-size: 24px; font-weight: 700; }
.cb-q { fill: #0f172a; }
.cb-p { fill: var(--c-accent); }
</style>

<!--
Imagine there is a pawn randomly set on the board, and a queen of the opposite color on the board. Write a program to see if the queen can capture the pawn in the next move.

The board on the right shows the example from the original slide: a black queen, Q, in row 1, column 4, and a white pawn, p, in row 4, column 2. A queen moves any number of squares along its row, its column, or either diagonal. Here, the pawn is three rows down and two columns left of the queen: not the same row, not the same column, and not on a diagonal, since 3 is not 2. So the pawn is safe.
-->

---
minutes: 2.5
---

# Algorithm for the chess problem

1. Find the **row and column** of both the queen and the pawn
2. The pawn is in danger if:
   - the queen and the pawn have the **same row**, or
   - they have the **same column**, or
   - **|row difference| == |column difference|** (a diagonal)

<!--
The algorithm. First, find the row and column location of both the queen and the pawn, by searching the board with nested loops. Then, the pawn is in danger if: the queen and the pawn have the same row; or the queen and the pawn have the same column; or the absolute value of the difference between their rows and the absolute value of the difference between their columns are the same.

The third test describes diagonals: moving along a diagonal changes the row and the column by the same amount, in either direction, so the distances match. Absolute values are needed because the differences can be negative. With only the queen and the pawn on the board, nothing can block the queen; on a full board, the squares in between would also have to be empty.
-->

---
minutes: 3
---

# One solution: find both pieces, then test

```java {1|2-8|9-10}
int qr = 0, qc = 0, pr = 0, pc = 0;
for (int r = 0; r < 8; ++r)
    for (int c = 0; c < 8; ++c) {
        if (board[r][c] == 'Q') {
            qr = r; qc = c;
        } else if (board[r][c] == 'p') {
            pr = r; pc = c;
        }
    }
boolean danger = qr == pr || qc == pc
              || Math.abs(qr - pr) == Math.abs(qc - pc);
```

<style>
.slidev-layout .slidev-code { font-size: 19px !important; line-height: 1.4 !important; }
</style>

<!--
One solution. (The original slides give the algorithm; this is one way to write it.) Four ints will hold the queen's row and column and the pawn's row and column. The nested loops visit every square of the board, row by row; when a square holds 'Q', its position is saved in qr and qc, and when it holds 'p', in pr and pc. chars are compared with double equals.

After the loops, one boolean expression applies the three tests from the algorithm, joined with OR: same row, same column, or equal absolute differences, using Math.abs. If any is true, danger is true. For the example board, qr = 1, qc = 4, pr = 4, pc = 2: 1 is not 4, 4 is not 2, and |1 - 4| = 3 is not |4 - 2| = 2, so danger is false.
-->

---
minutes: 3
---

# Try it: move the queen or the pawn

<QueenDemo />

<!--
The interactive is the board. The buttons choose which piece moves, the queen or the pawn, and clicking a square moves it there. The squares the queen attacks, its row, its column, and both diagonals, are shaded. The three tests from the algorithm are shown with the actual numbers, the true ones highlighted, and the verdict underneath.

It starts with the example: queen at row 1, column 4, pawn at row 4, column 2, which is safe. Moving the pawn to row 4, column 1 puts it on a diagonal: the row difference, -3, and the column difference, 3, have the same absolute value, so it is in danger. Moving it to row 1 or to column 4 puts it on the queen's row or column.
-->

---
hide: true
minutes: 2
---

# Four things to remember from today

- `int[][] table = new int[5][10];` is **5 rows**, **10 columns**
- `table[i][j]` is row **i**, column **j**; `table.length` is the number of rows
- Nested loops: the **outer** loop picks the row, the **inner** the column
- A queen attacks along a row, a column, or where **|Δrow| == |Δcol|**

<!--
Summary. One: new int[5][10] makes a table of 5 rows and 10 columns. Two: table[i][j] is the cell in row i, column j, and table.length is the number of rows. Three: in nested loops over a 2D array, the outer loop usually picks the row and the inner loop the column. Four: a queen attacks along its row, its column, and the diagonals, where the absolute row and column differences are equal.
-->

---
hide: true
minutes: 0
---

# How this lecture connects to CS2023

<div class="card small" style="color: var(--c-ink)">

- **Primary area:** Software Development Fundamentals (SDF)
- **Related area:** Algorithmic Foundations (AL)
- **Competency:** create, fill, and search two-dimensional arrays with nested loops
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

# Next time: multidimensional arrays, overloading, Game of Life

<div class="cols">
<div class="card blue">

### Next time

- Multidimensional arrays
- Overloading methods
- **Game of Life**

</div>
<div class="card orange">

### Reminders

- Keep reading Chapter 8

</div>
</div>

<Credit />

<!--
Next time: multidimensional arrays, overloading methods, and Conway's Game of Life, which uses a 2D array as its board. Reminder: keep reading Chapter 8 of the textbook.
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
