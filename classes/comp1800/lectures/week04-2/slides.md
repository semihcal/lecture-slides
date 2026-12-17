---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1800 – Shift and Substitution Ciphers
info: |
  We encrypt with the shift cipher, the code Julius Caesar used, and write it
  in Python with ord() and chr(). Then we move on to substitution ciphers and
  let Python make a random key for us.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1800</div>

# A substitution cipher <span class="hl">replaces each letter</span>

<p class="cover-course">Computing in Python</p>

<div class="cover-topics">
  <span>Shift cipher</span>
  <span>Caesar cipher</span>
  <span>mod 26</span>
  <span>Substitution cipher</span>
  <span>makeKey()</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <defs>
      <marker id="cover-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto">
        <path d="M0,0 L10,5 L0,10 z" fill="#3730a3" />
      </marker>
    </defs>
    <g style="font-family: var(--slidev-font-mono, monospace); font-size: 28px; font-weight: 700; fill: #0f172a" text-anchor="middle">
      <rect x="10" y="60" width="52" height="52" rx="8" fill="#eef2ff" stroke="#3730a3" stroke-width="3" /><text x="36" y="96">A</text>
      <rect x="72" y="60" width="52" height="52" rx="8" fill="#eef2ff" stroke="#3730a3" stroke-width="3" /><text x="98" y="96">B</text>
      <rect x="134" y="60" width="52" height="52" rx="8" fill="#eef2ff" stroke="#3730a3" stroke-width="3" /><text x="160" y="96">C</text>
      <rect x="196" y="60" width="52" height="52" rx="8" fill="#eef2ff" stroke="#3730a3" stroke-width="3" /><text x="222" y="96">D</text>
      <rect x="258" y="60" width="52" height="52" rx="8" fill="#eef2ff" stroke="#3730a3" stroke-width="3" /><text x="284" y="96">E</text>
      <rect x="10" y="208" width="52" height="52" rx="8" fill="#fff7ed" stroke="#c2410c" stroke-width="3" /><text x="36" y="244">D</text>
      <rect x="72" y="208" width="52" height="52" rx="8" fill="#fff7ed" stroke="#c2410c" stroke-width="3" /><text x="98" y="244">E</text>
      <rect x="134" y="208" width="52" height="52" rx="8" fill="#fff7ed" stroke="#c2410c" stroke-width="3" /><text x="160" y="244">F</text>
      <rect x="196" y="208" width="52" height="52" rx="8" fill="#fff7ed" stroke="#c2410c" stroke-width="3" /><text x="222" y="244">G</text>
      <rect x="258" y="208" width="52" height="52" rx="8" fill="#fff7ed" stroke="#c2410c" stroke-width="3" /><text x="284" y="244">H</text>
    </g>
    <g stroke="#3730a3" stroke-width="3">
      <path d="M36 112 L36 202" marker-end="url(#cover-arrow)" /><path d="M98 112 L98 202" marker-end="url(#cover-arrow)" />
      <path d="M160 112 L160 202" marker-end="url(#cover-arrow)" /><path d="M222 112 L222 202" marker-end="url(#cover-arrow)" />
      <path d="M284 112 L284 202" marker-end="url(#cover-arrow)" />
    </g>
    <text x="160" y="36" text-anchor="middle" style="font-size: 18px; fill: #475569">plaintext</text>
    <text x="160" y="164" text-anchor="middle" style="font-family: var(--slidev-font-mono, monospace); font-size: 22px; font-weight: 700; fill: #3730a3; paint-order: stroke; stroke: #fff; stroke-width: 8px">+3</text>
    <text x="160" y="294" text-anchor="middle" style="font-size: 18px; fill: #475569">ciphertext</text>
  </svg>
</div>
</div>

<!--
This lecture covers two families of ciphers that change letters instead of moving them. First the shift cipher, which shifts every letter the same number of places down the alphabet; the Caesar cipher is the shift cipher with a key of 3. It is written in Python with ord(), chr() and the mod operator. Then substitution ciphers in general, where each letter is replaced according to a scrambled alphabet, written in Python along with a function that makes a random key.

The drawing on the right shows a shift by 3. The top row holds the plaintext letters A, B, C, D, E in indigo boxes; arrows labeled +3 lead down to the bottom row of orange boxes, D, E, F, G, H: each letter is replaced by the letter three places later.

CS2023 mapping (indicative, introductory coverage): Security (SEC) for classical substitution ciphers, keys and key space, and Software Development Fundamentals (SDF) for string accumulation, modular arithmetic, character codes and random numbers.

See also: last lecture on transposition ciphers, ord() and chr(); next lecture on the Vigenère cipher.
-->

---
minutes: 1
---

# Last time: transposition ciphers, ord() and chr()

<div class="card">

What did we talk about last time?

- Looping over strings
- Cryptography
- Transposition cipher
- `ord()` and `chr()` functions

</div>

<!--
Last time covered looping over strings, either with range(len(text)) and an index or directly with for letter in text; the basic ideas of cryptography; transposition ciphers, which reorder letters, such as the rail fence and the even-odd shuffle; and the ord() and chr() functions, which convert between characters and numbers. Today builds the shift cipher on top of ord() and chr().
-->

---
minutes: 2
---

# Review: ord() gives a character's number; chr() gives it back

- `ord()` converts a single-character string into the **integer** that represents it
- `chr()` converts that number back into a **string**

```python {all|1|2|all}
number = ord('a')    # number contains 97
letter = chr(100)    # letter contains 'd'
```

<!--
A review of ord() and chr(). We can convert a string with a single character in it into the integer that represents it with the ord() function. If you know the numerical value of a character, you can convert that number back into a string using the chr() function. Each click highlights the next line.

Line 1 stores ord('a'), which is 97, in number. Line 2 stores chr(100) in letter: 100 is three more than 97, and the lower-case letters are contiguous, so chr(100) is 'd', three letters after a. That arithmetic on character numbers is exactly how a shift cipher works.
-->

---
layout: section
minutes: 0.5
---

# Shift Cipher

<!--
The shift cipher is one of the oldest known ciphers, and the simplest substitution cipher.
-->

---
minutes: 2
---

# A shift cipher moves every letter k places down the alphabet

- A shift cipher encrypts by **shifting** all letters down in the alphabet
- Latin alphabet: 26 (well, 25) possible shift ciphers
- Model A, B, C, … Z as **0, 1, 2, … 25**
- Let the key **k** be the shift
- For a given letter with value x:
  - encrypt(x) = (x + k) **mod** 26

<!--
A shift cipher encrypts a message by shifting all of the letters down in the alphabet by the same amount. Using the Latin alphabet, there are 26 possible shift ciphers, well, 25: a shift of 0 leaves the message unchanged, so it does not hide anything.

We can model a shift cipher by thinking of the letters A, B, C, up to Z as the numbers 0, 1, 2, up to 25. Then we let the key k be the shift. For a given letter with value x, encrypt(x) = (x + k) mod 26. Mod is the remainder after division, written % in Python. It makes the alphabet wrap around: with k = 3, Y is 24, 24 + 3 is 27, and 27 mod 26 is 1, which is B. Without the mod, the result would run past Z.
-->

---
minutes: 3
---

# Caesar cipher: the shift cipher with key 3

<table class="abc"><tbody>
  <tr><td>A</td><td>B</td><td>C</td><td>D</td><td>E</td><td>F</td><td>G</td><td>H</td><td>I</td><td>J</td><td>K</td><td>L</td><td>M</td><td>N</td><td>O</td><td>P</td><td>Q</td><td>R</td><td>S</td><td>T</td><td>U</td><td>V</td><td>W</td><td>X</td><td>Y</td><td>Z</td></tr>
  <tr class="c"><td>D</td><td>E</td><td>F</td><td>G</td><td>H</td><td>I</td><td>J</td><td>K</td><td>L</td><td>M</td><td>N</td><td>O</td><td>P</td><td>Q</td><td>R</td><td>S</td><td>T</td><td>U</td><td>V</td><td>W</td><td>X</td><td>Y</td><td>Z</td><td>A</td><td>B</td><td>C</td></tr>
</tbody></table>

- E("KILL EDWARD") = "NLOO HGZDUG"
- What is E("I DRINK YOUR MILKSHAKE")?
- What is D("EUHDNLWGRZQ")?
- This code was actually used by **Julius Caesar** to send messages to his generals

<style>
.abc { border-collapse: separate; border-spacing: 2px; margin: 0 0 8px; }
.abc td { width: 30px; height: 32px; padding: 0; text-align: center; font-family: var(--slidev-font-mono, monospace); font-size: 19px; font-weight: 700; border: 2px solid var(--c-accent, #3730a3); border-radius: 5px; background: var(--c-accent-soft, #eef2ff); }
.abc tr.c td { border-color: var(--c-accent-2, #c2410c); background: var(--c-accent-2-soft, #fff7ed); }
</style>

<!--
Example: the Caesar cipher. The table shows the alphabet in the top row, in indigo, and under each letter, in orange, the letter it becomes with a shift of 3: A becomes D, B becomes E, and so on, until X, Y and Z wrap around to A, B and C.

E stands for encryption and D for decryption. E("KILL EDWARD") = "NLOO HGZDUG": K becomes N, I becomes L, L becomes O, and so on. The space is left as it is.

What is E("I DRINK YOUR MILKSHAKE")? Shifting each letter by 3 gives "L GULQN BRXU PLONVKDNH".

What is D("EUHDNLWGRZQ")? Decryption shifts each letter 3 places back, finding the ciphertext letter in the bottom row and reading the letter above it: E comes from B, U from R, H from E, and so on, giving "BREAKITDOWN", or BREAK IT DOWN without the spaces.

This code was actually used by Julius Caesar, who used it to send messages to his generals; the Roman historian Suetonius describes it.
-->

---
minutes: 5
---

# Shift encryption in Python

- **Algorithm:**
  1. Loop over all characters
     - Convert character to ASCII value
     - Convert to a value from 0–25 by subtracting the value of `'A'`
     - Add the key to the result
     - Compute the result modulus 26 (numbers bigger than 25 wrap around)
     - Add back the value of `'A'` to get an ASCII value again
     - Turn it back into a character and concatenate it onto the ciphertext
  2. Return the ciphertext

```python
def shiftEncrypt(plaintext, key):
```

<style>
li { font-size: 20px; margin-top: 1px !important; margin-bottom: 1px !important; }
</style>

<!--
The algorithm for shift encryption in Python. Loop over all characters. For each one: convert the character to its ASCII value; convert the ASCII value to a value from 0 to 25 by subtracting the value of 'A'; add the key to the result; compute the result modulus 26, which makes numbers bigger than 25 wrap around; add back the value of 'A' to turn a value from 0 to 25 back into an ASCII value; and turn the ASCII value back into a character and concatenate it onto the ciphertext. After the loop, return the ciphertext. The slide shows the function header, def shiftEncrypt(plaintext, key):.

One complete version of the function:

def shiftEncrypt(plaintext, key):
    ciphertext = ''
    for letter in plaintext:
        value = ord(letter) - ord('A')
        value = (value + key) % 26
        ciphertext = ciphertext + chr(value + ord('A'))
    return ciphertext

The loop can go over the characters directly, because it does not need their positions. ord(letter) - ord('A') turns A into 0, B into 1 and so on up to Z, 25. Adding the key and taking % 26 shifts the value and wraps it around. chr(value + ord('A')) turns the shifted value back into a capital letter, which is added to the ciphertext accumulator. shiftEncrypt('HELLO', 7) returns 'OLSSV'.
-->

---
minutes: 3
---

# Decrypting is encrypting with the negative key

- Reversing the process is simple
- "Encrypt" the ciphertext with the **negation** of the key
- For example: encrypted with key 7 → decrypt by encrypting with key −7
- Our decrypt function should simply call the encrypt function with a negative key

```python
def shiftDecrypt(ciphertext, key):
```

<!--
Reversing the process to decrypt the ciphertext is simple. All we need to do is "encrypt" the ciphertext with the negation of the key we used to encrypt. For example, if we encrypted with a key of 7, we can decrypt by encrypting with a key of -7. Our decrypt function should simply call the encrypt function with a negative key. The slide shows the function header, def shiftDecrypt(ciphertext, key):.

One complete version of the function is a single line:

def shiftDecrypt(ciphertext, key):
    return shiftEncrypt(ciphertext, -key)

This works because Python's % always gives a result from 0 to 25 when dividing by 26, even for negative numbers: for example, (0 - 7) % 26 is 19, so A shifted by -7 wraps around to T. shiftDecrypt('OLSSV', 7) returns 'HELLO'.
-->

---
minutes: 1
---

# Our shift cipher only handles the letters A to Z

- Our implementation expects all input characters to be from `'A'` up to `'Z'`
- That's why subtracting `ord('A')` gives values between 0 and 25
- Other characters (digits, lowercase letters, punctuation) cause **strange results**

<!--
A quick note: our implementation expects all input characters to be from 'A' up to 'Z'. That is why subtracting ord('A') makes the values be between 0 and 25.

Inputting strings that contain characters other than uppercase letters, for example digits, lowercase letters or punctuation, will cause strange results. A space is number 32, so ord(' ') - ord('A') is -33; with a key of 3, (-33 + 3) % 26 is 22, which is W. So shiftEncrypt('KILL EDWARD', 3) gives NLOOWHGZDUG, with a W where the space was. A lower-case letter is turned into some other upper-case letter in the same way, because the arithmetic assumes it is a capital.
-->

---
layout: section
minutes: 0.5
---

# Substitution Ciphers

<!--
The shift cipher is one member of a much bigger family: substitution ciphers.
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

Monoalphabetic substitution ciphers always use the same substitutions for a letter, or for a given sequence of letters: in the Caesar cipher, A always becomes D. Polyalphabetic substitution ciphers use different substitutions throughout the encryption process, so the same plaintext letter can become different ciphertext letters at different places in the message. The Vigenère cipher, next lecture, is polyalphabetic.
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
minutes: 4
---

# Try it: shift and substitute a message

<SubstitutionDemo />

<!--
This interactive has two tabs, one for each cipher. Each tab shows the alphabet in a top row of indigo boxes and, under each letter, the cipher letter that replaces it, in orange. Messages keep only the letters A to Z, turned into capitals, and spaces, which are left in place.

In the Shift cipher tab, the minus and plus buttons set the key from 0 to 25, wrapping around, and the bottom row shifts to match. With key 3 it is the Caesar table from the earlier slide. The Encrypt and Decrypt buttons choose the direction, and the box shows the message and its result: encrypting KILL EDWARD with key 3 gives NLOO HGZDUG, and decrypting shifts by the negative key.

The Substitution cipher tab starts with the lecture's key, INOVZHAPTRGEUFDWSBQYLKMJCX, and the message MATH IS GREAT, which encrypts to UIYP TQ ABZIY. Decrypt finds each letter in the key row and takes the letter above it.

The New random key button runs the makeKey() algorithm one step at a time. It starts with the whole alphabet and an empty key, drawn as dashed boxes. Each Next step press picks a random index into the remaining alphabet, adds that letter to the end of the key, and removes it from the alphabet, which is shown as the string alphabet shrinking by one letter. Finish does the remaining steps at once. After 26 steps the alphabet is empty and the new key is a random permutation, used for encrypting from then on. The Lecture's key button puts the original key back. The sentence at the bottom explains each step in words.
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
minutes: 1
---

# Our substitution cipher differs from the book's

- Our version is **different from the book's**
- We only use **uppercase** letters
- We don't have a **space**
- We don't have to use the `find()` function
  - But it's a good idea to learn about `find()` on your own

<!--
A quick note: our version of the substitution cipher is different from the book's. We only use uppercase letters. We do not have a space in our alphabet, so spaces cannot be encrypted; the book's version adds the space as a 27th character. And we do not have to use the find() function, because we compute a letter's position with ord() instead of searching for it.

But it is a good idea to learn about find() on your own. For a string, s.find(t) returns the index of the first place t appears in s, or -1 if it does not appear: for example, 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.find('C') is 2. Decryption is one place it helps: the position of a ciphertext letter in the key tells you which plaintext letter it came from.
-->

---
minutes: 1
---

# Python can scramble the alphabet to make a key

- One annoying thing about a substitution cipher: you have to come up with a **permutation** (a scrambling) of the alphabet
- But **Python can help us** do that!

<!--
Making a key: one of the annoying things about using a substitution cipher is that you have to come up with a permutation, a scrambling, of the alphabet: all 26 letters, each exactly once, in a random order. Doing that by hand is slow and people are bad at being random. But Python can help us do that, with the random library and one small helper function.
-->

---
minutes: 3
---

# removeChar() returns a string without one character

- First, we need a function that:
  - Takes a string and an index
  - Returns a new string with that index removed
  - In other words, the characters **before** the index concatenated to the characters **after** the index
- We can do that in a **single line** of Python

```python
def removeChar(string, index):
```

<!--
First, we need a function that takes a string and an index and returns a new string with that index removed. In other words, we return the string with all the characters before the index concatenated to all the characters after the index. We can do that in a single line of Python. The slide shows the function header, def removeChar(string, index):.

One complete version of the function:

def removeChar(string, index):
    return string[:index] + string[index + 1:]

The slice string[:index] is everything before the index, and string[index + 1:] is everything after it, skipping the character at index itself. Joining them with + gives the string without that one character. removeChar('python', 2) returns 'pyhon'. The original string is not changed; as with all string operations, a new string is returned.
-->

---
minutes: 5
---

# Making a key: pick random letters one by one

- **Algorithm:**
  1. Create a string that holds all the characters of the alphabet
  2. Loop as many times as the length of the alphabet:
     - Pick a random integer between 0 and the remaining length of the alphabet
     - Put the character at that location at the end of the key we're making
     - Use `removeChar()` to remove the character at that location from the alphabet
  3. Return the key

```python
def makeKey():
```

<style>
li { font-size: 20px; margin-top: 1px !important; margin-bottom: 1px !important; }
</style>

<!--
The algorithm for making a key. Create a string that holds all the characters of the alphabet. Loop as many times as the length of the alphabet. Each time: pick a random integer between 0 and the remaining length of the alphabet; put the character at that location at the end of the key we are making; and use removeChar() to remove the character at that location from the alphabet. After the loop, return the key. The slide shows the function header, def makeKey():, which takes no parameters.

One complete version of the function:

import random

def makeKey():
    alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    key = ''
    for i in range(len(alphabet)):
        index = random.randint(0, len(alphabet) - 1)
        key = key + alphabet[index]
        alphabet = removeChar(alphabet, index)
    return key

range(len(alphabet)) is computed once at the start, when the alphabet has 26 letters, so the loop runs 26 times even though the alphabet shrinks. random.randint() includes both ends, so the upper limit is the remaining length minus 1, the last valid index. Because each chosen letter is removed, no letter can be picked twice, and after 26 picks every letter is in the key exactly once. One run returned BKDNIHWPLMRSJCYAVUEQZOFGTX; every run gives a different permutation.
-->

---
minutes: 1
---

# Next time: the Vigenère cipher

<div class="cols">
<div class="card blue">

### Next time

- Vigenère cipher

</div>
<div class="card orange">

### Reminders

- Read Section 3.7 of the textbook

</div>
</div>

<Credit />

<!--
Upcoming. Next time covers the Vigenère cipher, a polyalphabetic substitution cipher that uses a keyword to shift each letter by a different amount.

Reminder: read Section 3.7 of the textbook.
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
