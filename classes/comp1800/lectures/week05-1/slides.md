---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1800 – Lists
info: |
  We see why programs need data structures that hold many values, and meet
  Python's lists: indexing, changing items, slicing, list methods and split().
  Then we loop over lists and use a list of True and False values to find
  prime numbers with the Sieve of Eratosthenes.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1800</div>

# A list <span class="hl">holds many values</span> in one variable

<p class="cover-course">Computing in Python</p>

<div class="cover-topics">
  <span>Data structures</span>
  <span>Lists</span>
  <span>List methods</span>
  <span>Sieve of Eratosthenes</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <text x="10" y="92" style="font-family: var(--slidev-font-mono, monospace); font-size: 24px; font-weight: 700; fill: #3730a3">primes =</text>
    <g fill="#eef2ff" stroke="#3730a3" stroke-width="3">
      <rect x="10" y="120" width="56" height="56" rx="8" /><rect x="72" y="120" width="56" height="56" rx="8" /><rect x="134" y="120" width="56" height="56" rx="8" /><rect x="196" y="120" width="56" height="56" rx="8" />
    </g>
    <rect x="258" y="120" width="56" height="56" rx="8" fill="#fff7ed" stroke="#c2410c" stroke-width="3" stroke-dasharray="6 4" />
    <g style="font-family: var(--slidev-font-mono, monospace); font-size: 26px; font-weight: 700" text-anchor="middle">
      <g fill="#0f172a"><text x="38" y="157">2</text><text x="100" y="157">3</text><text x="162" y="157">5</text><text x="224" y="157">7</text></g>
      <text x="286" y="157" fill="#c2410c">11</text>
    </g>
    <g style="font-family: var(--slidev-font-mono, monospace); font-size: 20px; fill: #475569" text-anchor="middle">
      <text x="38" y="206">0</text><text x="100" y="206">1</text><text x="162" y="206">2</text><text x="224" y="206">3</text><text x="286" y="206">4</text>
    </g>
    <text x="314" y="250" text-anchor="end" style="font-family: var(--slidev-font-mono, monospace); font-size: 20px; font-weight: 700; fill: #c2410c">append()</text>
  </svg>
</div>
</div>

<!--
This lecture introduces data structures, which hold many pieces of data in one value, and the most common one in Python, the list. It covers making lists, indexing, changing items, slicing, multiplying a list, the empty list, append() and other list methods, split(), and looping over a list. It ends with the Sieve of Eratosthenes, an ancient way of finding prime numbers that uses a list of True and False values.

The drawing on the right shows a list named primes. Four indigo boxes hold 2, 3, 5 and 7, with their indexes 0, 1, 2 and 3 underneath. A fifth box, dashed and orange, holds 11 at index 4, with the label append(): append() adds a new item to the end of a list.

CS2023 mapping (indicative, introductory coverage): Software Development Fundamentals (SDF) for lists as a data structure, indexing, slicing, mutability, list methods and iteration, and Algorithmic Foundations (AL) for the Sieve of Eratosthenes.

See also: last lecture on the Vigenère cipher; next lecture on statistics and dictionaries.
-->

---
minutes: 1
---

# Last time: the Vigenère cipher

<div class="card">

What did we talk about last time?

- Vigenère cipher

</div>

<!--
Last time covered the Vigenère cipher, a polyalphabetic substitution cipher: the letters of a keyword, repeated over the message, are added to the message letters mod 26, so each letter can be shifted by a different amount. Its Python version used i % len(key) to pick the key letter for position i. Today moves from strings to lists, which hold many values of any kind.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# Data

Programs often have to store and process many values, not just a few.

<!--
The first part is about data: what it is, and why a program needs a better way to hold many values than one variable per value.
-->

---
minutes: 1
---

# Computers store and process huge collections of data

- Data is a **collection of items**
  - Often numbers
  - Collected by observation or measurement
- In the modern age, companies and businesses can collect **millions of data points every day**
  - Weather information
  - Customer purchases
  - Online behavior
  - Sales numbers
- Fortunately, computers are great at storing and processing huge amounts of data

<style>
li { margin-top: 1px !important; margin-bottom: 1px !important; }
</style>

<!--
Managing data. Data is a collection of items, often numbers, collected by observation or measurement. In the modern age, companies and businesses can collect millions of data points every day: weather information, customer purchases, online behavior, sales numbers. Fortunately, computers are great at storing and processing huge amounts of data. To do that, a program needs a way to keep many values together, rather than one variable for each.
-->

---
minutes: 2
---

# Finding the biggest of four things needs four parameters

<div class="cols">
<div>

- Assignment 3 included a function to find the biggest of **three** things
- What if we wanted the biggest of **four** things?
- The code is getting more and more complicated
- We have to use a different function for different numbers of items

</div>
<div>

```python {all|1|2|3-4|5-6|7-8|9|all}
def biggest(a, b, c, d):
    largest = a
    if b > largest:
        largest = b
    if c > largest:
        largest = c
    if d > largest:
        largest = d
    return largest
```

</div>
</div>

<!--
Example: finding the biggest of four things. Assignment 3 included a function to find the biggest of three things. What if we wanted the biggest of four things?

The function biggest() takes four parameters, a, b, c and d. It starts by assuming the first one is the largest: largest = a. Then it compares each of the others with largest, and whenever one is bigger, it becomes the new largest. Finally it returns largest. For example, biggest(3, 9, 2, 7) returns 9.

The code is getting more and more complicated: every extra item needs another parameter and another if statement. And we have to use a different function for different numbers of items: one for three things, another for four, another for a hundred. A data structure solves this, because one list can hold any number of items, and one loop can visit them all.
-->

---
minutes: 1
---

# Data structures hold many pieces of data in one value

- To avoid the messiness of having a new variable for each piece of data, Python provides **data structures**
  - Strings
  - Lists
  - Dictionaries
  - Tuples
  - Ranges
- A single data structure can hold **many pieces of data**
- These data structures all allow **iteration**
  - Visiting each item of data inside them

<style>
li { margin-top: 1px !important; margin-bottom: 1px !important; }
</style>

<!--
Collections. To avoid the messiness of having a new variable for each piece of data, Python provides data structures: strings, lists, dictionaries, tuples and ranges. A single data structure can hold many pieces of data. These data structures all allow iteration, which means visiting each item of data inside them, for example with a for loop. Strings and ranges have already appeared in this course: a string holds characters, and range(10) holds the numbers 0 to 9. Today is about lists; dictionaries come next time.
-->

---
minutes: 2
---

# Data structures differ in contents, order and mutability

- Data structures have different ways to **index** into them, meaning getting the contents inside
- Data structures use different **delimiters** to mark their contents: `()`, `{}`, `[]`, `''`, `""`

<table class="terms"><tbody>
  <tr><th>Contents</th><td><b>Homogeneous</b> data structures hold items that are all the same kind</td><td><b>Heterogeneous</b> data structures can hold different kinds of data</td></tr>
  <tr><th>Ordering</th><td><b>Ordered</b> (or sequential) data structures hold items in a particular order</td><td><b>Unordered</b> (or non-sequential) data structures make no guarantees about the order of items</td></tr>
  <tr><th>Mutability</th><td><b>Mutable</b> data structures can have their contents changed</td><td><b>Immutable</b> data structures cannot be changed</td></tr>
</tbody></table>

<style>
.terms { margin-top: 8px; border-collapse: collapse; font-size: 19px; line-height: 1.3; }
li { font-size: 20px; margin-top: 1px !important; margin-bottom: 1px !important; }
.terms th { text-align: left; padding: 4px 12px; color: var(--c-accent, #3730a3); white-space: nowrap; }
.terms td { padding: 4px 12px; border-top: 1px solid #cbd5e1; vertical-align: top; }
.terms tr:first-child td { border-top: none; }
</style>

<!--
Terminology. Data structures have different ways to index into them, meaning getting the contents inside. They also use different delimiters to mark their contents: parentheses, curly braces, square brackets, single quotes and double quotes.

The table gives three pairs of words used to describe a data structure.

Contents: homogeneous data structures hold items that are all the same kind, while heterogeneous data structures can hold different kinds of data.

Ordering: ordered, or sequential, data structures hold items in a particular order, while unordered, or non-sequential, data structures make no guarantees about the order of items.

Mutability: mutable data structures can have their contents changed, while immutable data structures cannot be changed.
-->

---
minutes: 1
---

# A string is a homogeneous, sequential, immutable data structure

- Let's start with strings, since they're a data structure we know
  - **Homogeneous**: all contents are characters
  - **Sequential**: characters are stored in a particular order
  - **Immutable**: a string can't be changed
  - Delimited by `''` or `""`
  - Indexed by integer position using `[]`
  - Negative indexing is allowed
  - Slicing with `[:]` is supported

<!--
Strings, described with the new terminology. A string is homogeneous, because all of its contents are characters. It is sequential, because the characters are stored in a particular order: 'stop' and 'pots' are different strings. It is immutable, because a string can't be changed; operations that seem to change a string, like concatenation, make a new string. Strings are delimited by single or double quotes, indexed by integer position using square brackets, negative indexing is allowed, so word[-1] is the last character, and slicing with a colon inside the brackets is supported.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# Lists

One list holds any number of items, in order.

<!--
The second part is about lists, Python's general-purpose data structure for an ordered collection of items.
-->

---
minutes: 1
---

# Square brackets around a collection of objects make a list

- Python provides a way to make lists of general objects
- To make a list, you can put a collection of objects inside **square brackets**
- They can even be **different types**

```python {all|1-2|3|all}
days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday',
        'Friday', 'Saturday', 'Sunday']
stuff = ['Danger!', 3, True, 1.7]
```

<!--
Lists. Python provides a way to make lists of general objects. To make a list, you can put a collection of objects inside square brackets, separated by commas. They can even be different types.

The first statement, written over lines 1 and 2, makes a list named days holding seven strings, the days of the week, in order; a list can continue on the next line as long as its square bracket is still open. Line 3 makes a list named stuff holding four objects of different types: the string 'Danger!', the integer 3, the Boolean True and the float 1.7.
-->

---
minutes: 1
---

# A list is heterogeneous, sequential and mutable

- Using the terminology introduced before, lists are:
  - **Heterogeneous**: you can put different kinds of data into a list, but Python programmers usually try not to do this, since it's confusing
  - **Sequential**: items are stored in a particular order
  - **Mutable**: individual items can be changed, and the size of the list can be changed
  - Delimited by `[]`
  - Indexed by integer position using `[]`
  - Negative indexing is allowed
  - Slicing with `[:]` is supported

<!--
Using the terminology introduced before, lists are heterogeneous: you can put different kinds of data into a list, but Python programmers usually try not to do this, since it's confusing. They are sequential: items are stored in a particular order. They are mutable: individual items can be changed, and the size of the list can be changed. Lists are delimited by square brackets, indexed by integer position using square brackets, negative indexing is allowed, and slicing is supported.

Compared with strings, the big differences are that a list can hold any kind of item, not just characters, and that a list can be changed.
-->

---
minutes: 2
---

# A number in square brackets picks one element

- As with strings, use **square brackets** and a number to access an element in the list
- Like strings, elements are numbered from **0** to the **length – 1**
- You can use the `len()` function to get the length of a list

```python {all|1-2|3|4|all}
days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday',
        'Friday', 'Saturday', 'Sunday']
bleh = days[0]  # contains 'Monday'
count = len(days)  # contains 7
```

<div class="err">

```text
print(days[7])
      ~~~~^^^
IndexError: list index out of range
```

</div>

<style>
.err { margin-top: 6px; }
.err pre, .err code { font-size: 18px !important; line-height: 1.25 !important; }
.err .slidev-code { padding: 6px 12px !important; }
li { font-size: 20px; margin-top: 1px !important; margin-bottom: 1px !important; }
.err .slidev-code { background: #fff7ed !important; border-left: 4px solid var(--c-accent-2, #c2410c); }
</style>

<!--
Accessing an element. As with strings, use square brackets and a number to access an element in the list. Like strings, elements are numbered from 0 to the length minus 1. You can use the len() function to get the length of a list.

Lines 1 and 2 make the list of days. Line 3 stores days[0], the first element, in bleh, so bleh contains 'Monday'. Line 4 stores len(days) in count, so count contains 7. The last element is days[6], 'Sunday', and days[-1] is also 'Sunday'.

The orange box shows what Python 3.13 prints for print(days[7]): IndexError: list index out of range. There is no element 7, because the elements are numbered 0 to 6. Since Python 3.11, the error message underlines the exact part of the line that failed: the squiggles and carets sit under days[7], not just under the whole line.
-->

---
minutes: 2
---

# Unlike a string, a list's elements can change

- You can also **change** the elements in a list using the square bracket notation
- This is one of the bigger differences between strings and general lists
  - You **cannot** change the characters in a string
  - You have to make a new string

```python {all|1|2|3|all}
birds = ['Duck', 'Duck', 'Duck']
birds[2] = 'Goose'
print(birds)  # prints ['Duck', 'Duck', 'Goose']
```

<div class="err">

```text
word[0] = 'L'
~~~~^^^
TypeError: 'str' object does not support item assignment
```

</div>

<style>
.err { margin-top: 6px; }
.err pre, .err code { font-size: 18px !important; line-height: 1.25 !important; }
.err .slidev-code { padding: 6px 12px !important; }
li { font-size: 20px; margin-top: 1px !important; margin-bottom: 1px !important; }
.err .slidev-code { background: #fff7ed !important; border-left: 4px solid var(--c-accent-2, #c2410c); }
</style>

<!--
Changing elements in a list. You can also change the elements in a list using the square bracket notation. This is one of the bigger differences between strings and general lists: you cannot change the characters in a string; you have to make a new string.

Line 1 makes a list of three 'Duck' strings. Line 2 puts 'Goose' at index 2, replacing the last 'Duck'. Line 3 prints the list, ['Duck', 'Duck', 'Goose'].

The orange box shows what happens when we try the same thing on a string: if word is 'Duck', word[0] = 'L' gives TypeError: 'str' object does not support item assignment, with the failing part, word[0], underlined. To get 'Luck', we have to make a new string instead, for example word = 'L' + word[1:].
-->

---
minutes: 2
---

# A slice of a list is a copy of part of the list

- Just like strings, you can use the **slice** notation to get a copy of part of a list
- The same shortcuts for string slices still work:
  - Python assumes **0** if you leave off the first number
  - It assumes the **length** if you leave off the last number

```python {all|1-2|3|4|5|all}
days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday',
        'Friday', 'Saturday', 'Sunday']
weekend = days[5:7]
print(weekend)  # prints ['Saturday', 'Sunday']
weekdays = days[:5]  # Monday through Friday
```

<!--
Slices on lists. Just like strings, you can use the slice notation to get a copy of part of a list. The same shortcuts for string slices still work: Python assumes 0 if you leave off the first number, and it assumes the length if you leave off the last number.

Line 3 takes days[5:7], the elements at indexes 5 and 6; the end index, 7, is not included. So weekend is ['Saturday', 'Sunday'], which line 4 prints. Line 5 leaves off the first number, so days[:5] is the same as days[0:5]: the elements at indexes 0 to 4, Monday through Friday. A slice is a new list, so changing weekend afterwards does not change days.
-->

---
minutes: 1
---

# Multiplying a list by an integer repeats it

- Like with strings, you can **multiply** a list by an integer to get a list made up of multiple copies of the list repeated

```python {all|1|2|3-4|all}
greeting = ['Hello']
manyGreetings = greeting * 5
# manyGreetings contains:
# ['Hello', 'Hello', 'Hello', 'Hello', 'Hello']
```

<!--
Multiplying a list. Like with strings, you can multiply a list by an integer to get a list made up of multiple copies of the list repeated. Line 1 makes a list with one item, 'Hello'. Line 2 multiplies it by 5, so manyGreetings contains five copies: ['Hello', 'Hello', 'Hello', 'Hello', 'Hello']. In the same way, 'ab' * 3 is 'ababab' for strings. Multiplying a list is a quick way to make a long list where every item starts with the same value, which the Sieve of Eratosthenes uses later today.
-->

---
minutes: 1
---

# An empty list contains no items and has length zero

- Just like an empty string, you can have an **empty list**
- Such a list contains no items and has a length of zero
- Why would you want an empty list?

```python {all|1|2|3|all}
data = []
length = len(data)
print(length)  # prints 0
```

<!--
Empty list. Just like an empty string, you can have an empty list. Such a list contains no items and has a length of zero. Line 1 makes an empty list with nothing between the square brackets, line 2 stores its length in length, and line 3 prints 0.

Why would you want an empty list? For the same reason we start with an empty string when building a ciphertext: we often don't know the items in advance, so we start with an empty list and add items one at a time as a program finds or reads them, for example the prime numbers it discovers, or the values a user types. The next slide shows how to add them.
-->

---
minutes: 2
---

# append() adds an element to the end of a list

- You can add elements to a list, empty or otherwise
- One way is by using the `append()` method, which adds elements to the **end** of a list
- There are other ways to add (and remove) items from a list

```python {all|1|2|3|4|5|all}
data = []
data.append(3)
data.append(7)
data.append(8)
print(data)  # prints [3, 7, 8]
```

<div class="err">

```text
data.apend(9)
^^^^^^^^^^
AttributeError: 'list' object has no attribute 'apend'. Did you mean: 'append'?
```

</div>

<style>
.err pre { white-space: pre-wrap !important; }
</style>

<style>
.err { margin-top: 6px; }
.err pre, .err code { font-size: 18px !important; line-height: 1.25 !important; }
.err .slidev-code { padding: 6px 12px !important; }
li { font-size: 20px; margin-top: 1px !important; margin-bottom: 1px !important; }
.err .slidev-code { background: #fff7ed !important; border-left: 4px solid var(--c-accent-2, #c2410c); }
</style>

<!--
Adding elements to a list. You can add elements to a list, empty or otherwise. One way is by using the append() method, which adds elements to the end of a list. There are other ways to add, and remove, items from a list, shown on the next slide.

Line 1 makes an empty list. Line 2 appends 3, so data is [3]. Line 3 appends 7, so data is [3, 7]. Line 4 appends 8, so data is [3, 7, 8], which line 5 prints. append() changes the list itself, which is possible because lists are mutable.

The orange box shows a misspelled method name. data.apend(9) gives AttributeError: 'list' object has no attribute 'apend'. Did you mean: 'append'? Since Python 3.10, when a name or attribute is misspelled, Python suggests the closest name that does exist.
-->

---
minutes: 3
---

# Lists have many useful methods

<table class="meth"><thead>
  <tr><th>Method</th><th>Example</th><th>Description</th></tr>
</thead><tbody>
  <tr><td><code>list()</code></td><td><code>list(range(100))</code></td><td>Make a list from the given sequence</td></tr>
  <tr><td><code>append()</code></td><td><code>items.append('goat')</code></td><td>Add an item to the end of the list</td></tr>
  <tr><td><code>insert()</code></td><td><code>items.insert(4, 'thing')</code></td><td>Insert an item at a location, moving everything else down</td></tr>
  <tr><td><code>pop()</code></td><td><code>items.pop()</code></td><td>Remove the last item in the list and return it</td></tr>
  <tr><td><code>pop()</code></td><td><code>items.pop(5)</code></td><td>Remove item at a given location and return it</td></tr>
  <tr><td><code>sort()</code></td><td><code>items.sort()</code></td><td>Sort the list</td></tr>
  <tr><td><code>reverse()</code></td><td><code>items.reverse()</code></td><td>Reverse the list</td></tr>
  <tr><td><code>index()</code></td><td><code>items.index('walnut')</code></td><td>Return the first location where an item can be found</td></tr>
  <tr><td><code>count()</code></td><td><code>items.count('apple')</code></td><td>Count the occurrences of an item</td></tr>
  <tr><td><code>remove()</code></td><td><code>items.remove('goat')</code></td><td>Remove the first occurrence of an item</td></tr>
  <tr><td><code>clear()</code></td><td><code>items.clear()</code></td><td>Remove everything from a list</td></tr>
</tbody></table>

<style>
.meth { border-collapse: collapse; font-size: 18px; }
.meth th { text-align: left; padding: 0 8px 2px; color: var(--c-accent, #3730a3); border-bottom: 2px solid var(--c-accent, #3730a3); }
.meth { width: 100%; line-height: 1.1; margin-top: -8px; }
.meth td { padding: 1px 8px; border-bottom: 1px solid #e2e8f0; }
.meth td:first-child { padding-left: 0; }
.meth td:nth-child(-n+2) { white-space: nowrap; }
.meth code { font-size: 18px; background: none !important; padding: 0 !important; }
</style>

<!--
Useful list methods. The table has three columns: the method, an example call on a list named items, and a description.

list(), as in list(range(100)), makes a list from the given sequence; here a list of the numbers 0 to 99. Strictly, list() is a function that makes a new list, not a method called on a list.
append(), as in items.append('goat'), adds an item to the end of the list.
insert(), as in items.insert(4, 'thing'), inserts an item at a location, index 4 here, moving everything else down one place.
pop() with no argument, items.pop(), removes the last item in the list and returns it.
pop() with an index, items.pop(5), removes the item at that location and returns it.
sort(), items.sort(), sorts the list, smallest first, or in alphabetical order for strings.
reverse(), items.reverse(), reverses the list.
index(), items.index('walnut'), returns the first location where an item can be found. If the item is not in the list, Python 3.13 gives ValueError: 'walnut' is not in list.
count(), items.count('apple'), counts the occurrences of an item.
remove(), items.remove('goat'), removes the first occurrence of an item. If there is none, Python gives ValueError: list.remove(x): x not in list.
clear(), items.clear(), removes everything from a list, leaving it empty.

All of these except list(), index() and count() change the list itself; sort() and reverse() return None rather than a new list. Calling pop() on an empty list gives IndexError: pop from empty list.
-->

---
minutes: 2
---

# split() breaks a string into a list of words

- Sometimes you get a string that contains a lot of words
- You'd like to split the string up into a list of those individual words so that you can deal with each
- Calling the `split(' ')` method breaks up a string based on the space character, giving such a list

```python {all|1|2|3|4|all}
sentence = 'I seem to be having tremendous difficulty with my lifestyle.'
words = sentence.split(' ')
print(words[5])  # prints tremendous
print(len(words))  # prints 10
```

<style>
.slidev-code { font-size: 18px !important; }
</style>

<!--
The split() method. Sometimes you get a string that contains a lot of words. You'd like to split the string up into a list of those individual words so that you can deal with each. Calling the split(' ') method breaks up a string based on the space character, giving such a list.

Line 1 stores the sentence. Line 2 splits it at every space, so words is ['I', 'seem', 'to', 'be', 'having', 'tremendous', 'difficulty', 'with', 'my', 'lifestyle.']. The spaces themselves are not in the list, and the period stays attached to the last word. Line 3 prints words[5], the sixth word, tremendous, because counting starts at 0. Line 4 prints len(words), 10, the number of words.
-->

---
minutes: 2
---

# A for loop visits every item in a list

<div class="cols">
<div>

**Directly:**

```python {all|1|2|all}
for item in list:
    print(item)
```

</div>
<div>

**Or by using an index:**

```python {all|1|2|all}
for i in range(len(list)):
    print(list[i])
```

</div>
</div>

- Just as with strings, we can use a **for loop** to iterate over everything in a list
- The first version is simpler, but sometimes we need to know the **index**

<!--
Looping over the contents of lists. Just as with strings, we can use a for loop to iterate over everything in a list. Here, list stands for the name of any list, such as days.

Directly, on the left: for item in list: makes item each element of the list in turn, from first to last, and the body prints it.

Or by using an index, on the right: range(len(list)) gives the indexes 0 to len(list) minus 1, so i takes each index in turn and the body prints list[i], the element at that index.

The first version is simpler, but sometimes we need to know the index, for example to change the element at that position, or, as in the Vigenère cipher, to pick a matching key letter. In a real program, avoid naming a variable list, because that hides Python's built-in list() function.
-->

---
minutes: 2
---

# enumerate() gives the index and the item together

- `enumerate(days)` produces **pairs**: an index and the item at that index
- The for loop can take both at once: `for i, day in ...`

```python {all|1|2|3|all}
days = ['Monday', 'Tuesday', 'Wednesday']
for i, day in enumerate(days):
    print(i, day)
```

<p class="small">Output: <code>0 Monday</code> · <code>1 Tuesday</code> · <code>2 Wednesday</code> &nbsp;—&nbsp; <code>enumerate(days, start=1)</code> counts from 1 instead</p>

<!--
The enumerate() function is a third way to loop over a list, and the one most Python programmers use when they need both the index and the item. enumerate(days) produces pairs: an index and the item at that index, (0, 'Monday'), (1, 'Tuesday'), (2, 'Wednesday'). The for loop can take both parts of each pair at once by naming two variables, for i, day in enumerate(days):.

Line 1 makes a short list of three days. Line 2 loops over enumerate(days): on the first pass i is 0 and day is 'Monday', then 1 and 'Tuesday', then 2 and 'Wednesday'. Line 3 prints both, so the output is 0 Monday, 1 Tuesday and 2 Wednesday, each on its own line.

This does the same job as for i in range(len(days)): followed by day = days[i], with less code and no chance of an index mistake. enumerate(days, start=1) numbers the items from 1 instead of 0, which is handy for numbered lists meant for people, while the list indexes themselves still start at 0.
-->

---
minutes: 2
---

# The Sieve of Eratosthenes finds prime numbers by elimination

- The Sieve of Eratosthenes is an ancient approach for finding **prime numbers**
- Quick reminder: Prime numbers are integers greater than 1 that are divisible only by themselves and 1
- **Algorithm:**
  - Make a list of all the numbers up to some point
  - For each prime number, eliminate all the numbers that are multiples of it
  - Working through the list of numbers, each time you find a number that hasn't been eliminated yet, it must be prime

<!--
The Sieve of Eratosthenes is an ancient approach for finding prime numbers, named after Eratosthenes, a Greek scholar of the third century BCE. Quick reminder: prime numbers are integers greater than 1 that are divisible only by themselves and 1, such as 2, 3, 5, 7 and 11.

The algorithm: make a list of all the numbers up to some point. For each prime number, eliminate all the numbers that are multiples of it. Working through the list of numbers, each time you find a number that hasn't been eliminated yet, it must be prime: if it were not prime, it would have a smaller prime factor, and it would have been eliminated as a multiple of that prime. Like a sieve, the method lets the primes through and catches everything else, without ever dividing one number by another.
-->

---
minutes: 5
---

# The sieve in Python marks multiples False in a list

- Let's use the Sieve of Eratosthenes to print prime numbers up to some number `n`
- **Algorithm:**
  - Make a list called `isPrime` of length `n + 1` by multiplying a list containing the value `True` by `n + 1`
  - Make an empty list called `primes`
  - Loop over every index in `isPrime`, starting at 2
    - If its value is `True`
      - Append the index to the list `primes`
      - Loop from twice the index up to the end of `isPrime`, taking steps as big as the index
        - Mark each element `False`, since it's a multiple of index
  - Return `primes`

```python
def eratosthenes(n):
```

<style>
li { font-size: 19px; line-height: 1.3; margin-top: 0 !important; margin-bottom: 0 !important; }
.slidev-code { margin-top: 4px !important; padding-top: 6px !important; padding-bottom: 6px !important; }
</style>

<!--
Let's use the Sieve of Eratosthenes to print prime numbers up to some number n. The algorithm: make a list called isPrime of length n + 1 by multiplying a list containing the value True by n + 1. Make an empty list called primes. Loop over every index in isPrime, starting at 2. If its value is True, append the index to the list primes, then loop from twice the index up to the end of isPrime, taking steps as big as the index, and mark each element False, since it's a multiple of index. Finally, return primes. The slide shows the function header, def eratosthenes(n):.

One complete version of the function:

def eratosthenes(n):
    isPrime = [True] * (n + 1)
    primes = []
    for i in range(2, len(isPrime)):
        if isPrime[i]:
            primes.append(i)
            for j in range(2 * i, len(isPrime), i):
                isPrime[j] = False
    return primes

The list has n + 1 elements so that its indexes run from 0 to n, and isPrime[k] answers the question "is k prime?" for every number k up to n. The outer loop starts at 2 because 0 and 1 are not prime; their elements are never used. The inner loop uses range() with three arguments, start, end and step: range(2 * i, len(isPrime), i) counts 2i, 3i, 4i, … up to the end of the list. eratosthenes(10) returns [2, 3, 5, 7], and eratosthenes(50) returns [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47].
-->

---
minutes: 2
---

# The sieve from 0 to 10 marks multiples of 2, then of 3

- Let's consider only the numbers from 1 to 10 to keep it simple
- We make a list that includes 0 and 1, just to make the indexes easy to deal with
- Starting at index 2, we mark every multiple of 2 (starting at 4) `False`
- Then, on the next `True` element (3), we mark all the multiples of 3 (starting at 6) `False`

<table class="sieve"><tbody>
  <tr class="ix"><th></th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td></tr>
  <tr><th>Start</th><td>True</td><td>True</td><td>True</td><td>True</td><td>True</td><td>True</td><td>True</td><td>True</td><td>True</td><td>True</td><td>True</td></tr>
  <tr><th>After 2</th><td>True</td><td>True</td><td>True</td><td>True</td><td class="f">False</td><td>True</td><td class="f">False</td><td>True</td><td class="f">False</td><td>True</td><td class="f">False</td></tr>
  <tr><th>After 3</th><td>True</td><td>True</td><td>True</td><td>True</td><td class="f">False</td><td>True</td><td class="f">False</td><td>True</td><td class="f">False</td><td class="f">False</td><td class="f">False</td></tr>
</tbody></table>

<style>
.sieve { margin-top: 12px; border-collapse: separate; border-spacing: 3px; }
.sieve th { font-size: 18px; text-align: right; padding-right: 8px; color: var(--c-muted, #475569); font-weight: 400; white-space: nowrap; }
.sieve td { width: 64px; height: 34px; padding: 0; text-align: center; font-family: var(--slidev-font-mono, monospace); font-size: 18px; font-weight: 700; border: 2px solid #94a3b8; border-radius: 6px; }
.sieve tr.ix td { border: none; color: var(--c-muted, #475569); font-weight: 400; height: 24px; }
.sieve td.f { background: #f1f5f9; color: #64748b; text-decoration: line-through; }
</style>

<!--
Visualization of the Sieve of Eratosthenes. Let's consider only the numbers from 1 to 10 to keep it simple. We make a list that includes 0 and 1, just to make the indexes easy to deal with, so the list has 11 elements, indexes 0 to 10.

The table has a row of indexes, 0 to 10, and three rows of values. In the Start row, every element is True. Starting at index 2, we mark every multiple of 2, starting at 4, False: in the After 2 row, indexes 4, 6, 8 and 10 are False, shown greyed out and crossed through. Then, on the next True element, 3, we mark all the multiples of 3, starting at 6, False: in the After 3 row, 9 also becomes False; 6 was already False.

The loop then reaches 4, which is False, so it is skipped; 5 and 7 are True, so they are prime, but their first multiples, 10 and 14, are already False or past the end. The elements still True from 2 to 10 are 2, 3, 5 and 7, the primes up to 10.
-->

---
minutes: 3
---

# Step through the sieve one action at a time

<SieveDemo />

<!--
This interactive runs the sieve one step at a time, for any n from 2 to 10. The row of boxes is the list isPrime, with each index above its box. Indexes 0 and 1 have dashed boxes marked "unused", because the loop starts at 2. Next step performs one action of the algorithm, Finish runs the rest, and Start over goes back to the beginning; the minus and plus buttons change n and start over.

The two lines above the boxes show the loop variables: i, in indigo, is the index the outer loop is checking, and j, in orange, is the multiple being marked. The box being checked is outlined in indigo, the box being marked is outlined in orange. A box marked False turns grey and is crossed through, and a box whose index has been appended to primes turns indigo with the label "prime". The line below shows the primes list so far, and the sentence at the bottom explains the step just taken.

For n = 10 the run has 16 steps: check 2, which is prime, then mark 4, 6, 8 and 10; check 3, which is prime, then mark 6, which was already False, and 9; check 4, which is False and skipped; check 5, which is prime, then mark 10, already False; then check 6, 7, 8, 9 and 10, where only 7 is prime and has no multiples up to 10. The final list is primes = [2, 3, 5, 7].
-->

---
minutes: 1
---

# Next time: statistics and dictionaries

<div class="cols">
<div class="card blue">

### Next time

- Statistics
  - Mean
  - Median
  - Mode
- Dictionaries

</div>
<div class="card orange">

### Reminders

- Focus on section 4.5 of the textbook

</div>
</div>

<Credit />

<!--
Upcoming. Next time covers statistics on lists of numbers, the mean, the median and the mode, and dictionaries, a data structure that stores values under keys instead of positions.

Reminder: focus on section 4.5 of the textbook.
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
