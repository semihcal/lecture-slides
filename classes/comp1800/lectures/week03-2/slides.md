---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1800 – Strings
info: |
  We look at strings: how to write them, join them with +, repeat them with *,
  and find their length. Then we pick out characters by index, take slices,
  and test whether one string is inside another with in.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1800</div>

# A string is a sequence of <span class="hl">characters</span>

<p class="cover-course">Computing in Python</p>

<div class="cover-topics">
  <span>String literals</span>
  <span>+ and *</span>
  <span>len()</span>
  <span>Indexing</span>
  <span>Slices</span>
  <span>in</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <text x="160" y="70" text-anchor="middle" class="cover-art-name">smart[2:]</text>
    <g text-anchor="middle" style="font-family: var(--slidev-font-mono, monospace); font-size: 20px; fill: #3730a3">
      <text x="34" y="122">0</text><text x="97" y="122">1</text><text x="160" y="122">2</text><text x="223" y="122">3</text><text x="286" y="122">4</text>
    </g>
    <rect x="8" y="134" width="52" height="60" rx="10" fill="#eef2ff" stroke="#3730a3" stroke-width="3" />
    <rect x="71" y="134" width="52" height="60" rx="10" fill="#eef2ff" stroke="#3730a3" stroke-width="3" />
    <rect x="134" y="134" width="52" height="60" rx="10" fill="#fff7ed" stroke="#c2410c" stroke-width="4" />
    <rect x="197" y="134" width="52" height="60" rx="10" fill="#fff7ed" stroke="#c2410c" stroke-width="4" />
    <rect x="260" y="134" width="52" height="60" rx="10" fill="#fff7ed" stroke="#c2410c" stroke-width="4" />
    <g text-anchor="middle" style="font-family: var(--slidev-font-mono, monospace); font-size: 30px; font-weight: 700; fill: #0f172a">
      <text x="34" y="175">s</text><text x="97" y="175">m</text><text x="160" y="175">a</text><text x="223" y="175">r</text><text x="286" y="175">t</text>
    </g>
    <g text-anchor="middle" style="font-family: var(--slidev-font-mono, monospace); font-size: 20px; fill: #475569">
      <text x="34" y="222">-5</text><text x="97" y="222">-4</text><text x="160" y="222">-3</text><text x="223" y="222">-2</text><text x="286" y="222">-1</text>
    </g>
    <text x="223" y="282" text-anchor="middle" class="cover-art-obj">'art'</text>
  </svg>
</div>
</div>

<!--
This lecture is about strings, the type Python uses for text. It covers writing string literals with single or double quotes, joining strings with + and repeating them with *, converting other types with str(), finding the length with len(), picking out one character by its index (from the front or the back), taking slices, and testing whether one string is inside another with in. It ends with four practice examples.

The drawing on the right shows the word smart as five boxes, one character each. Above each box is its index counting from the front, 0 to 4; below each box is its index counting from the back, -5 to -1. The last three boxes, a, r and t, are outlined in orange, and above the word is the slice smart[2:], whose result, 'art', is written underneath.

CS2023 mapping (indicative, introductory coverage): Software Development Fundamentals (SDF) for strings as a basic data type, string operations, indexing and slicing, and using strings in conditions.

See also: last lecture on else, elif and drawing the Monte Carlo darts; next lecture on input.
-->

---
minutes: 1
---

# Last time: else, elif and drawing Monte Carlo

<div class="card">

What did we talk about last time?

- `else` and `elif` statements
- Visualization for Monte Carlo approximation

</div>

<!--
Last time covered else, which runs a second block when an if statement's condition is False, and elif, which checks a list of mutually exclusive conditions in order. We also drew the darts of the Monte Carlo approximation with turtle: setworldcoordinates() scaled the screen from (0, 0) to (1, 1), and goto(), dot() and color() drew a blue dot for each dart inside the circle and a red dot for each dart outside. Today we turn to text.
-->

---
layout: section
minutes: 0.5
---

# Strings

<!--
Strings are the type Python uses for text: names, messages, words, whole documents.
-->

---
minutes: 2
---

# A string holds any number of characters

- The string type can hold any number of characters, not just a single letter
- A **string literal** is what we use whenever we print out text
- Strings can store text (billions of characters or more) from most of the world's scripts

```python
text = 'message in a bottle'
```

<!--
The string type can hold any number of characters, not just a single letter. A string literal is what we use whenever we print out text: the characters written between quote marks, such as 'message in a bottle' in the code.

Strings can store text up to some pretty large length: billions of characters on 32-bit Python and much more in 64-bit Python. They can hold text from most of the different scripts in the world, not just English letters, for example Greek, Arabic, Chinese or Hindi text, and emoji.

The one line of code stores the string literal 'message in a bottle' in the variable text.
-->

---
minutes: 2
---

# Quotes tell Python that the text is a string

<div class="cols center">
<div>

- Line 1 stores the string `'Mad flavor'` in the variable `text`
- Use **single** or **double** quotes, so Python knows we mean the text "Mad flavor", not other variables or commands

</div>
<div>

```python {all|1|2|all}
text = 'Mad flavor'
print(text)
```

<p class="small">Output: <code>Mad flavor</code></p>

</div>
</div>

<!--
This line of code stores the string 'Mad flavor' in the variable called text. Each click highlights the next line.

We must use either single quotes or double quotes so that Python knows we are talking about the text Mad flavor and not other variables or commands. Without quotes, Python would read Mad and flavor as two variable names next to each other, which is a syntax error.

Line 2 prints the value of text. The output is Mad flavor, without the quotes: the quotes are part of how we write a string in code, not part of the string itself.
-->

---
minutes: 2
---

# Single and double quotes mean exactly the same thing

- In Python, there's **no difference at all** between single and double quotes
- A string that contains single quotes is usually written with double quotes, and vice versa

```python {all|1|2|3|4|all}
word1 = 'eggplant'
word2 = "eggplant" # exactly the same
message = "He earned an 'A'"
sentence = 'Bob said, "I refuse."'
```

<!--
In Python, there is no difference at all between single quotes and double quotes. Each click highlights the next line.

Lines 1 and 2 store exactly the same string, eggplant, once written with single quotes and once with double quotes.

If the string contains single quotes, we will usually use double quotes around it. Line 3 is an example: the text He earned an 'A' contains single quotes around the A, so the whole string is written in double quotes. With single quotes around it, the quote before the A would end the string early.

Likewise, a string that contains double quotes is usually written with single quotes. Line 4 stores Bob said, "I refuse." with single quotes around it, so the double quotes inside are just characters in the string.
-->

---
layout: section
minutes: 0.5
---

# Operations on String Values

<!--
Like numbers, strings can be combined with operators, and Python has functions and notation for looking inside them.
-->

---
minutes: 2
---

# + joins two strings; * repeats a string

- `+` **concatenates** two strings: a third string with both stuck together
- `*` gives **repetitions** of a string

```python {all|1|2|3|4|all}
place = 'boon' + 'docks'
print(place) # prints boondocks
comment = 'yeah ' * 3
print(comment) # prints yeah yeah yeah
```

<!--
You can use + to concatenate two strings together, which gives a third string that is both of them stuck together. You can use * to get repetitions of a string. Each click highlights the next line.

Line 1 joins 'boon' and 'docks' into 'boondocks' and stores it in place; line 2 prints boondocks. Concatenation adds no space between the two strings: any space you want has to be inside one of them.

Line 3 repeats 'yeah ' three times and stores it in comment; line 4 prints yeah yeah yeah. Because the space is inside the repeated string, the result also ends with a space after the last yeah, which is invisible when printed.
-->

---
minutes: 3
---

# Convert with str(); store the result

Other types must be **converted** to strings first

```python {all|1|2|3|all}
number = 5
text = str(number) + ' fingers'
# text is '5 fingers'
```

Concatenating doesn't change a string: **store** the new one

```python {all|1|2|3|all}
word = 'figs'
word + word #'figsfigs' but doesn't store it
word = word + word #stores 'figsfigs'
```

<!--
If you want to concatenate other types with strings, you have to convert them to strings first. In the left code block, line 1 stores the integer 5 in number. Line 2 converts it to the string '5' with str() and joins it to ' fingers', so text is '5 fingers', as the comment on line 3 says. Without str(), number + ' fingers' stops with TypeError: can only concatenate str (not "int") to str.

Note that concatenating a string does not change it. You have to store the new string. In the right code block, line 1 stores 'figs' in word. Line 2 computes word + word, which is 'figsfigs', but the result is not stored anywhere, so it is thrown away and word is still 'figs'. Line 3 computes the same thing and stores it back in word, so now word is 'figsfigs'. The clicks highlight the left block's lines first, then the right block's.
-->

---
minutes: 2
---

# len() gives the length; square brackets pick one character

<div class="cols center">
<div>

- `len()` gets the length of a string
- `[ ]` gets a particular character
- Indexes start at **0**: the first character is at 0, the last at length − 1

</div>
<div>

```python {all|1|2|3|4|all}
author = 'Thomas Pynchon'
print( len(author) ) # prints 14
movie = 'Dr. Strangelove'
print(movie[4]) # prints S
```

</div>
</div>

<!--
You can use the len() function to get the length of a string, and you can use square brackets to get a particular character in the string. Each click highlights the next line.

Line 1 stores 'Thomas Pynchon' in author. Line 2 prints its length, 14: six letters in Thomas, one space, and seven letters in Pynchon. The space counts as a character.

Indexes start at 0. The first character in a string is at index 0, and the last is at its length minus 1. Line 3 stores 'Dr. Strangelove' in movie. Line 4 prints movie[4]: counting from 0, D is at 0, r at 1, the period at 2, the space at 3, and S at 4, so it prints S.
-->

---
minutes: 2
---

# Negative indexes count from the back of the string

<div class="cols center">
<div>

- Use negative numbers: **−1** is the last character, **−2** the second to last, and so on
- **Careful!** Indexing past the end or the beginning is an error

</div>
<div>

```python {all|1|2|3|4|5|6|all}
book = 'Harry Potter'
print(book[-1]) # prints r
print(book[-6]) # prints P
word = 'wombat'
print(word[6])  # error
print(word[-8]) # error
```

</div>
</div>

<!--
You can also index from the back of a string instead of the front. To do so, use negative numbers, where -1 is the last character in the string, -2 is the second to last, and so on. Each click highlights the next line.

Line 1 stores 'Harry Potter', which has 12 characters. Line 2 prints book[-1], the last character, r. Line 3 prints book[-6]: counting back from the end, r is -1, e is -2, t is -3, t is -4, o is -5 and P is -6, so it prints P. A negative index is the same as the length plus that index: 12 + (-6) = 6, and book[6] is also P.

Be careful! If you index past the end or the beginning of the string, your code will have an error. Line 4 stores 'wombat', which has 6 characters, so its indexes go from 0 to 5 and from -1 to -6. Line 5 asks for index 6, one past the end, and line 6 asks for index -8, two past the beginning. Each stops the program with IndexError: string index out of range.
-->

---
minutes: 2
---

# A slice takes a part of a string, from start up to end

- A **substring** is a part of a string; get one with slice notation
- Two numbers with a colon (`:`) in between
- The first number is the **start**; the second is the location **after the end**
- End − start = length of the result

```python {all|1|2|all}
adjective = 'dysfunctional'
noun = adjective[3:6] # noun contains 'fun'
```

<!--
If you want to get a substring, which is a part of a string, from a string, you can use the slice notation: two numbers with a colon in between, inside square brackets. The first number is the starting point, and the second number is the location after the ending point. If you subtract the first from the last, you will get the length of the result.

Line 1 stores 'dysfunctional'. Line 2 takes adjective[3:6]: d is at 0, y at 1, s at 2, f at 3, u at 4, n at 5 and c at 6. The slice starts at index 3 and stops just before index 6, so it contains f, u and n, and noun is 'fun'. Its length is 6 − 3 = 3.
-->

---
minutes: 2
---

# Leave off a slice index: start defaults to 0, end to the length

- Leave off the **first** index and Python assumes **0**
- Leave off the **last** index and Python assumes the **length** of the string

```python {all|1|2|3|4|all}
word = 'things'
width = word[:4] #width contains 'thin'
intelligence = 'smart'
craft = intelligence[2:] #craft contains 'art'
```

<!--
You can leave off the first index and Python will assume 0, or you can leave off the last index and Python will assume the length of the string. Each click highlights the next line.

Line 1 stores 'things'. Line 2 takes word[:4], which is the same as word[0:4]: the characters at indexes 0, 1, 2 and 3, so width contains 'thin'. Line 3 stores 'smart', which has length 5. Line 4 takes intelligence[2:], which is the same as intelligence[2:5]: the characters at 2, 3 and 4, so craft contains 'art'.

Leaving off both, as in word[:], gives a copy of the whole string.
-->

---
minutes: 3
---

# Try it: pick an index or a slice

<StringExplorer />

<!--
This interactive draws a word as a row of boxes, one per character. Above each box is its index from the front, starting at 0; below it is its index from the back, ending at -1. The buttons at the top choose the word: 'dysfunctional', 'Harry Potter', 'wombat' or 'bookkeeper'. In 'Harry Potter', the space is a character too, and its box shows the symbol ␣.

In Index mode, the minus and plus buttons choose i. The box at that index is outlined in orange, and the result line shows the expression, such as word[4], and its value. For 'dysfunctional', word[4] is 'u' and word[-1] is 'l'. The buttons go two steps past either end, so an index such as 13 or -14 shows IndexError: string index out of range, as on the wombat slide.

In Slice mode, the start and end buttons choose the two numbers of the slice, and each has a leave off button. The boxes from start up to, but not including, end are outlined, and the sentence underneath says that end minus start is the length of the result. With start 3 and end 6 on 'dysfunctional', the result is 'fun'. Leaving off start uses 0, and leaving off end uses the length of the word, so leaving off end with start 2 on 'wombat' gives 'mbat'.
-->

---
minutes: 2
---

# in tests whether one string is inside another

<div class="cols center">
<div>

- `in` gives **True** if a string is found inside another, **False** otherwise
- Useful in `if` statements
- `not in` checks that a string is **not** inside another

</div>
<div>

```python {all|1|2|3|4|5|all}
animal = 'jellyfish'
if 'fish' in animal:
    print("It's a fish!")
else:
    print('No fish here.')
```

</div>
</div>

<!--
The in operator will give True if a string can be found inside another string and False otherwise. This can be useful in if statements. You can also use not in if you want to see if a string is not inside another string. Each click highlights the next line.

Line 1 stores 'jellyfish' in animal. Line 2 checks whether 'fish' appears anywhere inside animal. It does, at the end, so the condition is True and line 3 prints It's a fish!. That string is in double quotes because it contains an apostrophe. Lines 4 and 5 are the else block, which would print No fish here. if the condition were False, for example if animal were 'jellybean'.

The test is case-sensitive and looks for the exact characters in order: 'Fish' in 'jellyfish' is False, and so is 'fsh' in 'jellyfish'. 'cat' not in 'jellyfish' is True.
-->

---
minutes: 8
---

# Examples: indexes, slices and searching

<div class="ex">

1. What are the possible indexes (both positive and negative) for the string `'aardvark'`?
2. What slice is necessary to get the part of `'bookkeeper'` that contains `'kk'`?
3. With an (unknown) string stored in a variable called `phrase`:
   - Print out the middle letter if the length of `phrase` is odd
   - Print out the two middle letters if the length of `phrase` is even
4. Write code that prints out `'Yes!'` if a string variable ends with the string `'tion'` and prints `'No!'` otherwise

</div>

<style>
.ex li { margin: 6px 0; }
</style>

<!--
Four examples that use today's operations.

Example 1. 'aardvark' has 8 characters, so its positive indexes are 0 through 7 and its negative indexes are -1 through -8. Index 0 and index -8 are both the first a; index 7 and index -1 are both the final k.

Example 2. In 'bookkeeper', b is at 0, o at 1 and 2, and the two k's are at 3 and 4. The slice starts at 3 and stops just before 5, so with word = 'bookkeeper' the slice is word[3:5], which gives 'kk'. Its length is 5 − 3 = 2.

Example 3. Let n be len(phrase). When n is odd, the middle letter is at index n // 2, using integer division: for 'cat', n is 3 and phrase[1] is 'a'; for 'level', n is 5 and phrase[2] is 'v'. When n is even, the two middle letters are the slice from n // 2 - 1 up to n // 2 + 1: for 'dogs', n is 4 and phrase[1:3] is 'og'; for 'python', n is 6 and phrase[2:4] is 'th'. An if-else on n % 2 == 1 chooses between the two cases:

n = len(phrase)
if n % 2 == 1:
    print(phrase[n // 2])
else:
    print(phrase[n // 2 - 1 : n // 2 + 1])

Example 4. The last four characters of a string word are the slice word[-4:], from the fourth-to-last character to the end. Comparing it to 'tion' answers the question:

if word[-4:] == 'tion':
    print('Yes!')
else:
    print('No!')

For 'station' and 'tion' this prints Yes!; for 'ion' it prints No!, because the slice is just 'ion'; and for 'nation!' it prints No!, because the string ends with the exclamation mark. Using 'tion' in word instead would be wrong: it is True for 'nationwide', where tion is in the middle.
-->

---
minutes: 1
---

# Next time: input

<div class="cols">
<div class="card blue">

### Next time

- Input

</div>
<div class="card orange">

### Reminders

- Keep reading Section 3.2 of the textbook

</div>
</div>

<Credit />

<!--
Upcoming. Next time is about input: getting text typed by the user into a program.

Reminder: keep reading Section 3.2 of the textbook.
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
