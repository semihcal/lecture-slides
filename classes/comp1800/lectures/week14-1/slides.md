---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1800 – Shapes and Inheritance
info: |
  An inheritance hierarchy of shapes: a GeometricObject parent with Point, Line
  and Shape children, and a Rectangle that fills itself in. Along the way, a
  Canvas class to draw on and the pass keyword for blocks that do nothing.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1800</div>

# A family of <span class="hl">shape</span> classes

<p class="cover-course">Computing in Python</p>

<div class="cover-topics">
  <span>Inheritance hierarchy</span>
  <span>UML arrows</span>
  <span>pass</span>
  <span>Point, Line, Rectangle</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 300">
    <defs>
      <marker id="cv-tri" viewBox="0 0 10 10" refX="10" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto">
        <path d="M0,0 L10,5 L0,10 Z" fill="#fff" stroke="#334155" stroke-width="1.2" />
      </marker>
    </defs>
    <rect x="70" y="20" width="180" height="44" rx="6" fill="#fff" stroke="#334155" stroke-width="2.5" />
    <text x="160" y="49" text-anchor="middle" style="font-family: var(--slidev-font-mono, monospace); font-size: 17px" fill="#0f172a">GeometricObject</text>
    <line x1="55" y1="120" x2="130" y2="66" stroke="#64748b" stroke-width="2.5" marker-end="url(#cv-tri)" />
    <line x1="160" y1="120" x2="160" y2="66" stroke="#64748b" stroke-width="2.5" marker-end="url(#cv-tri)" />
    <line x1="265" y1="120" x2="190" y2="66" stroke="#64748b" stroke-width="2.5" marker-end="url(#cv-tri)" />
    <circle cx="55" cy="150" r="9" fill="#2563eb" />
    <line x1="125" y1="175" x2="195" y2="125" stroke="#c2410c" stroke-width="5" stroke-linecap="round" />
    <rect x="230" y="125" width="70" height="50" fill="#fde68a" stroke="#334155" stroke-width="3" />
    <text x="55" y="210" text-anchor="middle" style="font-family: var(--slidev-font-mono, monospace); font-size: 17px" fill="#334155">Point</text>
    <text x="160" y="210" text-anchor="middle" style="font-family: var(--slidev-font-mono, monospace); font-size: 17px" fill="#334155">Line</text>
    <text x="265" y="210" text-anchor="middle" style="font-family: var(--slidev-font-mono, monospace); font-size: 17px" fill="#334155">Shape</text>
    <text x="160" y="270" text-anchor="middle" style="font-family: var(--slidev-font-mono, monospace); font-size: 18px" fill="#334155">class Point(GeometricObject):</text>
  </svg>
</div>
</div>

<!--
This lecture uses inheritance on a bigger example: a family of classes for drawing shapes with the turtle. A parent class, GeometricObject, holds what every shape needs, a line colour and a line width, and its children Point, Line and Shape add what makes each one different. Along the way it introduces a Canvas class to draw on and the pass keyword.

The drawing on the right shows a GeometricObject box at the top with three arrows pointing up to it from a blue dot labelled Point, a red line labelled Line and a filled yellow rectangle labelled Shape. In UML the arrows point from each child to its parent. Under the drawing is class Point(GeometricObject):, the line that makes Point a child of GeometricObject.

CS2023 mapping (indicative, introductory coverage): Foundations of Programming Languages (FPL) for object-oriented programming: inheritance hierarchies, super() and overriding; Software Engineering (SE) for UML class and inheritance diagrams; Graphics and Interactive Techniques (GIT) for drawing points, lines and filled polygons.

See also: last lecture, inheritance with Vehicle and Car and overriding; Chapter 12 of the textbook.
-->

---
minutes: 1
---

# Last time: inheritance

<div class="card">

What did we talk about last time?

- Inheritance

</div>

<!--
Last time finished the fish and bears simulation and introduced inheritance: a child class written as class Car(Vehicle): gets everything its parent has and can add more; super().__init__() calls the parent's constructor; and a child can override a parent's method by writing one with the same name.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# Inheritance

A quick reminder before the big example.

<!--
This part repeats the main ideas of inheritance from last time: what a child class is, and the Vehicle and Car example.
-->

---
minutes: 1.5
---

# Inheritance makes a child class from a parent class

- The idea of inheritance is to take one class and generate a child class
- This child class has everything that the parent class has (members and methods)
- But, you can also add more functionality to the child
- The child can be considered to be a specialized version of the parent

<!--
Inheritance creates a new class, the child, from an existing class, the parent. The child automatically has every instance variable and method of the parent, without writing them again, and it can add new ones of its own. A child is a more specialised version of its parent: every car is a vehicle, but a car can do things that not every vehicle can.
-->

---
minutes: 1
---

# Creating a subclass starts with a parent class

- All this is well and good, but how do you actually create a subclass?
- Let's start by writing the Vehicle class

```python {all|1|2|3|all} {lines:true}
class Vehicle:
    def travel(self, destination):
        print('Traveling to', destination)
```

<!--
The parent class is an ordinary class. Vehicle has a single method, travel(), which takes a destination and prints Traveling to followed by it.
-->

---
minutes: 1.5
---

# Extending a superclass: the parent goes in parentheses

- We put the superclass name in parentheses when making a subclass
- A Car can do everything that a Vehicle can, plus more

```python {all} {lines:true}
class Car(Vehicle):
    def __init__(self, model):
        self.model = model
    def getModel(self):
        return self.model
    def startEngine(self):
        print('Vrooooom!')
```

<!--
Line 1, class Car(Vehicle):, makes Car a subclass of Vehicle. Lines 2 and 3 are a constructor that stores the model, lines 4 and 5 an accessor for it, and lines 6 and 7 a new method. Car does not mention travel(), but every Car object has it, inherited from Vehicle: Car('Camry').travel('New York City') prints Traveling to New York City.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# Shapes

An inheritance hierarchy for drawing.

<!--
This part builds a family of shape classes. First it shows how such families are drawn in UML, then the classes are written one at a time, each a child of an earlier one.
-->

---
minutes: 1.5
---

# Inheritance hierarchies: arrows point from child to parent

- In large, object-oriented systems, it's common for there to be many classes with many children (and grandchildren, and great-grandchildren…)
- This kind of arrangement is called an inheritance hierarchy
- Using UML, we can draw inheritance relationships between classes with arrows
- Although it is counterintuitive, the UML standard is for the arrow to point from the child to the parent

<!--
A child class can have children of its own, so classes form a family tree called an inheritance hierarchy. In a UML class diagram, inheritance is drawn as an arrow with a hollow triangle head. The arrow points from the child to the parent, the opposite of a family tree drawn from parents down to children. One way to remember it: the child knows who its parent is, because its class line names the parent, as in class Car(Vehicle):, but the parent does not know its children.
-->

---
minutes: 1.5
---

# Shapes: an inheritance hierarchy in UML

- Drawing different kinds of shapes can be a useful task for inheritance
- Consider the following inheritance hierarchy shown in UML

<svg viewBox="0 0 612 312" class="hier" role="img" aria-label="UML inheritance hierarchy: Line, Point and Shape point to GeometricObject; Polygon points to Shape; Rectangle and Triangle point to Polygon">
  <defs>
    <marker id="h-tri" viewBox="0 0 10 10" refX="10" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto">
      <path d="M0,0 L10,5 L0,10 Z" fill="#fff" stroke="#334155" stroke-width="1.2" />
    </marker>
  </defs>
  <g stroke="#64748b" stroke-width="2.5" marker-end="url(#h-tri)">
    <line x1="95" y1="140" x2="305" y2="62" />
    <line x1="295" y1="140" x2="305" y2="62" />
    <line x1="515" y1="76" x2="305" y2="62" />
    <line x1="515" y1="166" x2="515" y2="122" />
    <line x1="320" y1="262" x2="515" y2="212" />
    <line x1="515" y1="262" x2="515" y2="212" />
  </g>
  <g class="hbox">
    <rect x="210" y="16" width="190" height="46" rx="6" /><text x="305" y="46">GeometricObject</text>
    <rect x="0" y="140" width="190" height="46" rx="6" /><text x="95" y="170">Line</text>
    <rect x="200" y="140" width="190" height="46" rx="6" /><text x="295" y="170">Point</text>
    <rect x="420" y="76" width="190" height="46" rx="6" /><text x="515" y="106">Shape</text>
    <rect x="420" y="166" width="190" height="46" rx="6" /><text x="515" y="196">Polygon</text>
    <rect x="225" y="262" width="190" height="46" rx="6" /><text x="320" y="292">Rectangle</text>
    <rect x="420" y="262" width="190" height="46" rx="6" /><text x="515" y="292">Triangle</text>
  </g>
</svg>

<style>
.hier { display: block; height: 330px; margin: 0 auto; }
.hbox rect { fill: #fff; stroke: #334155; stroke-width: 2; }
.hbox text { font-family: var(--slidev-font-mono, monospace); font-size: 19px; fill: #0f172a; text-anchor: middle; }
</style>

<!--
The diagram shows the hierarchy of shape classes. GeometricObject is at the top: every other class descends from it. Line, Point and Shape each have an arrow pointing to GeometricObject, so they are its children. Polygon has an arrow to Shape, and Rectangle and Triangle have arrows to Polygon.

GeometricObject will hold what every drawable object needs, a line colour and a line width. Shape adds a fill colour for things that can be filled in. In this lecture Point, Line, Shape and Rectangle are written; Polygon and Triangle are not. The Rectangle class written later in the lecture is made a child of Shape directly, which is the same as the diagram with the Polygon step left out.
-->

---
minutes: 3
---

# Try it: what does each shape class inherit?

<ShapeHierarchy />

<!--
This interactive is the same hierarchy. Clicking a class highlights it and the classes above it, along the arrows to GeometricObject, and lists every member an object of that class has, with the class each one comes from.

A Point has its own x, y, getCoordinate(), getX(), getY() and draw(), and gets lineColor, lineWidth, getColor(), getWidth(), setColor() and setWidth() from GeometricObject. Its draw() is marked as overriding GeometricObject's: both classes have a draw(), and Point's version is the one that runs. A Shape adds only fillColor, getFillColor() and setFillColor(), and keeps GeometricObject's draw(), which does nothing. A Rectangle collects members from three levels: its own, Shape's and GeometricObject's.
-->

---
minutes: 1.5
---

# Drawing shapes needs a Canvas, which is not a shape

- The classes shown in the previous slide have an inheritance relationship with GeometricObject
  - The is-a relationship, since each of those shapes is a GeometricObject
- We also need a place to draw those shapes
- We can create a Canvas class to draw them
- A Canvas is not a GeometricObject
- Instead, it provides a turtle that GeometricObject objects can use to draw themselves

<!--
Inheritance models an is-a relationship: a Point is a GeometricObject, a Rectangle is a Shape. Not every class in a program belongs in the hierarchy. A Canvas, the window the shapes are drawn on, is not a kind of shape, so it is not a child of GeometricObject. Instead the two work together: the Canvas owns a turtle and lends it to each shape, and each shape uses that turtle to draw itself. This is sometimes called a has-a relationship: a Canvas has a turtle.
-->

---
minutes: 2.5
---

# Canvas class: a turtle and a screen to draw on

- Since it's not important to the inheritance hierarchy, here's the code for Canvas
- It sets up a turtle and a screen in its constructor
- It also handles the turtle in the draw code

```python {all} {lines:true}
class Canvas:
    def __init__(self, w, h):
        self.turtle = turtle.Turtle()
        self.screen = turtle.Screen()
        self.screen.setup(width = w, height = h)
        self.turtle.hideturtle()
    def draw(self, shape):
        self.turtle.up()
        self.screen.tracer(0) # animation off
        shape.draw(self.turtle)
        self.screen.tracer(1) # animation back on
```

<style>
.slidev-code { font-size: 18px !important; line-height: 1.35 !important; }
.slidev-layout li { font-size: 21px; }
</style>

<!--
The constructor on lines 2 to 6 creates a turtle and a screen. Line 5 calls the screen's setup() method to make the window w pixels wide and h pixels high; width = w and height = h name the parameters they fill, which is allowed for any Python function. Line 6 hides the turtle so only the drawing shows.

draw() on lines 7 to 11 draws any shape. Line 8 lifts the tail, so the turtle can move to where the shape starts without drawing a line on the way. Lines 9 and 11 turn the animation off and back on, the screen.tracer() trick from the Sierpinski lecture, so the shape appears at once. Line 10 is the key line: it calls the shape's own draw() method and passes it the canvas's turtle. The Canvas does not need to know what kind of shape it has; any object with a draw(turtle) method works. The program needs import turtle at the top.
-->

---
minutes: 1.5
---

# One final bit of Python syntax: pass

- You can't have a function (or an if statement or a loop) with nothing in it
- For these rare circumstances, there's a special keyword that means do nothing
  - The `pass` keyword

```python {all|1|2|all} {lines:true}
def doNothing():
    pass # would have errors otherwise
```

<!--
Every block in Python, the body of a function, if statement, loop or class, must contain at least one statement. Sometimes a block should do nothing at all, for example a method that a parent class needs to have but that only its children will fill in. The keyword pass is a statement that does nothing; writing it gives the block its one statement.

Line 1 is the header of a function, and line 2 is its whole body: pass, followed by a comment. Calling doNothing() runs pass and returns without doing anything.
-->

---
minutes: 2.5
---

# Anatomy of a block that does nothing

<PassAnatomy />

<!--
The general form at the top has three parts: a block header ending in a colon (a def, if, for, while or class line), the required indentation, and the keyword pass as the only statement of the block. Clicking a part highlights it in the example program: def doNothing(): on line 1, pass with a comment on line 2, a call to doNothing() on line 3 and print('Done') on line 4, which prints Done.

"Leave out pass" removes the keyword and leaves only the comment on line 2. A comment is not a statement, so the function has no body, and Python stops before running anything with IndentationError: expected an indented block after function definition on line 1. That message was checked with Python 3.13; Python reports it at line 3, the first line it reads after the header that is not a comment.
-->

---
minutes: 3
---

# GeometricObject class: colour and width for every shape

<div class="cols">
<div>

- Use the UML diagram to create the GeometricObject class
- The `draw()` function should do nothing
  - Use pass!
  - It takes in a turtle as well as self
- The constructor should:
  - Set lineColor to 'black'
  - Set lineWidth to 1
- A GeometricObject will give us the basic code for setting the color and the width of the lines we'll draw in child classes

</div>
<div>

<div class="uml">
  <div class="uml-name">GeometricObject</div>
  <div class="uml-sec uml-vars"><span>lineColor</span><span>lineWidth</span></div>
  <div class="uml-sec uml-vars"><span>getColor()</span><span>getWidth()</span><span>setColor()</span><span>setWidth()</span><span>draw()</span></div>
</div>

</div>
</div>

<style>
.cols { grid-template-columns: 1.5fr 1fr; }
.slidev-layout li { font-size: 20px; }
.uml { border: 2px solid #334155; background: #fff; font-family: var(--slidev-font-mono, monospace); font-size: 20px; line-height: 1.25; }
.uml-name { text-align: center; font-weight: 700; padding: 6px; border-bottom: 2px solid #334155; background: #eef2ff; color: #3730a3; }
.uml-sec { padding: 6px 14px; }
.uml-sec + .uml-sec { border-top: 2px solid #334155; }
.uml-vars { display: grid; grid-template-columns: 1fr; }
</style>

<!--
GeometricObject is the parent of every drawable class. It stores the two things they all share, the line colour and the line width, with accessors and mutators for both. Its draw() method does nothing, because a plain GeometricObject has no shape to draw; each child will override draw() with real drawing code. The method still has to exist, so the Canvas can call draw() on any object in the hierarchy, and its empty body is filled with pass.

Tested solution:

    class GeometricObject:
        def __init__(self):
            self.lineColor = 'black'
            self.lineWidth = 1
        def getColor(self):
            return self.lineColor
        def getWidth(self):
            return self.lineWidth
        def setColor(self, color):
            self.lineColor = color
        def setWidth(self, width):
            self.lineWidth = width
        def draw(self, turtle):
            pass

The parameter of draw() is named turtle, as the slide describes; inside the method that name means the turtle passed in by the Canvas, not the turtle module.
-->

---
minutes: 3
---

# Point class: a child of GeometricObject

<div class="cols">
<div>

- Use the UML diagram to create the Point class
  - Remember that Point is a child of GeometricObject
  - Its constructor takes an x and a y (and calls the `super()` constructor)
- The `getCoordinate()` function gives back a tuple containing x and y
- The `draw()` method will:
  - Go to the given location with the turtle
  - Use the turtle's `dot()` method to draw a point
    - It takes a size (the width) and a color

</div>
<div>

<div class="uml">
  <div class="uml-name">Point</div>
  <div class="uml-sec uml-vars"><span>x</span><span>y</span></div>
  <div class="uml-sec uml-vars"><span>getCoordinate()</span><span>getX()</span><span>getY()</span><span>draw()</span></div>
</div>

</div>
</div>

<style>
.cols { grid-template-columns: 1.6fr 1fr; }
.slidev-layout li { font-size: 20px; }
.uml { border: 2px solid #334155; background: #fff; font-family: var(--slidev-font-mono, monospace); font-size: 20px; line-height: 1.25; }
.uml-name { text-align: center; font-weight: 700; padding: 6px; border-bottom: 2px solid #334155; background: #eef2ff; color: #3730a3; }
.uml-sec { padding: 6px 14px; }
.uml-sec + .uml-sec { border-top: 2px solid #334155; }
.uml-vars { display: grid; grid-template-columns: 1fr; }
</style>

<!--
A Point is a GeometricObject with a location. Its constructor first calls super().__init__(), so the GeometricObject part gets its line colour and width, and then stores x and y. getCoordinate() returns both as one tuple, which is handy because the turtle's goto() accepts a tuple. Its draw() overrides GeometricObject's empty one.

Tested solution:

    class Point(GeometricObject):
        def __init__(self, x, y):
            super().__init__()
            self.x = x
            self.y = y
        def getCoordinate(self):
            return (self.x, self.y)
        def getX(self):
            return self.x
        def getY(self):
            return self.y
        def draw(self, turtle):
            turtle.goto(self.x, self.y)
            turtle.dot(self.getWidth(), self.getColor())

The turtle's dot(size, color) draws a filled circle size pixels across, so a point's line width is its size. getWidth() and getColor() are inherited from GeometricObject. Without the super().__init__() call, the point would have no lineColor or lineWidth, and draw() would stop with an AttributeError.
-->

---
minutes: 3
---

# Line class: a child of GeometricObject made of two Points

<div class="cols">
<div>

- Use the UML diagram to create the Line class
  - Remember that Line is a child of GeometricObject
  - Its constructor takes two Point objects (start and end) (and calls the `super()` constructor)
- The `draw()` method will:
  - Set the turtle's color
  - Set the turtle's width
  - Go to the starting point
  - Put the turtle's tail down
  - Go to the ending point

</div>
<div>

<div class="uml">
  <div class="uml-name">Line</div>
  <div class="uml-sec uml-vars"><span>start</span><span>end</span></div>
  <div class="uml-sec uml-vars"><span>getStart()</span><span>getEnd()</span><span>draw()</span></div>
</div>

</div>
</div>

<style>
.cols { grid-template-columns: 1.6fr 1fr; }
.slidev-layout li { font-size: 20px; }
.uml { border: 2px solid #334155; background: #fff; font-family: var(--slidev-font-mono, monospace); font-size: 20px; line-height: 1.25; }
.uml-name { text-align: center; font-weight: 700; padding: 6px; border-bottom: 2px solid #334155; background: #eef2ff; color: #3730a3; }
.uml-sec { padding: 6px 14px; }
.uml-sec + .uml-sec { border-top: 2px solid #334155; }
.uml-vars { display: grid; grid-template-columns: 1fr; }
</style>

<!--
A Line is a GeometricObject defined by two Point objects. Its instance variables hold Point objects, not numbers: a class can use objects of another class, even one from the same hierarchy.

Tested solution:

    class Line(GeometricObject):
        def __init__(self, start, end):
            super().__init__()
            self.start = start
            self.end = end
        def getStart(self):
            return self.start
        def getEnd(self):
            return self.end
        def draw(self, turtle):
            turtle.color(self.getColor())
            turtle.width(self.getWidth())
            turtle.goto(self.start.getCoordinate())
            turtle.down()
            turtle.goto(self.end.getCoordinate())

The Canvas lifted the tail before calling draw(), so the first goto() moves to the start point without drawing; down() then makes the second goto() draw the line. getCoordinate() gives each point as a tuple, which goto() accepts.
-->

---
minutes: 2
---

# Using what we have: drawing a red line

- Now we can draw a line using the classes we have
- The following code will create a red line with a thickness of 2, from (-100, -100) to (100, 100)

```python {all|1|2|3|4|5|all} {lines:true}
canvas = Canvas(500, 500)
line = Line(Point(-100,-100), Point(100, 100))
line.setWidth(2)
line.setColor('red')
canvas.draw(line)
```

<!--
Line 1 opens a 500 by 500 window. Line 2 creates two Point objects and passes them straight to the Line constructor. Lines 3 and 4 call setWidth() and setColor(), which Line inherits from GeometricObject. Line 5 asks the canvas to draw the line: the canvas lifts its turtle's tail, turns animation off, calls line.draw() with its turtle, and turns animation back on.

Run with a stand-in turtle that records its calls, this code made the turtle call color('red'), width(2), goto((-100, -100)), down() and goto((100, 100)), which draws a red diagonal line two pixels wide through the middle of the window.
-->

---
minutes: 3
---

# Try it: build and draw a shape

<ShapePlayground />

<!--
This interactive builds one shape from the lecture's classes and draws it on a 500 by 500 canvas, with (0, 0) in the middle as in a turtle window. The buttons choose Line, Point or Rectangle; the menus set the points, the line colour, the line width and, for a rectangle, the fill colour. The code box shows the Python lines that would build and draw the same shape, leaving out setWidth() and setColor() when the values are still the defaults of 1 and 'black' from GeometricObject's constructor.

It starts with the red line from the previous slide. A Point is drawn as a dot as wide as its line width. A Rectangle is drawn through its four corners; with fill None only the outline is drawn, and with a fill colour the inside is filled, which is the Shape and Rectangle part of the lecture coming next.
-->

---
minutes: 2
---

# Shapes: a child of GeometricObject that adds a fill colour

<div class="cols">
<div>

- In addition to points and lines, we could have polygons
- The turtle module allows us to create polygons that are filled in
- Thus, we can add another class that inherits from GeometricObject, adding a fill color
- Use the UML diagram to create the Shape class
  - Remember that Shape is a child of GeometricObject
  - Its constructor sets its fill color to None

</div>
<div>

<div class="uml">
  <div class="uml-name">Shape</div>
  <div class="uml-sec uml-vars"><span>fillColor</span></div>
  <div class="uml-sec uml-vars"><span>getFillColor()</span><span>setFillColor()</span></div>
</div>

</div>
</div>

<style>
.cols { grid-template-columns: 1.6fr 1fr; }
.slidev-layout li { font-size: 20px; }
.uml { border: 2px solid #334155; background: #fff; font-family: var(--slidev-font-mono, monospace); font-size: 20px; line-height: 1.25; }
.uml-name { text-align: center; font-weight: 700; padding: 6px; border-bottom: 2px solid #334155; background: #eef2ff; color: #3730a3; }
.uml-sec { padding: 6px 14px; }
.uml-sec + .uml-sec { border-top: 2px solid #334155; }
.uml-vars { display: grid; grid-template-columns: 1fr; }
</style>

<!--
Shape is the parent for everything that can be filled in. It adds one instance variable, fillColor, with an accessor and a mutator. A new shape is not filled, so its constructor sets fillColor to None. Shape does not write a draw() method: it keeps GeometricObject's, which does nothing, and leaves the drawing to its children.

Tested solution:

    class Shape(GeometricObject):
        def __init__(self):
            super().__init__()
            self.fillColor = None
        def getFillColor(self):
            return self.fillColor
        def setFillColor(self, color):
            self.fillColor = color

A Shape object has three instance variables in all: lineColor and lineWidth from GeometricObject, set up by the super().__init__() call, and its own fillColor.
-->

---
minutes: 2
---

# Polygons with turtle: begin_fill() and end_fill()

- To make a polygon with the turtle module, you have to do the following steps:
  - Set the turtle's color to the color you want to fill the polygon
  - Go to the starting corner of the polygon
  - Call the `begin_fill()` method on the turtle
  - Visit all the corners of the polygon, returning back to the starting point
  - Call the `end_fill()` method on the turtle
- Important: You have to visit the points on the polygon in counterclockwise order
  - Otherwise, it might fill your shape incorrectly

<style>
.slidev-layout li { font-size: 21px; }
</style>

<!--
The turtle fills a shape by remembering every point it visits between begin_fill() and end_fill() and then colouring in the area they enclose. So the steps are: choose the fill colour, go to a first corner, call begin_fill(), walk to each corner in turn and back to the first, and call end_fill().

The corners have to be visited in order around the edge of the shape, one after the next. This lecture's code visits them counterclockwise, as the slide says. For a rectangle or another simple shape whose sides do not cross, the turtle fills the same area whether the corners are visited counterclockwise or clockwise; what goes wrong is jumping between corners out of order, for example from the lower left corner straight to the upper right one, which makes the sides cross and fills two triangles instead of a rectangle.

turtle.color() can take two colours: turtle.color('black', 'orange') sets the pen colour to black and the fill colour to orange. turtle.fillcolor() sets only the fill colour.
-->

---
minutes: 3
---

# Rectangle class: a child of Shape that fills itself in

<div class="cols">
<div>

- Use the UML diagram to create the Rectangle class
  - Remember that Rectangle is a child of Shape
  - Its constructor takes two Point objects (lowerLeft and upperRight) (and calls the `super()` constructor)
- The `draw()` method will use the approach described on the previous slide to fill in the rectangle

</div>
<div>

<div class="uml">
  <div class="uml-name">Rectangle</div>
  <div class="uml-sec uml-vars"><span>lowerLeft</span><span>upperRight</span></div>
  <div class="uml-sec uml-vars"><span>getLowerLeft()</span><span>getUpperRight()</span><span>draw()</span></div>
</div>

</div>
</div>

<style>
.cols { grid-template-columns: 1.6fr 1fr; }
.slidev-layout li { font-size: 21px; }
.uml { border: 2px solid #334155; background: #fff; font-family: var(--slidev-font-mono, monospace); font-size: 20px; line-height: 1.25; }
.uml-name { text-align: center; font-weight: 700; padding: 6px; border-bottom: 2px solid #334155; background: #eef2ff; color: #3730a3; }
.uml-sec { padding: 6px 14px; }
.uml-sec + .uml-sec { border-top: 2px solid #334155; }
.uml-vars { display: grid; grid-template-columns: 1fr; }
</style>

<!--
Two opposite corners are enough to describe a rectangle whose sides are horizontal and vertical: the other two corners are (upper right x, lower left y) and (lower left x, upper right y). Rectangle is a grandchild of GeometricObject: it gets fillColor from Shape and lineColor and lineWidth from GeometricObject, all set up by the chain of super().__init__() calls.

Tested solution:

    class Rectangle(Shape):
        def __init__(self, lowerLeft, upperRight):
            super().__init__()
            self.lowerLeft = lowerLeft
            self.upperRight = upperRight
        def getLowerLeft(self):
            return self.lowerLeft
        def getUpperRight(self):
            return self.upperRight
        def draw(self, turtle):
            x1 = self.lowerLeft.getX()
            y1 = self.lowerLeft.getY()
            x2 = self.upperRight.getX()
            y2 = self.upperRight.getY()
            turtle.color(self.getColor())
            turtle.width(self.getWidth())
            filled = self.getFillColor() != None
            if filled:
                turtle.fillcolor(self.getFillColor())
            turtle.goto(x1, y1)
            turtle.down()
            if filled:
                turtle.begin_fill()
            turtle.goto(x2, y1)
            turtle.goto(x2, y2)
            turtle.goto(x1, y2)
            turtle.goto(x1, y1)
            if filled:
                turtle.end_fill()

The corners are visited counterclockwise: lower left, lower right, upper right, upper left and back. The fill steps run only when a fill colour has been set, because the constructor leaves fillColor as None, and filling with the turtle's default fill colour would paint the rectangle black. In a test, Rectangle(Point(-50, -30), Point(80, 40)) with fill colour orange visited (80, -30), (80, 40), (-50, 40) and (-50, -30) between begin_fill() and end_fill().
-->

---
minutes: 1
---

# Moving on from here: more shapes

- The book describes ways for the Canvas to keep a list of GeometricObject objects
- When one of them is changed, it can clear the screen and redraw everything, keeping everything updated
- By extending Shape with other classes, you could make the following classes:
  - Ellipse
  - Circle
  - Triangle
  - Square
  - Even more …

<!--
The textbook takes the design further: the Canvas keeps a list of every object drawn on it, and when one of them changes, it clears the window and draws them all again, so the picture always matches the objects. New kinds of shapes only need a new child class with its own draw(): an Ellipse or Triangle could extend Shape, a Circle could extend Ellipse and a Square could extend Rectangle, and the Canvas would draw them all without being changed.
-->

---
minutes: 15
hide: true
---

# Work time

<WorkTimer :minutes="15" />

<!--
Work time. The timer counts down from 15 minutes: its Start button begins the countdown, and the plus and minus buttons adjust the time.
-->

---
minutes: 1
---

# Reminders: review chapters 1 through 4

<div class="card orange">

### Reminders

- Review chapters 1 through 4

</div>

<Credit />

<!--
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
