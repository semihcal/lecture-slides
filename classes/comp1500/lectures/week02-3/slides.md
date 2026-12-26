---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1500 – Bits as Numbers, Pictures, Sound and Text
info: |
  How can the same 0s and 1s be a number, a photo, a song or a message? You
  will see why computers use only two symbols, and how pictures, sound and text
  are turned into bits.
layout: cover
minutes: 0.5
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1500</div>

# The same bits can mean <span class="hl">many things</span>

<p class="cover-course">Introduction to Computer Science</p>

<div class="cover-topics">
  <span>Binary codes</span>
  <span>Pictures</span>
  <span>Sound</span>
  <span>Text</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <defs>
      <marker id="cover-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto">
        <path d="M0,0 L10,5 L0,10 z" fill="#3730a3" />
      </marker>
    </defs>
    <rect x="16" y="40" width="288" height="72" rx="12" fill="#eef2ff" stroke="#3730a3" stroke-width="4" />
    <text x="160" y="90" text-anchor="middle" class="cover-art-obj" style="font-size: 42px">10110001</text>
    <g fill="none" stroke="#3730a3" stroke-width="5"><path d="M80 116 L58 188" marker-end="url(#cover-arrow)" /><path d="M160 116 V188" marker-end="url(#cover-arrow)" /><path d="M240 116 L262 188" marker-end="url(#cover-arrow)" /></g>
    <g fill="#fff7ed" stroke="#c2410c" stroke-width="4"><rect x="10" y="194" width="92" height="84" rx="12" /><rect x="114" y="194" width="92" height="84" rx="12" /></g>
    <rect x="218" y="194" width="92" height="84" rx="12" fill="rgb(177,177,177)" stroke="#c2410c" stroke-width="4" />
    <text x="56" y="249" text-anchor="middle" class="cover-art-obj" style="font-size: 36px">177</text>
    <text x="160" y="252" text-anchor="middle" class="cover-art-obj" style="font-size: 48px">±</text>
  </svg>
</div>
</div>

<!--
Last time we said that a computer represents everything with bits, and that groups of bits represent larger things. This lecture shows how: why there are only two symbols, and how pictures, sound and text become 0s and 1s.

The drawing shows eight bits, 10110001, with arrows to three boxes: the number 177, the plus-minus sign, and a gray color. The same bits can mean all three.

CS2023 areas: Architecture and Organization (AR) and Graphics and Interactive Techniques (GIT).
-->

---
minutes: 1
---

# By the end of today, you can do four things

<div class="card">

- **Show** that one bit pattern can have many meanings <span class="tag">AR</span>
- **Explain** why computers use only 0 and 1 <span class="tag">AR</span>
- **Describe** how pictures and sound become numbers <span class="tag">GIT</span>
- **Compare** ASCII and Unicode text <span class="tag">AR</span>

</div>

<div class="callout">Last time: everything is bits. Today: how bits get their meaning.</div>

<!--
There are four goals. Show that one pattern of bits can have many meanings. Explain why computers are built on two symbols, 0 and 1. Describe how pictures and sound are measured and stored as numbers. Compare ASCII and Unicode, two ways to store text.

A short review: a bit is one 0 or 1, and a byte is a group of eight bits. Analog information changes smoothly, while digital information has separate steps.

The labels are CS2023 area codes. AR is Architecture and Organization, and GIT is Graphics and Interactive Techniques, the area that includes images and turning analog information into digital information.
-->

---
minutes: 1.5
---

# Predict first: what does 10110001 mean?

<div class="cols center">
<div>

You open a computer’s memory and find this **byte** (8 bits):

<div class="byte">10110001</div>

**What does it mean?**

</div>
<div>

<Quiz
  :options="['The number 177', 'A negative number', 'The symbol ±', 'It depends']"
  :answer="3"
  explain="It can be any of these. The bits do not say which rule to use."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
.byte { margin: 14px 0; padding: 10px; font-family: var(--slidev-font-mono); font-size: 44px; font-weight: 700; text-align: center; border: 3px solid var(--c-accent); border-radius: 12px; background: #eef2ff; }
</style>

<!--
The answer is D: it depends. The byte 10110001 can be the number 177, a negative number, or the plus-minus symbol. Nothing in the bits tells us which one is right. The program that uses the byte must know which rule to apply.

The next slide shows five rules for this same byte.
-->

---
minutes: 2.5
---

# One pattern, many meanings

<OneByte />

<!--
The byte is always 10110001. Five rules give five meanings.

As an unsigned integer, a whole number without a sign, it is 177. As a sign and magnitude integer it is -49. As a two's complement integer it is -79. As an extended ASCII character it is the plus-minus sign. As a hexadecimal number it is B1.

The methods for numbers come in the next lecture. For readers who want them now:

- Unsigned: the places are worth 128, 64, 32, 16, 8, 4, 2 and 1. The 1s are in the places 128, 32, 16 and 1, and 128 + 32 + 16 + 1 = 177.
- Sign and magnitude: the first bit is 1, which means negative. The other bits, 0110001, are 49. The result is -49.
- Two's complement: the first bit is the sign, and 1 means negative. To decode it, invert the bits, 10110001 becomes 01001110, and add 1 to get 01001111, which is 79. The result is -79.
- Hexadecimal, which is base 16: split the 8 bits into two groups of four, 1011 and 0001. 1011 is B and 0001 is 1, so the result is B1.

Extended ASCII is a name for several character sets that use all 8 bits. In the common one called Latin-1, number 177 is the plus-minus sign.
-->

---
minutes: 1.5
---

# Symbols are empty until we give them rules

<div class="cols">
<div class="card blue">

### Same bits, different rules

The bits can be read as **data, text, images or sounds**.

Meaning comes from the **rules of interpretation** that people create.

</div>
<div class="card orange">

### Wrong rule, wrong meaning

You wrote: **café**

Your friend sees: **cafÃ©**

The bits are the same. The text was opened with the **wrong rule**.

</div>
</div>

<div class="callout">Symbols are empty vessels. We decide what goes inside.</div>

<!--
Symbols are empty vessels: they have no meaning of their own. Meaning comes from the rules of interpretation that we create. The same bits can be seen as data, text, images or sounds.

The right side shows what happens with the wrong rule. If a text file is opened with the wrong encoding, words turn into gibberish. The word café was saved with a rule called UTF-8, which stores é as two bytes. A program that uses the older Latin-1 rule reads those two bytes as two separate characters, Ã and ©. No bit changed. Only the rule was wrong. This shows why context is so important in computer science.
-->

---
minutes: 1.5
---

# A good representation makes work easier

<div class="cols">
<div class="card orange">

### Roman numerals

<div class="sum">XLVII + XXXVIII</div>

Hard to add. Where would you start?

</div>
<div class="card blue">

### Our digits

<div class="sum">47 + 38</div>

Easy: add the ones, then the tens.

</div>
</div>

- Our choice can **simplify** or **complicate** a problem
- It shapes the **algorithms** we can build, and sometimes even **what we can solve**

<style>
.sum { margin: 6px 0; font-family: var(--slidev-font-mono); font-size: 32px; font-weight: 700; }
</style>

<!--
The choice of representation is powerful. It can simplify or complicate the problems that we want to solve.

Both sides show the same problem, 47 + 38, and the answer is 85 in both cases. With Roman numerals, XLVII + XXXVIII, there are no columns to add, so the answer LXXXV is hard to find. With our digits we add the ones, 7 + 8 = 15, write 5 and carry 1, and then add the tens, 4 + 3 + 1 = 8.

The same is true in computer science. The representation we pick shapes the algorithms we can build, and sometimes even which problems we can solve in practice.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# Why only 0 and 1?

People count with ten digits. Computers use two.

<!--
The first part answers a common question: why do computers use only two symbols, when people use ten digits?
-->

---
minutes: 1
---

# Digital computers are built on choice

At the lowest level, a computer only needs to **tell two things apart**:

<div class="pairs">
  <div class="card blue"><b>On</b><span>or</span><b>Off</b></div>
  <div class="card blue"><b>True</b><span>or</span><b>False</b></div>
  <div class="card blue"><b>Open</b><span>or</span><b>Closed</b></div>
  <div class="card blue"><b>Positive</b><span>or</span><b>Negative</b></div>
</div>

<div class="callout">Just two alternatives. That is one <b>bit</b>.</div>

<style>
.pairs { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin: 14px 0; }
.pairs .card { display: grid; grid-template-columns: 1fr 40px 1fr; padding: 16px; text-align: center; font-size: 26px; }
.pairs span { font-size: 20px; }
</style>

<!--
Computers are built on the concept of choice, the ability to distinguish one thing from another. At the most primitive level there are just two alternatives: on or off, true or false, open or closed, positive or negative.

Each of these pairs can stand for 1 and 0. One choice between two alternatives is one bit.
-->

---
minutes: 1.5
---

# Simple parts make reliable machines

<div class="cols center">
<div>

**Why two?** It is as simple as you can get!

<div class="card blue">

### Engineering principle

Build a **complex** system out of **simple** parts, not out of complex ones.

</div>
</div>
<svg viewBox="0 0 380 330" role="img" aria-label="A staircase from bits to bytes to logic gates to processors to your phone.">
  <g fill="#eef2ff" stroke="#3730a3" stroke-width="3"><rect x="4" y="266" width="200" height="54" rx="10" /><rect x="46" y="202" width="200" height="54" rx="10" /><rect x="88" y="138" width="200" height="54" rx="10" /><rect x="130" y="74" width="200" height="54" rx="10" /></g>
  <rect x="172" y="10" width="200" height="54" rx="10" fill="#fff7ed" stroke="#c2410c" stroke-width="3" />
  <g text-anchor="middle" style="font-size: 24px; font-weight: 600; fill: #0f172a"><text x="104" y="301">Bits</text><text x="146" y="237">Bytes</text><text x="188" y="173">Logic gates</text><text x="230" y="109">Processor</text><text x="272" y="45">Your phone</text></g>
</svg>
</div>

<!--
Why two alternatives? Because it is as simple as you can get. This follows an engineering principle: it is better to design a complex system out of simple components than out of complex ones. Toy bricks are a good comparison. Each brick is very simple, but you can build almost anything with enough of them.

The drawing is a staircase that starts at the bottom left. Bits make bytes. Tiny circuits called logic gates work with bits. Many logic gates make a processor, and the processor runs the phone in your pocket.
-->

---
minutes: 1.5
---

# Try it: ten levels or two?

<NoisyWire />

<!--
Why did engineers not design computers with ten voltage levels, one for each digit 0 to 9? Circuits that must perfectly tell ten levels apart are unreliable and expensive. Telling two states apart, high or low, is easy and robust.

The demo sends a signal along two wires. Electrical noise, a small disturbance that exists in every real circuit, pushes the signal down. The orange arrow shows where the signal arrives, and the receiver picks the nearest level.

On the ten-level wire we send a 6. With a little noise it arrives at 5.7 and is still read as 6. With some noise it arrives at 5.2 and is read as 5, which is wrong. With a lot of noise it arrives at 3.6 and is read as 4.

On the two-level wire we send a 1. Even with a lot of noise it arrives at 6.6, which is still much closer to the high level, so it is read as 1.

This is a simple model with a scale from 0 to 9 volts. Real chips use much smaller voltages.
-->

---
minutes: 1.5
---

# All data in a computer is in binary codes

A **binary code** is a sequence of **0s and 1s**.

<div class="cols">
<div class="card blue">

### Hardware is “bistable”

It has **two stable states**, with a big gap between them.

**0** is one state and **1** is the other.

</div>
<div class="card">

### Examples

- Full on / full off
- Charged / not charged
- Charged + / charged –
- Magnetized / not magnetized
- Magnetized clockwise / counterclockwise

</div>
</div>

<style>
.slidev-layout.slidev-layout .cols li { font-size: 21px; margin: 3px 0; }
</style>

<!--
In a computer, all data is represented in binary codes, which are sequences of 0s and 1s. All hardware components operate in a bistable environment. Bistable means having two stable states, separated by a large energy barrier, so the hardware does not slip from one state to the other by accident.

Examples of two stable states are: full on and full off, fully charged and fully discharged, charged positively and charged negatively, magnetized and not magnetized, and magnetized clockwise and magnetized counterclockwise.

Why 0 and 1? The binary number system has only two symbols, so each symbol matches one of the two states. This is a very reliable way to represent information inside a computer.

These connect to the last lecture. RAM keeps bits as electrical charge, and hard drives and tapes keep them with magnetism.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# How do pictures and sound become bits?

We measure them, many times, and store the numbers.

<!--
The second part shows how analog things, such as pictures and sound, are turned into numbers.
-->

---
minutes: 1.5
---

# To digitize is to measure many times

- **Digitize:** convert to a digital form
- **Sampling:** record analog values at fixed, separate intervals

| | What we do | How often |
| --- | --- | --- |
| **Image** | Lay a grid over it and record each cell’s color | **Resolution:** how many cells |
| **Audio** | Record the height of the sound wave | **Many times** a second |
| **Video** | Both of these, together | **Many pictures** a second |

<div class="callout">More samples: closer to the original. Too few: a distorted copy.</div>

<style>
.slidev-layout.slidev-layout table { font-size: 21px; }
.slidev-layout.slidev-layout td { padding: 8px 12px; }
</style>

<!--
To digitize means to convert something to a digital form. Sampling means recording analog values at fixed, discrete intervals. Discrete means separate, with nothing recorded in between.

For an image, we overlay a grid with a chosen resolution and sample the color or intensity, which means brightness, of each cell. For audio, we capture the amplitude, the height of the sound wave, at a chosen frequency, for example thousands of times per second. For video, we do both at chosen rates: many pictures per second, together with the sound.

The more samples we take, the closer the digital copy is to the original. With too few samples the copy is lossy, which means that information is lost, and it looks or sounds distorted.
-->

---
minutes: 2.5
---

# Images: a picture is a grid of pixels

<PixelPhoto />

<!--
Image sampling records color or intensity at fixed, discrete intervals in two dimensions, across and down. The individual recorded samples are called pixels, short for picture elements.

The photo starts with a grid of 8 by 8, which is only 64 pixels, and it is hard to recognize. With 16 by 16 there are 256 pixels, with 32 by 32 there are 1,024, and with 64 by 64 there are 4,096. By then it is clearly the Earth. With 256 by 256 there are 65,536 pixels, and the squares are too small to notice at this size.

The photo is The Blue Marble, taken by the crew of Apollo 17 on December 7, 1972. It shows Africa, Antarctica and the Arabian Peninsula. A phone camera today records millions of pixels in each photo.
-->

---
minutes: 2.5
---

# Each pixel mixes red, green and blue

<RgbMixer />

<!--
The RGB encoding scheme describes a color as a combination of red, green and blue light. One byte is used for each of the three colors, so each amount is a number from 0 to 255. One pixel needs 3 bytes, which is 24 bits.

Black is 0, 0, 0: no light at all. White is 255, 255, 255: all three at full strength. Red and green light together make yellow, 255, 255, 0. Purple is 128, 0, 128. When all three numbers are equal, the result is black, white or a shade of gray, for example 128, 128, 128.

This is different from mixing paint, because a screen adds light. The three bytes together give 256 × 256 × 256 combinations, about 16.7 million colors. The binary number on the right of each slider is the byte that is stored.
-->

---
minutes: 2
---

# Two ways to store a picture

<RasterVector />

<!--
Raster graphics store a picture as a 2D grid of pixel values. When the picture is enlarged, the squares become visible, so it loses quality. Common raster formats are JPG, PNG, GIF, TIFF and BMP. Photos are raster images.

Vector graphics store a picture as a set of functions that generate the objects in the image. The computer calculates the curve again for every size, so it stays smooth. Common vector formats are SVG, EPS, AI and PDF. A PDF can also contain raster pictures. Logos and letters are often stored as vectors.

A vector picture is easy to convert to raster: the computer calculates which pixels to color. The other direction is hard, because a program has to guess the shapes from the pixels.

The demo shows the same heart in both forms at sizes 1, 2 and 4. The raster heart uses a grid of 24 by 24 pixels.
-->

---
minutes: 13.5
---

# Watch: a photo is really a spreadsheet

<div class="video">

<iframe src="https://www.youtube-nocookie.com/embed/UBX2QQHlQ_I" title="Stand-up comedy routine about Spreadsheets, by Matt Parker" allow="fullscreen; encrypted-media; picture-in-picture" allowfullscreen></iframe>

<p class="small">Matt Parker, “Stand-up comedy routine about Spreadsheets” (13 min). <a href="https://www.youtube.com/watch?v=UBX2QQHlQ_I" target="_blank">Watch on YouTube</a></p>

</div>

<style>
.video { text-align: center; }
.video iframe { display: block; height: 366px; aspect-ratio: 16 / 9; margin: 0 auto 8px; border: 1px solid #cbd5e1; border-radius: 14px; background: #0f172a; }
.slidev-layout.slidev-layout .video .small { margin: 0; font-size: 19px; }
</style>

<!--
Matt Parker is a mathematician and comedian. In this routine from his channel Stand-up Maths, he turns a digital photo into a spreadsheet.

The idea connects to the last three slides. A photo is a grid of pixels, and each pixel is three numbers: red, green and blue. A spreadsheet is also a grid of numbers. When the cells are colored by their numbers, the spreadsheet shows the photo.
-->

---
minutes: 1.5
---

# Sound is a wave of vibration in the air

<div class="waves">
<div class="card blue">

### Height (amplitude) is loudness

<svg viewBox="0 0 400 150" role="img" aria-label="Two waves with the same width: a low one is quieter and a tall one is louder.">
  <path d="M10 60 H180 M220 60 H390" stroke="#94a3b8" stroke-width="2" />
  <path d="M10 60 C24 40 38 40 52 60 S81 80 95 60 S123 40 137 60 S166 80 180 60" fill="none" stroke="#c2410c" stroke-width="5" />
  <path d="M220 60 C234 -14 248 -14 262 60 S291 134 305 60 S333 -14 347 60 S376 134 390 60" fill="none" stroke="#c2410c" stroke-width="5" />
  <g text-anchor="middle" style="font-size: 24px; fill: #0f172a"><text x="95" y="143">Quieter</text><text x="305" y="143">Louder</text></g>
</svg>

</div>
<div class="card blue">

### Closer waves mean a higher pitch

<svg viewBox="0 0 400 150" role="img" aria-label="Two waves with the same height: a wide one has lower pitch and a narrow one has higher pitch.">
  <path d="M10 60 H180 M220 60 H390" stroke="#94a3b8" stroke-width="2" />
  <path d="M10 60 C38 5 67 5 95 60 S152 115 180 60" fill="none" stroke="#c2410c" stroke-width="5" />
  <path d="M220 60 C227 5 234 5 241 60 S255 115 262 60 S277 5 284 60 S298 115 305 60 S319 5 326 60 S340 115 347 60 S362 5 369 60 S383 115 390 60" fill="none" stroke="#c2410c" stroke-width="5" />
  <g text-anchor="middle" style="font-size: 24px; fill: #0f172a"><text x="95" y="143">Lower pitch</text><text x="305" y="143">Higher pitch</text></g>
</svg>

</div>
</div>

- We can **graph** the wave to see the sound
- **Sampling:** record the wave’s height at fixed, separate moments

<style>
.waves { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 14px; }
.waves .card { padding: 10px 16px; }
.waves h3 { font-size: 21px; white-space: nowrap; }
.waves svg { width: 100%; }
</style>

<!--
Sounds are literally waves of vibration in the air. We can graph those waves to get a picture of the sound. You can feel the vibration if you touch your throat while you hum.

The left card shows amplitude, the height of the wave. A low wave is a quieter sound and a tall wave is a louder one. The right card shows pitch, how high or low a sound is. When the waves are farther apart the pitch is lower, like a bass guitar. When they are closer together the pitch is higher, like a whistle.

To store sound, we sample it: we record the value of the wave at fixed, discrete intervals.
-->

---
minutes: 3
---

# Try it: turn a sound into numbers

<SoundSampler />

<!--
The sampling rate is the frequency at which the waveform is measured, which means how many samples are taken each second. More samples give a more accurate waveform. The bit depth is the number of bits per sample. More bits give a more accurate amplitude, because each sample can have more different heights.

The demo starts with 8 samples of 2 bits. Each bar can have only 4 heights, so the bars follow the wave badly. With 16 samples the shape is better. With 64 samples and 8 bits there are 256 possible heights, and the bars are very close to the wave.

Better quality needs more bits: 8 samples of 2 bits are 16 bits, while 64 samples of 8 bits are 512 bits.

For comparison, a music CD uses 44,100 samples per second, with 16 bits for each sample and two channels, left and right.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# How does text become bits?

Every character gets its own number.

<!--
The third part is about text. The idea is simple: give every character a number, and store the number in bits.
-->

---
minutes: 1.5
---

# ASCII gives every character a number

<div class="cols center">
<div>

- **ASCII** is a code from the 1960s
- It has **128** characters: English letters, digits, punctuation and control codes
- Each one fits in **one byte**

<a href="https://www.ascii-code.com/" target="_blank">See the full table at ascii-code.com</a>

</div>
<div>

| Character | Number | Bits |
| --- | --- | --- |
| **A** | 65 | `01000001` |
| **B** | 66 | `01000010` |
| **a** | 97 | `01100001` |
| **7** | 55 | `00110111` |
| **space** | 32 | `00100000` |

</div>
</div>

<div class="callout">To a computer, <b>A</b> and <b>a</b> are different characters.</div>

<!--
ASCII stands for American Standard Code for Information Interchange. It was first published in 1963. It gives a number from 0 to 127 to each of 128 characters: the English letters, digits, punctuation marks, the space, and control codes such as "new line". The numbers need 7 bits, and they are normally stored in one byte, with a 0 in front.

The table shows five examples. Capital A is 65 and B is 66, so the letters are in order. Small a is 97, a different number from capital A. The character 7 has the number 55: the symbol 7 in a text is not the same as the number seven.

Extended ASCII uses the eighth bit to add 128 more characters, such as the plus-minus sign from the start of the lecture.

The link opens the complete table.
-->

---
minutes: 2.5
---

# Try it: see the numbers behind your text

<TextCodes />

<!--
Each character that is typed shows its number and its bits. "Hi" is 72 and 105. "hi" is 104 and 105: only the first number changed, because a capital H and a small h are different characters.

In "7 + 1" there are five characters, because the two spaces also have a number, 32.

The letter é, the Chinese character 你 (it means "you") and the smiling face are not in ASCII. Unicode gives them the numbers 233, 20,320 and 128,512. In the common storage rule UTF-8 they need 2, 3 and 4 bytes.

Some emoji, such as flags and families, are built from several characters, so they take several boxes.
-->

---
minutes: 1.5
---

# Unicode has room for everyone’s writing

<div class="cols">
<div class="card orange">

### ASCII

**128** characters, made for English

No **é**, **ñ**, **ş**, **你**, **م** or **😀**

</div>
<div class="card blue">

### Unicode

Over **150,000** characters, for writing systems around the world

**One number** for each character, on every device

</div>
</div>

- The first 128 Unicode numbers are the **same as ASCII**
- **Emoji** are Unicode characters too

<a href="https://www.unicode.org/standard/WhatIsUnicode.html" target="_blank">Read “What is Unicode?” at unicode.org</a>

<!--
ASCII was made for English, with only 128 characters. It has no é, no Spanish ñ, no Turkish ş, no Chinese or Arabic characters, and no emoji. In the past, different countries used different codes, and text often became unreadable when it moved from one computer to another.

Unicode solves this problem. It gives one number to every character, no matter which device, program or language is used. It has more than 150,000 characters. The first 128 are the same as ASCII, so plain English text in ASCII is also correct in UTF-8, the most common way to store Unicode.

This is also a question of fairness. When a code leaves out a language, its speakers cannot write their own names correctly on a computer.

The link opens an explanation by the organization that maintains Unicode.
-->

---
minutes: 2
---

# Practice: picture, sound or text?

<SortIt
  :bins="['Picture', 'Sound', 'Text']"
  :items="[
    { text: 'Three bytes: 255, 255, 0', bin: 0, why: 'Red and green make a yellow pixel.' },
    { text: '44,100 samples every second', bin: 1, why: 'This is the sampling rate of a music CD.' },
    { text: 'The number 65 means the letter A', bin: 2, why: 'This is the ASCII code.' },
    { text: 'Bit depth: how exactly each height is stored', bin: 1, why: 'The heights are samples of a sound wave.' },
    { text: 'A grid of pixels', bin: 0, why: 'This is raster graphics.' },
  ]"
/>

<!--
1. Three bytes, 255, 255, 0, describe a picture: one yellow pixel in RGB.
2. 44,100 samples every second is sound. It is the sampling rate of a music CD.
3. The number 65 for the letter A is text, in ASCII and also in Unicode.
4. Bit depth belongs to sound. It is the number of bits for each sample, so it decides how exactly the height of the wave is stored.
5. A grid of pixels is a picture stored as raster graphics.

All five are stored as bits. The rule tells the computer which kind of information they are.
-->

---
hide: true
minutes: 0
---

# How this lecture connects to CS2023

| In this lecture | CS2023 knowledge unit |
| --- | --- |
| Binary codes, bits and bytes | AR-Representation 2 (CS Core) |
| One byte read as different integers (preview) | AR-Representation 3 (CS Core) |
| Pictures, sound and text as bits; Unicode | AR-Representation 5, 6 (CS Core) |
| Resolution and pixels; raster and vector | GIT-Fundamentals 2, 4 (CS Core) |
| Sampling; RGB color | GIT-Fundamentals 5, 6 (CS Core) |

- **Dispositions:** self-directed, proactive (AR)

<p class="small">Numbers are topic numbers. Checked against the CS2023 Body of Knowledge (csed.acm.org). Introductory coverage; not full CS Core or KA Core treatment.</p>

<style>
.slidev-layout.slidev-layout table { font-size: 20px; }
.slidev-layout.slidev-layout li { font-size: 21px; }
.slidev-layout.slidev-layout .small { font-size: 18px; }
</style>

<!--
How this lecture maps to Computer Science Curricula 2023 (CS2023), checked against the Body of Knowledge published at csed.acm.org.

AR-Representation, topic 2, is bits, bytes and words. Topic 3 is unsigned, signed and two's complement representations, which are only previewed here. Topic 5 is the representation of non-numeric data, and topic 6 includes UTF data types. GIT-Fundamentals, topic 2, includes resolution and pixels, topic 4 is standard image formats, raster and vector, topic 5 is the digitization of analog data, including sampling and quantization, and topic 6 is color models, including RGB.

The coverage is introductory and does not complete any CS Core or KA Core unit.
-->

---
minutes: 0.5
---

# Coming up: Chapter 2, continued

<div class="cols">
<div class="card blue">

### Next time

- Chapter 2, continued
- How computers store **numbers**, even negative ones

</div>
<div class="card orange">

### Try it at home

- Write your **name** in ASCII numbers
- Is every letter of it in ASCII?

</div>
</div>

<Credit />

<!--
The next lecture continues Chapter 2 and explains how numbers are stored, including the negative numbers from the start of this lecture.

Two optional questions for home. The first is to write your name in ASCII numbers, with the table at ascii-code.com. For example, Ada is 65, 100, 97. The second is to check whether ASCII has every letter of your name. Letters with accents and letters from other writing systems need Unicode.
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
