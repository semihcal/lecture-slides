---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1800 – Input and Type Conversion
info: |
  We read what the user types with input() and turn that text into numbers
  with int() and float(). Then we put it all together in a short program that
  asks for a number and prints its square.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1800</div>

# input() reads text; int() and float() <span class="hl">make it a number</span>

<p class="cover-course">Computing in Python</p>

<div class="cover-topics">
  <span>print()</span>
  <span>input()</span>
  <span>int()</span>
  <span>float()</span>
  <span>str()</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <defs>
      <marker id="cover-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto">
        <path d="M0,0 L10,5 L0,10 z" fill="#3730a3" />
      </marker>
    </defs>
    <rect x="8" y="12" width="304" height="64" rx="12" fill="#0f172a" />
    <text x="24" y="52" style="font-family: var(--slidev-font-mono, monospace); font-size: 20px; fill: #f8fafc">Number? </text>
    <text x="128" y="52" style="font-family: var(--slidev-font-mono, monospace); font-size: 20px; font-weight: 700; fill: #fde68a">7</text>
    <path d="M160 76 L160 118" stroke="#3730a3" stroke-width="4" marker-end="url(#cover-arrow)" />
    <rect x="96" y="122" width="128" height="52" rx="12" fill="#fff7ed" stroke="#c2410c" stroke-width="3" />
    <text x="160" y="157" text-anchor="middle" class="cover-art-obj">'7'</text>
    <text x="236" y="156" style="font-size: 18px; fill: #475569">str</text>
    <path d="M160 174 L160 222" stroke="#3730a3" stroke-width="4" marker-end="url(#cover-arrow)" />
    <text x="172" y="205" style="font-family: var(--slidev-font-mono, monospace); font-size: 18px; fill: #3730a3">int()</text>
    <rect x="96" y="226" width="128" height="52" rx="26" fill="#eef2ff" stroke="#3730a3" stroke-width="3" />
    <text x="160" y="261" text-anchor="middle" class="cover-art-name">7</text>
    <text x="236" y="260" style="font-size: 18px; fill: #475569">int</text>
  </svg>
</div>
</div>

<!--
This lecture is about input: reading what the user types with the input() function. Because input() always gives back text, the lecture also covers type conversion with int(), float() and str(), and ends by putting everything together in a program that asks for a number and prints its square.

The drawing on the right shows the idea. At the top is a dark console window with the prompt Number? and the user's answer, 7. An arrow leads down to an orange box holding '7' in quotes, labeled str: what input() gives back is a string. A second arrow, labeled int(), leads to a rounded indigo box holding the number 7, labeled int: after conversion, it is a whole number that can be used in arithmetic.

CS2023 mapping (indicative, introductory coverage): Software Development Fundamentals (SDF) for console input and output, data types, and explicit type conversion.

See also: last lecture on strings, indexing and slicing; next lecture on character functions and encryption.
-->

---
minutes: 1
---

# Last time: strings and their operations

<div class="card">

What did we talk about last time?

- Strings
  - Concatenation (`+`)
  - Length (`len()`)
  - Indexing (`[]`)
  - Slicing (`[:]`)
  - Checking for a substring (`in`)

</div>

<!--
Last time covered strings: concatenation with +, which joins two strings; len(), which gives the number of characters; indexing with square brackets, which picks out one character, starting from 0 at the front or -1 at the back; slicing with a colon inside the brackets, which takes a part of a string from a start index up to, but not including, an end index; and in, which checks whether one string appears inside another. Today's input() function gives back a string, so all of these apply to what the user types.
-->

---
layout: section
minutes: 0.5
---

# Input

<!--
So far, programs have only shown things to the user. Input lets the user give information to the program while it runs.
-->

---
minutes: 2
---

# print() gives output; input() reads it back in

<div class="cols center">
<div>

- To output stuff, we just use `print()`
- What about input?
- Input isn't much harder! It uses a function called `input()`

</div>
<div>

```python {all|1|2|all}
print('Flip mode is the squad!')
print(35)
```

<p class="small">Output:</p>

```text
Flip mode is the squad!
35
```

</div>
</div>

<!--
We have got output: to output stuff, we just use print(). Each click highlights the next line. Line 1 prints the string Flip mode is the squad!, and line 2 prints the number 35. print() works with any type of value, and each call prints on its own line, as the output underneath shows.

What about input? Input is not much harder! It uses a function called input(), on the next slide.
-->

---
minutes: 2
---

# input() shows a prompt and stores what the user types

- Call `input()` with the message you want the user to respond to
- The user types a response and hits **Enter**
- The line they typed is stored in the variable on the left of `=`, here `name`

```python
name = input('What is your name? ')
```

<p class="small">Console: <code>What is your name? </code><b>Ada</b> → <code>name</code> holds <code>'Ada'</code></p>

<!--
To read input from the keyboard, you call the input() function, putting inside the parentheses the message you want the user to respond to. This message is called the prompt.

This code, for example, will print What is your name? and allow the user to type a response. Once the user types the response, they should hit Enter. The line typed in by the user will be stored in whatever variable you use on the left of the equal sign, in this case name. The line under the code shows an example: the user types Ada, so name holds the string 'Ada'.

The prompt ends with a space after the question mark. input() does not add one, so without it the user's typing would start right against the question mark.
-->

---
minutes: 2
---

# input() always gives back a string; int() and float() convert it

- Input only gives back a **string**: if the user enters `42`, you get `'42'`, not the number 42
- `int()` converts text to an **integer**
- `float()` converts text to a **floating-point** value

```python {all|1|2|all}
years = int(input('How old are you? '))
rate = float(input('What is the interest rate? '))
```

<!--
Reading the input is easy, but it only gives back a string, that is, text information. If the user enters 42, you do not get the number 42, you get the string '42'. The string '42' cannot be used in arithmetic: '42' + 1 is a TypeError.

If you want to convert the text to an integer, you use the int() function. If you want to convert the text to a floating-point value, you use the float() function. Each click highlights the next line.

Line 1 asks How old are you?, and int() turns the answer into a whole number stored in years: typing 19 stores the integer 19. Line 2 asks What is the interest rate?, and float() turns the answer into a decimal number stored in rate: typing 4.5 stores 4.5. The calls are nested: Python runs the inner call, input(), first, then passes the string it returns to int() or float().
-->

---
minutes: 3
---

# int(), float() and str() convert between types

- `str()` turns other types into **text**
- These functions convert types into each other anywhere, not only during input

```python {all|1|2|3|4|5|6|7|all}
x = 3.1459
n = int(x) # n now contains 3
text = '6.02'
number = float(text)
moreText = str(number) # back to string
word = 'goats'
value = int(word) # causes error
```

<!--
The str() conversion function turns other types into text. These conversion functions can be used to convert different types into each other, not only during input. Each click highlights the next line.

Line 1 stores the float 3.1459 in x. Line 2 converts it with int(), which keeps only the whole-number part, so n now contains 3. int() cuts off the decimals; it does not round, so int(3.99) is also 3.

Line 3 stores the string '6.02' in text, and line 4 converts it with float(), so number holds the floating-point value 6.02. Line 5 converts that number back to a string with str(), so moreText holds '6.02' again.

Line 6 stores the string 'goats' in word. Line 7 causes an error, because 'goats' is not a whole number written in digits: Python stops with ValueError: invalid literal for int() with base 10: 'goats'. The same error happens for int('3.5'), because int() only accepts text that looks like a whole number; float('3.5') works.
-->

---
minutes: 2
---

# Putting it all together: square a number

```python {all|1|2|3|all}
number = int(input('What number do you want? '))
result = number * number
print('Your number squared is', result)
```

<p class="small">Console, if the user types 7:</p>

```text
What number do you want? 7
Your number squared is 49
```

<!--
Putting it all together. Each click highlights the next line.

Line 1 prints the prompt What number do you want?, waits for the user to type a response and press Enter, converts the string they typed into an integer with int(), and stores it in number. Line 2 multiplies number by itself and stores the product in result. Line 3 prints the text Your number squared is followed by the result. When print() is given several values separated by commas, it prints them all on one line with a space between them, so no str() conversion is needed here.

The console underneath the code shows a run where the user types 7: the program prints Your number squared is 49. If the user typed something that is not a whole number, such as 3.5 or goats, line 1 would stop with a ValueError. The next slide lets you try that.
-->

---
minutes: 4
---

# Try it: follow your input through the program

<InputSimulator />

<!--
This interactive runs the program from the last slide in a pretend console.

At the top, the Convert with buttons choose what goes around input() on line 1: nothing, int() or float(). The three-line program underneath changes to match. Below it is a dark console showing the prompt What number do you want? and a box to type the response into; pressing Enter or the Enter button runs the program. The Try buttons fill in sample inputs: 42, 3.5, goats and -7.

On the right, a table follows the value through the program: the string input() returns, always shown in quotes; the value stored in number and its type; and the result of number * number. The sentence underneath explains what happened, and a line that causes an error is outlined in orange.

With int() and the input 42, input() returns '42', int() turns it into the integer 42, and the program prints Your number squared is 1764. With int() and 3.5 or goats, line 1 stops with ValueError: invalid literal for int() with base 10, followed by the text in quotes, and lines 2 and 3 never run. With float(), 3.5 becomes 3.5 and the result is 12.25, and 42 becomes 42.0 with result 1764.0; goats gives ValueError: could not convert string to float: 'goats'. With no conversion at all, number is the string '42', and line 2 stops with TypeError: can't multiply sequence by non-int of type 'str', because Python cannot multiply a string by a string. These are the exact messages Python 3 prints.
-->

---
minutes: 1
---

# Next time: character functions and encryption

<div class="cols">
<div class="card blue">

### Next time

- Character functions
- Encryption

</div>
<div class="card orange">

### Reminders

- Read Sections 3.2.7 and 3.4 of the textbook

</div>
</div>

<Credit />

<!--
Upcoming. Next time covers character functions, which work with individual characters and the numbers that represent them, and encryption, which uses them to scramble text into a secret code.

Reminder: read Sections 3.2.7 and 3.4 of the textbook.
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
