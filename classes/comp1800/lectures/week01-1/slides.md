---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1800 – Getting Started with Python
info: |
  We meet Python: where it came from, what an object is, and the tokens that
  every program is made of. Then we use IDLE to work with numbers, variables,
  operators, print, and comments, and we finish by drawing with a turtle.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1800</div>

# Every value in Python is an <span class="hl">object</span>

<p class="cover-course">Computing in Python</p>

<div class="cover-topics">
  <span>About Python</span>
  <span>Objects and tokens</span>
  <span>Variables and operators</span>
  <span>print and comments</span>
  <span>Turtle</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <rect x="70" y="70" width="180" height="180" fill="none" stroke="#3730a3" stroke-width="6" stroke-linecap="round" stroke-dasharray="720" stroke-dashoffset="150" />
    <g transform="translate(250 160) rotate(90)">
      <path d="M26 0 L-16 -17 L-8 0 L-16 17 Z" fill="#c2410c" stroke="#7c2d12" stroke-width="3" />
    </g>
    <text x="160" y="300" text-anchor="middle" class="cover-art-name">yertle</text>
  </svg>
</div>
</div>

<!--
This first Python lecture covers where Python came from, what an object is, how a program is built from tokens, and then the basics in IDLE: literals, variables, operators, integers and floating-point numbers, print, case sensitivity, whitespace and comments. It ends with turtle graphics.

The drawing on the right shows a turtle, the orange arrowhead named yertle, three quarters of the way through drawing a square in indigo.

CS2023 mapping (indicative, introductory coverage): primary knowledge areas are Software Development Fundamentals (SDF) and Foundations of Programming Languages (FPL), with one Society, Ethics, and Professionalism (SEP) touchpoint on who decides how an open-source language changes.

See also: last lecture on problem solving, and next lecture on functions and for loops.
-->

---
hide: true
minutes: 1
---

# By the end of today, you can do four things

<div class="card">

- **Name** the four properties of an object <span class="tag">FPL</span>
- **Classify** the tokens in a line of Python <span class="tag">FPL</span>
- **Evaluate** expressions with Python's operators <span class="tag">SDF</span>
- **Write** turtle method calls that draw a shape <span class="tag">SDF</span>

</div>

<!--
The four objectives: name the four properties every object has (identity, state, type and behavior); sort the pieces of a line of code into the five kinds of tokens; work out the value of an expression using Python's operators and their order; and write method calls that make a turtle draw a shape. The tags are CS2023 knowledge area codes: SDF is Software Development Fundamentals, FPL is Foundations of Programming Languages.

Evaluating expressions is the apply-level skill for today, and it is what the quiz in the middle of the lecture checks.
-->

---
hide: true
minutes: 1
---

# Last time: the syllabus and problem solving

<div class="card">

What did we talk about last time?

- Syllabus
- Problem solving

</div>

<!--
Last time we went over the syllabus and talked about problem solving: understanding a problem before trying to write code for it. Today we start writing Python.
-->

---
hide: true
layout: center
class: text-center
minutes: 1
---

# Questions?

<!--
Time for questions about the syllabus, the course, or last lecture's problem solving before starting on Python.
-->

---
hide: true
minutes: 2
---

# Predict first: what does this code print?

<div class="cols wide-left center">
<div>

```python
i = 42
i = 5
print(3 * i)
```

<p class="small">Decide with a neighbor, then click an answer.</p>

</div>
<div>

<Quiz
  :options="['126', '15', 'Error']"
  :answer="1"
  explain="It prints 15. The second line replaces 42 with 5, so 3 * i is 15."
/>

</div>
</div>

<!--
The code puts 42 into i, then puts 5 into i, then prints 3 times i. The answer is 15, because a Python variable holds whatever was most recently assigned to it; the 42 is gone.

126 would be right if i kept its first value, the way a variable in a math equation has one fixed value. It is not an error: giving a variable a new value is a normal thing to do in Python.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# Python, objects and programs

Where Python came from, and what a program is made of.

<!--
Part 1 of 4. It covers the history of Python, what an object is, and two ways of looking at a program: as objects that interact, and as text made of tokens.
-->

---
minutes: 2
---

# Python grew from a 1989 hobby project to version 3

<div class="py-hist">
<div>

- By **Guido van Rossum**, from 1989, in the Netherlands; named after *Monty Python's Flying Circus*
- **1991:** first release (v0.90), object-oriented
- **1994:** v1.0, functional programming
- **2000:** v2.0, list comprehensions, garbage collection
- **2008:** v3.0, fixed fundamental design flaws

</div>
<div class="py-photo">
  <img src="/guido.jpg" alt="Guido van Rossum, smiling, at the OSCON conference in 2006.">
  <p class="cap">Guido van Rossum, 2006: "Benevolent dictator for life" until 2018</p>
  <p class="credit">Photo: Doc Searls, <a href="https://commons.wikimedia.org/wiki/File:Guido_van_Rossum_OSCON_2006.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0/">CC BY-SA 2.0</a></p>
</div>
</div>

<style>
.py-hist { display: grid; grid-template-columns: 1fr 270px; gap: 24px; align-items: start; }
.py-hist li { font-size: 22px; line-height: 1.35; margin: 4px 0; }
.py-photo img { height: 230px; border-radius: 12px; margin: 0 auto; }
.py-photo p { margin: 4px 0 0; text-align: center; line-height: 1.25; font-size: 18px; color: var(--c-muted); }
.py-photo .cap { color: var(--c-ink); }
</style>

<!--
Python was developed by Guido van Rossum, beginning in 1989 in the Netherlands. It is named after the British comedy show Monty Python's Flying Circus, not the snake.

The first version was released in 1991 as version 0.90, and it was already object-oriented. Version 1.0 came in 1994 and added functional programming features. Version 2.0 in 2000 added list comprehensions and garbage collection, which means Python frees memory that is no longer used without the programmer having to do it. Version 3.0 in 2008 fixed fundamental language design flaws; it was not fully compatible with version 2, and Python 3 is the version we use.

The photo shows Guido van Rossum in 2006. For many years he had the title "Benevolent dictator for life", meaning he had the final say on changes to the language, until he stepped down from that role in 2018.

Photo by Doc Searls, from Wikimedia Commons, licensed CC BY-SA 2.0.
-->

---
minutes: 2
---

# Everything in Python is an object with four properties

<div class="props">
<div class="card blue">

**Identity**

Similar to a name

</div>
<div class="card blue">

**State**

The values inside

</div>
<div class="card orange">

**Type**

Classification of the object

</div>
<div class="card orange">

**Behavior**

What it can do with its state: **methods**

</div>
</div>

<style>
.props { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 12px; }
.props .card p { margin: 4px 0; }
</style>

<!--
In Python, everything is an object. But what is an object? Every object has four properties.

Identity is similar to a name: it is what makes this object this particular object and not another one. State is the values inside the object. Type is the classification of the object, the kind of thing it is, such as an integer or a turtle. Behavior is the stuff an object can do with its state; these actions are called methods.

At the end of today we will meet a turtle object: its identity is the turtle we named, its state includes where it is and which way it points, its type is Turtle, and its behavior includes methods like forward and left.
-->

---
minutes: 1
---

# A program can be read as objects or as text

<div class="cols">
<div class="card orange">

### Object-oriented view

A specification of **objects** and how they **interact**

</div>
<div class="card blue">

### Text view

A sequence of **characters** (Unicode, ASCII, other) that follow rules of structure

</div>
</div>

<!--
There are two ways to look at a program. From the object-oriented perspective, a program is a specification of objects and how they interact.

Another way of looking at a program is as a sequence of characters that follow certain rules of structure. The characters can come from Unicode, ASCII or another character set. ASCII is a standard that gives a number to each English letter, digit and symbol; Unicode extends that idea to the characters of every writing system. The next slides take this text view.
-->

---
minutes: 1
---

# Python has a grammar, just like English

| | English | Python |
| --- | --- | --- |
| Made of | sentences | programs |
| Built from | words | **tokens** |
| Rules | grammar: `<subject> <predicate>` | grammar |

<div class="callout">Most programming languages have five kinds of tokens.</div>

<!--
English is composed of sentences made up of words that follow a certain grammar; for example, a sentence is a subject followed by a predicate. Python is composed of programs made up of tokens that follow a certain grammar.

A token is the smallest meaningful piece of a program, the way a word is the smallest meaningful piece of a sentence. There are five kinds of tokens in most programming languages, on the next slide.
-->

---
minutes: 2
---

# Every program is built from five kinds of tokens

| Token | What it is | Example |
| --- | --- | --- |
| **Literals** | Values from some built-in type | `115` `'Hi!'` |
| **Identifiers** | Names used for things | `i` `yertle` |
| **Keywords** | Identifiers with special meaning | `import` |
| **Operators** | Computational actions | `+` `*` |
| **Separators** | Punctuation | `(` `)` `,` |

<p class="small">White space and comments also play a role.</p>

<!--
The five kinds of tokens. Literals are values from some built-in type, such as the number 115 or the text 'Hi!'. Identifiers are names used for things, such as a variable called i or a turtle called yertle. Keywords are identifiers with a special meaning in the language, such as import; you cannot use them as your own names. Operators are computational actions, such as plus and times. Separators are punctuation, such as parentheses and commas.

White space also plays a role, as do comments; both come up later today. All of the examples in the table appear later in this lecture.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# Examples with IDLE

Values, variables and operators, typed one line at a time.

<!--
Part 2 of 4. Every example in this part is typed into IDLE, the program that comes with Python.
-->

---
minutes: 2
---

# IDLE runs one line at a time or a whole file

<div class="cols">
<div class="card blue">

### Interactive

- Every line you type is executed
- Called a **read-eval-print loop** (**REPL**)

</div>
<div class="card orange">

### Run a file

- Runs a file written earlier
- How you will turn in most assignments

</div>
</div>

<p class="small">I will use IDLE for all examples in class. Other Python IDEs exist, some with more power, but IDLE comes with Python.</p>

<!--
IDLE is used for all examples in class. There are other Python IDEs, which stands for integrated development environments, and some have more power, but IDLE comes with Python.

You can use IDLE interactively: every line you type in is executed right away. This is called a read-eval-print loop, or REPL: Python reads a line, evaluates it, prints the result, and loops back for the next line.

You can also have IDLE run a file that was written earlier. This is how you will turn in most of your assignments. Both ways of running IDLE are useful.
-->

---
minutes: 1
---

# A literal is a concrete value of a type

- Each type has a number of literals
- Integer literals look exactly as you would expect:

```python
115
-9837461
2
```

<!--
Each type has a number of literals associated with it. A literal is a concrete value within a given type, written directly in the code.

Literals for the integer type are numbers exactly like what you would expect: 115, minus 9837461, and 2. Integers are whole numbers, positive, negative or zero.
-->

---
minutes: 1
---

# The REPL shows the result of each line you type

<div class="cols center">
<div>

- Type literals and operations
- See the results

</div>
<div>

```python
>>> 5
5
>>> 4 - 10
-6
```

</div>
</div>

<!--
Let's start by using IDLE as a REPL. We can type literals and operations and see what the results are.

The three greater-than signs are IDLE's prompt; they are not typed. Typing 5 gives back 5, because a literal evaluates to itself. Typing 4 minus 10 gives minus 6.
-->

---
minutes: 2
---

# A variable is a named box that holds a value

<div class="cols center">
<div>

- Its **name** is an identifier
- Its **type** is whatever you most recently put into it

```python
>>> i = 42
>>> 3 * i
126
```

</div>
<div class="mem" role="img" aria-label="A box named i holding the value 42.">
  <div class="mem-row"><span class="mem-label">i</span><span class="mem-value">42</span></div>
</div>
</div>

<!--
It is also possible to create variables for each data type. Think of a variable as a box that you can put values into. The name of a variable is an identifier. The type of a variable is whatever you have most recently put into it.

The code creates a variable called i that currently holds an integer, 42. Then we multiply i by 3, and the REPL shows 126. The diagram shows the box named i holding 42.
-->

---
minutes: 2
---

# Assignment with = changes what a variable holds

<div class="cols center">
<div>

- Not like a variable in math, which has a fixed (but unknown) value
- A line of code can **change** it

</div>
<div>

```python {1-3|4-6}
>>> i = 42
>>> 3 * i
126
>>> i = 5
>>> 3 * i
15
```

</div>
</div>

<!--
Python variables are not like variables in math, which have a fixed but unknown value. Instead, a Python variable can be changed by a line of code. We use the assignment operator, the equals sign, to change the value of a variable.

The first click highlights the first three lines: i is 42, so 3 times i is 126. The second click highlights the last three: i is assigned 5, so the same expression, 3 times i, now gives 15.

The equals sign in Python does not mean "is equal to"; it means "put the value on the right into the box on the left".
-->

---
minutes: 2
---

# Variable names should be descriptive

<div class="cols">
<div>

- Start with a **letter** or **underscore**, then letters, underscores or numbers
- **No spaces**
- The book uses **camel case**: `awesomeVariable`

<p class="small">PEP 8 style writes <code>awesome_variable</code>; we follow the book.</p>

</div>
<div>

<div class="card blue">

**Legal**

```python
awesomeVariable = 15
rainfall = 2.61
top10 = 21
```

</div>
<div class="card orange" style="margin-top: 10px">

**Illegal**

```python
5fingers = 19
first number = 42
```

</div>
</div>
</div>

<!--
Mathematicians often use really short variable names like x or y. In Python, variable names can be longer, so choose names that are descriptive. Variable names have to start with a letter or an underscore, and then can have letters, underscores or numbers. Spaces are not allowed in a variable name.

The book uses camel case: to make it more readable, each word after the first in a multi-word variable name is capitalized, as in awesomeVariable.

The legal names are awesomeVariable, rainfall and top10. 5fingers is illegal because it starts with a digit, and "first number" is illegal because it contains a space.

Many Python programmers use a different style, snake case, recommended by the official Python style guide PEP 8: words in lower case separated by underscores, as in awesome_variable. Both work; this course follows the book's camel case.
-->

---
minutes: 2.5
---

# Python has seven arithmetic operators

| Operator | Operation | Example | Result |
| --- | --- | --- | --- |
| `+` | Add | `5 + 7` | `12` |
| `-` | Subtract | `5 - 7` | `-2` |
| `*` | Multiply | `5 * 7` | `35` |
| `//` | Integer division (round down) | `5 // 7` | `0` |
| `/` | Regular division | `5 / 7` | `0.7142857142857143` |
| `%` | Modulo (remainder) | `5 % 7` | `5` |
| `**` | Exponentiation | `5 ** 7` | `78125` |

<style>
table { font-size: 22px; }
td, th { padding-top: 4px !important; padding-bottom: 4px !important; }
</style>

<!--
Python has a number of operators that work with integers and floating-point, or decimal, numbers. Every example uses 5 and 7.

Plus adds: 12. Minus subtracts: minus 2. Star multiplies: 35. Two slashes is integer division, which rounds down: 5 divided by 7 is less than 1, so the result is 0. One slash is regular division and gives 0.7142857142857143. Percent is modulo, the remainder after integer division: 7 goes into 5 zero times with 5 left over, so the result is 5. Two stars is exponentiation: 5 to the power 7 is 78125.

The two kinds of division are easy to mix up: two slashes always round down to a whole number, one slash gives a floating-point number.
-->

---
minutes: 2
---

# Order of operations decides what happens first

| Operator | Operation | Evaluation order |
| --- | --- | --- |
| `()` | Parentheses | Left to right |
| `**` | Exponentiation | Right to left |
| `*` `//` `/` `%` | Multiplication and division | Left to right |
| `+` `-` | Addition and subtraction | Left to right |

```python
>>> 3 * (4 + 2) / 8
2.25
```

<!--
You can write complicated expressions. Just like in math, there is an order of operations that determines which operations happen first. The table lists them from first to last: parentheses, then exponentiation, then multiplication and the three kinds of division, then addition and subtraction.

Within one level, operations are done left to right, except exponentiation, which is done right to left: 2 ** 3 ** 2 is 2 to the power 9, which is 512.

In the example, the parentheses come first, so 4 + 2 is 6. Then 3 * 6 is 18 and 18 / 8 is 2.25, working left to right.
-->

---
minutes: 2
---

# Check: what is the value of 7 // 2 + 2 ** 3?

<div class="cols wide-left center">
<div>

```python
>>> 7 // 2 + 2 ** 3
```

<p class="small">Use the order of operations from the last slide.</p>

</div>
<div>

<Quiz
  :options="['11', '11.5', '125']"
  :answer="0"
  explain="11. 2 ** 3 is 8 and 7 // 2 is 3 (rounded down); then 3 + 8 is 11."
/>

</div>
</div>

<!--
The answer is 11. Exponentiation comes first, so 2 ** 3 is 8. Integer division comes next: 7 // 2 is 3.5 rounded down, which is 3. Addition comes last: 3 + 8 is 11.

11.5 is what you get with regular division, 7 / 2 + 8, which mixes up the two division operators. 125 is what you get by adding first, (3 + 2) ** 3, which ignores the order of operations.
-->

---
minutes: 2
---

# Floating-point numbers store a fractional part, approximately

<div class="cols center">
<div>

- **Integers** are exact; **floating-point** numbers are approximate
- The decimal point can "float"
- `e` means "times 10 to the power"

</div>
<div>

```python
>>> 3.14159
3.14159
>>> 1.75e7
17500000.0
```

</div>
</div>

<!--
You will use integers often in programming; they are surprisingly versatile. Sometimes, however, you need to represent numbers with a fractional part. Such numbers are called floating-point numbers in computer science, because they store a representation of a number with a floating, or moving, decimal point.

Integers in Python are exact, but floating-point numbers are approximate: the computer stores the closest value it can, which is very close but not always exactly right.

You can write floating-point numbers normally, as in 3.14159, or in scientific notation, where a number after e means multiplied by 10 raised to that number. 1.75e7 is 1.75 times 10 to the 7th, which is 17500000.0.
-->

---
minutes: 1.5
---

# float, int and round convert between number types

<p class="small">In math, 3 and 3.0 are the same. In Python, the difference is there, but it is subtle.</p>

| Function | Description | Example | Result |
| --- | --- | --- | --- |
| `float(number)` | Convert to floating-point | `float(15)` | `15.0` |
| `int(value)` | Convert to integer, dropping fractional part | `int(2.7)` | `2` |
| `round(value)` | Round to the nearest integer | `round(2.7)` | `3` |

<!--
In math, there is no difference between 3 and 3.0. In Python, the difference is there, but it is subtle: 3 is an integer and 3.0 is a floating-point number. You can convert between integers and floating-point values using these functions.

float of 15 converts to floating-point and gives 15.0. int of 2.7 converts to an integer by dropping the fractional part, giving 2; it does not round. round of 2.7 rounds to the nearest integer, giving 3.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# A few Python details

Output, order, capital letters, spaces and comments.

<!--
Part 3 of 4. Small rules about writing Python that matter in every program: printing, the order statements run in, case sensitivity, whitespace, and comments.
-->

---
minutes: 2
---

# print() displays whatever is inside its parentheses

```python
print('43 eggplants')  # text
print(43)              # integer
print(23.984)          # floating-point
print(5 + 7j)          # complex number
```

**More than one argument** goes on one line, with a space between each one:

<div class="cols center">
<div>

```python
print(99, 'red', 'balloons')
```

</div>
<div>

Output: `99 red balloons`

</div>
</div>

<!--
Basic output is done with print. Put what you want to print inside the parentheses.

You can print any text enclosed in single or double quotes, such as '43 eggplants'; any integer, such as 43; any floating-point number, such as 23.984; and even complex numbers, such as 5 + 7j, where j is Python's symbol for the imaginary unit.

If you want multiple things to go on the same line, you can use print with more than one argument, separated by commas: print(99, 'red', 'balloons'). By default, they are printed with a space between each one, so the output is 99 red balloons.
-->

---
minutes: 1
---

# Statements run in order, one by one

<div class="cols center">
<div>

```python
print('Hello, world!')
print('Hello, galaxy!')
print('Goodbye, world!')
```

</div>
<div>

- Each statement is an instruction to the computer
- They run **in order**, top to bottom

</div>
</div>

<!--
Instead of one print statement, we can have several. Each statement is an instruction to the computer, and they are carried out in order, one by one. This is called sequencing.

The program prints Hello, world! first, then Hello, galaxy!, then Goodbye, world!, each on its own line.
-->

---
minutes: 1
---

# Python is case sensitive: Print is not print

<div class="cols">
<div class="card blue">

**Works**

```python
print('Word!')
```

</div>
<div class="card orange">

**Error**

```python
Print('Word!')
```

</div>
</div>

<!--
Python is a case-sensitive language: capital and lower-case letters are different. print with a lower-case p is the built-in print function, so print('Word!') prints correctly. Print with a capital P is a different name that Python does not know, so Print('Word!') causes an error.

The same rule applies to variable names: rainfall and Rainfall are two different variables.
-->

---
minutes: 2
---

# Spaces inside a line are ignored; at the start, they matter

<div class="cols">
<div>

These two lines are the same:

```python
print('Hello, world!')
print    (   'Hello, world!'   )
```

</div>
<div>

This causes an error:

```python
    print('Hello, world!')
```

</div>
</div>

<div class="callout">Indentation is important in Python, so don't indent without reason!</div>

<!--
Python does not care about whitespace within a line of code. print('Hello, world!') is the same as print followed by spaces, an opening parenthesis, more spaces, the text, more spaces and a closing parenthesis.

However, whitespace at the beginning of a line of code matters. The line on the right starts with four spaces before print, and that causes an error: an indentation error.

Indentation is important in Python, because Python uses it to group lines together, as we will see with loops. So don't indent without a reason.
-->

---
minutes: 1
---

# Comments are notes in the code that do not change the program

- Programs can be confusing
- Leave notes for yourself or anyone reading your code
- Comments appear in the code but do not affect the final program

<!--
Programs can be confusing. Sometimes you want to leave notes for yourself or for anyone else who is reading your code. The standard way to do this is by using comments. Although comments appear in the code, they do not affect the final program: Python skips them when it runs the code.
-->

---
minutes: 2
---

# Use `#` for one line, `'''` for a whole block

<div class="cmt">
<div>

**Single line:** everything after `#`

```python
print('Hi!') # this is a comment
```

</div>
<div>

**Comment out a section:** `'''` before and after

```python
'''
print('Hi!')
print('Bye!')
print('No one will see this!')
'''
```

</div>
</div>

<style>
.cmt > div { display: grid; grid-template-columns: 330px 1fr; gap: 20px; align-items: start; }
.cmt > div > p { margin-top: 10px; }
.cmt > div + div { margin-top: 14px; }
</style>

<!--
Single-line comments use the hash sign. Everything after the hash is a comment and does not affect the execution of the program. In the example, print('Hi!') runs and prints Hi!, and "this is a comment" is ignored.

Sometimes you want to comment out a section of code to see what happens if it does not run. To do that in Python, put three apostrophes on a line by themselves before the code and another three after. In the example, none of the three print statements runs, so nothing is printed.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 4</div>

# Turtle

Drawing pictures by giving a turtle object instructions.

<!--
Part 4 of 4. A turtle is our first object with methods: we will tell it to move and turn, and it draws as it goes.
-->

---
minutes: 2
---

# Import turtle, then create a turtle object

- Turtle lets us draw simple pictures in Python
- First, **import** the turtle library
- Then, **create** a turtle (I name mine `yertle`)

```python
>>> import turtle
>>> yertle = turtle.Turtle()
```

<p class="small">Don't worry too much about this syntax yet.</p>

<!--
Turtle is a tool that lets us draw simple pictures in Python. To use turtle, we first have to import the turtle library, which makes its code available to our program; import is one of the keywords from the token table.

Then we have to create a turtle. The second line creates a new Turtle object and puts it in a variable named yertle; you can name yours any legal variable name. The syntax, turtle dot Turtle with parentheses, will make more sense later in the course.
-->

---
minutes: 2
---

# A method call tells an object to do something

<div class="cols center">
<div>

- **Methods** tell the turtle to do things or ask it questions
- Extra information in the parentheses: **parameters**

</div>
<div>

```python
>>> yertle.forward(100)
```

<p class="small">
<b>yertle</b> = the turtle ·
<b>.</b> = dot ·
<b>forward</b> = the method ·
<b>100</b> = parameter
</p>

</div>
</div>

<!--
A turtle object has methods. Methods let us tell the turtle to do things or ask it questions.

To call a method, you write the name of the turtle (yertle, in this case), then a dot, then the name of the method you want, then parentheses, sometimes with information between the parentheses. That extra information is called parameters.

For example, to make yertle move forward 100 steps, type yertle.forward(100). Here yertle is the object, forward is the method, and 100 is the parameter: how far to move.
-->

---
minutes: 2
---

# Eight turtle methods move, turn, draw and report

| Method | Parameter | Description |
| --- | --- | --- |
| `forward()` | Distance | Move forward |
| `backward()` | Distance | Move backward |
| `left()` | Angle | Turn counter-clockwise |
| `right()` | Angle | Turn clockwise |
| `up()` | None | Pick up the turtle's tail (stop drawing) |
| `down()` | None | Put down the turtle's tail (draw again) |
| `heading()` | None | Return the angle the turtle is pointing |
| `position()` | None | Return the position of the turtle |

<style>
table { font-size: 21px; }
td, th { padding-top: 3px !important; padding-bottom: 3px !important; }
</style>

<!--
The book has a much longer list, but here are a few useful turtle methods.

Each method name is written with parentheses, because calling a method always needs them, even when nothing goes inside. forward() and backward() take a distance and move the turtle forward or backward. left() and right() take an angle in degrees; left() turns counter-clockwise and right() turns clockwise. up() picks up the turtle's tail so it stops drawing, and down() puts the tail down so it draws again; neither takes a parameter, but the empty parentheses are still required, as in yertle.up(). heading() and position() also take no parameter; they are questions, and they return the angle the turtle is pointing and the turtle's position.
-->

---
minutes: 3
---

# Practice: draw a square centered in the drawing space

<TurtleDemo />

<!--
The task: get the turtle to draw a square whose center is the center of the drawing space.

The turtle starts at the center, position (0, 0), pointing right, which is heading 0, with its tail down. Moving forward 100 and turning left 90, four times, draws a square, but that square has its corner at the center, not its center there.

One solution for a square with sides of 100: first lift the tail with up, then move to a corner of the square, for example backward 50, then right 90 and forward 50, which puts the turtle at (-50, -50). Turn left 90 to point right again, put the tail down with down, and then repeat forward 100 and left 90 four times. The square runs from -50 to 50 in both directions, so its center is (0, 0).

The interactive works like the turtle module: the canvas shows x and y from -200 to 200 with (0, 0) in the center. The sliders set the distance and the angle; each button performs one method and adds the matching Python call to the list, such as yertle.forward(100). The heading and position buttons show the value the method would return. The orange arrowhead is the turtle; it is drawn as a dashed outline while its tail is up. The sentence under the buttons always states the position, heading, tail and number of lines drawn. Reset starts over.
-->

---
hide: true
minutes: 2
---

# Who decides how an open-source language changes?

<div class="cols center">
<div class="card orange">

- Python is **free and open source**: anyone can use, read and change it
- 1991–2018: one "benevolent dictator for life"
- Since 2019: an elected **steering council**

</div>
<div>

**Discuss:** millions of people depend on Python. Who should get a say in changing it?

</div>
</div>

<!--
Society, ethics, and professionalism touchpoint. Python is free and open-source software: anyone can download it, use it, read its source code and propose changes. From its first release until 2018, Guido van Rossum had the final say on changes, as the "benevolent dictator for life". After he stepped down in 2018, the Python community voted for a new model, and since 2019 an elected steering council of five people makes those decisions.

Millions of people, from students to scientists to large companies, depend on Python. A change can break programs that others rely on, so deciding how a shared tool changes is a question of responsibility to its users, not only of technical design.

See also: the Software Development and Open Source module.
-->

---
hide: true
minutes: 2
---

# Five things to remember from today

- Every object has **identity, state, type** and **behavior**
- Programs are built from **five kinds of tokens**
- `=` puts a new value in a variable; `//` rounds down, `/` does not
- Python is **case sensitive** and indentation matters
- A **method call** is `object.method(parameters)`

<!--
Summary. One: everything in Python is an object, with identity, state, type and behavior. Two: programs are built from literals, identifiers, keywords, operators and separators. Three: the assignment operator puts a new value into a variable, and integer division rounds down while regular division gives a floating-point result. Four: Python is case sensitive, and whitespace at the start of a line matters. Five: a method call is the object's name, a dot, the method name and parentheses with any parameters, as in yertle.forward(100).
-->

---
hide: true
minutes: 0
---

# How this lecture connects to CS2023

<div class="card small" style="color: var(--c-ink)">

- **Primary areas:** Software Development Fundamentals (SDF), Foundations of Programming Languages (FPL)
- **Competency:** evaluate arithmetic expressions using operator precedence
- **Dispositions:** meticulous (case and indentation), persistent (turtle practice)
- **Society and ethics:** governance of open-source software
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

# Next time: functions and for loops

<div class="cols">
<div class="card blue">

### Next time

- Functions
- `for` loops

</div>
<div class="card orange">

### Reminders

- Review Chapter 1 of the textbook
- Come to class ready to program in IDLE

</div>
</div>

<Credit />

<!--
Next time we cover functions and for loops. Reminders: review Chapter 1 of the textbook, and come to class ready to program in IDLE.

See also: a for loop will let the turtle draw the square's four sides without typing the same two lines four times.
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
