---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1800 – Regular Expressions
info: |
  Regular expressions describe patterns of text, such as "five digits" or
  "a word that starts with w". We learn the symbols, special sequences and sets
  used to write them, practise on e-mail addresses, dates and phone numbers, and
  use Python's re module to find, split and replace text.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1800</div>

# Regular expressions describe <span class="hl">patterns</span> of text

<p class="cover-course">Computing in Python</p>

<div class="cover-topics">
  <span>Regex syntax</span>
  <span>Special sequences</span>
  <span>Raw strings</span>
  <span>The re module</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 300">
    <g style="font-family: var(--slidev-font-mono, monospace); font-size: 22px">
      <rect x="40" y="30" width="240" height="52" rx="10" fill="#eef2ff" stroke="#3730a3" stroke-width="3" />
      <text x="160" y="64" text-anchor="middle" fill="#3730a3" font-weight="700">r'w[a-z]*'</text>
      <line x1="160" y1="82" x2="160" y2="116" stroke="#475569" stroke-width="3" />
      <path d="M152 108 L160 122 L168 108 Z" fill="#475569" />
      <rect x="20" y="138" width="40" height="34" rx="5" fill="#ffedd5" stroke="#c2410c" stroke-width="2" />
      <text x="40" y="162" text-anchor="middle" fill="#1e293b">we</text>
      <text x="96" y="162" text-anchor="middle" fill="#64748b">are</text>
      <text x="164" y="162" text-anchor="middle" fill="#64748b">the</text>
      <rect x="20" y="190" width="92" height="34" rx="5" fill="#ffedd5" stroke="#c2410c" stroke-width="2" />
      <text x="66" y="214" text-anchor="middle" fill="#1e293b">wombat</text>
      <text x="180" y="214" text-anchor="middle" fill="#64748b">combat</text>
      <rect x="20" y="242" width="120" height="34" rx="5" fill="#ffedd5" stroke="#c2410c" stroke-width="2" />
      <text x="80" y="266" text-anchor="middle" fill="#1e293b">warriors</text>
    </g>
  </svg>
</div>
</div>

<!--
This lecture is about regular expressions, a way of describing a pattern of characters instead of one exact string. It covers the symbols used to write them, the special sequences and character sets, three practice patterns (e-mail addresses, dates and phone numbers), raw strings, and the three functions from Python's re module used in this course: findall(), split() and sub(). It ends with the regular expression inside Assignment 7's parseFile() function and with what regular expressions cannot do.

The drawing on the right shows a regular expression, r'w[a-z]*', in an indigo box at the top: a w followed by any number of lower-case letters. An arrow points down to the words of the sentence "we are the wombat combat warriors". The three words that match the pattern, we, wombat and warriors, are in orange boxes; are, the and combat are in grey because they do not start with w.

CS2023 mapping (indicative, introductory coverage): Software Development Fundamentals (SDF) for strings, library modules and text processing; Foundations of Programming Languages (FPL) and Algorithmic Foundations (AL) for regular expressions as a pattern language with roots in automata theory.

See also: last lecture on frequency analysis; Assignment 7, whose parseFile() function uses a regular expression.
-->

---
minutes: 1
---

# Last time: tuples, sorting and the substitution cipher

<div class="card">

What did we talk about last time?

- Tuples
- The `list()` function
- Customized sorting
- Cracking the substitution cipher

</div>

<!--
Last time covered tuples, which are like lists that cannot be changed; the list() function, which turns things such as dictionary items into a list; customized sorting with sort(key=…) and reverse=True; and a first attempt at cracking the substitution cipher by matching letter frequencies. Today's topic, regular expressions, is a tool for finding patterns in text, and Assignment 7 already uses one to split a file into words.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# Regular Expressions

A regular expression describes a whole family of strings with one pattern.

<!--
Part 1 introduces regular expressions: what they are for, where they come from, and the symbols used to write them.
-->

---
minutes: 2
---

# find() searches for one exact string inside another

- We've already talked about Python tools to search for a string in another string
- The `find()` method will search for a string inside a string and return the index where it starts (or -1 if it can't be found)

```python {all|1|2|3|all}
word = 'dysfunctional'
location1 = word.find('fun')    # location1 is 3
location2 = word.find('games')  # location2 is -1
```

<!--
Python already has tools to search for a string inside another string. The find() method searches for a string inside a string and returns the index where it starts, or -1 if it cannot be found.

Line 1 stores the word 'dysfunctional'. Line 2 searches for 'fun': it starts at index 3, because d is index 0, y is 1, s is 2 and f is 3, so location1 is 3. Line 3 searches for 'games', which is not in the word, so location2 is -1.

find() only looks for one exact string. It cannot look for something like "any five digits" or "any word ending in tion", which is the problem regular expressions solve.
-->

---
minutes: 2
---

# Partial matches need a pattern, not an exact string

- Maybe you want to search for text that:
  - Ends with "tion"
  - Starts with either "Password:" or "password:"
  - Has exactly five digits, like a zip code
  - Has a number followed by words like "street", "road", "avenue", "boulevard", "court", "way", or a few other possibilities
- The tool you want is called **regular expressions**
- Regular expressions can also be used to verify the formatting of data entered into websites

<!--
What if you wanted to do partial matches? Maybe you want to search for text that ends with "tion"; that starts with either "Password:" or "password:"; that has exactly five digits, like a zip code; or that has a number followed by a word like "street", "road", "avenue", "boulevard", "court" or "way". None of these is one exact string, so find() cannot do it.

The tool for this is called regular expressions. Besides searching, regular expressions are also used to check the format of data typed into websites, for example that a zip code field really holds five digits or that an e-mail address has an @ sign and a dot in the right places.
-->

---
minutes: 1
---

# Regular expressions come from 1950s theory and 1980s Perl

- **Regular expressions** (sometimes shortened to **regexes**) are a way of describing a pattern of characters
- They have their roots in the 1950s as an important idea in theoretical computer science
- In the 1980s, the programming language Perl introduced a syntax for describing regular expressions
- Many languages, including Python, have adopted syntax that is identical or similar to the Perl syntax

<!--
Regular expressions, often shortened to regexes, are a way of describing a pattern of characters.

They have their roots in the 1950s, as an important idea in theoretical computer science: the mathematician Stephen Kleene described "regular events" in 1951, and they became part of the theory of what simple machines, called finite automata, can recognize. In the 1980s the programming language Perl introduced a practical syntax for writing regular expressions, and many languages, including Python, JavaScript and Java, adopted a syntax that is identical or very similar to Perl's. So a regular expression learned in Python mostly works in other languages too.
-->

---
minutes: 3
---

# Symbols in a regex have special meanings

<p class="rx-lead">In Python, regular expressions are written as strings, using symbols that have special meanings</p>

<table class="rx-table">
<thead><tr><th>Symbols</th><th>Meaning</th><th>Example</th><th>Explanation</th></tr></thead>
<tbody>
<tr><td><code>[]</code></td><td>Set of characters</td><td><code>'[m-z]'</code></td><td>Letters m through z</td></tr>
<tr><td><code>\</code></td><td>Special sequence</td><td><code>'\d'</code></td><td>Numerical digits</td></tr>
<tr><td><code>.</code></td><td>Any character (except newline)</td><td><code>'cr.p'</code></td><td><code>'crap'</code>, <code>'crip'</code>, <code>'cr8p'</code>, etc.</td></tr>
<tr><td><code>^</code></td><td>Starts with</td><td><code>'^the'</code></td><td>Line starts with <code>'the'</code></td></tr>
<tr><td><code>&#36;</code></td><td>Ends with</td><td><code>'dog&#36;'</code></td><td>Line ends with <code>'dog'</code></td></tr>
<tr><td><code>*</code></td><td>Zero or more occurrences</td><td><code>'hi*'</code></td><td><code>'h'</code>, <code>'hi'</code>, <code>'hii'</code>, <code>'hiii'</code>, etc.</td></tr>
<tr><td><code>+</code></td><td>One or more occurrences</td><td><code>'hi+'</code></td><td><code>'hi'</code>, <code>'hii'</code>, <code>'hiii'</code>, etc.</td></tr>
<tr><td><code>?</code></td><td>Zero or one occurrences</td><td><code>'team?'</code></td><td><code>'tea'</code> or <code>'team'</code></td></tr>
<tr><td><code>{}</code></td><td>The specified occurrences</td><td><code>'he.{2}o'</code></td><td><code>'hello'</code>, <code>'helpo'</code>, <code>'hemno'</code>, etc.</td></tr>
<tr><td><code>|</code></td><td>Either/or</td><td><code>'gray|grey'</code></td><td><code>'gray'</code> or <code>'grey'</code></td></tr>
</tbody>
</table>

<style>
.rx-lead { margin: 0 0 6px; font-size: 19px; }
.rx-table { border-collapse: collapse; width: 100%; }
.rx-table td, .rx-table th { font-size: 19px !important; white-space: nowrap; line-height: 1.25 !important; padding: 1px 16px 1px 0 !important; }
.rx-table th { text-align: left; color: var(--c-accent, #3730a3); border-bottom: 2px solid var(--c-accent, #3730a3); }
.rx-table td { border-bottom: 1px solid #e2e8f0; }
.rx-table code { font-size: 19px !important; padding: 0 !important; background: none !important; color: var(--c-accent, #3730a3); }
</style>

<!--
In Python, a regular expression is written as an ordinary string, but some symbols inside it have special meanings.

Square brackets make a set of characters: '[m-z]' matches one letter from m through z.

A backslash starts a special sequence: '\d' matches one numerical digit. The next slide lists the special sequences.

A dot matches any one character except a newline: 'cr.p' matches 'crap', 'crip', 'cr8p' and so on, but not 'crp', because the dot needs exactly one character.

A caret means "starts with": '^the' only matches 'the' at the start. A dollar sign means "ends with": 'dog$' only matches 'dog' at the end. The table says "line"; for one line of text that is the same thing, and for text with several lines, Python's ^ and $ mean the start and end of the whole string unless a special option called MULTILINE is turned on.

The star means zero or more occurrences of the thing just before it: 'hi*' matches 'h', 'hi', 'hii', 'hiii' and so on. The star repeats only the i, not "hi". The plus means one or more occurrences: 'hi+' matches 'hi', 'hii', 'hiii', but not 'h' alone. The question mark means zero or one occurrence, so it makes the thing before it optional: 'team?' matches 'tea' or 'team'.

Curly braces give an exact number of occurrences: in 'he.{2}o' the dot is repeated exactly twice, so it matches he, any two characters, then o: 'hello', 'helpo', 'hemno' and so on.

The vertical bar means either/or: 'gray|grey' matches either spelling.
-->

---
minutes: 3
---

# Try it: test each symbol on a few strings

<RegexTableExplorer />

<!--
This interactive takes the examples from the symbols table and tests each one on a few strings. Every place the pattern matches is highlighted, which is what re.findall() will find later in the lecture.

The set '[m-z]' matches one character at a time: 'r' has one match, 'cat' has one match, the t, and 'HELLO' has none, because capital letters are different characters from lower-case ones.

'\d' finds three separate matches in 'room 101', one for each digit.

'cr.p' matches 'crap', 'crip' and 'cr8p', not 'crp', and it finds 'crap' inside 'scrape', because a regular expression can match anywhere in the text unless ^ or $ pins it down.

'^the' matches 'the dog' and also 'then', which starts with the letters t, h, e; it does not match 'bathe the cat', where 'the' is only in the middle. 'dog$' matches only 'hot dog'.

'hi*' matches a lone 'h', 'hi', 'hiii', and the 'hi' inside 'ohio'. 'hi+' does not match 'h'. 'team?' matches 'tea', 'team', and the 'team' part of 'teams'. 'he.{2}o' needs exactly two characters between he and o, so 'helo' and 'heo' do not match. 'gray|grey' matches both spellings but not 'groy'.
-->

---
minutes: 2
---

# Special sequences stand for common sets of characters

Because there are certain sets of characters used a lot, there are special sequences for those

| Sequence | Meaning |
| --- | --- |
| `\d` | Numerical digit (0-9) |
| `\D` | Not a numerical digit |
| `\s` | White space (space, tab, etc.) |
| `\S` | Not white space |
| `\w` | Alphanumeric (A-Z, a-z, 0-9, and underscore) |
| `\W` | Not alphanumeric |

<!--
Some sets of characters are needed so often that they have their own special sequences, written with a backslash and a letter.

\d matches one numerical digit, 0 through 9, and \D, with a capital D, matches any one character that is not a digit. \s matches one white space character, such as a space, a tab or a newline, and \S matches anything that is not white space. \w matches one alphanumeric character: a letter from A to Z or a to z, a digit from 0 to 9, or the underscore, which are the characters allowed in a Python variable name. \W matches anything that is not alphanumeric, such as punctuation or a space.

The pattern is the same for all three: the capital letter means "not" the lower-case one.
-->

---
minutes: 2
---

# Sets have special rules inside brackets

- Sets of characters are used a lot
- There are special rules inside the brackets

| Set Example | Meaning |
| --- | --- |
| `[amp]` | Either a, m, or p |
| `[a-n]` | Any lowercase character in the range from a to n |
| `[^amp]` | Any character except a, m, or p |
| `[0-9]` | Any digit 0-9 |
| `[a-zA-Z]` | Any lowercase or uppercase letter |
| `[+]` | The character +, since most special characters have no special meaning inside sets |

<style>
.slidev-layout table th { white-space: nowrap; }
.slidev-layout table td, .slidev-layout table th { padding-top: 2px; padding-bottom: 2px; }
</style>

<!--
Sets of characters are used a lot, and the inside of the square brackets has its own rules.

[amp] matches one character that is either a, m or p. [a-n] uses a dash for a range: any one lower-case letter from a to n. A caret as the first character inside the brackets means "not": [^amp] matches any one character except a, m or p. That is a different job from the caret outside brackets, which means "starts with". [0-9] matches any digit, the same as \d. Ranges can be combined: [a-zA-Z] matches any lower-case or upper-case letter.

[+] matches a plus sign itself. Most special characters lose their special meaning inside a set, so [+] is a plain plus and [.] is a plain dot. That gives a way to match a symbol such as a dot or a parenthesis without a backslash.

Whatever is inside, a set always matches exactly one character.
-->

---
minutes: 3
---

# Example: a regular expression for e-mail addresses

Write a regular expression that will match an e-mail address:

- Numbers or letters
- Followed by an @ sign
- Followed by numbers or letters
- Followed by a dot
- Followed by dots or numbers or letters

<!--
The task is to write a regular expression for an e-mail address built from these parts, in order: numbers or letters, an @ sign, numbers or letters, a dot, then dots or numbers or letters.

One answer, using only the symbols and sets so far:

'[a-zA-Z0-9]+@[a-zA-Z0-9]+[.][a-zA-Z0-9.]+'

[a-zA-Z0-9]+ is one or more letters or digits. The @ is a plain character and matches itself. Then come one or more letters or digits again. [.] is a set holding only a dot, so it matches a real dot; a bare dot would match any character. The last set, [a-zA-Z0-9.]+, is one or more letters, digits or dots, so it allows endings such as edu as well as co.uk.

On the text "Mail wittman1@otterbein.edu or bob@mail.example.co.uk", Python's re.findall() with this pattern returns ['wittman1@otterbein.edu', 'bob@mail.example.co.uk'].

Real e-mail addresses can also contain characters such as dots, dashes and plus signs before the @, so this pattern is a simplified version.
-->

---
minutes: 3
---

# Example: a regular expression for dates

Write a regular expression that will match a date in this format:

<p class="rx-big"><code>12/03/2021</code></p>

Can you extend it so that the months and the days can be either one digit or two digits?

<style>
.rx-big { margin: 10px 0 18px 40px; }
.rx-big code { font-size: 28px; }
</style>

<!--
The task is to match a date written like 12/03/2021: two digits, a slash, two digits, a slash, four digits.

One answer: '[0-9]{2}/[0-9]{2}/[0-9]{4}'. [0-9]{2} is exactly two digits, and the slash is a plain character that matches itself. Writing [0-9][0-9]/[0-9][0-9]/[0-9][0-9][0-9][0-9] works too, just longer.

The extension allows the month and the day to have one or two digits. One answer: '[0-9]?[0-9]/[0-9]?[0-9]/[0-9]{4}'. [0-9]?[0-9] is an optional digit followed by a required digit, so it matches 1 or 12.

On the text "on 12/03/2021 or 1/3/2021", the first pattern finds only ['12/03/2021'], and the extended pattern finds ['12/03/2021', '1/3/2021'].

These patterns check the format, not whether the date is real: 99/99/2021 matches as well.
-->

---
minutes: 3
---

# Example: a regular expression for phone numbers

Write a regular expression that will match a phone number in this format:

<p class="rx-big"><code>(404) 555-6789</code></p>

Extend it so that it can accept this format as well:

<p class="rx-big"><code>404-555-6789</code></p>

<!--
The task is to match a phone number written like (404) 555-6789.

Parentheses are special in regular expressions: they group parts of a pattern. To match a real parenthesis, put it in a set: [(] and [)]. One answer:

'[(][0-9]{3}[)] [0-9]{3}-[0-9]{4}'

That is an opening parenthesis, three digits, a closing parenthesis, a space, three digits, a dash and four digits. The space and the dash are plain characters that match themselves; a dash is only special inside a set, between two characters.

The extension also accepts 404-555-6789. The vertical bar gives either/or, so one answer is the first pattern, a bar, then the second format:

'[(][0-9]{3}[)] [0-9]{3}-[0-9]{4}|[0-9]{3}-[0-9]{3}-[0-9]{4}'

On the text "call (404) 555-6789 or 404-555-6789", the first pattern finds ['(404) 555-6789'] and the extended one finds ['(404) 555-6789', '404-555-6789'].
-->

---
minutes: 2
---

# Raw strings keep backslashes as they are typed

- Both regular expressions and Python strings use backslash (`\`) to mean special things
- For this reason, it's common to use **raw strings** in Python when specifying a regular expression
- Raw strings start with `r` (before the quotes) and don't treat backslashes as special characters
- Raw strings are still normal strings, they just let you type things in differently

```python {all|1|2|3|all}
word1 = '\n'   # contains newline
word2 = '\\n'  # contains \n (two characters)
word3 = r'\n'  # contains \n (two characters)
```

<!--
Python strings and regular expressions both use the backslash to mean special things. In a Python string, '\n' is a newline character. In a regular expression, \d means a digit. When a regular expression is typed into a Python string, the two meanings get in each other's way.

The usual solution is a raw string. A raw string starts with the letter r before the opening quote, and Python does not treat backslashes inside it as special. It is still a normal string; it just lets you type it differently.

Line 1: word1 = '\n' is a normal string holding one character, a newline. Line 2: word2 = '\\n' uses two backslashes, which a normal string turns into one real backslash, so word2 holds two characters, a backslash and an n. Line 3: word3 = r'\n' is a raw string, so the backslash stays as typed: it holds the same two characters as word2, and word2 == word3 is True.

So r'\d' hands the regular expression a backslash and a d, which is exactly what the regex needs.
-->

---
minutes: 1
---

# The re module finds, splits and replaces with a pattern

- Once you have a string that represents a regular expression, how can you use it?
- First, `import re`
- The `re` module has a number of functions, but three will be useful for us:

| Function | Description |
| --- | --- |
| `findall()` | Return a list of all the strings that match |
| `split()` | Split a string into a list separated by places that match |
| `sub()` | Replace matches with a string |

<!--
Once you have a string that holds a regular expression, Python's re module puts it to work. First, import re.

The re module has many functions; three are useful in this course. findall() returns a list of all the pieces of the text that match the pattern. split() splits a string into a list, cutting it wherever the pattern matches, like the string method split() but with a pattern instead of one fixed separator. sub(), short for substitute, replaces every match with another string and returns the new string.
-->

---
minutes: 3
---

# findall(), split() and sub() on the same sentence

```python {all|1|2|3-5|6-8|9-11|all}
import re
text = 'we are the wombat combat warriors'
# get all words that start with w
wWords = re.findall(r'w[a-z]*', text)
# Gets: ['we', 'wombat', 'warriors']
# split up the string by words that start with w
noWWords = re.split(r'w[a-z]*', text)
# Gets: ['', ' are the ', ' combat ', '']
# replace every word that starts with w with goat
newText = re.sub(r'w[a-z]*', 'goat', text)
# Gets: 'goat are the goat combat goat'
```

<!--
All three functions use the same pattern, r'w[a-z]*': a w followed by zero or more lower-case letters, which is a word that starts with w.

Line 1 imports the re module, and line 2 stores the sentence 'we are the wombat combat warriors'.

re.findall() returns every match in order: ['we', 'wombat', 'warriors']. 'combat' is not included because it starts with c, and the w-words are matched whole because [a-z]* keeps taking letters until the space.

re.split() cuts the text at every match and returns the pieces between them: ['', ' are the ', ' combat ', '']. The first piece is an empty string because the text starts with a match, 'we', and nothing comes before it; the last piece is empty because the text ends with a match, 'warriors'. The middle pieces keep their spaces.

re.sub() replaces every match with 'goat' and returns the new string 'goat are the goat combat goat'. Like every string operation, it does not change text; it returns a new string.

All three results come from running the code in Python 3.13.
-->

---
minutes: 3
---

# Try it: findall(), split() and sub() on any pattern

<RegexTester />

<!--
This interactive is a regular expression tester. The top box holds the pattern, written as a raw string; the middle box holds the text; and the small box sets the replacement used by sub(). Every match is highlighted in the text, and the three lines underneath show exactly what re.findall(), re.split() and re.sub() return in Python for that pattern and text.

It starts with the lecture's example, r'w[a-z]*' on 'we are the wombat combat warriors', and shows the same three results as the previous slide. Sample texts 2 and 3 contain an e-mail address, a date and a phone number in each of the formats from the examples, so the patterns from the e-mail, date and phone exercises can be typed in and checked.

A pattern with a mistake shows Python's error message: for example '[a-z' gives re.PatternError: unterminated character set at position 0, and '*a' gives re.PatternError: nothing to repeat at position 0, because the star has nothing before it to repeat. Python 3.13 calls this error PatternError; older versions call it re.error.
-->

---
minutes: 3
---

# parseFile() uses a regex to find the words

This function:

- Opens `filename` (Assignment 7)
- Reads everything into a single string and makes it lowercase
- Then, it returns a list of words
- Words are either a sequence of lowercase letters with a single apostrophe or hyphen or they're simply a sequence of lowercase letters

```python {all|1|2|3|4|5|all}
def parseFile(filename):
    import re
    with open(filename, 'r') as file:
        text = file.read().lower()
        return re.findall("[a-z]+['-]?[a-z]+|[a-z]+", text)
```

<style>
.slidev-code { font-size: 20px !important; line-height: 1.3 !important; }
</style>

<!--
This function comes from Assignment 7. It opens the file called filename, reads everything into a single string, makes it lower case, and returns a list of the words.

Line 1 defines parseFile() with one parameter, the name of the file. Line 2 imports re inside the function; an import can go anywhere, although it usually goes at the top of the file. Line 3 opens the file for reading with a with statement, so the file is closed automatically at the end of the block. Line 4 reads the whole file into one string and calls lower() on it, so the pattern only has to handle the letters a to z. Line 5 returns the list that findall() produces.

The pattern has two choices separated by |. The left choice, [a-z]+['-]?[a-z]+, is one or more letters, then an optional apostrophe or hyphen (the set ['-] holds those two characters and the ? makes it optional), then one or more letters. That matches words such as don't and well-known. The right choice, [a-z]+, is just letters. It is needed for one-letter words such as a and i, because the left choice needs at least two letters. Python tries the left choice first at each position.

The pattern is written as a normal string in double quotes because it contains an apostrophe and no backslashes, so a raw string is not needed.

Anything that is not a letter, apostrophe or hyphen, such as spaces, digits and punctuation, is skipped. A word with two apostrophes, such as rock'n'roll, comes out as two words, "rock'n" and 'roll', because only a single apostrophe or hyphen is allowed inside a word.
-->

---
minutes: 3
---

# Try it: watch parseFile() find the words

<ParseFileDemo />

<!--
This interactive runs the steps of parseFile() on one sentence. The first button shows the text as file.read() returns it, the second shows it after lower(), and the third shows what re.findall() finds. Each word found is outlined in indigo when the left side of the | matched it, and in orange when the right side, [a-z]+, matched it. The list underneath is what parseFile() returns.

Sentence 1, "Don't stop! The well-known Wombat is a WARRIOR.", gives ["don't", 'stop', 'the', 'well-known', 'wombat', 'is', 'a', 'warrior']. Only the one-letter word a needs the right side. The ! and . are skipped, and the capital letters were made lower case first.

Sentence 2 shows the limit of the pattern: "Rock'n'roll isn't dead, it's twenty-one." gives ["rock'n", 'roll', "isn't", 'dead', "it's", 'twenty-one'], because a word may contain only one apostrophe or hyphen.

Sentence 3, from "The Raven", uses the right side for both a and i. Any other sentence can be typed into the box. The results match Python 3.13.
-->

---
minutes: 2
---

# Regular expressions cannot count or match nested brackets

- Regular expressions can't count
- Regular expressions can't make sure that matching separators (like left and right parentheses, left and right braces, left and right brackets) match up and are legally nested
- Some patterns that are simple to say have very long regular expressions

<Credit />

<!--
Regular expressions have limits.

They can't count. A regular expression can say "exactly three digits", but it cannot say "as many b's as there were a's before them", because it has no memory of how many it has seen.

For the same reason, they can't check that matching separators, such as left and right parentheses, braces or brackets, match up and are properly nested, as in ((a)(b)). Checking that needs counting how many are still open, which is a job for a program with a loop and a counter, or for the parsers that programming languages use.

And some patterns that are simple to say have very long regular expressions. "A valid date, including leap years" is easy to describe in words but takes a very long regular expression, so it is often simpler to match the format with a regex and check the values with ordinary Python code.

These limits go back to the theory from the 1950s: regular expressions describe exactly what a machine with a fixed, finite memory can recognize.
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
