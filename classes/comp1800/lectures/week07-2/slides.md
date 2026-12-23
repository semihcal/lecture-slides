---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1800 – Color and Images
info: |
  We finish reading JSON data from the Internet, then look at how computers
  represent color with red, green and blue. We meet the Pixel and Image
  classes and use nested loops to make a photo negative and a mirror image.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1800</div>

# A picture is a grid of <span class="hl">RGB pixels</span>

<p class="cover-course">Computing in Python</p>

<div class="cover-topics">
  <span>RGB and CMYK</span>
  <span>Pixel</span>
  <span>Image</span>
  <span>Nested loops</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <g>
      <rect x="20.00" y="20.00" width="35.30" height="35.30" fill="rgb(135,206,235)" />
      <rect x="55.00" y="20.00" width="35.30" height="35.30" fill="rgb(135,206,235)" />
      <rect x="90.00" y="20.00" width="35.30" height="35.30" fill="rgb(135,206,235)" />
      <rect x="125.00" y="20.00" width="35.30" height="35.30" fill="rgb(135,206,235)" />
      <rect x="160.00" y="20.00" width="35.30" height="35.30" fill="rgb(135,206,235)" />
      <rect x="195.00" y="20.00" width="35.30" height="35.30" fill="rgb(135,206,235)" />
      <rect x="230.00" y="20.00" width="35.30" height="35.30" fill="rgb(135,206,235)" />
      <rect x="265.00" y="20.00" width="35.30" height="35.30" fill="rgb(135,206,235)" />
      <rect x="20.00" y="55.00" width="35.30" height="35.30" fill="rgb(135,206,235)" />
      <rect x="55.00" y="55.00" width="35.30" height="35.30" fill="rgb(135,206,235)" />
      <rect x="90.00" y="55.00" width="35.30" height="35.30" fill="rgb(255,200,0)" />
      <rect x="125.00" y="55.00" width="35.30" height="35.30" fill="rgb(135,206,235)" />
      <rect x="160.00" y="55.00" width="35.30" height="35.30" fill="rgb(135,206,235)" />
      <rect x="195.00" y="55.00" width="35.30" height="35.30" fill="rgb(135,206,235)" />
      <rect x="230.00" y="55.00" width="35.30" height="35.30" fill="rgb(135,206,235)" />
      <rect x="265.00" y="55.00" width="35.30" height="35.30" fill="rgb(135,206,235)" />
      <rect x="20.00" y="90.00" width="35.30" height="35.30" fill="rgb(135,206,235)" />
      <rect x="55.00" y="90.00" width="35.30" height="35.30" fill="rgb(255,200,0)" />
      <rect x="90.00" y="90.00" width="35.30" height="35.30" fill="rgb(255,200,0)" />
      <rect x="125.00" y="90.00" width="35.30" height="35.30" fill="rgb(255,200,0)" />
      <rect x="160.00" y="90.00" width="35.30" height="35.30" fill="rgb(135,206,235)" />
      <rect x="195.00" y="90.00" width="35.30" height="35.30" fill="rgb(135,206,235)" />
      <rect x="230.00" y="90.00" width="35.30" height="35.30" fill="rgb(135,206,235)" />
      <rect x="265.00" y="90.00" width="35.30" height="35.30" fill="rgb(135,206,235)" />
      <rect x="20.00" y="125.00" width="35.30" height="35.30" fill="rgb(135,206,235)" />
      <rect x="55.00" y="125.00" width="35.30" height="35.30" fill="rgb(255,200,0)" />
      <rect x="90.00" y="125.00" width="35.30" height="35.30" fill="rgb(255,200,0)" />
      <rect x="125.00" y="125.00" width="35.30" height="35.30" fill="rgb(255,200,0)" />
      <rect x="160.00" y="125.00" width="35.30" height="35.30" fill="rgb(135,206,235)" />
      <rect x="195.00" y="125.00" width="35.30" height="35.30" fill="rgb(135,206,235)" />
      <rect x="230.00" y="125.00" width="35.30" height="35.30" fill="rgb(135,206,235)" />
      <rect x="265.00" y="125.00" width="35.30" height="35.30" fill="rgb(135,206,235)" />
      <rect x="20.00" y="160.00" width="35.30" height="35.30" fill="rgb(135,206,235)" />
      <rect x="55.00" y="160.00" width="35.30" height="35.30" fill="rgb(135,206,235)" />
      <rect x="90.00" y="160.00" width="35.30" height="35.30" fill="rgb(135,206,235)" />
      <rect x="125.00" y="160.00" width="35.30" height="35.30" fill="rgb(135,206,235)" />
      <rect x="160.00" y="160.00" width="35.30" height="35.30" fill="rgb(135,206,235)" />
      <rect x="195.00" y="160.00" width="35.30" height="35.30" fill="rgb(135,206,235)" />
      <rect x="230.00" y="160.00" width="35.30" height="35.30" fill="rgb(135,206,235)" />
      <rect x="265.00" y="160.00" width="35.30" height="35.30" fill="rgb(135,206,235)" />
      <rect x="20.00" y="195.00" width="35.30" height="35.30" fill="rgb(34,139,34)" />
      <rect x="55.00" y="195.00" width="35.30" height="35.30" fill="rgb(34,139,34)" />
      <rect x="90.00" y="195.00" width="35.30" height="35.30" fill="rgb(34,139,34)" />
      <rect x="125.00" y="195.00" width="35.30" height="35.30" fill="rgb(34,139,34)" />
      <rect x="160.00" y="195.00" width="35.30" height="35.30" fill="rgb(34,139,34)" />
      <rect x="195.00" y="195.00" width="35.30" height="35.30" fill="rgb(34,139,34)" />
      <rect x="230.00" y="195.00" width="35.30" height="35.30" fill="rgb(34,139,34)" />
      <rect x="265.00" y="195.00" width="35.30" height="35.30" fill="rgb(34,139,34)" />
      <rect x="20.00" y="230.00" width="35.30" height="35.30" fill="rgb(34,139,34)" />
      <rect x="55.00" y="230.00" width="35.30" height="35.30" fill="rgb(34,139,34)" />
      <rect x="90.00" y="230.00" width="35.30" height="35.30" fill="rgb(34,139,34)" />
      <rect x="125.00" y="230.00" width="35.30" height="35.30" fill="rgb(34,139,34)" />
      <rect x="160.00" y="230.00" width="35.30" height="35.30" fill="rgb(34,139,34)" />
      <rect x="195.00" y="230.00" width="35.30" height="35.30" fill="rgb(34,139,34)" />
      <rect x="230.00" y="230.00" width="35.30" height="35.30" fill="rgb(34,139,34)" />
      <rect x="265.00" y="230.00" width="35.30" height="35.30" fill="rgb(34,139,34)" />
      <rect x="20.00" y="265.00" width="35.30" height="35.30" fill="rgb(34,139,34)" />
      <rect x="55.00" y="265.00" width="35.30" height="35.30" fill="rgb(34,139,34)" />
      <rect x="90.00" y="265.00" width="35.30" height="35.30" fill="rgb(34,139,34)" />
      <rect x="125.00" y="265.00" width="35.30" height="35.30" fill="rgb(34,139,34)" />
      <rect x="160.00" y="265.00" width="35.30" height="35.30" fill="rgb(34,139,34)" />
      <rect x="195.00" y="265.00" width="35.30" height="35.30" fill="rgb(34,139,34)" />
      <rect x="230.00" y="265.00" width="35.30" height="35.30" fill="rgb(34,139,34)" />
      <rect x="265.00" y="265.00" width="35.30" height="35.30" fill="rgb(34,139,34)" />
    </g>
    <g stroke="#ffffff" stroke-width="1.5" opacity="0.6">
      <line x1="55" y1="20" x2="55" y2="300" /><line x1="90" y1="20" x2="90" y2="300" /><line x1="125" y1="20" x2="125" y2="300" /><line x1="160" y1="20" x2="160" y2="300" /><line x1="195" y1="20" x2="195" y2="300" /><line x1="230" y1="20" x2="230" y2="300" /><line x1="265" y1="20" x2="265" y2="300" />
      <line x1="20" y1="55" x2="300" y2="55" /><line x1="20" y1="90" x2="300" y2="90" /><line x1="20" y1="125" x2="300" y2="125" /><line x1="20" y1="160" x2="300" y2="160" /><line x1="20" y1="195" x2="300" y2="195" /><line x1="20" y1="230" x2="300" y2="230" /><line x1="20" y1="265" x2="300" y2="265" />
    </g>
    <rect x="90" y="90" width="35" height="35" fill="none" stroke="#3730a3" stroke-width="4" />
  </svg>
</div>
</div>

<!--
This lecture first reviews reading JSON data from the Internet, then turns to images. It covers light and color, the RGB and CMYK color systems, installing the image libraries, pixels and the Pixel class, converting a color to gray with the luminance formula, and the Image class for loading, drawing and changing pictures. It ends with nested loops over every pixel of an image, used to make a photo negative and a horizontal mirror image.

The drawing on the right is a small picture made of 8 by 8 square pixels: a yellow sun in a light blue sky above a green hill. Thin white lines separate the pixels, and one pixel, on the edge of the sun, is outlined in indigo. Each pixel is a single color, given by its red, green and blue values.

CS2023 mapping (indicative, introductory coverage): Graphics and Interactive Techniques (GIT) for color models (RGB, CMYK), pixels, grayscale conversion and simple image transformations; Software Development Fundamentals (SDF) for using classes and objects from a library and nested loops over a two-dimensional grid.

See also: last lecture on while loops, list comprehensions and reading data from the Internet; next lecture on namespaces.
-->

---
minutes: 1
---

# Last time: while examples, list comprehensions and Internet data

<div class="card">

What did we talk about last time?

- while examples
- List comprehensions
- Reading data from the Internet

</div>

<!--
Last time covered examples of while loops, the integer square root and the guessing game; list comprehensions, which build a list with a loop inside the brackets; and reading data from the Internet with URLs. Today starts by finishing that last topic, JSON data, then moves on to color and images.
-->

---
minutes: 2
---

# JSON stores dictionaries and lists as a string

- JSON is an industry standard data structure for **transmitting data** across network connections
- It uses **dictionaries and lists** to create hierarchical and structured repositories of data that can be accessed programmatically
- JSON data itself is always a **string**
- Example JSON data:

```text
'{"artist":"Led Zeppelin", "name":"Stairway to Heaven",
"length":"7:55", "year":1971}'
```

<!--
JSON, JavaScript Object Notation. JSON is an industry standard data structure for transmitting data across network connections. It uses dictionaries and lists, nested inside each other, to create hierarchical and structured repositories of data that can be accessed programmatically. JSON data itself is always a string: text that is sent over the network and then turned into dictionaries and lists by the program that receives it.

The example is one dictionary with four keys: "artist" with the value "Led Zeppelin", "name" with "Stairway to Heaven", "length" with the string "7:55", and "year" with the number 1971. It looks almost exactly like a Python dictionary; one difference is that JSON strings always use double quotes.
-->

---
minutes: 2
---

# urllib.request opens a URL; json converts it

- To open a file from the Internet with a URL called `url`:

```python {all|1|2|all}
import urllib.request
file = urllib.request.urlopen(url)
```

- Then, you can read from it like you would read another file
- To turn a JSON file with a URL called `url` into a Python object:

```python {all|1-2|3|4|5|all}
import json
import urllib.request
file = urllib.request.urlopen(url)
string = file.read()  # reads entire file into a single string
data = json.loads(string)  # turns JSON string into Python
```

<style>
li { font-size: 21px; margin-top: 1px !important; margin-bottom: 1px !important; }
.slidev-code { padding-top: 6px !important; padding-bottom: 6px !important; margin-top: 4px !important; margin-bottom: 4px !important; }
</style>

<!--
Libraries for remotely opening files. To open a file from the Internet with a URL called url, import urllib.request, a library that comes with Python, and call urllib.request.urlopen(url). Then, you can read from it like you would read another file.

To turn a JSON file with a URL called url into a Python object, also import json. After opening the URL, file.read() reads the entire file into a single string, and json.loads(string), load from a string, turns the JSON string into Python dictionaries and lists. Strictly, read() on a URL gives bytes rather than a string, but json.loads() accepts either. After that, data can be used with square brackets like any dictionary or list.
-->

---
minutes: 3
---

# Live earthquake data comes from a JSON file at the USGS

```python {all|1-2|3-4|5|6|7|8|9|10|11|12|all}
import json
import urllib.request
url = ('https://earthquake.usgs.gov/earthquakes/'
       'feed/v1.0/summary/4.5_month.geojson')
file = urllib.request.urlopen(url)
string = file.read()  # reads file into a string
data = json.loads(string)  # turns JSON string into Python
features = data['features']  # get list of features
for feature in features:
    properties = feature['properties']  # get all properties
    magnitude = properties['mag']  # get magnitude
    print(magnitude)
```

<style>
.slidev-code { font-size: 18px !important; line-height: 1.35 !important; }
</style>

<!--
Earthquake example. We can get a lot of earthquake data stored in a JSON file from the United States Geological Survey, the USGS, which publishes a feed of recent earthquakes. This URL lists every earthquake of magnitude 4.5 or more in the past month; the file is updated every few minutes, so the output is different each time the program runs.

Lines 1 and 2 import the two libraries. Lines 3 and 4 store the URL; it is too long for one line, so it is written as two strings inside parentheses, which Python joins into one string. Line 5 opens the URL, line 6 reads the whole file into a string, and line 7 turns it into Python. The result, data, is a dictionary. Line 8 gets the value of its key 'features', which is a list with one dictionary per earthquake. Line 9 loops over that list. Line 10 gets each earthquake's 'properties', another dictionary, and line 11 gets the value of its key 'mag', the magnitude, which line 12 prints. So the program prints one magnitude per line, for every earthquake in the feed.

The properties dictionary holds much more than the magnitude: for example 'place', a description of where it happened, and 'time'. The location itself is in each feature's 'geometry'.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# Color

How a computer describes a color with three numbers.

<!--
The first part is about color: what light is, the RGB and CMYK color systems, and how Python's image library stores a color in a Pixel object.
-->

---
minutes: 2
---

# Visible light is a narrow band of electromagnetic waves

<div class="cols">
<div>

- Visible light is a form of **electromagnetic radiation**
- We could think of it as a **wave** with a specific frequency
- Instead, color theorists have discovered that we can represent most visible colors as a **combination of a small number of set colors**

</div>
<div>

<svg viewBox="0 0 420 300" class="light" role="img" aria-label="The visible spectrum from violet at 400 nanometres to red at 700, and three waves of different frequencies">
  <defs>
    <linearGradient id="spec72" x1="0" x2="1">
      <stop offset="0" stop-color="#7f00ff" /><stop offset="0.17" stop-color="#0000ff" /><stop offset="0.33" stop-color="#00c8ff" /><stop offset="0.5" stop-color="#00e000" /><stop offset="0.67" stop-color="#ffff00" /><stop offset="0.83" stop-color="#ff8000" /><stop offset="1" stop-color="#ff0000" />
    </linearGradient>
  </defs>
  <rect x="20" y="20" width="380" height="50" rx="6" fill="url(#spec72)" />
  <g style="font-family: var(--slidev-font-mono, monospace); font-size: 18px; fill: #475569" text-anchor="middle">
    <text x="20" y="94">400</text><text x="210" y="94">550</text><text x="400" y="94" text-anchor="end">700 nm</text>
  </g>
  <text x="210" y="118" text-anchor="middle" style="font-size: 18px; fill: #475569">wavelength (nanometres)</text>
  <g fill="none" stroke-width="3">
    <path d="M20 160 Q 67 130 115 160 T 210 160 T 305 160 T 400 160" stroke="#dc2626" />
    <path d="M20 215 Q 52 185 83 215 T 147 215 T 210 215 T 273 215 T 337 215 T 400 215" stroke="#16a34a" />
    <path d="M20 270 Q 44 240 67 270 T 115 270 T 162 270 T 210 270 T 257 270 T 305 270 T 352 270 T 400 270" stroke="#2563eb" />
  </g>
</svg>

</div>
</div>

<style>
.light { width: 100%; }
</style>

<!--
Light. Visible light is a form of electromagnetic radiation, like radio waves, microwaves and X-rays. We could think of it as a wave with a specific frequency: different frequencies look like different colors. Instead, color theorists have discovered that we can represent most visible colors as a combination of a small number of set colors, which is much simpler for a computer than storing a frequency.

The drawing on the right shows, at the top, the visible spectrum: a band of color from violet at a wavelength of about 400 nanometres, through blue, green and yellow, to red at about 700 nanometres. Visible light is only this narrow band of all electromagnetic radiation. Below it are three waves: a red one with long waves, a green one with shorter waves, and a blue one with the shortest waves. A shorter wavelength means a higher frequency, so blue light has a higher frequency than red light.
-->

---
minutes: 2
---

# RGB adds red, green and blue light to make colors

<div class="cols">
<div>

- One system for representing color is **RGB**
- With Red, Green, and Blue components, you can combine them to make most visible colors
- Combining colors is an **additive** process:
  - With no colors, the background is black
  - Adding colors never makes a darker color
  - Pure Red added to pure Green added to pure Blue makes White
- RGB is a good model for **computer screens**

</div>
<div>

<svg viewBox="0 0 300 290" class="mix" role="img" aria-label="Red, green and blue circles overlapping on black: yellow, magenta and cyan where two overlap, white in the middle">
  <rect width="300" height="290" fill="#000" />
  <g style="mix-blend-mode: normal; isolation: isolate">
    <circle cx="150" cy="105" r="80" fill="#ff0000" style="mix-blend-mode: screen" />
    <circle cx="105" cy="185" r="80" fill="#00ff00" style="mix-blend-mode: screen" />
    <circle cx="195" cy="185" r="80" fill="#0000ff" style="mix-blend-mode: screen" />
  </g>
  <g style="font-size: 26px; font-weight: 700; fill: #000" text-anchor="middle"><text x="150" y="65">R</text><text x="70" y="225">G</text><text x="230" y="225" fill="#fff">B</text></g>
</svg>

</div>
</div>

<style>
.mix { width: 100%; max-width: 340px; border-radius: 8px; }
li { font-size: 19px; line-height: 1.3; margin-top: 0 !important; margin-bottom: 0 !important; }
</style>

<!--
RGB. One system for representing color is RGB. With red, green and blue components, you can combine them to make most visible colors. Combining colors is an additive process: with no colors, the background is black; adding colors never makes a darker color; and pure red added to pure green added to pure blue makes white. RGB is a good model for computer screens, because every dot on a screen is made of tiny red, green and blue lights.

The drawing shows three overlapping circles of light on a black background: red at the top, labelled R, green at the bottom left, labelled G, and blue at the bottom right, labelled B. Where red and green overlap, the light is yellow; red and blue make magenta; green and blue make cyan; and in the middle, where all three overlap, the light is white.
-->

---
minutes: 2
---

# CMYK subtracts light with cyan, magenta and yellow ink

<div class="cols">
<div>

- CMYK stands for **Cyan, Magenta, Yellow, and Key** (Black)
- CMYK is another color system, but it's a **subtractive** system
  - With no colors, the background is white
  - Adding colors never makes a lighter color
  - Pure Cyan added to pure Magenta added to pure Yellow makes Black
- CMYK is useful for **printing**, not for computer screens

</div>
<div>

<svg viewBox="0 0 300 290" class="mix" role="img" aria-label="Cyan, magenta and yellow circles overlapping on white: blue, red and green where two overlap, black in the middle">
  <rect width="300" height="290" fill="#fff" stroke="#cbd5e1" />
  <g style="isolation: isolate">
    <circle cx="150" cy="105" r="80" fill="#00ffff" style="mix-blend-mode: multiply" />
    <circle cx="105" cy="185" r="80" fill="#ff00ff" style="mix-blend-mode: multiply" />
    <circle cx="195" cy="185" r="80" fill="#ffff00" style="mix-blend-mode: multiply" />
  </g>
  <g style="font-size: 26px; font-weight: 700; fill: #000" text-anchor="middle"><text x="150" y="65">C</text><text x="70" y="225">M</text><text x="230" y="225">Y</text></g>
</svg>

</div>
</div>

<style>
.mix { width: 100%; max-width: 340px; border-radius: 8px; }
li { font-size: 19px; line-height: 1.3; margin-top: 0 !important; margin-bottom: 0 !important; }
</style>

<!--
CMYK. CMYK stands for cyan, magenta, yellow, and key, which is black. CMYK is another color system, but it's a subtractive system: each ink absorbs, or subtracts, some of the light that would otherwise reflect off white paper. With no colors, the background is white; adding colors never makes a lighter color; and pure cyan added to pure magenta added to pure yellow makes black. In practice the three inks make a muddy dark brown, which is why printers add a separate black ink, the K. CMYK is useful for printing, not for computer screens.

The drawing shows three overlapping circles of ink on white: cyan at the top, labelled C, magenta at the bottom left, labelled M, and yellow at the bottom right, labelled Y. Cyan and magenta overlap as blue, cyan and yellow as green, magenta and yellow as red, and the middle, where all three overlap, is black. These are the opposite of the RGB circles: the colors that RGB makes by adding two lights are the inks that CMYK starts with.
-->

---
minutes: 2
---

# pip installs the pillow and cImage libraries

- The image manipulation we want to do with Python requires **libraries** to be installed
- Open the command line appropriate for your OS and type:

```text
> pip install pillow
> pip install cImage
>
```

- The `>` isn't something you type, it's just a way to show it's on the command line
- On your own machine, you will only need to do this **once**
- On lab computers, you might have to do it every time you log in

<!--
Installing necessary libraries. The image manipulation we want to do with Python requires libraries to be installed; they do not come with Python. Open the command line appropriate for your operating system, the Command Prompt or PowerShell on Windows or the Terminal on macOS, and type pip install pillow and then pip install cImage. pip is Python's package installer: it downloads a library from the Python Package Index and installs it. Pillow is a widely used image library, and cImage is the simpler teaching library used by the textbook, which relies on Pillow to read image files.

The > isn't something you type; it's just a way to show it's on the command line. On your own machine, you will only need to do this once. On lab computers, you might have to do it every time you log in, because installed libraries may not be kept between sessions.
-->

---
minutes: 2
---

# Our image library differs a little from the book's

- The newest version of cImage (installed from the command line) uses the namespace **image** instead of **cImage**
- Everywhere the book says `cImage`, say `image` instead
- There are a few other small differences, notably the **title** of the window

<div class="stack">
<div>

**Book version:**

```python {all|1|2|all}
from cImage import *
window = ImageWin('Window Name', 800, 600)
```

</div>
<div>

**Our version:**

```python {all|1|2|all}
from image import *
window = ImageWin(800, 600, 'Window Name')
```

</div>
</div>

<style>
.stack > div { margin-top: 4px; }
.stack p { margin: 6px 0 2px; }
.stack .slidev-code { font-size: 20px !important; padding: 6px 14px !important; }
</style>

<!--
Differences from the book. The newest version of cImage, installed from the command line, uses the namespace image instead of cImage: the library is installed under the name cImage, but a program imports it as image. Everywhere the book says cImage, say image instead. There are a few other small differences, notably the title of the window.

The left code block is the book version: from cImage import *, then ImageWin('Window Name', 800, 600), with the title first. The right code block is our version: from image import *, then ImageWin(800, 600, 'Window Name'), with the width and height first and the title last. from image import * makes every name in the library, such as ImageWin, Pixel and FileImage, available without writing image. in front. ImageWin makes a window; it is explained later today.
-->

---
minutes: 2
---

# Every computer image is made of single-color pixels

<div class="px12">
<div>

- All computer images are made up of **pixels**
  - Short for picture elements
- Each pixel is a **single color**
- The smaller the pixels, the more realistic the image

</div>
<div>

<PixelScene />

</div>
</div>

<style>
.px12 { display: grid; grid-template-columns: 270px 1fr; gap: 16px; align-items: start; }
.px12 li { font-size: 21px; }
</style>

<!--
Pixels. All computer images are made up of pixels, short for picture elements. Each pixel is a single color. The smaller the pixels, the more realistic the image.

The interactive on the right is one small picture, a yellow sun in a light blue sky over a green hill, drawn as a grid of square pixels, with thin white lines between the pixels so that each one can be seen. The buttons under it draw the same picture, in the same space, with 8 by 8 pixels (64 in all), 16 by 16 (256) or 32 by 32 (1,024). With 8 by 8 the sun is a blocky shape and the edge of the hill is a staircase; with 32 by 32 each pixel is a quarter as wide, and the sun looks round and the hill smooth. A phone photo has millions of pixels, so small that the eye cannot see them separately.

Clicking a pixel outlines it and gives its place, as a column counted from 0 at the left and a row counted from 0 at the top, and its color as red, green and blue values from 0 to 255. A pixel of the sun is red 255, green 200, blue 0; a pixel of the sky is red 135, green 206, blue 235; and a pixel of the hill is red 34, green 139, blue 34. The sliders, with minus and plus buttons for single steps, change the selected pixel's red, green and blue values, and the picture changes with it: one pixel changes and every other pixel stays as it was, because each pixel holds its own color. Reset picture puts back the original colors.
-->

---
minutes: 1
---

# The Pixel class stores one color as red, green and blue

- The **Pixel** class is a way for Python to keep track of colors, using an RGB model
- This class is one of many we will be using from the **image** module
- To use this library, you need to type:

```python
from image import *
```

- Each Pixel object represents one of **16,777,216** different colors with a value between **0-255** for Red, Green, and Blue

<!--
The Pixel class. The Pixel class is a way for Python to keep track of colors, using an RGB model. This class is one of many we will be using from the image module. To use this library, you need to type from image import * at the top of the program.

Each Pixel object represents one of 16,777,216 different colors, with a value between 0 and 255 for red, green and blue. 256 possible values for each of the three components gives 256 × 256 × 256 = 16,777,216 combinations. 0 to 255 is the range of one byte, 8 bits, so one color takes three bytes.
-->

---
minutes: 2
---

# Example colors as red, green and blue values

<table class="colors"><thead>
  <tr><th>Color</th><th></th><th>Red</th><th>Green</th><th>Blue</th></tr>
</thead><tbody>
  <tr><td>Black</td><td><span class="sw" style="background: rgb(0, 0, 0)" /></td><td>0</td><td>0</td><td>0</td></tr>
  <tr><td>Red</td><td><span class="sw" style="background: rgb(255, 0, 0)" /></td><td>255</td><td>0</td><td>0</td></tr>
  <tr><td>Green</td><td><span class="sw" style="background: rgb(0, 255, 0)" /></td><td>0</td><td>255</td><td>0</td></tr>
  <tr><td>Blue</td><td><span class="sw" style="background: rgb(0, 0, 255)" /></td><td>0</td><td>0</td><td>255</td></tr>
  <tr><td>Orange</td><td><span class="sw" style="background: rgb(255, 165, 0)" /></td><td>255</td><td>165</td><td>0</td></tr>
  <tr><td>Gray</td><td><span class="sw" style="background: rgb(128, 128, 128)" /></td><td>128</td><td>128</td><td>128</td></tr>
  <tr><td>Cyan</td><td><span class="sw" style="background: rgb(0, 255, 255)" /></td><td>0</td><td>255</td><td>255</td></tr>
  <tr><td>Magenta</td><td><span class="sw" style="background: rgb(255, 0, 255)" /></td><td>255</td><td>0</td><td>255</td></tr>
  <tr><td>Yellow</td><td><span class="sw" style="background: rgb(255, 255, 0)" /></td><td>255</td><td>255</td><td>0</td></tr>
  <tr><td>White</td><td><span class="sw" style="background: rgb(255, 255, 255)" /></td><td>255</td><td>255</td><td>255</td></tr>
</tbody></table>

<style>
.colors { border-collapse: collapse; font-size: 19px; line-height: 1.1; }
.colors th { text-align: left; padding: 2px 16px 2px 0; color: var(--c-accent, #3730a3); border-bottom: 2px solid var(--c-accent, #3730a3); }
.colors td { padding: 1px 16px 1px 0; border-bottom: 1px solid #e2e8f0; font-family: var(--slidev-font-mono, monospace); }
.colors td:first-child { font-family: var(--slidev-font-sans, sans-serif); }
.colors .sw { display: inline-block; width: 40px; height: 20px; border: 1px solid #94a3b8; border-radius: 4px; vertical-align: middle; }
</style>

<!--
Example colors. The table gives the name of each color, a sample of it, and its red, green and blue values. Black is 0, 0, 0: no light at all. Red is 255, 0, 0, green is 0, 255, 0, and blue is 0, 0, 255: one component at full strength. Orange is 255, 165, 0: full red with some green. Gray is 128, 128, 128: all three components halfway. Cyan is 0, 255, 255, green plus blue; magenta is 255, 0, 255, red plus blue; and yellow is 255, 255, 0, red plus green. White is 255, 255, 255: all three at full strength. These match the RGB circles: yellow, cyan and magenta are where two of the lights overlap.
-->

---
minutes: 2
---

# Pixel(r, g, b) makes a color, and getRed() reads it back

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

# Luminance turns a color into the matching shade of gray

<div class="cols wide-left">
<div>

- If the R, G, B values happen to be the same, the color is a **shade of gray**
  - 255, 255, 255 = White
  - 128, 128, 128 = Gray
  - 0, 0, 0 = Black
- To convert a color to a shade of gray, use the following formula:
  - value = .3R + .59G + .11B
  - Then, the color will be (value, value, value)
- Based on the way the human eye perceives colors as light intensities

</div>
<div>

<svg viewBox="0 0 220 300" class="lum" role="img" aria-label="Red, green, blue and orange, each above its gray: 76, 150, 28 and 173">
  <g style="font-family: var(--slidev-font-mono, monospace); font-size: 18px; fill: #475569" text-anchor="middle">
    <rect x="10" y="10" width="44" height="44" rx="6" fill="rgb(255,0,0)" /><rect x="10" y="70" width="44" height="44" rx="6" fill="rgb(76,76,76)" /><text x="32" y="136">76</text>
    <rect x="62" y="10" width="44" height="44" rx="6" fill="rgb(0,255,0)" /><rect x="62" y="70" width="44" height="44" rx="6" fill="rgb(150,150,150)" /><text x="84" y="136">150</text>
    <rect x="114" y="10" width="44" height="44" rx="6" fill="rgb(0,0,255)" /><rect x="114" y="70" width="44" height="44" rx="6" fill="rgb(28,28,28)" /><text x="136" y="136">28</text>
    <rect x="166" y="10" width="44" height="44" rx="6" fill="rgb(255,165,0)" /><rect x="166" y="70" width="44" height="44" rx="6" fill="rgb(173,173,173)" /><text x="188" y="136">173</text>
  </g>
</svg>

</div>
</div>

<style>
.lum { width: 100%; }
li { font-size: 21px; margin-top: 1px !important; margin-bottom: 1px !important; }
</style>

<!--
Luminance. If the R, G, B values happen to be the same, the color is a shade of gray: 255, 255, 255 is white; 128, 128, 128 is gray; and 0, 0, 0 is black. To convert a color to a shade of gray, use the formula value = .3R + .59G + .11B; then the color will be (value, value, value). The weights are based on the way the human eye perceives colors as light intensities: the eye is most sensitive to green and least to blue, so a pure green looks much brighter than a pure blue. The three weights add up to 1, so white stays 255 and black stays 0.

The drawing on the right shows four colors in the top row, red, green, blue and orange, and below each its gray, with the gray value underneath. Pure red becomes 76, pure green 150, pure blue only 28, and orange, 255, 165, 0, becomes 173. A Pixel needs whole numbers, so in code the value is converted with int(), which drops the fraction: .3 × 255 + .59 × 165 + .11 × 0 is 173.85, and int() gives 173.
-->

---
minutes: 2
---

# Try it: mix a color and see its gray

<ColorMixer />

<!--
This interactive mixes a color from red, green and blue. The row of buttons at the top holds the colors from the table; the three sliders, with minus and plus buttons for single steps, set each component from 0 to 255. Under the sliders is the matching code, color = Pixel(r, g, b), and what getRed(), getGreen() and getBlue() return. On the right, the left swatch shows the color and the right swatch its gray, Pixel(value, value, value), with the luminance formula and its result underneath. The sentence at the bottom names the color if it is one from the table and explains the gray.

The starting color is orange, 255, 165, 0, whose gray is 173. Pure green gives 150 and pure blue only 28, the weights in the formula at work. One surprise: the formula turns the gray 128, 128, 128 into 127, not 128. In floating point, .3 × 128 + .59 × 128 + .11 × 128 comes out as 127.99999999999999, just under 128, and int() drops the fraction. Rounding with round() instead of int() would give 128.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# Image Class

Load, draw and change a picture one pixel at a time.

<!--
The second part is about the Image class: loading, drawing and changing pictures, and using nested loops to visit every pixel.
-->

---
minutes: 1
---

# The Image class gives a simple interface to image files

- Because images have complex file types, some educators wrote the **Image** class
- It's a simple interface for doing routine things with an image
  - Loading/saving an image
  - Getting the height and width of an image
  - Changing the pixels of an image
  - Drawing the image

<!--
Purpose of the Image class. Because images have complex file types, such as JPEG and PNG, which compress the pixels in complicated ways, some educators wrote the Image class. It's a simple interface for doing routine things with an image: loading and saving an image, getting the height and width of an image, changing the pixels of an image, and drawing the image in a window.
-->

---
minutes: 2
---

# Image methods load, measure, read, change and save pictures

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

# ImageWin(width, height, title) makes a window to draw on

- To see an image, we have to make a **window** and then draw the image on it
- We make a window with following constructor:

```python
ImageWin(width, height, title)
```

  - The `title` variable is a string giving the name of the window
  - The `width` and `height` variables are integers giving the width and the height of the new window in pixels
  - This is the one where the title is in a different place than the book example

<!--
Drawing an image. To see an image, we have to make a window and then draw the image on it. We make a window with the constructor ImageWin(width, height, title); a constructor is the call that creates a new object of a class. The title variable is a string giving the name of the window, shown in its title bar. The width and height variables are integers giving the width and the height of the new window in pixels. This is the one where the title is in a different place than the book example: the book puts the title first, our version of the library puts it last.
-->

---
minutes: 2
---

# An Image object draws itself on an ImageWin

- The following creates an Image object from a file called `picture.jpg`
- Then, we create an ImageWin window object to display it
- The Image object draws itself on the window
- To make the window easier to work with, we call its `exitOnClick()` method so that it closes when we click on it

```python {all|1|2-3|4|5|all}
picture = FileImage('picture.jpg')
window = ImageWin(picture.getWidth(), picture.getHeight(),
                  'Picture')
picture.draw(window)
window.exitOnClick()
```

<style>
li { font-size: 21px; margin-top: 1px !important; margin-bottom: 1px !important; }
</style>

<!--
Drawing an image example. The code creates an Image object from a file called picture.jpg, then creates an ImageWin window object to display it. The Image object draws itself on the window. To make the window easier to work with, we call its exitOnClick() method so that it closes when we click on it.

Line 1 loads picture.jpg, from the same folder as the program, into the Image object picture. Lines 2 and 3 are one statement, split over two lines because the call is long: it makes a window exactly as wide and as high as the picture, titled Picture. Line 4 asks the picture to draw itself on the window. Line 5 waits until the window is clicked, then closes it; without it, the program could end and close the window right away.
-->

---
minutes: 2
---

# Nested loops visit every column, and every row in each column

- We can put loops **inside** of other loops
- Doing so is useful when we want to perform a repeated task as part of another repeated task
- **Example:**
  - Loop over every column in an image
    - For each column, loop over every row
- **Code:**

```python {all|1|2|3|all}
for x in range(picture.getWidth()):
    for y in range(picture.getHeight()):
        # do something
```

<style>
li { font-size: 21px; margin-top: 1px !important; margin-bottom: 1px !important; }
</style>

<!--
Nested loops. We can put loops inside of other loops. Doing so is useful when we want to perform a repeated task as part of another repeated task. For example: loop over every column in an image, and for each column, loop over every row.

In the code, line 1 loops x over every column, from 0 to the width minus 1. Line 2, indented inside it, loops y over every row, from 0 to the height minus 1. Line 3 stands for whatever should be done to the pixel at (x, y). The inner loop runs completely for every single value of x: for a picture 4 pixels wide and 3 high, x = 0 visits y = 0, 1, 2, then x = 1 visits y = 0, 1, 2 again, and so on, 4 × 3 = 12 pixels in all, each exactly once.
-->

---
minutes: 2
---

# A photo negative replaces each value with 255 minus it

- We can make the **negative** of a photo
- **Algorithm:**
  - Loop over every column of the image
    - Loop over every row of the column
      - Make a new pixel whose red, green, and blue are 255 – red, 255 – green, and 255 – blue
      - Put the pixel into the image in the same location

<!--
Photo negative. We can make the negative of a photo, like the negatives of old film cameras, where light areas look dark and colors are swapped for their opposites. The algorithm: loop over every column of the image, and for each, loop over every row of the column. Make a new pixel whose red, green and blue are 255 minus the old red, 255 minus the old green and 255 minus the old blue, and put the pixel into the image in the same location.

For example, black, 0, 0, 0, becomes white, 255, 255, 255; orange, 255, 165, 0, becomes 0, 90, 255, a medium blue; and red becomes cyan, its opposite in the RGB circles.
-->

---
minutes: 3
---

# Photo negative code changes every pixel in place

- Here's the code for the algorithm from the previous slide

```python {all|1|2|3|4|5|6|7|all}
for x in range(picture.getWidth()):
    for y in range(picture.getHeight()):
        pixel = picture.getPixel(x, y)
        red = 255 - pixel.getRed()
        green = 255 - pixel.getGreen()
        blue = 255 - pixel.getBlue()
        picture.setPixel(x, y, Pixel(red, green, blue))
```

<!--
Photo negative code. Here's the code for the algorithm from the previous slide. Lines 1 and 2 are the nested loops over every column x and every row y. Line 3 gets the Pixel at (x, y). Lines 4, 5 and 6 compute 255 minus each of its red, green and blue values. Line 7 makes a new Pixel with those values and puts it back at the same location, (x, y), replacing the old one. After the loops, every pixel of picture has been changed; drawing it again in the window, or saving it with save(), shows the negative. Making the negative of the negative gives back the original picture, because 255 − (255 − v) is v.
-->

---
minutes: 1
---

# A horizontal mirror swaps the left and right sides

- We could make a **mirror image** of an image, flipping the left and right sides
  - Like how you look in a Zoom call … or a mirror
- Moving from left to right in the original image, copy each column, storing each column from right to left in the new image

<!--
Horizontal mirror. We could make a mirror image of an image, flipping the left and right sides, like how you look in a Zoom call, or in a mirror. Moving from left to right in the original image, copy each column, storing each column from right to left in the new image: the first column of the original becomes the last column of the mirror image, the second becomes the second-last, and so on.
-->

---
minutes: 2
---

# Column 0 of the original becomes the last column of the mirror

<MirrorPicture />

<!--
Horizontal mirror example. The slide shows a small picture, 12 pixels wide and 12 high, and its mirror image. The picture is a blocky character with orange hair swept over to the left side, green eyes looking to the right, a mouth a little right of centre, and a yellow badge on the left of a red shirt. Thin white lines separate the pixels, so the columns can be counted. Because left and right are different, the mirror is easy to see: in the mirrored picture on the right, the hair is swept to the right, the eyes look to the left, the mouth is left of centre and the badge is on the right.

Column 0, the leftmost column of the original, is outlined: from top to bottom it holds background, hair, face, background and shirt pixels. In the mirror the same pixels, in the same order from top to bottom, are in column 11, the last column, also outlined. In general, the pixel at column x of the original goes to column width − 1 − x of the mirror: with a width of 12, column 0 goes to 12 − 1 − 0 = 11, column 1 to 10, and column 11 to 0. The row, y, does not change, so the picture is not turned upside down.
-->

---
minutes: 3
---

# The mirror puts column x of the picture at width − x − 1

- What would the code for mirroring look like?

```python {all|1-2|3|4|5|6-7|all}
# the picture to be mirrored
picture = FileImage(file)
mirrored = EmptyImage(picture.getWidth(), picture.getHeight())
for x in range(picture.getWidth()):
    for y in range(picture.getHeight()):
        mirrored.setPixel(picture.getWidth() - x - 1, y,
                          picture.getPixel(x, y))
```

<!--
Horizontal mirror in code. Lines 1 and 2 load the picture to be mirrored from a file. Line 3 makes a new, blank image, mirrored, of the same width and height. Lines 4 and 5 are the nested loops over every column x and row y of the original. Lines 6 and 7 are one statement: they get the pixel at (x, y) of the original and put it into mirrored at column picture.getWidth() − x − 1, in the same row y.

The mirror goes into a new image rather than back into picture: copying in place would overwrite the right half with the left half before the right half's pixels had been copied, and the result would show the left half twice. Drawing mirrored in a window, or saving it, shows the flipped picture.
-->

---
minutes: 1
---

# Next time: namespaces

<div class="cols">
<div class="card blue">

### Next time

- Namespaces

</div>
<div class="card orange">

### Reminders

- Read section 6.4

</div>
</div>

<Credit />

<!--
Upcoming. Next time covers namespaces: how Python keeps track of which names, such as variables and functions, belong where, for example inside a function or in an imported module.

Reminder: read section 6.4 of the textbook.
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
