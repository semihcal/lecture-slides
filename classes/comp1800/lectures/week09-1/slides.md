---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1800 – Cryptanalysis
info: |
  We write full rail fence encryption and decryption functions, then break the
  cipher by brute force: trying every number of rails and letting Python count
  real English words to pick the answer. We also see why a substitution cipher
  cannot be broken that way.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1800</div>

# <span class="hl">Brute force</span> tries every key

<p class="cover-course">Computing in Python</p>

<div class="cover-topics">
  <span>Rail fence</span>
  <span>join()</span>
  <span>Brute force</span>
  <span>Word lists</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 300">
    <g style="font-family: var(--slidev-font-mono, monospace); font-size: 20px">
      <text x="160" y="34" text-anchor="middle" fill="#c2410c" font-weight="700">teesnha  deghle laad</text>
      <g fill="#475569">
        <text x="40" y="84">2</text><text x="70" y="84">teegehslneh al …</text>
        <text x="40" y="120">3</text><text x="70" y="120">tahe le esd …</text>
      </g>
      <rect x="28" y="136" width="270" height="34" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="2.5" />
      <text x="40" y="160" fill="#047857" font-weight="700">4</text><text x="70" y="160" fill="#047857" font-weight="700">the eagle has landed</text>
      <g fill="#475569">
        <text x="40" y="200">5</text><text x="70" y="200">tn hlehdlaeaeeas …</text>
        <text x="40" y="236">6</text><text x="70" y="236">tsadh en elleh …</text>
      </g>
      <text x="160" y="284" text-anchor="middle" fill="#475569" style="font-family: var(--slidev-font-sans, sans-serif); font-size: 18px">rails tried one by one</text>
    </g>
  </svg>
</div>
</div>

<!--
This lecture is about cryptanalysis, breaking codes. It reviews the vocabulary of cryptography, writes full rail fence encryption and decryption functions, meets the join() method for strings, and then breaks the rail fence cipher by brute force: first by printing every possible decryption, then automatically, by counting real English words with a dictionary of words loaded from a file. It ends with the substitution cipher, which has far too many keys to try them all.

The drawing on the right shows a ciphertext at the top in orange, teesnha deghle laad, and under it the start of its decryption with 2, 3, 4, 5 and 6 rails. Most rows are nonsense, but the row for 4 rails, highlighted in green, reads "the eagle has landed". The caption says "rails tried one by one".

CS2023 mapping (indicative, introductory coverage): Security (SEC) for cryptography vocabulary, transposition and substitution ciphers and brute-force attacks; Software Development Fundamentals (SDF) for string processing, lists, dictionaries and file input; Algorithmic Foundations (AL) for exhaustive search.

See also: the earlier lectures on transposition and substitution ciphers, and last lecture on function variables; next lecture on frequency analysis.
-->

---
minutes: 1
---

# Last time: function variables

<div class="card">

What did we talk about last time?

- Function variables
- Passing functions to other functions

</div>

<!--
Last time covered function variables: storing a function, not a value, in a variable, and passing functions to other functions, as in process() and pixelMapper(). Today returns to ciphers, now with enough Python to break them.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# Cryptanalysis

Breaking a cipher without being given the key.

<!--
The first part is about cryptanalysis of the rail fence cipher.
-->

---
minutes: 1
---

# Cryptography hides a message; cryptanalysis breaks it

- **Cryptography**: "Secret writing"
- The art of encoding a message so that its meaning is hidden
- **Cryptanalysis** is breaking those codes
- Now that our Python skills are stronger, we can try to do some cryptanalysis

<!--
Cryptography. The word means "secret writing": the art of encoding a message so that its meaning is hidden. Cryptanalysis is breaking those codes, recovering the message without being given the key. Now that our Python skills are stronger, with lists, dictionaries, files and functions, we can try to do some cryptanalysis.
-->

---
minutes: 2
---

# Encryption, decryption, plaintext, ciphertext and key

- **Encryption** is the process of taking a message and encoding it
- **Decryption** is the process of decoding the code back into a message
- A **plaintext** is a message before encryption
- A **ciphertext** is the message in encrypted form
- A **key** is an extra piece of information used in the encryption process

<!--
Encryption and decryption. Encryption is the process of taking a message and encoding it. Decryption is the process of decoding the code back into a message. A plaintext is a message before encryption, and a ciphertext is the message in encrypted form. A key is an extra piece of information used in the encryption process: for the shift cipher it was the number of places to shift, and for the rail fence cipher it is the number of rails. Decryption normally needs the key; cryptanalysis tries to manage without it.
-->

---
minutes: 1
---

# A transposition cipher reorders the letters without changing them

- In a **transposition cipher**, the letters are reordered but their values are not changed
- Any transposition cipher is a **permutation** function of some kind

<!--
Transposition cipher. In a transposition cipher, the letters are reordered but their values are not changed: the ciphertext has exactly the same letters as the plaintext, in a different order. Any transposition cipher is a permutation function of some kind, a rule that moves the letter in each position to a new position.
-->

---
minutes: 2
---

# The rail fence cipher writes down the rails and reads across

- In the **rail fence cipher**, a message is written vertically along a fixed number of "rails," wrapping back to the top when the bottom is reached
- To finish the encryption, the message is stored horizontally
- This is also known as a **columnar transposition**
- Encryption of "WE ARE DISCOVERED, FLEE AT ONCE" with three rails:

<table class="rails"><tbody>
  <tr><td>W</td><td>R</td><td>I</td><td>O</td><td>R</td><td>F</td><td>E</td><td>O</td><td>E</td></tr>
  <tr><td>E</td><td>E</td><td>S</td><td>V</td><td>E</td><td>L</td><td>A</td><td>N</td><td>X</td></tr>
  <tr><td>A</td><td>D</td><td>C</td><td>E</td><td>D</td><td>E</td><td>T</td><td>C</td><td>J</td></tr>
</tbody></table>

- Ciphertext: `WRIORFEOEEESVELANXADCEDETCJ`

<style>
.rails { border-collapse: separate; border-spacing: 3px; margin: 4px 0 6px; }
.rails td { width: 36px; height: 34px; padding: 0; text-align: center; font-family: var(--slidev-font-mono, monospace); font-size: 20px; font-weight: 700; border: 2px solid var(--c-accent, #3730a3); border-radius: 5px; background: var(--c-accent-soft, #eef2ff); }
li { font-size: 21px; margin-top: 1px !important; margin-bottom: 1px !important; }
</style>

<!--
Example: rail fence cipher. In the rail fence cipher, a message is written vertically along a fixed number of rails, wrapping back to the top when the bottom is reached. To finish the encryption, the message is stored horizontally, one rail after another. This is also known as a columnar transposition.

The table shows the encryption of "WE ARE DISCOVERED, FLEE AT ONCE" with three rails, with the spaces and the comma left out. Reading down the first column gives W, E, A; the second column R, E, D; the third I, S, C; and so on. The message has 25 letters, which does not fill the last column, so two extra letters, X and J, are added at the end to pad it out. Reading the rails across, row by row, gives the ciphertext WRIORFEOE, then EESVELANX, then ADCEDETCJ: WRIORFEOEEESVELANXADCEDETCJ.
-->

---
minutes: 1
---

# We need real rail fence functions to do cryptanalysis

- Several chapters ago, our attempt at rail fence encryption was only an **even-odd shuffle**
- Now, let's write a function to do a full rail fence encryption with an arbitrary number of rails
- We need proper encryption and decryption functions if we want to do cryptanalysis

<!--
Rail fence encryption. Several chapters ago, our attempt at rail fence encryption was only an even-odd shuffle, which is the rail fence cipher with exactly two rails. Now, let's write a function to do a full rail fence encryption with an arbitrary number of rails. We need proper encryption and decryption functions if we want to do cryptanalysis: to test a guess of the key, we have to be able to decrypt with it.
-->

---
minutes: 3
---

# railEncrypt() uses i % number to pick each rail

- Create a list holding `number` empty strings
- Iterate over all the characters in `plaintext`
  - Use a counter to decide which string in the list to concatenate the character onto
    - Hint: The modulus operator lets us wrap around easily
- Concatenate all the strings together
- Note: There are problems if the length of the plaintext isn't evenly divisible by the number of rows
  - Typically, random values are added to pad out the plaintext

```python
def railEncrypt(plaintext, number):
```

<style>
li { font-size: 21px; margin-top: 1px !important; margin-bottom: 1px !important; }
</style>

<!--
Rail fence algorithm. Create a list holding number empty strings, one for each rail. Iterate over all the characters in plaintext, using a counter to decide which string in the list to concatenate the character onto; the modulus operator lets us wrap around easily, because the character at index i belongs on rail i % number. Then concatenate all the strings together. There are problems if the length of the plaintext isn't evenly divisible by the number of rows, because the last column is not full; typically, random values are added to pad out the plaintext.

One solution:

def railEncrypt(plaintext, number):
    rails = []
    for i in range(number):
        rails.append('')
    for i in range(len(plaintext)):
        rails[i % number] = rails[i % number] + plaintext[i]
    result = ''
    for rail in rails:
        result = result + rail
    return result

With 3 rails, characters 0, 3, 6, … go on rail 0, characters 1, 4, 7, … on rail 1, and 2, 5, 8, … on rail 2. railEncrypt('WEAREDISCOVEREDFLEEATONCEXJ', 3) returns 'WRIORFEOEEESVELANXADCEDETCJ', the slide's ciphertext. Spaces are characters too, so a plaintext with spaces keeps them, in new places.
-->

---
minutes: 2
---

# A string's join() method glues a list of strings together

- Although it's not hard to concatenate all the rails together, there is a Python tool designed for making a string out of everything in a list
  - This tool can also be useful for the ghostwriter project
- String objects have a `join()` method that will join a list together into a string, using the string as a **separator**

```python {all|1|2|3|4|5|all}
words = ['my', 'dog', 'has', 'fleas']
result = ''.join(words)    # 'mydoghasfleas'
result = ' '.join(words)   # 'my dog has fleas'
result = '|'.join(words)   # 'my|dog|has|fleas'
result = 'pig'.join(words) # 'mypigdogpighaspigfleas'
```

<style>
li { font-size: 21px; margin-top: 1px !important; margin-bottom: 1px !important; }
</style>

<!--
Python to make rail fence encryption easier. Although it's not hard to concatenate all the rails together with a loop, there is a Python tool designed for making a string out of everything in a list; it can also be useful for the ghostwriter project. String objects have a join() method that joins a list together into a string, using the string itself as a separator between the items.

Line 1 makes a list of four words. Line 2 joins them with the empty string, so nothing goes between them: 'mydoghasfleas'. Line 3 uses a space: 'my dog has fleas'. Line 4 uses a vertical bar: 'my|dog|has|fleas'. Line 5 shows the separator can be any string, even a word: 'mypigdogpighaspigfleas'. The separator goes only between items, never before the first or after the last. join() is the opposite of split(): ' '.join('my dog has fleas'.split()) gives back 'my dog has fleas'.

In railEncrypt(), the last four lines can become return ''.join(rails).
-->

---
minutes: 2
---

# Plaintext character (row, column) sits at ciphertext index row · length + column

- A little bit of math is useful when doing the rail fence decryption
- Consider where the characters end up from the original plaintext based on the rails
- The character in location $(row, column)$ can be found at index $(row \cdot length + column)$ where $length$ is the length of a rail

<table class="pos"><tbody>
  <tr><th>Columns</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th></tr>
  <tr><th>Row 0</th><td>0</td><td>3</td><td>6</td><td>9</td><td>12</td><td>15</td><td>18</td><td>21</td></tr>
  <tr><th>Row 1</th><td>1</td><td>4</td><td>7</td><td>10</td><td>13</td><td>16</td><td>19</td><td>22</td></tr>
  <tr><th>Row 2</th><td>2</td><td>5</td><td>8</td><td>11</td><td>14</td><td>17</td><td>20</td><td>23</td></tr>
</tbody></table>

<style>
.pos { border-collapse: separate; border-spacing: 3px; margin-top: 6px; }
.pos th { font-size: 19px; color: var(--c-muted, #475569); padding: 0 8px; text-align: left; font-weight: 600; }
.pos td { width: 46px; height: 34px; text-align: center; font-family: var(--slidev-font-mono, monospace); font-size: 20px; border: 2px solid var(--c-accent, #3730a3); border-radius: 5px; background: var(--c-accent-soft, #eef2ff); }
li { font-size: 21px; margin-top: 1px !important; margin-bottom: 1px !important; }
</style>

<!--
Rail fence decryption. A little bit of math is useful when doing the rail fence decryption. Consider where the characters end up from the original plaintext based on the rails. The character in location (row, column) can be found at index row · length + column of the ciphertext, where length is the length of a rail.

The table shows a 24-character plaintext on 3 rails of length 8, with columns 0 to 7 across the top and rows 0 to 2 down the side. Each cell holds the position of that character in the plaintext: row 0 holds plaintext characters 0, 3, 6, …, 21; row 1 holds 1, 4, 7, …, 22; and row 2 holds 2, 5, 8, …, 23. In the ciphertext, the whole of row 0 comes first, at indexes 0 to 7, then row 1 at 8 to 15, then row 2 at 16 to 23. So the cell at row 1, column 2, plaintext character 7, is at ciphertext index 1 · 8 + 2 = 10. Reading the table column by column, top to bottom, visits the plaintext characters in order: 0, 1, 2, 3, …
-->

---
minutes: 3
---

# Try it: write a message on the rails

<RailFenceGrid />

<!--
This interactive draws the rail fence grid for a message. The message box keeps only the letters A to Z and spaces, turned into capitals; the buttons pick 2 to 6 rails or one of three sample messages. Each rail is a row of boxes in its own color, and the message is written down the columns, as in the lecture. If the message does not fill the last column, the extra boxes are padded with X, J, Q and Z, drawn with dashed borders. Spaces are shown as ␣. The ciphertext underneath is the rows read across, each row in the color of its rail.

The first sample, WEAREDISCOVEREDFLEEATONCE with 3 rails, is padded with X and J and gives WRIORFEOEEESVELANXADCEDETCJ, the ciphertext from the example slide. Clicking a box outlines it in the grid and in the ciphertext, and the sentence underneath gives its plaintext position, column × number + row, and its ciphertext index, row × length + column, the decryption formula. For example, with 3 rails and rails of length 9, the box at row 1, column 2 holds plaintext character 7 and is at ciphertext index 1 × 9 + 2 = 11.
-->

---
minutes: 3
---

# railDecrypt() reads the rails back column by column

- Determine how long the rows are
- Loop over all the columns
  - Loop over all the rows
    - Use the formula $row \cdot length + column$ to get the next character in the output
    - Concatenate this character to your output string
- Return the output, split into a list of strings

```python
def railDecrypt(ciphertext, number):
```

<!--
Rail fence decryption. Determine how long the rows are: the length of the ciphertext divided by the number of rails. Loop over all the columns, and inside, over all the rows; use the formula row · length + column to get the next character in the output, and concatenate it to the output string. Return the output, split into a list of strings, the words of the message.

One solution:

def railDecrypt(ciphertext, number):
    length = len(ciphertext) // number
    output = ''
    for column in range(length):
        for row in range(number):
            output = output + ciphertext[row * length + column]
    return output.split()

The loops visit the cells column by column, top to bottom, which is the order the plaintext was written in. // is integer division, so length is a whole number that can be used in indexes. railDecrypt('WRIORFEOEEESVELANXADCEDETCJ', 3) returns ['WEAREDISCOVEREDFLEEATONCEXJ'], one word because this plaintext had no spaces; railDecrypt('atc tdwtaka an', 2) returns ['attack', 'at', 'dawn']. Splitting into words is what makes the automatic brute force later possible.
-->

---
minutes: 2
---

# Brute force tries every possible number of rails

- **Brute force** means trying all possibilities
- For some kinds of encryption, that would mean trying trillions of possibilities
- For a rail fence cipher, the possible numbers of rails go from 2 up to the length of the message
- Thus, we can make a simple brute force function that runs our decryption algorithm with all possible rail sizes

```python {all|1|2|3|all}
def railBrute(ciphertext):
    for i in range(2, len(ciphertext) + 1):
        print(railDecrypt(ciphertext, i))
```

<style>
li { font-size: 21px; margin-top: 1px !important; margin-bottom: 1px !important; }
</style>

<!--
Brute force cryptanalysis. Brute force means trying all possibilities. For some kinds of encryption, that would mean trying trillions of possibilities. For a rail fence cipher, the possible numbers of rails go from 2 up to the length of the message, so a 30-character message has only 29 possible keys. Thus, we can make a simple brute force function that runs our decryption algorithm with all possible rail sizes.

Line 1 defines railBrute() with the ciphertext as its parameter. Line 2 loops i from 2 up to and including the length of the ciphertext, which is why the end of the range is len(ciphertext) + 1. Line 3 decrypts with i rails and prints the list of words. For 'atc tdwtaka an', the 2-rail line is ['attack', 'at', 'dawn'], and the other twelve lines are nonsense. A rail count that does not divide the length evenly gives a shorter, garbled result, because length is rounded down, but it never causes an error.
-->

---
minutes: 1
---

# Counting real English words can pick the right decryption

- Although the previous function gets the right answer, we have to look at all the encryptions to see which one makes sense
- However, if we load a file containing English words into a Python **dictionary**, we could see how many real words show up in each decryption
- Then, we could store the one with the **most real English words**, assuming that is the best decryption

<!--
Automated brute force. Although the previous function gets the right answer, we have to look at all the decryptions to see which one makes sense. However, if we load a file containing English words into a Python dictionary, we could see how many real words show up in each decryption. Then, we could store the one with the most real English words, assuming that is the best decryption. The computer does not understand English; it only counts how many pieces of each decryption are found in the word list.
-->

---
minutes: 3
---

# loadWords() puts every word from a file into a dictionary

- Create an empty dictionary
- Open the file called `filename`
- Loop over all the lines in the file
  - Put each one into the dictionary, with a value of `True`
  - Be sure to clean off the last character of the word (or use the `strip()` method to remove whitespace)
- Return the dictionary
- Note: This function only works with a file that contains a single word on each line
- The value of `True` is unimportant, we just want to know whether each word is in the dictionary, and looking up values in a dictionary is faster than a list

```python
def loadWords(filename):
```

<style>
li { font-size: 19px; margin-top: 0 !important; margin-bottom: 0 !important; }
</style>

<!--
Loading words into a dictionary. Create an empty dictionary, open the file called filename, and loop over all the lines in the file, putting each one into the dictionary with a value of True. Be sure to clean off the last character of the word, the newline \n that every line ends with, or use the strip() method, which returns the string with whitespace removed from both ends. Then return the dictionary. This function only works with a file that contains a single word on each line. The value of True is unimportant: we just want to know whether each word is in the dictionary, and looking up a key in a dictionary is faster than searching a list, because a dictionary finds a key directly instead of checking the items one by one.

One solution:

def loadWords(filename):
    words = {}
    file = open(filename, 'r')
    for line in file:
        words[line.strip()] = True
    file.close()
    return words

Afterwards, 'dawn' in words is True if dawn was a line of the file, and False otherwise.
-->

---
minutes: 3
---

# railAutomated() keeps the decryption with the most real words

- Load the dictionary
- Create a variable for the highest number of words found in a decrypted phrase
- Create a variable for the best decrypted phrase
- Loop over possible rail lengths:
  - Decrypt with the given length
  - Loop over the words in the decrypted list and count how many are in the dictionary
  - If there are more in the dictionary than the highest
    - Update the highest count and the best decrypted phrase
- Return the best decrypted phrase

```python
def railAutomated(ciphertext):
```

<style>
li { font-size: 19px; margin-top: 0 !important; margin-bottom: 0 !important; }
</style>

<!--
Automated brute force. Now that we can load the dictionary, we can make an automated brute force function. Load the dictionary; create a variable for the highest number of words found in a decrypted phrase and one for the best decrypted phrase. Loop over the possible rail lengths: decrypt with the given length, loop over the words in the decrypted list and count how many are in the dictionary, and if there are more in the dictionary than the highest, update the highest count and the best decrypted phrase. Return the best decrypted phrase.

One solution, with a word file called words.txt:

def railAutomated(ciphertext):
    words = loadWords('words.txt')
    highest = 0
    best = []
    for number in range(2, len(ciphertext) + 1):
        decrypted = railDecrypt(ciphertext, number)
        count = 0
        for word in decrypted:
            if word in words:
                count = count + 1
        if count > highest:
            highest = count
            best = decrypted
    return best

This is the "best so far" pattern: highest and best always describe the best decryption seen so far, and a later one replaces them only if it has strictly more real words.
-->

---
minutes: 3
---

# Try it: brute force a rail fence ciphertext

<BruteForceTable />

<!--
This interactive runs the brute force on one of three ciphertexts, each made with railEncrypt(). The table has one row for every number of rails from 2 to the length of the ciphertext, with the list railDecrypt() returns for it. The word list is a small words.txt of 20 words.

"Check next rail count" works like railAutomated(): it counts the real words in the next row, shows the count, and marks the best row so far in green; a row replaces the best only if it has strictly more real words. "Check all" finishes the loop. For 'atc tdwtaka an', 2 rails gives ['attack', 'at', 'dawn'] with 3 real words; a few wrong rail counts score 1, because a piece happens to be a, or an, which are in the word list. For the second ciphertext, 3 rails gives six real words, ['we', 'are', 'discovered', 'flee', 'at', 'once'], and for the third, 4 rails gives ['the', 'eagle', 'has', 'landed']. These results match the Python functions in the notes of the previous slides.
-->

---
minutes: 1
---

# Brute force works here because the rail fence has so few keys

- This automated approach only works because the encrypted phrase has **spaces** in it
- It's not difficult to improve this approach to work even if there are no spaces in the message
  - But the code is much uglier
- The small number of possible rails (which is what makes the key) makes it easy to brute force a rail fence cipher

<!--
A few observations. This automated approach only works because the encrypted phrase has spaces in it: split() breaks each decryption into pieces at the spaces, and only the right decryption breaks into real words. It's not difficult to improve this approach to work even if there are no spaces in the message, for example by looking for real words inside one long string, but the code is much uglier. The small number of possible rails, which is what makes the key, makes it easy to brute force a rail fence cipher: a message of n characters has only n − 1 keys to try.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# Cryptanalysis of Substitution Ciphers

Too many keys to try them all.

<!--
The second part looks at breaking substitution ciphers, where brute force is no longer possible.
-->

---
minutes: 2
---

# A substitution key has 26! possibilities, too many to try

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
Simple monoalphabetic substitution cipher. We can map to a random permutation of letters. The table shows the alphabet in the top row and, under each letter, the letter that replaces it: A becomes I, B becomes N, C becomes O, and so on, to Z, which becomes X. This is the same key as in the substitution cipher lecture. For example, E("MATH IS GREAT") = "UIYP TQ ABZIY": M becomes U, A becomes I, T becomes Y, H becomes P, and so on.

There are 26! possible permutations, 26 factorial, about 4 × 10^26. That is hard to check every one: even a computer trying a billion keys per second would need over ten billion years. So the brute force that broke the rail fence cipher, with its handful of keys, is hopeless here. Substitution ciphers have a different weakness: each plaintext letter always becomes the same ciphertext letter, so letter frequencies survive encryption. That is the topic of the next lecture.
-->

---
minutes: 3
---

# Try it: encrypt with a substitution key

<SubstitutionDemo start-tab="sub" />

<!--
This interactive is the one from the substitution cipher lecture, opened on its substitution tab. It shows the alphabet in a top row of indigo boxes, labelled plain, and under it the key, labelled key, in orange: under each letter is the key letter that replaces it. The bottom row is the key itself, not a ciphertext. It starts with the lecture's key INOVZHAPTRGEUFDWSBQYLKMJCX and the message MATH IS GREAT, which encrypts to UIYP TQ ABZIY. Decrypt finds each letter in the key row and takes the letter above it. "New random key: makeKey()" builds a new random key one letter at a time, one of the 26! possible keys. The Shift cipher tab shows the shift cipher, which has only 25 useful keys and can be broken by brute force like the rail fence.
-->

---
minutes: 1
---

# Next time: more on cryptanalysis

<div class="cols">
<div class="card blue">

### Next time

- More on cryptanalysis
- Doing frequency analysis in Python

</div>
<div class="card orange">

### Reminders

- Read 8.4 for Wednesday

</div>
</div>

<Credit />

<!--
Upcoming. Next time covers more on cryptanalysis: frequency analysis in Python, counting how often each letter appears in a ciphertext to break a substitution cipher.

Reminder: read section 8.4 for Wednesday.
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
