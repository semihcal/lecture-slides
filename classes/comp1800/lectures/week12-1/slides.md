---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1800 – Objects and Classes
info: |
  An object groups data and the code that works with it. We call methods,
  read and add instance variables, and then write our own classes: a Planet
  class with a constructor, accessors, mutators and a __str__ method, plus a
  Student class and a Sentence class with special methods.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1800</div>

# A class is a <span class="hl">blueprint</span> for objects

<p class="cover-course">Computing in Python</p>

<div class="cover-topics">
  <span>Objects</span>
  <span>Methods</span>
  <span>__init__</span>
  <span>Accessors and mutators</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 300">
    <g style="font-family: var(--slidev-font-mono, monospace); font-size: 18px">
      <rect x="90" y="14" width="140" height="74" rx="10" fill="#eef2ff" stroke="#3730a3" stroke-width="3" stroke-dasharray="8 6" />
      <text x="160" y="44" text-anchor="middle" fill="#3730a3" font-weight="700">Planet</text>
      <text x="160" y="70" text-anchor="middle" fill="#3730a3">class</text>
      <line x1="130" y1="88" x2="84" y2="142" stroke="#475569" stroke-width="3" />
      <path d="M76 140 L78 156 L92 148 Z" fill="#475569" />
      <line x1="190" y1="88" x2="236" y2="142" stroke="#475569" stroke-width="3" />
      <path d="M228 148 L242 156 L244 140 Z" fill="#475569" />
      <rect x="10" y="158" width="140" height="120" rx="10" fill="#fff7ed" stroke="#c2410c" stroke-width="3" />
      <text x="24" y="188" fill="#c2410c" font-weight="700">'Jupiter'</text>
      <text x="24" y="218" fill="#334155">69911</text>
      <text x="24" y="244" fill="#334155">1.9e+27</text>
      <text x="24" y="270" fill="#334155">7.78E8</text>
      <rect x="170" y="158" width="140" height="120" rx="10" fill="#fff7ed" stroke="#c2410c" stroke-width="3" />
      <text x="184" y="188" fill="#c2410c" font-weight="700">'Mars'</text>
      <text x="184" y="218" fill="#334155">3390</text>
      <text x="184" y="244" fill="#334155">6.4e+23</text>
      <text x="184" y="270" fill="#334155">2.27E8</text>
    </g>
  </svg>
</div>
</div>

<!--
This lecture introduces objects and classes. An object groups together data, called instance variables, and code, called methods. The lecture calls methods on strings and lists, reads and adds instance variables, and then writes a class from scratch: a Planet class with a constructor (__init__), accessors, mutators and a __str__ method. It puts Planet objects in a list to find the biggest planet, and ends with two classes to write: a Student class, and a Sentence class that uses the special methods __getitem__, __len__ and __contains__.

The drawing on the right shows a dashed indigo box labelled "Planet class" at the top, with arrows down to two orange boxes: a Jupiter object holding its radius, mass and distance, and a Mars object holding its own. The class is the blueprint, drawn dashed because it holds no data of its own; each object made from it holds its own values.

CS2023 mapping (indicative, introductory coverage): Software Development Fundamentals (SDF) for objects, classes, methods and encapsulation; Foundations of Programming Languages (FPL) for object-oriented programming, constructors and special methods.

See also: last lecture on recursion and the Sierpinski triangle; next lecture, animating the solar system with Planet objects.
-->

---
minutes: 1
---

# Last time: recursion practice

<div class="card">

What did we talk about last time?

- Recursion practice
  - Sierpinski triangle!

</div>

<!--
Last time was recursion practice: drawing the Sierpinski triangle with drawTriangle(), mid() and a recursive sierpinski() function that calls itself three times. Today starts a new topic, objects.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# Objects in Python

An object keeps data and the code that works with it together.

<!--
Part 1 explains what an object is, how to call its methods and use its instance variables, and then how to write a class of your own.
-->

---
minutes: 3
---

# An object holds state and the methods that use it

<ObjectDiagram />

<!--
This replaces the source's diagram of a Person object. The orange box is one object. On the left is its state, the data it holds, in three instance variables: name is 'Ada Park', age is 34 and job is 'Engineer'. On the right is the code to interact with the state, its methods: getName(), getJob() and setAge(). The person is made up.

getName() and getJob() read an instance variable and return it without changing anything: person.getName() returns 'Ada Park'. setAge() changes the state: after person.setAge(35), the age instance variable is 35. The object keeps its data and the code that reads and changes that data together, which is the whole idea of an object.
-->

---
minutes: 1
---

# Objects group data and code together

- The idea of an object is to group together data and code
- You have used objects a bit already
  - Strings are objects
  - Even lists are a special kind of object

<!--
The idea of an object is to group data and code together. Objects have already appeared in this course: strings are objects, with methods such as lower() and split(), and lists are a kind of object too, with methods such as append() and sort(). Turtles are objects as well: yertle holds its position and heading, and its methods, such as forward() and left(), use and change them.
-->

---
minutes: 1.5
---

# Objects keep data safe, useful and grouped

- **Encapsulation**: hiding data to keep it safe
- Methods provide useful ways to interact with the data
- It's convenient to keep related data grouped together
  - You could have a list of Person objects instead of three separate lists of names, ages, and jobs

<!--
Why are objects a good idea? First, encapsulation: the data is hidden inside the object and changed through its methods, which keeps it safe. A method can, for example, refuse a negative age. Second, methods give useful, ready-made ways to work with the data, like a string's upper(). Third, keeping related data together is convenient: one list of Person objects, each holding its own name, age and job, is easier to keep in order than three separate lists of names, ages and jobs that must always line up.
-->

---
minutes: 1.5
---

# A method call is object, dot, method name, parentheses

- When you have an object, you can call methods on it
- A method is like a function, except that it has access to the details of the object
- To call a method, you type the name of the object, a dot, and the name of the method
- A method will always have parentheses after it
- Sometimes the parentheses will have arguments that the method uses

<!--
When you have an object, you can call its methods. A method is like a function, except that it has access to the details of the object it is called on. To call one, type the name of the object, a dot and the name of the method. A method always has parentheses after it, even when nothing goes inside, and sometimes the parentheses hold arguments that the method uses, as in yertle.forward(100).
-->

---
minutes: 2
---

# Strings and lists already have methods

You've called methods with strings, and on a list:

```python {all|1|2|3|4|5|all} {lines:true}
phrase = 'BOOM goes the dynamite!'
other1 = phrase.lower()  # gets lowercase version
other2 = phrase.upper()  # gets uppercase version
words = phrase.split()   # turns to list
words.sort()             # sorts the list
```

<!--
Line 1 makes a string. Line 2 calls the string's lower() method, which returns a lower-case copy, 'boom goes the dynamite!'. Line 3 calls upper(), which returns 'BOOM GOES THE DYNAMITE!'. Line 4 calls split(), which returns a list of the words: ['BOOM', 'goes', 'the', 'dynamite!']. Line 5 calls the list's sort() method, which sorts the list itself: capital letters come before lower-case ones, so words becomes ['BOOM', 'dynamite!', 'goes', 'the'].

Each call is an object, a dot, a method name and parentheses. The string methods return new strings and leave phrase unchanged, while sort() changes the list it is called on.
-->

---
minutes: 1
---

# Instance variables are an object's data, with no parentheses

- **Instance variables** are the data inside of an object
- Like methods, you can access an instance variable with the name of the object, a dot, and then the name of the member
- Unlike methods, instance variables never have parentheses
- They are values, not functions that do things

<!--
Instance variables are the data inside an object. Like a method, an instance variable is reached with the object's name, a dot and the variable's name, for example person.name. Unlike a method, it never has parentheses, because it is a value, not a function that does something. Methods and instance variables are both called members of the object.
-->

---
minutes: 1.5
---

# Python lets us add instance variables at any time

- Python allows us to add instance variables anytime we want
- Doing so lets us keep extra information in each object
- For example, we could give a Person object a nickname variable after creating it

```python {all|1|2|all} {lines:true}
ada = Person('Ada Park', 34, 'Engineer')
ada.nickname = 'Ace'
```

<!--
Python allows new instance variables to be added to an object at any time, which lets each object keep extra information.

Line 1 makes a Person object for Ada Park, 34, Engineer, and stores it in ada. Person is a class, and calling it like a function, with the values in parentheses, creates a new object; how that works is explained a few slides from now, with the constructor. Line 2 gives this one object a new instance variable, nickname, with the value 'Ace'. Other Person objects do not get a nickname; only ada has one.
-->

---
minutes: 1
---

# A class is a template for making objects

- Adding instance variables is fine, but what if you want to create an object from scratch?
- A **class** is a template for an object
- You can define a class that will allow you to create your own custom objects

<!--
Adding instance variables is fine, but often you want to create a new kind of object from scratch. A class is a template for objects: it says which instance variables each object has and which methods it can use. Defining a class lets you create your own custom objects.
-->

---
minutes: 2
---

# Classes are like blueprints for objects

<div class="bp">
<div class="bp-class">
<div class="bp-t">Person class</div>
<div>name</div><div>age</div><div>job</div>
</div>
<div class="bp-arrow">→</div>
<div class="bp-objs">
<div class="bp-obj"><div><span>name</span><code>'Ada'</code></div><div><span>age</span><code>34</code></div><div><span>job</span><code>'Engineer'</code></div></div>
<div class="bp-obj"><div><span>name</span><code>'Ben'</code></div><div><span>age</span><code>52</code></div><div><span>job</span><code>'Chef'</code></div></div>
<div class="bp-obj"><div><span>name</span><code>'Cleo'</code></div><div><span>age</span><code>27</code></div><div><span>job</span><code>'Pilot'</code></div></div>
</div>
</div>

<style>
.bp { display: flex; align-items: center; gap: 24px; margin-top: 30px; }
.bp-class { border: 3px dashed var(--c-accent, #3730a3); background: #eef2ff; border-radius: 12px; padding: 12px 24px; font-family: var(--slidev-font-mono, monospace); line-height: 1.8; }
.bp-t { font-family: var(--slidev-font-sans, sans-serif); font-weight: 700; color: var(--c-accent, #3730a3); }
.bp-arrow { font-size: 48px; color: #475569; }
.bp-objs { display: flex; flex-direction: column; gap: 14px; }
.bp-obj { display: flex; gap: 22px; border: 3px solid #c2410c; background: #fff7ed; border-radius: 12px; padding: 8px 18px; }
.bp-obj span { color: #64748b; margin-right: 8px; }
</style>

<!--
A class is like a blueprint. On the left, the dashed indigo box is the Person class: it lists the instance variables every Person object has, name, age and job, but holds no values itself. The arrow points to three orange boxes, three Person objects made from that one class: Ada, 34, Engineer; Ben, 52, Chef; and Cleo, 27, Pilot. The people are made up.

Like one blueprint used to build many houses, one class is used to make many objects. Every object has the same instance variables, but each holds its own values.
-->

---
minutes: 3
---

# The Planet class holds information about a planet

Let's look at an example class that holds information about a planet

```python {all|1|2|3-6|7-8|9-10|all} {lines:true}
class Planet:
    def __init__(self, name, radius, mass, distance):
        self.name = name
        self.radius = radius
        self.mass = mass
        self.distance = distance
    def getName(self):
        return self.name
    def setName(self, name):
        self.name = name
```

<style>
.slidev-code { font-size: 20px !important; line-height: 1.3 !important; }
</style>

<!--
This is a whole class. Line 1 starts it with the keyword class, the name Planet and a colon; everything indented under it belongs to the class. Class names start with a capital letter by convention.

Lines 2 to 6 are the constructor, __init__(), which sets up a new Planet object: it stores the four values it is given, name, radius, mass and distance, as instance variables of the object, self.name, self.radius and so on. Lines 7 and 8 are a method, getName(), that returns the planet's name. Lines 9 and 10 are a method, setName(), that changes the planet's name.

Each method is written like a function, with def, but inside the class, and each has self as its first parameter. The next slides explain self, the constructor and the two kinds of methods.
-->

---
minutes: 2
---

# self is the object the method is working on

- `self` is a reference to the object that you're currently inside of
- If you forget to use `self`, you aren't talking about the current object, you're talking about an outside variable
- When calling a method (or the constructor), you always ignore the `self` parameter
- The object itself is automatically supplied

<!--
self is a reference to the object the method is currently working on. In self.name = name, self.name is the instance variable inside the object, and name on the right is the parameter that was passed in.

If you forget self and write name = name, you are not talking about the object at all, just a local variable, and nothing is stored in the object.

When you call a method or the constructor, you leave the self parameter out: in planet1.getName(), Python automatically supplies planet1 as self. That is why getName(self) is defined with one parameter but called with none.
-->

---
minutes: 2
---

# The constructor `__init__()` sets up objects

- A **constructor** is a special kind of method that initializes the values inside of an object
- It's how a new object is created
- In Python, its name is always `__init__`
- It takes in the initial values for the object

```python {all|1|2|3-6|all} {lines:true}
class Planet:
    def __init__(self, name, radius, mass, distance):
        self.name = name
        self.radius = radius
        self.mass = mass
        self.distance = distance
```

<style>
.slidev-code { font-size: 20px !important; line-height: 1.3 !important; }
</style>

<!--
A constructor is a special method that puts the starting values inside a new object; it is how a new object is created. In Python its name is always __init__, short for initialize, with two underscores before and after. It takes the initial values for the object as parameters.

Line 2 lists the parameters: self, the new object, then the four starting values. Lines 3 to 6 copy each value into an instance variable of the new object. Without them, the values would be lost when __init__ finishes, because parameters only exist while the method runs.
-->

---
minutes: 2
---

# Calling the class's name runs its constructor

- To create a new object, you call its constructor
- This means typing the name of the class with parentheses after it, including the initial values for the object
- When you call the constructor, you don't pass in `self`!
  - That happens automatically

```python {all|1|2|all} {lines:true}
planet1 = Planet('Jupiter', 69911, 1.9E27, 7.78E8)
planet2 = Planet('Mars', 3390, 6.4e23, 2.27E8)
```

<!--
To create a new object, call its constructor by writing the class name with parentheses, and the initial values inside. self is not passed in: Python makes the new object and supplies it as self automatically.

Line 1 makes a Jupiter object: radius 69911 kilometers, mass 1.9E27 kilograms and distance from the sun 7.78E8 kilometers. 1.9E27 is scientific notation for 1.9 times 10 to the 27th power; a capital E or a lower-case e both work, as line 2 shows with 6.4e23. Line 2 makes a Mars object. planet1 and planet2 are two separate objects, each with its own four instance variables.
-->

---
minutes: 2
---

# Accessors read values without changing the object

- An **accessor** is a kind of method that gets a value out of an object
- It can read an existing value or compute a new one
- An accessor doesn't change the data inside the object
- Calling an accessor is like calling any other method on an object
  - Object name, dot, then method name
  - Leave off the self!

<div class="cols">
<div>

```python {all|1|2|all} {lines:true}
def getName(self):
    return self.name
```

</div>
<div>

```python {all|1|2|all} {lines:true}
name = planet1.getName()
print(name)
```

</div>
</div>

<!--
An accessor is a method that gets a value out of an object. It can return an instance variable as it is, or compute a new value from the instance variables, but it never changes the data inside the object. Accessor names often start with get.

On the left, getName() returns self.name. On the right, line 1 calls it on planet1: object name, dot, method name, and no argument for self. It returns 'Jupiter', which line 2 prints.
-->

---
minutes: 2
---

# Mutators change the data inside an object

- A **mutator** is a kind of method that sets a value in an object
- Its purpose is to change the data inside the object
- It could do some checking to make sure that a good value is supplied

```python {all|1|2|all} {lines:true}
def setName(self, name):
    self.name = name
```

```python {all|1|2|all} {lines:true}
planet1.setName('Jove')   # new name
print(planet1.getName())  # prints Jove
```

<!--
A mutator is a method that sets a value in an object: its purpose is to change the object's data. Mutator names often start with set. A mutator can also check the new value first, for example refusing a negative radius, which is one way objects keep their data safe.

The first block, setName(), stores the name it is given in self.name. In the second block, line 1 changes planet1's name to 'Jove', an old name for Jupiter, and line 2 prints planet1.getName(), which is now Jove. planet2 still has the name Mars.
-->

---
minutes: 3
---

# Try it: build planets from the Planet class

<ClassBuilder />

<!--
This interactive makes objects from the Planet class and shows where Python keeps each part. The dashed box is the class, the blueprint. It stores the methods, __init__(), getName() and setName(), once, and it lists the instance variables that __init__() gives every object: self.name, self.radius, self.mass and self.distance.

Each constructor button runs one line of code. Python runs __init__() with self as a brand-new object, and the four assignments fill that object with its own values. The object appears as an orange box titled by the variable that stores it, planet1, planet2 or planet3, and it holds only data: name, radius, mass and distance, shown the way Python prints them, so 1.9E27 prints as 1.9e+27 and 7.78E8 prints as 778000000.0. The label methods ↑ at the top of each box points back up to the class and shows that the methods are not copied into every object; each object belongs to the Planet class and Python looks its methods up there.

When a method is called, the method's line lights up in the class and the object that is self is outlined. planet1.setName('Jove') finds setName() in the class and runs it with self as planet1, so only planet1's name changes; planet2 and planet3 keep their names. print(planet2.getName()) prints Mars, because self is planet2 that time. One class stores the methods, and three objects each store their own data.
-->

---
minutes: 3
---

# Let's write accessors for radius, mass and distance

We need accessors for:

- Radius
- Mass
- Distance

<!--
The Planet class needs three more accessors, one for each remaining instance variable. Each has only self as a parameter and returns one instance variable:

def getRadius(self):
    return self.radius

def getMass(self):
    return self.mass

def getDistance(self):
    return self.distance

They go inside the class, indented like getName(). For Jupiter, planet1.getRadius() returns 69911, planet1.getMass() returns 1.9e+27 and planet1.getDistance() returns 778000000.0, checked in Python 3.13.
-->

---
minutes: 3
---

# Accessors can also compute new values

- Accessors don't have to report instance variables as they are
- They could also combine instance variables to answer questions
- Using formulas, we can find
  - Volume: $\frac{4}{3}\pi r^3$
  - Surface area: $4\pi r^2$
  - Density: $\frac{m}{V}$

<!--
Accessors don't have to return an instance variable as it is; they can combine instance variables to answer a question. With formulas: the volume of a sphere is four thirds pi r cubed, its surface area is 4 pi r squared, and density is mass divided by volume.

One solution, with import math at the top of the file:

def getVolume(self):
    return 4/3 * math.pi * self.radius**3

def getSurfaceArea(self):
    return 4 * math.pi * self.radius**2

def getDensity(self):
    return self.mass / self.getVolume()

getDensity() calls another method of the same object through self. For Earth, Planet('Earth', 6371, 6.0E24, 1.50E8), getDensity() returns about 5.54e12 kilograms per cubic kilometer, which is 5.54 grams per cubic centimeter, close to Earth's real average density. For Jupiter the volume is about 1.43e15 cubic kilometers. Results checked in Python 3.13.
-->

---
minutes: 3
---

# `__str__()` gives an object a readable string version

- Python uses a number of special methods
  - A constructor (`__init__`) is one
- What happens if you try to print a Planet object?
  - `<__main__.Planet object at 0x00000000030D4080>`
  - Not very helpful
- There's a special `__str__` method that gives back a string version of the object
- Let's make one that gives back the name

<!--
Python has a number of special methods, with two underscores before and after their names; the constructor, __init__, is one. Python calls them itself at certain moments.

Printing a Planet object without one gives something like <__main__.Planet object at 0x00000000030D4080>: the class name and a memory address, which is not very helpful. The address differs from run to run.

The special method __str__ returns a string version of the object, and print() and str() use it automatically. One that gives back the name:

def __str__(self):
    return self.name

With it, print(planet1) prints Jupiter. __str__ must return a string; it does not print anything itself.
-->

---
minutes: 1.5
---

# Data for the eight planets

We can make a number of planets using the following data

| Name | Radius (km) | Mass (kg) | Distance (km) |
| --- | --- | --- | --- |
| Mercury | 2440 | 3.3E23 | 5.79E7 |
| Venus | 6052 | 4.9E24 | 1.08E8 |
| Earth | 6371 | 6.0E24 | 1.50E8 |
| Mars | 3390 | 6.4E23 | 2.28E8 |
| Jupiter | 69911 | 1.9E27 | 7.78E8 |
| Saturn | 58232 | 5.7E26 | 1.42E9 |
| Uranus | 25362 | 8.7E25 | 2.87E9 |
| Neptune | 24622 | 1.0E26 | 4.50E9 |

<style>
.slidev-layout td, .slidev-layout th { padding-top: 1px !important; padding-bottom: 1px !important; }
</style>

<!--
The table gives the data for the eight planets: radius in kilometers, mass in kilograms and average distance from the sun in kilometers, rounded. Each row becomes one constructor call, for example mercury = Planet('Mercury', 2440, 3.3E23, 5.79E7) and earth = Planet('Earth', 6371, 6.0E24, 1.50E8).

Mars's distance is 2.28E8 here and 2.27E8 in the earlier example; both are roundings of about 227.9 million kilometers.
-->

---
minutes: 1
---

# Objects can go in lists like any other value

- It's convenient to put objects in lists
- We could have a list containing all the planets we made:

```python {all|1|2|all} {lines:true}
planets = [mercury, venus, earth, mars,
           jupiter, saturn, uranus, neptune]
```

<!--
Objects are values like any other, so they can go in a list. This list holds the eight Planet objects made from the table, in order from the sun. The line is wrapped inside the square brackets, which Python allows. planets[2] is the Earth object, and planets[2].getName() returns 'Earth'.
-->

---
minutes: 3
---

# Finding the biggest planet in the list

- With all the planets in a list, we could do something useful, like find the biggest planet
  - Obviously, this might be more interesting if the list were bigger

```python {all|1|2|3|4|5|all} {lines:true}
biggest = planets[0]
for planet in planets:
    if planet.getRadius() > biggest.getRadius():
        biggest = planet
print('Biggest:', biggest)
```

<!--
With the planets in a list, the biggest one can be found with the same pattern as finding the largest number. Line 1 starts by assuming the first planet, Mercury, is the biggest. Line 2 loops over every planet. Line 3 compares the radius of the current planet with the radius of the biggest one so far, using the getRadius() accessor, and line 4 remembers the current planet when it is bigger. biggest holds a whole Planet object, not just a number.

Line 5 prints the label 'Biggest:' and then the biggest planet: Biggest: Jupiter, checked in Python 3.13. print() puts a space between its two arguments, and it shows the planet's name because print() uses the __str__ method written earlier.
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
minutes: 1
---

# Next time: animating the solar system

<div class="cols">
<div class="card blue">

### Next time…

- Animating the solar system

</div>
<div class="card orange">

### Reminders

- Read sections 10.4, 10.5, and 10.6

</div>
</div>

<Credit />

<!--
Next time uses Planet objects to animate the solar system.

Reminder: read sections 10.4, 10.5 and 10.6 of the textbook.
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
