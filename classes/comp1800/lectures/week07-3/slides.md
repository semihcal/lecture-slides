---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1800 – Namespaces
info: |
  How Python organizes names: builtins that are always available, importing a
  module or names from a module, aliases with as, and what happens when two
  modules use the same name. We finish with dir() and work time.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1800</div>

# Every name lives in a <span class="hl">namespace</span>

<p class="cover-course">Computing in Python</p>

<div class="cover-topics">
  <span>Builtins</span>
  <span>import</span>
  <span>from … import</span>
  <span>dir()</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 300">
    <g style="font-family: var(--slidev-font-mono, monospace); font-size: 20px">
      <rect x="10" y="20" width="140" height="170" rx="12" fill="#eef2ff" stroke="#3730a3" stroke-width="3" />
      <text x="80" y="52" text-anchor="middle" fill="#3730a3" font-weight="700">math</text>
      <rect x="30" y="68" width="100" height="34" rx="6" fill="#fff" stroke="#3730a3" stroke-width="2" /><text x="80" y="91" text-anchor="middle" fill="#1e293b">sqrt</text>
      <rect x="30" y="112" width="100" height="34" rx="6" fill="#fff" stroke="#3730a3" stroke-width="2" /><text x="80" y="135" text-anchor="middle" fill="#1e293b">pi</text>
      <text x="80" y="176" text-anchor="middle" fill="#64748b">…</text>
      <rect x="170" y="20" width="140" height="170" rx="12" fill="#fff7ed" stroke="#c2410c" stroke-width="3" />
      <text x="240" y="52" text-anchor="middle" fill="#c2410c" font-weight="700">cmath</text>
      <rect x="190" y="68" width="100" height="34" rx="6" fill="#fff" stroke="#c2410c" stroke-width="2" /><text x="240" y="91" text-anchor="middle" fill="#1e293b">sqrt</text>
      <rect x="190" y="112" width="100" height="34" rx="6" fill="#fff" stroke="#c2410c" stroke-width="2" /><text x="240" y="135" text-anchor="middle" fill="#1e293b">pi</text>
      <text x="240" y="176" text-anchor="middle" fill="#64748b">…</text>
      <text x="80" y="238" text-anchor="middle" fill="#3730a3">math.sqrt</text>
      <text x="240" y="238" text-anchor="middle" fill="#c2410c">cmath.sqrt</text>
      <text x="160" y="280" text-anchor="middle" fill="#475569" style="font-family: var(--slidev-font-sans, sans-serif); font-size: 18px">same name, different namespaces</text>
    </g>
  </svg>
</div>
</div>

<!--
This lecture is about namespaces, the way Python organizes names. It covers builtins, the functions that are always available; importing a module and importing names from a module; aliases with as; what goes wrong when two modules use the same name; and the dir() function, which lists the names Python can see. The rest of the class is work time.

The drawing on the right shows two boxes, one for the math module in indigo and one for the cmath module in orange. Each box contains a name sqrt and a name pi, and more names, shown by dots. Under the boxes are math.sqrt and cmath.sqrt, and at the bottom the caption "same name, different namespaces": both modules have a sqrt, but writing the module name in front says which one is meant.

CS2023 mapping (indicative, introductory coverage): Software Development Fundamentals (SDF) for using modules and libraries and the scope of names; Foundations of Programming Languages (FPL) for namespaces and name binding.

See also: last lecture on color, the Pixel class and the Image class; next lecture on more image processing.
-->

---
minutes: 1
---

# Last time: color, the Pixel class and the Image class

<div class="card">

What did we talk about last time?

- Color and images
- Pixel class
- Image class

</div>

<!--
Last time covered color and images: the RGB and CMYK color systems, the Pixel class, which stores one color as red, green and blue values, and the Image class, which loads, draws and changes pictures pixel by pixel. Today is about how Python finds names such as Pixel and FileImage when a program uses them.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# Namespaces

How Python keeps track of which name means what.

<!--
This part is about namespaces: where the names a program uses come from, and how imports add names.
-->

---
minutes: 2
---

# Namespaces are how Python organizes code and imports

- Did you ever wonder how Python code is **organized**?
- How do **imports** work?
- What happens if you write a function called `run()` but one of the libraries you're using has a function called `run()` too?
- The key organizing principle is **namespaces**

<!--
Imports. Did you ever wonder how Python code is organized? How do imports work? What happens if you write a function called run() but one of the libraries you're using has a function called run() too? The key organizing principle is namespaces.

A namespace is a collection of names, each one tied to a value, such as a number, a function or a module. The program itself has a namespace holding its variables and functions, and each module has its own namespace holding the names defined in it. The same name can exist in two namespaces without any problem, like two people with the same first name in different families. Problems only start when two different things end up with the same name in the same namespace: then the one added last replaces the other.
-->

---
minutes: 2
---

# Builtins are always available without an import

- Some special functions are always available and don't need to be imported
- These are called **builtins**
- IDLE shows these in purple font
- There are more, but these are the ones we've talked about in class

<div class="bi">
  <code>chr()</code><code>float()</code><code>input()</code><code>int()</code><code>len()</code><code>max()</code>
  <code>min()</code><code>print()</code><code>range()</code><code>round()</code><code>str()</code><code>sum()</code>
</div>

<style>
.bi { display: grid; grid-template-columns: repeat(6, auto); gap: 10px 14px; justify-content: start; margin-top: 16px; }
.bi code { font-size: 22px; padding: 4px 12px; color: #7e22ce; border: 2px solid #d8b4fe; border-radius: 8px; background: #faf5ff; }
</style>

<!--
Builtins. Some special functions are always available and don't need to be imported. These are called builtins, and they live in a namespace of their own that Python always searches last. IDLE shows these in purple font. There are more, but these are the ones we've talked about in class: chr(), float(), input(), int(), len(), max(), min(), print(), range(), round(), str() and sum(). They are shown in a grid of twelve purple boxes, in alphabetical order, like their color in IDLE. Python 3.13 has about 160 names in its builtins namespace in all.
-->

---
minutes: 2
---

# import math gives access to the module through its name

- Most of the imports in this class have been importing a **module**
- Doing so gives you access to code in the module
- But it also requires you to type the name of the module when using stuff from it

<div class="cols">
<div>

```python {all|1|2|3|all}
import math
print(math.pi)
print(math.sqrt(5))
```

</div>
<div>

Output:

```text
3.141592653589793
2.23606797749979
```

</div>
</div>

<!--
Importing a module. Most of the imports in this class have been importing a module, such as math, random or turtle. Doing so gives you access to code in the module, but it also requires you to type the name of the module when using stuff from it.

Line 1 adds one name, math, to the program's namespace; that name refers to the whole module. Line 2 looks up pi inside the math module and prints 3.141592653589793. Line 3 calls the module's sqrt() function and prints the square root of 5, 2.23606797749979. The dot means "look inside": math.pi is the name pi in math's namespace. The name pi on its own is still unknown to the program.
-->

---
minutes: 2
---

# from math import copies names into your own namespace

- If you don't want to type the name of a module, you can import functions or objects **from** the module
- You can even import everything from a module, using the wildcard `*`
- The problem is that you will run into problems if something is named `pi` or `sqrt` in another module you import everything from

<div class="cols">
<div>

```python {all|1|2|all}
from math import pi
print(pi)  # no math. needed!
```

</div>
<div>

```python {all|1|2|3|all}
from math import *
print(pi)  # math. is never needed again!
print(sqrt(5))
```

</div>
</div>

<style>
li { font-size: 21px; margin-top: 1px !important; margin-bottom: 1px !important; }
.slidev-code { font-size: 18px !important; }
</style>

<!--
Importing from a module. If you don't want to type the name of a module, you can import functions or objects from the module. You can even import everything from a module, using the wildcard *. The problem is that you will run into problems if something is named pi or sqrt in another module you import everything from.

In the left code block, from math import pi copies the one name pi into the program's own namespace, so print(pi) works with no math. in front. The name math itself is not added, so math.pi would now be a NameError. In the right code block, from math import * copies every public name from math, about 60 of them, including pi and sqrt, so math. is never needed again. The cost is that the program's namespace fills up with names it may not know about, and any of them can replace, or be replaced by, a name with the same spelling.
-->

---
minutes: 1.5
---

# import math as m gives a module a shorter name

- `as` imports a module under a **different name**, usually a short one
- The module's names are still used with a dot, so they stay in their own namespace

```python {all|1|2|3|all}
import math as m
print(m.pi)
print(m.sqrt(5))
```

- Common in real programs, for example `import numpy as np`

<!--
Aliases. as imports a module under a different name, usually a short one. Line 1 imports the math module but puts the name m, not math, into the program's namespace. Line 2 prints m.pi, 3.141592653589793, and line 3 prints m.sqrt(5), 2.23606797749979. The module's names are still used with a dot, so they stay in their own namespace and cannot collide with anything; only the typing is shorter. After this import the name math is not defined: math.pi would be a NameError.

This style is very common in real programs: data science code almost always starts with import numpy as np, for NumPy, a widely used library for working with large sets of numbers.
-->

---
minutes: 3
---

# Try it: which names does each import make available?

<ImportExplorer />

<!--
This interactive pairs an import statement with an expression and shows the two-line program, the names the import adds to the program's namespace, and the output, which is the value or the exact error from Python 3.13.

With no import at all, every expression fails: pi gives NameError: name 'pi' is not defined, and math.pi gives NameError: name 'math' is not defined. Did you forget to import 'math'? import math adds only the name math, so math.pi and math.sqrt(5) work, but pi and sqrt(5) do not. from math import pi adds only pi: pi works, sqrt(5) does not, and neither does math.pi, because the name math was never added. from math import * adds pi, sqrt and about 60 other names, so pi and sqrt(5) work, but math.pi still does not. import math as m adds only m, so only m.sqrt(5) works. The rule in every case: an expression works only if its first name is in the namespace.
-->

---
minutes: 2
---

# Two import * statements can replace each other's names

<CollisionDemo />

<!--
This interactive shows the problem from the "importing from a module" slide for real. The cmath module, for complex math, has its own sqrt() function, which works with complex numbers: numbers with an imaginary part, written with a j in Python. Its sqrt(-1) is 1j, and its sqrt(4) is (2+0j), the complex number 2 with an imaginary part of 0.

In the first version, from math import * and then from cmath import * both add a name sqrt. The second import replaces the first, so sqrt now means cmath's sqrt(): sqrt(4) prints (2+0j) instead of 2.0, and sqrt(-1) prints 1j. In the second version, only the order of the two import lines is swapped. Now math's sqrt() came last and won: sqrt(4) prints 2.0, but sqrt(-1) stops the program with ValueError: math domain error, because math's sqrt() has no answer for a negative number. The program never says which sqrt() it means, and a change in the order of two lines changes its behavior.

In the third version, import math and import cmath keep each sqrt() inside its own module's namespace. math.sqrt(4) prints 2.0 and cmath.sqrt(-1) prints 1j; the two never collide, and the code says which one it means. The same goes for the run() question from the start: a function run() written in the program and a run() brought in with import * replace each other, but run() and module.run() can live side by side.
-->

---
minutes: 2
---

# dir() lists the names Python can currently see

- You can use the `dir()` command to see what names are visible in your current Python environment
- We usually run `dir()` in **interactive mode** so that we can look through the names
- You can also use it to see what's inside a module you import

```python {all|1-2|3|4-5|6-7|all}
>>> dir()
['__annotations__', '__builtins__', '__doc__', '__loader__', '__name__', '__package__', '__spec__']
>>> import math
>>> dir()
['__annotations__', '__builtins__', '__doc__', '__loader__', '__name__', '__package__', '__spec__', 'math']
>>> dir(math)
['__doc__', '__loader__', '__name__', ..., 'pi', 'pow', 'prod', 'radians', 'remainder', 'sin', 'sinh', 'sqrt', ...]
```

<style>
li { font-size: 21px; margin-top: 1px !important; margin-bottom: 1px !important; }
.slidev-code { font-size: 18px !important; white-space: pre-wrap !important; }
</style>

<!--
If something goes wrong. You can use the dir() command to see what names are visible in your current Python environment. We usually run dir() in interactive mode, the Python shell with the >>> prompt, so that we can look through the names. You can also use it to see what's inside a module you import. This is the one place in these slides where code is shown in interactive mode, because interactive mode is the point of the slide.

The first dir() shows only seven special names, all starting and ending with two underscores, which Python creates for every program; one of them, __builtins__, is the namespace of the builtins. After import math, dir() shows the same names plus 'math': importing added exactly one name. dir(math) lists the names inside the math module's namespace, about 60 of them; the slide shows a shortened part of the list, with pi, sqrt and others in alphabetical order. The output shown is from Python 3.13. If a name gives a NameError, dir() shows whether it is really there, and dir(module) shows the exact spelling of what a module offers.
-->

---
minutes: 20
---

# Work time

<WorkTimer :minutes="20" />

<!--
Work time. The timer counts down from 20 minutes: its Start button begins the countdown, and the plus and minus buttons adjust the time.
-->

---
minutes: 1
---

# Next time: more image processing

<div class="cols">
<div class="card blue">

### Next time

- More image processing

</div>
<div class="card orange">

### Reminders

- Keep reading 6.4 and also read 6.5

</div>
</div>

<Credit />

<!--
Upcoming. Next time covers more image processing with the Image and Pixel classes.

Reminder: keep reading section 6.4 of the textbook, and also read section 6.5.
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
