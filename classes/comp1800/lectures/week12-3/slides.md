---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1800 – The Solar System Animation
info: |
  We finish the solar system animation: the rest of the Planet methods, a Sun
  class, and a SolarSystem class that holds the sun and a list of planets. Its
  movePlanets() method uses simple physics to move every planet a little at
  each step, so the planets orbit the sun.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1800</div>

# Objects that <span class="hl">orbit</span> a sun

<p class="cover-course">Computing in Python</p>

<div class="cover-topics">
  <span>Planet</span>
  <span>Sun</span>
  <span>SolarSystem</span>
  <span>movePlanets()</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 300">
    <defs>
      <marker id="cv-v" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill="#3730a3" /></marker>
      <marker id="cv-a" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill="#c2410c" /></marker>
    </defs>
    <circle cx="160" cy="150" r="52" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 5" />
    <ellipse cx="190" cy="150" rx="120" ry="100" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 5" />
    <circle cx="160" cy="150" r="22" fill="#facc15" stroke="#a16207" stroke-width="3" />
    <circle cx="212" cy="150" r="9" fill="#2563eb" />
    <circle cx="310" cy="150" r="11" fill="#dc2626" />
    <line x1="310" y1="139" x2="310" y2="74" stroke="#3730a3" stroke-width="4" marker-end="url(#cv-v)" />
    <line x1="299" y1="150" x2="240" y2="150" stroke="#c2410c" stroke-width="4" stroke-dasharray="7 5" marker-end="url(#cv-a)" />
  </svg>
</div>
</div>

<!--
This lecture finishes the solar system animation started last time. The Planet class gets the rest of its methods, a Sun class stores the sun's mass and position, and a SolarSystem class holds one Sun object and a list of Planet objects. Its movePlanets() method uses simplified physics to move every planet a little at each step, which makes the planets go around the sun.

The drawing on the right shows a yellow sun with two dashed orbits around it: a small circle with a blue planet on it, and a larger oval with a red planet on its right edge. From the red planet a solid blue arrow points straight up, its velocity, and a dashed orange arrow points left toward the sun, its acceleration. The velocity moves the planet along; the acceleration toward the sun keeps bending its path into an orbit.

CS2023 mapping (indicative, introductory coverage): Software Development Fundamentals (SDF) for designing a program from several cooperating classes; Foundations of Programming Languages (FPL) for objects that hold other objects; Specialized Platform Development / graphics for a simple animation loop.

See also: last lecture on hiding data and the start of the solar system; next lecture, simulation.
-->

---
minutes: 1
---

# Last time: class examples and the solar system

<div class="card">

What did we talk about last time?

- More class examples
- Solar system

</div>

<!--
Last time finished the class examples, the Student class and the Sentence class with special methods such as __len__ and __str__, then looked at hiding data with double-underscore names. It also started the solar system: the Planet class got an x and y position, an x and y velocity, a color, and its own turtle to draw itself.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# Solar system, continued

Three classes work together: Planet, Sun and SolarSystem.

<!--
This part puts the whole program together. Planet objects know their position and velocity and can move, a Sun object sits in the middle with a large mass, and a SolarSystem object holds the sun and all the planets and moves them at each step.
-->

---
minutes: 2
---

# The updated Planet constructor

```python {all} {lines:true}
class Planet:
    def __init__(self, name, radius, mass, distance, xVelocity, yVelocity, color):
        self.name = name
        self.radius = radius
        self.mass = mass
        self.distance = distance
        self.x = distance
        self.y = 0
        self.xVelocity = xVelocity
        self.yVelocity = yVelocity
        self.color = color
        # turtle stuff
        self.turtle = turtle.Turtle()
        self.turtle.color(self.color)
        self.turtle.shape('circle')
        self.turtle.up()
        self.turtle.goto(self.x, self.y)
        self.turtle.down()
```

<style>
.slidev-code { font-size: 16px !important; line-height: 1.3 !important; }
</style>

<!--
This is the Planet constructor from last time, all on one slide. Line 2 is the def line with seven parameters after self: the name, radius, mass and distance from before, plus the x and y velocity and the color.

Lines 3 to 6 store the name, radius, mass and distance. Lines 7 and 8 set the starting position: every planet starts on the x axis, at x equal to its distance from the sun and y equal to 0, because the sun will sit at the origin (0, 0). Lines 9 and 10 store the two parts of the velocity, how fast the planet moves in the x direction and in the y direction. Line 11 stores the color.

Lines 12 to 18 give the planet its own turtle. Line 13 makes a new turtle and stores it in self.turtle; lines 14 and 15 set its color and change its shape to a circle. Lines 16 to 18 lift the tail, move the turtle to the planet's starting position, and put the tail down, so the turtle draws the planet's path from there on without a line from the center.
-->

---
minutes: 3
---

# Planet's other methods read and change its position and velocity

<div class="cols">
<div>

```python {all} {lines:true}
    def getName(self):
        return self.name
    def getX(self):
        return self.x
    def getY(self):
        return self.y
    def getXVelocity(self):
        return self.xVelocity
    def getYVelocity(self):
        return self.yVelocity
```

</div>
<div>

```python {all} {lines:true}
    def setXVelocity(self, xVelocity):
        self.xVelocity = xVelocity
    def setYVelocity(self, yVelocity):
        self.yVelocity = yVelocity
    def moveTo(self, x, y):
        self.x = x
        self.y = y
        self.turtle.goto(x, y)
```

</div>
</div>

<style>
.slidev-code { font-size: 18px !important; }
</style>

<!--
These methods go inside the Planet class, after the constructor, which is why every def is indented by four spaces.

The left column holds the accessors. Each one returns one instance variable without changing anything: getName() returns the name, getX() and getY() return the current position, and getXVelocity() and getYVelocity() return the two parts of the velocity.

The right column holds the mutators. setXVelocity() and setYVelocity() replace the planet's x or y velocity with a new value. moveTo(x, y) is the method that actually moves a planet: lines 6 and 7 store the new position in self.x and self.y, and line 8 tells the planet's own turtle to go there. Because the turtle's tail is down, it draws a line from the old position to the new one, so the planet leaves a trail showing its orbit. Keeping the stored position and the turtle's position in step in one method means the rest of the program only ever calls moveTo().

In the original slides, line 6 was written self.x = x; with a semicolon at the end. Python allows a semicolon at the end of a line and ignores it, but Python code does not normally use one, so it has been left out here.
-->

---
minutes: 2
---

# We need a Sun class as well

```python {all} {lines:true}
class Sun:
    def __init__(self, radius, mass):
        self.radius = radius
        self.mass = mass
        self.x = 0
        self.y = 0
        # turtle stuff
        self.turtle = turtle.Turtle()
        self.turtle.color('yellow')
        self.turtle.shape('circle')
    def getMass(self):
        return self.mass
    def getX(self):
        return self.x
    def getY(self):
        return self.y
```

<style>
.slidev-code { font-size: 16px !important; line-height: 1.3 !important; }
</style>

<!--
The sun is a different kind of object from a planet, so it gets its own class. Its constructor, lines 2 to 10, takes a radius and a mass. Lines 3 and 4 store them, and lines 5 and 6 put the sun at the origin, x equal to 0 and y equal to 0, the center of the screen. Lines 8 to 10 give the sun its own turtle, colored yellow and shaped like a circle. A new turtle starts at (0, 0), so it does not need to move.

The sun never moves, so it needs no velocity and no mutators. It only has three accessors, lines 11 to 16: getMass(), getX() and getY(). The planets need exactly these three values from the sun to work out how strongly, and in which direction, the sun pulls on them.
-->

---
minutes: 3
---

# SolarSystem holds a Sun and a list of Planets

<p class="small">Finally, a SolarSystem class will hold a Sun object and a list of Planet objects</p>

```python {all} {lines:true}
class SolarSystem:
    def __init__(self, width, height):
        self.sun = None
        self.planets = []
        screen = turtle.Screen()
        screen.setworldcoordinates(-width/2.0, -height/2.0, width/2.0, height/2.0)
    def setSun(self, sun):
        self.sun = sun
    def addPlanet(self, planet):
        self.planets.append(planet)
```

<p class="small" style="margin-top: 4px"><code>None</code> is Python's value for "nothing here yet".</p>

<style>
.slidev-code { font-size: 16px !important; line-height: 1.3 !important; }
</style>

<!--
The SolarSystem class ties everything together. Its instance variables are other objects: self.sun will hold a Sun object, and self.planets holds a list of Planet objects.

Line 3 sets self.sun to None. None is Python's special value meaning "no value" or "nothing here yet": when the solar system is first made there is no sun, and setSun() will fill it in later. Line 4 starts the planets as an empty list.

Lines 5 and 6 get the turtle screen and set its world coordinates, which changes the numbers used for positions on the screen. With width and height both 2, the screen runs from minus 1 to 1 across and from minus 1 to 1 up and down, with (0, 0) in the middle. That is why the planets' distances, such as 0.25 or 0.7, are small numbers.

setSun(), lines 7 and 8, stores the sun, and addPlanet(), lines 9 and 10, appends one more Planet object to the list.
-->

---
minutes: 4
---

# movePlanets() moves each planet one step

<p class="small">The most important method in SolarSystem uses simplified (but still confusing) physics to move the planets around</p>

```python {all} {lines:true}
    def movePlanets(self):
        G = .1 # fake gravitational constant (real one is smaller)
        time = .001 # time in seconds
        for planet in self.planets:
            planet.moveTo(planet.getX() + time * planet.getXVelocity(),
                          planet.getY() + time * planet.getYVelocity())
            deltaX = self.sun.getX() - planet.getX()
            deltaY = self.sun.getY() - planet.getY()
            distance = math.sqrt(deltaX**2 + deltaY**2)
            accelerationX = G * self.sun.getMass() * deltaX/distance**3
            accelerationY = G * self.sun.getMass() * deltaY/distance**3
            planet.setXVelocity(planet.getXVelocity() + time * accelerationX)
            planet.setYVelocity(planet.getYVelocity() + time * accelerationY)
```

<style>
.slidev-code { font-size: 16px !important; line-height: 1.3 !important; }
</style>

<!--
movePlanets() is a method of SolarSystem, so it is indented inside that class. Each call moves every planet forward by one small step of time.

Line 2 sets G, a made-up gravitational constant chosen so the animation looks good; the real one is much smaller. Line 3 sets the length of one step of time, a thousandth of a second. Line 4 loops over every Planet object in the list.

Lines 5 and 6 move the planet: the new x is the old x plus time times the x velocity, and the same for y. Distance moved equals speed times time. The call is split over two lines inside the parentheses.

Lines 7 to 11 work out how the sun pulls on the planet. deltaX and deltaY are the sun's position minus the planet's position, so together they point from the planet toward the sun. Line 9 finds the distance between them with the Pythagorean theorem. Lines 10 and 11 use Newton's law of gravity: the pull gets stronger with a bigger sun mass and weaker with distance, and it points toward the sun. Dividing deltaX by distance cubed gives a pull that falls off with the square of the distance, in the direction of deltaX.

Lines 12 and 13 change the planet's velocity: the new velocity is the old velocity plus time times the acceleration. The position changes the velocity a little at a time, and the velocity changes the position a little at a time; repeated thousands of times, this bends the planet's straight-line motion into an orbit.

The program needs import math at the top for math.sqrt() on line 9. In the original slides the first line of this method was indented differently from the rest; here it is indented four spaces like every other method.
-->

---
minutes: 4
---

# Try it: step through movePlanets()

<MovePlanetsStepper />

<!--
This interactive runs the loop body of movePlanets() for one planet of the lecture's program, with the same numbers: a sun of mass 10 at (0, 0), G equal to 0.1 and time equal to 0.001. The buttons at the top choose Mercury, Earth, Mars or Jupiter, with the starting distance and y velocity used on the next slide.

Each click on Step runs lines 5 to 13 once; +100 steps runs a hundred steps at once; Start over goes back to the beginning. The table shows the values after the last step: the new position from lines 5 and 6, deltaX and deltaY from lines 7 and 8, the distance from line 9, the acceleration from lines 10 and 11, and the new velocity from lines 12 and 13. The values are the same ones Python computes, rounded to four decimal places.

The drawing shows the sun in the middle, the planet as a dot, and the path it has followed; each planet's drawing is zoomed so its whole orbit fits. The solid blue arrow is the velocity, the direction the planet is moving. The dashed orange arrow is the acceleration, and it always points at the sun, because deltaX and deltaY are the sun's position minus the planet's.

For example, after one step Mars is at (0.5000, 0.0016), the acceleration is about (minus 3.9999, minus 0.0130), pointing left toward the sun, and the new velocity is (minus 0.0040, 1.6300): the planet has started to curve left. Mercury's starting speed is exactly right for a circle, so it stays 0.25 from the sun and goes around about twice in 2000 steps. Mars starts faster than a circle at its distance needs, so it swings outward along an oval as far as about 0.99 from the sun, slowing down as it goes; Jupiter starts slower than a circle needs, so it falls inward to about 0.38.
-->

---
minutes: 3
---

# Code that uses the classes

<div class="small">

- We can create a SolarSystem, a Sun, and four Planet objects, and make them work
- Note that these values for radius, mass, distance, and velocities are chosen to look okay and have nothing to do with reality

</div>

```python {all} {lines:true}
import math
import turtle
# the Planet, Sun and SolarSystem classes go here
solarSystem = SolarSystem(2, 2)
sun = Sun(5000, 10)
solarSystem.setSun(sun)
solarSystem.addPlanet(Planet('Mercury', 19.5, 1000, .25, 0, 2, 'blue'))
solarSystem.addPlanet(Planet('Earth', 47.5, 5000, 0.3, 0, 2, 'green'))
solarSystem.addPlanet(Planet('Mars', 50, 9000, 0.5, 0, 1.63, 'red'))
solarSystem.addPlanet(Planet('Jupiter', 100, 49000, 0.7, 0, 1, 'black'))
steps = 2000
for step in range(steps):
    solarSystem.movePlanets()
```

<style>
.slidev-code { font-size: 16px !important; line-height: 1.3 !important; }
</style>

<!--
Lines 1 and 2 import the math module, needed for math.sqrt() in movePlanets(), and the turtle module, needed for the turtles in every class. The original slides leave these imports out. Line 3 is a comment marking where the three classes go.

Line 4 makes the solar system with a width and height of 2, so the screen runs from minus 1 to 1 in both directions. Line 5 makes a sun with radius 5000 and mass 10, and line 6 puts it into the solar system.

Lines 7 to 10 each make a Planet object and add it to the solar system's list in one line. The arguments are the name, radius, mass, distance from the sun, x velocity, y velocity and color. Every planet starts on the x axis at its distance, moving straight up: its x velocity is 0 and its y velocity is 2, 2, 1.63 or 1. These numbers are chosen to look good on the screen and have nothing to do with the real solar system.

Lines 11 to 13 run the animation: movePlanets() is called 2000 times, and each call moves all four planets one small step. With these values Mercury goes around the sun about twice in a nearly perfect circle. Earth and Mars start faster than a circle needs, so they swing outward along ovals, Mars as far as about 0.99; Jupiter starts slower than a circle needs, so it falls inward along an oval to about 0.38.
-->

---
minutes: 1
---

# Next time: simulation

<div class="cols">
<div class="card blue">

### Next time…

- Simulation

</div>
<div class="card orange">

### Reminders

- Read Chapter 11

</div>
</div>

<Credit />

<!--
Next time is about simulation: using a program to model how something in the real world behaves over time, as the solar system program did for planets.

Reminder: read Chapter 11.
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
