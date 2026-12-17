---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1800 – Files
info: |
  We move from typed input to data stored in files: opening, reading, writing
  and closing text files, the with statement, and splitting each line into
  fields. Then we read a CSV file of Starbucks locations, find its extremes
  and draw it with turtle graphics.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1800</div>

# A program can <span class="hl">read a file</span> one line at a time

<p class="cover-course">Computing in Python</p>

<div class="cover-topics">
  <span>open() and close()</span>
  <span>with / as</span>
  <span>split()</span>
  <span>CSV files</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <path d="M40 20 H210 L270 80 V300 H40 Z" fill="#ffffff" stroke="#3730a3" stroke-width="4" stroke-linejoin="round" />
    <path d="M210 20 V80 H270" fill="#eef2ff" stroke="#3730a3" stroke-width="4" stroke-linejoin="round" />
    <text x="62" y="62" style="font-family: var(--slidev-font-mono, monospace); font-size: 20px; font-weight: 700; fill: #3730a3">data.txt</text>
    <g stroke="#475569" stroke-width="10" stroke-linecap="round">
      <line x1="66" y1="120" x2="176" y2="120" />
      <line x1="66" y1="170" x2="150" y2="170" />
      <line x1="66" y1="220" x2="196" y2="220" />
    </g>
    <g fill="#fff7ed" stroke="#c2410c" stroke-width="2">
      <rect x="190" y="104" width="46" height="32" rx="6" /><rect x="164" y="154" width="46" height="32" rx="6" /><rect x="210" y="204" width="46" height="32" rx="6" />
    </g>
    <g style="font-family: var(--slidev-font-mono, monospace); font-size: 20px; font-weight: 700; fill: #c2410c" text-anchor="middle">
      <text x="213" y="127">\n</text><text x="187" y="177">\n</text><text x="233" y="227">\n</text>
    </g>
    <polygon points="20,112 34,120 20,128" fill="#c2410c" />
  </svg>
</div>
</div>

<!--
This lecture is about files: reading data from text files instead of typing it in, and writing data out. It covers opening a file in a mode, closing it, the with statement that closes it automatically, reading a file one line at a time, splitting each line into fields with split(), and the file methods for reading and writing. It ends with a comma-separated-value file of Starbucks locations: finding the largest and smallest longitudes and latitudes, and drawing every location with turtle graphics.

The drawing on the right is a text file named data.txt, shown as a page with a folded corner. It holds three lines of text, drawn as grey bars, and each ends with an orange box marked \n, the newline character that ends a line in a file. A small orange arrow at the left points at the first line: a program reads a file from the start, one line after another.

CS2023 mapping (indicative, introductory coverage): Software Development Fundamentals (SDF) for file input and output, resources that must be released, string processing with split() and type conversion; Graphics and Interactive Techniques (GIT) for plotting data points with turtle graphics.

See also: last lecture, the recitation class; next lecture is the midterm exam review.
-->

---
minutes: 1
---

# Last time: the recitation class

<div class="card">

What did we talk about last time?

  - Recitation Class

</div>

<!--
Last time was a recitation class. Before that, lectures covered lists and dictionaries, and statistics computed from lists: the mean, the median and the mode. Today's data will come from files.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# Files

Data that outlives the program that made it.

<!--
The first part is about files: what a file is, opening and closing one, and reading it line by line.
-->

---
minutes: 1
---

# Programs can take data from files and online, not just the keyboard

- We started with programs that had **no input**
  - All the data was hard-coded into the program
- We started prompting the user for information using the `input()` command
- Now we will allow our programs to access data from **anywhere**
  - Files
  - Online

<!--
Big data. We started with programs that had no input: all the data was hard-coded into the program, written as values in the code itself. Then we started prompting the user for information using the input() command, so the same program could work with different data. Now we will allow our programs to access data from anywhere: from files, and online. This lecture is about files.
-->

---
minutes: 1
---

# A file is a persistent series of bytes

- A file is a series of **bytes** stored on a computer
- Usually, a file is stored on a hard drive or SSD
- It's **persistent**, so it exists after a program is done running
- Files allow us to do input that would be tedious by hand
- Files also allow us to do output that is too long to read in one go

<!--
Files. A file is a series of bytes stored on a computer. Usually, a file is stored on a hard drive or SSD. It's persistent, so it exists after a program is done running, unlike a variable, which disappears when the program ends. Files allow us to do input that would be tedious by hand, such as thousands of numbers, and they also allow us to do output that is too long to read in one go.
-->

---
minutes: 1
---

# Text files hold unformatted, human-readable text

- Files include:
  - Images like `.jpg` or `.png` files
  - Audio files like `.flac` or `.mp3` files
  - Movies like `.mp4` files
  - Office files like spreadsheets and this PowerPoint
- We're going to start with simple **text files**
  - They only contain unformatted text
  - They're human-readable
  - Programs like Notepad can read them

<!--
Text files. Files include images like .jpg or .png files, audio files like .flac or .mp3 files, movies like .mp4 files, and office files like spreadsheets and presentations. All of these are bytes too, but the bytes have a special format that only certain programs understand. We're going to start with simple text files. They only contain unformatted text, with no fonts, colors or pictures. They're human-readable, and programs like Notepad can read them. Python programs themselves, .py files, are text files.
-->

---
minutes: 2
---

# open() takes a file name and a mode

- We can open a text file with the `open()` function
- It takes two string arguments:
  - File name
  - Mode (reading: `'r'`, writing: `'w'`, or append: `'a'`)
- **Append** is like writing, except that append writes to the end of the file while writing **destroys** whatever used to be in the file

```python
file = open('data.txt', 'r')
```

<div class="err">

```text
file = open('data.txt', 'r')
FileNotFoundError: [Errno 2] No such file or directory: 'data.txt'
```

</div>

<style>
.err { margin-top: 6px; }
.err pre, .err code { font-size: 18px !important; line-height: 1.25 !important; }
.err .slidev-code { padding: 6px 12px !important; background: #fff7ed !important; border-left: 4px solid var(--c-accent-2, #c2410c); }
li { font-size: 21px; margin-top: 1px !important; margin-bottom: 1px !important; }
</style>

<!--
Opening a file. We can open a text file with the open() function. It takes two string arguments: the file name, and the mode, which is 'r' for reading, 'w' for writing, or 'a' for append. Append is like writing, except that append writes to the end of the file, while writing destroys whatever used to be in the file.

The code opens the file data.txt for reading and stores a reference to the open file in the variable file. Python looks for a file name without a folder in the current folder, usually the folder the program is run from.

The orange box shows what Python 3.13 prints when data.txt does not exist: FileNotFoundError: [Errno 2] No such file or directory: 'data.txt'. Errno 2 is the operating system's error number for a missing file. Mode 'r' needs the file to exist already; modes 'w' and 'a' create a missing file instead.
-->

---
minutes: 2
---

# A file must be closed after it is used

- After you open a file and read from it or write to it, you need to **close** it
  - Files take up resources on the system, so having too many open files is wasteful
  - There can be issues with reading or writing a file that another program has open
  - Some of your data might get lost if you're writing to a file and forget to close it before your program ends
- To close a file, call the file reference's `close()` method

```python
file.close()
```

<!--
Closing a file. After you open a file and read from it or write to it, you need to close it, for three reasons. Files take up resources on the system, so having too many open files is wasteful. There can be issues with reading or writing a file that another program has open; on Windows, for example, an open file often cannot be deleted or renamed. And some of your data might get lost if you're writing to a file and forget to close it before your program ends, because written text is collected in memory first and only saved to the file in large pieces, the last of them when the file is closed.

To close a file, call the file reference's close() method: file.close(). After that, using the file again gives ValueError: I/O operation on closed file.
-->

---
minutes: 2
---

# with / as closes the file automatically

- Because it's annoying to have to remember to close a file, Python has syntax that makes it unnecessary
- This alternative style starts with the keyword `with`
- Then, code using the file is in an **indented block**
- The file is automatically closed after the indented block

```python {all|1|2|3|all}
with open('data.txt', 'r') as file:
    # Do the reading you want to do with file
    # Do some calculations
```

<!--
Using with and as. Because it's annoying to have to remember to close a file, Python has syntax that makes it unnecessary. This alternative style starts with the keyword with, followed by the call to open(), the keyword as, the variable name for the file, and a colon. Then, code using the file is in an indented block, like the body of an if or a loop. The file is automatically closed after the indented block, even if the code in the block stops with an error.

In the code, line 1 opens data.txt for reading and names it file; lines 2 and 3 are comments standing for the code that reads the file and does calculations with what it read. When the block ends, file is closed. Everything that uses the file must be inside the block, but variables set inside it, such as a total, can still be used after it.
-->

---
minutes: 2
---

# A for loop reads a file one line at a time

- Files are often read **one line at a time**
- Python lets us iterate over the file as if it were a list of lines

```python {all|1|2|3|all}
with open('alice.txt', 'r') as story:
    for line in story:
        print(line)
```

<!--
File processing. Files are often read one line at a time. Python lets us iterate over the file as if it were a list of lines.

Line 1 opens alice.txt for reading and names it story. Line 2 loops over story: each time around, line holds the next line of the file, as a string. Line 3 prints it.

Each line read from a file keeps the newline character, \n, at its end, and print() adds a newline of its own, so the output has an empty line between the lines of the story. Reading line by line also means the program never holds the whole file in memory at once, which matters for very large files.
-->

---
minutes: 2
---

# split() breaks text at white space or a character

- We introduced `split()` earlier
- It allows us to break a string into a list of strings
  - With **no argument**, it will break up the strings based on white space
  - With a **single character** as an argument, it will break up strings based on that

```python {all|1|2|3|4|5|6|all}
phrase = 'It was a stark and dormy night'
words = phrase.split()
# ['It', 'was', 'a', 'stark', 'and', 'dormy', 'night']
text = 'potatoes:tomatoes:Barbados'
items = text.split(':')
# ['potatoes', 'tomatoes', 'Barbados']
```

<style>
li { margin-top: 1px !important; margin-bottom: 1px !important; }
.slidev-code { padding-top: 8px !important; padding-bottom: 8px !important; }
</style>

<!--
split(). We introduced split() earlier. It allows us to break a string into a list of strings. With no argument, it will break up the strings based on white space: spaces, tabs and newlines, any number of them in a row. With a single character as an argument, it will break up strings based on that character.

Lines 1 and 2 split the phrase with no argument, giving the list of seven words in the comment on line 3. Lines 4 and 5 split the text at every colon, giving the list ['potatoes', 'tomatoes', 'Barbados'] in the comment on line 6. The separator itself is not kept in any of the pieces.
-->

---
minutes: 2
---

# split(',') breaks a line of a CSV file into fields

- Each line of a file might contain several **data fields**
- The `split()` method can be used to break a line into a list of fields
- For example, a **comma-separated-value (CSV)** file divides values with commas

```python {all|1|2|3|4|all}
with open('data.csv', 'r') as data:
    for line in data:
        for column in line.split(','):
            print(column)
```

<!--
Using split() with files. Each line of a file might contain several data fields. The split() method can be used to break a line into a list of fields. For example, a comma-separated-value, or CSV, file divides values with commas; spreadsheet programs can save a sheet as a CSV file, one row per line.

Line 1 opens data.csv. Line 2 loops over its lines. Line 3 splits each line at the commas and loops over the resulting fields, and line 4 prints each field. This is a loop inside a loop: for every line, the inner loop visits every field of that line.

The fields are strings, even when they look like numbers, so they must be converted with int() or float() before doing arithmetic. The last field of each line also still ends with the newline character.
-->

---
minutes: 3
---

# Try it: split a line into fields

<CsvSplitter />

<!--
This interactive splits one line of text. The first row picks the line: a CSV line as it would be read from a file, still ending in its newline; the colon-separated line and the phrase from the slides; or a line typed into the box. The second row picks the call: split() with no argument, split(','), split(':') or split(' '). The grey box shows the line and the call, and underneath is the resulting list, each string in an orange box with its index below it. The last two lines try float() on values[0] and values[1].

The CSV line is -104.99,39.74,"Store 1","100 Main St, Denver CO" followed by a newline, a made-up line in the same format as the Starbucks file later today. split(',') gives five pieces, not four: the address has a comma inside its quotes, so it is split into "100 Main St and Denver CO" with the newline. That does not matter for the longitude and latitude, which are always the first two fields: float(values[0]) is -104.99 and float(values[1]) is 39.74. split(',') knows nothing about quotes; Python's csv module can read quoted fields correctly. Trying float() on a field that is not a number shows the exact error, for example ValueError: could not convert string to float: 'potatoes'.
-->

---
minutes: 3
---

# File methods read or write characters, lines or the whole file

<table class="fm"><tbody>
  <tr><td><code>read()</code></td><td>Reads entire file as a single string</td></tr>
  <tr><td><code>read(n)</code></td><td>Reads n characters from file as a string</td></tr>
  <tr><td><code>readline()</code></td><td>Reads the next line of the file</td></tr>
  <tr><td><code>readline(n)</code></td><td>Reads n characters from the next line of the file</td></tr>
  <tr><td><code>readlines()</code></td><td>Reads all the lines of the file as a list of strings</td></tr>
  <tr><td><code>readlines(n)</code></td><td>Reads whole lines until more than n characters have been read</td></tr>
  <tr><td><code>write(s)</code></td><td>Write the string s to the file</td></tr>
</tbody></table>

- Each of these file methods would be called on an **open file reference**:

```python {all|1|2|all}
with open('data.txt', 'r') as data:
    firstLine = data.readline()
```

<style>
.fm { border-collapse: collapse; font-size: 20px; margin-bottom: 4px; }
.fm td { padding: 2px 12px; border-bottom: 1px solid #e2e8f0; }
.fm td:first-child { white-space: nowrap; padding-left: 0; }
</style>

<!--
File methods. Here are a few useful file methods that can be used for reading or writing individual lines or characters. read() reads the entire file as a single string. read(n) reads n characters from the file as a string. readline() reads the next line of the file, including its newline. readline(n) reads n characters from the next line of the file, or fewer if the line ends first. readlines() reads all the lines of the file as a list of strings. write(s) writes the string s to the file; it does not add a newline, so text that should end a line must include \n.

readlines(n) is easy to misread: n is not a number of lines but a number of characters. It reads whole lines until the total length so far is more than n. On a file whose first line, Alice was beginning plus its newline, is 20 characters long, readlines(3) returns only that first line, and readlines(20) returns the first two lines.

Each of these file methods would be called on an open file reference. In the code, line 1 opens data.txt as data, and line 2 reads its first line into firstLine. All the reading methods continue from where the last read stopped: a second readline() would give the second line.
-->

---
minutes: 4
---

# Try it: reads continue from the last position

<FileReader />

<!--
This interactive is an open file named data.txt holding three lines: Alice was beginning, to get very tired, and of sitting by her sister, each ending with a newline, shown as an orange \n. An orange bar marks the read position; characters already read turn grey. The header shows the position as a number of characters.

The buttons call read(), readline() and readlines(), take one pass of a for loop over the file, or call read(n), readline(n) and readlines(n) with the n shown between the minus and plus buttons. The grey box shows the call and the value it returns, written as Python shows it, with \n inside the quotes. close() closes the file, after which any read shows ValueError: I/O operation on closed file.; open again reopens it at the start.

Starting from the beginning with n = 5: read(5) returns 'Alice'; readline() then returns the rest of the line, ' was beginning\n'; readline(3) returns 'to '; readlines() returns the remaining two lines as a list; and at the end of the file, read() and readline() both return the empty string ''.
-->

---
minutes: 3
---

# Try it: what each mode does to a file

<OpenModes />

<!--
This interactive shows what open() does in each mode. The first row chooses whether data.txt exists, holding one line, first line followed by a newline, or is missing; the mode, 'r', 'w' or 'a'; and whether the with block reads the file with file.read() or writes to it with file.write('new line\n'). The program is shown under the buttons, the file before and after is shown in two boxes, with the After box turning orange when the file changed, and the line under them gives the result or the exact Python 3.13 error.

Mode 'r' reads the file and never changes it; writing gives io.UnsupportedOperation: not writable, and a missing file gives FileNotFoundError. Mode 'w' empties an existing file the moment it is opened, before anything is written, so after the write the file holds only new line; even reading in mode 'w' gives io.UnsupportedOperation: not readable after the old contents are already gone. Mode 'a' keeps the old contents and writes after them, so the file holds first line and then new line. Both 'w' and 'a' create a missing file.
-->

---
minutes: 2
---

# encoding='utf-8' reads text the same way on every computer

- Text is stored as bytes; an **encoding** says which bytes mean which characters
- Without one, `open()` uses the computer's default, which on Windows is often **not UTF-8**

```python {all|1|2|all}
with open('cafe.txt', 'r', encoding='utf-8') as file:
    print(file.read())
```

<div class="cols">
<div class="card blue">

**With** `encoding='utf-8'`: café

</div>
<div class="card orange">

**Without**, on Windows: cafÃ©

</div>
</div>

<!--
An encoding is the rule that turns characters into bytes and back. Plain English letters and digits have the same bytes in almost every encoding, but accented letters, other alphabets and emoji do not. UTF-8 is the encoding used by most text files today, and by Python source files.

When open() is called without an encoding, it uses the computer's default. On macOS and Linux that is usually UTF-8, but on Windows it is often an older code page called cp1252. The code opens a file named cafe.txt, saved in UTF-8 and holding the word café, with encoding='utf-8' as a third argument, and prints its contents.

The two boxes compare the results. With encoding='utf-8', on the left, it prints café. Without it, on a Windows computer using cp1252, on the right, the two bytes UTF-8 uses for é are read as two separate characters, and it prints cafÃ©. Some bytes have no meaning in cp1252 at all, and then reading fails with an error, for example UnicodeDecodeError: 'charmap' codec can't decode byte 0x9d in position 1: character maps to <undefined>.

Writing encoding='utf-8' makes a program read and write text the same way on every computer. PEP 686 makes UTF-8 the default for open() starting with Python 3.15; for earlier versions, the argument is what guarantees it. The keyword argument goes after the mode, and works the same for 'w' and 'a'.
-->

---
minutes: 1
---

# starbucks.csv lists North American Starbucks locations

- We have a file called **starbucks.csv** that has information about North American Starbucks stored in a CSV format with the following fields:
  - Longitude (x location)
  - Latitude (y location)
  - Name (in quotes)
  - Address (in quotes)
- Available here: [https://introcs.cs.princeton.edu/java/data/starbucks.csv](https://introcs.cs.princeton.edu/java/data/starbucks.csv)

<!--
Example file. We have a file called starbucks.csv that has information about North American Starbucks stored in a CSV format with the following fields: the longitude, which is the x location; the latitude, which is the y location; the name, in quotes; and the address, in quotes. It is available from the Princeton introductory computer science site at the address on the slide.

Longitude measures east and west, from −180 to 180 degrees, and is negative everywhere in North America, because it is west of Greenwich. Latitude measures north and south, from −90 to 90 degrees, and is positive in the northern hemisphere. Because the addresses contain commas, split(',') breaks an address into several pieces, but the longitude and latitude are always the first two fields.
-->

---
minutes: 6
---

# Find the extreme longitudes and latitudes

- Let's find the maximum and minimum longitudes and latitudes
- **Algorithm:**
  - Open the file for reading
  - Initialize our variables for max and min longitude and latitude
  - Loop over all the lines in the file
    - Split each line
    - Convert the first value in the split-up line to a decimal value for longitude
    - Convert the second value in the split-up line to a decimal value for latitude
    - Update maximums and minimums
  - Print out maximums and minimums

<style>
li { font-size: 21px; margin-top: 1px !important; margin-bottom: 1px !important; }
</style>

<!--
Longitudes and latitudes. Let's find the maximum and minimum longitudes and latitudes. The algorithm: open the file for reading. Initialize our variables for the maximum and minimum longitude and latitude. Loop over all the lines in the file: split each line, convert the first value in the split-up line to a decimal value for the longitude, convert the second value to a decimal value for the latitude, and update the maximums and minimums. Finally, print out the maximums and minimums.

One complete version of the program:

with open('starbucks.csv', 'r') as file:
    maxLongitude = -180
    minLongitude = 180
    maxLatitude = -90
    minLatitude = 90
    for line in file:
        values = line.split(',')
        longitude = float(values[0])
        latitude = float(values[1])
        if longitude > maxLongitude:
            maxLongitude = longitude
        if longitude < minLongitude:
            minLongitude = longitude
        if latitude > maxLatitude:
            maxLatitude = latitude
        if latitude < minLatitude:
            minLatitude = latitude
print('Longitude:', minLongitude, 'to', maxLongitude)
print('Latitude:', minLatitude, 'to', maxLatitude)

Each maximum starts at the smallest possible value and each minimum at the largest, so the first location read replaces all four. Converting to a decimal value means float(), because the fields are strings. This is the same pattern as findMax() last week, done for four variables at once while reading the file only once. The print() calls are after the with block, because they only use the four variables, not the file.
-->

---
minutes: 5
---

# Turtle graphics can draw every location as a dot

- We can draw the locations we found in the previous example with turtle graphics
- All we have to do is go to the (longitude, latitude) location and draw a dot (with a size of 3, so that the dot is small)
- A few suggestions that will make the output nicer:
  - Get a screen object and set the world coordinates to have a min x of −180, min y of 0, max x of 0, and max y of 90
  - Put the turtle's tail up, set its speed to 0, and hide it
  - Call `turtle.tracer(100)` so that it only updates the screen every 100 draw operations, making things much faster

<!--
Drawing Starbucks locations. We can draw the locations we found in the previous example with turtle graphics. All we have to do is go to the longitude, latitude location and draw a dot, with a size of 3, so that the dot is small. A few suggestions will make the output nicer. Get a screen object and set the world coordinates to have a minimum x of −180, a minimum y of 0, a maximum x of 0 and a maximum y of 90, so the window shows the western half of the northern hemisphere, where North America is. Put the turtle's tail up, set its speed to 0, which is the fastest, and hide it. And call turtle.tracer(100), so that it only updates the screen every 100 draw operations, making things much faster.

One complete version of the program:

import turtle

screen = turtle.Screen()
screen.setworldcoordinates(-180, 0, 0, 90)
yertle = turtle.Turtle()
yertle.up()
yertle.speed(0)
yertle.hideturtle()
turtle.tracer(100)
with open('starbucks.csv', 'r') as file:
    for line in file:
        values = line.split(',')
        yertle.goto(float(values[0]), float(values[1]))
        yertle.dot(3)
turtle.update()
turtle.done()

setworldcoordinates() makes the turtle's x and y the same as longitude and latitude, so goto() can use the values from the file directly. With the tail up, goto() moves without drawing a line, and dot(3) draws a small filled circle where the turtle is. turtle.update() draws whatever is left after the last group of 100 operations, and turtle.done() keeps the window open. With thousands of dots, the outline of North America appears from the locations alone, densest where the most people live.
-->

---
minutes: 1
---

# Next time: midterm exam review

<div class="cols">
<div class="card blue">

### Next time

- Midterm exam review

</div>
<div class="card orange">

### Reminders

- Review chapters 1 through 4 of the textbook

</div>
</div>

<Credit />

<!--
Upcoming. Next time is the midterm exam review.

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
