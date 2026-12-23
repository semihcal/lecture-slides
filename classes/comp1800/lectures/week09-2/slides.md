---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1800 – Frequency Analysis
info: |
  English uses some letters far more than others, and a substitution cipher
  keeps those patterns. We count letter frequencies with a dictionary, meet
  tuples and list(), sort with a key function, and use the sorted frequencies
  to make a first attempt at cracking a substitution cipher.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1800</div>

# Letter <span class="hl">frequencies</span> give a cipher away

<p class="cover-course">Computing in Python</p>

<div class="cover-topics">
  <span>Frequency analysis</span>
  <span>Tuples</span>
  <span>list()</span>
  <span>sort(key=…)</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 300">
    <g style="font-family: var(--slidev-font-mono, monospace); font-size: 20px" text-anchor="middle">
      <rect x="20" y="40" width="34" height="190" rx="3" fill="#c2410c" /><text x="37" y="258" fill="#1e293b" font-weight="700">B</text><text x="37" y="290" fill="#047857" font-weight="700">E</text>
      <rect x="70" y="106" width="34" height="124" rx="3" fill="#c2410c" /><text x="87" y="258" fill="#1e293b" font-weight="700">Y</text><text x="87" y="290" fill="#047857" font-weight="700">T</text>
      <rect x="120" y="113" width="34" height="117" rx="3" fill="#c2410c" /><text x="137" y="258" fill="#1e293b" font-weight="700">S</text><text x="137" y="290" fill="#047857" font-weight="700">A</text>
      <rect x="170" y="113" width="34" height="117" rx="3" fill="#c2410c" /><text x="187" y="258" fill="#1e293b" font-weight="700">T</text><text x="187" y="290" fill="#047857" font-weight="700">O</text>
      <rect x="220" y="120" width="34" height="110" rx="3" fill="#c2410c" /><text x="237" y="258" fill="#1e293b" font-weight="700">K</text><text x="237" y="290" fill="#047857" font-weight="700">I</text>
      <rect x="270" y="125" width="34" height="105" rx="3" fill="#c2410c" /><text x="287" y="258" fill="#1e293b" font-weight="700">P</text><text x="287" y="290" fill="#047857" font-weight="700">N</text>
    </g>
  </svg>
</div>
</div>

<!--
This lecture is about frequency analysis, the classic way to break a substitution cipher. It shows that English uses some letters far more than others and that a substitution cipher keeps those patterns, then builds the Python to exploit them: counting letter frequencies with a dictionary, tuples, the list() function, sorting with a key function, and a first cracking function that matches the most common ciphertext letters with the most common English letters.

The drawing on the right is a bar chart of the six most common letters in the lecture's ciphertext, B, Y, S, T, K and P, in orange, tallest first. Under each ciphertext letter, in green, is the English letter of the same rank: E, T, A, O, I and N. That pairing is the first guess of a frequency attack.

CS2023 mapping (indicative, introductory coverage): Security (SEC) for substitution ciphers and frequency analysis; Software Development Fundamentals (SDF) for dictionaries, tuples, lists, file input and sorting with a key function; Foundations of Programming Languages (FPL) for functions passed as arguments.

See also: last lecture on breaking the rail fence cipher; the substitution cipher lecture; next lecture, work time for Assignment 7.
-->

---
minutes: 1
---

# Last time: cracking the rail fence cipher

<div class="card">

What did we talk about last time?

- Cryptanalysis
- Cracking the rail fence cipher

</div>

<!--
Last time covered cryptanalysis and cracking the rail fence cipher by brute force: trying every number of rails and counting real English words to pick the right decryption. Today turns to the substitution cipher, which has far too many keys for brute force.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# Cryptanalysis of Substitution Ciphers

The key is hidden, but the letter patterns are not.

<!--
This part shows why a substitution cipher can be broken even though it has 26! keys.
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
Simple monoalphabetic substitution cipher. We can map to a random permutation of letters. The table shows the alphabet in the top row and, under each letter, the letter that replaces it: A becomes I, B becomes N, C becomes O, and so on, to Z, which becomes X. This is the same key as in the substitution cipher lecture and last time. For example, E("MATH IS GREAT") = "UIYP TQ ABZIY": M becomes U, A becomes I, T becomes Y, H becomes P, and so on.

There are 26! possible permutations, 26 factorial, about 4 × 10^26. That is hard to check every one: even a computer trying a billion keys per second would need over ten billion years. So the brute force that broke the rail fence cipher, with its handful of keys, is hopeless here. Substitution ciphers have a different weakness: each plaintext letter always becomes the same ciphertext letter, so letter frequencies survive encryption. That is the weakness this lecture uses.
-->

---
minutes: 2
---

# Some letters are used far more than others in English

- Some letters are used more frequently than others:
  - `ETAOINSHRDLU`
- Longer texts will behave more consistently
- Make a **histogram**,
  - break the cipher
- **Frequency attack**

<!--
English language defeats us. Some letters are used far more frequently than others: in typical English text the most common letters, in order, are roughly E, T, A, O, I, N, S, H, R, D, L, U. E alone is about one letter in eight. Longer texts behave more consistently: a single sentence may break the pattern, but a page of text almost always follows it. A substitution cipher replaces each letter with the same other letter every time, so the counts move to new letters but stay the same size. Make a histogram of the ciphertext letters, compare it with the histogram of English, and break the cipher: this is called a frequency attack.
-->

---
minutes: 3
---

# Try it: compare letter frequencies

<LetterHistogram />

<!--
This interactive is a histogram, a bar chart of how often each letter is used, as a percentage of all the letters. The first button shows typical English: E at about 12.7 percent, T at 9.1, A at 8.2, and so on, with J, X, Q and Z each well under one percent. The other two buttons show the 793 letters of the Raven ciphertext from the next slide and of its plaintext. The sort button puts the bars in order, most common first.

The ciphertext bars have the same shape as the plaintext bars, just with different letters: the most common ciphertext letter, B, is used 101 times, exactly as often as E in the plaintext, because every E became a B. With the ciphertext sorted, a green row underneath shows the English letters in frequency order, the first guess of a frequency attack: B is probably E, Y probably T, S probably A, and so on. The first guess is right for B, but not for all: in this poem R is more common than usual, so Y is really R, not T. That is why frequency analysis gets some letters right at once and the rest need more work.
-->

---
minutes: 2
---

# A ciphertext made with a substitution cipher

<div class="poem">
<pre>SPHB JLSP K ECGPCQFT GYBKYD, VFCMB C LSPGBYBG, VBKX KPG VBKYD,
SOBY EKPD K RJKCPT KPG HJYCSJU OSMJEB SZ ZSYQSTTBP MSYB -
VFCMB C PSGGBG, PBKYMD PKLLCPQ, UJGGBPMD TFBYB HKEB K TKLLCPQ,
KU SZ USEB SPB QBPTMD YKLLCPQ, YKLLCPQ KT ED HFKEIBY GSSY.
"'TCU USEB OCUCTSY," C EJTTBYBG, "TKLLCPQ KT ED HFKEIBY GSSY -
            SPMD TFCU KPG PSTFCPQ ESYB."</pre>
<pre>KF, GCUTCPHTMD C YBEBEIBY CT VKU CP TFB IMBKX GBHBEIBY;
KPG BKHF UBLKYKTB GDCPQ BEIBY VYSJQFT CTU QFSUT JLSP TFB ZMSSY.
BKQBYMD C VCUFBG TFB ESYYSV; - OKCPMD C FKG USJQFT TS ISYYSV
ZYSE ED ISSXU UJYHBKUB SZ USYYSV - USYYSV ZSY TFB MSUT MBPSYB -
ZSY TFB YKYB KPG YKGCKPT EKCGBP VFSE TFB KPQBMU PKEB MBPSYB -
            PKEBMBUU FBYB ZSY BOBYESYB.</pre>
<pre>KPG TFB UCMXBP, UKG, JPHBYTKCP YJUTMCPQ SZ BKHF LJYLMB HJYTKCP
TFYCMMBG EB - ZCMMBG EB VCTF ZKPTKUTCH TBYYSYU PBOBY ZBMT IBZSYB;
US TFKT PSV, TS UTCMM TFB IBKTCPQ SZ ED FBKYT, C UTSSG YBLBKTCPQ
"'TCU USEB OCUCTBY BPTYBKTCPQ BPTYKPHB KT ED HFKEIBY GSSY -
USEB MKTB OCUCTBY BPTYBKTCPQ BPTYKPHB KT ED HFKEIBY GSSY; -
            TFCU CT CU KPG PSTFCPQ ESYB."</pre>
</div>

<style>
.poem pre { margin: 0 0 8px; font-family: var(--slidev-font-mono, monospace); font-size: 18px; line-height: 1.2; background: none; padding: 0; white-space: pre; }
</style>

<!--
Cipher text. The slide shows a poem of 18 lines, in three verses, encrypted with a substitution cipher: every letter has been replaced by another letter, always the same one, while spaces and punctuation are left as they were. The text is 793 letters long, enough for its letter frequencies to be useful. The most common letter is B, then Y, S and T. Short words help too: the one-letter words K and C must be A or I, and the three-letter word KPG appears often, like AND.
-->

---
minutes: 2
---

# A first guess from letter frequencies

<div class="poem">
<pre>SNPE YMSN A LIDNIUHO DTEATF, WHICE I MSNDETED, WEAK AND WEATF,
SVET LANF A XYAINO AND PYTISYR VSCYLE SG GSTUSOOEN CSTE -
WHICE I NSDDED, NEATCF NAMMINU, RYDDENCF OHETE PALE A OAMMINU,
AR SG RSLE SNE UENOCF TAMMINU, TAMMINU AO LF PHALBET DSST.
"'OIR RSLE VIRIOST," I LYOOETED, "OAMMINU AO LF PHALBET DSST -
            SNCF OHIR AND NSOHINU LSTE."</pre>
<pre>AH, DIROINPOCF I TELELBET IO WAR IN OHE BCEAK DEPELBET;
AND EAPH REMATAOE DFINU ELBET WTSYUHO IOR UHSRO YMSN OHE GCSST.
EAUETCF I WIRHED OHE LSTTSW; - VAINCF I HAD RSYUHO OS BSTTSW
GTSL LF BSSKR RYTPEARE SG RSTTSW - RSTTSW GST OHE CSRO CENSTE -
GST OHE TATE AND TADIANO LAIDEN WHSL OHE ANUECR NALE CENSTE -
            NALECERR HETE GST EVETLSTE.</pre>
<pre>AND OHE RICKEN, RAD, YNPETOAIN TYROCINU SG EAPH MYTMCE PYTOAIN
OHTICCED LE - GICCED LE WIOH GANOAROIP OETTSTR NEVET GECO BEGSTE;
RS OHAO NSW, OS ROICC OHE BEAOINU SG LF HEATO, I ROSSD TEMEAOINU
"'OIR RSLE VIRIOET ENOTEAOINU ENOTANPE AO LF PHALBET DSST -
RSLE CAOE VIRIOET ENOTEAOINU ENOTANPE AO LF PHALBET DSST; -
            OHIR IO IR AND NSOHINU LSTE."</pre>
</div>

<style>
.poem pre { margin: 0 0 8px; font-family: var(--slidev-font-mono, monospace); font-size: 18px; line-height: 1.2; background: none; padding: 0; white-space: pre; }
</style>

<!--
Moving toward plain text. The slide shows the same poem after replacing each ciphertext letter with a guess based on letter frequencies and short words. Some words are already right, such as A, I, AND and WEAK, and others are close: WHICE is nearly WHILE and DTEATF nearly DREARY. Others, such as SNPE and YMSN, are still far off because several letters were guessed wrong. Fixing one wrong letter fixes it everywhere in the text, so each correction makes the next one easier: OHE, for example, is clearly THE, so O should be T.
-->

---
minutes: 2
---

# The plaintext: the opening of "The Raven"

<div class="poem">
<pre>ONCE UPON A MIDNIGHT DREARY, WHILE I PONDERED, WEAK AND WEARY,
OVER MANY A QUAINT AND CURIOUS VOLUME OF FORGOTTEN LORE -
WHILE I NODDED, NEARLY NAPPING, SUDDENLY THERE CAME A TAPPING,
AS OF SOME ONE GENTLY RAPPING, RAPPING AT MY CHAMBER DOOR.
"'TIS SOME VISITOR," I MUTTERED, "TAPPING AT MY CHAMBER DOOR -
            ONLY THIS AND NOTHING MORE."</pre>
<pre>AH, DISTINCTLY I REMEMBER IT WAS IN THE BLEAK DECEMBER;
AND EACH SEPARATE DYING EMBER WROUGHT ITS GHOST UPON THE FLOOR.
EAGERLY I WISHED THE MORROW; - VAINLY I HAD SOUGHT TO BORROW
FROM MY BOOKS SURCEASE OF SORROW - SORROW FOR THE LOST LENORE -
FOR THE RARE AND RADIANT MAIDEN WHOM THE ANGELS NAME LENORE -
            NAMELESS HERE FOR EVERMORE.</pre>
<pre>AND THE SILKEN, SAD, UNCERTAIN RUSTLING OF EACH PURPLE CURTAIN
THRILLED ME - FILLED ME WITH FANTASTIC TERRORS NEVER FELT BEFORE;
SO THAT NOW, TO STILL THE BEATING OF MY HEART, I STOOD REPEATING
"'TIS SOME VISITER ENTREATING ENTRANCE AT MY CHAMBER DOOR -
SOME LATE VISITER ENTREATING ENTRANCE AT MY CHAMBER DOOR; -
            THIS IT IS AND NOTHING MORE."</pre>
</div>

<style>
.poem pre { margin: 0 0 8px; font-family: var(--slidev-font-mono, monospace); font-size: 18px; line-height: 1.2; background: none; padding: 0; white-space: pre; }
</style>

<!--
Real plain text. The plaintext is the opening of "The Raven", the poem by Edgar Allan Poe published in 1845, which is in the public domain: "Once upon a midnight dreary, while I pondered, weak and weary, over many a quaint and curious volume of forgotten lore…". Comparing it with the previous slide shows which guesses were right, the letters A, B, D, E, H, I, K, N, V and W, and which were wrong, such as S, which should be O, and O, which should be T.
-->

---
minutes: 2
---

# makeKey() builds a random key with removeChar()

- Before we can try to crack a substitution cipher, we need a way to encrypt using a substitution cipher
- We also need a **key**
- A few weeks ago, we used these two functions to make a key:

```python {all|1|2|3|4|5|6|7|8|all}
def makeKey():
    alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    key = ''
    for i in range(len(alphabet)):
        index = random.randint(0, len(alphabet) - 1)
        key = key + alphabet[index]
        alphabet = removeChar(alphabet, index)
    return key
```

```python {all|1|2|all}
def removeChar(string, index):
    return string[:index] + string[index + 1:]
```

<style>
.slidev-code { font-size: 18px !important; padding: 4px 14px !important; line-height: 1.2 !important; }
.slidev-layout pre { margin-top: 2px !important; margin-bottom: 2px !important; }
li { font-size: 19px; margin-top: 0 !important; margin-bottom: 0 !important; line-height: 1.25; }
</style>

<!--
Implementing a substitution cipher. Before we can try to crack a substitution cipher, we need a way to encrypt using a substitution cipher, and we also need a key. A few weeks ago, we used these two functions to make a key.

In makeKey(), line 2 starts with the whole alphabet and line 3 with an empty key. The loop in line 4 runs 26 times. Line 5 picks a random index among the letters still left, line 6 adds that letter to the key, and line 7 removes it from alphabet so it cannot be picked again. Line 8 returns the key, a random arrangement of all 26 letters. random.randint() needs import random at the top of the program.

removeChar() returns the string without the character at index: the slice before index joined to the slice after it.
-->

---
minutes: 2
---

# substitutionEncrypt() looks up each letter's replacement in the key

- Then, we used this function to encrypt a message with the given key:
- Note that it only works when all characters in the message are **uppercase letters**

```python {all|1|2|3|4|5|6|7|8|all}
def substitutionEncrypt(plaintext, key):
    ciphertext = ''
    for letter in plaintext:
        value = ord(letter)
        value = value - ord('A')
        value = key[value]
        ciphertext = ciphertext + value
    return ciphertext
```

<style>
.slidev-code { font-size: 20px !important; line-height: 1.3 !important; }
li { margin-top: 1px !important; margin-bottom: 1px !important; }
</style>

<!--
Encrypting with a substitution cipher. Then, we used this function to encrypt a message with the given key. It only works when all characters in the message are uppercase letters.

Line 2 starts with an empty ciphertext. Line 3 loops over every letter. Line 4 gets the letter's number with ord(), and line 5 subtracts the number of A, giving the letter's position in the alphabet, 0 for A up to 25 for Z. Line 6 replaces value with the key letter at that position, and line 7 adds it to the ciphertext. Line 8 returns it. With the key INOVZHAPTRGEUFDWSBQYLKMJCX, substitutionEncrypt('MATHISGREAT', key) returns 'UIYPTQABZIY'. A space would give a negative position and pick the wrong letter, and a lowercase letter an index past the end of the key and an IndexError, which is why only uppercase letters work.
-->

---
minutes: 1
---

# Cracking starts by finding the frequency of every letter

- The first step in cracking a message is getting the **frequencies** of all the letters
- We're going to use a **dictionary** to record the number of times each letter appears in a file
- If we count how many total letters there are, we can go back and divide these counts to figure out the frequencies

<!--
Frequencies. The first step in cracking a message is getting the frequencies of all the letters. We're going to use a dictionary to record the number of times each letter appears in a file, with the letters as keys and the counts as values. If we also count how many letters there are in total, we can go back and divide each count by the total to get the frequency, the fraction of all letters that are that letter: 101 Bs out of 793 letters is a frequency of about 0.127.
-->

---
minutes: 3
---

# getFrequencies() counts each letter and divides by the total

- Open the file
- Read everything in the file into a single string and convert it to uppercase
- Make a string containing all the letters of the alphabet
- Create a dictionary, and loop over all the letters of the alphabet, setting the value in the dictionary for each one to zero
- Loop over all the letters in the text
  - If it's in the alphabet,
    - Add one to the count for that letter in the dictionary
    - Add one to the total number of letters
- Loop over all the letters in the alphabet
  - Divide the count for that letter in the dictionary by the total
- Return the dictionary

```python
def getFrequencies(filename):
```

<style>
li { font-size: 18px; margin-top: 0 !important; margin-bottom: 0 !important; line-height: 1.3; }
</style>

<!--
Getting the frequencies. Open the file, read everything in it into a single string and convert it to uppercase. Make a string containing all the letters of the alphabet. Create a dictionary and set the value for every letter of the alphabet to zero. Loop over all the letters in the text: if it's in the alphabet, add one to its count and one to the total number of letters. Then loop over the alphabet again, dividing each count by the total, and return the dictionary.

One solution:

def getFrequencies(filename):
    file = open(filename, 'r')
    text = file.read().upper()
    file.close()
    alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    counts = {}
    for letter in alphabet:
        counts[letter] = 0
    total = 0
    for letter in text:
        if letter in alphabet:
            counts[letter] = counts[letter] + 1
            total = total + 1
    for letter in alphabet:
        counts[letter] = counts[letter] / total
    return counts

letter in alphabet is True only for the 26 capital letters, so spaces, punctuation and newlines are skipped. Starting every count at zero means letters that never appear are still in the dictionary, with frequency 0. The frequencies add up to 1.
-->

---
minutes: 2
---

# A tuple is like a list that cannot be changed

- **Tuples** in Python are like lists, except that you can't change them
- You can still access the items in them with square brackets and an index number
- Instead of using square brackets `[]` to say what's in a tuple, you use parentheses `()`

```python {all|1|2|3|4|all}
things = (4, 'wombat', 2.9)
print(things[0])  # prints 4
print(things[1])  # prints wombat
print(things[2])  # prints 2.9
```

<!--
Tuples. Tuples in Python are like lists, except that you can't change them: no item can be replaced, added or removed after the tuple is made. You can still access the items in them with square brackets and an index number. Instead of using square brackets to say what's in a tuple, you use parentheses.

Line 1 makes a tuple of three items of different types, an integer, a string and a float. Lines 2 to 4 print the items at indexes 0, 1 and 2: 4, wombat and 2.9. len(things) is 3, and a for loop can go through a tuple like a list.
-->

---
minutes: 2
---

# Functions return tuples, and dictionary items are tuples

- If you want to return **multiple things** from a function, you can always return a tuple
- Also, when you iterate over the **items** in a dictionary, each one is a tuple

```python {all|1|2-3|4-7|all}
sounds = {1: 'Do', 2: 'Re', 3: 'Mi'}
for pair in sounds.items():
    print(pair)
# prints:
# (1, 'Do')
# (2, 'Re')
# (3, 'Mi')
```

<style>
.slidev-code { font-size: 20px !important; line-height: 1.3 !important; }
li { margin-top: 1px !important; margin-bottom: 1px !important; }
</style>

<!--
Why are we talking about tuples? If you want to return multiple things from a function, you can always return a tuple: return (smallest, largest) gives back two values in one. Also, when you iterate over the items in a dictionary, each one is a tuple.

Line 1 makes a dictionary with three keys, 1, 2 and 3. Line 2 loops over sounds.items(), which gives each key and its value together, as a tuple of two items. Line 3 prints each pair, so the output is (1, 'Do'), (2, 'Re') and (3, 'Mi'), each on its own line. Inside the loop, pair[0] is the key and pair[1] the value.
-->

---
minutes: 3
---

# Try it: index a tuple and loop over dictionary items

<TupleDemo />

<!--
This interactive has two parts. The top part uses the tuple things = (4, 'wombat', 2.9). The buttons run one statement each and show the output from Python 3.13. things[0], things[1] and things[2] print 4, wombat and 2.9. things[3] gives IndexError: tuple index out of range, just like a list. things[0] = 5 gives TypeError: 'tuple' object does not support item assignment: this is the difference from a list, which would allow it. print(things) shows the tuple in parentheses.

The bottom part uses the sounds dictionary. The first three buttons pick the pair the for loop has at each step, the tuples (1, 'Do'), (2, 'Re') and (3, 'Mi'). With a pair picked, pair[0] gives its key and pair[1] its value: for (2, 'Re'), 2 and Re. The last button shows list(sounds.items()), all three tuples in one list, which is the topic of the next slide.
-->

---
minutes: 2
---

# list() turns any iterable, including dictionary items, into a list

- If you want to turn an iterable thing into a list, you can use the `list()` function
- You can also use the `list()` function to convert the items in a dictionary into a **list of tuples**

```python {all|1|2|3|4|all}
numbers = list(range(5))  # contains [0, 1, 2, 3, 4]
sounds = {1: 'Do', 2: 'Re', 3: 'Mi'}
pairs = list(sounds.items())
# contains [(1, 'Do'), (2, 'Re'), (3, 'Mi')]
```

<!--
The list() function. If you want to turn an iterable thing, anything a for loop can go through, into a list, you can use the list() function. You can also use it to convert the items in a dictionary into a list of tuples.

Line 1 turns range(5) into the list [0, 1, 2, 3, 4]. Line 2 makes the sounds dictionary again. Line 3 turns its items into a list, and line 4 shows what pairs contains: [(1, 'Do'), (2, 'Re'), (3, 'Mi')], a list of three tuples. Unlike the items themselves, a list can be sorted, which is what comes next.
-->

---
minutes: 1.5
---

# list() turns the letter frequencies into a list we can sort

- Why did we talk all about tuples and `list()`?
- We can use `list()` to turn the dictionary we made into a list of letters and their frequencies
- If we could only **sort** this list, we'd have a list from the most common letters down to the least

```python {all|1|2|all}
dictionary = getFrequencies('gettysburg.txt')
frequencies = list(dictionary.items())
```

<!--
Using list() with letter frequencies. Why did we talk all about tuples and list()? We can use list() to turn the dictionary we made into a list of letters and their frequencies. Line 1 gets the frequencies of the letters in gettysburg.txt, a file holding the Gettysburg Address, a well-known English text. Line 2 turns them into a list of 26 tuples such as ('A', 0.08162203832186278). If we could only sort this list, we'd have a list from the most common letters down to the least.
-->

---
minutes: 1.5
---

# sort(key=…) sorts items in any order we describe with a function

- If you have a list (called, say, `things`), you can sort it with the `sort()` function:

```python
things.sort()
```

- But that only works if the items in `things` are items that Python knows how to sort, like strings or numbers
- If you want to sort arbitrary items, you have to pass in a function that says how you want them sorted, using a special named argument called `key`

```python
things.sort(key=howToSort)
```

<style>
li { font-size: 21px; margin-top: 1px !important; margin-bottom: 1px !important; }
</style>

<!--
Sorting a list in an arbitrary way. If you have a list, called, say, things, you can sort it with the sort() function, things.sort(). But that only works if the items in things are items that Python knows how to sort, like strings or numbers, and in the order Python chooses. If you want to sort arbitrary items, or in a different order, you have to pass in a function that says how you want them sorted, using a special named argument called key: things.sort(key=howToSort).

howToSort is a function, passed without parentheses, like the actions passed to process() last week. sort() calls it once on every item, and sorts the items by what it returns. A named argument is written name=value in a call; it is matched by its name, not by its position.
-->

---
minutes: 1.5
---

# second() returns the frequency part of each tuple

- In our case, we have a list of tuples that look like this:
  - `('A', 0.08162203832186278)`
- We want to sort by the second thing, the frequency
- We can write a simple function that gives the second thing (which has index 1) in a tuple

```python {all|1|2|all}
def second(pair):
    return pair[1]
```

<!--
Sorting tuples. In our case, we have a list of tuples that look like ('A', 0.08162203832186278), a letter and its frequency. We want to sort by the second thing, the frequency. We can write a simple function that gives the second thing, which has index 1, in a tuple: second(('A', 0.0816…)) returns 0.0816…. Passed as key, it tells sort() to compare the frequencies, not the letters.
-->

---
minutes: 2
---

# Sorting by frequency, most common first, needs reverse=True

- With custom sorting, we can get the frequencies from a file and sort them as follows:

```python {all|1|2|3|all}
dictionary = getFrequencies('gettysburg.txt')
frequencies = list(dictionary.items())
frequencies.sort(key=second)
```

- Unfortunately, doing so sorts the frequencies from least frequent to most frequent
- To fix it, we have to pass `True` to another special named argument called `reverse`:

```python {all|3|all}
dictionary = getFrequencies('gettysburg.txt')
frequencies = list(dictionary.items())
frequencies.sort(key=second, reverse=True)
```

<style>
li { font-size: 20px; margin-top: 0 !important; margin-bottom: 0 !important; }
.slidev-code { font-size: 18px !important; }
</style>

<!--
Putting it all together. With custom sorting, we can get the frequencies from a file and sort them: the first code block gets the frequencies, turns them into a list of tuples and sorts it with key=second. Unfortunately, doing so sorts the frequencies from least frequent to most frequent, because sort() always puts smaller values first. To fix it, we have to pass True to another special named argument called reverse, as in the last line of the second block. Now frequencies[0] is the most common letter and its frequency, ('E', …) for most English texts, and frequencies[25] the least common.
-->

---
minutes: 3
---

# Try it: sort a list of tuples three ways

<SortDemo />

<!--
This interactive sorts a list called things holding six tuples, each a letter and its typical frequency in English: A, E, T, Z, O and N. Above the buttons is the second() function. The table shows the list after each call, with each item and what second() returns for it; the part used for sorting is highlighted.

things.sort() without a key compares the tuples themselves, which Python does item by item, starting with the first: the letters decide, so the order is alphabetical, A, E, N, O, T, Z. things.sort(key=second) sorts by the frequencies: Z (0.00074) first, then N, O, A, T, and E (0.12702) last. Adding reverse=True gives most common first: E, T, A, O, N, Z, the order a frequency attack needs. These results match Python 3.13.
-->

---
minutes: 3
---

# crackSubstitution() pairs letters of the same frequency rank

- Sort the letters by frequency from the ciphertext file
- Sort the letters by frequency from the sample file
- Make a dictionary
- Loop through all the letters sorted by frequency from the ciphertext
  - Store the corresponding letter (sorted in the same order) from the sample file into the dictionary
- Open the ciphertext file again
- Loop over all the letters in the ciphertext
  - If it's an uppercase letter
    - Look up its corresponding letter from the dictionary and put it into the output string
- Return the output string

```python
def crackSubstitution(cipherFile, sampleFile):
```

<style>
li { font-size: 19px; margin-top: 0 !important; margin-bottom: 0 !important; }
</style>

<!--
Final substitution cracking function. Sort the letters by frequency from the ciphertext file and from a sample file of ordinary English. Make a dictionary, and loop through the ciphertext letters in frequency order, storing for each the sample letter in the same position of the sorted sample list: the most common ciphertext letter maps to the most common sample letter, and so on. Open the ciphertext file again, loop over its letters, and for each uppercase letter put its corresponding letter from the dictionary into the output string. Return the output string.

One solution:

def crackSubstitution(cipherFile, sampleFile):
    cipherLetters = list(getFrequencies(cipherFile).items())
    cipherLetters.sort(key=second, reverse=True)
    sampleLetters = list(getFrequencies(sampleFile).items())
    sampleLetters.sort(key=second, reverse=True)
    mapping = {}
    for i in range(len(cipherLetters)):
        mapping[cipherLetters[i][0]] = sampleLetters[i][0]
    file = open(cipherFile, 'r')
    ciphertext = file.read()
    file.close()
    output = ''
    for letter in ciphertext:
        if letter >= 'A' and letter <= 'Z':
            output = output + mapping[letter]
        else:
            output = output + letter
    return output

cipherLetters[i][0] is the letter in the i-th tuple. The else branch keeps spaces, punctuation and newlines as they are, so the output keeps the layout of the text; the algorithm on the slide only describes the letters.
-->

---
minutes: 1
---

# Frequency matching gets some letters right, not all

- In most cases, this approach won't work right away
- Some of the letters will probably be right
- Many will probably be off by a few places because they were more or less common than the sample file
- As we mentioned earlier, tricks using multiple letter sequences are needed to improve the output

<!--
Some observations. In most cases, this approach won't work right away. Some of the letters will probably be right, usually the most common ones, such as E. Many will probably be off by a few places, because in this particular text they were more or less common than in the sample file: in the Raven, R is unusually common. As mentioned earlier, tricks using multiple letter sequences are needed to improve the output: common pairs such as TH and HE, common short words such as THE and AND, and doubled letters such as LL and EE.
-->

---
minutes: 1
---

# Next time: work time for Assignment 7

<div class="cols">
<div class="card blue">

### Next time

- Work time for Assignment 7

</div>
<div class="card orange">

### Reminders

- Work on Assignment 7

</div>
</div>

<Credit />

<!--
Upcoming. Next time is work time for Assignment 7.

Reminder: work on Assignment 7.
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
