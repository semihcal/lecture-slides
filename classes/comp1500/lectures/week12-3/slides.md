---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1500 – Breaking Enigma
info: |
  Enigma had more settings than anyone could try, and it was broken anyway. You
  will type on a working Enigma, count its keys, and use the trick that helped
  the codebreakers of the Second World War.
layout: cover
minutes: 0.5
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1500</div>

# Enigma: breaking the <span class="hl">unbreakable</span>

<p class="cover-course">Introduction to Computer Science</p>

<div class="cover-topics">
  <span>Rotors</span>
  <span>State</span>
  <span>Key space</span>
  <span>Codebreakers</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
<g text-anchor="middle" fill="#0f172a"><circle cx="60" cy="150" r="44" fill="#c7d2fe" stroke="#3730a3" stroke-width="7" /><text x="60" y="165" style="font-size: 44px; font-weight: 700">D</text><circle cx="160" cy="150" r="44" fill="#c7d2fe" stroke="#3730a3" stroke-width="7" /><text x="160" y="165" style="font-size: 44px; font-weight: 700">A</text><circle cx="260" cy="150" r="44" fill="#fed7aa" stroke="#c2410c" stroke-width="7" /><text x="260" y="165" style="font-size: 44px; font-weight: 700">Q</text><text x="160" y="262" style="font-size: 32px; font-weight: 700">A A A → H S H</text></g>
  </svg>
</div>
</div>

<!--
This lecture is about Enigma, a famous cipher machine from the Second World War. We look at it like computer scientists: how it works inside, how many keys it has, and how people broke it.

The drawing shows the three rotors of the machine with the letters D, A and Q. Typing A three times gives three cipher letters: H, S and H. The letters change, because the rotors turn.
-->

---
minutes: 1
---

# Today you will learn to do four things

<div class="card">

- **Trace** one keypress through the machine <span class="tag">AR</span>
- **Explain** how the rotors change the cipher <span class="tag">SEC</span>
- **Calculate** the number of keys <span class="tag">MSF</span>
- **Explain** how codebreakers made the search smaller <span class="tag">AL</span>

</div>

<!--
The four goals follow the lecture. The tags are knowledge areas of CS2023. AR is Architecture and Organization, SEC is Security, MSF is Mathematical and Statistical Foundations, and AL is Algorithmic Foundations.

The math needs only multiplication. The numbers are large, but the steps are simple.
-->

---
minutes: 2
---

# More settings than atoms

<div class="cols center">
<div>

**In theory**, an Enigma can be set up in 3 × 10<sup>114</sup> ways.

The observable universe has only about 10<sup>80</sup> **atoms**.

Was Enigma unbreakable?

</div>
<div>

<Quiz
  :options="['Yes, nobody can try so many keys', 'Yes, until computers were invented', 'No, people broke it']"
  :answer="2"
  explain="It was broken without trying all keys. Today you will see how."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is no. Enigma was broken, first in 1932 and again and again during the Second World War.

The number 3 times 10 to the power of 114 is a 3 with 114 zeros. It counts every way to build and set such a machine. In practice, the number was much smaller, but still far too large to try every key.

A large number of keys does not make a cipher safe. A mistake in the design and mistakes of the users can help the attacker.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# From WWI to Enigma

Radio made secret messages necessary, and machines made them fast.

<!--
Part 1 is a short history. It shows why the First World War, WWI, created the need for a cipher machine, and who really invented it.
-->

---
minutes: 2
---

# Old ciphers failed in WWI

<div class="cols">
<div class="card orange">

### Three problems

- **Radio:** everyone could listen
- **Key reuse:** hundreds of messages with one key
- **By hand:** slow, with many mistakes

</div>
<div class="card blue">

### The answer: rotor machines

- 1917 **Hebern**, USA
- 1918 **Scherbius**, Germany
- 1919 **Koch**, Netherlands
- 1919 **Damm**, Sweden

</div>
</div>

<div class="callout">Four inventors, four countries, one idea: let a <b>machine</b> do the encryption.</div>

<!--
In the First World War, armies used radio. Radio is fast, but the enemy hears every message, too. So every important message had to be encrypted.

The old ciphers had problems. The same key was used for hundreds of messages, so codebreakers had a lot of material to compare. People encrypted by hand, with code books or simple tools. This was slow and led to mistakes. Many of the ideas were hundreds of years old. Most ciphers of this war were broken.

Between 1917 and 1919, four inventors worked on the same answer: a machine with electric rotors. They were Edward Hebern, Arthur Scherbius, Hugo Koch and Arvid Damm. They had the same problem and the same technology, such as electric typewriters, so it is not surprising that they had similar ideas.
-->

---
minutes: 2
---

# Who really invented it?

<div class="cols">
<div class="card">

### The old story

**Scherbius** filed a patent in 1918 and sold the machine as &ldquo;Enigma&rdquo;. In 1927, he bought the similar patent of **Koch**.

</div>
<div class="card orange">

### Found in 2003

Two Dutch naval officers, **van Hengel** and **Spengler**, had the idea in **1915**. Their patent was held back.

</div>
</div>

<div class="callout">The twist: their patent lawyer was the <b>brother-in-law</b> of Koch! Why does credit matter?</div>

<!--
For a long time, people believed that Arthur Scherbius from Germany invented the rotor machine. He filed a patent in 1918 and sold the machine under the name Enigma. The German Navy started to use it in 1926, and the Army soon after. In 1927, Scherbius bought the rights to the very similar patent of Hugo Koch from the Netherlands.

In 2003, a historian showed that two Dutch naval officers, Theo van Hengel and Rudolf Spengler, had the idea already in 1915. The Dutch Navy delayed their patent. Their patent lawyer was the brother-in-law of Hugo Koch.

This is a question of ethics: people should get credit for their work. It also happened with public key encryption. Three people at the British agency GCHQ, James Ellis, Clifford Cocks and Malcolm Williamson, found it before Diffie, Hellman, Rivest, Shamir and Adleman. But their work was secret until 1997.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# Inside the machine

Each keypress sends current through a line of stages: a pipeline.

<!--
Part 2 looks at the hardware. Enigma works like a pipeline, or an assembly line. Each stage has one job and gives its result to the next stage.
-->

---
minutes: 2
---

# A typewriter with moving wires

<div class="cols wide-left center">
<div>

- **Key:** pressing it closes an electric circuit
- **Lamp:** the cipher letter lights up
- **Rotors:** turn like the mileage counter of a car
- **Plugboard:** cables at the front, added by the German military

<div class="callout">No printer! A <b>second person</b> wrote down each letter.</div>

</div>
<div class="ph">
<img src="/enigma.jpg" alt="A black Enigma machine with an open lid: three rotors at the back, lamps, keys, and a plugboard with cables at the front" style="height: 330px" />
<p>Military Enigma, Milan. Photo: <a href="https://commons.wikimedia.org/wiki/File:Enigma_(crittografia)_-_Museo_scienza_e_tecnologia_Milano.jpg" target="_blank">Alessandro Nassiri</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank">CC BY-SA 4.0</a></p>
</div>
</div>

<style>
.ph img { display: block; margin: 0 auto; border-radius: 12px; }
.slidev-layout.slidev-layout .ph p { margin: 6px 0 0; font-size: 18px; line-height: 1.35; color: #475569; }
.slidev-layout sup { font-size: 0.7em; line-height: 0; }
</style>

<!--
Enigma looks like a typewriter in a box. The photo shows a military Enigma in a museum in Milan. At the back are three metal rotors. In front of them are the round lamps, one for each letter. Then come the keys. At the front is the plugboard with its cables.

When the operator presses a key, an electric circuit is closed. The current flows through the machine, and one lamp lights up. This is the cipher letter. The machine does not print, so a second person writes down each letter.

The rotors turn while the operator types, like the mileage counter of a car. So the machine uses a new cipher for every letter. The plugboard was added for the military and makes the cipher much stronger.
-->

---
minutes: 1.5
---

# Three stages, three jobs

| Stage | Job | How |
| --- | --- | --- |
| **Plugboard** | swaps letters | 10 cables join 20 letters in pairs |
| **Rotors** | scramble letters | fixed wires inside each rotor, 26 in, 26 out |
| **Reflector** | sends the current back | joins the 26 letters in 13 pairs |

<svg viewBox="0 0 940 64" role="img" aria-label="Key, plugboard, rotors, reflector, back through rotors and plugboard, lamp." text-anchor="middle" fill="#0f172a">
  <defs><marker id="s3" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#0f172a" /></marker></defs>
  <rect x="2" y="6" width="80" height="48" rx="10" fill="#fff" stroke="#0f172a" stroke-width="3" /><text x="42" y="36.65" style="font-size: 19px; font-weight: 700">Key</text>
  <rect x="114" y="6" width="124" height="48" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="176" y="36.65" style="font-size: 19px; font-weight: 700">Plugboard</text>
  <rect x="270" y="6" width="100" height="48" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="320" y="36.65" style="font-size: 19px; font-weight: 700">Rotors</text>
  <rect x="402" y="6" width="120" height="48" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="462" y="36.65" style="font-size: 19px; font-weight: 700">Reflector</text>
  <rect x="554" y="6" width="100" height="48" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="604" y="36.65" style="font-size: 19px; font-weight: 700">Rotors</text>
  <rect x="686" y="6" width="124" height="48" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="748" y="36.65" style="font-size: 19px; font-weight: 700">Plugboard</text>
  <path d="M82 30 H110" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#s3)"/>
  <path d="M238 30 H266" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#s3)"/>
  <path d="M370 30 H398" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#s3)"/>
  <path d="M522 30 H550" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#s3)"/>
  <path d="M654 30 H682" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#s3)"/>
  <path d="M810 30 H838" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#s3)"/><rect x="842" y="6" width="90" height="48" rx="10" fill="#fff" stroke="#0f172a" stroke-width="3" /><text x="887" y="36.65" style="font-size: 19px; font-weight: 700">Lamp</text>
</svg>

<style>
.slidev-layout.slidev-layout table { font-size: 22px; }
.slidev-layout svg { width: 100%; margin-top: 22px; }
</style>

<!--
Enigma has three kinds of stages.

The plugboard swaps letters. A cable joins two letters, and they change places. In the Second World War, the German military usually used 10 cables, so 20 letters were swapped and 6 stayed the same.

The rotors scramble the letters. Each rotor has 26 contacts on each side, one for each letter. Wires inside join every contact on one side with a different contact on the other side. This wiring is fixed, but the rotor can turn.

The reflector is at the end. It joins the letters in 13 pairs and sends the current back through the rotors on a different path.

The drawing shows the full way: key, plugboard, rotors, reflector, rotors, plugboard, lamp. Only the reflector is used once.
-->

---
minutes: 3.5
---

# Follow one keypress: in and out

<EnigmaPath />

<!--
The activity follows one letter through the machine. The upper row goes in, from left to right. The lower row comes back, from right to left. Every box shows the letter after this stage.

The letters are calculated with the real wiring of an Enigma I, with the rotors I, II and III and the reflector B. The start position is D, A, Q, and there is only one cable, between H and L.

For the key A: A has no cable, so it stays A. The three rotors change it, the reflector sends it back, and the rotors change it again to L. At the plugboard, the cable joins L and H. So lamp H lights up. A became H.

The keys H and S show other paths. If H is pressed, the lamp shows A. This is no accident: the same path is used in the other direction.
-->

---
minutes: 1.5
---

# The reflector: useful, but flawed

<div class="cols">
<div class="card blue">

### Useful

**The same settings** encrypt and decrypt.

If A becomes H, then H becomes A. Type the cipher text, and the plain text lights up.

</div>
<div class="card orange">

### A fatal flaw

**No letter** can ever become **itself**.

A never becomes A. This small fact helped the codebreakers a lot.

</div>
</div>

<div class="callout">Remember this flaw. You will use it to attack a message in Part 5!</div>

<!--
The reflector has a big advantage. If A becomes H at one position, then H becomes A at the same position. So the machine does not need a special decrypt mode. The receiver sets the machine to the same start position and types the cipher text. The plain text lights up. In the words of the last lectures: Enigma is a symmetric cipher.

But the reflector also creates a flaw. It always joins two different letters, so the current can never come back on the same path. That is why no letter can become itself. An A in the plain text is never an A in the cipher text.

This looks like a small detail. But it tells the attacker something about every letter of the message.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# A machine with a state

The answer depends on the letter and on the position of the rotors.

<!--
Part 3 explains an important idea of computer science with the example of Enigma: the state machine.
-->

---
minutes: 1.5
---

# The rotor positions are the state

<div class="cols wide-left center">
<div>

- A **state machine** remembers its **state** and has a rule for the next one
- Enigma&rsquo;s state: the letters in the three windows, for example **D A Q**
- After one key: **D A R**
- So A, A, A, A, A becomes <b style="white-space: nowrap">H S H G L</b>

<div class="callout">A turnstile is a state machine, too: <b>locked</b> or <b>open</b>.</div>

</div>
<div class="ph">
<img src="/rotors.jpg" alt="Close view of three Enigma rotors with letter rings" style="height: 290px" />
<p>Three rotors with their letter rings. Photo: <a href="https://commons.wikimedia.org/wiki/File:Enigma_rotors_with_alphabet_rings.jpg" target="_blank">TedColes</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank">CC0</a></p>
</div>
</div>

<style>
.ph img { display: block; margin: 0 auto; border-radius: 12px; }
.slidev-layout.slidev-layout .ph p { margin: 6px 0 0; font-size: 18px; line-height: 1.35; color: #475569; }
.slidev-layout sup { font-size: 0.7em; line-height: 0; }
</style>

<!--
A state machine is something that remembers its current state and has a rule for how the state changes. A turnstile at a train station is a simple example. It is locked. If you pay, it changes to open. If you walk through, it changes back to locked.

The state of Enigma is the position of its three rotors. The operator sees one letter of each rotor in a small window, for example D, A, Q. With every keypress, the state changes. After one key, it is D, A, R.

In a simple cipher, such as the Caesar cipher, A always becomes the same letter. In Enigma, five times A gives H, S, H, G, L with the settings of this lecture. So counting the most common letter, a classic way to break ciphers, does not work.
-->

---
minutes: 4
---

# Type on a working Enigma

<EnigmaSim />

<!--
The activity is a small working Enigma. It uses the same settings as before: rotors I, II and III, reflector B, start position D, A, Q, and one cable between H and L. The keys have the German order, so Z and Y have changed places.

Each keypress first turns the right rotor and then lights a lamp. Five times A gives H, S, H, G, L. With the sixth letter, the right rotor passes its notch, and the middle rotor steps, too. The windows then show D, B, W.

The orange button sets the machine back to D, A, Q and types the cipher text. The original text appears. This works only because the start position is the same.

The key that is pressed never lights up its own lamp.

A simulator with all settings is on the website cryptii.com: https://cryptii.com/pipes/enigma-machine
-->

---
minutes: 2
---

# The rotors count like a car

<div class="cols">
<div>

1. **Every key:** the state changes **first**, then the current flows
2. **Right rotor:** 1 step for every key
3. **Middle rotor:** 1 step for each full turn of the right rotor
4. **Left rotor:** 1 step for each full turn of the middle rotor

</div>
<div>

<div class="card">

**Caesar cipher:** A → X, X, X, X, X

**Enigma:** A → H, S, H, G, L

</div>

<div class="callout">In a car, 0 0 9 becomes 0 1 0. In Enigma, a <b>notch</b> on the rotor does this.</div>

</div>
</div>

<!--
The rule for the next state is similar to the mileage counter of a car. The digit on the right moves all the time. When it has finished a full turn, the next digit moves by one.

In Enigma, the right rotor moves one step with every key, before the current flows. After 26 steps, it has finished a full turn. Each rotor has a notch. When the notch reaches the right place, the next rotor moves one step, too. The position of the notch decides when this happens for the first time.

There is one small difference to a car: because of the mechanics, the middle rotor sometimes steps twice in a row. This is called double stepping.

The Caesar cipher with key 3 changes every A to X. Enigma gives a new letter almost every time. The same setting returns only after 16,900 letters, and messages were limited to a few hundred letters.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 4</div>

# Counting the keys

How many settings are there, and can we try them all?

<!--
Part 4 counts the settings of Enigma. The set of all possible keys is called the key space.
-->

---
minutes: 2
---

# The plugboard: 150 trillion ways

<div class="cols wide-left center">
<div>

1. **Pick** 20 of the 26 letters: 230,230 ways
2. **Pair** them up: 19 × 17 × &hellip; × 3 × 1 = 654,729,075 ways
3. **Multiply:** 150,738,274,937,250 settings

<div class="callout">Try it small: 4 letters, 2 cables. A can pair with B, C or D. That is <b>3 × 1 = 3</b> ways.</div>

</div>
<div class="ph">
<img src="/plugboard.jpg" alt="Close view of a plugboard: lettered sockets joined by black cables" style="height: 210px" />
<p>Plugboard with cables. Photo: <a href="https://commons.wikimedia.org/wiki/File:Steckerboard_on_Enigma_Machine.jpg" target="_blank">University of Manchester</a>, <a href="https://creativecommons.org/licenses/by/2.0" target="_blank">CC BY 2.0</a></p>
</div>
</div>

<style>
.ph img { display: block; margin: 0 auto; border-radius: 12px; }
.slidev-layout.slidev-layout .ph p { margin: 6px 0 0; font-size: 18px; line-height: 1.35; color: #475569; }
.slidev-layout sup { font-size: 0.7em; line-height: 0; }
</style>

<!--
How many ways are there to use 10 cables?

Step 1: ten cables need 20 letters. There are 230,230 ways to pick 20 of the 26 letters.

Step 2: the 20 letters are joined in pairs. The first letter has 19 possible partners. The next free letter has 17, then 15, and so on. The product is 654,729,075.

Step 3: we multiply both numbers and get about 150 trillion settings, or 1.5 times 10 to the power of 14.

A small example makes step 2 clear. With the four letters A, B, C and D and two cables, A can pair with B, C or D. The other two letters form the second pair. So there are 3 ways: AB and CD, AC and BD, AD and BC.

In the Second World War, the German military usually used 10 cables. Earlier, it used only 6. With 11 cables, there would be even more settings, about 205 trillion.
-->

---
minutes: 2
---

# The rotors add more settings

| Part | How to count | Settings |
| --- | --- | --- |
| **Rotor order** | 3 of 5 rotors: 5 × 4 × 3 | **60** |
| **Start positions** | 26 × 26 × 26 | **17,576** |
| **Notch settings** | 26 × 26 (two rotors) | **676** |
| **Reflector** | fixed and known | **1** |

<div class="callout"><b>Multiply</b> the parts, because every choice can go with every other choice.</div>

<style>
.slidev-layout.slidev-layout table { font-size: 23px; }
</style>

<!--
The rotors add more choices. The Army and the Air Force had five rotors and used three of them. For the first place there are 5 choices, for the second 4, and for the third 3. This makes 60 orders.

Each of the three rotors can start at one of 26 letters. This makes 26 times 26 times 26, or 17,576 start positions.

The ring with the notch can be moved to 26 positions. Only two rotors matter here, because the left rotor does not move any other rotor. This makes 676.

The reflector was fixed, and the Allies knew its wiring. So there is only 1 choice.

We multiply, because every rotor order can be used with every start position. It is the same as with clothes: 3 shirts and 2 pairs of pants make 6 outfits.
-->

---
minutes: 3
---

# How long to try every key?

<KeyCount />

<!--
The activity multiplies the parts of the key one by one. The box at the bottom shows how long it takes to try every key. This is called brute force.

First, 100,000 people test one key per second each, day and night. For the plugboard alone, they need 48 years. With the rotor order, it is almost 2,900 years. With the start positions, it is about 50 million years. With all parts, there are 1.07 times 10 to the power of 23 keys, and they need about 34 billion years. The universe is only 13.8 billion years old.

The second button shows a computer that tests one billion keys per second. It still needs about 3.4 million years.

Some books give a smaller number, about 1.59 times 10 to the power of 20. They do not count the notch settings.
-->

---
minutes: 1.5
---

# Theory and practice

<svg viewBox="0 0 860 150" role="img" aria-label="Number of digits of the key counts: DES 17 digits, Enigma in practice 24 digits, Enigma in theory 115 digits." text-anchor="middle" fill="#0f172a">
  <text x="4" y="34" style="font-size: 20px; font-weight: 700; text-anchor: start; fill: #0f172a">DES (1977)</text><rect x="220" y="12" width="75" height="32" rx="5" fill="#f1f5f9" stroke="#475569" stroke-width="3" /><text x="306.8" y="35" style="font-size: 20px; font-weight: 600; text-anchor: start; fill: #0f172a">17 digits</text>
  <text x="4" y="84" style="font-size: 20px; font-weight: 700; text-anchor: start; fill: #0f172a">Enigma, practice</text><rect x="220" y="62" width="106" height="32" rx="5" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="337.6" y="85" style="font-size: 20px; font-weight: 600; text-anchor: start; fill: #0f172a">24 digits</text>
  <text x="4" y="134" style="font-size: 20px; font-weight: 700; text-anchor: start; fill: #0f172a">Enigma, theory</text><rect x="220" y="112" width="506" height="32" rx="5" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="738.0" y="135" style="font-size: 20px; font-weight: 600; text-anchor: start; fill: #0f172a">115 digits</text>
</svg>

- **In theory:** 3 × 10<sup>114</sup>, if every possible wiring is allowed
- **In practice:** 1 × 10<sup>23</sup>, because the rotors were known
- This is like a **76-bit key**, more than the 56 bits of the later DES

<div class="callout">Brute force fails. The attackers must make the search <b>smaller</b>.</div>

<style>
.slidev-layout sup { font-size: 0.7em; line-height: 0; }
</style>

<!--
Now we can explain the number from the beginning. In theory, every rotor could have any wiring. Then there are about 3.28 times 10 to the power of 114 settings. In practice, there were only a few rotors, and the Allies knew their wiring. So about 1.07 times 10 to the power of 23 settings remain.

The bars show how many digits each number has. DES, a computer cipher from the 1970s, has a key with 56 bits. This is a number with 17 digits. Enigma in practice has 24 digits, similar to a 76-bit key. Enigma in theory has 115 digits. One more digit means ten times more keys.

DES was used for more than 20 years, although it has a smaller key space than Enigma. But the number of keys is not everything. Enigma had other weak spots.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 5</div>

# Breaking Enigma

Smart ideas, machines and thousands of people beat a huge number.

<!--
Part 5 shows how Enigma was broken. The codebreakers did not try all keys. They used logic to remove most of them.
-->

---
minutes: 1.5
---

# Weak spots: machine and people

<div class="cols">
<div class="card blue">

### The machine

- **No letter** becomes itself
- The rotors step in a **regular** way

</div>
<div class="card orange">

### The people

- Sent the message key **twice**
- Chose **lazy** keys, like AAA
- Were **too sure:** ignored the warnings

</div>
</div>

<div class="callout">It is the same today: a strong system does not help if the password is <b>123456</b>.</div>

<!--
The machine had two weak spots. No letter could become itself, because of the reflector. And the rotors moved in a regular way, so the codebreakers could predict the next state.

People made mistakes, too. For each message, the operator chose three letters as a message key. Before the war, the rules told them to send this key twice at the start of the message, to avoid mistakes. This gave a pattern to the codebreakers. Many operators chose easy keys, such as AAA or letters next to each other. And the German command was so sure about the large number of keys that it ignored warnings.

This is still true today. Many attacks do not break the encryption. They use weak passwords and human mistakes.
-->

---
minutes: 2
---

# Poland broke it first, in 1932

<div class="cols wide-left center">
<div>

1. **Find a pattern:** the message key was sent twice
2. **Divide:** solve rotors and plugboard **separately**
3. **Automate:** the *Bomba*, a machine like 6 Enigmas
4. **Share:** in July 1939, Poland told Britain and France everything

<div class="callout">Weeks later, on September 1, 1939, Germany invaded Poland.</div>

</div>
<div class="ph">
<img src="/rejewski.jpg" alt="Portrait of a man with round glasses in a uniform" style="height: 300px" />
<p>Marian Rejewski, mathematician. Photo: <a href="https://commons.wikimedia.org/wiki/File:Marian_Rejewski.jpg" target="_blank">unknown</a>, public domain</p>
</div>
</div>

<style>
.ph img { display: block; margin: 0 auto; border-radius: 12px; }
.slidev-layout.slidev-layout .ph p { margin: 6px 0 0; font-size: 18px; line-height: 1.35; color: #475569; }
.slidev-layout sup { font-size: 0.7em; line-height: 0; }
</style>

<!--
The first people to break the military Enigma were Polish mathematicians. Marian Rejewski did it in December 1932. Later, he worked with Henryk Zygalski and Jerzy Różycki. A German official, Hans-Thilo Schmidt, had sold secret documents to France, and France gave them to Poland. These documents helped.

Rejewski used the pattern of the repeated message key. His important idea was to solve the problem in parts: he could study the rotors without knowing the plugboard. This is the same idea as in top-down design. A large problem becomes several smaller ones.

In 1938, the Poles built a machine for this work, the Bomba. It worked like six Enigmas together. Then Germany introduced more rotors and more cables, and the work became too large.

In July 1939, a few weeks before the war, Poland shared all its knowledge with Britain and France.
-->

---
minutes: 2
---

# The Bombe tested what was left

<div class="cols wide-left center">
<div>

<svg viewBox="0 0 440 212" role="img" aria-label="A funnel: all settings, logic removes most, the Bombe tests the rest, today’s key." text-anchor="middle" fill="#0f172a">
  <rect x="4" y="3" width="432" height="44" rx="8" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="220" y="31" style="font-size: 19px; font-weight: 700; text-anchor: middle; fill: #0f172a">All possible settings</text>
  <rect x="45" y="56" width="350" height="44" rx="8" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="220" y="84" style="font-size: 19px; font-weight: 700; text-anchor: middle; fill: #0f172a">Logic removes most of them</text>
  <rect x="86" y="109" width="268" height="44" rx="8" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="220" y="137" style="font-size: 19px; font-weight: 700; text-anchor: middle; fill: #0f172a">The Bombe tests the rest</text>
  <rect x="127" y="162" width="186" height="44" rx="8" fill="#fff" stroke="#0f172a" stroke-width="3" /><text x="220" y="190" style="font-size: 19px; font-weight: 700; text-anchor: middle; fill: #0f172a">Today&rsquo;s key</text>
</svg>

- **Bletchley Park**, Britain: nearly **10,000** people, about 75% women
- **Alan Turing** designed the *Bombe*: like **36 Enigmas** working together

</div>
<div class="ph">
<img src="/bombe.jpg" alt="The inside of a rebuilt Bombe with many rows of wires and metal contacts" style="height: 225px" />
<p>Inside a rebuilt Bombe. Photo: <a href="https://commons.wikimedia.org/wiki/File:Bletchley_Park_Bombe7.jpg" target="_blank">Antoine Taveneaux</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank">CC BY-SA 3.0</a></p>
</div>
</div>

<style>
.ph img { display: block; margin: 0 auto; border-radius: 12px; }
.slidev-layout.slidev-layout .ph p { margin: 6px 0 0; font-size: 18px; line-height: 1.35; color: #475569; }
.slidev-layout sup { font-size: 0.7em; line-height: 0; }
</style>

<!--
In Britain, the codebreakers worked at a secret place called Bletchley Park. At the peak, nearly 10,000 people worked for it. About three quarters of them were women.

Alan Turing, one of the founders of computer science, designed a machine called the Bombe. Gordon Welchman improved it. The Bombe worked like 36 Enigmas at the same time.

The funnel shows the idea. At the top are all possible settings. Logic removes most of them without testing. For this, the codebreakers guessed a word in the message, called a crib. The Bombe tests only what is left. At the end, one setting remains: the key of the day.

This is called pruning the search space, like cutting branches from a tree. Many algorithms use it today, for example chess programs and route planners.

According to the presentation by Ralph Simpson, a British Bombe needed about 20 minutes to test one rotor order, and more than 300 Bombes were built in Britain and the USA. The Bombe was not a general computer, because it could do only this one job.
-->

---
minutes: 4
---

# You are the codebreaker

<p class="cb">You guess that the message contains <b>WETTER</b> (German for &ldquo;weather&rdquo;). Where can it be?</p>

<CribLab />

<style>
.slidev-layout.slidev-layout .cb { margin: 0 0 14px; font-size: 23px; }
</style>

<!--
Now we use the flaw. The upper row shows a cipher text with 14 letters. It was made with the real Enigma logic. The codebreakers guess that the message contains the German word WETTER, which means weather. Many messages were weather reports, so this was a good guess. A guessed word is called a crib.

The word can be at nine positions. We put it under the cipher text and compare the letters. If a letter is above the same letter, this position is impossible, because Enigma never encrypts a letter to itself.

Six positions are impossible: 2, 3, 4, 5, 7 and 8. Only 1, 6 and 9 remain. So with one look, without any calculation, two thirds of the work is gone. The Bombe has to test only the rest.

The right answer is position 6. The plain text is HEUTE WETTER GUT, which means "today, good weather".
-->

---
minutes: 2
---

# What the broken code changed

<div class="ev"><b>May 1941</b><span>The British capture secret <strong>code books</strong> from the submarine <strong style="white-space: nowrap">U-110</strong>. Germany never finds out.</span><b>1941–45</b><span>Ships are sent <strong>around</strong> the German submarine groups, the &ldquo;wolfpacks&rdquo;.</span><b>1945</b><span>The war in Europe ends, perhaps <strong>2 years earlier</strong>, some historians estimate.</span><b>1974</b><span>The secret becomes <strong>public</strong>. Thousands had stayed silent for 29 years.</span></div>

<div class="callout">Would you act on a secret message if it showed the enemy that you <b>broke the code</b>?</div>

<style>
.ev { display: grid; grid-template-columns: 130px 1fr; gap: 12px 20px; font-size: 23px; line-height: 1.4; }
.ev b { color: var(--c-accent, #3730a3); }
.ev span b, .ev span strong { color: inherit; }
</style>

<!--
German submarines, called U-boats, attacked ships that brought food and material to Britain. They hunted in groups called wolfpacks. The Enigma of the German Navy was harder to break.

On May 9, 1941, British ships forced the submarine U-110 to the surface. Sailors from HMS Bulldog went on board and took the code books. The submarine sank the next day, and Germany did not learn that the books were captured. With this help, Britain could read more naval messages and send ships around the wolfpacks.

Some historians estimate that reading the German messages made the war about two years shorter. Others see a smaller effect. Nobody can know this exactly.

The work stayed secret until 1974, 29 years after the war. The people from Bletchley Park could not tell even their families what they had done.

The question on the slide was a real problem. If the Allies used every message, Germany would notice that Enigma was broken. So they sometimes had to accept losses. This is a hard ethical decision, and there is no simple answer.
-->

---
minutes: 3
---

# Think, pair, share

<div class="card">

1. Why could **brute force alone** not break Enigma?
2. Why was &ldquo;no letter becomes itself&rdquo; a **weakness**?
3. Why does **counting letters** not work when the state changes?

</div>

<div class="callout">Think alone, then talk to your neighbor.</div>

<!--
Question 1: there are about 10 to the power of 23 keys. Even 100,000 people with one key per second would need longer than the age of the universe. The codebreakers had to remove most keys with logic.

Question 2: it gives information to the attacker. If a guessed word has the same letter at the same place as the cipher text, this position is impossible. So many positions can be removed at once.

Question 3: in a simple cipher, the most common letter E always becomes the same letter. So the most common letter in the cipher text is probably E. In Enigma, the cipher changes with every keypress. E becomes many different letters, and all letters appear about equally often.
-->

---
minutes: 1
---

# Four ideas from Enigma

<div class="card">

- **Pipeline:** the current goes in through the stages and back out
- **State:** the rotor positions change with every key
- **Key space:** about 10<sup>23</sup> keys, too many for brute force
- **Pruning:** logic first, then a machine tests the rest

</div>

<style>
.slidev-layout sup { font-size: 0.7em; line-height: 0; }
</style>

<!--
The four ideas follow the lecture. Enigma is a pipeline of stages: plugboard, rotors and reflector, and the same way back. It is a state machine, because the rotor positions change with every key. Its key space is far too large to try all keys. The codebreakers won because they made the search smaller with logic and then used a machine.

The large number of keys was not enough, because the design and the people had weak spots.
-->

---
hide: true
minutes: 0
---

# How Enigma connects to CS2023

| In this lecture | CS2023 knowledge unit |
| --- | --- |
| A classical cipher machine | SEC-Crypto 5 (CS Core) |
| Counting: permutations and combinations | MSF-Discrete 4 (CS Core) |
| State machines | AL-Models 1a (CS Core) |
| Brute force; handling exponential growth | AL-Strategies 1a, 2 (CS Core) |
| History of computing | SEP-History 1, 2 (CS Core) |

- **Dispositions:** collaborative, meticulous

<p class="small">Numbers are topic numbers. Checked against the CS2023 Body of Knowledge (csed.acm.org). Introductory coverage; not full CS Core or KA Core treatment.</p>

<style>
.slidev-layout.slidev-layout table { font-size: 20px; }
.slidev-layout.slidev-layout .small { font-size: 18px; }
</style>

<!--
How this lecture maps to Computer Science Curricula 2023 (CS2023), checked against the Body of Knowledge published at csed.acm.org.

SEC-Crypto topic 5 is classical cryptosystems, including machines. MSF-Discrete topic 4 is permutations, combinations and counting. AL-Models topic 1a is finite state automata. AL-Strategies topic 1a is brute force, and topic 2 is handling exponential growth. SEP-History topics 1 and 2 are the history of computing and its role in the present. The AR tag on the goals slide is indicative: the pipeline of Enigma is used as an introduction to the idea of stages.

Sources of the facts: Ralph Simpson, "The Race to Crack the Enigma Machine", CipherHistory.com, 2018; Crypto Museum (cryptomuseum.com: history, wiring and working of Enigma); Bletchley Park Trust (bletchleypark.org.uk); Imperial War Museums; Wikipedia articles on the Enigma machine, the cryptanalysis of the Enigma, the Bombe, Bletchley Park, U-110 and Ultra.

The coverage is introductory and does not complete any CS2023 unit.
-->

---
minutes: 0.5
---

# Next time: viruses and worms

<div class="cols">
<div class="card blue">

### Try a full Enigma

Change the rotors and add cables: <a href="https://cryptii.com/pipes/enigma-machine" target="_blank">online Enigma simulator</a>

</div>
<div class="card orange">

### Try this at home

Count the ways to pair **6 letters** with **3 cables**.

Hint: how many partners can the first letter have?

</div>
</div>

<Credit>This slide is prepared from Ralph Simpson's presentation (CipherHistory.com)</Credit>

<!--
The next lecture continues with computer security: viruses and worms.

The link opens a simulator where all settings of the machine can be changed.

The solution of the exercise: the first letter has 5 possible partners. The next free letter has 3, and the last two letters form a pair. So there are 5 times 3 times 1, which is 15 ways.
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
