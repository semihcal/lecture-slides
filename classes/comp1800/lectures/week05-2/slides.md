---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1800 – Statistics and Dictionaries
info: |
  We write functions for the mean, the maximum and the median of a list,
  and meet Python's built-in max() and min(). Then we learn dictionaries,
  which store values under keys, and use one to find the mode.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1800</div>

# A dictionary <span class="hl">looks up values</span> by key

<p class="cover-course">Computing in Python</p>

<div class="cover-topics">
  <span>Mean</span>
  <span>Median</span>
  <span>Dictionaries</span>
  <span>Mode</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <g style="font-family: var(--slidev-font-mono, monospace); font-size: 18px; fill: #475569" text-anchor="middle"><text x="80" y="78">key</text><text x="150" y="78">value</text></g>
    <g fill="#eef2ff" stroke="#3730a3" stroke-width="2"><rect x="62" y="90" width="36" height="36" rx="6" /><rect x="62" y="136" width="36" height="36" rx="6" /><rect x="62" y="182" width="36" height="36" rx="6" /></g>
    <g fill="#fff7ed" stroke="#c2410c" stroke-width="2"><rect x="132" y="90" width="36" height="36" rx="6" /><rect x="132" y="136" width="36" height="36" rx="6" /><rect x="132" y="182" width="36" height="36" rx="6" /></g>
    <g style="font-family: var(--slidev-font-mono, monospace); font-size: 26px; font-weight: 700">
      <text x="10" y="50" fill="#0f172a">counts = {</text>
      <g text-anchor="middle" fill="#3730a3"><text x="80" y="117">2</text><text x="80" y="163">5</text><text x="80" y="209">3</text></g>
      <g fill="#0f172a"><text x="102" y="117">:</text><text x="102" y="163">:</text><text x="102" y="209">:</text></g>
      <g text-anchor="middle" fill="#c2410c"><text x="150" y="117">2</text><text x="150" y="163">2</text><text x="150" y="209">1</text></g>
      <g fill="#0f172a"><text x="172" y="117">,</text><text x="172" y="163">,</text></g>
      <text x="10" y="252" fill="#0f172a">}</text>
      <text x="10" y="300" fill="#475569">counts[5]</text>
      <text x="160" y="300" fill="#c2410c">→ 2</text>
    </g>
  </svg>
</div>
</div>

<!--
This lecture covers simple statistics on a list of numbers, the mean, the maximum and minimum, the median and the mode, and introduces dictionaries, a data structure that stores values under keys. The mean, the maximum and the median are written as functions over lists; the mode needs a dictionary to count how often each value appears.

The drawing on the right is a dictionary written as Python code: counts = {2: 2, 5: 2, 3: 1}, with one key-value pair per line inside the curly braces. The keys, labelled key, are in indigo boxes: 2, 5 and 3. After each colon, the values, labelled value, are in orange boxes: 2, 2 and 1. Underneath, counts[5] → 2 shows a lookup: square brackets with the key 5 give its value, 2. This is the dictionary of counts for the list [2, 5, 3, 5, 2], which later in the lecture is used to find the mode: 2 and 5 each appear twice, 3 once.

CS2023 mapping (indicative, introductory coverage): Software Development Fundamentals (SDF) for functions over lists, the dictionary (map) data structure and its operations, and Algorithmic Foundations (AL) for the mean, maximum, median and mode algorithms; Mathematical and Statistical Foundations (MSF) for descriptive statistics.

See also: last lecture on data structures and lists; next lecture is work time for Assignment 4.
-->

---
minutes: 1
---

# Last time: data structures and lists

<div class="card">

What did we talk about last time?

- Data structures
- Lists

</div>

<!--
Last time introduced data structures, which hold many pieces of data in one value, and Python's lists: making a list with square brackets, indexing, changing elements, slicing, multiplying, the empty list, append() and the other list methods, split(), looping over a list, and the Sieve of Eratosthenes. Today uses lists to compute statistics, and adds a second data structure, the dictionary.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# Statistics

A few numbers can summarize a whole list of data.

<!--
The first part is about statistics: numbers that summarize a whole list of data, such as its mean, its largest and smallest values, and its median.
-->

---
minutes: 1
---

# The mean adds up the data and divides by the count

- A common operation we do with numerical data is to find the **mean** (average)
- A simple arithmetic mean **adds up** all the data in a list and then **divides** by the total number in the list

<div class="callout">

[3, 8, 14, −2, 6] → (3 + 8 + 14 − 2 + 6) ÷ 5 = 29 ÷ 5 = **5.8**

</div>

<!--
Mean. A common operation we do with numerical data is to find the mean, also called the average. A simple arithmetic mean adds up all the data in a list and then divides by the total number in the list.

The example under the bullets uses the list 3, 8, 14, −2 and 6. Its sum is 29, and there are 5 numbers, so the mean is 29 ÷ 5 = 5.8. The mean does not have to be one of the numbers in the list.
-->

---
minutes: 4
---

# A mean() function adds, divides and returns

- Let's implement a mean function that:
  - Adds up everything (assuming it's numerical data)
  - Divides by the total number of items
  - Returns the value

```python
def mean(values):
```

<!--
A mean function. Let's implement a mean function that adds up everything, assuming it's numerical data, divides by the total number of items, and returns the value. The slide shows the function header, def mean(values):.

One complete version of the function:

def mean(values):
    total = 0
    for value in values:
        total = total + value
    return total / len(values)

total starts at 0 and the loop adds each value to it: the accumulator pattern. After the loop, total / len(values) divides by the number of items; the / operator always gives a float. mean([3, 8, 14, -2, 6]) returns 5.8. An empty list would make len(values) zero, and dividing by zero is an error: ZeroDivisionError.
-->

---
minutes: 3
---

# findMax() keeps the biggest value seen so far

- Finding the **maximum** (or minimum) value in a list can also be useful
- **Algorithm:**
  - Assume the first thing in the list is the biggest value and put it in a variable
  - Loop through every item in the list
    - If an item is bigger than the value we currently think is biggest, store it as the biggest

```python
def findMax(values):
```

<!--
The maximum value. Finding the maximum, or minimum, value in a list can also be useful. The algorithm: assume the first thing in the list is the biggest value and put it in a variable. Loop through every item in the list. If an item is bigger than the value we currently think is biggest, store it as the biggest. The slide shows the function header, def findMax(values):.

One complete version of the function:

def findMax(values):
    biggest = values[0]
    for value in values:
        if value > biggest:
            biggest = value
    return biggest

This is the biggest() function from last lecture, but for a list of any length instead of exactly four parameters: one loop replaces all the if statements. findMax([3, 8, 14, -2, 6]) returns 14. Starting with values[0], rather than 0, matters: if every number in the list were negative, starting at 0 would wrongly return 0. Changing > to < turns it into a function that finds the minimum.
-->

---
minutes: 2
---

# Python's built-in max() and min() find the extremes

- Fortunately, we don't have to write those functions again because Python has **built-in** versions:
  - `max()` finds the largest element in a list
  - `min()` finds the smallest element in a list

```python {all|1|2|3|4|all}
numbers = [3, 8, 14, -2, 6]
print(max(numbers))  # prints 14
words = ['if', 'you', 'take', 'the', 'A', 'train']
print(min(words))  # prints 'A'
```

<!--
Built-in functions for max and min. Fortunately, we don't have to write those functions again, because Python has built-in versions: max() finds the largest element in a list, and min() finds the smallest element in a list.

Line 1 makes a list of numbers. Line 2 prints max(numbers), 14. Line 3 makes a list of words, and line 4 prints min(words). For strings, smaller means earlier in alphabetical order, using the character codes: every capital letter comes before every lower-case letter, so 'A', code 65, is smaller than 'if', which starts with code 105. print() shows the string without its quotes, so the exact output is A; the comment's quotes only mark it as a string.

max() and min() of an empty list are errors: ValueError: max() iterable argument is empty.
-->

---
minutes: 1
---

# The median is the middle value of the sorted list

- The **median** of a list of numbers is the value that's in the **middle**, if the list is sorted
- Or, if the length of the list is even, it's the **average of the two values nearest the middle**

<div class="cols">
<div class="card blue">

**Odd length:** [−2, 3, **6**, 8, 14] → **6**

</div>
<div class="card orange">

**Even length:** [−2, **3**, **8**, 14] → (3 + 8) ÷ 2 = **5.5**

</div>
</div>

<!--
Median. The median of a list of numbers is the value that's in the middle, if the list is sorted. Or, if the length of the list is even, it's the average of the two values nearest the middle.

The two boxes show one example of each case. On the left, odd length: the sorted list −2, 3, 6, 8, 14 has five numbers, and the middle one, 6, is the median. On the right, even length: the sorted list −2, 3, 8, 14 has four numbers, so there is no single middle; the two values nearest the middle are 3 and 8, and their average, 5.5, is the median.

Unlike the mean, the median is not pulled far by one extreme value: changing 14 to 1400 changes the mean a lot but leaves the median at 6.
-->

---
minutes: 4
---

# A median() function sorts first, then picks the middle

- Let's implement a median function that:
  - Sorts the list (using the `sort()` method)
  - If the number of elements in the list is odd, return the middle value
  - Otherwise, return the average of the two middle values

```python
def median(values):
```

<!--
A median function. Let's implement a median function that sorts the list, using the sort() method; if the number of elements in the list is odd, returns the middle value; and otherwise returns the average of the two middle values. The slide shows the function header, def median(values):.

One complete version of the function:

def median(values):
    values.sort()
    middle = len(values) // 2
    if len(values) % 2 == 1:
        return values[middle]
    else:
        return (values[middle - 1] + values[middle]) / 2

len(values) // 2 is integer division. For a list of 5 elements it is 2, the index of the middle element. For a list of 4 elements it is 2 as well, the index of the second of the two middle elements, so the first is at index middle − 1. len(values) % 2 == 1 is True when the length is odd. median([3, 8, 14, -2, 6]) returns 6, and median([3, 8, 14, -2]) returns 5.5.

Because sort() changes the list itself, calling median(numbers) leaves numbers sorted afterwards: the parameter values refers to the same list as the caller's variable.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# Dictionaries

Look up a value by its key instead of its position.

<!--
The second part is about dictionaries, which store values under keys, so a value is looked up by its key rather than by a numbered position.
-->

---
minutes: 1
---

# A dictionary is a table of keys and values

- A dictionary goes by many names:
  - Map
  - Lookup table
  - Symbol table
- The idea is a table that has two columns, a **key** and a **value**
- You can store, lookup, and change the value based on the key

<!--
Dictionaries. A dictionary goes by many names: a map, a lookup table, or a symbol table. The idea is a table that has two columns, a key and a value. You can store, look up, and change the value based on the key. A paper dictionary works the same way: the word is the key, and its definition is the value. A list is a little like a dictionary whose keys are always 0, 1, 2 and so on; a dictionary lets the keys be almost anything.
-->

---
minutes: 2
---

# Any unique key can map to a value

- A dictionary can be applied to almost anything
- The key doesn't have to be a string, but it should be **unique**

<div class="cols">

<table class="kv"><thead><tr><th>Key</th><th>Value</th></tr></thead><tbody>
  <tr><td>Spiderman</td><td>Climbing and webs</td></tr>
  <tr><td>Wolverine</td><td>Super healing</td></tr>
  <tr><td>Professor X</td><td>Telepathy</td></tr>
  <tr><td>Human Torch</td><td>Flames and flying</td></tr>
  <tr><td>Deadpool</td><td>Super healing</td></tr>
  <tr><td>Mr. Fantastic</td><td>Stretchiness</td></tr>
</tbody></table>

<table class="kv"><thead><tr><th>Key</th><th>Value</th></tr></thead><tbody>
  <tr><td>1500</td><td>Introduction to Computer Science</td></tr>
  <tr><td>1600</td><td>Introduction to Programming</td></tr>
  <tr><td>2000</td><td>Object-Oriented Design</td></tr>
  <tr><td>2100</td><td>Data Structures</td></tr>
  <tr><td>3100</td><td>Software Engineering</td></tr>
</tbody></table>

</div>

<style>
.kv { border-collapse: collapse; font-size: 19px; margin-top: 8px; }
.kv th { text-align: left; padding: 3px 10px; color: var(--c-accent, #3730a3); border-bottom: 2px solid var(--c-accent, #3730a3); }
.kv th:last-child { color: var(--c-accent-2, #c2410c); border-color: var(--c-accent-2, #c2410c); }
.kv td { padding: 3px 10px; border-bottom: 1px solid #e2e8f0; }
.kv td:first-child { font-weight: 700; white-space: nowrap; }
</style>

<!--
Examples. A dictionary can be applied to almost anything. The key doesn't have to be a string, but it should be unique.

The left table maps superheroes to their powers: Spiderman to climbing and webs, Wolverine to super healing, Professor X to telepathy, Human Torch to flames and flying, Deadpool to super healing, and Mr. Fantastic to stretchiness. Wolverine and Deadpool have the same value, super healing: values can repeat, but each key appears only once.

The right table has numbers as keys: course numbers mapped to course names, 1500 to Introduction to Computer Science, 1600 to Introduction to Programming, 2000 to Object-Oriented Design, 2100 to Data Structures, and 3100 to Software Engineering.
-->

---
minutes: 2
---

# Curly braces and colons make a dictionary in Python

- You can create a dictionary in Python
  - Enclosed in **curly braces** ( `{ }` )
  - With a **colon** ( `:` ) between each key-value pair

```python {all|1|2|3|4|5|6|all}
superheroes = {'Spiderman' : 'Climbing and webs',
               'Wolverine' : 'Super healing',
               'Professor X' : 'Telepathy',
               'Human Torch' : 'Flames and flying',
               'Deadpool' : 'Super healing',
               'Mr. Fantastic' : 'Stretchiness'}
```

<!--
Dictionaries in Python. You can create a dictionary in Python, enclosed in curly braces, with a colon between each key and its value, and a comma between one key-value pair and the next.

The code makes the superheroes dictionary from the previous slide. Each line holds one key-value pair: the key 'Spiderman' with the value 'Climbing and webs', the key 'Wolverine' with the value 'Super healing', and so on to 'Mr. Fantastic' with 'Stretchiness'. Like a list, a dictionary can continue over several lines as long as its curly brace is still open; one pair per line makes it easier to read. Empty curly braces, {}, make an empty dictionary.
-->

---
minutes: 2
---

# Square brackets with a key look up or change its value

- Like lists, you can index into a dictionary with **square brackets**
- Unlike lists, you put the **key** into the square brackets, not a number
- You can also **change** the value for a given key with square brackets

```python {all|1|2|3|all}
print(superheroes['Spiderman'])
# prints 'Climbing and webs'
superheroes['Spiderman'] = 'Science stuff'
```

<!--
Accessing values by key. Like lists, you can index into a dictionary with square brackets. Unlike lists, you put the key into the square brackets, not a number. You can also change the value for a given key with square brackets.

Line 1 prints the value stored under the key 'Spiderman'. The comment on line 2 gives the value; print() shows it without the quotes, so the exact output is Climbing and webs. Line 3 changes the value for the key 'Spiderman' to 'Science stuff'. If the key is not in the dictionary yet, the same assignment adds a new key-value pair instead.

Looking up a key that is not there is an error: print(superheroes['Batman']) gives KeyError: 'Batman'.
-->

---
minutes: 2
---

# keys() and values() give all the keys or all the values

- Dictionaries allow you to get a data structure that contains all the keys using the `keys()` method
- You can also get all the values using the `values()` method
- These structures aren't lists, but you can iterate over them with a for loop
- Since Python 3.7, keys come back **in the order they were added**

```python {all|1|2|3|4|5-6|all}
print(superheroes.keys())
# 'Spiderman', 'Wolverine', etc.
print(superheroes.values())
# 'Climbing and webs', 'Super healing', etc.
for key in superheroes.keys():
    print(key)
```

<style>
li { font-size: 21px; margin-top: 1px !important; margin-bottom: 1px !important; }
</style>

<!--
Keys and values. Dictionaries allow you to get a data structure that contains all the keys using the keys() method. You can also get all the values using the values() method. These structures aren't lists, but you can iterate over them with a for loop.

Line 1 prints the keys. Python 3.13 prints them wrapped in dict_keys(...), exactly: dict_keys(['Spiderman', 'Wolverine', 'Professor X', 'Human Torch', 'Deadpool', 'Mr. Fantastic']). Line 3 prints the values in the same way, wrapped in dict_values(...): dict_values(['Climbing and webs', 'Super healing', 'Telepathy', 'Flames and flying', 'Super healing', 'Stretchiness']). Lines 5 and 6 loop over the keys and print each one on its own line. Because these are not lists, superheroes.keys()[0] is an error: TypeError: 'dict_keys' object is not subscriptable. list(superheroes.keys()) makes a real list when one is needed.

Since Python 3.7, dictionaries remember insertion order: keys(), values() and for loops give the keys in the order they were added, and a new key goes at the end. Changing the value of an existing key does not move it. Before Python 3.7 the order was not guaranteed, which is why older books describe dictionaries as unordered.
-->

---
minutes: 2
---

# in checks for a key, and del removes one

- The `in` operator lets us see if a **key** is in a dictionary
- You can also remove a key from a dictionary with the `del` operator

```python {all|1|2|3|all}
if 'Spiderman' in superheroes:
    print('We have a webslinger!')
del superheroes['Spiderman']  # no more Spiderman!
```

<!--
Other dictionary operations. The in operator lets us see if a key is in a dictionary. You can also remove a key from a dictionary with the del operator.

Line 1 checks whether 'Spiderman' is a key of superheroes. It is, so line 2 prints We have a webslinger!. Line 3 deletes the key 'Spiderman' and its value from the dictionary; afterwards 'Spiderman' in superheroes is False, and superheroes['Spiderman'] would give a KeyError. Deleting a key that is not there is also a KeyError, so in is often used to check first.
-->

---
minutes: 4
---

# Try it: look up, change, add and delete keys

<DictPlayground />

<!--
This interactive holds the superheroes dictionary as a table, with keys on the left in indigo and values on the right in orange. Clicking a row copies its key into the key box. The buttons run one operation each, with d standing for superheroes: d[key] looks up a key, d[key] = value changes or adds one, del d[key] removes one, key in d checks whether a key is there, and keys() and values() print all the keys or values. Reset goes back to the starting dictionary.

The grey box shows the Python line that was run and what it prints. Looking up or deleting a key that is not there shows the real error, for example KeyError: 'Batman'. Assigning to a new key adds a row at the bottom, because keys stay in the order they were added; assigning to an existing key changes its value in place, because keys are unique. in checks keys only, so 'Telepathy' in superheroes is False even though 'Telepathy' is a value.
-->

---
minutes: 1
---

# The mode is the value that occurs most often

- The **mode** of a list of values is the value that occurs **most frequently**
- If there is more than one value that appears most frequently:
  - One option is to make a list of all of such elements
  - Another option is to say that there is no mode

<!--
Mode. The mode of a list of values is the value that occurs most frequently. In [4, 1, 4, 2, 1, 4], 4 appears three times, more than any other value, so 4 is the mode. If there is more than one value that appears most frequently, there are two options. One option is to make a list of all such elements: in [2, 5, 3, 5, 2, 9], 2 and 5 both appear twice, so the modes are 2 and 5. Another option is to say that there is no mode. Today's function takes the first option and returns a list of modes.
-->

---
minutes: 5
---

# findMode() counts each value in a dictionary

- **Algorithm:**
  - Make an empty dictionary
  - Loop through every item in the list
    - If it's in the dictionary, add 1 to the value stored for that key
    - Otherwise, put 1 as the value for that key
  - Get all the values from the dictionary
  - Find the maximum of those values
  - Make an empty list of modes
  - Loop through all the keys in the dictionary
    - If its value is the maximum value
      - Put it in the list
  - Return the list of modes

```python
def findMode(values):
```

<style>
li { font-size: 20px; line-height: 1.3; margin-top: 0 !important; margin-bottom: 0 !important; }
.slidev-code { margin-top: 4px !important; padding-top: 6px !important; padding-bottom: 6px !important; }
</style>

<!--
Finding the mode. The algorithm: make an empty dictionary. Loop through every item in the list: if it's in the dictionary, add 1 to the value stored for that key; otherwise, put 1 as the value for that key. Get all the values from the dictionary, and find the maximum of those values. Make an empty list of modes. Loop through all the keys in the dictionary: if its value is the maximum value, put it in the list. Return the list of modes. The slide shows the function header, def findMode(values):.

One complete version of the function:

def findMode(values):
    counts = {}
    for value in values:
        if value in counts:
            counts[value] = counts[value] + 1
        else:
            counts[value] = 1
    maxCount = max(counts.values())
    modes = []
    for key in counts.keys():
        if counts[key] == maxCount:
            modes.append(key)
    return modes

The dictionary counts uses each value from the list as a key, and stores how many times it has appeared so far as that key's value. The in check is needed because counts[value] + 1 would give a KeyError the first time a value is seen. max() works on counts.values() even though it is not a list. findMode([4, 1, 4, 2, 1, 4]) returns [4], and findMode([2, 5, 3, 5, 2, 9]) returns [2, 5].
-->

---
minutes: 3
---

# Step through findMode() one action at a time

<ModeStepper />

<!--
This interactive runs the findMode() algorithm one step at a time on one of three lists, chosen with the buttons at the top: [4, 1, 4, 2, 1, 4], [2, 5, 3, 5, 2, 9] and [7, 3, 9, 8]. Next step performs one action, Finish runs the rest, and Start over goes back to the beginning.

The values row shows the list with each index under its box; the item being counted is outlined in indigo. The counts row shows the dictionary as key: value pairs inside curly braces, keys in indigo and counts in orange; the pair being updated or checked is outlined in orange. A new key appears at the end with count 1, and an existing key's count goes up by 1. After the loop, maxCount is set to the largest count, and then each key is checked in turn: a key whose count equals maxCount is appended to modes and gets a thicker border. The sentence at the bottom explains each step.

For [4, 1, 4, 2, 1, 4] the counts are {4: 3, 1: 2, 2: 1}, maxCount is 3, and modes is [4]. For [2, 5, 3, 5, 2, 9] the counts are {2: 2, 5: 2, 3: 1, 9: 1}, maxCount is 2, and modes is [2, 5], a tie. For [7, 3, 9, 8] every count is 1, so every value is a mode: by the other convention from the mode slide, this list has no mode.
-->

---
minutes: 3
---

# Python's statistics module has mean, median and mode built in

```python {all|1|3|4|5|6|7|all}
import statistics

data = [2, 5, 3, 5, 2, 9]
print(statistics.mean(data))       # prints 4.333333333333333
print(statistics.median(data))     # prints 4.0
print(statistics.mode(data))       # prints 2
print(statistics.multimode(data))  # prints [2, 5]
```

- `multimode()` (Python 3.8+) returns **every** most common value, like our `findMode()`
- `mode()` returns only the **first** one it met

<!--
Like max() and min(), the statistics we wrote by hand are also built into Python, in the statistics module, which comes with every Python installation. import statistics makes its functions available, each written with the module name in front.

Line 3 makes a list of six numbers. Line 4 prints statistics.mean(data): the sum is 26 and there are 6 numbers, so the mean is 26 ÷ 6, which prints as 4.333333333333333. Line 5 prints statistics.median(data): sorted, the list is 2, 2, 3, 5, 5, 9, the two middle values are 3 and 5, and their average is 4.0. Unlike our median(), statistics.median() does not sort the caller's list; data keeps its order. Line 6 prints statistics.mode(data), which is 2: 2 and 5 both appear twice, and mode() returns the one it met first. Line 7 prints statistics.multimode(data), [2, 5], a list of every value tied for most common, in the order they first appear; this is what our findMode() returns.

multimode() was added in Python 3.8. Since Python 3.8, mode() also returns the first mode instead of raising an error when there is a tie, as it did in older versions. Writing these functions by hand is still worthwhile: it is how these library functions work inside.
-->

---
minutes: 1
---

# Next time: work time for Assignment 4

<div class="cols">
<div class="card blue">

### Next time

- Work time for Assignment 4

</div>
<div class="card orange">

### Reminders

- Review chapters 1 through 4 of the textbook

</div>
</div>

<Credit />

<!--
Upcoming. Next time is work time for Assignment 4.

Reminder: review chapters 1 through 4 of the textbook.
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
