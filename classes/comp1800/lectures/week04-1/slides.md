---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1800 – Cryptography and Characters
info: |
  We start cryptography: encryption, decryption, keys and transposition
  ciphers such as the rail fence and the even-odd shuffle, which we write in
  Python. Then we turn characters into numbers and back with ord() and chr().
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1800</div>

# A transposition cipher <span class="hl">reorders the letters</span>

<p class="cover-course">Computing in Python</p>

<div class="cover-topics">
  <span>Encryption</span>
  <span>Rail fence</span>
  <span>Even-odd shuffle</span>
  <span>for letter in text</span>
  <span>ord() and chr()</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <g stroke="#475569" stroke-width="3">
      <line x1="85" y1="104" x2="35" y2="214" />
      <line x1="189" y1="104" x2="87" y2="214" />
      <line x1="293" y1="104" x2="139" y2="214" />
      <line x1="33" y1="104" x2="183" y2="214" />
      <line x1="137" y1="104" x2="235" y2="214" />
      <line x1="241" y1="104" x2="287" y2="214" />
    </g>
    <g style="font-family: var(--slidev-font-mono, monospace); font-size: 28px; font-weight: 700; fill: #0f172a" text-anchor="middle">
      <rect x="11" y="56" width="44" height="48" rx="8" fill="#eef2ff" stroke="#3730a3" stroke-width="3" /><text x="33" y="90">S</text>
      <rect x="63" y="56" width="44" height="48" rx="8" fill="#fff7ed" stroke="#c2410c" stroke-width="3" /><text x="85" y="90">E</text>
      <rect x="115" y="56" width="44" height="48" rx="8" fill="#eef2ff" stroke="#3730a3" stroke-width="3" /><text x="137" y="90">C</text>
      <rect x="167" y="56" width="44" height="48" rx="8" fill="#fff7ed" stroke="#c2410c" stroke-width="3" /><text x="189" y="90">R</text>
      <rect x="219" y="56" width="44" height="48" rx="8" fill="#eef2ff" stroke="#3730a3" stroke-width="3" /><text x="241" y="90">E</text>
      <rect x="271" y="56" width="44" height="48" rx="8" fill="#fff7ed" stroke="#c2410c" stroke-width="3" /><text x="293" y="90">T</text>
      <rect x="13" y="214" width="44" height="48" rx="8" fill="#fff7ed" stroke="#c2410c" stroke-width="3" /><text x="35" y="248">E</text>
      <rect x="65" y="214" width="44" height="48" rx="8" fill="#fff7ed" stroke="#c2410c" stroke-width="3" /><text x="87" y="248">R</text>
      <rect x="117" y="214" width="44" height="48" rx="8" fill="#fff7ed" stroke="#c2410c" stroke-width="3" /><text x="139" y="248">T</text>
      <rect x="161" y="214" width="44" height="48" rx="8" fill="#eef2ff" stroke="#3730a3" stroke-width="3" /><text x="183" y="248">S</text>
      <rect x="213" y="214" width="44" height="48" rx="8" fill="#eef2ff" stroke="#3730a3" stroke-width="3" /><text x="235" y="248">C</text>
      <rect x="265" y="214" width="44" height="48" rx="8" fill="#eef2ff" stroke="#3730a3" stroke-width="3" /><text x="287" y="248">E</text>
    </g>
    <text x="160" y="36" text-anchor="middle" style="font-size: 18px; fill: #475569">plaintext</text>
    <text x="160" y="296" text-anchor="middle" style="font-size: 18px; fill: #475569">ciphertext</text>
  </svg>
</div>
</div>

<!--
This lecture starts cryptography: what encryption, decryption, plaintext, ciphertext and keys are, and transposition ciphers, which reorder the letters of a message. It shows the rail fence cipher and the even-odd shuffle, a new way to loop over the characters of a string, and the even-odd shuffle written in Python. The second part turns characters into numbers and back with ord() and chr(), and looks at the ASCII table.

The drawing on the right shows an even-odd shuffle. The top row is the plaintext SECRET, one letter per box; the letters at even positions, S, C and E, are in indigo boxes, and the letters at odd positions, E, R and T, are in orange boxes. Lines lead from each letter to its new place in the bottom row, the ciphertext ERTSCE: first the odd letters E, R, T, then the even letters S, C, E. No letter changes; they only move.

CS2023 mapping (indicative, introductory coverage): Security (SEC) for basic cryptography vocabulary and classical ciphers, and Software Development Fundamentals (SDF) for iterating over strings, string accumulation and character codes.

See also: last lecture on input() and type conversion; next lecture on substitution ciphers and random keys.
-->

---
minutes: 1
---

# Last time: input() and conversion functions

<div class="card">

What did we talk about last time?

- Reading input with `input()`
- Conversion functions
  - `int()` to turn things into integers
  - `float()` to turn things into floating-point numbers
  - `str()` to turn things into strings
- Work time for assignments

</div>

<!--
Last time covered reading input with input(), which always gives back the text the user typed as a string, and the conversion functions: int() to turn things into integers, float() to turn things into floating-point numbers, and str() to turn things into strings. There was also work time for assignments. Today's ciphers work on strings, and ord() and chr() add one more kind of conversion, between characters and numbers.
-->

---
layout: section
minutes: 0.5
---

# Cryptography

<!--
Cryptography is about keeping messages secret, and it is one of the oldest uses of computation.
-->

---
minutes: 1
---

# Cryptography hides a message's meaning; cryptanalysis breaks it

- Cryptography: **"secret writing"**
- The art of encoding a message so that its meaning is hidden
- **Cryptanalysis** is breaking those codes

<!--
The word cryptography means "secret writing". It is the art of encoding a message so that its meaning is hidden from anyone who is not supposed to read it. Cryptanalysis is the other side: breaking those codes, recovering the message without being given the secret.

The two grow together: every new way of hiding messages invites new ways of breaking them. Today's ciphers are classical ones, easy to break, but they introduce the vocabulary and ideas that modern cryptography still uses.
-->

---
minutes: 2
---

# Encryption turns plaintext into ciphertext; decryption reverses it

<div class="cols center">
<div>

- **Encryption**: taking a message and encoding it
- **Decryption**: decoding the code back into a message
- **Key**: an extra piece of information used in the encryption process

</div>
<div>

<svg class="flow" viewBox="0 0 400 220" role="img" aria-label="Plaintext goes through encryption with a key to become ciphertext; ciphertext goes through decryption back to plaintext.">
  <defs>
    <marker id="flow-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" fill="#3730a3" />
    </marker>
  </defs>
  <rect x="4" y="70" width="128" height="52" rx="12" fill="#eef2ff" stroke="#3730a3" stroke-width="3" />
  <text x="68" y="103" text-anchor="middle" class="t">plaintext</text>
  <rect x="268" y="70" width="128" height="52" rx="12" fill="#fff7ed" stroke="#c2410c" stroke-width="3" />
  <text x="332" y="103" text-anchor="middle" class="t">ciphertext</text>
  <path d="M132 84 L264 84" stroke="#3730a3" stroke-width="3" marker-end="url(#flow-arrow)" />
  <text x="200" y="74" text-anchor="middle" class="s">encryption</text>
  <path d="M268 112 L136 112" stroke="#3730a3" stroke-width="3" marker-end="url(#flow-arrow)" />
  <text x="200" y="138" text-anchor="middle" class="s">decryption</text>
  <rect x="160" y="2" width="80" height="34" rx="17" fill="#fff" stroke="#475569" stroke-width="2" />
  <text x="200" y="26" text-anchor="middle" class="s">key</text>
  <path d="M200 36 L200 52" stroke="#475569" stroke-width="2" />
</svg>

</div>
</div>

<style>
.flow { width: 100%; max-width: 400px; }
.flow .t { font-family: var(--slidev-font-mono, monospace); font-size: 20px; fill: var(--c-ink, #0f172a); }
.flow .s { font-size: 18px; fill: var(--c-muted, #475569); }
</style>

<!--
Encryption is the process of taking a message and encoding it. Decryption is the process of decoding the code back into a message. A plaintext is a message before encryption, and a ciphertext is the message in encrypted form. A key is an extra piece of information used in the encryption process; without the right key, decryption should be hard.

The drawing on the right shows the cycle. On the left is a box labeled plaintext and on the right a box labeled ciphertext. An arrow labeled encryption goes from plaintext to ciphertext, with a small box labeled key feeding into it from above. A second arrow, labeled decryption, goes back from ciphertext to plaintext.
-->

---
minutes: 1
---

# A transposition cipher reorders letters without changing them

- In a **transposition cipher**, the letters are reordered but their values are not changed
- Any transposition cipher is a **permutation** function of some kind

<!--
In a transposition cipher, the letters are reordered but their values are not changed: every letter of the plaintext appears in the ciphertext exactly once, just in a different place.

Any transposition cipher is a permutation function of some kind. A permutation is a rearrangement: a rule that says, for each position in the plaintext, which position the letter moves to in the ciphertext. Decryption applies the reverse rearrangement. One consequence is that the ciphertext has exactly the same letters as the plaintext, so counting letters reveals nothing new, but it also hints to a cryptanalyst that only the order was changed.
-->

---
minutes: 3
---

# Rail fence: write down the rails, then read across

- Write the message **vertically** along a fixed number of "rails," wrapping back to the top at the bottom
- Store it **horizontally** to finish (also known as a columnar transposition)

<p class="small">Encryption of "WE ARE DISCOVERED, FLEE AT ONCE" with three rails:</p>

<table class="rails"><tbody>
  <tr><td>W</td><td>R</td><td>I</td><td>O</td><td>R</td><td>F</td><td>E</td><td>O</td><td>E</td></tr>
  <tr><td>E</td><td>E</td><td>S</td><td>V</td><td>E</td><td>L</td><td>A</td><td>N</td><td>X</td></tr>
  <tr><td>A</td><td>D</td><td>C</td><td>E</td><td>D</td><td>E</td><td>T</td><td>C</td><td>J</td></tr>
</tbody></table>

<p>Ciphertext: <code>WRIORFEOEEESVELANXADCEDETCJ</code></p>

<style>
.rails { border-collapse: separate; border-spacing: 4px; margin: 4px 0; }
.rails td { width: 40px; height: 38px; text-align: center; font-family: var(--slidev-font-mono, monospace); font-size: 22px; font-weight: 700; border: 2px solid var(--c-accent, #3730a3); border-radius: 6px; background: var(--c-accent-soft, #eef2ff); padding: 0; }
</style>

<!--
In the rail fence cipher, a message is written vertically along a fixed number of "rails," wrapping back to the top when the bottom is reached. To finish the encryption, the message is stored horizontally. This is also known as a columnar transposition.

The example encrypts "WE ARE DISCOVERED, FLEE AT ONCE" with three rails. The spaces and punctuation are dropped, leaving 25 letters. Writing them down the three rails column by column, the first column is W, E, A; the second is R, E, D; the third is I, S, C; and so on. The last column has only E from the message, so two filler letters, X and J, complete it. Reading the three rails left to right then gives the ciphertext: the first rail is WRIORFEOE, the second is EESVELANX and the third is ADCEDETCJ, which together make WRIORFEOEEESVELANXADCEDETCJ.

The key for this cipher is the number of rails. Someone who knows there are three rails can split the ciphertext into three rows of nine and read it back down the columns.
-->

---
minutes: 2
---

# Even-odd shuffle: odd positions, then even

- We can do a simple transposition cipher by:
  - Putting all characters with **even** locations in a string
  - Putting all characters with **odd** locations in a string
  - Concatenating the **odd** string with the **even** string
- Example:
  - Plaintext: `'My hovercraft is full of eels'`
  - Even characters: `'M oecati ulo es'`
  - Odd characters: `'yhvrrf sfl fel'`
  - Full ciphertext: `'yhvrrf sfl felM oecati ulo es'`

<!--
We can do a simple transposition cipher by putting all characters with even locations in one string, putting all characters with odd locations in another string, and concatenating the odd string with the even string. Locations are indexes, counted from 0, so the even locations are 0, 2, 4 and so on.

In the example, the plaintext is 'My hovercraft is full of eels', 29 characters including the spaces. The even characters, at indexes 0, 2, 4 and so on, are M, space, o, e, c, a, t, i, space, u, l, o, space, e, s, giving 'M oecati ulo es'. The odd characters, at indexes 1, 3, 5 and so on, give 'yhvrrf sfl fel'. The full ciphertext is the odd string followed by the even string: 'yhvrrf sfl felM oecati ulo es'.

Spaces are characters too, so they move like everything else. With an odd number of characters, as here, the even string is one character longer than the odd string.
-->

---
minutes: 4
---

# Try it: encrypt your own message

<CipherDemo />

<!--
This interactive has two tabs, one for each cipher.

The Rail fence tab has a plaintext box and buttons that set the number of rails from 2 to 5. The plaintext is reduced to its letters in upper case, as on the rail fence slide, and written down the rails column by column. Each row of boxes is one rail, labeled rail 1, rail 2 and so on. When the letters do not fill the last column, filler letters X, J, Q and Z complete it, drawn with dashed borders. The ciphertext line reads the rails left to right. With the starting message and three rails, it shows exactly the grid and ciphertext from the rail fence slide; with two rails the same message fills thirteen columns, one filler X completes the last one, and the ciphertext becomes WAEICVRDLETNEERDSOEEFEAOCX. Changing the number of rails changes the ciphertext completely, which is why the number of rails acts as the key.

The Even-odd shuffle tab has its own plaintext box. Each character is drawn in a box with its index above it: characters at even indexes in indigo boxes, characters at odd indexes in orange boxes. Underneath are the even string, the odd string, the ciphertext, which is odd plus even, and the result of decrypting the ciphertext again, which matches the plaintext. The starting message is 'My hovercraft is full of eels', the example from the previous slide.

The sentence at the bottom explains each result in words.
-->

---
minutes: 2
---

# A for loop can go over a string's characters directly

- So far, `for` loops have used `range()`
- Use the length and indexing to visit every character
- Or loop over the characters **directly**

```python {all|1|2|3|4|all}
for i in range(len(text)):
    print(text[i])
for letter in text: # equivalent to loop above
    print(letter)
```

<!--
So far, we have only talked about using a for loop with a range() function. We can use that to iterate over all the characters in a string by using the length of the string and indexing into it. We can also iterate over all the characters in a string directly with a for loop. Each click highlights the next line.

Lines 1 and 2 are the first way: range(len(text)) gives the indexes 0, 1, 2 and so on up to the length minus 1, and text[i] picks out the character at each index, so each character is printed on its own line.

Lines 3 and 4 are the second way and are equivalent to the loop above: for letter in text makes letter take each character of text in turn, from first to last, without any index. If text is 'cat', both loops print c, a and t on three lines.

The direct loop is shorter, but it does not give the index. The even-odd cipher needs to know whether each character's index is even or odd, so it uses the first form.
-->

---
minutes: 5
---

# Even-odd encryption in Python

- **Algorithm:**
  1. Loop over all characters
     - Concatenate characters with **even** locations onto a special even string
     - Concatenate characters with **odd** locations onto a special odd string
  2. Concatenate the odd string with the even string and **return** the result

```python
def evenOddEncrypt(plaintext):
```

<!--
The algorithm for even-odd encryption in Python: loop over all characters; concatenate characters with even locations onto a special even string; concatenate characters with odd locations onto a special odd string; then concatenate the odd string with the even string and return the result. The slide shows the function header, def evenOddEncrypt(plaintext):, which takes the plaintext and will return the ciphertext.

One complete version of the function:

def evenOddEncrypt(plaintext):
    even = ''
    odd = ''
    for i in range(len(plaintext)):
        if i % 2 == 0:
            even = even + plaintext[i]
        else:
            odd = odd + plaintext[i]
    return odd + even

The two accumulators, even and odd, start as empty strings, just as a sum starts at 0. The loop uses range(len(plaintext)) because it needs each index i: i % 2 is 0 for even indexes and 1 for odd ones, and the if-else adds the character to the matching string. After the loop, the function returns the odd string followed by the even string. evenOddEncrypt('My hovercraft is full of eels') returns 'yhvrrf sfl felM oecati ulo es', the ciphertext from the earlier slide.
-->

---
minutes: 5
---

# Even-odd decryption in Python

- We can **reverse** the process to decrypt the ciphertext
- **Algorithm:**
  1. Find **half** of the length
  2. Slice the **odd** characters before the halfway point
  3. Slice the **even** characters after the halfway point
  4. Loop up to half the length, concatenating from both even and odd into the result
  5. If there's an extra even character, concatenate it
  6. Return the result

```python
def evenOddDecrypt(ciphertext):
```

<style>
li { margin-top: 2px !important; margin-bottom: 2px !important; }
</style>

<!--
We can reverse the process to decrypt the ciphertext. The algorithm: find half of the length; slice the ciphertext into the odd characters before the halfway point; slice the ciphertext into the even characters after the halfway point; loop up to half the length, concatenating from both the even and odd characters into the result; if there is an extra even character, concatenate it; and return the result. The slide shows the function header, def evenOddDecrypt(ciphertext):.

One complete version of the function:

def evenOddDecrypt(ciphertext):
    half = len(ciphertext) // 2
    odd = ciphertext[:half]
    even = ciphertext[half:]
    result = ''
    for i in range(half):
        result = result + even[i] + odd[i]
    if len(even) > half:
        result = result + even[half]
    return result

half uses integer division, so for the 29-character example it is 14. Encryption put the odd characters first, and there are always half of them, rounded down, so ciphertext[:half] is the odd string and ciphertext[half:] is the even string. The plaintext alternates even, odd, even, odd, starting from index 0, so each time through the loop adds one even character and then one odd character. When the length is odd, the even string has one extra character left over, and the if statement adds it at the end. evenOddDecrypt('yhvrrf sfl felM oecati ulo es') returns 'My hovercraft is full of eels'.
-->

---
layout: section
minutes: 0.5
---

# Operations with Characters

<!--
Ciphers that change letters, not just move them, need to treat characters as numbers.
-->

---
minutes: 1
---

# Every character has a place in a giant numbered list

- So far, the only type that contains text is the **string**
- Sometimes we need operations on **individual characters**
- It's nice to know where a character falls **numerically** in the giant list of all possible characters

<!--
So far, the only type we have talked about that contains text is the string type. However, we sometimes need to be able to do operations on individual characters. Specifically, it is nice to know where a character falls numerically in the giant list of all the possible characters.

Python has no separate character type: a single character is just a string of length 1. But every character has a number in that giant list, and the next two slides show how to get from a character to its number and back.
-->

---
minutes: 2
---

# ord() turns a character into its number

- `ord()` converts a string with a **single character** into an integer
- Useful for the **offset** from a starting point, such as the beginning of the alphabet

```python {all|1|2|3|4|all}
number = ord('a')    # number contains 97
letter = 'r'
number = ord(letter) - ord('a') + 1
# number is 18
```

<!--
We can convert a string with a single character in it into an integer with the ord() function. It can also be useful to get the offset from a starting point, such as the beginning of the alphabet. Each click highlights the next line.

Line 1 stores ord('a') in number; the character a is number 97. Line 2 stores the letter r. Line 3 computes how far r is from a, plus 1: ord('r') is 114, ord('a') is 97, and 114 − 97 + 1 is 18, as the comment on line 4 says. So r is the 18th letter of the alphabet. The + 1 makes a count as letter 1 instead of letter 0.

Writing ord('a') instead of 97 keeps the code readable and correct without anyone needing to know the number.
-->

---
minutes: 2
---

# chr() turns a number back into a character

- `chr()` converts a number back into a **string** with that character
- As before, you can use an **offset** point

```python {all|1|2|3|all}
letter = chr(97)    # letter contains 'a'
letter = chr(ord('A') + 13 - 1)
# letter contains 'M', the 13th letter
```

<!--
If you know the numerical value of a character, you can convert that number back into a string using the chr() function. As before, you can use an offset point. Each click highlights the next line.

Line 1 stores chr(97) in letter, which is 'a': chr() is the opposite of ord(). Line 2 finds the 13th letter of the upper-case alphabet: ord('A') is 65, adding 13 − 1 gives 77, and chr(77) is 'M', as the comment on line 3 says. The − 1 is there because A itself is the first letter, so the 13th letter is 12 steps after it.

ord() and chr() together are what a cipher needs to shift letters: turn a letter into a number, do arithmetic on the number, and turn the result back into a letter.
-->

---
minutes: 2
---

# The ASCII table numbers 128 characters

<div class="cols">
<div>

- Everything in the computer is 1's and 0's
- Each character has a number, sometimes listed in tables
- ASCII covers only **7 bits** (0–127)
- **NEVER EVER TYPE THESE NUMBERS IN CODE**

</div>
<div class="card blue">

**What's important to know:**

- All the characters are **numbered**
- The **uppercase** letters are contiguous
- The **lowercase** letters are contiguous
- The numerical **digits** are contiguous

</div>
</div>

<!--
Everything in the computer is 1's and 0's, so each character has a number associated with it. These numbers are sometimes listed in tables. The ASCII table, short for American Standard Code for Information Interchange, only covers 7 bits of information, so it numbers 128 characters, from 0 to 127: the upper- and lower-case English letters, the digits, punctuation, the space, and some invisible control characters. Python actually uses Unicode, which extends ASCII with numbers for the characters of almost every script in the world, but the first 128 numbers are the same.

Never, ever type these numbers in code: write ord('a') instead of 97, so the code says what it means.

What is important to know: all the characters are numbered; the uppercase letters are contiguous, meaning A to Z have consecutive numbers with nothing in between; the lowercase letters are contiguous; and the numerical digits are contiguous. That is why offsets work: ord(letter) − ord('a') gives a letter's position for any lower-case letter, without knowing any of the numbers.
-->

---
minutes: 3
---

# Try it: the printable ASCII characters

<AsciiTable />

<!--
This interactive replaces the printed ASCII table. It shows the 95 printable ASCII characters, numbers 32 to 126, in rows of sixteen. Each box shows the character in bold with its number underneath; number 32 is the space, shown as ␣. The numbers 0 to 31 and 127 are invisible control characters and are left out.

Clicking a character outlines it in orange, and the lines underneath show ord() of that character giving its number and chr() of the number giving the character back. For a letter, a third line shows its offset from the start of the alphabet, for example ord('r') - ord('a') + 1 gives 18; for a digit it shows ord(digit) - ord('0'), which gives the digit's value. The sentence at the bottom explains the choice in words.

The Shade buttons shade one range at a time: the digits 48 to 57, the upper-case letters 65 to 90, or the lower-case letters 97 to 122. Each range is one unbroken block, which is what contiguous means. Each lower-case letter is exactly 32 more than its upper-case form, and the digit characters are not the numbers 0 to 9: the character '0' is number 48.
-->

---
minutes: 1
---

# Next time: substitution ciphers and random keys

<div class="cols">
<div class="card blue">

### Next time

- Substitution ciphers
- Generating a random key

</div>
<div class="card orange">

### Reminders

- Read Sections 3.5 and 3.6 of the textbook

</div>
</div>

<Credit />

<!--
Upcoming. Next time covers substitution ciphers, which replace each letter with a different letter instead of moving it, and generating a random key for such a cipher.

Reminder: read Sections 3.5 and 3.6 of the textbook.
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
