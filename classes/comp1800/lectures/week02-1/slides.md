---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1800 – Approximating π
info: |
  We approximate π three ways: with Archimedes' polygons, with Leibniz's
  sum and with Wallis's product. Along the way we use the math module, write
  functions that return values, use range() with a start and a step, and
  meet the accumulator pattern.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1800</div>

# Polygons and patterns <span class="hl">close in on π</span>

<p class="cover-course">Computing in Python</p>

<div class="cover-topics">
  <span>math module</span>
  <span>Archimedes</span>
  <span>return and range()</span>
  <span>Accumulator pattern</span>
  <span>Leibniz and Wallis</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <circle cx="160" cy="160" r="120" fill="none" stroke="#0f172a" stroke-width="4" />
    <polygon points="160,40 263.92,100 263.92,220 160,280 56.08,220 56.08,100" fill="#eef2ff" fill-opacity="0.7" stroke="#3730a3" stroke-width="4" stroke-linejoin="round" />
    <polygon points="160,160 160,40 263.92,100" fill="#3730a3" fill-opacity="0.35" stroke="#3730a3" stroke-width="3" />
    <text x="160" y="178" text-anchor="middle" class="cover-art-obj" fill="#c2410c">π</text>
  </svg>
</div>
</div>

<!--
This lecture is about computing approximations of π. It covers what π is and how people have approximated it, the math module, Archimedes' polygon method and the function that computes it, return statements, range() with two and three parameters, the accumulator pattern, and two more approximations by Leibniz and Wallis.

The drawing on the right shows a circle with a hexagon inside it; one slice of the hexagon, a triangle from the center to two neighboring corners, is shaded. The letter π sits at the center.

CS2023 mapping (indicative, introductory coverage): Software Development Fundamentals (SDF) for functions, return values, loops and the accumulator pattern, with links to Algorithmic Foundations (AL) through numerical approximation.

See also: last lecture on functions and for loops; next lecture on simulation, random numbers and a Monte Carlo approximation of π.
-->

---
minutes: 2
---

# π is the ratio of a circle's circumference to its diameter

<div class="cols center">
<div>

- The same ratio for **any** circle:

$$
\pi = \frac{C}{d}
$$

- Archimedes tried to calculate it in the third century BCE
- Trillions of digits are known, but there are always more, and they are hard to figure out

</div>
<div>
<svg viewBox="0 0 300 260" class="pi-def" role="img" aria-label="A circle. Its outline is labeled C, the circumference. A line through the center from one side to the other is labeled d, the diameter.">
  <circle cx="150" cy="120" r="100" fill="none" stroke="#3730a3" stroke-width="5" />
  <line x1="50" y1="120" x2="250" y2="120" stroke="#c2410c" stroke-width="4" />
  <circle cx="150" cy="120" r="4" fill="#0f172a" />
  <text x="150" y="108" text-anchor="middle" class="lbl o">d = diameter</text>
  <text x="150" y="250" text-anchor="middle" class="lbl i">C = circumference</text>
</svg>
</div>
</div>

<style>
.pi-def { width: 100%; max-width: 320px; }
.pi-def .lbl { font-size: 20px; font-weight: 600; }
.pi-def .lbl.o { fill: #c2410c; }
.pi-def .lbl.i { fill: #3730a3; }
</style>

<!--
What is π? It is the ratio of the circumference to the diameter of any circle: π equals C divided by d. The drawing shows a circle whose outline, the circumference C, is drawn in indigo, and a line through the center from one side to the other, the diameter d, in orange. However big or small the circle, C divided by d is the same number.

The ancient Greek mathematician Archimedes tried to calculate its value in the third century BCE. Even though trillions of digits of π have been calculated, there are always more, and it is hard to figure them out.
-->

---
minutes: 1
---

# The digits of π go on and on

<div class="digits">
<b>3.</b>1415926535 8979323846 2643383279 5028841971 6939937510 5820974944 5923078164 0628620899 8628034825 3421170679 8214808651 3282306647 0938446095 5058223172 5359408128 4811174502 8410270193 8521105559 6446229489 5493038196 4428810975 6659334461 2847564823 3786783165 2712019091 4564856692 3460348610 4543266482 1339360726 0249141273 7245870066 0631558817 4881520920 9628292540 9171536436 7892590360 0113305305 4882046652 1384146951 9415116094 3305727036 5759591953 0921861173 8193261179 3105118548 0744623799 6274956735 1885752724 8912279381 8301194912 9833673362 4406566430 8602139494 6395224737 1907021798 6094370277 0539217176 2931767523 8467481846 7669405132 0005681271 4526356082 7785771342 7577896091 7363717872 1468440901 2249534301 4654958537 1050792279 6892589235 4201995611 2129021960 8640344181 5981362977 4771309960 5187072113 4999999837 2978049951 0597317328 1609631859 5024459455 3469083026 4252230825 3344685035 2619311881 7101000313 7838752886 5875332083 8142061717 7669147303 5982534904 2875546873 1159562863 8823537875 9375195778 1857780532 1712268066 1300192787 6611195909 2164201989
</div>

<style>
.digits { font-family: var(--slidev-font-mono, monospace); font-size: 18px; line-height: 1.45; color: var(--c-ink); word-spacing: 2px; }
.digits b { font-size: 26px; color: var(--c-accent-2); }
</style>

<!--
This slide shows π to its first 1,000 digits after the decimal point, written in groups of ten: 3.1415926535 8979323846 and so on. Even 1,000 digits is a tiny fraction of what has been computed, and the digits never settle into a repeating pattern.
-->

---
minutes: 2
---

# People have chased more digits of π for over 2,000 years

<div class="cols wide-left center">
<div>

| When | Digits of π known |
| --- | --- |
| Ancient times | Archimedes: around 3.14 |
| 480 CE | Zu Chongzhi: 7 after the decimal point |
| Early 16th century | 100 digits |
| 1949 → 1999 | 2,037 → over 206 billion |
| 2022 | Exactly 100 trillion (record) |
| 2025 | 314 trillion (current record) |

</div>
<div class="card blue">

π is **irrational**: neither terminating nor repeating with a simple pattern. In base 10 we can only write an **approximation**.

</div>
</div>

<!--
The number π is irrational, meaning that its decimal form neither terminates nor repeats with a simple pattern. So in base 10, we can only ever write an approximation of π.

In ancient times, Archimedes knew it was around 3.14. A Chinese mathematician named Zu Chongzhi had it correct to seven digits after the decimal point in 480 CE. In the early 16th century, it was known to 100 digits. With electronic computers, the number of digits known in the 20th century went from 2,037 in 1949 to over 206 billion in 1999. The 2022 record holder was exactly 100 trillion digits.

Since then the record has been broken several times. The current record, verified on the y-cruncher records page and by Guinness World Records, is 314 trillion digits, completed in November 2025 by the StorageReview team on a single server running the y-cruncher program for about 110 days.
-->

---
minutes: 1
---

# The math module adds square roots, trigonometry and more

- π calculations need more than basic arithmetic
- The `math` module has standard functions like **square root** and **trigonometry**
- To use it, you have to **import** it:

```python
import math
```

<!--
In order to do some of our π calculations, we are going to need more than just basic arithmetic. The math module has standard functions like square root and trigonometry. A module is a file of ready-made Python code; to use it, you have to import it with the line import math, the same way we imported turtle.
-->

---
minutes: 2
---

# Some useful math functions

| Return type | Name | Job |
| --- | --- | --- |
| Integer | `ceil(x)` | Find the ceiling of x |
| Integer | `floor(x)` | Find the floor of x |
| Floating-point | `fabs(x)` | Find the absolute value of x |
| Floating-point | `sin(theta)` | Find the sine of angle theta |
| Floating-point | `cos(theta)` | Find the cosine of angle theta |
| Floating-point | `tan(theta)` | Find the tangent of angle theta |
| Floating-point | `exp(a)` | Raise e to the power of a ($e^a$) |
| Floating-point | `log(a)` | Find the natural log of a |
| Floating-point | `pow(a, b)` | Raise a to the power of b ($a^b$) |
| Floating-point | `sqrt(a)` | Find the square root of a |
| Floating-point | `degrees(radians)` | Convert radians to degrees |
| Floating-point | `radians(degrees)` | Convert degrees to radians |

<style>
table { font-size: 18px; margin-top: -6px; }
td, th { padding-top: 0 !important; padding-bottom: 0 !important; line-height: 1.36; white-space: nowrap; }
td code { font-size: 18px; padding: 0 4px; }
</style>

<!--
Some math functions, with the type of value each one returns.

ceil(x) finds the ceiling of x, the smallest integer greater than or equal to x, and floor(x) finds the floor, the largest integer less than or equal to x; both return integers. Everything else returns a floating-point number. fabs(x) finds the absolute value of x. sin(theta), cos(theta) and tan(theta) find the sine, cosine and tangent of the angle theta. exp(a) raises e to the power of a. log(a) finds the natural log of a. pow(a, b) raises a to the power of b. sqrt(a) finds the square root of a. degrees(radians) converts radians to degrees, and radians(degrees) converts degrees to radians.
-->

---
minutes: 1
---

# Call a math function with math. in front of its name

<div class="cols center">
<div>

- After importing, you still write `math.` before the function name
- Cosine of 2.6 radians:

```python {all|1|2|all}
import math
result = math.cos(2.6)
```

</div>
<div class="card orange">

All the trigonometry functions take **radians**, not degrees.

</div>
</div>

<!--
After importing math, you still say math dot before the name of a function. For example, to compute the cosine of 2.6 radians, import math and then write result = math.cos(2.6).

Note that all the trigonometry functions take radians, not degrees. A full circle is 360 degrees or 2π radians. To use an angle measured in degrees, convert it first with math.radians.
-->

---
minutes: 2
---

# Archimedes approximated π with polygons inside a circle

<div class="cols wide-left center">
<div>

1. Start with a **unit circle**
2. Draw **polygons** inside the circle
3. Calculate their **perimeters**
4. More sides: the perimeters get closer to the circle's **circumference**

</div>
<div class="portrait">
  <img src="/archimedes.jpg" alt="Engraved portrait of Archimedes, an older man with a beard and receding hair, looking downward.">
  <p class="credit">Archimedes, engraving after Raphael. <a href="https://commons.wikimedia.org/wiki/File:Portrait_of_Archimedes_Wellcome_L0015721.jpg">Wellcome Collection</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></p>
</div>
</div>

<style>
.portrait { text-align: center; }
.portrait img { height: 280px; margin: 0 auto; border-radius: 8px; }
.portrait .credit { font-size: 18px; line-height: 1.25; color: var(--c-muted); margin: 6px 0 0; }
</style>

<!--
Archimedes' method: start with a unit circle, a circle whose radius is 1. Draw polygons inside the circle, with their corners on the circle. Calculate their perimeters. As the number of sides gets larger, the perimeters more closely approximate the circumference of the circle.

A unit circle has diameter 2, so its circumference is 2π. Half of a polygon's perimeter is therefore an approximation of π.

The picture is a 19th-century engraving of Archimedes after Raphael's fresco The School of Athens, from the Wellcome Collection, licensed CC BY 4.0.
-->

---
minutes: 3
---

# More sides bring the polygon closer to the circle

<PolygonPi />

<!--
This interactive shows Archimedes' method. The black circle is a unit circle, and the indigo polygon with n sides is drawn inside it, its corners on the circle. One slice, the triangle from the center to two neighboring corners, is shaded darker; there are n of these slices, like slices of a pizza.

The sides minus and sides plus buttons step through 3, 4, 5, 6, 8, 12, 16, 24, 48 and 96 sides; 96 is the number Archimedes himself used. The table shows the angle B at the center of each slice, which is 360 divided by n, and the value n times sin(B/2), which is half the perimeter of the inside polygon. With 6 sides it is exactly 3; with 8 it is 3.061467; with 96 it is 3.141032, only about 0.00056 below π. The inside polygon is always a little smaller than the circle, so this value is always a little below π.

The Show outside polygon button adds a dashed orange polygon drawn outside the circle, touching it at the middle of each side. Half its perimeter is n times tan(B/2), which is always a little above π. Their average is a better approximation than either one; that is the improved method later in this lecture. The sentence under the table states how far each value is from π.
-->

---
minutes: 3
---

# Each slice is two right triangles, so s/2 = sin(B/2)

<div class="cols center">
<div>
<svg viewBox="-10 0 340 300" class="slice" role="img" aria-label="One slice of the polygon: a triangle with its top corner at the center of the circle. The two sides from the center are radius 1. The angle at the center is B. The bottom side, s, is a side of the polygon. A dashed line from the center to the middle of s splits the triangle into two right triangles, each with angle B over 2 at the center and bottom side s over 2.">
  <polygon points="160,30 40,250 280,250" fill="#eef2ff" stroke="#3730a3" stroke-width="4" stroke-linejoin="round" />
  <line x1="160" y1="30" x2="160" y2="250" stroke="#3730a3" stroke-width="3" stroke-dasharray="8 6" />
  <rect x="160" y="232" width="18" height="18" fill="none" stroke="#3730a3" stroke-width="2" />
  <path d="M 140.8 65.2 A 40 40 0 0 0 179.2 65.2" fill="none" stroke="#c2410c" stroke-width="3" />
  <text x="152" y="100" text-anchor="end" class="t o">B</text>
  <text x="88" y="140" text-anchor="end" class="t">r = 1</text>
  <text x="232" y="140" text-anchor="start" class="t">r = 1</text>
  <text x="160" y="280" text-anchor="middle" class="t o">s</text>
  <text x="220" y="240" text-anchor="middle" class="t sm">s/2</text>
</svg>
</div>
<div>

- **n** triangles fit together like a pizza
- Angle $B = 360 / n$; side $s$ is opposite $B$
- Two right triangles, each with height $\tfrac{1}{2}s$
- Unit circle, $r = 1$, so $\tfrac{s}{2} = \sin\!\left(\tfrac{B}{2}\right)$

</div>
</div>

<div class="perim">

$$
\text{perimeter} = 2n \cdot \frac{s}{2} = 2n \cdot \sin\!\left(\frac{B}{2}\right)
\qquad
\pi \approx \text{perimeter} \div 2 = n \cdot \sin\!\left(\frac{B}{2}\right)
$$

</div>

<style>
.slice { width: 100%; max-width: 300px; }
.slice .t { font-size: 22px; font-weight: 600; fill: #0f172a; }
.slice .t.o { fill: #c2410c; }
.slice .t.sm { font-size: 20px; }
.perim { margin-top: -6px; font-size: 20px; }
</style>

<!--
The math behind Archimedes. An n-sided polygon inside a unit circle is made up of n triangles, fit together like a pizza. The diagram shows one of these triangles: its top corner is the center of the circle, its two long sides are radii of length 1, and its bottom side s is one side of the polygon.

Angle B, at the center, is 360 divided by n, because the n angles around the center add up to 360 degrees. Side s is opposite B. The dashed line from the center to the middle of s splits the triangle into two right triangles. Each has angle B/2 at the center and a bottom side of half s; the small square marks the right angle.

In a right triangle, the sine of an angle is the opposite side divided by the longest side. Because it is a unit circle, r = 1, so s/2 = sin(B/2).

The polygon has n sides, each made of two halves, so the perimeter is 2n times s/2, which is 2n times sin(B/2). The circumference of a unit circle is 2π, so π is approximately the perimeter divided by 2, which is n times sin(B/2). For example, with 96 sides, the perimeter is 6.282064 and half of it is 3.141032.

B is measured in degrees, so in Python it has to be converted with math.radians before calling math.sin.
-->

---
minutes: 2
---

# archimedes() turns the math into a function

- Take `sides`, the number of sides the polygon will have
- Each value of `sides` gives a different approximation to π
- Let's complete the function, using the math on the previous slide:

```python
def archimedes(sides):
```

<!--
We can write a function that takes different values for sides, the number of sides that the polygon will have. Each one gives us a different approximation to π. We complete the following function definition using the math on the previous slide; its header is def archimedes(sides).

One complete version, which follows the math step by step:

import math
def archimedes(sides):
    innerAngleB = 360.0 / sides
    halfAngleA = innerAngleB / 2
    oneHalfSideS = math.sin(math.radians(halfAngleA))
    sideS = oneHalfSideS * 2
    polygonPerimeter = sides * sideS
    pi = polygonPerimeter / 2
    return pi

The first line computes angle B. The second halves it. The third computes s/2 as the sine of half of B, after converting degrees to radians. The fourth doubles it to get the side s. The fifth multiplies by the number of sides to get the perimeter, and the sixth halves the perimeter to get the approximation of π, which the return statement gives back. archimedes(8) returns 3.0614674589207183 and archimedes(96) returns 3.1410319508905093.
-->

---
minutes: 2
---

# return ends a function and gives a value back to the caller

- Code inside a function executes **line by line**
- Functions can contain **loops**
- A function **stops** and jumps back to where it was called when it hits a `return`
- `return` holds the value **given back to the caller**

<!--
Like most code in Python, the code inside a function executes line by line. Of course, you are allowed to put loops inside functions. You can also put in return statements.

A function stops executing and jumps back to wherever it was called from when it hits a return. The return statement is where you put the value that will be given back to the caller. For example, if a line of code says approx = archimedes(8), the function runs, reaches its return statement, and the value it returns, about 3.06, is stored in approx.

drawSquare from last lecture had no return statement: it drew something but gave no value back.
-->

---
minutes: 2
---

# range() can take one, two or three parameters

| Code | What it means | Values |
| --- | --- | --- |
| `for i in range(100):` | 0 up to n − 1 (not n) | 0, 1, 2, …, 99 |
| `for i in range(10, 20):` | a up to b − 1 (not b) | 10, 11, …, 19 |
| `for i in range(10, 20, 5):` | a, almost up to b, in steps of size step | 10, 15 |

<div class="callout">range() produces the sequence of values that a variable will take on.</div>

<style>
td:first-child { white-space: nowrap; }
</style>

<!--
The range() function produces a sequence of values that a variable will take on.

With only a single parameter n, the sequence of numbers is 0, 1, 2, up to n minus 1, but not n; so range(100) gives 0 through 99. With two parameters, a and b, the sequence starts at a and goes up to b minus 1, but not b; range(10, 20) gives 10 through 19. With three parameters, a, b and step, the sequence starts at a and goes almost up to, but not including, b, taking steps of size step; range(10, 20, 5) gives 10 and 15, because the next value, 20, is not less than 20.
-->

---
minutes: 2
---

# A for loop shows the approximation improving as sides grow

- Put the function inside a for loop
- Use the three-parameter `range()`: start at 8, stop before 100, step 8

```python {all|1|2|all}
for sides in range(8, 100, 8):
    print(sides, archimedes(sides))
```

<!--
Since we have a function, we can put it inside a for loop to see how the approximation gets better with larger numbers of sides. We use the third kind of range statement, starting at 8, going up to but not including 100, and jumping in steps of 8 as well.

So sides takes the values 8, 16, 24 and so on up to 96, and each line of output shows the number of sides and the approximation. The first lines are 8 3.0614674589207183 and 16 3.121445152258052, and the last line is 96 3.1410319508905093. The approximation always stays below π and creeps closer as the number of sides grows.
-->

---
minutes: 2
---

# Averaging inside and outside polygons improves the approximation

- Archimedes' real method put a polygon **inside** and **outside** the circle
- The **average** of their perimeters should be better than either one alone
- Let's make an improved version:

```python
def betterArchimedes(sides):
```

<!--
Archimedes' real method is supposed to put a polygon inside and outside the circle. The inside polygon's perimeter is a little shorter than the circle's circumference and the outside polygon's is a little longer, so the average of their perimeters should be a better approximation of π than either one alone. We make an improved version of our function, with the header def betterArchimedes(sides).

One complete version:

import math
def betterArchimedes(sides):
    halfAngle = math.radians(360.0 / sides / 2)
    inside = sides * math.sin(halfAngle)
    outside = sides * math.tan(halfAngle)
    return (inside + outside) / 2

For the outside polygon, each half side is tan(B/2) instead of sin(B/2), because the radius now meets the middle of a side at a right angle. inside and outside are each half of a perimeter. With 8 sides, inside is 3.061467 and outside is 3.313708, so the function returns 3.187588; with 96 sides it returns 3.141873.
-->

---
minutes: 2
---

# The accumulator pattern builds a result one value at a time

<div class="cols center">
<div>

- A **design pattern** is a standard way to solve a problem that comes up a lot
- **Accumulator pattern:** iterate over values and accumulate their sum (or other aggregation)

</div>
<div>

Sum of 1 up to 10:

```python {all|1|2|3|4|all}
acc = 0
for x in range(1, 11):
    acc = acc + x
print(acc)
```

Output: `55`

</div>
</div>

<!--
A design pattern is a problem-solving technique in coding in which there is a standard way of doing something that is used a lot.

The accumulator pattern produces a result by iterating over a sequence of values and accumulating their sum, or another aggregation such as a product, along the way.

The example finds the sum of the numbers from 1 up to 10; each click highlights the next line. Line 1: the accumulator acc starts at 0. Line 2: the for loop uses range(1, 11), so x takes the values 1 through 10. Line 3: each time through the loop, the body adds x to acc. Line 4: after the loop, print(acc) shows 55, which is 1 + 2 + 3 + ... + 10.
-->

---
minutes: 2
---

# Leibniz's series adds and subtracts fractions to reach π

<div class="pcols">
<div>

- Leibniz invented calculus at the same time as Newton

$$
\frac{\pi}{4} = \frac{1}{1} - \frac{1}{3} + \frac{1}{5} - \frac{1}{7} + \frac{1}{9} - \cdots
$$

$$
\pi = \frac{4}{1} - \frac{4}{3} + \frac{4}{5} - \frac{4}{7} + \frac{4}{9} - \cdots
$$

How can we do this in Python? We need:

- an **accumulator pattern**
- a denominator that **increases by 2** (always odd)
- a way to **subtract every other term**

</div>
<div class="portrait">
  <img src="/leibniz.jpg" alt="Painted portrait of Gottfried Wilhelm Leibniz wearing a long dark curly wig and a brown robe.">
  <p class="credit">Leibniz, C. B. Francke, c. 1695. <a href="https://commons.wikimedia.org/wiki/File:Christoph_Bernhard_Francke_-_Bildnis_des_Philosophen_Leibniz_(ca._1695).jpg">Wikimedia Commons</a>, public domain</p>
</div>
</div>

<style>
.portrait { text-align: center; }
.portrait img { height: 210px; margin: 0 auto; border-radius: 8px; }
.pcols .katex-display { margin: 2px 0 !important; }
.pcols ul { margin-top: 4px; margin-bottom: 4px; }
.pcols p { margin: 6px 0; }
.pcols { display: grid; grid-template-columns: minmax(0, 1fr) 240px; gap: 24px; align-items: center; }
.portrait .credit { font-size: 18px; line-height: 1.25; color: var(--c-muted); margin: 6px 0 0; }
</style>

<!--
Gottfried Wilhelm von Leibniz invented calculus at the same time as Newton. He created an approximation for π: π/4 equals 1/1 minus 1/3 plus 1/5 minus 1/7 plus 1/9, and so on forever. Multiplying both sides by 4 gives π = 4/1 − 4/3 + 4/5 − 4/7 + 4/9 − ...

How can we do this in Python? We need an accumulator pattern. We also need a variable for the denominator that increases by 2 every time, so that it is always odd. We also need a way to subtract every other term.

One complete version:

def leibniz(terms):
    acc = 0
    num = 4
    den = 1
    for aTerm in range(terms):
        nextTerm = num / den * (-1) ** aTerm
        acc = acc + nextTerm
        den = den + 2
    return acc

(-1) ** aTerm is 1 when aTerm is even and −1 when it is odd, which subtracts every other term. leibniz(10) returns 3.0418396189294024 and leibniz(1000) returns 3.140592653839794: the series gets closer to π, but slowly.

The portrait is by Christoph Bernhard Francke, painted around 1695, and is in the public domain (Wikimedia Commons).
-->

---
minutes: 1
---

# John Wallis found π in an endless product

<div class="pcols">
<div>

- 17th-century British mathematician
- Believed to have come up with the **∞** symbol for infinity
- He also found an approximation for π:

$$
\frac{\pi}{2} = \frac{2}{1} \cdot \frac{2}{3} \cdot \frac{4}{3} \cdot \frac{4}{5} \cdot \frac{6}{5} \cdot \frac{6}{7} \cdot \frac{8}{7} \cdots
$$

</div>
<div class="portrait">
  <img src="/wallis.jpg" alt="Engraved portrait of John Wallis in an oval frame, wearing a skullcap and a dark gown with white collar bands.">
  <p class="credit">Wallis, engraving by D. Loggan, 1678. <a href="https://commons.wikimedia.org/wiki/File:John_Wallis._Line_engraving_by_D._Loggan,_1678,_after_himsel_Wellcome_V0006130.jpg">Wellcome Collection</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></p>
</div>
</div>

<style>
.portrait { text-align: center; }
.portrait img { height: 250px; margin: 0 auto; border-radius: 8px; }
.pcols { display: grid; grid-template-columns: minmax(0, 1fr) 240px; gap: 24px; align-items: center; }
.portrait .credit { font-size: 18px; line-height: 1.25; color: var(--c-muted); margin: 6px 0 0; }
</style>

<!--
John Wallis was a 17th-century British mathematician who is believed to have come up with the ∞ symbol for infinity. Of course, he also found an approximation for π: π/2 equals 2/1 times 2/3 times 4/3 times 4/5 times 6/5 times 6/7 times 8/7, and so on forever.

The portrait is a line engraving by David Loggan from 1678, from the Wellcome Collection, licensed CC BY 4.0.
-->

---
minutes: 2
---

# Wallis's product uses the accumulator pattern with multiplication

$$
\frac{\pi}{2} = \frac{2}{1} \cdot \frac{2}{3} \cdot \frac{4}{3} \cdot \frac{4}{5} \cdot \frac{6}{5} \cdot \frac{6}{7} \cdot \frac{8}{7} \cdots
$$

<div class="cols">
<div class="card blue">

- Accumulator pattern, but **multiplying**
- Summing: start with **0**
- Multiplying: start with **1**

</div>
<div class="card orange">

- Numerator and denominator are each used **twice in a row** before increasing by 2
- They change on **opposite turns**!

</div>
</div>

<!--
As with Leibniz, we use the accumulator pattern. Although the accumulator pattern often adds things up, here we multiply as we go. When summing, we start with 0, because adding 0 changes nothing. When multiplying, we start with 1, because multiplying by 1 changes nothing.

Note that both the numerator and the denominator are used twice in a row before increasing by two, but they change on opposite turns. The numerators go 2, 2, 4, 4, 6, 6, 8; the denominators go 1, 3, 3, 5, 5, 7, 7.

One complete version, which multiplies in one pair of fractions each time through the loop:

def wallis(pairs):
    acc = 1
    num = 2
    for aPair in range(pairs):
        leftTerm = num / (num - 1)
        rightTerm = num / (num + 1)
        acc = acc * leftTerm * rightTerm
        num = num + 2
    return acc * 2

The product approximates π/2, so the function returns acc times 2. wallis(10) returns 3.0677038066434985 and wallis(1000) returns 3.1408077460303945.
-->

---
minutes: 3
---

# Each new term moves the approximation closer to π

<SeriesPi />

<!--
This interactive runs the accumulator pattern on both series, one term at a time. The two buttons at the top choose the series: Leibniz, which adds, or Wallis, which multiplies. Choosing a series starts it over.

Add 1 term, Add 10 and Add 100 add that many terms. The box named acc shows the accumulator: for Leibniz it starts at 0 and the approximation is acc itself; for Wallis it starts at 1, acc approximates π/2, and the approximation is 2 times acc. The latest terms are listed, such as + 4/5 or × 4/3.

The number line below runs from 2.4 to 4.2 with π marked by a dark line. The orange triangle is the current approximation and the light circles are the previous ones. Leibniz's values jump from one side of π to the other, 4, then 2.67, then 3.47, closing in slowly: after 100 terms the approximation is 3.131593. Wallis's values also alternate above and below π while closing in: after 20 terms it is 3.067704. The sentence under the line states how far the current approximation is from π.
-->

---
minutes: 1
---

# Next time: a Monte Carlo approximation of π

<div class="cols">
<div class="card blue">

### Next time

- Simulation and random numbers
- A Monte Carlo approximation of π
- Boolean variables and selection statements

</div>
<div class="card orange">

### Reminders

- Keep reading Chapter 2 of the textbook

</div>
</div>

<Credit />

<!--
Next time: simulation and random numbers. We will do a Monte Carlo approximation of π, and we will also talk about Boolean variables and selection statements. Reminder: keep reading Chapter 2 of the textbook.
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
