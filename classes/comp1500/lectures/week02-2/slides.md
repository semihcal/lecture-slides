---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1500 – Storage, Moore's Law and Digital Information
info: |
  Why does an unsaved essay disappear when the power goes out? You will see
  where a computer keeps things, why computers keep getting better, and how
  everything becomes 0s and 1s.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1500</div>

# Computers keep everything as <span class="hl">0s and 1s</span>

<p class="cover-course">Introduction to Computer Science</p>

<div class="cover-topics">
  <span>RAM and storage</span>
  <span>Moore's Law</span>
  <span>Bits</span>
  <span>Analog and digital</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <defs>
      <marker id="cover-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto">
        <path d="M0,0 L10,5 L0,10 z" fill="#3730a3" />
      </marker>
    </defs>
    <path d="M10 70 C40 0 75 0 105 70 S170 140 200 70 S265 0 310 70" fill="none" stroke="#c2410c" stroke-width="7" stroke-linecap="round" />
    <path d="M160 130 V178" fill="none" stroke="#3730a3" stroke-width="5" marker-end="url(#cover-arrow)" />
    <g fill="#eef2ff" stroke="#3730a3" stroke-width="4">
      <rect x="10" y="190" width="68" height="76" rx="10" /><rect x="88" y="190" width="68" height="76" rx="10" /><rect x="166" y="190" width="68" height="76" rx="10" /><rect x="244" y="190" width="68" height="76" rx="10" />
    </g>
    <text x="44" y="242" text-anchor="middle" class="cover-art-obj" style="font-size: 40px">0</text>
    <text x="122" y="242" text-anchor="middle" class="cover-art-obj" style="font-size: 40px">1</text>
    <text x="200" y="242" text-anchor="middle" class="cover-art-obj" style="font-size: 40px">1</text>
    <text x="278" y="242" text-anchor="middle" class="cover-art-obj" style="font-size: 40px">0</text>
  </svg>
</div>
</div>

<!--
This lecture has three topics: where a computer keeps information, why computers became so small and fast, and how information is represented inside a computer.

The drawing on the right shows a smooth orange wave, an arrow pointing down, and four boxes with 0, 1, 1, 0. The smooth wave stands for the world around us. The boxes stand for how a computer stores it.

CS2023 areas: Architecture and Organization (AR), Graphics and Interactive Techniques (GIT), and Society, Ethics, and the Profession (SEP).
-->

---
minutes: 1
---

# By the end of today, you can do four things

<div class="card">

- **Compare** RAM and storage, and choose the right one <span class="tag">AR</span>
- **Explain** direct and sequential access <span class="tag">AR</span>
- **Describe** Moore’s Law and what it changed <span class="tag">SEP</span>
- **Tell** analog from digital information <span class="tag">GIT</span>

</div>

<div class="callout">Last time: inside the computer. Today: what it keeps, and how.</div>

<!--
There are four goals. Compare RAM and storage and choose the right one for a task. Explain the difference between direct and sequential access. Describe Moore's Law and what it changed in everyday life. Tell the difference between analog and digital information.

The labels are CS2023 area codes. AR is Architecture and Organization, SEP is Society, Ethics, and the Profession, and GIT is Graphics and Interactive Techniques, the area that includes turning analog information into digital information.
-->

---
minutes: 2.5
---

# Warm-up: true or false?

<SortIt
  :bins="['True', 'False']"
  :items="[
    { text: 'A computer accepts input, processes it, stores information and produces output.', bin: 0, why: 'That is our definition of a computer.' },
    { text: 'A program and its data are kept in the same memory.', bin: 0, why: 'This is the stored program idea in the von Neumann design.' },
    { text: 'To add 2 + 3, the Control Unit does the addition.', bin: 1, why: 'The ALU adds. The Control Unit fetches and decodes the instruction.' },
    { text: 'The Control Unit and the ALU together make the CPU.', bin: 0, why: 'One directs the work and the other calculates.' },
    { text: 'The physical view of a computer is about what it does.', bin: 1, why: 'The physical view is the hardware. What it does is the conceptual view.' },
  ]"
/>

<!--
A review of last time.

1. True. A computer is a device that accepts input, processes it according to instructions, stores information, and produces output.
2. True. In the von Neumann architecture, a single memory holds both instructions and data. This is the stored program concept.
3. False. To add 2 + 3, memory holds the numbers and the instruction, the control unit fetches and decodes the instruction, and the ALU, the arithmetic logic unit, performs the addition.
4. True. Control unit plus ALU equals CPU.
5. False. The physical view is about the actual hardware parts. The conceptual view is about what the computer does: input, processing, storage and output.
-->

---
minutes: 2
---

# Predict first: what happens to the essay?

<div class="cols center">
<div>

You write an essay for an hour. You **never save it**.

Then the computer **loses power**.

**What do you find when it starts again?**

<p class="small">Assume the app has no autosave.</p>

</div>
<div>

<Quiz
  :options="['The whole essay is there', 'The essay is gone', 'Only half of it is there']"
  :answer="1"
  explain="The essay was only in RAM, and RAM is erased when the power goes off."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is B: the essay is gone. While you write, the text is in RAM, the computer's working memory. RAM needs electricity to keep its contents, so losing power erases it. Saving puts a copy in storage, which keeps its contents without power.

Many modern apps save automatically every few seconds, exactly because of this problem. A laptop also has a battery, so pulling out its power cable does not erase RAM.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# Where does a computer keep things?

Some places are fast but forget. Others remember.

<!--
Part 1 compares two places where a computer keeps information: RAM, which is fast but forgets, and mass storage, which remembers.
-->

---
minutes: 2
---

# RAM is a fast desk that is cleared every night

<div class="cols center">
<div>

- **Volatile:** erased when the power is off
- Holds the **programs and data in use** right now
- Measured in GB: **8–64 GB** is common in laptops and desktops today

</div>
<svg viewBox="0 0 360 230" role="img" aria-label="A desk with an open notebook, a sheet of paper and a cup on top.">
  <rect x="20" y="130" width="320" height="18" rx="5" fill="#eef2ff" stroke="#3730a3" stroke-width="4" />
  <path d="M46 148 V222 M314 148 V222" stroke="#3730a3" stroke-width="9" stroke-linecap="round" />
  <path d="M60 128 L82 74 H150 L160 128 Z M160 128 L150 74 H218 L240 128 Z" fill="#fff" stroke="#0f172a" stroke-width="4" stroke-linejoin="round" />
  <path d="M92 90 H138 M88 104 H142 M164 90 H210 M170 104 H216" stroke="#94a3b8" stroke-width="4" />
  <path d="M268 92 H304 V128 H268 Z M304 100 H318 V118 H304" fill="#fff7ed" stroke="#c2410c" stroke-width="4" />
</svg>
</div>

<div class="callout">RAM is like <b>your desk</b>: quick to reach while you work, but limited in space.</div>

<style>
.slidev-layout.slidev-layout h1 { font-size: 34px; }
</style>

<!--
RAM, random access memory, is also called main memory. It is volatile, which means it is erased when the power is off. It holds the programs that are active and the data in use.

RAM is measured in gigabytes. Today 8 to 64 GB is common for laptops and desktops.

RAM is like a desk. Things on the desk are quick to reach while you work, but the desk has limited space, and in this story somebody clears it every night. The drawing shows a desk with an open notebook and a cup.
-->

---
minutes: 2
---

# Mass storage remembers without power

<div class="cols center">
<div>

- **Non-volatile:** keeps information when the power is off
- Stores the **operating system**, **apps**, **files** and **media**
- Two main types:
  - **Direct access** (DASD)
  - **Sequential access** (SASD)

</div>
<div class="card orange">

### On your laptop

**Open now, in RAM:** Spotify, a browser

**Kept in storage:** playlists, photos, essays

</div>
</div>

<div class="callout">The <b>operating system</b> is the main software that runs the computer, like Windows.</div>

<!--
Mass storage is non-volatile, which means it persists without power. It stores the operating system, apps, files and media such as music and videos. The operating system is the main software that runs the computer. Windows, macOS, Linux, Android and iOS are examples. It gets its own lectures later in the course.

There are two main types of mass storage. DASD stands for direct access storage device. SASD stands for sequential access storage device, such as magnetic tape used for archives. The next slides explain both.

On a laptop, an open Spotify and an open browser live in RAM. Saved photos, essays and downloaded playlists live in storage. Turning the computer off clears the RAM, but the storage keeps its contents.
-->

---
minutes: 3.5
---

# Try it: turn off the power

<PowerDemo />

<!--
The demo shows two boxes. RAM is the desk and starts empty. Storage is the filing cabinet and already holds the Spotify app and some photos.

Opening Spotify copies the app from storage into RAM, so that the CPU can use it. The app also stays in storage. Writing an essay puts it in RAM only.

If the power goes off before saving, RAM is erased and the essay is gone. If the essay is saved first, a copy goes into storage. After the power returns, RAM is empty, but the essay can be opened again from storage.

Saving means copying from RAM to storage. Opening means copying from storage to RAM.
-->

---
minutes: 2
---

# Direct access: drives jump straight to the data

<div class="drives">
<div class="card blue">

### Hard drive (HDD)

<img src="/hdd-open.jpg" alt="An opened hard drive: a shiny round disk with a metal arm reaching over it." />

A **spinning disk** and a moving arm

<div class="credit">Photo: <a href="https://commons.wikimedia.org/wiki/File:Laptop-hard-drive-exposed.jpg" target="_blank">Evan-Amos</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank">CC BY-SA 3.0</a></div>

</div>
<div class="card blue">

### Solid-state drive (SSD)

<img src="/ssd-sata.jpg" alt="A closed solid-state drive: a flat gray metal box labeled Samsung Solid State Drive." />

**Memory chips**, no moving parts

<div class="credit">Photo: <a href="https://commons.wikimedia.org/wiki/File:Samsung_SSD_840_EVO_1TB.jpg" target="_blank">Samsung Belgium</a>, <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank">CC BY 2.0</a></div>

</div>
<div class="card blue">

### M.2 SSD

<img src="/ssd-m2.jpg" alt="An M.2 SSD: a thin black circuit board with a label and gold contacts at one end." />

An SSD as small as a **stick of gum**

<div class="credit">Photo: <a href="https://commons.wikimedia.org/wiki/File:Samsung_980_PRO_PCIe_4.0_NVMe_SSD_1TB-top_PNr%C2%B00915.jpg" target="_blank">D-Kuru</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank">CC BY-SA 4.0</a></div>

</div>
</div>

- **DASD** = direct access storage device. **Fast**, like opening one specific **drawer**
- Today **SSDs dominate:** 256 GB to several TB

<style>
.drives { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 10px; }
.drives .card { padding: 10px 14px; text-align: center; }
.drives h3 { font-size: 22px; white-space: nowrap; }
.drives img { width: 100%; height: 136px; object-fit: contain; margin: 4px auto; padding: 4px; background: #fff; border-radius: 8px; }
.drives .credit { font-size: 18px; line-height: 1.25; }
.drives .credit a { white-space: nowrap; }
.drives p { font-size: 20px; margin: 2px 0; line-height: 1.3; }
.slidev-layout.slidev-layout h1 { font-size: 34px; }
.slidev-layout.slidev-layout li { font-size: 22px; }
</style>

<!--
DASD stands for direct access storage device. The two main kinds are hard drives, HDDs, and solid-state drives, SSDs. Access is fast, like opening one specific drawer in a filing cabinet without opening the others.

A hard drive contains round disks called platters that spin around a center called the spindle. A small read/write head on a moving arm reads and writes the data, a little like a record player. The photo shows an opened laptop hard drive: the shiny round disk is the platter, and the metal arm reaches over it. Hard drives are normally sealed, because dust can damage the disk.

An SSD has no moving parts. It keeps data in memory chips that do not need power to remember, called flash memory. It is faster than a hard drive and handles bumps better. The photo shows the outside of the drive, a flat box; the memory chips are inside.

An M.2 SSD is the same technology on a small stick, about the size of a stick of gum, that plugs directly into the main board of the computer. In the photo, the gold contacts on the right are the part that plugs in, and the memory chips sit under the label.

SSDs dominate in new computers today, with sizes from 256 GB to several TB. Hard drives are still used where a lot of cheap space is needed.
-->

---
minutes: 1.5
---

# Sequential access: tape goes through in order

<div class="cols center tape-cols">
<div>

- **SASD** = sequential access storage device
- **Magnetic tape**, archival storage
- **Slower**, like rewinding a cassette to find a song
- Still used for **backups** and **big data archives**

</div>
<div class="tapes">
<div>
<img src="/tape-cartridge-open.jpg" alt="An opened computer tape cartridge: one large reel of dark magnetic tape inside a purple case." />
<div class="cap"><b>Inside a tape cartridge:</b> one long tape on a reel</div>
<div class="credit">Photo: <a href="https://commons.wikimedia.org/wiki/File:LTO2-cart-wo-top-shell.jpg" target="_blank">Austinmurphy</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank">CC BY-SA 3.0</a></div>
</div>
<div>
<img src="/tape-drive.jpg" alt="A black IBM tape drive on a desk with a purple tape cartridge in its slot." />
<div class="cap"><b>A computer’s tape drive</b> with a cartridge in it</div>
<div class="credit">Photo: <a href="https://commons.wikimedia.org/wiki/File:IBM_Ultrium_LTO_2.jpg" target="_blank">Robert</a>, <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank">CC BY 2.0</a></div>
</div>
</div>
</div>

<div class="callout">Tape is cheap and lasts for decades: good for data you rarely need.</div>

<style>
.tape-cols { grid-template-columns: 0.8fr 1.2fr; }
.tapes { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.tapes img { width: 100%; height: 190px; object-fit: cover; border-radius: 10px; }
.tapes .cap { font-size: 20px; line-height: 1.3; margin-top: 6px; }
.tapes .credit { font-size: 18px; line-height: 1.25; margin-top: 4px; }
.tapes .credit a { white-space: nowrap; }
.slidev-layout.slidev-layout h1 { font-size: 34px; }
</style>

<!--
SASD stands for sequential access storage device. Sequential means one after another, in order. The main example is magnetic tape, used as archival storage, which means storage for things that must be kept for a long time.

Access is slower, like rewinding a cassette to find a song. A cassette is a small box with music on a long tape, used before CDs and streaming. To reach a song in the middle, the player must pass everything before it.

The photos show tape made for computers. On the left is an opened cartridge of a type called LTO, with one large reel of magnetic tape. On the right is a tape drive, the machine that reads and writes the tape, with a cartridge in its slot. The drive pulls the tape out of the cartridge and winds it onto a second reel inside the drive.

Tape is still used for backups, which are extra copies kept in case something goes wrong, and for big data archives. It is cheap, holds a great deal and keeps its data for decades.
-->

---
minutes: 2.5
---

# Try it: find the song

<AccessDemo />

<!--
The demo has ten songs on two kinds of storage. The task is to find song 8.

With direct access, one jump goes straight to song 8. With sequential access, the tape starts at song 1 and must pass songs 2, 3, 4, 5, 6 and 7, so it needs 7 moves.

After that, song 3 needs one jump with direct access. The tape starts from where it stopped, at song 8, and needs 5 moves back. Then song 10 needs 7 moves forward.

With ten songs the difference is small. With a million files, one jump instead of hundreds of thousands of moves matters a lot.
-->

---
minutes: 2.5
---

# Practice: which one would you use?

<SortIt
  :bins="['RAM', 'Direct access (SSD)', 'Sequential access (tape)']"
  :items="[
    { text: 'The game you are playing right now', bin: 0, why: 'Active programs and data in use are kept in RAM.' },
    { text: 'Your photos, ready to open at any time', bin: 1, why: 'They must stay without power, and you want any photo quickly.' },
    { text: 'A bank’s records from 20 years ago, rarely needed', bin: 2, why: 'An old archive can be slow to reach, and tape is cheap.' },
    { text: 'The apps installed on your laptop', bin: 1, why: 'They must still be there after you turn the laptop off.' },
    { text: 'The sentence you just typed but did not save', bin: 0, why: 'It is only on the desk so far. Save it!' },
  ]"
/>

<!--
1. A game that is running is in RAM, because RAM holds active programs and data in use. The installed game is also in storage.
2. Photos belong on an SSD or a hard drive. They must stay when the power is off, and any photo should open quickly.
3. Old bank records that are rarely needed fit on tape. It is slow but cheap, and it lasts for a long time.
4. Installed apps are kept in direct access storage, so they are still there after the laptop is turned off.
5. An unsaved sentence is only in RAM. Saving copies it to storage.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# Why do computers keep getting better?

One observation from 1965 explains a lot.

<!--
Part 2 is about how computers became so small, fast and cheap. It starts with one person who noticed a pattern.
-->

---
minutes: 1.5
---

# Gordon Moore noticed a pattern

<div class="cols center">
<div>

- Lived from **1929 to 2023**
- **Co-founder of Intel** (1968), a company that makes computer chips
- Net worth: about **$7 billion** (early 2023)
- Famous for observing a **trend** in how computer hardware grows

</div>
<div class="tl" role="img" aria-label="Timeline: 1965 notices the pattern, 1968 co-founds Intel, 1975 updates the pattern to every two years.">
  <div><b>1965</b><span>Notices the pattern</span></div>
  <div><b>1968</b><span>Co-founds Intel</span></div>
  <div><b>1975</b><span>Updates it: every <strong>two years</strong></span></div>
</div>
</div>

<div class="callout">The trend is now called <b>Moore’s Law</b>.</div>

<style>
.tl { border-left: 5px solid var(--c-accent); padding-left: 24px; }
.tl div { position: relative; padding: 10px 0; }
.tl div::before { content: ''; position: absolute; left: -36px; top: 18px; width: 19px; height: 19px; border-radius: 50%; background: var(--c-accent-2); }
.tl b { display: block; font-size: 26px; color: var(--c-accent); }
.tl span { font-size: 22px; }
</style>

<!--
Gordon Moore, 1929 to 2023, was an American scientist and businessman. In 1968 he co-founded Intel, a company that makes computer chips, with Robert Noyce. His net worth was reported to be about 7 billion dollars in February 2023, shortly before he died in March 2023. He and his wife also gave billions of dollars to science, health and nature through their foundation.

Moore is famous for observing a trend in the growth of computer hardware. The timeline shows three moments. In 1965 he noticed that the number of parts on a chip was doubling every year. In 1968 he co-founded Intel. In 1975 he updated the prediction to doubling about every two years. The trend became known as Moore's Law.
-->

---
minutes: 2
---

# Moore’s Law: chips double every two years

<div class="cols">
<div>

- A **transistor** is a tiny on/off switch
- The number of transistors on a chip **doubles about every 2 years**
- More transistors → **faster, cheaper, smaller** computers

</div>
<div class="card orange">

### Then and now

**1960s:** computers as big as a **room**

**Today:** a far faster one in your **pocket**

</div>
</div>

<div class="callout">Imagine your phone getting <b>twice as fast</b> and <b>twice as cheap</b> every other year!</div>

<p class="small">It held true for decades, but it has slowed in recent years.</p>

<!--
A transistor is a tiny electronic switch that can be on or off. Chips are built from them. Moore's Law says that the number of transistors on a chip doubles about every two years.

More transistors make computers faster, cheaper and smaller. In the 1960s a computer could fill a room. Today a smartphone in a pocket is far faster.

A simple way to remember it is "computing power doubles every two years". Imagine a phone that becomes twice as fast and twice as cheap every other year. Strictly, the law is about the number of transistors; speed and price followed for a long time.

It is not a law of nature. It is an observation, and the chip industry also used it as a goal. It held true for decades, but it has been slowing since around 2010, because transistors are now so small that making them smaller is very hard.
-->

---
minutes: 2.5
---

# Try it: did Moore’s Law come true?

<MooreDoubling />

<!--
The demo compares real chips with a prediction that starts at 2,250 transistors in 1971 and doubles every two years.

1971, Intel 4004: 2,250 transistors, the starting point. 1978, Intel 8086: 29,000; the prediction is about 25,000. 1989, Intel 80486: about 1.2 million; the prediction is also about 1.2 million. 1999, Pentium III: 9.5 million; the prediction is about 37 million. 2006, Core 2 Duo: 291 million; the prediction is about 417 million. 2020, Apple M1: 16 billion; the prediction is about 53 billion.

The bars count doublings. By 2020 the real chips had doubled almost 23 times, and the law predicted 24.5. The real chips are a little behind, but the change is enormous: from about two thousand to 16 billion.

These six chips are examples. Larger chips from the same years had more transistors.

Doubling grows surprisingly fast: 10 doublings multiply a number by 1,024, and 20 doublings multiply it by more than a million.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# How does a computer represent information?

With just two symbols: 0 and 1.

<!--
Part 3 begins a new chapter: bits, bytes and the representation of information. To represent something means to use one thing to stand for another, as the written word "cat" stands for an animal.
-->

---
minutes: 2
---

# Inside a computer, everything is bits

<div class="big3">
<div class="card blue">

### 1. Computers are digital

They work with separate values: **numbers**

</div>
<div class="card blue">

### 2. They use bits

A **bit** (binary digit) is a **0** or a **1**

</div>
<div class="card blue">

### 3. Groups of bits

Many bits together represent **larger things**

</div>
</div>

<div class="chips" role="img" aria-label="Numbers, letters, names, sounds, pictures, movies and instructions all become groups of bits such as 01001000 01101001.">
  <div><span>Numbers</span><span>Letters</span><span>Names</span><span>Sounds</span><span>Pictures</span><span>Movies</span><span>Programs</span></div>
  <b aria-hidden="true">↓</b>
  <code>01001000 01101001</code>
</div>

<style>
.big3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.big3 .card { padding: 12px 18px; }
.big3 h3 { font-size: 22px; white-space: nowrap; }
.big3 p { font-size: 22px; }
.chips { margin-top: 20px; text-align: center; }
.chips div { display: flex; justify-content: center; gap: 8px; }
.chips span { padding: 3px 12px; font-size: 20px; border: 2px solid var(--c-accent-2); border-radius: 999px; background: #fff; }
.chips b { display: block; font-size: 28px; line-height: 1.4; }
.slidev-layout .chips code { font-size: 30px; padding: 4px 18px; }
</style>

<!--
This chapter has three main ideas.

First, computers are digital processors. They store and process information that comes in separate chunks with separate values, which are basically just numbers.

Second, computers represent information in bits. A bit is a binary digit: a number that is either 0 or 1. Inside the computer, everything is represented with bits instead of the familiar decimal numbers that people use.

Third, groups of bits represent larger things. Numbers, letters, words, names, sounds, pictures, movies and the instructions of programs are all represented as groups of bits.

The bits at the bottom, 01001000 01101001, stand for the two letters of the word "Hi". How letters become bits comes in a later lecture.
-->

---
minutes: 2
---

# Analog information changes smoothly

<div class="cols center">
<div>

- **Analog = continuous:** shown by something physical that varies smoothly
- **Infinite** possible values
- Examples:
  - Your **voice** in the air: smooth sound waves
  - A **mercury thermometer:** the liquid rises smoothly
  - **Water** in a glass as it fills

</div>
<svg viewBox="0 0 360 230" role="img" aria-label="A smooth wave with no jumps or steps.">
  <path d="M30 10 V205 H350" fill="none" stroke="#475569" stroke-width="4" />
  <path d="M32 120 C60 10 100 10 130 110 S200 210 230 120 S300 20 345 90" fill="none" stroke="#c2410c" stroke-width="7" stroke-linecap="round" />
</svg>
</div>

<div class="callout">Think of a <b>ramp</b>: you can stand at any height.</div>

<style>
.slidev-layout.slidev-layout li { font-size: 22px; }
.cols { grid-template-columns: 1.25fr 1fr; }
</style>

<!--
Analog information is continuous. It is represented by physical quantities that vary smoothly. There are infinitely many possible values, and the value changes smoothly over time.

A human voice travels through the air as smooth sound waves. In a mercury thermometer, the liquid rises continuously with the temperature. The amount of water in a glass changes smoothly as the glass fills. Between any two amounts there is always another amount.

The drawing shows a smooth wave without any jumps. A ramp is a good picture of analog: you can stand at any height on it.
-->

---
minutes: 2
---

# Digital information moves in steps

<div class="cols center">
<div>

- **Digital = discrete:** shown by distinct, separate values
- **Finite** possibilities, nothing “in between”
- Examples:
  - **Computer data:** 0s and 1s (binary)
  - A **digital thermometer:** 98.6 °F, not 98.612345…
  - **Counting apples:** 1, 2, 3, never 2.5

</div>
<svg viewBox="0 0 360 230" role="img" aria-label="A line that moves in flat steps with sudden jumps.">
  <path d="M30 10 V205 H350" fill="none" stroke="#475569" stroke-width="4" />
  <path d="M32 120 H62 V55 H112 V95 H142 V155 H200 V120 H232 V75 H262 V50 H312 V85 H346" fill="none" stroke="#3730a3" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" />
</svg>
</div>

<div class="callout"><b>Life is analog:</b> our world is smooth. <b>Computers are digital:</b> machines need exact steps.</div>

<style>
.slidev-layout.slidev-layout li { font-size: 22px; }
.cols { grid-template-columns: 1.25fr 1fr; }
.callout { font-size: 22px; }
</style>

<!--
Digital information is discrete, which means separate. It is represented with distinct values, such as symbols or steps. There is a finite number of possibilities and no value in between.

Computer data is stored as 0s and 1s, which is called binary. A digital thermometer shows 98.6 degrees Fahrenheit, not 98.612345 and so on. Counting apples gives 1, 2, 3 and never 2.5.

The drawing shows a line made of flat steps with jumps between them. Compared with the ramp of the previous slide, digital is like a staircase: you can stand on step 3 or step 4, but not between them.

Life is analog, or continuous: our senses and our world are smooth. Computers are digital, or discrete: machines require exact steps. To put the world into a computer, we must turn analog into digital.
-->

---
minutes: 3
---

# Try it: from analog to digital

<Digitizer />

<!--
Both thermometers measure the same temperature. The liquid in the analog thermometer can stop anywhere, at 98.612 or any value around it. The digital display can show only fixed steps, so it shows the closest one: with steps of 0.1 degree, 98.612 becomes 98.6.

Small changes of 0.013 degrees move the liquid slightly, but the digital display often stays the same until the value is closer to the next step.

With steps of 1 degree the display shows 99. With steps of 0.01 degree it shows 98.61. Smaller steps are closer to the real value but need more digits, so they need more bits to store. Turning an analog value into a digital one is called digitizing.
-->

---
minutes: 2.5
---

# Practice: analog or digital?

<SortIt
  :bins="['Analog', 'Digital']"
  :items="[
    { text: 'The hands of a clock that sweep around smoothly', bin: 0, why: 'The hands pass through every position.' },
    { text: 'The number of students in this room', bin: 1, why: 'You count whole people, with nothing in between.' },
    { text: 'A dimmer that you turn to make a lamp brighter', bin: 0, why: 'The brightness changes smoothly.' },
    { text: 'A light switch with only ON and OFF', bin: 1, why: 'There are just two values, exactly like a bit!' },
    { text: 'The sound of a guitar in the air', bin: 0, why: 'Sound in the air is a smooth wave.' },
    { text: 'A song file on your phone', bin: 1, why: 'The sound has been stored as numbers, in bits.' },
  ]"
/>

<!--
1. Clock hands that sweep smoothly are analog, because they pass through every position.
2. The number of students is digital. People are counted in whole numbers.
3. A dimmer that turns smoothly is analog, because the brightness can have any level.
4. A switch with only on and off is digital. It has two values, like a bit.
5. The sound of a guitar in the air is analog: a smooth wave.
6. A song file is digital. The sound was measured many times per second and stored as numbers. The same music can be analog in the air and digital in a file.
-->

---
minutes: 2.5
---

# Digital copies are always identical

<CopyQuality />

<!--
The first advantage of digital is accuracy and precision: digital signals can be reproduced exactly. A digital photo copied 100 times looks identical. Analog copies, such as photocopies, lose quality each time.

On the left, the demo makes a photocopy of a photocopy. It uses a simple model in which each copy keeps 97 percent of the quality. After 10 copies about 74 percent is left, and after 100 copies about 5 percent. The exact numbers depend on the machine, but the loss adds up in every case.

On the right, the picture is stored as 64 bits, 8 rows of 8, where 1 is dark and 0 is light. Copying means writing the same 0s and 1s again, so copy 100 is the same as the original.

Pictures sent through some apps can still look worse. The app has made the file smaller on purpose; the copying itself did not cause the loss.
-->

---
minutes: 2
---

# Digital is easy to store, send and mix

<div class="adv">
<div class="card blue">

### Store

Hard drives, SSDs, the cloud

</div>
<div class="card blue">

### Send

Internet, USB, wireless networks

</div>
<div class="card blue">

### One device, many kinds of data

**Text** (emails), **sound** (Spotify), **video** (YouTube), **photos** (Instagram)

</div>
<div class="card orange">

### Analog: usually one purpose

A record player only plays **records**

</div>
</div>

<div class="callout">It is all bits, so one phone can handle everything.</div>

<style>
.adv { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.adv .card { padding: 10px 20px; }
.adv h3 { font-size: 24px; }
</style>

<!--
Digital information has two more advantages.

Storage and transmission: digital data is easy to store on hard drives, on SSDs or in the cloud, which means on a company's computers that we reach over the internet. It is also easy to transmit, or send, over the internet, USB cables and wireless networks.

Versatility: one digital device can handle many types of data. A phone shows text in emails, plays sound with Spotify, shows video on YouTube and photos on Instagram. All of them are bits, so the same machine can process them. Analog devices usually have a single purpose. A record player only plays records.
-->

---
minutes: 1
---

# Quick check: why are the copies identical?

<div class="cols center">
<div>

You send a photo file to a friend, who sends the **same file** to another friend.

**Why is the last copy still perfect?**

</div>
<div>

<Quiz
  :options="['Phones have good cameras', 'The same 0s and 1s are copied', 'RAM is very fast']"
  :answer="1"
  explain="A digital copy repeats the exact same bits, so nothing is lost."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
.slidev-layout.slidev-layout h1 { font-size: 34px; }
</style>

<!--
The answer is B. A digital file is a list of 0s and 1s. Copying it means writing the same list again, so nothing is lost.

A good camera affects the first photo, not the copies. Fast RAM affects how quickly the copy is made, not its quality.
-->

---
minutes: 1
---

# Four things to remember about information

- **RAM** is fast but forgets. **Storage** remembers without power
- **Direct** access jumps; **sequential** access goes in order
- **Moore’s Law:** transistors on a chip double about every two years
- Analog is **smooth**, digital has **steps**, and computers use **bits**

<div class="callout">And remember to save your essay!</div>

<!--
Four ideas summarize the lecture. RAM is volatile: it is fast but loses its contents without power. Mass storage is non-volatile and keeps them. Direct access devices, such as SSDs and hard drives, jump to the data, while tape is sequential and goes through it in order. Moore's Law is the observation that the number of transistors on a chip doubles about every two years. Analog information is continuous, digital information is discrete, and computers represent everything with bits.
-->

---
hide: true
minutes: 0
---

# How this lecture connects to CS2023

| In this lecture | CS2023 knowledge unit |
| --- | --- |
| RAM; SSDs, disks and other storage | AR-Memory 2, 3 (CS Core) |
| Everything is bits; text, sound, pictures | AR-Representation 2, 5 (CS Core) |
| From analog to digital | GIT-Fundamentals 5 (CS Core) |
| Moore’s Law and its effect on daily life | SEP-History 1 (CS Core), 5 (KA Core) |
| Warm-up: von Neumann, control unit | AR-Assembly 1, 2 (CS Core) |

- **Dispositions:** self-directed, proactive (AR)

<p class="small">Numbers are topic numbers. Checked against the CS2023 Body of Knowledge (csed.acm.org). Introductory coverage; not full CS Core or KA Core treatment.</p>

<style>
.slidev-layout.slidev-layout table { font-size: 20px; }
.slidev-layout.slidev-layout li { font-size: 21px; }
.slidev-layout.slidev-layout .small { font-size: 18px; }
</style>

<!--
How this lecture maps to Computer Science Curricula 2023 (CS2023), checked against the Body of Knowledge published at csed.acm.org.

AR-Memory, topic 2, is main memory organization and operations, and topic 3 is persistent memory such as SSDs and standard disks. AR-Representation, topic 2, is bits, bytes and words, and topic 5 is the representation of non-numeric data. GIT-Fundamentals, topic 5, is the digitization of analog data, including sampling and quantization. SEP-History, topic 1, is the history of computing, and KA Core topic 5, the PC era, names Moore's Law. AR-Assembly, topics 1 and 2, are the von Neumann architecture and the control unit, reviewed in the warm-up.

The coverage is introductory and does not complete any CS Core or KA Core unit.
-->

---
minutes: 0.5
---

# Coming up: more of Chapter 2

<div class="cols">
<div class="card blue">

### Next time

- Chapter 2, continued

</div>
<div class="card orange">

### Try it at home

- Find **three analog** and **three digital** things around you
- New phones arrive every year. Where do the **old ones** go?

</div>
</div>

<Credit />

<!--
The next lecture continues Chapter 2.

Two optional questions for home. The first is to find three analog and three digital things, such as a wall clock with moving hands, a volume knob, a kitchen scale with a display or a light switch.

The second is about society. Faster and cheaper devices also mean that people replace them often. Old electronics, called e-waste, contain valuable metals and also harmful materials. Repairing, reselling and recycling reduce the waste.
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
