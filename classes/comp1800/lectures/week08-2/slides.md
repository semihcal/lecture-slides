---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1800 – Function Variables
info: |
  A variable can hold a function, not just a value. We use that to write one
  process() function that can add, multiply or find the largest value, meet
  lambda functions, and build a pixel mapper that applies any change to every
  pixel of an image.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1800</div>

# A variable can hold a <span class="hl">function</span>

<p class="cover-course">Computing in Python</p>

<div class="cover-topics">
  <span>Function variables</span>
  <span>process()</span>
  <span>lambda</span>
  <span>pixelMapper()</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 300">
    <g style="font-family: var(--slidev-font-mono, monospace); font-size: 22px">
      <rect x="6" y="40" width="110" height="50" rx="8" fill="#eef2ff" stroke="#3730a3" stroke-width="3" />
      <text x="61" y="73" text-anchor="middle" fill="#3730a3" font-weight="700">action</text>
      <line x1="116" y1="65" x2="152" y2="65" stroke="#475569" stroke-width="3" />
      <polygon points="152,57 166,65 152,73" fill="#475569" />
      <rect x="166" y="40" width="148" height="50" rx="8" fill="#fff7ed" stroke="#c2410c" stroke-width="3" />
      <text x="240" y="73" text-anchor="middle" fill="#c2410c" font-weight="700">math.sqrt</text>
      <text x="160" y="160" text-anchor="middle" fill="#1e293b">action(16)</text>
      <text x="160" y="196" text-anchor="middle" fill="#475569">→</text>
      <text x="160" y="232" text-anchor="middle" fill="#047857" font-weight="700">4.0</text>
    </g>
  </svg>
</div>
</div>

<!--
This lecture is about function variables: storing a function, not a value, in a variable. It shows how that lets one function, process(), add up, multiply or find the largest value in a list, depending on the function it is given; introduces lambda, a way to write a small function in one line; and applies the same idea to images with a pixel mapper, which applies any change to every pixel of a picture.

The drawing on the right shows a variable called action, drawn as an indigo box, with an arrow to an orange box holding the function math.sqrt. Under it, action(16) is followed by an arrow and the result 4.0: calling action calls the function it holds.

CS2023 mapping (indicative, introductory coverage): Software Development Fundamentals (SDF) for functions as parameters and code reuse; Foundations of Programming Languages (FPL) for functions as values, higher-order functions and anonymous functions (lambda); Graphics and Interactive Techniques (GIT) for pixel-by-pixel image transformations.

See also: last lectures on namespaces and on the Pixel and Image classes; next lecture on cryptanalysis.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# Function Variables

Storing an action, not just a value.

<!--
The first part is about storing functions in variables and passing them to other functions.
-->

---
minutes: 1
---

# Any of the types we have seen can be held in a variable

- What Python types have we talked about so far?
  - Integers
  - Floating-point values (decimals)
  - Strings
  - Booleans
  - Lists
  - Dictionaries
- Any of these types can be held in a **variable**

<!--
Types. The Python types covered so far are integers, floating-point values (decimals), strings, Booleans, lists and dictionaries. Any of these types can be held in a variable: count = 3, price = 2.5, name = 'Ada', done = True, numbers = [3, 4, 9] and ages = {'Ada': 36} all store a value in a variable.
-->

---
minutes: 2
---

# A function's name without parentheses can go in a variable

- What if what we wanted to store wasn't a value but was an **action** instead?
- We can store **functions** into variables
- All you have to do is use the name of the function **without the parentheses**

```python {all|1|2|3|4|all}
import math
action = math.sqrt  # no parentheses, just the name
print(math.sqrt(5))  # prints square root of 5
print(action(5))  # also prints square root of 5
```

<!--
Putting a function in a variable. What if what we wanted to store wasn't a value but was an action instead? We can store functions into variables. All you have to do is use the name of the function without the parentheses.

Line 1 imports the math module. Line 2 stores the function math.sqrt itself in the variable action; with no parentheses, nothing is called yet. Line 3 calls math.sqrt(5) and prints 2.23606797749979. Line 4 calls action(5): action holds the same function, so it also prints 2.23606797749979. In Python a function is a value like any other, so a variable can refer to it, and putting parentheses after the variable calls it. Printing action itself, with no parentheses, shows <built-in function sqrt>.
-->

---
minutes: 3
---

# Try it: call whichever function the variable holds

<FunctionVariable />

<!--
This interactive stores a function in the variable action and calls it. The first row picks the function: math.sqrt, round or int. The second row picks the argument x: 5, -3.7 or 16. The program and its output, from Python 3.13, are shown underneath.

With action = math.sqrt, action(16) is 4.0 and action(5) is 2.23606797749979, but action(-3.7) gives ValueError: math domain error, because math.sqrt() has no answer for a negative number. With action = round, action(-3.7) is -4, the nearest whole number; with action = int, it is -3, because int() drops the fraction. The same line, print(action(x)), does three different things, depending only on the function stored in action.

The orange button puts parentheses after the name, the common mistake: action = math.sqrt(16) calls the function right away and stores its answer, the number 4.0, in action. Then action(16) tries to call a number, and Python 3.13 gives TypeError: 'float' object is not callable, or 'int' object is not callable for round and int.
-->

---
minutes: 1
---

# Function variables let us reuse the code we already have

- One of the goals of computer science is **reusing code** that we already have
- Maybe we've written code that processes everything in a list
- But we can customize how we process it
- For example, recall the function that adds up everything in a list

<!--
Why would we want to do that? One of the goals of computer science is reusing code that we already have. Maybe we've written code that processes everything in a list, but we can customize how we process it. For example, recall the function that adds up everything in a list, from the statistics lecture.
-->

---
minutes: 2
---

# total() adds up everything in a list

- This function will sum everything in a list

```python {all|1|2|3|4|5|all}
def total(values):
    result = 0
    for value in values:
        result = result + value
    return result
```

<!--
Summing everything in a list. This function sums everything in a list. Line 1 defines total() with one parameter, values. Line 2 starts result at 0. Line 3 loops over every value in the list, and line 4 adds each one to result. Line 5 returns the sum. For the list [3, 4, 9, 2, 1, 7], result goes 0, 3, 7, 16, 18, 19, 26, and total() returns 26. This is the accumulator pattern from earlier lectures.
-->

---
minutes: 2
---

# product() multiplies everything, with two small differences

- This function multiplies everything in a list
- There are two differences from the previous slide:
  - The starting value of `result` is **1** here instead of 0
  - We **multiply** instead of add each value

```python {all|1|2|3|4|5|all}
def product(values):
    result = 1
    for value in values:
        result = result * value
    return result
```

<!--
But what if I don't want to add them? This function multiplies everything in a list. There are two differences from the previous slide: the starting value of result is 1 here instead of 0, and we multiply instead of add each value. The starting value is 1 because multiplying by 1 changes nothing, just as adding 0 changes nothing; starting at 0 would make every product 0. For [3, 4, 9, 2, 1, 7], result goes 1, 3, 12, 108, 216, 216, 1512, and product() returns 1512. Everything else in the two functions is identical.
-->

---
minutes: 2
---

# process() takes the action and the starting value as parameters

- This function will apply **any function** (called `action`) to everything in the list, with a given starting value

```python {all|1|2|3|4|5|all}
def process(values, action, starting):
    result = starting
    for value in values:
        result = action(result, value)
    return result
```

<!--
We can make a function that does anything. This function applies any function, called action, to everything in the list, with a given starting value. It is total() and product() with the two differences turned into parameters.

Line 1 defines process() with three parameters: the list, a function action, and the starting value. Line 2 starts result at the starting value instead of a fixed 0 or 1. Line 3 loops over every value, and line 4 calls action with the result so far and the current value, and stores what it returns as the new result. Line 5 returns the final result. action must be a function that takes two values and returns one.
-->

---
minutes: 2
---

# add() and multiply() are actions we can give to process()

- These functions are functions we can use with `process()`
- One adds two numbers, and the other multiplies them

```python {all|1|2|3|4|5|all}
def add(a, b):
    return a + b

def multiply(a, b):
    return a * b
```

<!--
Let's make a few actions. These functions are functions we can use with process(): each takes two values and returns one. add() returns a + b, the sum of its two arguments, and multiply() returns a * b, their product.
-->

---
minutes: 2
---

# process() can add, multiply or find the largest

- Now we can call `process()` with the actions we defined
- We can even use a built-in function like `max()`

```python {all|1|2|3|4|all}
numbers = [3, 4, 9, 2, 1, 7]
total = process(numbers, add, 0)  # starts at 0
product = process(numbers, multiply, 1)  # starts at 1
largest = process(numbers, max, numbers[0])
```

<!--
Using our actions. Now we can call process() with the actions we defined, and we can even use a built-in function like max().

Line 1 makes the list. Line 2 passes add, the function's name without parentheses, and the starting value 0, so process() adds everything: total is 26. Line 3 passes multiply and 1, so product is 1512. Line 4 passes the builtin max(), which also takes two values and returns the larger, and starts at the first number in the list: result goes 3, 4, 9, 9, 9, 9, so largest is 9. One loop, written once, does three different jobs.

These variables reuse the names total and product. That replaces the two functions from the earlier slides with numbers, in the same namespace, which is fine here because only process() is used afterwards.
-->

---
minutes: 2
---

# lambda writes a small function in one line, without def

- A **lambda** is a function with no name, written as an expression
- `lambda a, b: a + b` does the same as `add()`
- The part after the colon is returned automatically: no `return`

<div class="cols">
<div>

```python {all|1|2|all}
def add(a, b):
    return a + b
```

</div>
<div>

```python
lambda a, b: a + b
```

</div>
</div>

```python {all|1|2|3|all}
add2 = lambda a, b: a + b
print(add2(3, 4))  # prints 7
print((lambda a, b: a * b)(3, 4))  # prints 12
```

<style>
li { font-size: 21px; margin-top: 1px !important; margin-bottom: 1px !important; }
</style>

<!--
lambda. A lambda is a function with no name, written as an expression. lambda a, b: a + b does the same as add(): it takes a and b and returns a + b. The part after the colon is returned automatically, so there is no return. A lambda can only hold one expression, so anything longer still needs def.

The top two code blocks show the same function both ways: on the left, add() written with def over two lines; on the right, the one-line lambda. In the bottom block, line 1 stores a lambda in the variable add2, which makes it work like a function called add2; line 2 calls it and prints 7. Line 3 makes a lambda that multiplies and calls it straight away with 3 and 4, printing 12. Printing a lambda itself shows something like <function <lambda> at 0x...>, a function whose name is <lambda>.
-->

---
minutes: 2
---

# A lambda can be passed straight to process()

- No need to write `add()` and `multiply()` first: write the action **where it is used**

```python {all|1|2|3|all}
numbers = [3, 4, 9, 2, 1, 7]
total = process(numbers, lambda a, b: a + b, 0)  # 26
product = process(numbers, lambda a, b: a * b, 1)  # 1512
```

- Good for short actions used once; a function used in many places deserves a name and `def`

<!--
Using a lambda with process(). There is no need to write add() and multiply() first: the action can be written where it is used. Line 1 makes the list. Line 2 passes a lambda that adds its two arguments, with the starting value 0, so total is 26, the same as with add. Line 3 passes a lambda that multiplies, with 1, so product is 1512. Each lambda is created, passed to process() as its action parameter, and called once for every value in the list.

Lambdas are good for short actions used once. A function used in many places, or one that needs more than one expression, deserves a name and def, so it can be read, tested and reused.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# Applications in Image Processing

One loop over every pixel, with the change passed in as a function.

<!--
The second part applies function variables to images: one function visits every pixel, and the change to make is passed in as a function.
-->

---
minutes: 2
---

# Reminder: Pixel(r, g, b) makes a color, and getRed() reads it back

- To create a custom color:
  - Create colors using `Pixel` to specify RGB values
- Get individual values using:
  - `getRed()`
  - `getGreen()`
  - `getBlue()`

```python {all|1|2|all}
color = Pixel(255, 165, 0)  # orange
green = color.getGreen()
```

<!--
To use Pixel. To create a custom color, create it using Pixel to specify the red, green and blue values. Get individual values using the methods getRed(), getGreen() and getBlue().

Line 1 makes a new Pixel object for orange, red 255, green 165 and blue 0, and stores it in color. Line 2 calls color.getGreen(), which returns the green value, 165, and stores it in green.
-->

---
minutes: 2
---

# Reminder: Image methods load, measure, read, change and save pictures

<table class="meth"><thead>
  <tr><th>Method</th><th>Use</th></tr>
</thead><tbody>
  <tr><td><code>FileImage(file)</code></td><td>Creates an Image object from a file name</td></tr>
  <tr><td><code>EmptyImage(width, height)</code></td><td>Creates a blank Image of size width by height</td></tr>
  <tr><td><code>getWidth()</code></td><td>Return the width of the image</td></tr>
  <tr><td><code>getHeight()</code></td><td>Return the height of the image</td></tr>
  <tr><td><code>getPixel(x, y)</code></td><td>Return the Pixel which is the color at (x, y)</td></tr>
  <tr><td><code>setPixel(x, y, pixel)</code></td><td>Set the Pixel object at (x, y) to pixel</td></tr>
  <tr><td><code>save(file)</code></td><td>Save the Image to the file with the given file name</td></tr>
</tbody></table>

<style>
.meth { border-collapse: collapse; font-size: 20px; }
.meth th { text-align: left; padding: 3px 14px 3px 0; color: var(--c-accent, #3730a3); border-bottom: 2px solid var(--c-accent, #3730a3); }
.meth td { padding: 3px 14px 3px 0; border-bottom: 1px solid #e2e8f0; }
.meth td:first-child { white-space: nowrap; }
</style>

<!--
Image methods. The table lists the method and its use. FileImage(file) creates an Image object from a file name, and EmptyImage(width, height) creates a blank Image of size width by height; strictly, these two create new Image objects rather than being called on one. getWidth() returns the width of the image, and getHeight() returns its height, both in pixels. getPixel(x, y) returns the Pixel which is the color at (x, y), and setPixel(x, y, pixel) sets the Pixel object at (x, y) to pixel. save(file) saves the Image to the file with the given file name.

Image coordinates start at the top left: (0, 0) is the top-left pixel, x grows to the right, and y grows downward, unlike the y axis in mathematics or in turtle graphics. The bottom-right pixel is at (width − 1, height − 1).
-->

---
minutes: 2
---

# A pixel mapper visits every pixel and transforms it with a function

- The book observes that many operations need to visit every column and row of an image and **transform** the pixels in that location
- To generalize this process, we can make a **pixel mapper** function that takes a function parameter that says how each pixel should be transformed
- This function will:
  - Get the width and height of the current image
  - Make a new image that's the same size
  - Visit every column of the old image
    - Visit every row in that column
      - Put a new pixel into the new image by transforming the old pixel
  - Return the new image

<style>
li { font-size: 20px; margin-top: 0 !important; margin-bottom: 0 !important; }
</style>

<!--
Pixel mapper. The book observes that many operations, such as the photo negative from last week, need to visit every column and row of an image and transform the pixels in that location. To generalize this process, we can make a pixel mapper function that takes a function parameter that says how each pixel should be transformed, just as process() takes an action.

The function will get the width and height of the current image; make a new image that's the same size; visit every column of the old image, and every row in that column, putting a new pixel into the new image by transforming the old pixel; and finally return the new image. The original image is left unchanged.
-->

---
minutes: 3
---

# pixelMapper() calls transform() on every pixel

```python {all|1|2-3|4|5-6|7|8|9|10|all}
def pixelMapper(image, transform):
    width = image.getWidth()
    height = image.getHeight()
    newImage = EmptyImage(width, height)
    for x in range(image.getWidth()):
        for y in range(image.getHeight()):
            pixel = image.getPixel(x, y)
            newPixel = transform(pixel)
            newImage.setPixel(x, y, newPixel)
    return newImage
```

<!--
Pixel mapper function. Line 1 defines pixelMapper() with two parameters: the image to change and transform, a function that takes one Pixel and returns a new Pixel. Lines 2 and 3 get the width and height of the image. Line 4 makes a new, blank image of the same size. Lines 5 and 6 are the nested loops over every column x and every row y. Line 7 gets the old pixel at (x, y). Line 8 calls the function stored in transform on it, and line 9 puts the pixel it returns into the new image at the same place. Line 10 returns the new image.

The loops could also use range(width) and range(height), the values found in lines 2 and 3; both give the same result. The variable image here is a parameter of pixelMapper(), not the image module: from image import * adds the names inside the module, such as Pixel and EmptyImage, but not the name image itself, so image is free to use as a variable.
-->

---
minutes: 2
---

# negative() transforms one pixel into its photo negative

- In order to use the pixel mapper, we have to write function that will transform pixel values
- Here's one that makes the photo negative of a pixel:

```python {all|1|2|3|4|5|all}
def negative(pixel):
    red = pixel.getRed()
    green = pixel.getGreen()
    blue = pixel.getBlue()
    return Pixel(255 - red, 255 - green, 255 - blue)
```

<!--
Using the pixel mapper. In order to use the pixel mapper, we have to write a function that will transform pixel values. Here's one that makes the photo negative of a pixel. Line 1 defines negative() with one parameter, a Pixel. Lines 2 to 4 get its red, green and blue values. Line 5 returns a new Pixel with 255 minus each value. For example, the orange Pixel(224, 123, 31) becomes Pixel(31, 132, 224), a blue. Unlike last week's negative code, this function knows nothing about images or loops: it changes one pixel, and pixelMapper() does the rest.
-->

---
minutes: 1
---

# pixelMapper(image, negative) makes the negative of a whole image

- Once we have both the `pixelMapper()` and `negative()` functions, we can use them together to create a negative version of any image

```python
newImage = pixelMapper(image, negative)
```

<!--
Making a negative image. Once we have both the pixelMapper() and negative() functions, we can use them together to create a negative version of any image. negative is passed without parentheses: pixelMapper() receives the function itself and calls it once for every pixel. newImage holds the negative picture, and image is unchanged.
-->

---
minutes: 2
---

# brighten() doubles each value, but never past 255

- Let's write a function we can use with `pixelMapper()` that will multiply the red, green, and blue values of a pixel by a factor of **two**
- If the value gets larger than 255, limit it to 255

```python
def brighten(pixel):
```

<!--
Brightening. The task is a function for pixelMapper() that multiplies the red, green and blue values of a pixel by a factor of two, limiting any value larger than 255 to 255, the largest value a Pixel allows.

One solution:

def brighten(pixel):
    red = min(pixel.getRed() * 2, 255)
    green = min(pixel.getGreen() * 2, 255)
    blue = min(pixel.getBlue() * 2, 255)
    return Pixel(red, green, blue)

min() returns the smaller of its two arguments, so a doubled value above 255 is replaced by 255, and a smaller one is kept. An if statement on each value works too. For example, the orange Pixel(224, 123, 31) becomes Pixel(255, 246, 62).
-->

---
minutes: 2
---

# grayscale() replaces a pixel with its luminance gray

- Let's write a function we can use with `pixelMapper()` that will create a **grayscale** version of a pixel
- Remember that a color is grayscale if its red, green, and blue values are all the same
- We can find out what that value as follows:
  - $value = .3 \cdot red + .59 \cdot green + .11 \cdot blue$
- Then, the final color is $(value, value, value)$

```python
def grayscale(pixel):
```

<!--
Grayscale. The task is a function for pixelMapper() that creates a grayscale version of a pixel. A color is grayscale if its red, green and blue values are all the same. That value is found with the luminance formula from last week, value = .3 · red + .59 · green + .11 · blue, and then the final color is (value, value, value).

One solution:

def grayscale(pixel):
    value = int(.3 * pixel.getRed() + .59 * pixel.getGreen() + .11 * pixel.getBlue())
    return Pixel(value, value, value)

int() is needed because the formula gives a decimal number and a Pixel needs whole numbers. For example, the orange Pixel(224, 123, 31) becomes Pixel(143, 143, 143).
-->

---
minutes: 2
---

# wacky() swaps the red, green and blue values around

- Colors will look strange if the red, green, and blue components get swapped around
- Let's write a function that will make:
  - The new red the old green
  - The new green the old blue
  - The new blue the old red

```python
def wacky(pixel):
```

<!--
Wacky colors. Colors will look strange if the red, green and blue components get swapped around. The task is a function that makes the new red the old green, the new green the old blue, and the new blue the old red.

One solution:

def wacky(pixel):
    return Pixel(pixel.getGreen(), pixel.getBlue(), pixel.getRed())

The order of the arguments to Pixel() does the swapping. For example, the orange Pixel(224, 123, 31) becomes Pixel(123, 31, 224), a purple.
-->

---
minutes: 1.5
---

# Applying the three transforms one after another

- With our functions written, we can apply all three of them individually to make an image that is negative, brightened, and then with wacky colors

```python {all|1|2|3|all}
image = pixelMapper(image, negative)
image = pixelMapper(image, brighten)
image = pixelMapper(image, wacky)
```

<!--
Applying our changes. With our functions written, we can apply all three of them individually to make an image that is negative, brightened, and then with wacky colors. Each line passes the current image to pixelMapper() with one transform and stores the new image back in image, so the next line starts from the result of the previous one. For the orange pixel, (224, 123, 31) becomes (31, 132, 224) after negative, (62, 255, 255) after brighten, and (255, 255, 62) after wacky.

The variable name must be spelled the same on every line: Python names are case sensitive, so Image and image would be two different variables. Using image as a variable is fine with from image import *, which adds the names inside the module but not the name image; after import image, it would replace the module's name.
-->

---
minutes: 3
---

# Try it: apply transforms with the pixel mapper

<PixelMapperDemo />

<!--
This interactive runs pixelMapper() on a small picture, 12 pixels wide and 12 high: a blocky character with orange hair, green eyes and a red shirt on a light blue background. The buttons apply negative, brighten, grayscale or wacky to every pixel, using the same formulas as the Python functions in the slides. Each button press adds a line image = pixelMapper(image, name) to the code list, so transforms chain like on the previous slide, up to four; Reset starts again. The left picture is the original image and the right one the result.

Clicking a pixel in either picture follows it through every step, with a color sample and its red, green and blue values. For an orange hair pixel, negative, brighten and wacky give (31, 132, 224), (62, 255, 255) and (255, 255, 62), matching the previous slide. Grayscale makes every pixel a shade of gray, and applying grayscale and then wacky changes nothing more, because swapping three equal values leaves them equal. Applying negative twice gives back the original picture.
-->

---
minutes: 2
---

# A lambda can be the transform too

- A transform that is used once can be written as a `lambda` right in the call

```python {all|1|2|all}
noRed = pixelMapper(image,
    lambda pixel: Pixel(0, pixel.getGreen(), pixel.getBlue()))
```

- The lambda takes one pixel and returns a new Pixel with its red set to **0**, keeping green and blue

<!--
A lambda as the transform. A transform that is used once can be written as a lambda right in the call. The code is one statement, split over two lines because it is long. The lambda takes one parameter, pixel, and returns a new Pixel with the red value set to 0 and the old green and blue values kept. pixelMapper() calls it for every pixel, exactly as it calls a function written with def. The result, noRed, is the picture with all red removed: the orange Pixel(224, 123, 31) becomes Pixel(0, 123, 31), a dark green.

A lambda can only hold one expression, so transforms that need several steps, such as brighten(), are still written with def.
-->

---
minutes: 1
---

# A pixel mapper changes one pixel at a time, nothing more

- As powerful as this technique is, it can only change a **single pixel** at a time
- It can't change the **size or shape** of the image, since it depends on the new image being the same size as the old one
- It has **no memory** of past pixels and can't predict future ones

<!--
Limitations. As powerful as this technique is, it can only change a single pixel at a time. It can't change the size or shape of the image, since it depends on the new image being the same size as the old one: so no cropping, scaling or rotating. It has no memory of past pixels and can't predict future ones: the transform sees one pixel and nothing around it. That rules out the horizontal mirror from last week, where each pixel moves to a different place, and blurring, where each new pixel depends on its neighbors.
-->

---
minutes: 1
---

# Next time: cryptanalysis

<div class="cols">
<div class="card blue">

### Next time

- Cryptanalysis

</div>
<div class="card orange">

### Reminders

- Read 8.2 and 8.3

</div>
</div>

<Credit />

<!--
Upcoming. Next time covers cryptanalysis: breaking ciphers like the ones from earlier lectures, without knowing the key.

Reminder: read sections 8.2 and 8.3 of the textbook.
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
