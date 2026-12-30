---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1500 – Public Keys and RSA
info: |
  How can a stranger send you a secret message without a shared key? You will
  encrypt with RSA, make your own small keys, and break keys that were chosen
  badly. You will also see what protects your messages today.
layout: cover
minutes: 0.5
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1500</div>

# Public keys and <span class="hl">RSA</span>

<p class="cover-course">Introduction to Computer Science</p>

<div class="cover-topics">
  <span>Two keys</span>
  <span>Prime numbers</span>
  <span>RSA</span>
  <span>Quantum computers</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
<g fill="none" stroke="#3730a3" stroke-width="14"><circle cx="90" cy="105" r="42" fill="#c7d2fe" /><path d="M132 105 H262 M222 105 V142 M254 105 V136" /></g>
    <g fill="none" stroke="#c2410c" stroke-width="14"><circle cx="90" cy="225" r="42" fill="#fed7aa" /><path d="M132 225 H262 M206 225 V262 M238 225 V256" /></g>
    <g text-anchor="middle" style="font-size: 27px; font-weight: 700"><text x="196" y="84">public</text><text x="196" y="204">private</text></g>
  </svg>
</div>
</div>

<!--
This lecture continues with computer security. The topic is RSA, a famous way to encrypt with two keys.

The drawing shows two keys that belong together. The public key is for everybody. The private key is only for its owner.
-->

---
minutes: 1
---

# Today you will learn to do four things

<div class="card">

- **Compare** symmetric and asymmetric encryption <span class="tag">SEC</span>
- **Encrypt and decrypt** a number with RSA <span class="tag">SEC</span>
- **Create** a small pair of RSA keys <span class="tag">SEC</span>
- **Explain** which keys are weak, and why <span class="tag">SEC</span>

</div>

<!--
The four goals follow the lecture. First, we compare encryption with one key and with two keys. Then we use RSA with small numbers and make our own keys. At the end, we break weak keys and look at the encryption that is used today.

SEC is the CS2023 knowledge area Security.
-->

---
minutes: 2
---

# How can Bob send a secret?

<div class="cols center">
<div>

Bob wants to send a secret message to Alice. They **never met**, and Eve reads everything.

What should Alice send to Bob first?

</div>
<div>

<Quiz
  :options="['A secret key for both of them', 'An open lock that only she can unlock', 'Nothing. It is impossible']"
  :answer="1"
  explain="Everybody may see an open lock. Bob closes it, and only Alice has the key."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is the open lock. Alice sends an open lock to Bob. Eve may look at it, because an open lock contains no secret. Bob puts his message in a box and closes it with the lock. Now nobody can open the box except Alice, because only she has the key.

If Alice sent a secret key, Eve would read it, too. This is the key distribution problem from the last lecture.

The open lock is like a public key, and the key that opens it is like a private key. This is the idea of asymmetric encryption.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# One key or two?

Symmetric and asymmetric encryption both have a job.

<!--
Part 1 compares the two families of encryption. The last lecture introduced them. Now we look at real examples, at the speed, and at how they work together.
-->

---
minutes: 1.5
---

# Your enemy knows the method

<div class="cols">
<div class="card blue">

**The method is public**

RSA was published for everybody. Experts have tested it for more than 40 years.

</div>
<div class="card orange">

**The key is secret**

RSA is still secure, because the private key is very hard to find.

</div>
</div>

<div class="callout"><b>Claude Shannon</b>, 1949: assume that &ldquo;the enemy knows the system being used&rdquo;.</div>

<!--
The last lecture said: keep the key secret, not the method. Claude Shannon, a famous mathematician, wrote the same idea in a short form. We should assume that "the enemy knows the system being used". The quote is from his paper "Communication Theory of Secrecy Systems" from 1949.

The idea is older. Auguste Kerckhoffs wrote about it in 1883.

RSA is a good example. Everybody can read how it works, and experts have tried to break it since the 1970s. With large and well-chosen keys, it is still secure against today's computers. All the security lies in the private key.
-->

---
minutes: 2.5
---

# Two families, two jobs

| | Symmetric | Asymmetric |
| --- | --- | --- |
| **Keys** | the **same** key for both jobs | **different** keys: public and private |
| **Speed** | fast | slower |
| **Examples** | AES, DES (old, no longer safe) | RSA, Diffie–Hellman |
| **Key exchange** | a risk: the key can be stolen | solves this problem |
| **Like** | a house key | a mailbox |

<div class="callout"><b>Best of both:</b> asymmetric to agree on a key, then symmetric for the data.</div>

<style>
.slidev-layout.slidev-layout table { font-size: 22px; }
.slidev-layout sup { font-size: 0.7em; line-height: 0; }
</style>

<!--
Symmetric encryption uses the same key to encrypt and to decrypt. It is like a house key: everybody in the family uses the same one. Asymmetric encryption uses different keys. It is like a mailbox: anyone can drop a letter in, but only the owner can open it.

Symmetric encryption is fast, so it is used for large amounts of data. AES is today's most important example. DES is an older one. Its key is too short for today's computers, and the U.S. standards institute NIST withdrew it in 2005.

Asymmetric encryption is slower, because it calculates with very large numbers. But it solves the key exchange problem. RSA can encrypt. Diffie–Hellman, from the last lecture, does not encrypt a message itself. It only creates a shared key. Both belong to public key cryptography.

In practice, both families work together. When you open a secure web page, asymmetric methods are used to agree on a key. Then a symmetric cipher such as AES encrypts the data.
-->

---
minutes: 2
---

# Practice: one key or two?

<SortIt
  :bins="['Symmetric', 'Asymmetric']"
  :items="[
    { text: 'A house key that the whole family shares', bin: 0, why: 'One key locks and unlocks, like one shared key.' },
    { text: 'A mailbox: all can drop letters in, one person opens it', bin: 1, why: 'Dropping in and opening are different, like a public and a private key.' },
    { text: 'AES encrypts a large video file', bin: 0, why: 'AES is symmetric. It is fast, so it is good for large files.' },
    { text: 'RSA: encrypt with one key, decrypt with another', bin: 1, why: 'Two different keys mean asymmetric.' },
    { text: 'The Caesar cipher with key 3', bin: 0, why: 'The same key 3 is used in both directions.' },
  ]"
/>

<!--
The house key, AES and the Caesar cipher are symmetric: the same key is used in both directions. The mailbox and RSA are asymmetric: one key or action is for everybody, and the other one is only for the owner.
-->

---
minutes: 1.5
---

# RSA works in four steps

<svg viewBox="0 0 860 150" role="img" aria-label="Four steps: make two keys, encrypt with the public key, send the cipher text, decrypt with the private key." text-anchor="middle" fill="#0f172a">
  <defs><marker id="s4" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#0f172a" /></marker></defs>
  <rect x="4" y="20" width="188" height="104" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="98" y="68" style="font-size: 22px; font-weight: 700">1 Make keys</text><text x="98" y="93" style="font-size: 18px">public + private</text>
  <rect x="226" y="20" width="188" height="104" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="320" y="68" style="font-size: 22px; font-weight: 700">2 Encrypt</text><text x="320" y="93" style="font-size: 18px">with the public key</text>
  <rect x="448" y="20" width="188" height="104" rx="10" fill="#f1f5f9" stroke="#475569" stroke-width="3" /><text x="542" y="68" style="font-size: 22px; font-weight: 700">3 Send</text><text x="542" y="93" style="font-size: 18px">cipher text</text>
  <rect x="670" y="20" width="188" height="104" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="764" y="68" style="font-size: 22px; font-weight: 700">4 Decrypt</text><text x="764" y="93" style="font-size: 18px">with the private key</text>
  <path d="M192 72 H222" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#s4)"/>
  <path d="M414 72 H444" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#s4)"/>
  <path d="M636 72 H666" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#s4)"/>
</svg>

- **Alice** makes both keys and shares only the public one
- **Bob** encrypts with Alice&rsquo;s **public** key
- **Eve** sees only the cipher text
- **Alice** decrypts with her **private** key

<!--
The drawing shows the four steps of RSA from left to right.

Step 1: Alice makes two keys that belong together. She shares the public key and keeps the private key. Step 2: Bob encrypts his message with Alice's public key. Step 3: he sends the cipher text. Eve can see it, but she cannot read it. Step 4: Alice decrypts it with her private key.

Bob does not need any secret of his own. Even Bob cannot decrypt the cipher text after he has encrypted the message. Only Alice can.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# How RSA works

Prime numbers, a remainder, and two keys.

<!--
Part 2 shows how RSA works with small numbers. It needs only multiplication and the remainder, mod.
-->

---
minutes: 1.5
---

# 1977: three people and one idea

<div class="cols center">
<div>

- **R**ivest, **S**hamir and **A**dleman, researchers at MIT
- The first practical **public key encryption** system
- Still used for secure websites, digital signatures and email

</div>
<div class="ph">
<img src="/rsa-inventors.jpg" alt="Three people with microphones on a stage. The screen lists Ron Rivest, Adi Shamir and Len Adleman" style="height: 300px" />
<p>An event with the RSA inventors at the CRYPTO 2017 conference. Photo: <a href="https://commons.wikimedia.org/wiki/File:2017-08-Ron_Rivest_Adi_Shamir_and_Len_Adleman_on_CRYPTO_2017_in_UCSB.jpg" target="_blank">M. B., Jr.</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank">CC BY-SA 3.0</a></p>
</div>
</div>

<style>
.ph img { display: block; margin: 0 auto; border-radius: 12px; }
.slidev-layout.slidev-layout .ph p { margin: 6px 0 0; font-size: 18px; line-height: 1.35; color: #475569; }
</style>

<!--
RSA is named after Ron Rivest, Adi Shamir and Leonard Adleman. They worked at MIT, the Massachusetts Institute of Technology, and first published the method in 1977. Their famous paper, "A Method for Obtaining Digital Signatures and Public-Key Cryptosystems", appeared in 1978.

In 1976, Diffie and Hellman had described the idea of public keys. RSA was the first practical system that could really encrypt messages this way.

RSA is still in use, for example for the certificates of websites, for digital signatures and for encrypted email.

The photo shows an event with the inventors at a conference in 2017, 40 years later.
-->

---
minutes: 2
---

# What each key can do

<div class="cols">
<div class="card blue">

### Public key: (e, n)

Shared with **anyone**

- **Encrypt** a message for the owner
- **Check** the owner&rsquo;s signature

</div>
<div class="card orange">

### Private key: d

Known only to the **owner**

- **Decrypt** a message
- **Sign** a document

</div>
</div>

<div class="callout">Everybody knows <b>e</b> and <b>n</b>. But to find <b>d</b>, you need the secret primes in <b style="white-space: nowrap">n = p × q</b>.</div>

<!--
The public key has two numbers, e and n. Everybody may know it. It encrypts messages for the owner, and it checks the owner's signatures.

The private key is the number d. Only the owner knows it. It decrypts messages and signs documents. The letters are easy to remember: e for encrypt, d for decrypt.

n is the product of two prime numbers, p and q. A prime number can be divided only by 1 and by itself, for example 2, 3, 5, 7 and 11. The primes p and q must stay secret. Who knows them can calculate d. Who knows only e and n cannot easily find d, because it is hard to find p and q again.
-->

---
minutes: 3
---

# Easy one way, hard to go back

<FactorLab />

<!--
Multiplying two primes is easy. Going back, from n to the two primes, is hard. This is called factoring, and it protects RSA.

The activity tries one prime number after the other. A gray box with "no" means that the prime does not divide n. For n = 21, the second try finds 3 times 7. 91 is 7 times 13, found at the fourth try. 323 is 17 times 19 and needs 7 tries. 2021 is 43 times 47 and needs 14 tries.

The bigger the primes, the more tries are needed. A real n has at least 2,048 bits, which is 617 digits. Mathematicians know better methods than trying every prime, but even those cannot factor such a large number with today's computers. In 2019, researchers factored a number with 240 digits. That needed a very large amount of computer time.
-->

---
minutes: 1
---

# Remember mod? Like a clock

<svg viewBox="0 0 640 200" role="img" aria-label="A clock at 10 plus 4 hours is a clock at 2." text-anchor="middle" fill="#0f172a">
  <circle cx="110" cy="90" r="72" fill="#eef2ff" stroke="#3730a3" stroke-width="5" /><path d="M110 32 L110 24" fill="none" stroke="#475569" stroke-width="4" /><path d="M139 40 L143 33" fill="none" stroke="#475569" stroke-width="4" /><path d="M160 61 L167 57" fill="none" stroke="#475569" stroke-width="4" /><path d="M168 90 L176 90" fill="none" stroke="#475569" stroke-width="4" /><path d="M160 119 L167 123" fill="none" stroke="#475569" stroke-width="4" /><path d="M139 140 L143 147" fill="none" stroke="#475569" stroke-width="4" /><path d="M110 148 L110 156" fill="none" stroke="#475569" stroke-width="4" /><path d="M81 140 L77 147" fill="none" stroke="#475569" stroke-width="4" /><path d="M60 119 L53 123" fill="none" stroke="#475569" stroke-width="4" /><path d="M52 90 L44 90" fill="none" stroke="#475569" stroke-width="4" /><path d="M60 61 L53 57" fill="none" stroke="#475569" stroke-width="4" /><path d="M81 40 L77 33" fill="none" stroke="#475569" stroke-width="4" /><path d="M110 90 V38" fill="none" stroke="#0f172a" stroke-width="5" /><path d="M110 90 L79 72" fill="none" stroke="#c2410c" stroke-width="8" /><text x="110" y="192" style="font-size: 22px; font-weight: 700; text-anchor: middle; fill: #0f172a">10 o&rsquo;clock</text>
  <text x="320" y="102" style="font-size: 30px; font-weight: 700; text-anchor: middle; fill: #0f172a">+ 4 hours =</text>
  <circle cx="530" cy="90" r="72" fill="#eef2ff" stroke="#3730a3" stroke-width="5" /><path d="M530 32 L530 24" fill="none" stroke="#475569" stroke-width="4" /><path d="M559 40 L563 33" fill="none" stroke="#475569" stroke-width="4" /><path d="M580 61 L587 57" fill="none" stroke="#475569" stroke-width="4" /><path d="M588 90 L596 90" fill="none" stroke="#475569" stroke-width="4" /><path d="M580 119 L587 123" fill="none" stroke="#475569" stroke-width="4" /><path d="M559 140 L563 147" fill="none" stroke="#475569" stroke-width="4" /><path d="M530 148 L530 156" fill="none" stroke="#475569" stroke-width="4" /><path d="M501 140 L497 147" fill="none" stroke="#475569" stroke-width="4" /><path d="M480 119 L473 123" fill="none" stroke="#475569" stroke-width="4" /><path d="M472 90 L464 90" fill="none" stroke="#475569" stroke-width="4" /><path d="M480 61 L473 57" fill="none" stroke="#475569" stroke-width="4" /><path d="M501 40 L497 33" fill="none" stroke="#475569" stroke-width="4" /><path d="M530 90 V38" fill="none" stroke="#0f172a" stroke-width="5" /><path d="M530 90 L561 72" fill="none" stroke="#c2410c" stroke-width="8" /><text x="530" y="192" style="font-size: 22px; font-weight: 700; text-anchor: middle; fill: #0f172a">2 o&rsquo;clock</text>
</svg>

- Numbers **start again** after the modulus. A clock works with **mod 12**
- (10 + 4) mod 12 = 14 mod 12 = **2**

<style>
.slidev-layout svg { height: 225px; display: block; margin: 0 auto 10px; }
</style>

<!--
RSA uses mod, which the last lecture introduced. Mod gives the remainder of a division, and the numbers start again after a certain value. This value is called the modulus.

A clock works with mod 12. The left clock shows 10 o'clock. Four hours later, the right clock shows 2 o'clock, not 14 o'clock. 14 divided by 12 is 1 with remainder 2.

In RSA, the modulus is n. All results are between 0 and n minus 1.
-->

---
minutes: 4
---

# Send a secret number with RSA

<RsaLab />

<!--
Alice's public key is (5, 91), and her private key is 29. Bob wants to send the message 18.

Bob calculates 18 to the power of 5, mod 91. The result is 44. This is the cipher text c. Everybody may see the 44. Alice calculates 44 to the power of 29, mod 91, and gets 18 again.

In letters: c = m to the power of e, mod n. And m = c to the power of d, mod n.

By hand, it is easy to use small steps and take the remainder each time. 18 times 18 is 324, and 324 mod 91 is 51. 51 times 51 is 2,601, and 2,601 mod 91 is 53. This is 18 to the power of 4. One more time 18: 53 times 18 is 954, and 954 mod 91 is 44.

The message can be changed. It must be smaller than n, so here from 2 to 90. A few messages, such as 14, stay the same after encryption. This happens because the numbers are so small.

A computer stores a text as numbers, so RSA can encrypt it. Real systems also add random data to each message before they encrypt it. Without this, Eve could simply encrypt all likely messages with the public key and compare the results.
-->

---
minutes: 2.5
---

# Where do e, n and d come from?

| Step | Example |
| --- | --- |
| **1** Choose two primes | p = 7, q = 13 |
| **2** Multiply them | n = 7 × 13 = **91** |
| **3** Calculate the totient | φ(n) = (7 – 1) × (13 – 1) = **72** |
| **4** Pick e: no common divisor with 72 | e = **5** |
| **5** Find d so that e × d mod 72 = 1 | 5 × 29 = 145 = 2 × 72 + 1, so d = **29** |

<div class="callout"><b>Public:</b> (5, 91) &emsp; <b>Private:</b> 29 &emsp; Also secret: 7, 13 and 72</div>

<style>
.slidev-layout.slidev-layout table { font-size: 22px; }
.slidev-layout sup { font-size: 0.7em; line-height: 0; }
</style>

<!--
The table shows how Alice makes her keys.

Step 1: she chooses two prime numbers, 7 and 13. Step 2: she multiplies them and gets n = 91. Step 3: she subtracts 1 from each prime and multiplies the results: 6 times 12 is 72. This number is called the totient of n. It is written with the Greek letter phi.

Step 4: she picks a number e that has no common divisor with 72, except 1. Two such numbers are called coprime. 5 is possible, but 6 is not, because 6 divides 72. There are many possible choices.

Step 5: she looks for d. The product of e and d must have the remainder 1 when it is divided by 72. 5 times 29 is 145, and 145 is 2 times 72 plus 1. So d is 29. For large numbers, a computer finds d quickly with an extended form of Euclid's algorithm.

Now the secret is clear. Who knows 7 and 13 can calculate 72 and then 29. Eve knows only 91 and 5. With such a small number she can find 7 and 13, but with 617 digits she cannot.
-->

---
minutes: 4
---

# Make your own RSA keys

<KeyMaker />

<!--
The activity follows the same five steps with other numbers. The primes p and q and the number e can be chosen.

With 7, 13 and 5, the result is the example from the last slide: n is 91, the totient is 72, and d is 29. With 11 and 17, n is 187 and the totient is 160. With e = 7, d is 23, because 7 times 23 is 161, and that is 160 plus 1.

The list for e shows only numbers that have no common divisor with the totient. It also leaves out a few choices that do not work well with such small primes. The last step encrypts a small number, usually 10, and decrypts it again. If the same number comes back, the keys work.

In real life, a program chooses the primes at random, and they have more than 300 digits each.
-->

---
minutes: 2
---

# Practice: find d

<div class="cols center">
<div>

p = 3 and q = 11, so n = 33.

φ(n) = 2 × 10 = **20**, and e = **3**.

Which d is correct? Remember: e × d mod 20 must be **1**.

</div>
<div>

<Quiz
  :options="['d = 5', 'd = 17', 'd = 7']"
  :answer="2"
  explain="3 × 7 = 21, and 21 mod 20 = 1."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is 7. 3 times 7 is 21, and 21 mod 20 is 1.

3 times 5 is 15, and 15 mod 20 is 15, so 5 is wrong. 3 times 17 is 51, and 51 mod 20 is 11, so 17 is wrong, too.

The public key is (3, 33), and the private key is 7.
-->

---
minutes: 1.5
---

# Turn it around: sign a document

<svg viewBox="0 0 860 130" role="img" aria-label="Alice signs a document with her private key. Everybody can check the signature with her public key." text-anchor="middle" fill="#0f172a">
  <defs><marker id="sg" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#0f172a" /></marker></defs>
  <rect x="4" y="24" width="190" height="76" rx="10" fill="#fff" stroke="#0f172a" stroke-width="3" /><text x="99" y="58" style="font-size: 22px; font-weight: 700">Document</text><text x="99" y="83" style="font-size: 18px">from Alice</text>
  <rect x="262" y="24" width="250" height="76" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="387" y="58" style="font-size: 22px; font-weight: 700">Sign</text><text x="387" y="83" style="font-size: 18px">Alice&rsquo;s private key</text>
  <rect x="580" y="24" width="276" height="76" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="718" y="58" style="font-size: 22px; font-weight: 700">Check</text><text x="718" y="83" style="font-size: 18px">Alice&rsquo;s public key</text>
  <path d="M194 62 H258" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#sg)"/>
  <path d="M512 62 H576" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#sg)"/>
</svg>

- **Only Alice** can sign, because only she has the private key
- **Everybody** can check, because the public key is public
- If somebody changes the document, the check **fails**

<div class="callout">Encryption hides a message. A <b>digital signature</b> shows who wrote it.</div>

<!--
The two keys also work in the other direction. Alice uses her private key to sign a document. Everybody else uses her public key to check the signature.

Only Alice can create the signature, because only she knows the private key. If the check is successful, the document really comes from the owner of the key, and nobody has changed it. If one letter of the document changes, the check fails.

A signature does not hide the document. Everybody can still read it. It helps against spoofing, the danger that somebody pretends to be Alice.

Examples are app and software updates: your device checks the signature of the maker before it installs them. Websites also use signatures to prove who they are.
-->

---
minutes: 2
---

# Practice: which key do you need?

<SortIt
  :bins="['Public key', 'Private key']"
  :items="[
    { text: 'Bob encrypts a message for Alice', bin: 0, why: 'Bob uses the public key of Alice. He does not know her private key.' },
    { text: 'Alice reads the message from Bob', bin: 1, why: 'Only the private key of Alice can decrypt it.' },
    { text: 'Alice signs a contract', bin: 1, why: 'Only the owner can sign, so she needs her private key.' },
    { text: 'Bob checks the signature of Alice', bin: 0, why: 'Everybody can check with the public key.' },
    { text: 'Alice puts this key on her website', bin: 0, why: 'The public key is made for sharing.' },
  ]"
/>

<!--
The public key encrypts a message for Alice, checks her signature, and may be on her website. The private key decrypts messages for Alice and signs her documents. It must never be shared.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# Weak keys and the future

A good method needs good keys, and new computers need new math.

<!--
Part 3 shows how RSA can fail when the keys are chosen badly. Then it looks at the encryption that is used today, and at the next generation.
-->

---
minutes: 2
---

# Three bad choices that break RSA

| Bad choice | Example | Why it is weak |
| --- | --- | --- |
| **n is very small** | n = 21 | a few tries find 3 × 7 |
| **p and q are the same** | n = 169 = 13<sup>2</sup> | the square root of n is p |
| **p and q are too close** | n = 8051 = 83 × 97 | Fermat&rsquo;s method finds them fast |

<div class="callout">The method is still good. The <b>key</b> was bad! Let a tested program make your keys.</div>

<style>
.slidev-layout.slidev-layout table { font-size: 22px; }
.slidev-layout sup { font-size: 0.7em; line-height: 0; }
</style>

<!--
RSA is only secure if the primes are chosen well. The table shows three mistakes.

First: n is very small. 21 is 3 times 7. Trying a few primes is enough. This method is called trial division.

Second: p and q are the same number. Then n is p squared, and a calculator finds p with the square root. The square root of 169 is 13.

Third: p and q are too close to each other. Then a method by Pierre de Fermat, a French mathematician from the 17th century, finds them quickly. The next slide shows it.

These mistakes do not mean that RSA is bad. They mean that keys must be large and random. Programmers should use well-tested libraries for this and not write their own.
-->

---
minutes: 3.5
---

# Break a key with close primes

<p class="fm">n = a<sup>2</sup> – b<sup>2</sup> = (a + b) × (a – b)</p>

<FermatLab />

<style>
.slidev-layout.slidev-layout .fm { margin: 0 0 10px; font-size: 25px; font-weight: 700; text-align: center; }
.fm sup { font-size: 0.7em; line-height: 0; }
</style>

<!--
Fermat's idea: write n as a difference of two squares, a squared minus b squared. This is the same as a plus b, times a minus b. So we have two factors of n.

How do we find a? We start with the first whole number above the square root of n. We calculate a squared minus n. If the result is a square number, it is b squared, and we are finished. If not, we make a bigger by 1.

For n = 8051, the square root is about 89.7, so we start with a = 90. 90 squared is 8,100, and 8,100 minus 8,051 is 49. This is 7 squared, so b is 7. The factors are 97 and 83, found with one try!

5141 is 53 times 97. These primes are farther apart, and it takes 4 tries. 4811 is 17 times 283. These primes are very far apart, and it takes 81 tries.

If p and q are close, then b is small, and a is near the square root of n. That is why the search ends so quickly.
-->

---
minutes: 2
---

# Today: small keys, same security

<svg viewBox="0 0 860 120" role="img" aria-label="Key lengths for the same security: RSA 3072 bits, ECC 256 bits." text-anchor="middle" fill="#0f172a">
  <text x="4" y="42" style="font-size: 24px; font-weight: 700; text-anchor: start; fill: #0f172a">RSA</text>
  <rect x="80" y="16" width="600" height="38" rx="6" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" />
  <text x="696" y="43" style="font-size: 22px; font-weight: 700; text-anchor: start; fill: #0f172a">3,072 bits</text>
  <text x="4" y="98" style="font-size: 24px; font-weight: 700; text-anchor: start; fill: #0f172a">ECC</text>
  <rect x="80" y="72" width="50" height="38" rx="6" fill="#fed7aa" stroke="#c2410c" stroke-width="3" />
  <text x="146" y="99" style="font-size: 22px; font-weight: 700; text-anchor: start; fill: #0f172a">256 bits</text>
</svg>

- **ECC** = Elliptic Curve Cryptography: other math, much **shorter keys**
- **Faster** for signing, so servers and phones save work
- Used by many **HTTPS** websites, **WhatsApp** and **Bitcoin** wallets

<p class="small">Key lengths: <a href="https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-57pt1r5.pdf" target="_blank">NIST SP 800-57, 2020</a>. Both match a 128-bit symmetric key.</p>

<!--
RSA keys must be long, and long keys need more time and storage. Today, many systems use ECC, Elliptic Curve Cryptography. It is also a public key method, but it uses the points of a special curve instead of prime factors.

The bars compare key lengths with the same security. RSA needs 3,072 bits, and ECC needs only 256 bits. Both are about as strong as a symmetric key with 128 bits. The numbers come from NIST, the U.S. standards institute.

ECC is much faster when it creates a signature. This is important for a server that must sign for thousands of visitors. How much faster depends on the computer and the software. A small test for this lecture, with the program OpenSSL, 256-bit ECC and 3,072-bit RSA, created about 77 times more signatures per second with ECC. Checking a signature was faster with RSA, so RSA has an advantage there.

HTTPS connections with the current standard TLS 1.3 usually agree on a key with elliptic curves. WhatsApp uses a curve called Curve25519, and Bitcoin wallets use a curve called secp256k1.
-->

---
minutes: 2
---

# Tomorrow: quantum computers

<div class="cols">
<div class="card orange">

### The danger

A large **quantum computer** could solve the math behind **RSA and ECC**. None exists yet, but attackers can store data **now** and decrypt it **later**.

</div>
<div class="card blue">

### The new standards (2024)

- **ML-KEM:** agree on a key
- **ML-DSA:** digital signatures
- **SLH-DSA:** signatures, as a backup

</div>
</div>

<div class="callout">Would you mind if today&rsquo;s messages became public in <b>20 years</b>? What about medical data?</div>

<p class="small">Source: <a href="https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards" target="_blank">NIST, August 2024</a></p>

<!--
A quantum computer works in a different way from a normal computer. A large and reliable one could quickly solve the math problems behind RSA, Diffie–Hellman and ECC. No quantum computer is powerful enough for this today, and nobody knows exactly when one will be.

The danger already exists. Attackers can collect encrypted data today and decrypt it when such a computer is available. This is called "harvest now, decrypt later". It is a problem for data that must stay secret for many years, such as medical data. This is also an ethical question: who is responsible for protecting data for such a long time?

In August 2024, NIST published three new standards. They run on normal computers, but they use math that should also resist quantum computers. ML-KEM, the Module-Lattice-Based Key-Encapsulation Mechanism, lets two people agree on a secret key. ML-DSA, the Module-Lattice-Based Digital Signature Algorithm, creates digital signatures. SLH-DSA, the Stateless Hash-Based Digital Signature Algorithm, also creates signatures. It uses a different kind of math and is a backup if ML-DSA is broken.

Symmetric encryption such as AES is much less affected by quantum computers.
-->

---
minutes: 1
---

# Four ideas about public keys

<div class="card">

- **Two keys:** the public key encrypts and checks, the private key decrypts and signs
- **RSA** is safe because **factoring** a large n is hard
- **Weak keys** break even a good method
- **ECC** is common today, and **quantum-safe** methods come next

</div>

<!--
The four ideas follow the lecture. Asymmetric encryption uses two keys. RSA is easy to calculate in one direction, but going back needs the prime factors of n. The keys must be large and random, because small or close primes are easy to find. ECC gives the same security with shorter keys, and the new standards prepare for quantum computers.
-->

---
hide: true
minutes: 0
---

# How public keys connect to CS2023

| In this lecture | CS2023 knowledge unit |
| --- | --- |
| Modular arithmetic, prime numbers | SEC-Crypto 2 (CS Core) |
| Symmetric and public key cryptography | SEC-Crypto 3 (CS Core) |
| The enemy knows the method; tested libraries | SEC-Crypto 6 (CS Core) |
| Factoring and elliptic curves | SEC-Crypto 8 (KA Core) |
| RSA and digital signatures | SEC-Crypto 10, 11 (KA Core) |
| Quantum-safe standards | SEC-Crypto 14 (KA Core) |

- **Dispositions:** collaborative, meticulous

<p class="small">Numbers are topic numbers. Checked against the CS2023 Body of Knowledge (csed.acm.org). Introductory coverage; not full CS Core or KA Core treatment.</p>

<style>
.slidev-layout.slidev-layout table { font-size: 20px; }
.slidev-layout.slidev-layout .small { font-size: 18px; }
</style>

<!--
How this lecture maps to Computer Science Curricula 2023 (CS2023), checked against the Body of Knowledge published at csed.acm.org.

SEC-Crypto: topic 2 is the mathematics, including modular arithmetic and number theory, topic 3 is symmetric key and public key cryptography, topic 6 is Kerckhoffs's principle and the use of vetted libraries, topic 8 is primality, factoring and elliptic curves, topic 10 is Diffie-Hellman and RSA, topic 11 includes digital signatures, and topic 14 is post-quantum cryptography.

Sources of the facts: R. Rivest, A. Shamir and L. Adleman, "A Method for Obtaining Digital Signatures and Public-Key Cryptosystems", 1978; C. Shannon, "Communication Theory of Secrecy Systems", 1949; NIST SP 800-57 Part 1 Revision 5 (key lengths); NIST, August 2024 (FIPS 203, 204 and 205); NIST IR 8547 (quantum computers); NIST FIPS 46-3 (DES, withdrawn 2005); F. Boudot and others, IACR ePrint 2020/697 (240-digit factoring record); RFC 8446 (TLS 1.3); the WhatsApp Security Whitepaper; the Bitcoin developer guide.

The coverage is introductory and does not complete any CS2023 unit.
-->

---
minutes: 0.5
---

# Next time: security continues

<div class="cols">
<div class="card blue">

### Try this at home

Use p = 5 and q = 11 with e = 3.

Find **n**, **φ(n)** and **d**. Then encrypt the message **2** and decrypt it again.

</div>
<div class="card orange">

### Think about it

Find one app on your phone that says **end-to-end encrypted**. Who can read your messages, and who cannot?

</div>
</div>

<Credit />

<!--
The next lecture continues with computer security.

The solution of the exercise: n is 55, and the totient is 4 times 10, which is 40. d is 27, because 3 times 27 is 81, and 81 is 2 times 40 plus 1. The message 2 becomes 2 to the power of 3, which is 8. And 8 to the power of 27, mod 55, is 2 again.

End-to-end encrypted means that only the sender and the receiver have the keys. The company that runs the app can carry the messages, but it cannot read them.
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
