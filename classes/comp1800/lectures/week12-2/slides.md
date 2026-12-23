---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1800 – Hiding Data and the Solar System
info: |
  More practice writing classes: a Student class and a Sentence class with
  special methods. Then we hide an object's data with double-underscore names,
  and start a solar system animation by giving each Planet a position, a
  velocity, a color and its own turtle.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1800</div>

# Objects can <span class="hl">hide</span> their data

<p class="cover-course">Computing in Python</p>

<div class="cover-topics">
  <span>Class examples</span>
  <span>Encapsulation</span>
  <span>__ names</span>
  <span>Solar system</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 300">
    <g style="font-family: var(--slidev-font-mono, monospace); font-size: 18px">
      <rect x="20" y="30" width="280" height="150" rx="12" fill="#fff7ed" stroke="#c2410c" stroke-width="3" />
      <text x="36" y="60" fill="#9a3412" font-weight="700">planet</text>
      <rect x="36" y="76" width="248" height="88" rx="8" fill="#e2e8f0" stroke="#475569" stroke-width="2" stroke-dasharray="6 5" />
      <text x="50" y="104" fill="#334155">__name</text>
      <text x="50" y="134" fill="#334155">__radius</text>
      <rect x="214" y="96" width="40" height="34" rx="6" fill="#475569" />
      <path d="M222 96 v-10 a12 12 0 0 1 24 0 v10" fill="none" stroke="#475569" stroke-width="4" />
      <rect x="60" y="214" width="200" height="52" rx="26" fill="#eef2ff" stroke="#3730a3" stroke-width="3" />
      <text x="160" y="246" text-anchor="middle" fill="#3730a3" font-weight="700">getName()</text>
      <line x1="160" y1="214" x2="160" y2="184" stroke="#3730a3" stroke-width="3" />
      <path d="M152 188 L160 176 L168 188 Z" fill="#3730a3" />
    </g>
  </svg>
</div>
</div>

<!--
This lecture finishes the class examples from last time, a Student class and a Sentence class with special methods, and then looks at hiding data. Many languages can mark an object's variables as private; Python instead hides a variable whose name starts with a double underscore. The last part starts the solar system animation by adding a position, a velocity, a color and a turtle to the Planet class, and the lecture ends with work time.

The drawing on the right shows an orange object box labelled planet. Inside it, the variables __name and __radius sit in a grey dashed area with a padlock, meaning they are hidden from the outside. Below the box, a blue getName() method has an arrow pointing up into the object: methods are the way to reach hidden data.

CS2023 mapping (indicative, introductory coverage): Software Development Fundamentals (SDF) for classes, encapsulation and information hiding; Foundations of Programming Languages (FPL) for object-oriented programming and special methods.

See also: last lecture on objects and classes; next lecture, continuing the solar system animation.
-->

---
minutes: 1
---

# Last time: objects and classes

<div class="card">

What did we talk about last time?

- Objects
- Classes
  - Constructors
  - Accessors
  - Mutators

</div>

<!--
Last time introduced objects, which group data (instance variables) and code (methods), and classes, the blueprints for making objects. A class has a constructor, __init__, that sets up each new object's instance variables, accessors that read values without changing the object, and mutators that change the data inside it.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# Class examples

Two more classes to write: Student and Sentence.

<!--
Part 1 practises writing classes with two examples: a Student class with accessors and one mutator, and a Sentence class that uses special methods so that it can be used like a list.
-->

---
minutes: 4
---

# Let's write a Student class

- Let's write a Student class
- Instance variables:
  - First Name
  - Last Name
  - GPA
  - ID
- We need accessors for all of the instance variables
- And mutators for GPA

<!--
The task is a Student class with four instance variables, first name, last name, GPA and ID, an accessor for each, and a mutator for the GPA only. One solution:

class Student:
    def __init__(self, firstName, lastName, gpa, id):
        self.firstName = firstName
        self.lastName = lastName
        self.gpa = gpa
        self.id = id
    def getFirstName(self):
        return self.firstName
    def getLastName(self):
        return self.lastName
    def getGPA(self):
        return self.gpa
    def getID(self):
        return self.id
    def setGPA(self, gpa):
        self.gpa = gpa

Only the GPA gets a mutator, because a student's GPA changes every term while the name and ID normally stay the same. Leaving out the other mutators is a small example of encapsulation: the class only offers the changes that make sense. The parameter id hides Python's built-in id() function inside __init__, which does no harm here.
-->

---
minutes: 2
---

# Special methods let your class act like a collection

- Python has other special methods
- Some are useful if your class is designed to hold a collection of things
  - The `__getitem__` method retrieves an item based on the index specified
  - The `__len__` method returns the number of items in the collection
  - The `__contains__` method says whether or not an element is in your collection

<!--
Python has more special methods. Some are useful when a class holds a collection of things, so that its objects can be used like lists. __getitem__ is called for square brackets: obj[2] runs obj.__getitem__(2) and returns the item at that index. __len__ is called by len(obj) and returns the number of items. __contains__ is called by the in operator: 'cat' in obj runs obj.__contains__('cat') and returns True or False.
-->

---
minutes: 4
---

# Let's write a Sentence class

- Let's make a Sentence class
- Its constructor
  - Takes a string
  - Splits that string on spaces to make a list of strings
  - Stores that list as its instance variable
- The `__getitem__` method should return the specified words in the list
- The `__len__` method returns the number of words in the sentence
- The `__contains__` method should say whether the list contains the string the user is looking for

<!--
The task is a Sentence class that holds the words of a string. One solution:

class Sentence:
    def __init__(self, text):
        self.words = text.split(' ')
    def __getitem__(self, index):
        return self.words[index]
    def __len__(self):
        return len(self.words)
    def __contains__(self, word):
        return word in self.words

The constructor splits the string on spaces and stores the list in self.words. Each special method passes the job on to the list. With s = Sentence('the quick brown fox'): s[1] is 'quick', len(s) is 4, 'fox' in s is True and 'cat' in s is False, checked in Python 3.13. Because __getitem__ hands the index to the list, slices work too: s[1:3] is ['quick', 'brown'], and a for loop over s visits each word.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# Hiding data

Keeping an object's variables away from the outside world.

<!--
Part 2 is about encapsulation: keeping an object's data hidden so that it can only be changed through the object's methods, and how Python does this with double-underscore names.
-->

---
minutes: 2
---

# Encapsulation keeps member variables hidden from outside

- In many programming languages, there's a way to keep member variables hidden from the outside world
- Java, C++, and C# use the `private` keyword to mark member variables (and methods) as inaccessible from outside of the class
- Such variables can only be affected from the outside by methods

<!--
Encapsulation means keeping an object's data inside the object, so that code outside the class cannot read or change it directly. Member variables is another name for instance variables. In Java, C++ and C#, writing the keyword private in front of a variable (or a method) makes it inaccessible from outside the class: any code outside that tries to use it does not compile. The only way to read or change such a variable from outside is through the class's methods, its accessors and mutators.

This protects the object. For example, a Student class can make its GPA private and offer only a setGPA() method, which could check that the new GPA is between 0.0 and 4.0 before storing it. No other code could put a GPA of 17 into the object, because no other code can reach the variable.
-->

---
minutes: 3
---

# Python hides names that start with `__`

<div class="cols">
<div>

- Python doesn't have a `private` keyword
- Instead, it uses a naming convention to hide variables
- All member variables that you want to be hidden should have names that start with double underscore (`__`)
- Such variables cannot be accessed directly

</div>
<div>

- I didn't talk about data hiding before because:
  - Hiding variables in Python this way is not as universal as in languages like Java
  - It makes stuff ugly to read
  - It adds another layer of confusion
- If you're serious about writing object-oriented Python, you should still do it

</div>
</div>

<!--
Python has no private keyword. Instead, a variable whose name starts with two underscores, such as self.__name, is hidden: code outside the class that writes planet.__name gets an AttributeError, 'Planet' object has no attribute '__name', checked in Python 3.13. Inside the class's own methods, self.__name works normally.

How it works: inside a class, Python quietly renames every name that starts with two underscores (and does not also end with two) by putting an underscore and the class name in front. So self.__name inside the Planet class is really stored as _Planet__name. That is why planet.__name fails outside the class: the object has no variable with that exact name. This renaming is called name mangling. It means the hiding is not a lock: code outside can still write planet._Planet__name and get the value, but nobody does that by accident, so the data is protected from mistakes.

Names that start and end with two underscores, like __init__ and __str__, are special methods, not hidden ones; they are not renamed.

The slide gives the reasons this course has not used hiding so far: Python programmers do not use it as universally as Java programmers use private, the double underscores make code harder to read, and it adds one more idea to learn. Real object-oriented Python code should still hide data that the outside world should not touch.
-->

---
minutes: 2
---

# The Planet class with its data hidden

Here's part of the Planet class from before, with appropriate hiding

```python {all|1|2|3|4|5|6|7|8|9|10|11|all} {lines:true}
class Planet:
    def __init__(self, name, radius, mass, distance):
        self.__name = name
        self.__radius = radius
        self.__mass = mass
        self.__distance = distance
    def getName(self):
        return self.__name
    def setName(self, name):
        self.__name = name
```

<style>
.slidev-code { font-size: 20px !important; }
</style>

<!--
This is part of the Planet class from last time, with every instance variable hidden. Lines 3 to 6 in the constructor store the four values in self.__name, self.__radius, self.__mass and self.__distance instead of self.name and so on. The accessor getName() on lines 7 and 8 returns self.__name, and the mutator setName() on lines 9 and 10 changes it. These work because they are inside the class.

Outside the class, with planet = Planet('Jupiter', 69911, 1.9E27, 7.78E8), the code print(planet.getName()) prints Jupiter, but print(planet.__name) stops with AttributeError: 'Planet' object has no attribute '__name'. The accessors and mutators are now the only intended way to reach the data, which is exactly the point of encapsulation.
-->

---
minutes: 3
---

# Try it: reach into a hidden Planet

<HidingDemo />

<!--
This interactive uses the hidden Planet class from the previous slide. The orange box on the right shows what Python really stores inside the planet object: _Planet__name, _Planet__radius, _Planet__mass and _Planet__distance, because Python renames every __ variable inside the class by putting _Planet in front. The left side lists the code that has run and its output, all checked in Python 3.13.

print(planet.getName()) prints Jupiter: getName() is inside the class, so self.__name refers to _Planet__name. print(planet.__name) stops with AttributeError: 'Planet' object has no attribute '__name', because outside the class nothing is renamed and the object has no variable with exactly that name. print(planet._Planet__name) prints Jupiter, which shows that the hiding is a naming convention, not a lock. planet.setName('Saturn') changes the hidden name through the mutator, which is the intended way.

The last button shows a trap. planet.__name = 'Zeus' gives no error: outside the class nothing is renamed, so it simply adds a brand-new variable called __name to the object. After it, print(planet.__name) prints Zeus, but getName() still returns the real, hidden name, because _Planet__name did not change. A typo or a misunderstanding like this does not change the hidden data, which is part of what hiding protects against.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# Solar system

Planet objects that move and draw themselves.

<!--
Part 3 starts a solar system animation. Each planet becomes an object that knows where it is, how fast it is moving, its color, and has its own turtle to draw it.
-->

---
minutes: 2
---

# To animate a solar system, each Planet needs more data

- We already have a Planet class, but we need to add:
  - x location
  - y location
  - x velocity
  - y velocity
  - Color
  - A turtle object to draw the planet

<!--
The Planet class already stores a name, radius, mass and distance from the sun. To animate the planets, each one also needs to know where it is on the screen, its x and y location; how fast it is moving and in which direction, split into an x velocity and a y velocity; the color to draw it in; and a turtle object of its own that moves around and draws the planet's path. Each planet getting its own turtle is a good example of an object holding another object as an instance variable.
-->

---
minutes: 3
---

# The constructor adds position, velocity, color

```python {all|1|2-3|4|5|6|7|8|9|10|11|12|all} {lines:true}
class Planet:
    def __init__(self, name, radius, mass, distance,
                 xVelocity, yVelocity, color):
        self.name = name
        self.radius = radius
        self.mass = mass
        self.distance = distance
        self.x = distance
        self.y = 0
        self.xVelocity = xVelocity
        self.yVelocity = yVelocity
        self.color = color
```

<style>
.slidev-code { font-size: 19px !important; }
</style>

<!--
This is the first half of the updated Planet constructor; the next slide continues it. The def line is long, so it is written over lines 2 and 3; Python allows this because the line break is inside the parentheses. The constructor now takes three more parameters: xVelocity, yVelocity and color. Lines 4 to 7 store the name, radius, mass and distance as before.

Lines 8 and 9 set the starting position: every planet starts on the x axis, at x equal to its distance from the sun and y equal to 0, with the sun at the origin (0, 0). Lines 10 and 11 store the two parts of the velocity: how far the planet moves in x and in y at each step of the animation. Line 12 stores the color used to draw it.

These variables are not hidden with double underscores, to keep the animation code easier to read.
-->

---
minutes: 2
---

# Each Planet gets its own turtle to draw itself

```python {all|1|2|3|4|5|6|7|all} {lines:true}
        # turtle stuff
        self.turtle = turtle.Turtle()
        self.turtle.color(self.color)
        self.turtle.shape('circle')
        self.turtle.up()
        self.turtle.goto(self.x, self.y)
        self.turtle.down()
```

<!--
This is the second half of the same constructor, still inside __init__, which is why the lines are indented by eight spaces. Line 1 is a comment. Line 2 makes a new turtle and stores it in the instance variable self.turtle, so every Planet object has its own turtle; the program needs import turtle at the top for turtle.Turtle() to work. Line 3 sets the turtle's color to the planet's color, and line 4 changes its shape from the default arrow to a circle, so it looks like a planet.

Lines 5 to 7 move the turtle to the planet's starting position without drawing a line from the center: up() lifts the tail, goto(self.x, self.y) moves to (distance, 0), and down() puts the tail back down, so from then on the turtle draws the planet's path as it moves. The whole constructor compiles in Python 3.13; moving the planets is next time.
-->

---
minutes: 20
hide: true
---

# Work time

<WorkTimer :minutes="20" />

<!--
Work time for Assignment 8. The timer counts down from 20 minutes: its Start button begins the countdown, and the plus and minus buttons adjust the time.
-->

---
minutes: 1
---

# Next time: the solar system continues

<div class="cols">
<div class="card blue">

### Next time…

- Solar System Cont.
- Work time

</div>
<div class="card orange">

### Reminders

- Finish Assignment 8

</div>
</div>

<Credit />

<!--
Next time continues the solar system: moving each Planet with its velocity, and more work time.

Reminder: finish Assignment 8.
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
