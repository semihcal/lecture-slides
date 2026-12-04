---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1600 – Sound, Sampling and StdAudio
info: |
  Sound is a wave: its frequency sets the pitch and its amplitude sets the
  volume. A computer stores sound as an array of samples, 44,100 per
  second. We use the StdAudio class to read, play, generate, and rearrange
  sound with arrays and loops.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1600</div>

# Sound is <span class="hl">44,100 numbers</span> a second

<p class="cover-course">Introduction to Programming</p>

<div class="cover-topics">
  <span>Frequency</span>
  <span>Amplitude</span>
  <span>Sampling</span>
  <span>StdAudio</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <line x1="10" y1="160" x2="310" y2="160" stroke="#cbd5e1" stroke-width="2" />
    <path d="M10 160 C 47 40, 85 40, 122 160 S 197 280, 235 160 S 290 70, 310 110" fill="none" stroke="#3730a3" stroke-width="4" />
    <g fill="#c2410c">
      <circle cx="10" cy="160" r="6" /><circle cx="47" cy="85" r="6" /><circle cx="85" cy="85" r="6" /><circle cx="122" cy="160" r="6" /><circle cx="160" cy="235" r="6" /><circle cx="197" cy="235" r="6" /><circle cx="235" cy="160" r="6" /><circle cx="272" cy="96" r="6" />
    </g>
    <text x="160" y="300" text-anchor="middle" class="cover-art-obj" style="font-size: 20px">samples[i]</text>
  </svg>
</div>
</div>

<!--
This lecture has three parts. First, sound: a wave, whose frequency is its pitch and whose amplitude is its volume. Second, digital sampling: how a computer stores a wave as a series of numbers, 44,100 of them per second. Third, the StdAudio class, which reads, saves, and plays sound as an array of doubles, and some examples of changing sound with loops.

The drawing on the right is a wave, drawn as a smooth indigo curve, with orange dots placed on it at equal steps. Each dot is one sample: the height of the wave at that moment, stored as one element of an array, samples[i].

CS2023 mapping (indicative, introductory coverage): primary knowledge area is Software Development Fundamentals (SDF) for arrays and loops; secondary are Architecture and Organization (AR) for digital representation of analog data, and Graphics and Interactive Techniques (GIT) for audio as media.
-->

---
hide: true
minutes: 1
---

# By the end of today, you can do four things

<div class="card">

- **Relate** frequency to pitch and amplitude to volume <span class="tag">GIT</span>
- **Explain** how sampling turns a wave into an array of doubles <span class="tag">AR</span>
- **Read, play, and save** sound with StdAudio <span class="tag">SDF</span>
- **Generate** and **rearrange** sound with loops over an array <span class="tag">SDF</span>

</div>

<!--
These are the four objectives for today. The tags are CS2023 knowledge area codes: GIT is Graphics and Interactive Techniques, AR is Architecture and Organization, and SDF is Software Development Fundamentals.
-->

---
minutes: 2
---

# Predict first: what is the frequency of the A one octave above A440?

<div class="cols wide-left center">
<div>

- A440 is the A that orchestras tune to: **440 Hz**
- One octave up is the **same note, higher**

<p class="small">Decide with a neighbor, then click.</p>

</div>
<div>

<Quiz
  :options="['452 Hz', '660 Hz', '880 Hz']"
  :answer="2"
  explain="880 Hz. Going up one octave doubles the frequency; going down one octave halves it."
/>

</div>
</div>

<!--
A440 is the A above middle C, the note orchestras tune to, which vibrates 440 times per second, 440 hertz. What is the frequency of the A one octave above it?

The answer is 880 Hz. Going up one octave doubles the frequency, and going down one octave halves it, so the A below is 220 Hz. Notes an octave apart sound like the "same" note because their waves line up: every second peak of the higher wave meets a peak of the lower one.

452 Hz adds a small step, like one or two half-steps. 660 Hz multiplies by 1.5, which is the note E, a fifth above.
-->

---
minutes: 1
---

# Last time: do-while loops and introduction to arrays

<div class="cols center">
<div class="card blue">

### do-while loops

- Body first, condition after

</div>
<div class="card orange">

### Arrays

- `new int[100]`
- Indexes 0 to length − 1

</div>
</div>

<!--
What did we talk about last time? do-while loops, which run their body before checking the condition. And an introduction to arrays: declaring and creating them, indexing from 0 to length minus 1, default values, and how they sit in memory.
-->

---
layout: center
class: text-center
minutes: 1
---

# Questions about last time?

<!--
Time for questions about last lecture: do-while loops and arrays.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# Sound

A wave with a frequency and an amplitude.

<!--
Part 1 of 3. What sound is, physically.
-->

---
minutes: 1.5
---

# Like light, sound is a wave

- Sound is usually transmitted as a **compression** wave
- In contrast, light is a **transverse** wave
- It doesn't really matter: we can pretend sound is a transverse wave

<svg viewBox="0 0 600 120" class="tw" role="img" aria-label="A wave drawn as a smooth up-and-down curve along a horizontal line.">
  <line x1="0" y1="60" x2="600" y2="60" class="tw-ax" />
  <path d="M0 60 C 50 0, 100 0, 150 60 S 250 120, 300 60 S 400 0, 450 60 S 550 120, 600 60" class="tw-w" />
</svg>

<style>
.tw { width: 100%; height: 130px; margin-top: 10px; }
.tw-ax { stroke: #cbd5e1; stroke-width: 2; }
.tw-w { fill: none; stroke: var(--c-accent); stroke-width: 4; }
</style>

<!--
Like light, sound is a wave. For the physics buffs: sound is usually transmitted as a compression wave, also called longitudinal: air molecules are pushed together and pulled apart along the direction the sound travels. In contrast, light is a transverse wave: it oscillates at right angles to its direction of travel, like a rope shaken up and down.

It doesn't really matter for us: we can pretend that sound is a transverse wave and draw it as the familiar up-and-down curve shown, where the height means how compressed the air is at each moment.
-->

---
minutes: 2
---

# Frequency: the higher the frequency, the higher the note

<div class="cols center">
<div>

- The human ear hears about **12 Hz to 20,000 Hz**
- The A an octave above A440 has **twice** the frequency
- Each **half-step** multiplies the frequency by about **1.06**

</div>
<div>

| Note | Frequency (Hz) |
| --- | --- |
| A | 440 |
| B | 493.88 |
| C | 523.25 |
| D | 587.33 |
| E | 659.26 |
| F | 698.46 |
| G | 783.99 |
| A | 880 |

</div>
</div>

<style>
table { font-size: 19px !important; }
td, th { padding-top: 2px !important; padding-bottom: 2px !important; }
</style>

<!--
Frequency is how many times per second the wave repeats, measured in hertz. The human ear can hear between about 12 Hz and 20,000 Hz; 20 Hz is the more commonly quoted lower limit, and the upper limit drops with age. The higher the frequency of the wave, the higher the note.

The table lists the notes from A440 up to the next A: A at 440 Hz, B at 493.88, C at 523.25, D at 587.33, E at 659.26, F at 698.46, G at 783.99, and A at 880. Note, ha ha, that the A an octave above A440 has twice the frequency. An octave has 12 half-steps, and each half-step is an increase in the frequency by a factor of about 1.06: precisely, the twelfth root of 2, about 1.0595, so that twelve of them multiply to exactly 2.
-->

---
minutes: 2
---

# Example of frequency change: double the frequency, one octave up

<WaveDemo mode="freq" />

<!--
We can take a sound and reproduce it at double the frequency. The interactive draws 5 milliseconds of two waves: A440 on top, and the same note at 880 Hz below it. In the same width, the 880 Hz wave has twice as many peaks. The Play buttons play each for one second; the second sounds like the same note, one octave higher. (Sound plays only in the window where the button is pressed.)

Note that, to have the sound fill the same amount of time, we have to add twice as much information: twice as many ups and downs per second.
-->

---
minutes: 1.5
---

# Amplitude: the larger the amplitude, the louder the sound

<div class="cols center">
<div>

- The **amplitude** of a wave is the distance from its **trough** to its **peak**
- In sound, amplitude is a measure of **volume**

</div>
<div>
<svg viewBox="0 0 320 186" class="amp" role="img" aria-label="A wave with a double-headed arrow from its lowest point, the trough, to its highest point, the peak, labeled Amplitude.">
  <defs>
    <marker id="amp-a" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" fill="#c2410c" />
    </marker>
  </defs>
  <path d="M0 90 C 40 10, 80 10, 120 90 S 200 170, 240 90 S 300 30, 320 50" class="amp-w" />
  <line x1="180" y1="152" x2="180" y2="28" class="amp-ar" marker-start="url(#amp-a)" marker-end="url(#amp-a)" />
  <line x1="60" y1="30" x2="200" y2="30" class="amp-g" />
  <line x1="150" y1="150" x2="220" y2="150" class="amp-g" />
  <text x="192" y="176" class="amp-t">Amplitude</text>
</svg>
</div>
</div>

<style>
.amp { width: 100%; max-height: 200px; }
.amp-w { fill: none; stroke: var(--c-accent); stroke-width: 4; }
.amp-ar { stroke: var(--c-accent-2); stroke-width: 3; }
.amp-g { stroke: #94a3b8; stroke-width: 1.5; stroke-dasharray: 5 4; }
.amp-t { font-size: 20px; font-weight: 700; fill: var(--c-accent-2); }
</style>

<!--
The amplitude of a wave is the distance from the trough of the wave, its lowest point, to its peak, its highest point. (In physics, amplitude often means half of that, from the middle line to the peak; either way, a bigger wave has a bigger amplitude.) The diagram shows a wave with dashed lines at its peak and its trough, and an orange double-headed arrow between them labeled Amplitude.

In sound, amplitude is a measure of volume: the larger the amplitude, the louder the sound, because the air is pushed harder.
-->

---
minutes: 2
---

# Example of amplitude change: half the amplitude, half as loud

<WaveDemo mode="amp" />

<!--
We can take a sound and make it with half the amplitude. The interactive draws A440 at full amplitude on top, and A440 at half the amplitude below. The peaks line up exactly: the frequency is the same, so the pitch is the same, but the second wave is half as tall, so it is half as loud. In an array of samples, halving the amplitude means multiplying every sample by 0.5.
-->

---
minutes: 2
---

# Real sounds: many messy waves added together

<div class="cols center" style="grid-template-columns: 0.8fr 1.2fr">
<div>

- A sine wave is a **pure tone**
- No real instrument plays one
- Even the purest real sound has **overtones** and **harmonics**

</div>
<div>

<WaveDemo mode="real" />

</div>
</div>

<!--
Something that looks like a sine wave is called a pure tone. No real instruments play anything like that: even the purest real sound has overtones and harmonics, extra waves at 2, 3, 4, and more times the main frequency. Real sound is the result of many messy waves added together, and the mix of harmonics is what makes a flute sound different from a violin playing the same note.

The interactive starts with a pure 220 Hz tone. The checkboxes add harmonics at 440, 660, 880, and 1,100 Hz, each quieter than the last; the drawing shows their sum, which becomes less smooth with each one, and the Play button lets you hear the tone get richer, more like a real instrument.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# Digital sampling

Storing a wave as numbers.

<!--
Part 2 of 3. How a computer stores sound.
-->

---
minutes: 1.5
---

# Sampling: approximate a wave with a series of numbers

- A computer cannot record a wave form **directly**
- As usual, we must store it as a **series of numbers**
- The numbers approximate the **heights of the wave** at various points

<!--
On a computer, we cannot record a wave form directly: a wave is continuous, with a height at every instant, and memory holds a finite list of numbers. As usual, we have to figure out a way to store a wave as a series of numbers. We are going to use these numbers to approximate the heights of the wave at various points in time.
-->

---
minutes: 1.5
---

# Sample rate: 44,100 slices per second

- **Hertz** (Hz) means a number of times per second, equivalent to s<sup>−1</sup>
- We break the wave into lots of **slices**
- **44,100** slices in a second: we are slicing at **44,100 Hz**

<div class="callout">44,100 is a bit more than twice 20,000 Hz, the highest frequency we can hear.</div>

<!--
As we all know by now, hertz is a unit that means a number of times per second; equivalent to hertz is seconds to the minus 1. We are going to break down the wave into lots of slices: 44,100 slices in a second. Thus, we are slicing, or sampling, at 44,100 Hz, the rate used on audio CDs.

Why 44,100? To capture a wave, you need at least two samples per cycle, one for each peak and trough. The highest frequency people can hear is about 20,000 Hz, so the sample rate must be more than 40,000 per second; 44,100 gives a little room.
-->

---
minutes: 1
---

# Sample values: each height is a sample

- Slice up the wave and **record its height**
- Each height value is called a **sample**
- **44,100 samples per second** give a pretty accurate picture of the wave

<!--
We slice up a wave and record the height of the wave at each slice. Each height value is called a sample. By getting 44,100 samples per second, we get a pretty accurate picture of the wave: enough that played back, it sounds the same as the original to human ears.
-->

---
minutes: 3
---

# Try it: more samples give a better picture of the wave

<SamplingDemo />

<!--
The interactive shows one cycle of a wave, drawn as a dashed gray curve. The slider sets how many samples are taken per cycle, from 3 to 40. Each sample is an orange dot with a line down to the axis, and the solid indigo line joins the dots: that is the shape the samples describe. Below, the first sample values are listed, as the doubles that would be stored in the array.

With only 3 or 4 samples per cycle, the indigo line misses the small wiggles in the wave entirely. With 20 or more, it follows the wave closely. At 44,100 samples per second, a 440 Hz note gets about 100 samples per cycle.
-->

---
minutes: 1.5
---

# Sample format: doubles from −1.0 to 1.0, stored in an array

- Many formats exist; ours records each sample as a **double**
- Minimum **−1.0**, maximum **1.0**
- A series of samples equal to **0.0** is **silence**
- Our samples are stored in an **array**: `double[]`

<!--
There are many different formats for sampling audio. In our system, each sample will be recorded as a double. The minimum value of a sample will be -1.0 and the maximum value is 1.0; values outside that range are clipped, which sounds distorted. A series of samples with value 0.0 represents silence: no movement of the air. Our samples will be stored in an array of doubles, so all the array tools from last lecture apply: new double[44100] is one second of silence.
-->

---
minutes: 2
---

# Check: how many samples are in 3 seconds of sound?

<div class="cols wide-left center">
<div>

- Sample rate: **44,100** per second
- One double per sample

```java
double[] clip = new double[?];
```

</div>
<div>

<Quiz
  :options="['44,100', '132,300', '14,700']"
  :answer="1"
  explain="132,300. 3 seconds × 44,100 samples per second = 132,300 samples, so the array needs 132,300 elements."
/>

</div>
</div>

<!--
At 44,100 samples per second, with one double per sample, how many elements does an array need for 3 seconds of sound?

The answer is 132,300: 3 times 44,100. Each double takes 8 bytes, so that is about a megabyte of memory for 3 seconds, which is why compressed formats like MP3 exist. 44,100 is one second. 14,700 divides by 3 instead of multiplying.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# The StdAudio class

Sound as one array of doubles.

<!--
Part 3 of 3. The StdAudio class.
-->

---
minutes: 1.5
---

# StdAudio: read and write WAV files as a single array

- Audio on Windows is often stored in a **WAV** file
- Simpler than MP3: **no compression**
- But it has **two channels** (stereo) and many sample rates and formats
- StdAudio always gives you **one array**, sampled at **44,100 Hz**

<!--
Audio data on Windows machines is sometimes stored in a WAV file. A WAV file is much simpler than an MP3 because it has no compression: it stores the samples directly. Even so, it contains two channels, for stereo, and can have many different sample rates and formats for recording sound. The StdAudio class lets you read and write a WAV file easily and always deal with a single array of sound, sampled at 44,100 Hz, with values from -1.0 to 1.0.
-->

---
minutes: 2
---

# StdAudio methods: everything you'd want to do with sound

| Method | Use |
| --- | --- |
| `double[] read(String file)` | Read a WAV file into an array of doubles |
| `void save(String file, double[] input)` | Save an array of samples into a WAV file |
| `void play(String file)` | Play a WAV file |
| `void play(double[] input)` | Play an array of samples |

<p class="small">To do interesting things, manipulate the array. Add <code>StdAudio.java</code> to your project first.</p>

<!--
The StdAudio methods: everything you'd want to do with sound. read takes a file name and gives back an array of doubles, the samples. save takes a file name and an array of samples, and writes a WAV file. play has two versions: one plays a WAV file by name, and the other plays an array of samples. All are called with the class name, as in StdAudio.play(samples).

To do interesting things, you have to manipulate the array of samples between reading and playing: louder, softer, backwards, faster. Make sure you added StdAudio.java to your project before trying to use it; it is not part of standard Java.
-->

---
minutes: 2
---

# StdAudio example: load a file into an array

```java
String file = "song.wav";
double[] samples = StdAudio.read(file);
```

<div class="arr">
<span v-for="(v, k) in [-.9,-.7,-.6,-.4,-.2,-.1,.1,.2,.3,.4,.5,.6,.6,.5,.4,.3,.2,0,-.2,-.4]" :key="k">{{ String(v).replace('0.', '.') }}</span>
</div>

<p class="small">If the song has a wave like this, perhaps <code>samples</code> will contain these values.</p>

<style>
.arr { display: grid; grid-template-columns: repeat(20, 1fr); margin-top: 16px; border: 2px solid var(--c-accent); }
.arr span { font-family: var(--slidev-font-mono, monospace); font-size: 18px; text-align: center; padding: 8px 0; border-right: 1px solid var(--c-accent); background: var(--c-accent-soft); }
.arr span:last-child { border-right: 0; }
</style>

<!--
Let's load a file into an array. file holds the name "song.wav", and StdAudio.read(file) reads it and gives back an array of doubles, stored in samples. No size is written: read creates an array exactly as long as the song.

If the song has a wave that rises and falls, perhaps samples will contain the values in the row shown: -0.9, -0.7, -0.6, -0.4, -0.2, -0.1, then rising through 0.1, 0.2, 0.3, 0.4, 0.5 to 0.6, 0.6, then falling through 0.5, 0.4, 0.3, 0.2, 0, -0.2, -0.4. Twenty samples is less than half a millisecond of sound; a real song has millions.
-->

---
minutes: 1
---

# StdAudio example: play the samples

```java
StdAudio.play(samples);
```

<div class="callout">Between <code>read</code> and <code>play</code>, a loop can change any sample.</div>

<!--
With the audio samples loaded into the array named samples, we can play them with StdAudio.play(samples). The interesting part is what can happen in between: a loop that multiplies every sample by 0.5 halves the volume, as in the amplitude example.
-->

---
minutes: 3
---

# Generating sound: one second of A440 from scratch

```java {1|2-5|3-4|6}
double[] sound = new double[StdAudio.SAMPLE_RATE + 1];
for (int i = 0; i < sound.length; ++i) {
    sound[i] = Math.sin(2 * Math.PI * i * 440
                        / StdAudio.SAMPLE_RATE);
}
StdAudio.play(sound);
```

<!--
Or, we could generate sound from scratch with StdAudio. This example, from a book somewhere, creates 1 second of the pitch A440.

Line 1 creates an array of StdAudio.SAMPLE_RATE + 1 doubles: SAMPLE_RATE is 44,100, so one second of sound, plus one sample. Lines 2 to 4 loop over every index. Line 3 computes the height of a 440 Hz sine wave at sample i: i divided by SAMPLE_RATE is the time in seconds, multiplying by 440 counts the cycles completed by then, and multiplying by 2 pi turns cycles into the angle that Math.sin expects. The result is between -1 and 1, exactly the sample range. Line 5 plays it: a pure A440 tone, like the first wave in Part 1.

Changing 440 changes the pitch; multiplying the sine by 0.5 halves the volume.
-->

---
minutes: 3
---

# Breaking a sound into parts: second half first, then first half

```java
double[] samples = StdAudio.read(file);
double[] switched = new double[samples.length];
for (int i = 0; i < samples.length / 2; ++i)
    switched[i + samples.length / 2] = samples[i];
for (int i = samples.length / 2; i < samples.length; ++i)
    switched[i - samples.length / 2] = samples[i];
StdAudio.play(switched);
```

<p class="small">What if we wanted to play the second half of a sound followed by the first half? I know, why would we want to do that?</p>

<style>
.slidev-layout .slidev-code { font-size: 19px !important; }
</style>

<!--
What if we wanted to play the second half of a sound followed by the first half? I know: why would we want to do that? It shows how to move data between positions in arrays.

The code reads the samples and creates switched, a new array of the same length, full of 0.0. The first loop goes through the first half of samples, i from 0 to half the length, and copies each sample into switched at i plus half the length: the first half of the sound lands in the second half of switched. The second loop goes through the second half of samples and copies each to i minus half the length: the second half lands at the start. Then switched is played.

A detail for odd lengths: length / 2 is integer division, so for 21 samples the halves are 10 and 11, the second loop overwrites switched[10], and the last element of switched stays 0.0. For a real song, that one silent sample cannot be heard.
-->

---
minutes: 3
---

# Try it: switch the halves of the 20 samples

<HalvesDemo />

<!--
The interactive shows the 20 samples from the earlier example as bars, with the first half in indigo and the second half in orange, and the switched array below, starting as 20 zeros. "Run next loop" runs the first loop, copying the indigo first half to the right half of switched, and then the second loop, copying the orange second half to the left half. At the end, switched holds the second half followed by the first half, and the colors show where each sample came from.
-->

---
hide: true
minutes: 2
---

# Five things to remember from today

- **Frequency** sets the pitch: an octave up doubles it
- **Amplitude** sets the volume
- Sampling: **44,100** heights per second, each a double from −1.0 to 1.0
- `StdAudio.read`, `save`, and `play` work with a `double[]`
- Loops over the array **generate** or **rearrange** sound

<!--
Summary. One: frequency sets the pitch, and going up an octave doubles it. Two: amplitude sets the volume. Three: sampling stores 44,100 heights per second, each a double from -1.0 to 1.0. Four: StdAudio's read, save, and play work with an array of doubles. Five: loops over that array can generate new sound or rearrange existing sound.
-->

---
hide: true
minutes: 0
---

# How this lecture connects to CS2023

<div class="card small" style="color: var(--c-ink)">

- **Primary area:** Software Development Fundamentals (SDF)
- **Related areas:** Architecture and Organization (AR), Graphics and Interactive Techniques (GIT)
- **Competency:** represent sound as sampled data and process it with arrays and loops
- **Dispositions:** meticulous, persistent
- **Society and ethics:** not covered in this lecture
- **Accessibility:** labeled diagrams, text alternatives, full speaker notes

</div>

<p class="small">Indicative mapping. Introductory coverage; not full CS Core or KA Core treatment.</p>

<!--
This slide records how this lecture maps to Computer Science Curricula 2023 (CS2023), the ACM, IEEE Computer Society, and AAAI curricular guidelines.

The knowledge area mapping is indicative and has not been checked against the official Body of Knowledge at csed.acm.org. This lecture is introductory coverage and does not claim to satisfy CS Core or KA Core.
-->

---
minutes: 1
---

# Next time: more array examples

<div class="cols">
<div class="card blue">

### Next time

- More array examples

</div>
<div class="card orange">

### Reminders

- Keep reading Chapter 6

</div>
</div>

<Credit />

<!--
Next time: more array examples. Reminder: keep reading Chapter 6 of the textbook.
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
