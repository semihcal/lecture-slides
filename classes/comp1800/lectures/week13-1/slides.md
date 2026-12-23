---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1800 – Simulation
info: |
  Continuous and discrete event simulations, and the plan for an ecosystem of
  fish and bears on a grid. We describe the World, Bear and Fish classes with
  UML class diagrams, then write the World class and start the Fish class.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1800</div>

# Fish and bears in a <span class="hl">simulated</span> world

<p class="cover-course">Computing in Python</p>

<div class="cover-topics">
  <span>Simulation</span>
  <span>Ecosystem</span>
  <span>UML</span>
  <span>World and Fish</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 300">
    <g stroke="#94a3b8" stroke-width="2">
      <line x1="40" y1="50" x2="280" y2="50" /><line x1="40" y1="110" x2="280" y2="110" />
      <line x1="40" y1="170" x2="280" y2="170" /><line x1="40" y1="230" x2="280" y2="230" />
      <line x1="40" y1="50" x2="40" y2="230" /><line x1="100" y1="50" x2="100" y2="230" />
      <line x1="160" y1="50" x2="160" y2="230" /><line x1="220" y1="50" x2="220" y2="230" />
      <line x1="280" y1="50" x2="280" y2="230" />
    </g>
    <polygon points="118,110 90,96 90,124" fill="#2563eb" />
    <polygon points="238,230 210,216 210,244" fill="#2563eb" />
    <polygon points="58,230 30,216 30,244" fill="#2563eb" />
    <polygon points="178,50 150,36 150,64" fill="#7c2d12" />
    <polygon points="238,170 210,156 210,184" fill="#7c2d12" />
    <text x="160" y="280" text-anchor="middle" style="font-family: var(--slidev-font-mono, monospace); font-size: 20px" fill="#334155">grid[y][x]</text>
  </svg>
</div>
</div>

<!--
This lecture moves from the solar system to simulation in general. It compares continuous simulations, like the solar system, with discrete event simulations, then plans an ecosystem simulation of fish and bears that live on a grid. The World, Bear and Fish classes are described in words and as UML class diagrams, and then the World class and the start of the Fish class are written.

The drawing on the right shows a grid of lines with small triangles sitting on the grid points: three blue triangles for fish and two brown ones for bears. Each creature is at one grid point, and only one creature can be at a point. Under the grid is grid[y][x], the list-of-lists way the World stores who is where.

CS2023 mapping (indicative, introductory coverage): Software Development Fundamentals (SDF) for designing a program from several classes and for writing methods from a specification; Software Engineering (SE) for UML class diagrams; Society, Ethics and the Profession (SEP) and Modeling, through simulation as a way to study real systems.

See also: last lecture, the solar system animation; next lecture, the Bear class and the behaviour of fish and bears.
-->

---
minutes: 1
---

# Last time: the solar system

<div class="card">

What did we talk about last time?

- Solar system
- Work time for Assignment 9

</div>

<!--
Last time finished the solar system animation: a Planet class, a Sun class, and a SolarSystem class whose movePlanets() method moved every planet one small step at a time using simple physics. The rest of the lecture was work time for Assignment 9.
-->

---
minutes: 2
---

# Continuous simulations show a system changing all the time

- The example we did of the solar system was a simulation
  - Using (totally unrealistic) physics
- Those kinds of simulations can be useful for scientists trying to model behavior
- Real simulations are much more complex
  - Important example: weather forecasting
- These kinds of simulations are **continuous simulations** because they show the system evolving continuously as time goes on

<!--
A simulation is a program that models how a real system behaves. The solar system program was one: its physics was far from realistic, but it showed planets moving under the pull of the sun.

Scientists use simulations to study things that are too big, too slow, too expensive or too dangerous to experiment with directly. Real simulations are much more complex than ours. Weather forecasting is an important example: the atmosphere is divided into a three-dimensional grid of cells, and the computer repeatedly works out how temperature, pressure, wind and moisture change in each cell over a short time step.

The solar system and the weather are continuous simulations: the system changes continuously as time goes on, and the program approximates that by taking many very small time steps, like the 0.001-second steps in movePlanets().
-->

---
minutes: 2
---

# Discrete event simulations move forward one event at a time

- **Discrete event simulations** are another kind of simulation
- In these, events happen at particular times
- Then, the system progresses onward after each time step, based on what happened
- The elements of the system that can act are sometimes called **agents**
- Discrete event simulations are good for modeling situations like agents shopping, standing in line, visiting the BMV, etc.
- Another possibility is modeling an ecosystem

<!--
In a discrete event simulation, nothing changes smoothly. Instead, separate events happen at particular moments: a customer arrives, a cashier finishes serving someone, a fish moves. After each event, the state of the system is updated based on what happened, and the simulation moves on to the next event or time step.

The parts of the system that can act on their own are called agents. Shoppers in a store, people standing in a line, or people visiting the BMV, the Bureau of Motor Vehicles, are typical examples: a simulation can show how long the lines get if one more clerk is added. An ecosystem is another possibility, where the agents are animals that move, eat and breed. That is the simulation built in this lecture and the next.
-->

---
minutes: 2
---

# Our ecosystem: fish and bears on a grid

- Our ecosystem simulation will contain fish and bears
- They will exist on a grid
- Only one creature can exist at any location on the grid
- Each turn, one creature is randomly selected to come alive and do actions
- Fish can breed, move, and die
- Bears can breed, move, eat, and die
- To model this simulation, we will create objects for the world, for fish, and for bears

<!--
The ecosystem simulation has two kinds of agents, fish and bears, living on a grid. Each grid location holds at most one creature. The simulation runs in turns: each turn, one creature is picked at random and comes alive to do its actions.

Fish can breed, making a new fish nearby, move to a neighbouring location, and die. Bears can do the same and can also eat fish; a bear that goes too long without eating starves.

The program models this with one class for each kind of thing: a World class for the grid, a Fish class and a Bear class. Each object knows its own data and has methods for what it can do.
-->

---
minutes: 2
---

# What a World object knows and can do

<div class="cols">
<div>

- A World object knows:
  - Its maximum x and y dimensions
  - All the lifeforms present inside it
  - A grid with the locations of each lifeform

</div>
<div>

- A World object should be able to:
  - Return its dimensions
  - Add a lifeform to a specific location
  - Delete a lifeform
  - Move a lifeform to a new location
  - See if a location is empty
  - Return a lifeform at a specific location
  - Allow a lifeform to live for one time unit
  - Draw itself

</div>
</div>

<style>
.slidev-layout li { font-size: 20px; margin: 2px 0 !important; }
</style>

<!--
The left column is what a World object knows, which becomes its instance variables: its size in x and y, a list of all the lifeforms in it, and a grid recording where each lifeform is.

The right column is what a World can do, which becomes its methods. It can return its dimensions; add a lifeform at a location; delete one; move one to a new location; check whether a location is empty; return whatever is at a location; let one lifeform live for one time unit, which is how the simulation moves forward; and draw itself on the screen.
-->

---
minutes: 1.5
---

# A Bear object knows where it is and when it last ate and bred

<div class="cols">
<div>

- A Bear object knows:
  - The World it's inside of
  - Its location in the world (x and y)
  - How long since it has eaten
  - How long since it has bred

</div>
<div>

- A Bear object should be able to:
  - Return its location (x and y)
  - Set the World it belongs to
  - Show up if it's been born
  - Hide if it's died
  - Change locations
  - Live for a time unit

</div>
</div>

<!--
A bear knows which World it lives in, so it can ask the world about its neighbours; its x and y location; how long it has been since it last ate, used to decide when it starves; and how long since it last bred, used to decide when it can breed again.

A bear can return its location, be told which World it belongs to, show itself on the screen when it is born, hide when it dies, move to a new location, and live for one time unit, which is when it tries to breed, move and eat.
-->

---
minutes: 1
---

# A Fish object is like a Bear that never needs to eat

<div class="cols">
<div>

- A Fish object knows:
  - The World it's inside of
  - Its location in the world (x and y)
  - How long since it has bred

</div>
<div>

- A Fish object should be able to:
  - Return its location (x and y)
  - Set the World it belongs to
  - Show up if it's been born
  - Hide if it's died
  - Change locations
  - Live for a time unit

</div>
</div>

<!--
A fish knows almost the same things as a bear: its World, its location, and how long since it bred. It does not eat, so it has no counter for how long since it has eaten. Its abilities are the same list as the bear's: return its location, set its World, show up when born, hide when it dies, change locations, and live for a time unit.
-->

---
minutes: 2
---

# UML class diagrams have three sections

<div class="cols wide-left">
<div>

- The **Unified Modeling Language (UML)** is an international standard for making diagrams of software systems
- One of the most commonly used diagrams is called a **class diagram**
- One standard for class diagrams has three sections:
  - Name
  - Instance variables
  - Methods
- To the right is an example of what that looks like

</div>
<div class="uml-wrap">

<div class="uml">
  <div class="uml-name">Class Name</div>
  <div class="uml-sec">Instance variables</div>
  <div class="uml-sec">Methods</div>
</div>

</div>
</div>

<style>
.uml-wrap { display: flex; align-items: center; justify-content: center; }
.slidev-layout li { font-size: 21px; margin: 2px 0 !important; }
.uml { border: 2px solid #334155; min-width: 280px; background: #fff; font-family: var(--slidev-font-mono, monospace); font-size: 20px; }
.uml-name { text-align: center; font-weight: 700; padding: 10px; border-bottom: 2px solid #334155; background: #eef2ff; color: #3730a3; }
.uml-sec { padding: 26px 12px; }
.uml-sec + .uml-sec { border-top: 2px solid #334155; }
</style>

<!--
UML, the Unified Modeling Language, is an international standard for drawing diagrams of software. It has many kinds of diagrams; the class diagram is one of the most used. A class diagram draws each class as a box divided into three sections: the class name at the top, its instance variables in the middle, and its methods at the bottom.

The box on the right shows that layout: "Class Name" in the top section, "Instance variables" in the middle section and "Methods" in the bottom section. Class diagrams let programmers plan and discuss a design before writing code, and they are independent of the programming language.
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
The World class diagram has the name World at the top. The middle section lists its six instance variables: maxX and maxY, the size of the world; thingList, the list of all lifeforms; grid, the list of lists recording where each lifeform is; turtle, which draws the grid; and screen, the turtle window.

The bottom section lists its nine methods: draw(); the accessors getMaxX() and getMaxY(); addThing(), deleteThing() and moveThing() to add, remove and move lifeforms; live(), which lets one lifeform live for a time unit; emptyLocation(), which checks whether a location is empty; and lookAtLocation(), which returns what is at a location. These match the "knows" and "should be able to" lists from before. Each instance variable is on its own line, as in any UML class diagram; the methods are split into two columns only so they fit on the slide.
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

Its methods are the accessors getX() and getY(); the mutators setX(), setY() and setWorld(); appear() and hide() to show and hide the bear; move(); live(); and three helper methods that live() uses: tryToBreed(), tryToMove() and tryToEat(). The helpers and live() are written next time.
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
The Fish class diagram is a smaller version of the Bear's. Its instance variables are x, y, world, breedTick and turtle; there is no starveTick, because fish never starve. Its methods are getX(), getY(), setX(), setY(), setWorld(), appear(), hide(), move(), live() and one helper, tryToMove(). The bear's tryToBreed() and tryToEat() do not appear in this diagram.
-->

---
minutes: 2.5
---

# Try it: explore the three class diagrams

<UmlExplorer />

<!--
This interactive shows the three class diagrams one at a time. The buttons at the top choose World, Bear or Fish. Each diagram has the class name at the top, the instance variables in the orange middle section and the methods in the bottom section.

Clicking any member shows whether it is an instance variable or a method and what it is for, taken from the "knows" and "should be able to" lists. In the Bear diagram, starveTick, tryToBreed() and tryToEat() are tagged "Bear only": they are the members the Fish class does not have. Every member of Fish is also in Bear.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# World class

Writing the class that holds the grid and every lifeform.

<!--
This part writes the World class one method at a time, following the class diagram.
-->

---
minutes: 4
---

# Implementing World: the constructor

- Create a constructor for World with the following header:

```python {all} {lines:true}
def __init__(self, maxX, maxY):
```

- It should:
  - Initialize the maxX and maxY instance variables
  - Make thingList an empty list
  - Make grid a 2D list (a list of lists) containing maxY rows and maxX columns, all of which should contain None
  - Create a turtle
  - Create a screen
  - Set the screen's world coordinates to match the maxX and maxY
  - Hide the turtle

<style>
.slidev-layout li { font-size: 21px; margin: 1px 0 !important; }
.slidev-code { font-size: 18px !important; }
.slidev-layout .slidev-code-wrapper { margin: 6px 0 !important; }
</style>

<!--
The constructor sets up an empty world. It stores maxX and maxY, starts thingList as an empty list, and builds the grid: a list of maxY rows, where each row is a list of maxX values, all None. A location is found with grid[y][x]: first the row for y, then the column for x. It then makes a turtle and a screen, sets the screen's world coordinates so that grid point (0, 0) is the bottom-left corner and (maxX − 1, maxY − 1) is the top-right corner, and hides the turtle, which is only used to draw the grid lines.

One tested solution, inside class World, with import turtle at the top of the program:

    def __init__(self, maxX, maxY):
        self.maxX = maxX
        self.maxY = maxY
        self.thingList = []
        self.grid = []
        for y in range(maxY):
            row = []
            for x in range(maxX):
                row.append(None)
            self.grid.append(row)
        self.turtle = turtle.Turtle()
        self.screen = turtle.Screen()
        self.screen.setworldcoordinates(0, 0, maxX - 1, maxY - 1)
        self.turtle.hideturtle()

The nested loops build each row separately. For World(6, 4), self.grid is a list of 4 rows, each holding 6 Nones: [[None, None, None, None, None, None], [None, None, None, None, None, None], [None, None, None, None, None, None], [None, None, None, None, None, None]].
-->

---
minutes: 3
---

# Accessors for World

Write the following accessors for World

```python {all} {lines:true}
def getMaxX(self):
def getMaxY(self):
def emptyLocation(self, x, y):
    # True if grid at y, x is empty
def lookAtLocation(self, x, y):
    # Returns contents of grid at y, x
```

<!--
These four methods read the World's data without changing it. getMaxX() and getMaxY() return the dimensions. emptyLocation(x, y) answers whether a location is free, and lookAtLocation(x, y) returns whatever is there. Both look at the grid with the row first: grid at y, then x.

Tested solutions, inside class World:

    def getMaxX(self):
        return self.maxX

    def getMaxY(self):
        return self.maxY

    def emptyLocation(self, x, y):
        return self.grid[y][x] == None

    def lookAtLocation(self, x, y):
        return self.grid[y][x]

emptyLocation() returns the True or False result of the comparison directly, so it needs no if statement. lookAtLocation() returns the creature object at that location, or None if the location is empty.
-->

---
minutes: 3
---

# addThing() puts a lifeform into the world

<div class="cols wide-left">
<div>

- Write a method with the following header:
- It should:
  - Set the x and y of thing to the appropriate values
  - Put thing into the grid at the appropriate location
  - Set the world of thing to the appropriate value
  - Add the thing to the thingList
  - Tell thing to appear

</div>
<div>

```python {all} {lines:true}
def addThing(self, thing, x, y):
```

</div>
</div>

<style>
.slidev-code { font-size: 18px !important; }
</style>

<!--
addThing() places a creature, a Fish or a Bear, into the world at location (x, y). The parameter thing can be either kind of object, because both classes have the methods setX(), setY(), setWorld() and appear().

Tested solution, inside class World:

    def addThing(self, thing, x, y):
        thing.setX(x)
        thing.setY(y)
        self.grid[y][x] = thing
        thing.setWorld(self)
        self.thingList.append(thing)
        thing.appear()

The creature is told its own location, stored in the grid at row y and column x, and told which world it lives in. Passing self gives the creature a reference to this World object, so later it can ask the world about its neighbours. The creature is added to thingList so live() can pick it, and appear() shows it on the screen.
-->

---
minutes: 2
---

# deleteThing() removes a lifeform from the world

<div class="cols wide-left">
<div>

- Write a method with the following header:
- It should:
  - Hide the thing
  - Set the location of thing in the grid to None
  - Remove thing from thingList

</div>
<div>

```python {all} {lines:true}
def deleteThing(self, thing):
```

</div>
</div>

<style>
.slidev-code { font-size: 18px !important; }
</style>

<!--
deleteThing() takes a creature out of the world, for example when a bear eats a fish. It undoes what addThing() did.

Tested solution, inside class World:

    def deleteThing(self, thing):
        thing.hide()
        self.grid[thing.getY()][thing.getX()] = None
        self.thingList.remove(thing)

The creature knows its own location, so getY() and getX() find its place in the grid, which is set back to None. The list method remove() deletes the creature from thingList, so live() can no longer pick it.
-->

---
minutes: 2
---

# moveThing() moves a lifeform in the grid

<div class="cols wide-left">
<div>

- Write a method with the following header:
- It should:
  - Set the new location in grid to whatever is in the old location
  - Set the old location in grid to None

</div>
<div>

```python {all} {lines:true}
def moveThing(self, oldX, oldY, newX, newY):
```

</div>
</div>

<style>
.slidev-code { font-size: 18px !important; }
</style>

<!--
moveThing() updates only the World's grid when a creature moves; the creature updates its own x, y and turtle in its move() method.

Tested solution, inside class World:

    def moveThing(self, oldX, oldY, newX, newY):
        self.grid[newY][newX] = self.grid[oldY][oldX]
        self.grid[oldY][oldX] = None

The order matters: the creature is copied to the new location first, and only then is the old location cleared. Clearing first would lose the creature.
-->

---
minutes: 2
---

# live() lets one random lifeform live

<div class="cols wide-left">
<div>

- Write a method with the following header:
- It should:
  - Check to see if there's anything in thingList
  - If there is, pick a random one
  - Tell that thing to live

</div>
<div>

```python {all} {lines:true}
def live(self):
```

</div>
</div>

<style>
.slidev-code { font-size: 18px !important; }
</style>

<!--
This method moves the whole simulation forward by one turn: one creature, chosen at random, comes alive and does its actions. It is called live(), the same name as in the World class diagram. The Fish and Bear classes will also have a method called live(); World's live() only picks a creature and calls that creature's live().

Tested solution, inside class World, with import random at the top of the program:

    def live(self):
        if len(self.thingList) > 0:
            index = random.randint(0, len(self.thingList) - 1)
            thing = self.thingList[index]
            thing.live()

thing.live() calls the live() method of the chosen creature. Fish's live() method is not written yet; it comes later, so this line can only run once Fish has a live() method.

random.randint(0, len(self.thingList) - 1) picks a valid index from 0 to one less than the length, both ends included. Checking the length first matters: with an empty list there is nothing to pick, and randint(0, -1) would raise a ValueError. The creature's live() method decides whether it breeds, moves or eats.
-->

---
minutes: 3
---

# Try it: run World's methods on a 6 × 4 grid

<WorldGridExplorer />

<!--
This interactive runs the World methods just written on w = World(6, 4), with three fish. The buttons call addThing(), move() (which calls moveThing()), deleteThing() and live(); a button is greyed out when its call cannot happen, for example adding a fish that is already in the world.

The drawing on the left is the turtle's grid, with grid point (0, 0) at the bottom left, as the world coordinates set it up, and each fish drawn as a triangle at its grid point. The text on the right shows the same world the way Python stores it: grid as four rows, grid[0] to grid[3], each a list of six values that are None or a fish, and thingList in the order the fish were added. grid[0] is printed first but is the bottom row of the drawing, because y grows upward on the screen.

For example, after w.addThing(fish1, 1, 2), grid[2][1] holds fish1. fish1.move(2, 2) calls w.moveThing(1, 2, 2, 2), so grid[2][2] becomes fish1 and grid[2][1] becomes None. w.deleteThing(fish2) sets its grid cell to None and removes it from thingList. w.live() picks a random index into thingList and calls that fish's live(), which is shown here only as a message, because Fish's live() method is written later. Clicking any grid point runs lookAtLocation() and emptyLocation() for it.
-->

---
minutes: 2
---

# draw() is given: it draws the grid lines

To save time, here's code to draw the grid:

```python {all} {lines:true}
    def draw(self):
        self.screen.tracer(0)
        # draw bounding box
        self.turtle.forward(self.maxX - 1)
        self.turtle.left(90)
        self.turtle.forward(self.maxY - 1)
        self.turtle.left(90)
        self.turtle.forward(self.maxX - 1)
        self.turtle.left(90)
        self.turtle.forward(self.maxY - 1)
        self.turtle.left(90)
        # draw horizontal lines
        for y in range(self.maxY - 1):
            self.turtle.forward(self.maxX - 1)
            self.turtle.backward(self.maxX - 1)
            self.turtle.left(90)
            self.turtle.forward(1)
            self.turtle.right(90)
        self.turtle.forward(1)
        self.turtle.right(90)
        # draw vertical lines
        for x in range(self.maxX - 2):
            self.turtle.forward(self.maxY - 1)
            self.turtle.backward(self.maxY - 1)
            self.turtle.left(90)
            self.turtle.forward(1)
            self.turtle.right(90)
        self.screen.tracer(1)
```

<style>
.slidev-code { font-size: 11.5px !important; line-height: 1.17 !important; }
.slidev-layout p { margin: 2px 0 !important; }
.slidev-layout .slidev-code-wrapper { margin: 4px 0 0 !important; }
</style>

<!--
draw() is provided rather than written in class. The turtle starts at grid point (0, 0), the bottom-left corner, facing right. Line 2 turns off animation with tracer(0) so the grid appears at once, and line 28 turns it back on with tracer(1).

Lines 3 to 11 draw the bounding box: forward maxX − 1 along the bottom, turn left, up maxY − 1, and so on around the four sides, ending back at (0, 0) facing right.

Lines 12 to 18 draw the horizontal lines. For each of maxY − 1 rows, the turtle draws a line across and comes back, then moves up one unit. After the loop it is at the top-left corner.

Lines 19 and 20 move it one unit to the right and turn it to face down. Lines 21 to 27 draw the vertical lines: for each of the maxX − 2 inside columns, it draws a line down and comes back up, then moves one unit to the right. The left and right edges were already drawn as part of the box. The result is a grid of lines through every integer point from (0, 0) to (maxX − 1, maxY − 1), the grid points where creatures sit.

In the original slides the def line had no indentation and the body was indented eight spaces; here the def is indented four spaces like every other method of the class.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# Fish class

Writing the first kind of lifeform.

<!--
This part starts the Fish class: its constructor, accessors, mutators and move(). How a fish lives, breeds and dies comes next time.
-->

---
minutes: 3
---

# Implementing Fish: the constructor

<div class="cols wide-left">
<div>

- Create a constructor for Fish with the following header:
- It should:
  - Create a turtle
  - Put the turtle's tail up
  - Hide the turtle
  - Set the turtle's shape to a triangle (since we don't have cool bear and fish pictures like the book does)
  - Set the x and y to 0
  - Set the world to None
  - Set the breedTick to 0

</div>
<div>

```python {all} {lines:true}
def __init__(self):
```

</div>
</div>

<style>
.slidev-layout li { font-size: 21px; }
.slidev-code { font-size: 18px !important; }
</style>

<!--
A new fish is not in any world yet, so its constructor takes no arguments besides self. It gets its own turtle with the tail up, so it never draws lines as it moves, hidden until the fish is added to a world, and shaped like a triangle. Its location starts at (0, 0), its world is None because it does not belong to one yet, and breedTick starts at 0 because it has never bred.

Tested solution, inside class Fish:

    def __init__(self):
        self.turtle = turtle.Turtle()
        self.turtle.up()
        self.turtle.hideturtle()
        self.turtle.shape('triangle')
        self.x = 0
        self.y = 0
        self.world = None
        self.breedTick = 0

The textbook draws fish and bears with picture files; this course uses the turtle's built-in triangle shape instead.
-->

---
minutes: 1
---

# Accessors for Fish

Write the following accessors for Fish

```python {all|1|2|all} {lines:true}
def getX(self):
def getY(self):
```

<!--
The two accessors return the fish's location.

Tested solutions, inside class Fish:

    def getX(self):
        return self.x

    def getY(self):
        return self.y

deleteThing() in the World class uses these to find the fish's place in the grid.
-->

---
minutes: 3
---

# Mutators for Fish

Write the following mutators for Fish

```python {all|1|2|3|4|5|all} {lines:true}
def setX(self, x):
def setY(self, y):
def setWorld(self, world):
def appear(self): # move turtle to x and y and show
def hide(self): # hide turtle
```

<!--
These methods change the fish or its turtle. setX(), setY() and setWorld() store new values; addThing() in the World class calls all three. appear() moves the fish's turtle to its location and shows it, and hide() hides it.

Tested solutions, inside class Fish:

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

showturtle() is the opposite of hideturtle(): it makes the turtle visible again. Because the tail is up, goto() moves the turtle without drawing a line.
-->

---
minutes: 2
---

# move() moves a fish in the world and on the screen

<div class="cols wide-left">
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
</style>

<!--
A move has to update three places that store the fish's location: the World's grid, the fish's own x and y, and its turtle on the screen.

Tested solution, inside class Fish:

    def move(self, newX, newY):
        self.world.moveThing(self.x, self.y, newX, newY)
        self.x = newX
        self.y = newY
        self.turtle.goto(newX, newY)

The call to moveThing() has to come first, while self.x and self.y still hold the old location. Changing x and y first would tell the world to move the fish from its new location, which is empty. In a test with World(6, 4), after adding a fish at (2, 1) and calling move(3, 1), grid[1][2] is None, grid[1][3] holds the fish, and getX() and getY() return 3 and 1.
-->

---
minutes: 1
---

# Next time: bears and behaviour

<div class="cols">
<div class="card blue">

### Next time…

- Bear class
- Adding behaviors to Fish and Bear objects
- The `isinstance()` function

</div>
<div class="card orange">

### Reminders

- Keep reading Chapter 11

</div>
</div>

<Credit />

<!--
Next time writes the Bear class, then adds behaviour to both kinds of creature: the live() methods and their helpers for breeding, moving and eating. It also introduces the isinstance() function, which checks whether an object belongs to a particular class, so a bear can tell whether a neighbour is a fish.

Reminder: keep reading Chapter 11.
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
