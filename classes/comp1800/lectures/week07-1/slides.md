---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1800 – While Loops, List Comprehensions and Internet Data
info: |
  We meet the while loop, which repeats as long as a condition is True, and
  use it for an integer square root and a number-guessing game. Then we build
  lists in one line with list comprehensions, and read JSON data, such as
  earthquake reports, straight from the Internet.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1800</div>

# A while loop <span class="hl">repeats</span> while its condition is True

<p class="cover-course">Computing in Python</p>

<div class="cover-topics">
  <span>while loops</span>
  <span>List comprehensions</span>
  <span>URLs and JSON</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <defs>
      <marker id="w71a" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="#475569" /></marker>
    </defs>
    <polygon points="160,30 250,80 160,130 70,80" fill="#eef2ff" stroke="#3730a3" stroke-width="4" />
    <text x="160" y="88" text-anchor="middle" style="font-family: var(--slidev-font-mono, monospace); font-size: 24px; font-weight: 700; fill: #3730a3">n &lt; 4</text>
    <rect x="90" y="180" width="140" height="64" rx="10" fill="#fff7ed" stroke="#c2410c" stroke-width="4" />
    <text x="160" y="220" text-anchor="middle" style="font-family: var(--slidev-font-mono, monospace); font-size: 22px; font-weight: 700; fill: #c2410c">body</text>
    <line x1="160" y1="130" x2="160" y2="180" stroke="#475569" stroke-width="3" marker-end="url(#w71a)" />
    <text x="170" y="162" style="font-family: var(--slidev-font-sans, sans-serif); font-size: 18px; fill: #475569">True</text>
    <path d="M90 212 H40 V80 H70" fill="none" stroke="#475569" stroke-width="3" marker-end="url(#w71a)" />
    <line x1="250" y1="80" x2="300" y2="80" stroke="#475569" stroke-width="3" />
    <line x1="300" y1="80" x2="300" y2="290" stroke="#475569" stroke-width="3" marker-end="url(#w71a)" />
    <text x="252" y="70" style="font-family: var(--slidev-font-sans, sans-serif); font-size: 18px; fill: #475569">False</text>
    <text x="292" y="312" text-anchor="end" style="font-family: var(--slidev-font-sans, sans-serif); font-size: 18px; fill: #475569">done</text>
  </svg>
</div>
</div>

<!--
This lecture introduces the while loop, which repeats its body as long as a condition is True, and uses it for two examples where the number of repetitions is not known in advance: an integer square root and a number-guessing game. Then it introduces list comprehensions, which build a list with a loop written inside the brackets, and finally reading data from the Internet: URLs, the JSON data format, and Python's urllib.request and json libraries, used to read live earthquake data.

The drawing on the right is a flowchart of a while loop. An indigo diamond holds the condition n < 4. An arrow labelled True leads down from it to an orange box labelled body, and from the body an arrow goes back up around the left side to the diamond: after the body, the condition is checked again. An arrow labelled False leads right from the diamond and down to the word done: when the condition is False, the loop ends.

CS2023 mapping (indicative, introductory coverage): Software Development Fundamentals (SDF) for indefinite iteration with while, loop design and termination, list comprehensions, and reading data from a URL; Algorithmic Foundations (AL) for the integer square root search and the halving strategy of the guessing game (binary search); Networking and Communication (NC) for URLs, and SDF for the JSON data format.

See also: last lecture's file example; next lecture on image processing.
-->

---
minutes: 1
---

# Last time: the file example

<div class="card">

What did we talk about last time?

- File example

</div>

<!--
Last time finished files with an example: reading a CSV file line by line, splitting each line into fields, converting fields with float(), and plotting the results with turtle graphics. Today starts with a new kind of loop.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# while Loops

Repeat as long as a condition is True.

<!--
The first part is about the while loop: how it works, its rules, and how it compares with the for loop.
-->

---
minutes: 1
---

# A while loop is an if that jumps back to the top

- The simplest loop in Python is the **while** loop
- It looks similar to an **if** statement
- The difference is that, when you get to the end of the while loop, it **jumps back to the top**
- If the condition in the while loop is still True, it executes the body of the loop again

<!--
While loop. The simplest loop in Python is the while loop. It looks similar to an if statement: a keyword, a condition, a colon and an indented body. The difference is that, when you get to the end of the while loop's body, it jumps back to the top. If the condition in the while loop is still True, it executes the body of the loop again. An if runs its body at most once; a while loop can run its body any number of times, including zero, if the condition is False the first time it is checked.
-->

---
minutes: 3
---

# Anatomy of a while loop: keyword, condition, colon, indented body

<WhileAnatomy />

<!--
The anatomy of a while loop. The top row is the general form: the keyword while, then a condition, shown in the indigo box, which can be any Boolean expression; then a colon, which is required; and below them a whole bunch of statements, statement1 to statementn, all indented. They are the body of the loop.

Under the general form is a short example program: line 1 sets n to 1; line 2 is while n < 4 followed by a colon; lines 3 and 4, indented, print n and then add 1 to it with n += 1. The output is 1, 2 and 3 on separate lines: the condition is True for n = 1, 2 and 3, and False when n reaches 4.

Clicking a part of the general form outlines the matching part of the example in orange and explains it below. When the colon or the body is selected, a button leaves that part out and shows the error Python 3 gives: SyntaxError: expected ':' without the colon, and IndentationError: expected an indented block after 'while' statement on line 2 without the indentation. Put it back restores the code.

Note: at the end of the body, Python jumps back to the top and checks the condition again; the loop repeats while it is True. If nothing in the body ever changes n, the condition stays True forever: an infinite loop. Without n += 1, this program would print 1 without end.
-->

---
minutes: 1
---

# The body repeats until the condition is False

- The while loop executes each statement **one by one**
- When execution gets to the bottom, it **jumps to the top**
- If the condition is still True (i.e., `i < 100`), it **repeats** the loop
- In Python, some tasks can only be done with a while loop because we **don't know how many times** they will repeat

<!--
Rules for while. The while loop executes each statement of its body one by one. When execution gets to the bottom, it jumps to the top. If the condition is still True, for example i < 100, it repeats the loop; otherwise the program continues with the first statement after the loop. In Python, some tasks can only be done with a while loop because we don't know how many times they will repeat: reading until the end of a file, asking until the user types a valid answer, or searching until a value is found. A for loop in Python always loops over something whose items are known ahead of time.
-->

---
minutes: 2
---

# Iteration can be definite or indefinite, explicit or implicit

- The aspect of computing that provides the **most power** and also represents the **most risk**
- There are different ways to look at iteration:
  - **Definite vs. indefinite**
    - In definite iteration (`for`) you know at compile time how many iterations there will be (maybe related to a variable, not necessarily constant)
    - In indefinite iteration (`while`) you may not know until the end of the final iteration (at runtime) when the loop will stop
  - **Explicit vs. implicit**
    - Explicit iteration uses control constructs like `for` and `while`
    - Implicit iteration uses recursion, which we won't cover until chapter 9

<style>
li { font-size: 21px; margin-top: 1px !important; margin-bottom: 1px !important; }
</style>

<!--
Iteration, repeating steps, is the aspect of computing that provides the most power and also represents the most risk: a loop lets a few lines do millions of steps, and a mistake in a loop can make a program run forever.

There are different ways to look at iteration. Definite versus indefinite: in definite iteration, the for loop, you know when the loop starts how many iterations there will be; that number may depend on a variable, as in range(n), so it is not necessarily constant. In indefinite iteration, the while loop, you may not know until the end of the final iteration, at runtime, when the loop will stop.

Explicit versus implicit: explicit iteration uses control constructs like for and while, written out in the code. Implicit iteration uses recursion, a function that calls itself, which we won't cover until chapter 9.
-->

---
minutes: 3
---

# Any for loop can be written as a while loop

<div class="cmp">
<div class="h">for</div><div class="h">while</div>

```python {all|1|2|all}
for n in range(10):
    print(n)
```

```python {all|1|2|3|4|all}
n = 0
while n < 10:
    print(n)
    n += 1
```

```python {all|1|2|all}
for line in file:
    print(line)
```

```python {all|1|2|3|4|all}
line = file.readline()
while len(line) > 0:
    print(line)
    line = file.readline()
```

</div>

<style>
.cmp { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 20px; align-items: start; }
.cmp .h { font-weight: 700; color: var(--c-accent, #3730a3); font-family: var(--slidev-font-mono, monospace); }
.cmp .slidev-code { margin: 0 !important; }
</style>

<!--
Comparison of for and while loops. The left column shows two for loops, and the right column the matching while loops.

In the first row, for n in range(10): print(n) prints 0 to 9. The while version has to do by hand what range() does: line 1 starts n at 0, line 2 checks n < 10, line 3 prints n, and line 4 adds 1 to n. Forgetting line 4 would make an infinite loop.

In the second row, for line in file: print(line) prints every line of an open file. The while version reads the first line with readline() before the loop; while len(line) > 0 keeps going as long as the line is not empty, because readline() returns the empty string only at the end of the file; the body prints the line and then reads the next one at the bottom of the loop. An empty line in the middle of the file still has its \n, so its length is 1, not 0.

The for versions are shorter and cannot forget to move on, so they are preferred when there is a sequence to loop over; while is needed when there isn't.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# while examples

Loops that stop when the answer is found.

<!--
The second part has two examples of while loops: an integer square root, and a program that guesses a number.
-->

---
minutes: 1
---

# The integer square root can be found by counting up

- What if we want to find the **largest integer** that is less than or equal to the square root of another integer?
- Sure, we could use the `math.sqrt()` function and then convert to an integer
- But we could also loop through different integer values until we find the right one
- We'll need a **while** loop since it's not clear how many steps we'll take

<!--
Integer square root. What if we want to find the largest integer that is less than or equal to the square root of another integer? For 17, the square root is about 4.12, so the answer is 4; for 16 it is exactly 4. Sure, we could use the math.sqrt() function and then convert to an integer with int(). But we could also loop through different integer values until we find the right one. We'll need a while loop since it's not clear how many steps we'll take: that depends on the number.
-->

---
minutes: 4
---

# squareRoot() counts until the square is too big

- Start our counter at 1
- As long as the counter squared is less than or equal to the number we're trying to square root
  - Increase it by 1
- Give back an answer one less than the counter, since we overshot by 1

```python
def squareRoot(n):
```

<!--
Integer square root algorithm. Start our counter at 1. As long as the counter squared is less than or equal to the number we're trying to square root, increase it by 1. Give back an answer one less than the counter, since we overshot by 1. The slide shows the function header, def squareRoot(n):.

One complete version of the function:

def squareRoot(n):
    counter = 1
    while counter * counter <= n:
        counter += 1
    return counter - 1

For n = 10: 1 × 1 = 1, 2 × 2 = 4 and 3 × 3 = 9 are all at most 10, so counter goes up to 4; 4 × 4 = 16 is more than 10, so the loop stops with counter at 4, and the function returns 3. squareRoot(16) returns 4, squareRoot(17) returns 4, and squareRoot(0) returns 0, because the condition 1 × 1 <= 0 is False the first time and the body never runs.
-->

---
minutes: 3
---

# Trace squareRoot() one step at a time

<WhileTracer />

<!--
This interactive traces squareRoot(n) for any n from 0 to 50, chosen with the minus and plus buttons. The five lines of the function are shown, and Next step runs one line at a time: the line being run is outlined in indigo. On the while line, a badge shows whether the condition is True or False, and the sentence below gives the arithmetic, for example 3 * 3 = 9, which is <= 10: True. After counter += 1, Python jumps back to the while line. The boxes on the right show the value of counter, how many times the condition has been checked, and what the function returns.

For n = 10, the condition is checked four times, True for counter 1, 2 and 3 and False for 4, and the function returns 3. The number of checks grows with the square root of n: n = 50 needs eight checks. The last sentence also gives math.isqrt(n), Python's built-in integer square root, which always agrees.
-->

---
minutes: 2
---

# math.isqrt() computes the integer square root exactly

```python {all|1|3|4|5-6|all}
import math

print(math.isqrt(17))  # prints 4
big = (10**16 + 1)**2 - 1
print(math.isqrt(big))  # prints 10000000000000000
print(int(math.sqrt(big)))  # prints 10000000000000002
```

- `math.isqrt()` (Python 3.8+) gives exactly the integer square root, for **any size** of integer
- `math.sqrt()` works with floats, which have only about **16 digits** of precision

<!--
Since Python 3.8, the math module has a built-in integer square root, math.isqrt(), with an i for integer. It does exactly what squareRoot() does, but very fast, even for huge numbers.

Line 3 prints math.isqrt(17), which is 4. Line 4 makes a big number: (10^16 + 1)² − 1, one less than a perfect square, so its integer square root is exactly 10^16, a 1 followed by 16 zeros. Line 5 prints math.isqrt(big), which is 10000000000000000, correct. Line 6 uses the other approach from the previous slides, int(math.sqrt(big)), and prints 10000000000000002, which is wrong by 2. math.sqrt() turns the number into a float first, and floats keep only about 16 significant digits, so the last digits are lost.

For everyday numbers, int(math.sqrt(n)) and math.isqrt(n) agree; for large integers, only math.isqrt() is exact. Our squareRoot() is exact too, but for a 32-digit number it would need 10^16 trips around the loop.
-->

---
minutes: 1
---

# A program can guess our number from H, L and F answers

- We can write some Python that will guess what number we're thinking of between **1 and 100**
- Each time the program guesses a number, we will answer:
  - **H** If the number it guessed is too high
  - **L** If the number it guessed is too low
  - **F** If it found our number
- We have to use a **while** loop for this problem, since we have no way of knowing how many guesses it will take

<!--
Guessing game. We can write some Python that will guess what number we're thinking of between 1 and 100. Each time the program guesses a number, we will answer H if the number it guessed is too high, L if it is too low, and F if it found our number. We have to use a while loop for this problem, since we have no way of knowing how many guesses it will take: it depends on the number and on how lucky the guesses are.
-->

---
minutes: 4
---

# The guessing game keeps halving its range

- Make a variable holding the start of the range (1)
- Make a variable holding the end of the range (100)
- As long as the number hasn't been guessed:
  - Find the number in the middle of the range (by averaging the minimum and the maximum)
  - Ask the user if the number is right
  - If the number is too high, change the end of the range to the middle
  - If the number is too low, change the start of the range to the middle

<!--
Algorithm for the guessing game. Make a variable holding the start of the range, 1, and a variable holding the end of the range, 100. As long as the number hasn't been guessed: find the number in the middle of the range, by averaging the minimum and the maximum; ask the user if the number is right; if the number is too high, change the end of the range to the middle; if the number is too low, change the start of the range to the middle.

Each wrong guess roughly halves the range, so the program narrows 100 numbers down very quickly. This strategy is called binary search.

One version of the program that follows these steps exactly:

start = 1
end = 100
found = False
while not found:
    middle = (start + end) // 2
    answer = input('Is it ' + str(middle) + '? (H, L or F) ')
    if answer == 'F':
        found = True
    elif answer == 'H':
        end = middle
    elif answer == 'L':
        start = middle

The middle must be an integer, so the average uses integer division, //. That creates a problem with the steps as written: the range can stop shrinking. If the number is 100, the guesses go 50, 75, 87, 93, 96, 98, 99, and then start is 99 and end is 100. The middle, (99 + 100) // 2, is 99 again; the answer is L again; start becomes 99 again; and the program asks about 99 forever, never guessing 100. The fix is to leave out the number just ruled out: if the guess is too high, end = middle - 1, and if it is too low, start = middle + 1. With that change, every number from 1 to 100 is found in at most 7 guesses, because 2 to the power 7 is 128, more than 100.
-->

---
minutes: 3
---

# Play the guessing game against the algorithm

<GuessingGame />

<!--
This interactive plays the guessing game. Think of a number from 1 to 100. The bar shows the range from 1 to 100, with the current range from start to end in indigo, and the orange line marks the middle, which is the program's guess. Answer with the H, L and F buttons. The variables start, end, middle and guesses are shown under the bar, and the earlier guesses and answers are listed below them.

The range shrinks exactly as the algorithm on the previous slide says: too high sets end to the middle, and too low sets start to the middle. For most numbers this finds the answer in a handful of guesses; thinking of 37, the guesses are 50, 25 and 37. Some numbers can never be reached: thinking of 100, after 99 L the same guess, 99, comes up again, and the sentence at the bottom says the loop would run forever, the problem described in the notes of the previous slide. Start over resets the game.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# List Comprehensions

A loop inside the brackets builds a list in one line.

<!--
The third part is about list comprehensions, a short way to build a list by putting the loop inside the list's brackets.
-->

---
minutes: 1
---

# A list comprehension puts the loop inside the list

- What if we wanted a list with:
  - A bunch of perfect squares in it
  - A bunch of perfect squares of odd numbers
  - Any set of values that we could compute with a short loop
- We could create an empty list and add such things with a loop
- But Python has a tool called a **list comprehension** that lets you put the loop inside the list, generating the values all in one line

<!--
List comprehensions. What if we wanted a list with a bunch of perfect squares in it, a bunch of perfect squares of odd numbers, or any set of values that we could compute with a short loop? We could create an empty list and add such things with a loop and append(). But Python has a tool called a list comprehension that lets you put the loop inside the list, generating the values all in one line.
-->

---
minutes: 2
---

# A list comprehension for 10 perfect squares

**Code we already know using `append()`:**

```python {all|1|2|3|all}
values = []
for i in range(10):
    values.append(i**2)
```

**List comprehension version:**

```python
values = [i**2 for i in range(10)]
```

<p class="small">Both give <code>[0, 1, 4, 9, 16, 25, 36, 49, 64, 81]</code></p>

<!--
A list comprehension for 10 perfect squares. First is code we already know, using append(): line 1 makes an empty list, line 2 loops i over 0 to 9, and line 3 appends i squared; ** is Python's power operator. Below it is the list comprehension version: values = [i**2 for i in range(10)]. It reads almost like the loop: i squared, for each i in range(10). Both make the list [0, 1, 4, 9, 16, 25, 36, 49, 64, 81].
-->

---
minutes: 2
---

# A list comprehension for perfect squares of odd numbers

**Code we already know using `append()`:**

```python {all|1|2|3|4|all}
values = []
for i in range(10):
    if i % 2 == 1:
        values.append(i**2)
```

**List comprehension version:**

```python
values = [i**2 for i in range(10) if i % 2 == 1]
```

<p class="small">Both give <code>[1, 9, 25, 49, 81]</code></p>

<!--
A list comprehension for perfect squares of odd numbers. First, the append() version adds an if inside the loop: i % 2 == 1 is True when i is odd, so only odd values of i are squared and appended. Below it, the list comprehension version puts the same condition at the end: values = [i**2 for i in range(10) if i % 2 == 1]. Both make the list [1, 9, 25, 49, 81], the squares of 1, 3, 5, 7 and 9.
-->

---
minutes: 3
---

# Anatomy of a list comprehension: expression, for, iterable, if

<ComprehensionAnatomy />

<!--
List comprehension syntax. A list comprehension looks like: square brackets around an expression, then for i in iterable, then optionally if condition. The top row shows these parts. The expression part, in indigo, is any single Python expression that generates a value, and usually involves your iterating variable. You can use any variable; i here is just an example. The iterable, also in indigo, is anything a for loop can loop over, like a string, another list, or a range() function. The if condition part, in a dashed box, is optional.

Under the general form is the example values = [i**2 for i in range(10) if i % 2 == 1], followed by print(values), and its output, [1, 9, 25, 49, 81]. Clicking a part outlines it in the example and explains it.

For the required parts there is a button that leaves the part out and shows what Python 3 says. Without the brackets: SyntaxError: invalid syntax. Without for: SyntaxError: invalid syntax. Perhaps you forgot a comma?, because Python reads i**2 i as two values missing a comma. Without in: SyntaxError: 'in' expected after for-loop variables. Leaving out the optional if part is not an error: the output becomes all ten squares, [0, 1, 4, 9, 16, 25, 36, 49, 64, 81].

Note: the loop goes inside the brackets; read the example as "i squared, for each i in range(10), if i is odd".
-->

---
minutes: 3
---

# Example: keep only the planets with short names

- Given a list with all the planets' names, write a list comprehension that puts only those names whose **length is shorter than 6** into a new list

<!--
Example. Given a list with all the planets' names, write a list comprehension that puts only those names whose length is shorter than 6 into a new list.

One answer:

planets = ['Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune']
shortNames = [name for name in planets if len(name) < 6]

The expression is just name, because the names themselves go into the new list unchanged; the condition len(name) < 6 does the selecting. shortNames is ['Venus', 'Earth', 'Mars']: Venus and Earth have 5 letters and Mars has 4, while Saturn and Uranus have exactly 6, which is not shorter than 6.
-->

---
minutes: 3
---

# Try it: the same list as a loop and as a comprehension

<ComprehensionBuilder />

<!--
This interactive builds a list comprehension from parts. The first row picks the iterable, range(10) or the list of planets, which is then shown at the top; the second row picks the expression, and the third row an optional condition. The left box shows the program written with an empty list, a for loop, an if when there is a condition, and append(); the right box, outlined in orange, shows the same program as one list comprehension. Underneath is the resulting list, as Python prints it, and a sentence saying how many items passed the condition.

Choosing planets, the expression p and the condition len(p) < 6 gives the answer to the planets example, ['Venus', 'Earth', 'Mars']. Choosing range(10), i**2 and i % 2 == 1 gives the odd squares from the earlier slide. Changing only the expression, for example to len(p), changes what goes into the list but not which items are chosen.
-->

---
minutes: 2
---

# Dictionaries and sets have comprehensions too

```python {all|1|2|3-4|5-6|all}
planets = ['Mercury', 'Venus', 'Earth', 'Mars']
lengths = {name: len(name) for name in planets}
print(lengths)
# prints {'Mercury': 7, 'Venus': 5, 'Earth': 5, 'Mars': 4}
print({len(name) for name in planets})
# prints {4, 5, 7}
```

- **Dictionary comprehension**: curly braces and `key: value` before `for`
- **Set comprehension**: curly braces and one expression; a **set** keeps each value only once

<!--
The same idea works for dictionaries and sets, with curly braces instead of square brackets.

Line 1 makes a shorter list of planets. Line 2 is a dictionary comprehension: before for comes key: value, here name: len(name), so each planet's name becomes a key and its length the value. Lines 3 and 4 print and show {'Mercury': 7, 'Venus': 5, 'Earth': 5, 'Mars': 4}; the keys stay in the order they were added. Line 5 is a set comprehension: curly braces around a single expression. A set is a collection that keeps each value only once and has no order or indexes; Venus and Earth both have length 5, so the set of lengths has three values, printed as {4, 5, 7}, as the comment on line 6 shows. An optional if condition works in both, exactly as in a list comprehension.

Empty curly braces, {}, are an empty dictionary, not an empty set; an empty set is written set().
-->

---
minutes: 1
---

# List comprehensions are never necessary, but Python people love them

- List comprehensions are **never necessary**
- You can always build a list by appending
- However, list comprehensions can be **faster** because of internal mechanisms in Python
- They only take **a line** to write instead of three or four
- Python people love them, so you'll see them quite a bit in other people's code

<!--
Reflections on list comprehensions. List comprehensions are never necessary: you can always build a list by appending. However, list comprehensions can be faster because of internal mechanisms in Python: the loop runs inside Python's own machinery instead of calling append() over and over. They only take a line to write instead of three or four. And Python people love them, so you'll see them quite a bit in other people's code. A comprehension that no longer fits comfortably on one line is usually clearer written as a loop.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 4</div>

# Reading Data from the Internet

A file can live on another computer.

<!--
The fourth part is about reading data from the Internet: URLs, the JSON format, and the Python libraries that open a file from a URL.
-->

---
minutes: 1
---

# Files on the Internet can be opened by their URL

- Have you heard of the Internet?
- It's got a lot of data on it
- All that data is sitting on computers somewhere
- We often use a **URL** to give the location of files and other resources on the Internet
- It's possible to open a file remotely if you know its URL

<!--
Internet data. Have you heard of the Internet? It's got a lot of data on it, and all that data is sitting on computers somewhere. We often use a URL to give the location of files and other resources on the Internet. It's possible to open a file remotely if you know its URL, and then read it much like a file on our own computer.
-->

---
minutes: 2
---

# A URL names a protocol, host, resource and parameters

- URL is an abbreviation for **Uniform Resource Locator**
- Format: <span class="u pr">protocol</span> <span class="u ho">host</span> <span class="u re">resource</span> <span class="u pa">parameters</span>

<div class="urls">
  <div class="url"><span class="seg pr"><b>http</b><i>protocol</i></span><span class="sep">://</span><span class="seg ho"><b>faculty.otterbein.edu</b><i>host</i></span><span class="seg re"><b>/wittman1/comp1800/</b><i>resource</i></span></div>
  <div class="url"><span class="seg pr"><b>https</b><i>protocol</i></span><span class="sep">://</span><span class="seg ho"><b>www.youtube.com</b><i>host</i></span><span class="seg re"><b>/watch</b><i>resource</i></span><span class="sep">?</span><span class="seg pa"><b>v=GQf25_9NOts</b><i>parameters</i></span></div>
</div>

- Hosts are often given as **domains**
  - Top-level domain: `edu`
  - Second-level domain: `otterbein`
  - Subdomain: `faculty`

<style>
li { margin-top: 1px !important; margin-bottom: 1px !important; }
.u { font-weight: 700; padding: 0 6px; border-radius: 5px; }
.urls { display: flex; flex-direction: column; gap: 8px; margin: 6px 0 8px 28px; }
.url { display: flex; align-items: flex-start; font-family: var(--slidev-font-mono, monospace); font-size: 21px; }
.url .seg { display: flex; flex-direction: column; align-items: center; border-radius: 6px; padding: 1px 4px; }
.url .seg b { font-weight: 700; }
.url .seg i { font-style: normal; font-family: var(--slidev-font-sans, sans-serif); font-size: 18px; line-height: 1.1; }
.url .sep { padding: 1px 2px; color: var(--c-muted, #475569); }
.pr { background: #e2e8f0; color: #334155; }
.ho { background: var(--c-accent-soft, #eef2ff); color: var(--c-accent, #3730a3); }
.re { background: var(--c-accent-2-soft, #fff7ed); color: var(--c-accent-2, #c2410c); }
.pa { background: #ecfdf5; color: #047857; }
</style>

<!--
URL. URL is an abbreviation for Uniform Resource Locator. Its format is protocol, host, resource, parameters; on the slide each part has its own color, grey for the protocol, indigo for the host, orange for the resource and green for the parameters, and in the two example links each part is shaded in its color with its name underneath.

In the first example, http is the protocol, the set of rules for talking to the server; faculty.otterbein.edu is the host, the computer to ask; /wittman1/comp1800/ is the resource, the file or page on that computer; and there are no parameters. In the second example, https, a secure, encrypted version of http, is the protocol; www.youtube.com is the host; /watch is the resource; and after the question mark, v=GQf25_9NOts is a parameter, a name and a value, here naming which video to show.

Hosts are often given as domains, read from right to left. In faculty.otterbein.edu, the top-level domain is edu, for educational institutions; the second-level domain is otterbein, inside edu; and faculty is a subdomain inside otterbein.
-->

---
minutes: 2
---

# JSON stores dictionaries and lists as a string

- JSON is an industry standard data structure for **transmitting data** across network connections
- It uses **dictionaries and lists** to create hierarchical and structured repositories of data that can be accessed programmatically
- JSON data itself is always a **string**
- Example JSON data:

```text
'{"artist":"Led Zeppelin", "name":"Stairway to Heaven",
"length":"7:55", "year":1971}'
```

<!--
JSON, JavaScript Object Notation. JSON is an industry standard data structure for transmitting data across network connections. It uses dictionaries and lists, nested inside each other, to create hierarchical and structured repositories of data that can be accessed programmatically. JSON data itself is always a string: text that is sent over the network and then turned into dictionaries and lists by the program that receives it.

The example is one dictionary with four keys: "artist" with the value "Led Zeppelin", "name" with "Stairway to Heaven", "length" with the string "7:55", and "year" with the number 1971. It looks almost exactly like a Python dictionary; one difference is that JSON strings always use double quotes.
-->

---
minutes: 2
---

# urllib.request opens a URL; json converts it

- To open a file from the Internet with a URL called `url`:

```python {all|1|2|all}
import urllib.request
file = urllib.request.urlopen(url)
```

- Then, you can read from it like you would read another file
- To turn a JSON file with a URL called `url` into a Python object:

```python {all|1-2|3|4|5|all}
import json
import urllib.request
file = urllib.request.urlopen(url)
string = file.read()  # reads entire file into a single string
data = json.loads(string)  # turns JSON string into Python
```

<style>
li { font-size: 21px; margin-top: 1px !important; margin-bottom: 1px !important; }
.slidev-code { padding-top: 6px !important; padding-bottom: 6px !important; margin-top: 4px !important; margin-bottom: 4px !important; }
</style>

<!--
Libraries for remotely opening files. To open a file from the Internet with a URL called url, import urllib.request, a library that comes with Python, and call urllib.request.urlopen(url). Then, you can read from it like you would read another file.

To turn a JSON file with a URL called url into a Python object, also import json. After opening the URL, file.read() reads the entire file into a single string, and json.loads(string), load from a string, turns the JSON string into Python dictionaries and lists. Strictly, read() on a URL gives bytes rather than a string, but json.loads() accepts either. After that, data can be used with square brackets like any dictionary or list.
-->

---
minutes: 3
---

# Live earthquake data comes from a JSON file at the USGS

```python {all|1-2|3-4|5|6|7|8|9|10|11|12|all}
import json
import urllib.request
url = ('https://earthquake.usgs.gov/earthquakes/'
       'feed/v1.0/summary/4.5_month.geojson')
file = urllib.request.urlopen(url)
string = file.read()  # reads file into a string
data = json.loads(string)  # turns JSON string into Python
features = data['features']  # get list of features
for feature in features:
    properties = feature['properties']  # get all properties
    magnitude = properties['mag']  # get magnitude
    print(magnitude)
```

<style>
.slidev-code { font-size: 18px !important; line-height: 1.35 !important; }
</style>

<!--
Earthquake example. We can get a lot of earthquake data stored in a JSON file from the United States Geological Survey, the USGS, which publishes a feed of recent earthquakes. This URL lists every earthquake of magnitude 4.5 or more in the past month; the file is updated every few minutes, so the output is different each time the program runs.

Lines 1 and 2 import the two libraries. Lines 3 and 4 store the URL; it is too long for one line, so it is written as two strings inside parentheses, which Python joins into one string. Line 5 opens the URL, line 6 reads the whole file into a string, and line 7 turns it into Python. The result, data, is a dictionary. Line 8 gets the value of its key 'features', which is a list with one dictionary per earthquake. Line 9 loops over that list. Line 10 gets each earthquake's 'properties', another dictionary, and line 11 gets the value of its key 'mag', the magnitude, which line 12 prints. So the program prints one magnitude per line, for every earthquake in the feed.

The properties dictionary holds much more than the magnitude: for example 'place', a description of where it happened, and 'time'. The location itself is in each feature's 'geometry'.
-->

---
minutes: 1
---

# Next time: image processing

<div class="cols">
<div class="card blue">

### Next time

- Image processing
- Read sections 6.2 and 6.3

</div>
<div class="card orange">

### Reminders

- Read sections 6.2 and 6.3

</div>
</div>

<Credit />

<!--
Upcoming. Next time covers image processing: reading and changing the pixels of a picture.

Reminder: read sections 6.2 and 6.3 of the textbook.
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
