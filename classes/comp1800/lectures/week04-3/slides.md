---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1800 – Substitution and Vigenère Ciphers
info: |
  We finish substitution ciphers and write substitution encryption in Python.
  Then we add a keyword to the message with the Vigenère cipher, a
  polyalphabetic cipher, and write it in Python too.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1800</div>

# The Vigenère cipher <span class="hl">adds a keyword</span> to the message

<p class="cover-course">Computing in Python</p>

<div class="cover-topics">
  <span>Substitution ciphers</span>
  <span>Polyalphabetic</span>
  <span>Vigenère cipher</span>
  <span>mod 26</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <g style="font-family: var(--slidev-font-mono, monospace); font-size: 26px; font-weight: 700" text-anchor="middle">
      <g fill="#f1f5f9" stroke="#94a3b8" stroke-width="2">
        <rect x="10" y="40" width="52" height="52" rx="8" /><rect x="72" y="40" width="52" height="52" rx="8" /><rect x="134" y="40" width="52" height="52" rx="8" /><rect x="196" y="40" width="52" height="52" rx="8" /><rect x="258" y="40" width="52" height="52" rx="8" />
      </g>
      <g fill="#475569"><text x="36" y="75">E</text><text x="98" y="75">N</text><text x="160" y="75">C</text><text x="222" y="75">H</text><text x="284" y="75">B</text></g>
      <g fill="#eef2ff" stroke="#3730a3" stroke-width="3">
        <rect x="10" y="134" width="52" height="52" rx="8" /><rect x="72" y="134" width="52" height="52" rx="8" /><rect x="134" y="134" width="52" height="52" rx="8" /><rect x="196" y="134" width="52" height="52" rx="8" /><rect x="258" y="134" width="52" height="52" rx="8" />
      </g>
      <g fill="#0f172a"><text x="36" y="169">L</text><text x="98" y="169">I</text><text x="160" y="169">M</text><text x="222" y="169">E</text><text x="284" y="169">R</text></g>
      <g fill="#fff7ed" stroke="#c2410c" stroke-width="3">
        <rect x="10" y="240" width="52" height="52" rx="8" /><rect x="72" y="240" width="52" height="52" rx="8" /><rect x="134" y="240" width="52" height="52" rx="8" /><rect x="196" y="240" width="52" height="52" rx="8" /><rect x="258" y="240" width="52" height="52" rx="8" />
      </g>
      <g fill="#c2410c"><text x="36" y="275">P</text><text x="98" y="275">V</text><text x="160" y="275">O</text><text x="222" y="275">L</text><text x="284" y="275">S</text></g>
    </g>
    <g style="font-family: var(--slidev-font-mono, monospace); font-size: 24px; font-weight: 700; fill: #3730a3" text-anchor="middle">
      <text x="36" y="122">+</text><text x="98" y="122">+</text><text x="160" y="122">+</text><text x="222" y="122">+</text><text x="284" y="122">+</text>
      <text x="36" y="224">=</text><text x="98" y="224">=</text><text x="160" y="224">=</text><text x="222" y="224">=</text><text x="284" y="224">=</text>
    </g>
  </svg>
</div>
</div>

<!--
This lecture finishes substitution ciphers, with a monoalphabetic example and substitution encryption in Python, then introduces the Vigenère cipher, a polyalphabetic substitution cipher that adds the letters of a keyword to the message, and writes its encryption and decryption in Python. The lecture ends with work time for Assignment 3.

The drawing on the right shows one piece of the Vigenère example from later in the lecture. The top row, in grey boxes, holds key letters E, N, C, H, B. The middle row, in indigo boxes, holds the plaintext letters L, I, M, E, R, with a plus sign between each key letter and the letter under it. The bottom row, in orange boxes after equals signs, holds the ciphertext letters P, V, O, L, S: L plus E is P, I plus N is V, and so on, each letter shifted by a different amount.

CS2023 mapping (indicative, introductory coverage): Security (SEC) for classical substitution and polyalphabetic ciphers and keys, and Software Development Fundamentals (SDF) for string accumulation, indexing with the modulo operator, and character codes.

See also: last lecture on the shift cipher, substitution ciphers and making a key; next lecture on collections and lists.
-->

---
minutes: 1
---

# Last time: the shift cipher

<div class="card">

What did we talk about last time?

- Shift cipher

</div>

<!--
Last time covered the shift cipher, which shifts every letter of the message the same number of places down the alphabet: with a key k, a letter with value x from 0 to 25 becomes (x + k) mod 26. The Caesar cipher is the shift cipher with key 3. In Python, ord() and chr() turn letters into numbers and back, and decryption is encryption with the negative key. Today continues with substitution ciphers in general, and then a cipher that uses a different shift for each letter.
-->

---
minutes: 2
---

# A substitution cipher replaces each element with another

- Substitution ciphers cover a wide range of ciphers, **including the shift cipher**
- Each element of the plaintext is **substituted** for a corresponding element of the ciphertext
- **Monoalphabetic**: always the same substitution for a letter (or given sequence of letters)
- **Polyalphabetic**: different substitutions throughout the encryption process

<!--
Substitution ciphers cover a wide range of possible ciphers, including the shift cipher. In a substitution cipher, each element of the plaintext is substituted for some corresponding element of the ciphertext. Unlike a transposition cipher, the letters stay in place but are replaced.

Monoalphabetic substitution ciphers always use the same substitutions for a letter, or for a given sequence of letters: in the Caesar cipher, A always becomes D. Polyalphabetic substitution ciphers use different substitutions throughout the encryption process, so the same plaintext letter can become different ciphertext letters at different places in the message. The Vigenère cipher, later today, is polyalphabetic.
-->

---
minutes: 2
---

# A random permutation of the alphabet makes a substitution key

<table class="abc"><tbody>
  <tr><td>A</td><td>B</td><td>C</td><td>D</td><td>E</td><td>F</td><td>G</td><td>H</td><td>I</td><td>J</td><td>K</td><td>L</td><td>M</td><td>N</td><td>O</td><td>P</td><td>Q</td><td>R</td><td>S</td><td>T</td><td>U</td><td>V</td><td>W</td><td>X</td><td>Y</td><td>Z</td></tr>
  <tr class="c"><td>I</td><td>N</td><td>O</td><td>V</td><td>Z</td><td>H</td><td>A</td><td>P</td><td>T</td><td>R</td><td>G</td><td>E</td><td>U</td><td>F</td><td>D</td><td>W</td><td>S</td><td>B</td><td>Q</td><td>Y</td><td>L</td><td>K</td><td>M</td><td>J</td><td>C</td><td>X</td></tr>
</tbody></table>

- We can map to a **random permutation** of letters
- For example: E("MATH IS GREAT") = "UIYP TQ ABZIY"
- **26!** possible permutations
- Hard to check every one

<style>
.abc { border-collapse: separate; border-spacing: 2px; margin: 0 0 8px; }
.abc td { width: 30px; height: 32px; padding: 0; text-align: center; font-family: var(--slidev-font-mono, monospace); font-size: 19px; font-weight: 700; border: 2px solid var(--c-accent, #3730a3); border-radius: 5px; background: var(--c-accent-soft, #eef2ff); }
.abc tr.c td { border-color: var(--c-accent-2, #c2410c); background: var(--c-accent-2-soft, #fff7ed); }
</style>

<!--
Example: a simple monoalphabetic substitution cipher. We can map to a random permutation of letters. The table shows the alphabet in the top row and, under each letter, the letter that replaces it: A becomes I, B becomes N, C becomes O, and so on, to Z, which becomes X. Every letter appears exactly once in the bottom row, so the mapping can be reversed.

For example, E("MATH IS GREAT") = "UIYP TQ ABZIY": M becomes U, A becomes I, T becomes Y, H becomes P, and so on.

There are 26! possible permutations, 26 factorial, which is 26 × 25 × 24 × … × 1, about 4 × 10^26, or 403,291,461,126,605,635,584,000,000. That is far too many to check every one, unlike the 25 keys of the shift cipher. Even so, monoalphabetic ciphers can be broken another way: each plaintext letter always becomes the same ciphertext letter, so the most common ciphertext letter is probably E.
-->

---
minutes: 3
---

# Example continued: encrypt and decrypt with the same key

<table class="abc"><tbody>
  <tr><td>A</td><td>B</td><td>C</td><td>D</td><td>E</td><td>F</td><td>G</td><td>H</td><td>I</td><td>J</td><td>K</td><td>L</td><td>M</td><td>N</td><td>O</td><td>P</td><td>Q</td><td>R</td><td>S</td><td>T</td><td>U</td><td>V</td><td>W</td><td>X</td><td>Y</td><td>Z</td></tr>
  <tr class="c"><td>I</td><td>N</td><td>O</td><td>V</td><td>Z</td><td>H</td><td>A</td><td>P</td><td>T</td><td>R</td><td>G</td><td>E</td><td>U</td><td>F</td><td>D</td><td>W</td><td>S</td><td>B</td><td>Q</td><td>Y</td><td>L</td><td>K</td><td>M</td><td>J</td><td>C</td><td>X</td></tr>
</tbody></table>

- Using the same mapping, perform the following encryption:
  - E("HELP ME") =
- Perform the following decryption:
  - D("VD CDL QZZ YPZ HFDBV") =

<style>
.abc { border-collapse: separate; border-spacing: 2px; margin: 0 0 8px; }
.abc td { width: 30px; height: 32px; padding: 0; text-align: center; font-family: var(--slidev-font-mono, monospace); font-size: 19px; font-weight: 700; border: 2px solid var(--c-accent, #3730a3); border-radius: 5px; background: var(--c-accent-soft, #eef2ff); }
.abc tr.c td { border-color: var(--c-accent-2, #c2410c); background: var(--c-accent-2-soft, #fff7ed); }
</style>

<!--
Using the same mapping as the previous slide, two exercises.

Perform the encryption E("HELP ME"). Find each letter in the top row and take the letter under it: H becomes P, E becomes Z, L becomes E, P becomes W, M becomes U and E becomes Z, so the answer is "PZEW UZ".

Perform the decryption D("VD CDL QZZ YPZ HFDBV"). Decryption goes the other way: find each ciphertext letter in the bottom row and take the letter above it. V is under D, D is under O, so VD is DO; CDL is YOU; QZZ is SEE; YPZ is THE; and HFDBV is FNORD. The answer is "DO YOU SEE THE FNORD", a joke from the novel Illuminatus!, in which the fnords are hidden words that people are trained not to see.
-->

---
minutes: 5
---

# Substitution encryption in Python

- **Algorithm:**
  1. Loop over all characters
     - Convert character to ASCII value
     - Convert to a value from 0–25 by subtracting the value of `'A'`
     - Use this value as an index into the scrambled key alphabet
     - Concatenate the character at this location onto the ciphertext
  2. Return the ciphertext

```python
def substitutionEncrypt(plaintext, key):
```

<!--
The algorithm for substitution encryption in Python. Loop over all characters. For each one: convert the character to its ASCII value; convert the ASCII value to a value from 0 to 25 by subtracting the value of 'A'; use this value as an index into the scrambled key alphabet; and concatenate the character at this location onto the ciphertext. After the loop, return the ciphertext. The slide shows the function header, def substitutionEncrypt(plaintext, key):, where key is a string of the 26 letters in scrambled order.

One complete version of the function:

def substitutionEncrypt(plaintext, key):
    ciphertext = ''
    for letter in plaintext:
        index = ord(letter) - ord('A')
        ciphertext = ciphertext + key[index]
    return ciphertext

The index of a letter in the alphabet is also the position of its replacement in the key: A is 0 and key[0] is the first letter of the key, B is 1 and key[1] is the second, and so on. With the lecture's key, substitutionEncrypt('MATH', 'INOVZHAPTRGEUFDWSBQYLKMJCX') returns 'UIYP'.
-->

---
layout: section
minutes: 0.5
---

# Vigenère Cipher

<!--
The Vigenère cipher was for centuries called "le chiffre indéchiffrable", the indecipherable cipher, because it hides the letter frequencies that break monoalphabetic ciphers.
-->

---
minutes: 2
---

# The Vigenère cipher adds a keyword's letters to the message

- The Vigenère cipher is a form of **polyalphabetic** substitution cipher
- We take a key word and **"add"** its letters to our message
- Assuming letter values are in the range 0–25
  - Add them together
  - Mod by 26 to keep them in the range 0–25
  - If they're not in that range, convert them to that range and then back
- If the message is longer than the keyword, we **start the keyword over** again

<!--
The Vigenère cipher is a form of polyalphabetic substitution cipher. In this cipher, we take a key word and "add" its letters to our message. Assuming letter values are in the range 0 to 25, with A as 0 and Z as 25, we add each message letter and the key letter under it together, then mod by 26 to keep the result in the range 0 to 25. If the values are not in that range to begin with, like the ASCII numbers from ord(), we convert them to that range by subtracting ord('A') first, and then back by adding it again afterwards.

If the message is longer than the keyword, we start the keyword over again, so the keyword repeats under the message as many times as needed.

Each key letter acts like the key of a shift cipher for one position: a key letter A shifts by 0, B by 1, C by 2, and so on. Because the shift changes from letter to letter, the same plaintext letter can become different ciphertext letters, which is what polyalphabetic means.
-->

---
minutes: 3
---

# Vigenère example: key BENCH repeats under the message

- Key: **BENCH**
- Plaintext: A LIMERICK PACKS LAUGHS ANATOMICAL

<table class="vig"><tbody>
  <tr class="k"><td>B</td><td></td><td>E</td><td>N</td><td>C</td><td>H</td><td>B</td><td>E</td><td>N</td><td>C</td><td></td><td>H</td><td>B</td><td>E</td><td>N</td><td>C</td><td></td><td>H</td><td>B</td><td>E</td><td>N</td><td>C</td><td>H</td><td></td><td>B</td><td>E</td><td>N</td><td>C</td><td>H</td><td>B</td><td>E</td><td>N</td><td>C</td><td>H</td></tr>
  <tr class="p"><td>A</td><td></td><td>L</td><td>I</td><td>M</td><td>E</td><td>R</td><td>I</td><td>C</td><td>K</td><td></td><td>P</td><td>A</td><td>C</td><td>K</td><td>S</td><td></td><td>L</td><td>A</td><td>U</td><td>G</td><td>H</td><td>S</td><td></td><td>A</td><td>N</td><td>A</td><td>T</td><td>O</td><td>M</td><td>I</td><td>C</td><td>A</td><td>L</td></tr>
  <tr class="c"><td>B</td><td></td><td>P</td><td>V</td><td>O</td><td>L</td><td>S</td><td>M</td><td>P</td><td>M</td><td></td><td>W</td><td>B</td><td>G</td><td>X</td><td>U</td><td></td><td>S</td><td>B</td><td>Y</td><td>T</td><td>J</td><td>Z</td><td></td><td>B</td><td>R</td><td>N</td><td>V</td><td>V</td><td>N</td><td>M</td><td>P</td><td>C</td><td>S</td></tr>
</tbody></table>

<style>
.vig { border-collapse: separate; border-spacing: 1px; margin-top: 10px; }
.vig td { width: 24px; height: 32px; padding: 0; text-align: center; font-family: var(--slidev-font-mono, monospace); font-size: 18px; font-weight: 700; border-radius: 4px; }
.vig tr.k td:not(:empty) { background: #f1f5f9; color: var(--c-muted, #475569); }
.vig tr.p td:not(:empty) { background: var(--c-accent-soft, #eef2ff); }
.vig tr.c td:not(:empty) { background: var(--c-accent-2-soft, #fff7ed); color: var(--c-accent-2, #c2410c); }
</style>

<!--
The Vigenère example uses the key BENCH and the plaintext A LIMERICK PACKS LAUGHS ANATOMICAL.

The table has three rows. The top row, in grey, is the key, BENCH written over and over. The middle row, in indigo, is the plaintext. The bottom row, in orange, is the ciphertext. At each space the columns are empty: the space is kept and does not use up a key letter, so the key simply continues with the next letter of the message.

Reading the first columns: A plus B is 0 + 1 = 1, which is B. L plus E is 11 + 4 = 15, which is P. I plus N is 8 + 13 = 21, which is V. M plus C is 12 + 2 = 14, which is O. E plus H is 4 + 7 = 11, which is L. Then the key starts over with B: R plus B is 17 + 1 = 18, which is S. When a sum is 26 or more, mod 26 wraps it around; for example, the U in LAUGHS is 20, plus E, 4, is 24, which is Y, while the S in LAUGHS is 18, plus H, 7, is 25, which is Z.

The full ciphertext is B PVOLSMPM WBGXU SBYTJZ BRNVVNMPCS. The plaintext has six A's. Four of them line up with the key letter B and become B, but the second A in ANATOMICAL lines up with N and becomes N, and the last one lines up with C and becomes C. The same plaintext letter can become different ciphertext letters.
-->

---
minutes: 4
---

# Try it: encrypt with your own keyword

<VigenereDemo />

<!--
This interactive lays out a Vigenère encryption the same way as the example. The first box holds the message and the second the keyword, up to eight letters; both keep only the letters A to Z, turned into capitals, and the message keeps its spaces. The Encrypt and Decrypt buttons choose whether key values are added or subtracted.

Underneath is the grid: one column per character of the message, with the key letter at the top in grey, the message letter in the middle in indigo, and the result at the bottom in orange. Spaces are empty columns and do not use up a key letter, as in the example. Clicking a column outlines it, and the sentence at the bottom shows its arithmetic: for column 3 of the starting example, L (11) + E (4) = 15; 15 mod 26 = 15, which is P. The full result is shown on the line above the sentence.

The starting message and key are the lecture example, so the result is B PVOLSMPM WBGXU SBYTJZ BRNVVNMPCS. Switching to Decrypt and pasting that ciphertext into the message box gives back the limerick. A one-letter key turns the Vigenère cipher into a shift cipher: the key B shifts every letter by 1.
-->

---
minutes: 5
---

# Vigenère encryption in Python

- **Algorithm:**
  1. Loop over all characters
     - Convert character to ASCII value
     - Convert to a value from 0–25 by subtracting the value of `'A'`
     - Get appropriate character from key
     - Convert key character to ASCII and subtract `'A'`
     - Add letter value and key value together and mod by 26
     - Add the value of `'A'` to result and convert back to character
     - Concatenate the final character onto the ciphertext
  2. Return the ciphertext

```python
def vigenereEncrypt(plaintext, key):
```

<style>
li { font-size: 20px; margin-top: 1px !important; margin-bottom: 1px !important; }
</style>

<!--
The algorithm for Vigenère encryption in Python. Loop over all characters. For each one: convert the character to its ASCII value; convert the ASCII value to a value from 0 to 25 by subtracting the value of 'A'; get the appropriate character from the key; convert the key character to ASCII and subtract 'A'; add the letter value and the key value together and mod by 26; add the value of 'A' to the result and convert it back to a character; and concatenate the final character onto the ciphertext. After the loop, return the ciphertext. The slide shows the function header, def vigenereEncrypt(plaintext, key):.

One complete version of the function, for messages of capital letters only, like our other ciphers:

def vigenereEncrypt(plaintext, key):
    ciphertext = ''
    for i in range(len(plaintext)):
        value = ord(plaintext[i]) - ord('A')
        shift = ord(key[i % len(key)]) - ord('A')
        ciphertext = ciphertext + chr((value + shift) % 26 + ord('A'))
    return ciphertext

The loop uses an index i, because it needs to know the position to pick the appropriate key letter. i % len(key) is the remainder after dividing by the length of the key, so it counts 0, 1, 2, 3, 4, 0, 1, … for a five-letter key: that is how the key starts over. vigenereEncrypt('ALIMERICKPACKSLAUGHSANATOMICAL', 'BENCH') returns 'BPVOLSMPMWBGXUSBYTJZBRNVVNMPCS', the example's ciphertext without the spaces.
-->

---
minutes: 3
---

# Vigenère decryption subtracts the key instead of adding it

- Do everything **exactly the same** as encryption
- Except **subtract** the key value instead of adding it

```python
def vigenereDecrypt(ciphertext, key):
```

<!--
For Vigenère decryption in Python, do everything exactly the same as encryption, except subtract the key value instead of adding it. The slide shows the function header, def vigenereDecrypt(ciphertext, key):.

One complete version of the function:

def vigenereDecrypt(ciphertext, key):
    plaintext = ''
    for i in range(len(ciphertext)):
        value = ord(ciphertext[i]) - ord('A')
        shift = ord(key[i % len(key)]) - ord('A')
        plaintext = plaintext + chr((value - shift) % 26 + ord('A'))
    return plaintext

Subtracting can give a negative number, for example B (1) minus N (13) is -12, but Python's % 26 always gives a result from 0 to 25, so -12 % 26 is 14, the letter O, and the wrap-around works in both directions. vigenereDecrypt('BPVOLSMPMWBGXUSBYTJZBRNVVNMPCS', 'BENCH') returns 'ALIMERICKPACKSLAUGHSANATOMICAL'.
-->

---
layout: center
class: text-center
minutes: 15
---

# Work time for Assignment 3

<WorkTimer :minutes="15" />

<!--
Work time for Assignment 3. The timer counts down from 15 minutes: its Start button begins the countdown, and the plus and minus buttons adjust the time.
-->

---
minutes: 1
---

# Next time: collections and lists

<div class="cols">
<div class="card blue">

### Next time

- Collections and lists

</div>
<div class="card orange">

### Reminders

- Read Chapter 4 of the textbook

</div>
</div>

<Credit />

<!--
Upcoming. Next time covers collections and lists: Python values that hold many items in order, such as a list of numbers or words, which can be indexed, sliced and looped over much like strings.

Reminder: read Chapter 4 of the textbook.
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
