---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1800 – Bears and Fish Behaviour
info: |
  We write the Bear class and the code that places fish and bears in the world.
  The type() and isinstance() functions tell what kind of object a value is, and
  we use them to give fish their behaviour: dying, breeding and moving.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1800</div>

# Fish that <span class="hl">live</span>, breed and move

<p class="cover-course">Computing in Python</p>

<div class="cover-topics">
  <span>Bear class</span>
  <span>isinstance()</span>
  <span>Neighbours</span>
  <span>Fish behaviour</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 300">
    <g stroke="#cbd5e1" stroke-width="2">
      <line x1="40" y1="40" x2="280" y2="40" /><line x1="40" y1="100" x2="280" y2="100" />
      <line x1="40" y1="160" x2="280" y2="160" /><line x1="40" y1="220" x2="280" y2="220" />
      <line x1="40" y1="40" x2="40" y2="220" /><line x1="100" y1="40" x2="100" y2="220" />
      <line x1="160" y1="40" x2="160" y2="220" /><line x1="220" y1="40" x2="220" y2="220" />
      <line x1="280" y1="40" x2="280" y2="220" />
    </g>
    <g fill="#fef3c7" stroke="#b45309" stroke-width="2">
      <circle cx="100" cy="40" r="15" /><circle cx="160" cy="40" r="15" /><circle cx="220" cy="40" r="15" />
      <circle cx="100" cy="100" r="15" /><circle cx="220" cy="100" r="15" />
      <circle cx="100" cy="160" r="15" /><circle cx="160" cy="160" r="15" /><circle cx="220" cy="160" r="15" />
    </g>
    <polygon points="174,100 150,89 150,111" fill="#2563eb" />
    <polygon points="234,160 210,149 210,171" fill="#2563eb" />
    <rect x="28" y="208" width="24" height="24" fill="#7c2d12" />
    <text x="160" y="275" text-anchor="middle" style="font-family: var(--slidev-font-mono, monospace); font-size: 20px" fill="#334155">isinstance(thing, Fish)</text>
  </svg>
</div>
</div>

<!--
This lecture continues the fish and bears simulation. It writes the Bear class, places fish and bears at random in the world, introduces the type() and isinstance() functions, and then gives fish their behaviour: a fish counts the fish around it, dies if it is crowded, breeds when it is old enough, and moves.

The drawing on the right shows a grid. A blue triangle, a fish, sits in the middle, and the eight grid points around it are circled: these are its neighbours. One of the neighbours holds another fish, and a brown square, a bear, sits in a corner. Under the grid is isinstance(thing, Fish), the test a creature uses to ask whether a neighbour is a fish.

CS2023 mapping (indicative, introductory coverage): Software Development Fundamentals (SDF) for writing methods from a specification and for using several classes together; Foundations of Programming Languages (FPL) for types and type checking with type() and isinstance(); Modeling, through a discrete event simulation of an ecosystem.

See also: last lecture, the World class and the start of the Fish class; next lecture, the behaviour of bears and inheritance.
-->

---
minutes: 1
---

# Last time: simulations and the ecosystem

<div class="card">

What did we talk about last time?

- Simulations
- Fish and bears example

</div>

<!--
Last time compared continuous simulations, like the solar system, with discrete event simulations, which move forward one event at a time. It then planned an ecosystem of fish and bears on a grid, drew UML class diagrams for the World, Bear and Fish classes, wrote the World class, and started the Fish class with its constructor, accessors, mutators and move().
-->

---
minutes: 1
---

# Class diagram for World

Here is a UML class diagram for the World class

<div class="uml">
  <div class="uml-name">World</div>
  <div class="uml-sec uml-vars"><span>maxX</span><span>maxY</span><span>thingList</span><span>grid</span><span>turtle</span><span>screen</span></div>
  <div class="uml-sec uml-meth"><span>draw()</span><span>getMaxX()</span><span>getMaxY()</span><span>addThing()</span><span>deleteThing()</span><span>moveThing()</span><span>live()</span><span>emptyLocation()</span><span>lookAtLocation()</span></div>
</div>

<style>
.uml { border: 2px solid #334155; width: 520px; margin: 10px auto 0; background: #fff; font-family: var(--slidev-font-mono, monospace); font-size: 20px; line-height: 1.2; }
.uml-name { text-align: center; font-weight: 700; padding: 6px; border-bottom: 2px solid #334155; background: #eef2ff; color: #3730a3; }
.uml-sec { padding: 6px 14px; }
.uml-sec + .uml-sec { border-top: 2px solid #334155; }
.uml-vars { display: grid; grid-template-columns: 1fr; gap: 0; }
.uml-meth { column-count: 2; column-gap: 24px; }
.uml-meth span { display: block; }
</style>

<!--
This is the World class diagram from last time, written last lecture. The middle section lists its six instance variables: maxX and maxY, the size of the world; thingList, the list of all lifeforms; grid, the list of lists recording where each lifeform is; turtle, which draws the grid; and screen, the turtle window.

The bottom section lists its nine methods: draw(); the accessors getMaxX() and getMaxY(); addThing(), deleteThing() and moveThing(); live(), which lets one random lifeform live for a time unit; emptyLocation(); and lookAtLocation(). Each instance variable is on its own line, as in any UML class diagram; the methods are split into two columns only so they fit on the slide.
-->

---
minutes: 1
---

# Class diagram for Bear

Here is a UML class diagram for the Bear class

<div class="uml">
  <div class="uml-name">Bear</div>
  <div class="uml-sec uml-vars"><span>x</span><span>y</span><span>world</span><span>breedTick</span><span>starveTick</span><span>turtle</span></div>
  <div class="uml-sec uml-meth"><span>getX()</span><span>getY()</span><span>setX()</span><span>setY()</span><span>setWorld()</span><span>appear()</span><span>hide()</span><span>move()</span><span>live()</span><span>tryToBreed()</span><span>tryToMove()</span><span>tryToEat()</span></div>
</div>

<style>
.uml { border: 2px solid #334155; width: 520px; margin: 10px auto 0; background: #fff; font-family: var(--slidev-font-mono, monospace); font-size: 20px; line-height: 1.2; }
.uml-name { text-align: center; font-weight: 700; padding: 6px; border-bottom: 2px solid #334155; background: #eef2ff; color: #3730a3; }
.uml-sec { padding: 6px 14px; }
.uml-sec + .uml-sec { border-top: 2px solid #334155; }
.uml-vars { display: grid; grid-template-columns: 1fr; gap: 0; }
.uml-meth { column-count: 2; column-gap: 24px; }
.uml-meth span { display: block; }
</style>

<!--
The Bear class diagram lists six instance variables: x and y, its location; world, the World it lives in; breedTick, how many time units since it last bred; starveTick, how many time units since it last ate; and turtle, which draws it.

Its methods are the accessors getX() and getY(); the mutators setX(), setY() and setWorld(); appear() and hide(); move(); live(); and three helper methods that live() uses: tryToBreed(), tryToMove() and tryToEat(). Today the Bear class gets everything up to move(); its live() and helpers come next time.
-->

---
minutes: 1
---

# Class diagram for Fish

Here is a UML class diagram for the Fish class

<div class="uml">
  <div class="uml-name">Fish</div>
  <div class="uml-sec uml-vars"><span>x</span><span>y</span><span>world</span><span>breedTick</span><span>turtle</span></div>
  <div class="uml-sec uml-meth"><span>getX()</span><span>getY()</span><span>setX()</span><span>setY()</span><span>setWorld()</span><span>appear()</span><span>hide()</span><span>move()</span><span>live()</span><span>tryToMove()</span></div>
</div>

<style>
.uml { border: 2px solid #334155; width: 520px; margin: 10px auto 0; background: #fff; font-family: var(--slidev-font-mono, monospace); font-size: 20px; line-height: 1.2; }
.uml-name { text-align: center; font-weight: 700; padding: 6px; border-bottom: 2px solid #334155; background: #eef2ff; color: #3730a3; }
.uml-sec { padding: 6px 14px; }
.uml-sec + .uml-sec { border-top: 2px solid #334155; }
.uml-vars { display: grid; grid-template-columns: 1fr; gap: 0; }
.uml-meth { column-count: 2; column-gap: 24px; }
.uml-meth span { display: block; }
</style>

<!--
The Fish class diagram has the instance variables x, y, world, breedTick and turtle; there is no starveTick, because fish never starve. Its methods are getX(), getY(), setX(), setY(), setWorld(), appear(), hide(), move(), live() and the helper tryToMove().

Fish also breed, and later in this lecture the Fish class gets a tryToBreed() method that works like the bear's. That method is not listed in this diagram, which shows only tryToMove() as a helper; the full Fish class ends up with both helpers.
-->

---
minutes: 2.5
---

# Try it: explore the three class diagrams

<UmlExplorer />

<!--
This interactive shows the three class diagrams one at a time. The buttons at the top choose World, Bear or Fish. Each diagram has the class name at the top, the instance variables in the orange middle section and the methods in the bottom section.

Clicking any member shows whether it is an instance variable or a method and what it is for. In the Bear diagram, starveTick, tryToBreed() and tryToEat() are tagged "Bear only": they are the members the Fish diagram does not have. Every member of Fish is also in Bear, which is why the Bear class written next starts out almost the same as the Fish class.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# Bear Class

The second kind of lifeform.

<!--
This part writes the Bear class up to its move() method. It is very close to the Fish class from last time: the differences are the turtle's shape and the extra starveTick, which counts how long the bear has gone without eating.
-->

---
minutes: 3
---

# Implementing Bear: the constructor

<div class="cols hdr">
<div>

- Create a constructor for Bear with the following header:
- It should:
  - Create a turtle
  - Put the turtle's tail up
  - Hide the turtle
  - Set the turtle's shape to a square (since we don't have cool bear and fish pictures like the book does)
  - Set the x and y to 0
  - Set the world to None
  - Set the breedTick to 0
  - Set the starveTick to 0

</div>
<div>

```python {all} {lines:true}
def __init__(self):
```

</div>
</div>

<style>
.slidev-layout li { font-size: 19px; }
.slidev-code { font-size: 18px !important; }
.cols.hdr { grid-template-columns: 1fr 330px; }
</style>

<!--
A new bear is not in any world yet, so the constructor takes no arguments besides self. It gets its own turtle with the tail up, so it draws no lines as it moves, hidden until it is added to a world, and shaped like a square so bears look different from the triangle-shaped fish. Its location starts at (0, 0), its world is None, and both counters start at 0: breedTick because it has never bred, and starveTick because it has just been created and is not hungry yet.

Tested solution, inside class Bear:

    def __init__(self):
        self.turtle = turtle.Turtle()
        self.turtle.up()
        self.turtle.hideturtle()
        self.turtle.shape('square')
        self.x = 0
        self.y = 0
        self.world = None
        self.breedTick = 0
        self.starveTick = 0

The only differences from the Fish constructor are the shape, 'square' instead of 'triangle', and the last line, starveTick.
-->

---
minutes: 1.5
---

# Accessors for Bear

Write the following accessors for Bear

```python {all|1|2|all} {lines:true}
def getX(self):
def getY(self):
```

<!--
The two accessors return the bear's location, exactly as the Fish accessors do.

Tested solutions, inside class Bear:

    def getX(self):
        return self.x

    def getY(self):
        return self.y
-->

---
minutes: 2.5
---

# Mutators for Bear

Write the following mutators for Bear

```python {all|1|2|3|4|5|all} {lines:true}
def setX(self):
def setY(self):
def setWorld(self):
def appear(self): # move turtle to x and y and show
def hide(self): # hide turtle
```

<!--
These methods change the bear or its turtle. setX(), setY() and setWorld() store new values; addThing() in the World class calls all three when a bear is added to the world. appear() moves the bear's turtle to its location and shows it, and hide() hides the turtle; deleteThing() calls hide() when a bear dies.

The headers on the slide list only self, but a mutator needs the new value as a second parameter: addThing() calls thing.setX(x), thing.setY(y) and thing.setWorld(self), each with one argument. Written with only self, those calls stop with TypeError: Bear.setX() takes 1 positional argument but 2 were given. The Fish mutators from last time have the extra parameter, and the tested solutions below do too.

Tested solutions, inside class Bear:

    def setX(self, x):
        self.x = x

    def setY(self, y):
        self.y = y

    def setWorld(self, world):
        self.world = world

    def appear(self):
        self.turtle.goto(self.x, self.y)
        self.turtle.showturtle()

    def hide(self):
        self.turtle.hideturtle()
-->

---
minutes: 2.5
---

# move() moves a bear in the world and on the screen

<div class="cols hdr">
<div>

- Write a method with the following header:
- It should:
  - Tell world to move a thing from the current x and y to the new ones
  - Set the x and y values to the new ones
  - Move the turtle the new location as well

</div>
<div>

```python {all} {lines:true}
def move(self, newX, newY):
```

</div>
</div>

<style>
.slidev-code { font-size: 18px !important; }
.cols.hdr { grid-template-columns: 1fr 420px; }
</style>

<!--
A bear's move() is the same as a fish's. It changes three things that must agree: the world's grid, the bear's own x and y, and the turtle on the screen.

Tested solution, inside class Bear:

    def move(self, newX, newY):
        self.world.moveThing(self.x, self.y, newX, newY)
        self.x = newX
        self.y = newY
        self.turtle.goto(newX, newY)

The call to moveThing() comes first, while self.x and self.y still hold the old location, so the world moves the bear out of the right grid cell.
-->

---
minutes: 3
---

# Code to place Fish and Bear objects

The following code creates a World and places Fish and Bear objects

<div class="cols">
<div>

```python {all} {lines:true}
bearCount = 10
fishCount = 10
worldLife = 2500
width = 50
height = 25
world = World(width, height)
world.draw()
for i in range(fishCount):
    fish = Fish()
    x = random.randrange(width)
    y = random.randrange(height)
    while not world.emptyLocation(x, y):
        x = random.randrange(width)
        y = random.randrange(height)
    world.addThing(fish, x, y)
```

</div>
<div>

```python {all} {lines:true,startLine:16}
for i in range(bearCount):
    bear = Bear()
    x = random.randrange(width)
    y = random.randrange(height)
    while not world.emptyLocation(x, y):
        x = random.randrange(width)
        y = random.randrange(height)
    world.addThing(bear, x, y)
```

</div>
</div>

<style>
.slidev-code { font-size: 15px !important; line-height: 1.35 !important; padding: 8px 10px !important; }
.cols { grid-template-columns: 1fr 1fr; gap: 12px; }
.slidev-layout .slidev-code-wrapper { margin: 0 !important; }
</style>

<!--
This code builds the ecosystem. Lines 1 to 5 set the numbers: 10 bears, 10 fish, a world life of 2500 time units (used at the end of the simulation), and a world 50 points wide and 25 high. Line 6 creates the World and line 7 draws its grid.

Lines 8 to 15 add the fish. Each time round the loop, line 9 creates a new Fish, and lines 10 and 11 pick a random location. random.randrange(width) gives a random whole number from 0 up to, but not including, width, so from 0 to 49; it does the same job as random.randint(0, width - 1). A location may already hold a creature, so the while loop on lines 12 to 14 keeps picking new random locations as long as the chosen one is not empty. Line 15 adds the fish at the empty location; addThing() sets its x, y and world, records it in the grid and thingList, and makes it appear.

Lines 16 to 23, on the right, do the same for the bears. The program also needs import random and import turtle at the top, and the World, Fish and Bear classes. Run with the classes written so far, it places 20 creatures: thingList holds 10 fish and 10 bears, each at a different grid point.
-->

---
minutes: 1
---

# Coming up: behaviour

- Now we can create Fish and Bear objects and put them in a World object
- The next step is to give them behaviors:
  - Moving
  - Breeding
  - Eating
- We can even add other kinds of objects to the ecosystem

<!--
The program can now build a world full of fish and bears, but they just sit there. The next step is to give each kind of creature behaviour: moving to a neighbouring space, breeding to make new creatures of the same kind, and, for bears, eating fish. Because each creature decides for itself what to do in its own live() method, other kinds of creatures could be added to the ecosystem later, each with its own rules.

A bear that eats needs to know whether a neighbour is a fish, and a fish counting its neighbours needs to know which of them are fish. That is what the next part is about.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# isinstance()

Asking what kind of object a value is.

<!--
This part shows how Python can tell what type a value has: type() reports it, and isinstance() checks it, which is what fish and bears need to recognise each other.
-->

---
minutes: 2
---

# type() shows what kind of value a variable holds now

- Types are pretty loose in Python
- You can say x = 5 and later x = 'goat', and x will have a different type based on what's inside of it
- You can use the `type()` function to see what the type of something currently is

```python {all|1|2|3|4|all} {lines:true}
x = 5
print(type(x)) # prints <class 'int'>
x = 'goat'
print(type(x)) # prints <class 'str'>
```

<!--
In Python a variable does not have a fixed type; the value inside it does. Line 1 stores the int 5 in x, and line 2 prints <class 'int'>. Line 3 stores the string 'goat' in the same variable, and line 4 now prints <class 'str'>. These outputs were checked with Python 3.13.

type() is a built-in function that returns the class of a value. The word class in the output is the same idea as the classes written in this course: int and str are classes built into Python, and type() of a Fish object would be the Fish class.
-->

---
minutes: 2
---

# isinstance() checks whether a value has a certain type

- If you want to test to see if a variable has a certain type, you can also use the `isinstance()` function
- It's useful for if statements
- It will also help us find out if an object is a Fish or a Bear

```python {all|1|2|3|4|5|all} {lines:true}
x = 5
if isinstance(x, int):
    print("It's an int!")
else:
    print("What's going on?")
```

<!--
isinstance(value, className) returns True if the value belongs to that class and False otherwise. Because it returns a Boolean, it fits straight into an if statement. Line 1 stores 5 in x; line 2 asks whether x is an int, which is True, so line 3 prints It's an int! and the else branch on lines 4 and 5 is skipped.

The same test works with the classes of the simulation: isinstance(thing, Fish) is True when thing is a Fish object and False when it is a Bear. A fish uses it to count the fish around it, and a bear will use it to find fish to eat.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# Fish Behavior

Counting neighbours, dying, breeding and moving.

<!--
This part gives the Fish class its behaviour: the live() method and the two helpers it uses, tryToBreed() and tryToMove(). All three look at the eight spaces around the fish.
-->

---
minutes: 2
---

# Offsets find the eight neighbours

<div class="cols">
<div>

- There are a few ways to look at the eight neighboring spaces around a fish (or a bear)
- One way is to look at all the offsets from a list
- For example, if your location is (x, y), you can add each of the following offsets to get all possible neighboring locations:

</div>
<div>

<div class="nbr">
  <span>(x - 1, y + 1)</span><span>(x, y + 1)</span><span>(x + 1, y + 1)</span>
  <span>(x - 1, y)</span><span class="me">(x, y)</span><span>(x + 1, y)</span>
  <span>(x - 1, y - 1)</span><span>(x, y - 1)</span><span>(x + 1, y - 1)</span>
</div>

</div>
</div>

```python {all|1|2|3|all} {lines:true}
offsets = [(-1, 1), (0, 1), (1, 1),
           (-1, 0), (1, 0),
           (-1, -1), (0, -1), (1, -1)]
```

<style>
.slidev-layout li { font-size: 21px; }
.cols { grid-template-columns: 1fr 1.25fr; }
.nbr { display: grid; grid-template-columns: repeat(3, 1fr); border: 2px solid #334155; font-family: var(--slidev-font-mono, monospace); font-size: 18px; background: #fff; }
.nbr span { padding: 12px 4px; text-align: center; border: 1px solid #cbd5e1; }
.nbr .me { background: #dbeafe; font-weight: 700; }
.slidev-code { font-size: 20px !important; }
</style>

<!--
A creature at (x, y) has eight neighbours: the spaces above, below, left, right and on the four diagonals. The table shows them laid out the way they sit on the grid, with the creature's own location (x, y) in the middle: the top row has y + 1, the bottom row y - 1, the left column x - 1 and the right column x + 1.

Each neighbour is the creature's location plus an offset, a pair (dx, dy) of numbers from -1 to 1. The list offsets holds the eight offsets as tuples, in the same order as the table read row by row, leaving out (0, 0), the creature itself. It is split over three lines here so it fits; Python allows a list to continue on the next line inside its brackets. For one offset, the neighbour is at (x + offset[0], y + offset[1]).

A creature on the edge of the world has fewer than eight neighbours inside the world: some of the eight locations are outside the grid, for example x - 1 is -1 when x is 0. Code that uses the offsets has to check that a location is inside the world before looking at the grid there.
-->

---
minutes: 3
---

# Try it: the eight neighbours of a grid point

<NeighbourOffsets />

<!--
This interactive shows a 7 by 5 world. The blue square is the chosen location, and the eight circles around it are its neighbours, numbered 0 to 7 by their index in the offsets list. The table lists each index, its offset and the neighbour's location. Clicking any grid point chooses it instead.

At (3, 2) all eight neighbours are inside the world. At an edge, some neighbours are outside it: they are drawn dashed and marked outside in the table. At the corner (0, 0) only three of the eight are inside.

"Pick a random offset" does what tryToBreed() and tryToMove() do: random.randrange(8) gives an index from 0 to 7, and the location is the chosen point plus that offset. If the location is outside the world, the code picks again; the picks so far are listed, and the loop stops at the first location inside the world. Near a corner it often takes several picks.
-->

---
minutes: 3
---

# Fish life: what a fish does on its turn

<div class="cols hdr">
<div>

- When a fish gets a turn to live, this is what it does:
  - Counts the fish that are near it (occupying the eight neighboring spaces)
  - If there are two or more neighboring fish, it dies (removing itself from the world)
  - Otherwise,
    - Increase its breeding counter by one
    - If its breeding counter is twelve or more,
      - Try to breed
    - Try to move

</div>
<div>

```python {all} {lines:true}
def live(self):
```

</div>
</div>

<style>
.slidev-layout li { font-size: 21px; }
.slidev-code { font-size: 18px !important; }
.cols.hdr { grid-template-columns: 1fr 330px; }
</style>

<!--
World's live() picks a random creature and calls its live() method; this is the Fish version. A fish first counts the fish in its eight neighbouring spaces. Fish need room, so a fish with two or more fish around it dies of overcrowding and removes itself from the world. Otherwise it gets one time unit older towards breeding; once its breeding counter reaches 12 it tries to breed, and then it tries to move.

Tested solution, inside class Fish (the program has import random at the top):

    def live(self):
        offsets = [(-1, 1), (0, 1), (1, 1), (-1, 0), (1, 0), (-1, -1), (0, -1), (1, -1)]
        adjFish = 0
        for offset in offsets:
            newX = self.x + offset[0]
            newY = self.y + offset[1]
            if newX >= 0 and newX < self.world.getMaxX() and newY >= 0 and newY < self.world.getMaxY():
                if (not self.world.emptyLocation(newX, newY)) and isinstance(self.world.lookAtLocation(newX, newY), Fish):
                    adjFish = adjFish + 1
        if adjFish >= 2:
            self.world.deleteThing(self)
        else:
            self.breedTick = self.breedTick + 1
            if self.breedTick >= 12:
                self.tryToBreed()
            self.tryToMove()

The loop visits each offset and works out the neighbour's location. The first if makes sure the location is inside the world, so the grid is never indexed outside its rows and columns. The second if counts the neighbour only if the space is not empty and the creature there is a Fish; a bear next to the fish does not count. In a test with a fish at (2, 2) and fish at (1, 2) and (3, 3), live() removed the middle fish from the world.
-->

---
minutes: 3
---

# Try it: step through a fish's live()

<FishLiveStepper />

<!--
This interactive runs one fish's live() on a 7 by 5 world with five fish. The buttons choose which fish lives: fish1 is crowded, with fish2 and fish3 beside it; fish4 is alone with breedTick 11; fish5 is alone in the top right corner with breedTick 3. Step runs one rule at a time, and the rule being run is highlighted in the list on the right.

fish1 counts two neighbouring fish, so it dies and its live() ends there. fish4 counts none, so its breedTick goes up to 12, which makes it try to breed: a random offset is picked, and if that space is empty a new fish, drawn in green, appears there and fish4's breedTick goes back to 0. Then it tries to move. fish5 in the corner counts none, its breedTick goes up to 4, which is less than 12, so it only tries to move; from the corner most random offsets point outside the world, so the message often shows several picks before one lands inside it.

Start over runs the same fish again with new random numbers, so the breeding and moving can turn out differently each time.
-->

---
minutes: 3
---

# tryToBreed() method for Fish

<div class="cols hdr">
<div>

- Write a method with the following header:
- It should:
  - Randomly pick a location using the list of eight possible offsets
  - (Keep picking offsets if the location is out of bounds)
  - If the random location is empty,
    - Create a new fish in that location
    - Add the new object to the world
    - Set its breeding counter to 0

</div>
<div>

```python {all} {lines:true}
def tryToBreed(self):
```

</div>
</div>

<style>
.slidev-layout li { font-size: 21px; }
.slidev-code { font-size: 18px !important; }
.cols.hdr { grid-template-columns: 1fr 330px; }
</style>

<!--
A fish that is old enough tries to have a baby in one neighbouring space chosen at random. If the chosen space is outside the world, it picks again; if the space inside the world is taken, the fish does not breed this turn and its counter stays where it is, so it tries again on its next turn.

Tested solution, inside class Fish:

    def tryToBreed(self):
        offsets = [(-1, 1), (0, 1), (1, 1), (-1, 0), (1, 0), (-1, -1), (0, -1), (1, -1)]
        randomOffsetIndex = random.randrange(len(offsets))
        randomOffset = offsets[randomOffsetIndex]
        nextX = self.x + randomOffset[0]
        nextY = self.y + randomOffset[1]
        while not (nextX >= 0 and nextX < self.world.getMaxX() and nextY >= 0 and nextY < self.world.getMaxY()):
            randomOffsetIndex = random.randrange(len(offsets))
            randomOffset = offsets[randomOffsetIndex]
            nextX = self.x + randomOffset[0]
            nextY = self.y + randomOffset[1]
        if self.world.emptyLocation(nextX, nextY):
            childThing = Fish()
            self.world.addThing(childThing, nextX, nextY)
            self.breedTick = 0

random.randrange(len(offsets)) picks an index from 0 to 7. The while loop repeats the pick as long as the location is outside the world. Only then is the grid checked: if the space is empty, a new Fish is created and added there, and the parent's breeding counter is reset to 0. "Its breeding counter" means the parent's: the new fish already starts with breedTick 0 from its constructor.
-->

---
minutes: 2.5
---

# tryToMove() method for Fish

<div class="cols hdr">
<div>

- Write a method with the following header:
- It should:
  - Randomly pick a location using the list of eight possible offsets
  - (Keep picking offsets if the location is out of bounds)
  - If the random location is empty,
    - Move to that location

</div>
<div>

```python {all} {lines:true}
def tryToMove(self):
```

</div>
</div>

<style>
.slidev-layout li { font-size: 21px; }
.slidev-code { font-size: 18px !important; }
.cols.hdr { grid-template-columns: 1fr 330px; }
</style>

<!--
tryToMove() picks a random neighbouring location the same way as tryToBreed(), and moves there if it is empty. If the space is taken, the fish stays where it is this turn.

Tested solution, inside class Fish:

    def tryToMove(self):
        offsets = [(-1, 1), (0, 1), (1, 1), (-1, 0), (1, 0), (-1, -1), (0, -1), (1, -1)]
        randomOffsetIndex = random.randrange(len(offsets))
        randomOffset = offsets[randomOffsetIndex]
        nextX = self.x + randomOffset[0]
        nextY = self.y + randomOffset[1]
        while not (nextX >= 0 and nextX < self.world.getMaxX() and nextY >= 0 and nextY < self.world.getMaxY()):
            randomOffsetIndex = random.randrange(len(offsets))
            randomOffset = offsets[randomOffsetIndex]
            nextX = self.x + randomOffset[0]
            nextY = self.y + randomOffset[1]
        if self.world.emptyLocation(nextX, nextY):
            self.move(nextX, nextY)

The only difference from tryToBreed() is the last line: instead of adding a new fish, the fish calls its own move(), which updates the world's grid, its x and y, and its turtle. With the Fish behaviour written and a Bear live() that does nothing yet, a test run of the placement code followed by 2500 calls to world.live() ended with 73 fish and the 10 bears.
-->

---
minutes: 1
---

# Next time: bears and inheritance

<div class="cols">
<div class="card blue">

### Next time…

- Bear behaviour: live(), tryToBreed(), tryToMove() and tryToEat()
- Finishing the simulation
- Introduce inheritance

</div>
<div class="card orange">

### Reminders

- Start reading Chapter 12

</div>
</div>

<Credit />

<!--
Next time gives bears their behaviour. A bear's live() breeds when its counter reaches eight, tries to eat a neighbouring fish, starves if it goes too long without eating, and otherwise moves; its tryToBreed() and tryToMove() work almost exactly like the fish's, and tryToEat() uses isinstance() to find fish among its neighbours. One short loop that calls world.live() many times then runs the whole simulation. After that comes inheritance, a way for classes like Fish and Bear to share the code they have in common instead of repeating it.

Reminder: start reading Chapter 12.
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
