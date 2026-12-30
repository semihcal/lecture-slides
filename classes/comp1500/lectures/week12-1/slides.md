---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1500 – Secret Messages
info: |
  How do you keep a message secret when everybody can listen? You will use
  Julius Caesar's cipher, break a secret message yourself, and see how two
  people can agree on a secret key in public.
layout: cover
minutes: 0.5
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1500</div>

# Sending <span class="hl">secret messages</span>

<p class="cover-course">Introduction to Computer Science</p>

<div class="cover-topics">
  <span>Security</span>
  <span>Caesar cipher</span>
  <span>Keys</span>
  <span>Diffie–Hellman</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
<rect x="70" y="140" width="180" height="140" rx="18" fill="#c7d2fe" stroke="#3730a3" stroke-width="7" />
    <path d="M110 140 V100 a50 50 0 0 1 100 0 V140" fill="none" stroke="#3730a3" stroke-width="14" />
    <g text-anchor="middle" style="font-size: 34px; font-weight: 700"><text x="160" y="200">cat</text><text x="160" y="256" fill="#c2410c">zxq</text></g>
  </svg>
</div>
</div>

<!--
This lecture is about computer security, and more exactly about cryptology: how to keep messages secret and how to break secret messages.

The drawing shows a padlock with the word cat and its secret version zxq. Each letter moved three places earlier in the alphabet.
-->

---
minutes: 1
---

# Today you will learn to do four things

<div class="card">

- **Explain** why networks need security <span class="tag">SEC</span>
- **Encrypt and break** a message with a shift cipher <span class="tag">SEC</span>
- **Compare** symmetric and asymmetric encryption <span class="tag">SEC</span>
- **Trace** how two people agree on a key in public <span class="tag">SEC</span>

</div>

<!--
There are four goals: explain why networks need security, encrypt and break a message with a shift cipher, compare symmetric and asymmetric encryption, and trace the Diffie–Hellman key exchange with small numbers.

SEC is the CS2023 code for the knowledge area Security.
-->

---
minutes: 2
---

# Can you read this secret word?

<div class="cols center">
<div>

Each letter was moved **3 places earlier** in the alphabet:

d → a, &nbsp; e → b, &nbsp; f → c …

What was the word **zxq**?

</div>
<div>

<Quiz
  :options="['dog', 'cat', 'sun']"
  :answer="1"
  explain="z → c, x → a, q → t: move three places later again."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is B, cat. To read the word, move each letter three places later. After z, the alphabet starts again with a, so z becomes c (a, b, c). The x becomes a (y, z, a). The q becomes t (r, s, t).

This is a cipher that Julius Caesar used about 2,000 years ago. Part 2 explains it.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# Why security?

What changed when computers began to talk?

<!--
Part 1 explains why networks made security much more important.
-->

---
minutes: 2
---

# From locked doors to networks

| | Before networks | With networks |
| --- | --- | --- |
| **Computer** | One big machine, one user at a time | Many computers that talk to each other |
| **Attacker** | Must come into the room | Can be anywhere in the world |
| **Protection** | Locked doors and guards | Needs new ideas: today&rsquo;s topic |

<div class="callout">Once computers could talk to each other, they were suddenly <b>vulnerable</b>: open to attack from far away.</div>

<!--
The first computers were large machines, called mainframes, in their own rooms. One person used the machine at a time. To protect it, a locked door and a guard were enough, because an attacker had to come into the room.

Then computers were connected. Now an attacker does not have to be there in person. The attack is digital: it comes through the network, from any place in the world. A locked door does not help against that.

Vulnerable means that something can be attacked or hurt. The worm of 1988 from the last lecture is an example.
-->

---
minutes: 2
---

# Two dangers on the way

<div class="cols">
<div class="card blue">

### Intercepted

Somebody **reads** the message on its way.

<svg viewBox="0 0 380 120" role="img" aria-label="Alice sends a message to Bob, and Eve reads it on the way." text-anchor="middle" fill="#0f172a">
  <defs><marker id="a1" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#0f172a" /></marker></defs>
  <rect x="4" y="10" width="90" height="50" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="49" y="42" style="font-size: 20px; font-weight: 700">Alice</text>
  <rect x="286" y="10" width="90" height="50" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="331" y="42" style="font-size: 20px; font-weight: 700">Bob</text>
  <path d="M94 35 H282" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#a1)"/>
  <path d="M188 40 V70" fill="none" stroke="#c2410c" stroke-width="4" stroke-dasharray="5 5"/>
  <rect x="118" y="72" width="140" height="44" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="188" y="101" style="font-size: 20px; font-weight: 700">Eve reads</text>
</svg>

</div>
<div class="card orange">

### Spoofed

Somebody **pretends** to be another person.

<svg viewBox="0 0 380 120" role="img" aria-label="Mallory sends a message to Bob and says that she is Alice." text-anchor="middle" fill="#0f172a">
  <defs><marker id="a2" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#0f172a" /></marker></defs>
  <rect x="4" y="34" width="150" height="60" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="79" y="60" style="font-size: 20px; font-weight: 700">Mallory</text><text x="79" y="85" style="font-size: 18px">“I am Alice!”</text>
  <rect x="286" y="39" width="90" height="50" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="331" y="71" style="font-size: 20px; font-weight: 700">Bob</text>
  <path d="M154 64 H282" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#a2)"/>
</svg>

</div>
</div>

<div class="callout">Networks exist for <b>communication</b>, so protecting messages is a central job.</div>

<style>
.cols svg { width: 100%; }
</style>

<!--
The only reason for networks is communication, so the messages themselves are a target.

Left: intercepted. Alice sends a message to Bob, and Eve reads it on its way. The message travels through many routers and cables that do not belong to Alice or Bob. A postcard has the same problem: everybody who carries it can read it.

Right: spoofed. Mallory sends a message to Bob and claims to be Alice. An example is an email that looks as if it comes from your bank.

Alice, Bob, Eve and Mallory are names that people in security use for their examples. Eve stands for eavesdropper, a person who secretly listens.
-->

---
minutes: 2
---

# Practice: which danger is it?

<SortIt
  :bins="['In person', 'Intercepted', 'Spoofed']"
  :items="[
    { text: 'Somebody walks into the computer room and takes a disk.', bin: 0, why: 'The attacker has to be there. A locked door helps.' },
    { text: 'Somebody in a café reads your chat over the open Wi-Fi.', bin: 1, why: 'The message is read on its way.' },
    { text: 'An email looks like it is from your bank, but it is not.', bin: 2, why: 'The sender pretends to be somebody else.' },
    { text: 'A stranger writes to your friend with your name.', bin: 2, why: 'Your identity is faked.' },
  ]"
/>

<!--
Taking a disk from a room is an attack in person, and a locked door protects against it. Reading a chat over open Wi-Fi is intercepting. A false bank email and a stranger who uses your name are both spoofing, because the sender pretends to be somebody else.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# Secret writing

Ciphers, keys and how to break them.

<!--
Part 2 introduces cryptology with a cipher that is about 2,000 years old.
-->

---
minutes: 2
---

# Cryptology has two sides

<svg viewBox="0 0 860 150" role="img" aria-label="Cryptology has two parts: cryptography, making ciphers, and cryptanalysis, breaking ciphers." text-anchor="middle" fill="#0f172a">
  <rect x="300" y="4" width="260" height="48" rx="10" fill="#fff" stroke="#0f172a" stroke-width="3" /><text x="430" y="37.1" style="font-size: 26px; font-weight: 700">Cryptology</text>
  <path d="M380 52 L220 82" fill="none" stroke="#475569" stroke-width="4" />
  <path d="M480 52 L640 82" fill="none" stroke="#475569" stroke-width="4" />
  <rect x="60" y="82" width="320" height="64" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="220" y="110" style="font-size: 24px; font-weight: 700">Cryptography</text><text x="220" y="135" style="font-size: 18px">making ciphers</text>
  <rect x="480" y="82" width="320" height="64" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="640" y="110" style="font-size: 24px; font-weight: 700">Cryptanalysis</text><text x="640" y="135" style="font-size: 18px">breaking ciphers</text>
</svg>

- The word is Greek: *kryptos* + *graphe* = **hidden writing**
- It is an **ancient** art. Today, it is also math and computer science
- Good ciphers need both sides: we only trust what experts **failed to break**

<!--
Cryptology has two sides. Cryptography is the craft of creating ciphers, and it is very old. Cryptanalysis is the art and science of breaking ciphers.

The word cryptography comes from the Greek words kryptos, hidden, and graphe, writing. So it means hidden writing.

The two sides need each other. When many experts try to break a cipher for years and nobody succeeds, we can trust it.
-->

---
minutes: 1.5
---

# A code is not a cipher

<div class="cols">
<div class="card blue">

### Code: changes words

A **code book** gives each word or sentence another meaning.

“The eagle has landed” = *“I am home”*

</div>
<div class="card orange">

### Cipher: changes letters

A **rule** changes each letter or bit. It works for every message.

“cat” → “zxq”

</div>
</div>

<div class="callout">Computers use <b>ciphers</b>: no book is needed, only a rule and a key.</div>

<!--
In everyday language, code and cipher often mean the same. In cryptology, they are different.

A code works with whole words or sentences. Both people need the same code book. A sentence that is not in the book cannot be sent.

A cipher works with letters or bits. It is a rule, an algorithm, so it works for every message. This is why computers use ciphers.

The word code also has other meanings in computer science, for example program code or the ASCII code. ASCII is not secret: everybody knows the table.
-->

---
minutes: 2
---

# Caesar moved every letter

<div class="cols wide-left center">
<div>

- **Julius Caesar** sent secret orders to his generals
- Each letter becomes the letter **3 places earlier**
- Many enemies could not read at all, so a simple cipher was enough

<div class="cz"><span>plain</span><b>attack at dawn</b><span>cipher</span><b class="o">xqqxzh xq axtk</b></div>

</div>
<div class="ph">
<img src="/caesar.jpg" alt="A bust of Julius Caesar with a dark bronze head and a red stone cloak" style="height: 218px" />
<p>Bust of Caesar. Photo: <a href="https://commons.wikimedia.org/wiki/File:Giulio_Cesare,_XVI_sec._Palazzo_Altemps_-FG2.jpg" target="_blank">Fabrizio Garrisi</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank">CC0</a></p>
</div>
</div>

<div class="callout">The <b>3</b> is the <b>key</b>. With any other number, it is called a <b>shift cipher</b>.</div>

<style>
.ph img { display: block; margin: 0 auto; border-radius: 12px; }
.slidev-layout.slidev-layout .ph p { margin: 6px 0 0; font-size: 18px; line-height: 1.35; color: #475569; }
.cz { display: grid; grid-template-columns: 80px 1fr; gap: 4px 12px; align-items: center; margin-top: 12px; font-size: 22px; }
.cz b { padding: 3px 12px; font-family: var(--slidev-font-mono, monospace); border-radius: 8px; background: #e0e7ff; }
.cz .o { background: #fed7aa; }
</style>

<!--
Julius Caesar commanded his generals from far away and needed a secure way to send messages. He replaced each letter with the letter three places earlier in the alphabet. So d becomes a, e becomes b, and a becomes x, because the alphabet starts again from the end.

"attack at dawn" becomes "xqqxzh xq axtk": a becomes x, t becomes q, c becomes z, k becomes h, d becomes a, w becomes t and n becomes k.

Plain text is the message that everybody can read. Cipher text is the secret version. The number 3 is the key. If the key can be any number, the cipher is called a shift cipher.

Many of Caesar's enemies could not read, so he did not need a stronger system. Today, this cipher is not secure at all.

Source: the Roman writer Suetonius describes the cipher in his book about Caesar: to read the message, one has to write D for A, and so on. Some books move the letters forward instead. The idea is the same.
-->

---
minutes: 4
---

# Try it: encrypt your own message

<ShiftCipher />

<p class="lk">Another tool to try: <a href="https://rot13.com/" target="_blank">rot13.com</a>. It moves letters <b>later</b>, so our key 3 is 23 there.</p>

<style>
.slidev-layout.slidev-layout .lk { margin: 12px 0 0; font-size: 20px; }
</style>

<!--
The tool encrypts any message with a shift cipher. The blue row shows the plain alphabet, and the orange row shows the cipher letter for each one. The plus and minus buttons change the key.

With key 3, "attack at dawn" becomes "xqqxzh xq axtk". With key 0, nothing changes. Decrypt goes the other way and gives the plain text back. The receiver needs the same key as the sender.

The website rot13.com does the same with a movement in the other direction, later in the alphabet. Moving 3 earlier is the same as moving 23 later, because 3 + 23 = 26. ROT13 is a shift of 13. It is special because 13 + 13 = 26: the same step encrypts and decrypts.
-->

---
minutes: 3
---

# You are the codebreaker

<CodeBreaker />

<!--
Here the cipher text is known, but the key is not. This is cryptanalysis. The method is to try one key after the other until the text makes sense. It is called a brute force attack.

Message 1 has the key 7 and says "meet me after class". Message 2 has the key 11 and says "the exam is easy". Message 3 has the key 5 and says "pizza is in the lab".

A shift cipher has only 25 useful keys, because key 0 changes nothing. A person can try them in a few minutes, and a computer in far less than a second. So a good cipher needs very many possible keys.
-->

---
minutes: 2
---

# Keep the key secret, not the method

<svg viewBox="0 0 860 166" role="img" aria-label="A public method and a secret key together turn plain text into cipher text." text-anchor="middle" fill="#0f172a">
  <defs><marker id="k1" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#0f172a" /></marker></defs>
  <rect x="4" y="30" width="170" height="60" rx="10" fill="#fff" stroke="#0f172a" stroke-width="3" /><text x="89" y="56" style="font-size: 22px; font-weight: 700">attack</text><text x="89" y="81" style="font-size: 18px">plain text</text>
  <path d="M174 60 H292" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#k1)"/>
  <rect x="296" y="14" width="260" height="92" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="426" y="56" style="font-size: 24px; font-weight: 700">Method</text><text x="426" y="81" style="font-size: 18px">public: everybody knows it</text>
  <path d="M426 122 V110" fill="none" stroke="#c2410c" stroke-width="4" />
  <rect x="316" y="116" width="220" height="32" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="426" y="139" style="font-size: 20px; font-weight: 700">secret key: 3</text>
  <path d="M556 60 H682" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#k1)"/>
  <rect x="686" y="30" width="170" height="60" rx="10" fill="#fff" stroke="#0f172a" stroke-width="3" /><text x="771" y="56" style="font-size: 22px; font-weight: 700">xqqxzh</text><text x="771" y="81" style="font-size: 18px">cipher text</text>
</svg>

<div class="cols">
<div class="card blue">

**The method** (algorithm) may be public: experts can test it.

</div>
<div class="card orange">

**The key** must stay secret. All the security lies in the key.

</div>
</div>

<div class="callout">Like a door lock: everybody knows how locks work, but only you have <b>your key</b>.</div>

<!--
This is a basic principle of cryptology: the security of a cipher should lie entirely in the key and not in the algorithm.

The algorithm can be public. This is even better, because experts all over the world can test it. If a secret method becomes known, everything that uses it is unsafe. If a key becomes known, you simply choose a new key.

A door lock works the same way. Everybody can buy the same type of lock and look inside. Without the key, this does not help them.

The principle is named after Auguste Kerckhoffs, who wrote about it in the 19th century.
-->

---
minutes: 1.5
---

# Today, ciphers change bits

<div class="bt"><span>letter A</span><b>0 1 0 0 0 0 0 1</b><i></i><span>secret key</span><b class="k">0 0 0 0 1 1 1 1</b><i>XOR</i><span>cipher</span><b class="o">0 1 0 0 1 1 1 0</b><i>= N</i></div>

- Text, photos and sound are all **bits**, so one cipher works for everything
- **XOR** gives 1 when the two bits are different
- Real ciphers mix the bits many times, with a much longer key

<style>
.bt { display: grid; grid-template-columns: 130px 400px 80px; gap: 8px 16px; align-items: center; margin-bottom: 18px; font-size: 24px; font-weight: 600; }
.bt b { padding: 5px 0; text-align: center; font-family: var(--slidev-font-mono, monospace); border-radius: 8px; background: #e0e7ff; }
.bt .k { background: #f1f5f9; } .bt .o { background: #fed7aa; }
.bt i { font-style: normal; font-weight: 700; }
</style>

<!--
Caesar's cipher works with letters. Modern encryption works with bits, because in a computer everything is stored as bits: text, pictures, sound and programs.

The example uses the ASCII code of the letter A, 01000001. The key is 00001111. XOR compares the bits one by one and gives 1 when they are different. The first four bits stay the same, because the key bits are 0. The last four bits change to the opposite, because the key bits are 1. The result is 01001110, the ASCII code of N.

If you use XOR with the same key again, you get the A back.

This is only one small step. Real ciphers mix and exchange the bits in many rounds, and their keys are 128 or 256 bits long.
-->

---
minutes: 2
---

# One key or two keys?

| | Symmetric | Asymmetric |
| --- | --- | --- |
| **Keys** | **One** key for both jobs | **Two** keys: one public, one private |
| **Encrypt** | with the shared key | with the public key |
| **Decrypt** | with the **same** key | with the private key |
| **Like** | a door with one key | a mailbox: all can drop a letter in, only you can open it |

<div class="callout">Symmetric problem: both people need the key, and <b>no one else</b>! How do they get it?</div>

<style>
.slidev-layout.slidev-layout table { font-size: 22px; }
</style>

<!--
Symmetric encryption uses the same key to encrypt and to decrypt. The shift cipher is an example: with key 3, the sender moves the letters earlier, and with the same key 3, the receiver moves them back.

Asymmetric encryption uses two keys that belong together. Everybody may know the public key and use it to encrypt a message for you. Only your private key can decrypt it. A mailbox is similar: everybody can put a letter in, but only the owner can take it out.

The problem of symmetric encryption is the key itself. Both people must know it, and nobody else. If Alice sends the key to Bob in a message, Eve can read it, too. Part 3 shows a solution.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# Agree on a key in public

The Diffie–Hellman key exchange.

<!--
Part 3 answers the question from the last slide: how can two people get the same secret key, although everybody can listen?
-->

---
minutes: 2
---

# The key distribution problem

<svg viewBox="0 0 860 190" role="img" aria-label="Alice sends the key to Bob over the network. Eve sees the key on its way." text-anchor="middle" fill="#0f172a">
  <defs><marker id="d1" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#0f172a" /></marker></defs>
  <rect x="4" y="24" width="170" height="64" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="89" y="52" style="font-size: 24px; font-weight: 700">Alice</text><text x="89" y="77" style="font-size: 18px">has the key</text>
  <path d="M174 56 H682" fill="none" stroke="#0f172a" stroke-width="5" marker-end="url(#d1)"/>
  <rect x="340" y="30" width="180" height="52" rx="10" fill="#fff" stroke="#0f172a" stroke-width="3" /><text x="430" y="64.4" style="font-size: 24px; font-weight: 700">key: 3</text>
  <rect x="686" y="24" width="170" height="64" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="771" y="52" style="font-size: 24px; font-weight: 700">Bob</text><text x="771" y="77" style="font-size: 18px">needs the key</text>
  <path d="M430 84 V122" fill="none" stroke="#c2410c" stroke-width="5" stroke-dasharray="6 6"/>
  <rect x="300" y="124" width="260" height="60" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="430" y="150" style="font-size: 24px; font-weight: 700">Eve</text><text x="430" y="175" style="font-size: 18px">“Now I have it, too!”</text>
</svg>

- For 2,000 years, ciphers needed a **shared secret key**: Caesar, Vigenère
- So people had to **meet first** or send a person they trusted
- You never met your online shop. How can you share a secret?

<!--
Early encryption always used a shared secret key. The Caesar cipher is one example. The Vigenère cipher is another one: it uses a word as the key, so each letter of the message can move by a different number.

In the drawing, Alice sends the key to Bob over the network. Eve listens and now knows the key. After that, she can read every message.

So the two people had to meet before or send the key with somebody they trusted. On the internet, this does not work. You have never met the people who run an online shop, but your browser needs a secret key with their computer.

This is the key distribution problem: how can two people share a secret key safely if they have never met?
-->

---
minutes: 1.5
---

# 1976: a revolutionary idea

<div class="cols center">
<div>

- **Whitfield Diffie** and **Martin Hellman**, Stanford University
- Paper: *New Directions in Cryptography*
- The start of **public key cryptography**

<div class="callout">Two people can agree on a shared secret over a <b>public</b> channel.</div>

</div>
<div class="ph">
<img src="/diffie-hellman.jpg" alt="Five people sit on a stage. A large screen behind them shows Diffie, with long white hair and a beard" style="height: 290px" />
<p>Diffie (second from left, and on the screen) and Hellman (third), 2008. Photo: <a href="https://commons.wikimedia.org/wiki/File:Cryptographers-2008.jpg" target="_blank">Dan Spisak</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0" target="_blank">CC BY-SA 2.0</a></p>
</div>
</div>

<style>
.ph img { display: block; margin: 0 auto; border-radius: 12px; }
.slidev-layout.slidev-layout .ph p { margin: 6px 0 0; font-size: 18px; line-height: 1.35; color: #475569; }
</style>

<!--
In November 1976, Whitfield Diffie and Martin Hellman of Stanford University published the paper "New Directions in Cryptography". They showed that two people can create a shared secret over a public channel, where everybody can listen. For thousands of years, people had thought that this was impossible.

The paper also introduced the idea of public key cryptography.

The photo shows a discussion of cryptographers in 2008. Diffie is the second person from the left and also on the large screen. Hellman is the third person from the left.
-->

---
minutes: 3
---

# The idea with paint

<KeyExchange mode="paint" />

<!--
The idea works like mixing paint: mixing is easy, but nobody can unmix paint.

Step 1: Alice and Bob agree on yellow. Everybody may know this. Step 2: Alice picks a secret color, red, and Bob picks a secret color, blue. Step 3: each mixes the secret color with yellow. Alice gets orange, and Bob gets green. Step 4: they swap the mixtures. Eve, who listens, sees yellow, orange and green, but not red and blue. Step 5: Alice adds her red to the green. Bob adds his blue to the orange. Both now have yellow, red and blue together: the same brown.

The brown was never sent, so Eve never saw it. It is the shared secret key.
-->

---
minutes: 1.5
---

# The math: mod is the remainder

<div class="cols center">
<div>

- **mod** gives the **remainder** of a division
- 25 mod 23 = **2**, because 25 = 1 × 23 + 2
- A clock does it too: 10 o&rsquo;clock + 5 hours = 3 o&rsquo;clock

<div class="callout">15 mod 12 = 3. After 12, the clock starts again.</div>

</div>
<div>

<svg viewBox="0 0 300 290" role="img" aria-label="A clock. An arrow goes from 10 over 12 to 3." text-anchor="middle" fill="#0f172a">
  <defs><marker id="cl" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#0f172a" /></marker></defs>
  <circle cx="150" cy="145" r="125" fill="#eef2ff" stroke="#3730a3" stroke-width="5" />
  <text x="201" y="65" style="font-size: 26px; font-weight: 700; text-anchor: middle; fill: #0f172a">1</text>
  <text x="239" y="102" style="font-size: 26px; font-weight: 700; text-anchor: middle; fill: #0f172a">2</text>
  <text x="253" y="154" style="font-size: 26px; font-weight: 700; text-anchor: middle; fill: #c2410c">3</text>
  <text x="239" y="205" style="font-size: 26px; font-weight: 700; text-anchor: middle; fill: #0f172a">4</text>
  <text x="202" y="243" style="font-size: 26px; font-weight: 700; text-anchor: middle; fill: #0f172a">5</text>
  <text x="150" y="257" style="font-size: 26px; font-weight: 700; text-anchor: middle; fill: #0f172a">6</text>
  <text x="99" y="243" style="font-size: 26px; font-weight: 700; text-anchor: middle; fill: #0f172a">7</text>
  <text x="61" y="206" style="font-size: 26px; font-weight: 700; text-anchor: middle; fill: #0f172a">8</text>
  <text x="47" y="154" style="font-size: 26px; font-weight: 700; text-anchor: middle; fill: #0f172a">9</text>
  <text x="61" y="103" style="font-size: 26px; font-weight: 700; text-anchor: middle; fill: #c2410c">10</text>
  <text x="98" y="65" style="font-size: 26px; font-weight: 700; text-anchor: middle; fill: #0f172a">11</text>
  <text x="150" y="51" style="font-size: 26px; font-weight: 700; text-anchor: middle; fill: #0f172a">12</text>
  <path d="M88 108 A72 72 0 0 1 218 145" fill="none" stroke="#c2410c" stroke-width="6" marker-end="url(#cl)"/>
  <text x="150" y="170" style="font-size: 24px; font-weight: 600; text-anchor: middle; fill: #0f172a">+ 5 hours</text>
</svg>

</div>
</div>

<style>
.cols svg { height: 300px; margin: 0 auto; display: block; }
</style>

<!--
To do the same with numbers, we need one operation: mod, short for modulo. It gives the remainder of a division. 25 divided by 23 is 1 with remainder 2, so 25 mod 23 is 2. The algorithm of Euclid from an earlier lecture also used the remainder.

A clock works like this. Five hours after 10 o'clock, it is 3 o'clock, not 15 o'clock. After 12, the clock starts again. 15 mod 12 is 3. The arrow in the drawing goes from 10 over 12 to 3.

This is important for secrets: if you only see the 3, you do not know how many times the hand went around. Mod throws information away.
-->

---
minutes: 2
---

# The recipe with numbers

| | Alice | Everybody sees | Bob |
| --- | --- | --- | --- |
| **1** Agree | | **p** and **g** | |
| **2** Secret | picks **a** | | picks **b** |
| **3** Calculate | A = g<sup>a</sup> mod p | | B = g<sup>b</sup> mod p |
| **4** Swap | gets B | **A** and **B** | gets A |
| **5** Key | B<sup>a</sup> mod p | | A<sup>b</sup> mod p |

<div class="callout">Both get the <b>same</b> number, because (g<sup>a</sup>)<sup>b</sup> = (g<sup>b</sup>)<sup>a</sup>. The order does not matter, like with paint.</div>

<style>
.slidev-layout.slidev-layout table { font-size: 22px; }
.slidev-layout sup { font-size: 0.7em; line-height: 0; }
</style>

<!--
The steps are the same as with paint. Alice and Bob agree on two public numbers. p is a prime number, and g is called the generator. They are like the yellow paint.

Alice picks a secret number a, and Bob picks a secret number b. Alice calculates A, which is g to the power of a, mod p. Bob calculates B, which is g to the power of b, mod p. They swap A and B. These are the mixtures, and everybody may see them.

Then Alice calculates B to the power of a, mod p. Bob calculates A to the power of b, mod p. Both get g to the power of a times b, mod p. For example, 2 to the power of 3, and then to the power of 4, is the same as 2 to the power of 4, and then to the power of 3. So both have the same key.

Small letters are secret: a and b. Capital letters are public: A and B.
-->

---
minutes: 4
---

# Try it with small numbers

<KeyExchange mode="numbers" />

<!--
The example uses the public numbers p = 23 and g = 5.

Alice picks the secret a = 6. She calculates 5 to the power of 6, which is 15,625. The remainder after dividing by 23 is 8, so A = 8. Bob picks the secret b = 15. 5 to the power of 15, mod 23, is 19, so B = 19.

They swap: Alice gets 19, and Bob gets 8. Alice calculates 19 to the power of 6, mod 23, which is 2. Bob calculates 8 to the power of 15, mod 23, which is also 2. Both share the same secret key: 2.

Other secret numbers give other keys, but Alice and Bob always get the same number.
-->

---
minutes: 1.5
---

# Practice: calculate A yourself

<div class="cols center">
<div>

Public: **p = 23**, **g = 5**

Alice picks the secret **a = 2**.

What number **A** does she send to Bob?

</div>
<div>

<Quiz
  :options="['A = 2', 'A = 10', 'A = 25']"
  :answer="0"
  explain="5 × 5 = 25, and 25 mod 23 = 2."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is the first one, 2. Alice calculates 5 to the power of 2, which is 25. 25 divided by 23 is 1 with remainder 2, so A = 2.

The number 25 is the result without mod. The number 10 is 5 times 2, but the power means 5 times 5. It is a coincidence that A and a are the same number here.
-->

---
minutes: 3
---

# Now you are Eve: find the secret

<SecretHunt />

<div class="callout">Easy forward, hard backward: the <b>discrete logarithm problem</b>.</div>

<!--
Eve knows p, g and A. She wants to know Alice's secret number a. So she must find the exponent: 5 to the power of what number, mod 23, is 8? The answer is 6. For 19, the answer is 15, and for 6, it is 18.

The results jump around without a simple pattern: 5, 2, 10, 4, 20, 8, 17 and so on. So Eve cannot see if she is close. She has to try.

To calculate forward is easy, even with very large numbers. To go backward is very hard. This is called the discrete logarithm problem. The security comes from this difficult math problem, not from a secret algorithm.

With p = 23, there are only 22 possibilities. In real use, p has 2,048 bits or more, which is a number with more than 600 digits. Then nobody can try all possibilities, and no fast method is known for normal computers.

Source for the size: RFC 7919, whose smallest group has 2,048 bits.
-->

---
minutes: 2
---

# Practice: secret or public?

<SortIt
  :bins="['Secret', 'Public']"
  :items="[
    { text: 'The prime number p = 23', bin: 1, why: 'Both agree on p, and everybody may see it.' },
    { text: 'Alice picks a = 6', bin: 0, why: 'She never sends a to anybody.' },
    { text: 'Alice sends A = 8', bin: 1, why: 'A travels over the network, so Eve sees it.' },
    { text: 'The shared key 2', bin: 0, why: 'Both calculate it. It is never sent.' },
    { text: 'How the algorithm works', bin: 1, why: 'The method may be public. Only the keys are secret.' },
  ]"
/>

<!--
Public are p and g, the numbers A and B, and the algorithm itself. Secret are the numbers a and b, which each person keeps, and the shared key, which both calculate but never send.

This is the principle from Part 2 again: the security lies in the keys and not in the method.
-->

---
minutes: 1
---

# Four ideas you can use

- **Networks** make messages easy to intercept and spoof
- A **cipher** is a public method plus a **secret key**
- **Symmetric** = one shared key, **asymmetric** = two keys
- **Diffie–Hellman** creates a shared key in public, with math that is hard to undo

<div class="callout">Your browser does this too, each time it opens a new secure (https) connection.</div>

<!--
The four ideas follow the lecture. Networks brought new dangers: messages can be read, and senders can be faked. A good cipher has a public method and a secret key. Symmetric encryption uses one key, and asymmetric encryption uses two. The Diffie–Hellman key exchange lets two people create a shared key while everybody listens.

This is used every day. When a browser opens an https page, it normally uses a modern form of Diffie–Hellman to agree on a key with the server. Then it uses fast symmetric encryption for the data. Source: RFC 8446, the standard for TLS 1.3.

Diffie–Hellman alone does not prove who the other person is. Somebody could pretend to be Bob. This is the spoofing problem from Part 1, and it needs more tools.
-->

---
hide: true
minutes: 0
---

# How secret messages connect to CS2023

| In this lecture | CS2023 knowledge unit |
| --- | --- |
| Symmetric and public key cryptography | SEC-Crypto 3 (CS Core) |
| Shift cipher, code books | SEC-Crypto 5 (CS Core) |
| Keep the key secret, not the method | SEC-Crypto 6 (CS Core) |
| Modular arithmetic | SEC-Crypto 2 (CS Core) |
| Diffie–Hellman | SEC-Crypto 10 (KA Core) |

- **Dispositions:** collaborative, meticulous

<p class="small">Numbers are topic numbers. Checked against the CS2023 Body of Knowledge (csed.acm.org). Introductory coverage; not full CS Core or KA Core treatment.</p>

<style>
.slidev-layout.slidev-layout table { font-size: 20px; }
.slidev-layout.slidev-layout .small { font-size: 18px; }
</style>

<!--
How this lecture maps to Computer Science Curricula 2023 (CS2023), checked against the Body of Knowledge published at csed.acm.org.

SEC-Crypto: topic 2 is the mathematics, including modular arithmetic, topic 3 is symmetric key and public key cryptography, topic 5 is classical cryptosystems such as shift ciphers and code books, topic 6 is Kerckhoffs's principle, and topic 10 is public key cryptosystems such as Diffie-Hellman.

Sources of the facts: Suetonius, The Lives of the Caesars; W. Diffie and M. Hellman, "New Directions in Cryptography", IEEE Transactions on Information Theory, November 1976; RFC 7919 and RFC 8446.

The coverage is introductory and does not complete any CS2023 unit.
-->

---
minutes: 0.5
---

# Next time: more computer security

<div class="cols">
<div class="card blue">

### See it as a picture

Choose your own numbers and watch the key exchange: <a href="https://tarasa24.github.io/Diffie-Hellman/" target="_blank">Diffie–Hellman visualization</a>

</div>
<div class="card orange">

### Try this at home

Encrypt a short message with a shift cipher and send it to a classmate, **without the key**. Can your classmate break it?

</div>
</div>

<Credit />

<!--
The next lecture continues with computer security.

The link opens a website that shows the Diffie–Hellman key exchange as a picture. You can change the numbers.

The take-home task practices both sides of cryptology: one person encrypts, and the other person breaks the cipher by trying the 25 keys.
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
