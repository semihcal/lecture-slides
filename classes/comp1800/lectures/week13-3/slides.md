---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1800 – Inheritance
info: |
  We finish the fish and bears simulation by giving bears their behaviour, then
  meet inheritance: making a child class that gets everything from its parent,
  calling the parent's constructor with super(), and overriding methods.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1800</div>

# Classes that <span class="hl">inherit</span> from other classes

<p class="cover-course">Computing in Python</p>

<div class="cover-topics">
  <span>Bear behaviour</span>
  <span>Inheritance</span>
  <span>super()</span>
  <span>Overriding</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 300">
    <rect x="30" y="30" width="260" height="210" rx="14" fill="#fff7ed" stroke="#c2410c" stroke-width="4" />
    <text x="50" y="66" style="font-family: var(--slidev-font-mono, monospace); font-size: 22px; font-weight: 700" fill="#c2410c">Car</text>
    <text x="50" y="96" style="font-family: var(--slidev-font-mono, monospace); font-size: 18px" fill="#334155">getModel()</text>
    <text x="50" y="120" style="font-family: var(--slidev-font-mono, monospace); font-size: 18px" fill="#334155">startEngine()</text>
    <rect x="60" y="140" width="200" height="82" rx="12" fill="#eef2ff" stroke="#3730a3" stroke-width="4" />
    <text x="80" y="174" style="font-family: var(--slidev-font-mono, monospace); font-size: 22px; font-weight: 700" fill="#3730a3">Vehicle</text>
    <text x="80" y="204" style="font-family: var(--slidev-font-mono, monospace); font-size: 18px" fill="#334155">travel()</text>
    <text x="160" y="280" text-anchor="middle" style="font-family: var(--slidev-font-mono, monospace); font-size: 20px" fill="#334155">class Car(Vehicle):</text>
  </svg>
</div>
</div>

<!--
This lecture first finishes the fish and bears simulation: bears get their live() method and the helpers it uses, and a short loop runs the whole ecosystem. Then it introduces inheritance, a way to build a new class from an existing one: the new child class gets everything the parent class has and can add to it or change it.

The drawing on the right shows a Car object as an orange box with its own methods, getModel() and startEngine(), and a blue Vehicle box inside it with the method travel(). Under the drawing is class Car(Vehicle):, the line that makes Car a child of Vehicle.

CS2023 mapping (indicative, introductory coverage): Software Development Fundamentals (SDF) for writing methods from a specification and running a complete program; Foundations of Programming Languages (FPL) for object-oriented programming: inheritance, subclasses, method lookup and overriding; Modeling, through the finished ecosystem simulation.

See also: last lecture, the Bear class and fish behaviour; next lecture, more inheritance examples.
-->

---
minutes: 1
---

# Last time: the fish and bears example

<div class="card">

What did we talk about last time?

- Fish and bears example

</div>

<!--
Last time wrote the Bear class up to move(), the code that places fish and bears at random in the world, the type() and isinstance() functions, and the behaviour of fish: a fish counts the fish around it, dies when two or more are near, breeds when its counter reaches 12, and moves to a random empty neighbouring space. Bears could be placed in the world, but they did nothing yet.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# Bear Behavior

Breeding, eating, starving and moving.

<!--
This part gives the Bear class its behaviour, the last piece of the simulation: the live() method and the helpers tryToBreed(), tryToMove() and tryToEat(). Then one loop runs the finished ecosystem.
-->

---
minutes: 3
---

# Bear life: what a bear does on its turn

<div class="cols hdr">
<div>

- When a bear gets a turn to live, this is what it does:
  - Increase its breeding counter by one
  - If its breeding counter is eight or more,
    - Try to breed
  - It should try to eat
  - If its starving counter is ten,
    - It dies (removing itself from the world)
  - Otherwise,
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
A bear's turn has a different order from a fish's. It always gets one step closer to breeding, and breeds once its counter reaches 8, sooner than a fish. Then it tries to eat a neighbouring fish. tryToEat() changes the starving counter: it goes back to 0 when the bear eats and goes up by one when it finds nothing. A bear whose starving counter has reached 10 dies of hunger; any other bear tries to move.

Tested solution, inside class Bear:

    def live(self):
        self.breedTick = self.breedTick + 1
        if self.breedTick >= 8:
            self.tryToBreed()
        self.tryToEat()
        if self.starveTick == 10:
            self.world.deleteThing(self)
        else:
            self.tryToMove()

The starving check comes after tryToEat(), so a bear that eats on the turn its counter would have reached 10 survives. A bear that dies must not move, which is why tryToMove() is in the else part. In a test, a bear with starveTick 9 and no fish around it was removed from the world on its next turn.
-->

---
minutes: 3
---

# Try it: step through a bear's live()

<BearLiveStepper />

<!--
This interactive runs one bear's live() on a 7 by 5 world with three fish (blue triangles) and three bears (squares). The buttons choose which bear lives, and Step runs one rule at a time; the rule being run is highlighted on the right, and the bear's position and both counters are listed under the rules.

bear1 starts with breedTick 7 and two fish beside it. Its breedTick goes up to 8, so it tries to breed and a new bear may appear next to it. Then tryToEat() collects the two fish in the list adjPrey, picks one at random, deletes it and moves the bear to its place, setting starveTick back to 0; then it tries to move.

bear2 has starveTick 9 and no fish nearby, so tryToEat() finds nothing, starveTick goes up to 10, and the bear dies without moving. bear3 is not hungry yet: its starveTick goes from 2 to 3 and it moves to a random empty neighbouring space. Start over runs the same bear again with new random numbers.
-->

---
minutes: 2
---

# tryToBreed() method for Bear

<div class="cols hdr">
<div>

- Write a method with the following header (which works almost exactly like the same method for Fish):
- It should:
  - Randomly pick a location using the list of eight possible offsets
  - (Keep picking offsets if the location is out of bounds)
  - If the random location is empty,
    - Create a new bear in that location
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
Breeding works exactly as it does for fish; the only change is that the new creature is a Bear.

Tested solution, inside class Bear:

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
            childThing = Bear()
            self.world.addThing(childThing, nextX, nextY)
            self.breedTick = 0

Apart from Bear() in place of Fish(), every line is the same as the fish's tryToBreed(). Copying a method from one class to another like this is exactly the kind of repetition that inheritance, later in this lecture, helps avoid.
-->

---
minutes: 1
---

# tryToMove() method for Bear

<div class="cols hdr">
<div>

- Write a method with the following header (which works exactly like the same method for Fish):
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
A bear moves exactly as a fish does, so its tryToMove() is the same code: pick random offsets until the location is inside the world, then call self.move() if that space is empty.

Tested solution, inside class Bear:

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
-->

---
minutes: 4
---

# tryToEat() method for Bear

<div class="cols hdr">
<div>

- Write a method with the following header :
- It should:
  - Look through all eight neighbors, using the list of offsets
    - If any of those neighbors is not empty and is also a fish,
      - Add that fish to a list of possible prey
  - If there is at least one fish in the list of prey,
    - Randomly pick one
    - Delete that fish from the world
    - Move to the location of that fish
    - Set the starving counter to zero
  - Otherwise,
    - Increase the starving counter

</div>
<div>

```python {all} {lines:true}
def tryToEat(self):
```

</div>
</div>

<style>
.slidev-layout li { font-size: 19px; line-height: 1.3; }
.slidev-code { font-size: 18px !important; }
.cols.hdr { grid-template-columns: 1fr 300px; }
</style>

<!--
This is the method that needs isinstance() from last time. The bear looks at its eight neighbours, like a fish counting fish, but instead of counting it collects the fish it finds in a list. If the list has any fish, the bear eats one chosen at random: the fish leaves the world and the bear moves into its space and is no longer hungry. With no fish around, the bear gets hungrier.

Tested solution, inside class Bear:

    def tryToEat(self):
        offsets = [(-1, 1), (0, 1), (1, 1), (-1, 0), (1, 0), (-1, -1), (0, -1), (1, -1)]
        adjPrey = []
        for offset in offsets:
            newX = self.x + offset[0]
            newY = self.y + offset[1]
            if newX >= 0 and newX < self.world.getMaxX() and newY >= 0 and newY < self.world.getMaxY():
                if (not self.world.emptyLocation(newX, newY)) and isinstance(self.world.lookAtLocation(newX, newY), Fish):
                    adjPrey.append(self.world.lookAtLocation(newX, newY))
        if len(adjPrey) > 0:
            randomPrey = adjPrey[random.randrange(len(adjPrey))]
            preyX = randomPrey.getX()
            preyY = randomPrey.getY()
            self.world.deleteThing(randomPrey)
            self.move(preyX, preyY)
            self.starveTick = 0
        else:
            self.starveTick = self.starveTick + 1

The prey's location is saved in preyX and preyY before the fish is deleted, and the fish is deleted before the bear moves: move() calls moveThing(), which puts the bear into the grid cell, and that cell must already be empty of the fish. A neighbouring bear is never eaten, because isinstance() is True only for Fish objects. In a test with a bear at (2, 2) and a fish at (3, 3), tryToEat() removed the fish, moved the bear to (3, 3) and set starveTick to 0.
-->

---
minutes: 1.5
---

# Finishing the simulation takes one short loop

- After all the classes have been written and the code to place the initial set of Bear and Fish objects runs, we only need one short loop to run the simulation

```python {all|1|2|all} {lines:true}
for i in range(worldLife):
    world.live()
```

<!--
worldLife was set to 2500 in the placement code. Each time round the loop, world.live() picks one random creature from thingList and calls its live(), so the loop gives 2500 turns in all, spread at random over the fish and bears.

Six test runs of the complete program, each with 10 fish and 10 bears on a 50 by 25 world, ended with between 3 and 20 fish and between 24 and 38 bears. Every run turns out differently because of the random numbers: fish are eaten and crowd each other out, bears breed every 8 of their turns and starve without fish, and the two populations rise and fall together.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# Inheritance

Building a new class from an existing one.

<!--
This part explains the idea of inheritance and why it is useful, before the Python syntax in the next part.
-->

---
minutes: 2
---

# Inheritance makes a child class from a parent class

- The idea of inheritance is to take one class and generate a child class
- This child class has everything that the parent class has (members and methods)
- But, you can also add more functionality to the child
- The child can be considered to be a specialized version of the parent

<!--
Inheritance creates a new class, the child, from an existing class, the parent. The child automatically has every instance variable and method of the parent, without writing them again, and it can add new ones of its own. A child is a more specialised version of its parent: every car is a vehicle, but a car can do things that not every vehicle can, like starting an engine.

Other names for the same idea: the parent is also called the superclass or base class, and the child the subclass or derived class.
-->

---
minutes: 1.5
---

# Code reuse: code for a parent works for its children

- The key idea behind inheritance is safe code reuse
- You can use old code that was designed to, say, sort lists of Vehicles, and apply that code to lists of Cars
- All that you have to do is make sure that Car is a subclass (or child class) of Vehicle

<!--
Because a child has everything its parent has, any code written to work with parent objects also works with child objects. Code that sorts a list of Vehicles uses only what every Vehicle has, so it can sort a list of Cars without being changed, as long as Car is a subclass of Vehicle. The code is reused safely: it is not copied and edited, so there is only one version to test and fix.

The fish and bears simulation shows the opposite: Fish and Bear repeat the same getX(), setX(), move(), tryToMove() and other methods. With inheritance they could share them from a common parent class.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# Inheritance Mechanics

How to write a subclass in Python.

<!--
This part shows the Python syntax: a parent class, a child class that extends it, what a child object can do, how Python finds a method, and how a child calls its parent's constructor.
-->

---
minutes: 1.5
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
The parent class is an ordinary class. Vehicle has a single method, travel(), which takes a destination and prints Traveling to followed by it. It has no constructor, so Python gives it a default one that does nothing.
-->

---
minutes: 2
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
Line 1, class Car(Vehicle):, makes Car a subclass of Vehicle: the parent class's name goes in parentheses after the new class's name. The rest is written like any class. Lines 2 and 3 are a constructor that stores the car's model in an instance variable; lines 4 and 5 are an accessor for it; lines 6 and 7 add a method that prints Vrooooom!.

Car does not mention travel(), but every Car object has it anyway, inherited from Vehicle.
-->

---
minutes: 2
---

# The power of inheritance: a Car can also travel()

- There is a part of the Car class that knows all the Vehicle members and methods

```python {all} {lines:true}
car = Car('Camry')
#prints 'Camry'
print(car.getModel())
#prints 'Vrooooom!'
car.startEngine()
#prints 'Traveling to New York City'
car.travel('New York City')
```

<!--
Line 1 creates a Car with the model 'Camry'. Line 3 calls getModel(), written in Car, and prints Camry. Line 5 calls startEngine(), also written in Car, and prints Vrooooom!. Line 7 calls travel(), which is not written in Car at all: it comes from Vehicle, and prints Traveling to New York City.

The comments show the text without the quotes; Python prints Camry, Vrooooom! and Traveling to New York City. These outputs were checked with Python 3.13.
-->

---
minutes: 2
---

# A look at a Car: a Vehicle is buried inside it

<div class="cols">
<div>

- Each Car object actually has a Vehicle object buried inside of it
- If code tries to call a method that isn't found in the Car class, it will look deeper and see if it is in the Vehicle class
- The outermost method will always be called

</div>
<div>

<div class="nest car">
  <div class="nest-h">Car</div>
  <code>model</code>
  <code>getModel()</code>
  <code>startEngine()</code>
  <div class="nest veh">
    <div class="nest-h">Vehicle</div>
    <code>travel()</code>
  </div>
</div>

</div>
</div>

<style>
.slidev-layout li { font-size: 22px; }
.nest { border: 3px solid; border-radius: 12px; padding: 8px 16px 12px; display: flex; flex-direction: column; gap: 2px; }
.nest code { background: transparent !important; padding: 0 !important; font-size: 20px; }
.nest-h { font-family: var(--slidev-font-mono, monospace); font-weight: 700; font-size: 22px; }
.nest.car { border-color: #c2410c; background: #fff7ed; max-width: 340px; margin: 0 auto; }
.nest.car > .nest-h { color: #c2410c; }
.nest.veh { border-color: #3730a3; background: #eef2ff; margin-top: 10px; }
.nest.veh > .nest-h { color: #3730a3; }
</style>

<!--
One way to picture a child object is as layers. The drawing shows a Car object as an orange box holding what Car itself defines: the instance variable model and the methods getModel() and startEngine(). Inside it is a blue Vehicle box holding travel().

When code calls a method on the car, Python starts with the outermost layer, Car. If Car has the method, that version runs. If not, Python looks deeper, in Vehicle. If no layer has the method, Python stops with an AttributeError. Because the search starts on the outside, the outermost version of a method is always the one called; that matters later in this lecture, when a child writes its own version of a parent's method.
-->

---
minutes: 3
---

# Try it: watch Python search for a method

<MethodLookup />

<!--
This interactive shows two objects as nested layers: car = Car('Camry') has a Car layer around a Vehicle layer, and rocket = RocketCar() has a RocketCar layer around a Car layer around a Vehicle layer (RocketCar is the next example). The buttons on the right call a method on the chosen object.

Python searches from the outside in. The layers it checks without finding the method are marked "not here", and the layer that has it is marked "found", with the method that runs highlighted. For example, car.travel('New York City') is not in Car, is found in Vehicle, and prints Traveling to New York City; rocket.getModel() is not in RocketCar, is found in Car, and prints Rocket Car.

car.fireRockets() is in no layer of a Car: fireRockets() belongs only to RocketCar, the child, and a parent never gets its child's methods. Python stops with AttributeError: 'Car' object has no attribute 'fireRockets', the exact message Python 3.13 gives.
-->

---
minutes: 2
---

# isinstance() is True for the parent class too

- A Car is a Vehicle, so `isinstance()` says yes to both classes
- `type()` still gives the object's own class

```python {all|1|2|3|4|all} {lines:true}
car = Car('Camry')
print(isinstance(car, Car)) # prints True
print(isinstance(car, Vehicle)) # prints True
print(type(car)) # prints <class '__main__.Car'>
```

<!--
isinstance(), from last lecture, takes inheritance into account. Line 2 prints True because car is a Car. Line 3 also prints True: a Car is a specialised Vehicle, so a Car object counts as a Vehicle too. This is what makes code reuse safe: code that checks isinstance(thing, Vehicle) accepts cars as well.

type() is stricter. Line 4 prints the object's own class, Car. In a program run as a file, Python writes it as <class '__main__.Car'>: __main__ is the name Python gives the file being run, so the class is "Car, defined in the main program". The opposite direction is False: isinstance(Vehicle(), Car) is False, because not every vehicle is a car. These outputs were checked with Python 3.13.
-->

---
minutes: 2
---

# A child calls its parent's constructor with super()

- If a class's parent has a constructor (the `__init__()` method), that constructor needs to get called too
  - That way, your parent gets set up correctly
- The best way to do that is to access the parent with the `super()` function
- Inside a class's constructor, it should call `super().__init__()`
  - Inserting arguments if appropriate

<!--
When a child class writes its own constructor, Python runs only that constructor, not the parent's. If the parent's constructor sets up instance variables, they would never be created. So the child's constructor should call the parent's constructor itself. super() gives access to the parent class, and super().__init__() runs the parent's constructor on the same object, with whatever arguments the parent's constructor needs.

If a child leaves out the call, the parent's part of the object is never set up. For example, a child of Car whose constructor does not call super().__init__() has no model, and calling getModel() on it stops with AttributeError: ... object has no attribute 'model'.
-->

---
minutes: 2
---

# Parent example: RocketCar passes a model to Car

- The Car class has a constructor that takes a model
- So, if we make a child class, it needs to call the parent constructor with a model

```python {all|1|2|3|4|5|all} {lines:true}
class RocketCar(Car):
    def __init__(self):
        super().__init__('Rocket Car')
    def fireRockets(self):
        print('Rockets firing!')
```

<!--
RocketCar is a child of Car, so it inherits from two levels: Car's getModel() and startEngine(), and Vehicle's travel(). Its constructor on line 2 takes no arguments, but Car's constructor needs a model, so line 3 calls super().__init__('Rocket Car'): every rocket car has the model 'Rocket Car'. Lines 4 and 5 add a method of its own.

With rocket = RocketCar(), print(rocket.getModel()) prints Rocket Car, rocket.fireRockets() prints Rockets firing!, rocket.startEngine() prints Vrooooom! and rocket.travel('Mars') prints Traveling to Mars, all checked with Python 3.13. The interactive two slides back shows the three layers of a RocketCar.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 4</div>

# Overriding Methods

Changing what an inherited method does.

<!--
So far children have only added methods. This part shows how a child can replace a method it inherits with its own version.
-->

---
minutes: 1.5
---

# Adding to existing classes is nice…

- Sometimes you want to do more than add
- You want to change a method to do something different
- You can write a method in a child class that has the same name as a method in a parent class
- The child version of the method will always get called
- This is called overriding a method

<!--
A child can write a method with exactly the same name as one it inherits. Because Python searches a child object from the outermost layer in, it finds the child's version first and never reaches the parent's. The child's method is said to override the parent's. Objects of the parent class, and other children that do not override the method, still use the parent's version.
-->

---
minutes: 1
---

# Mammal example: a parent class with makeNoise()

- We can define the Mammal class as follows:

```python {all|1|2|3|all} {lines:true}
class Mammal:
    def makeNoise(self):
        print('Grunt!')
```

<!--
Mammal has one method, makeNoise(), which prints Grunt!. It is the general version: a mammal with nothing more specific to say grunts.
-->

---
minutes: 2
---

# Mammal subclasses override makeNoise()

- From there, we can define the Dog, Cat, and Human subclasses, overriding the `makeNoise()` method appropriately

<div class="three">

```python {all|1|2|3|all} {lines:true}
class Dog(Mammal):
    def makeNoise(self):
        print('Woof')
```

```python {all|1|2|3|all} {lines:true}
class Cat(Mammal):
    def makeNoise(self):
        print('Meow')
```

```python {all|1|2|3|all} {lines:true}
class Human(Mammal):
    def makeNoise(self):
        print('Hello')
```

</div>

<style>
.three { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
.three .slidev-code { font-size: 16px !important; padding: 8px 10px !important; }
.slidev-layout .three .slidev-code-wrapper { margin: 0 !important; }
</style>

<!--
Each of the three classes is a child of Mammal and writes its own makeNoise(), with the same name as the parent's. Each one overrides Mammal's version: a Dog prints Woof, a Cat prints Meow and a Human prints Hello, while a plain Mammal object still prints Grunt!. These outputs were checked with Python 3.13.

Code that has a list of mammals can call makeNoise() on each one without knowing which kind it is, and each object makes its own noise. That is code reuse again: the loop is written once, for Mammal, and works for every subclass.
-->

---
minutes: 3
---

# Try it: which makeNoise() runs?

<OverrideDemo />

<!--
This interactive shows the Mammal class and its three subclasses, each box listing the methods written in that class. The buttons create an object and call its makeNoise(); the class whose version runs is outlined in green and the output is shown in front of the explanation.

Mammal().makeNoise() prints Grunt!. Dog(), Cat() and Human() each have their own makeNoise(), so their own versions run and print Woof, Meow and Hello, and Mammal's version is never reached. The dashed button removes Dog's makeNoise(): Dog then has no version of its own, so Python looks in its parent, Mammal, and Dog().makeNoise() prints Grunt!. A child only overrides a method when it writes one with the same name.
-->

---
minutes: 2
---

# An override can call the parent's version with super()

- `super()` works in any method, not only in `__init__()`
- The child can run the parent's version and then add to it

```python {all|1|2|3|4|5|all} {lines:true}
class LoudDog(Mammal):
    def makeNoise(self):
        super().makeNoise()
        print('Woof')
LoudDog().makeNoise() # prints Grunt! then Woof
```

<!--
An override does not have to throw the parent's version away. LoudDog's makeNoise() on line 2 overrides Mammal's, but line 3 calls the parent's version through super(), which prints Grunt!, and line 4 then prints Woof. Line 5 creates a LoudDog and calls its makeNoise() straight away; the output is Grunt! on one line and Woof on the next, checked with Python 3.13.

This is the same super() as in a constructor: super().__init__() runs the parent's constructor and then the child adds its own set-up, and super().makeNoise() runs the parent's method and then the child adds its own behaviour.
-->

---
minutes: 1
---

# Next time: inheritance examples

<div class="cols">
<div class="card blue">

### Next time…

- Inheritance examples

</div>
<div class="card orange">

### Reminders

- Keep reading Chapter 12

</div>
</div>

<Credit />

<!--
Next time works through more examples of inheritance.

Reminder: keep reading Chapter 12.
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
