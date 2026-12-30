---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1500 – Viruses, Worms and Trojan Horses
info: |
  Some programs copy themselves, and some only pretend to be friendly. You will
  watch a worm spread, see how input that is too long can take over a server,
  and find out why even clean source code can hide a trap.
layout: cover
minutes: 0.5
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1500</div>

# Viruses, worms and <span class="hl">Trojan horses</span>

<p class="cover-course">Introduction to Computer Science</p>

<div class="cover-topics">
  <span>Malware</span>
  <span>Case studies</span>
  <span>Buffer overflow</span>
  <span>Trust</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
<g stroke="#3730a3" stroke-width="6" fill="#c7d2fe"><rect x="20" y="60" width="110" height="78" rx="8" /><rect x="190" y="60" width="110" height="78" rx="8" /><rect x="105" y="200" width="110" height="78" rx="8" fill="#fed7aa" stroke="#c2410c" /></g>
    <g fill="none" stroke="#c2410c" stroke-width="6" stroke-dasharray="10 8"><path d="M140 194 L90 146" /><path d="M180 194 L230 146" /></g>
    <g text-anchor="middle" style="font-size: 40px; font-weight: 700" fill="#0f172a"><text x="75" y="113">?</text><text x="245" y="113">?</text><text x="160" y="253">!</text></g>
  </svg>
</div>
</div>

<!--
This lecture is about malware: programs that are made to do harm. The word is short for malicious software.

The drawing shows three computers. The orange one at the bottom is infected and tries to reach the two others.
-->

---
minutes: 1
---

# Today you will learn to do four things

<div class="card">

- **Compare** viruses, worms and Trojan horses <span class="tag">SEC</span>
- **Explain** how four famous attacks worked <span class="tag">SEC</span>
- **Trace** a buffer overflow step by step <span class="tag">SEC</span>
- **Judge** which software you can trust <span class="tag">SEP</span>

</div>

<!--
The four goals follow the lecture. First, we compare three kinds of malware. Then we look at four famous cases from history. One of them shows that even clean source code is not proof that a program is safe.

SEC is the CS2023 knowledge area Security. SEP is Society, Ethics, and the Profession.
-->

---
minutes: 2
---

# Would you open this email?

<div class="cols center">
<div>

It is May 2000. A **friend** sends you this:

<div class="card">

**Subject:** ILOVEYOU

kindly check the attached LOVELETTER coming from me.

**Attached:** LOVE-LETTER-FOR-YOU.TXT.vbs

</div>

</div>
<div>

<Quiz
  :options="['Yes, I know this friend', 'Yes, it is only a text file', 'No, something is wrong']"
  :answer="2"
  explain="It is a program, and your friend does not know that it was sent."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The safe answer is no. This is a real email from May 2000. Tens of millions of computers were infected, because so many people opened the attached file.

The sender is a real friend, but the friend did not write the email. A program on the friend's computer sent it.

The file is not a text file. The real file type is the last part of the name: vbs. This stands for VBScript, a programming language. So the attached file is a program. Windows often hid this last part, so people saw only LOVE-LETTER-FOR-YOU.TXT.

Part 2 shows what this program did.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# Three kinds of malware

They differ in one point: how do they get to you?

<!--
Part 1 explains three kinds of malware: viruses, worms and Trojan horses.
-->

---
minutes: 1.5
---

# A virus needs a host

<svg viewBox="0 0 860 96" role="img" aria-label="A virus attaches to a file. A person opens the file. The virus copies itself to other files." text-anchor="middle" fill="#0f172a">
  <defs><marker id="v1" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#0f172a" /></marker></defs>
  <rect x="4" y="14" width="190" height="68" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="99" y="44" style="font-size: 22px; font-weight: 700">Virus</text><text x="99" y="69" style="font-size: 18px">a piece of code</text>
  <rect x="238" y="14" width="176" height="68" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="326" y="44" style="font-size: 22px; font-weight: 700">Host file</text><text x="326" y="69" style="font-size: 18px">program or text</text>
  <rect x="458" y="14" width="176" height="68" rx="10" fill="#fff" stroke="#0f172a" stroke-width="3" /><text x="546" y="44" style="font-size: 22px; font-weight: 700">A person</text><text x="546" y="69" style="font-size: 18px">opens the file</text>
  <rect x="678" y="14" width="178" height="68" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="767" y="44" style="font-size: 22px; font-weight: 700">Copies</text><text x="767" y="69" style="font-size: 18px">in more files</text>
  <path d="M194 48 H234" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#v1)"/>
  <path d="M414 48 H454" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#v1)"/>
  <path d="M634 48 H674" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#v1)"/>
</svg>

- A **virus** can copy itself, but only when its **host** runs
- It spreads by email attachments, shared drives and USB sticks
- It often needs a **person**, for example to open a file
- Some destroy or steal data. Some are only a joke, but still waste resources

<style>
.slidev-layout svg { width: 100%; margin: 4px 0 18px; }
</style>

<!--
A computer virus is a program that can copy itself when it runs. It cannot run or spread alone. It needs a host, which is another program or file. A biological virus is similar: it needs the cells of a living body.

The drawing shows the steps. The virus attaches itself to a file. A person opens the file, and the virus runs. It uses the permissions of the user and copies itself into more files.

Viruses travel with email attachments, shared drives and USB sticks. Often, a person must do something, such as opening a file.

Some viruses destroy or steal data. Others only show a funny message. But even these use memory and time of the computer, and they can cause problems.
-->

---
minutes: 1.5
---

# A worm travels alone

<svg viewBox="0 0 860 96" role="img" aria-label="A worm goes from computer to computer without people." text-anchor="middle" fill="#0f172a">
  <defs><marker id="v2" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#0f172a" /></marker></defs>
  <rect x="4" y="14" width="176" height="68" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="92" y="44" style="font-size: 22px; font-weight: 700">Computer 1</text><text x="92" y="69" style="font-size: 18px">infected</text>
  <rect x="232" y="14" width="176" height="68" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="320" y="44" style="font-size: 22px; font-weight: 700">Computer 2</text><text x="320" y="69" style="font-size: 18px">infected</text>
  <rect x="460" y="14" width="176" height="68" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="548" y="44" style="font-size: 22px; font-weight: 700">Computer 3</text><text x="548" y="69" style="font-size: 18px">infected</text>
  <rect x="680" y="14" width="176" height="68" rx="10" fill="#fff" stroke="#0f172a" stroke-width="3" /><text x="768" y="44" style="font-size: 22px; font-weight: 700">Computer 4</text><text x="768" y="69" style="font-size: 18px">next!</text>
  <path d="M180 48 H228" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#v2)"/>
  <path d="M408 48 H456" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#v2)"/>
  <path d="M636 48 H676" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#v2)"/>
</svg>

- A **worm** is a complete program. It needs **no host file**
- It spreads over the network by itself, **without any click**
- It uses mistakes in operating systems and network programs
- So it can be **very** fast

<div class="callout">The border is not sharp: modern malware often does <b>both</b>.</div>

<style>
.slidev-layout svg { width: 100%; margin: 4px 0 18px; }
</style>

<!--
A worm is similar to a virus, because it also copies itself. But it is a complete program and does not need a host file.

A worm does not need people, either. It looks for other computers in the network and uses a mistake in their software to get in. Then it starts there and looks for the next computer. The drawing shows this chain.

Because nobody has to click, a worm can spread very quickly.

The border between virus and worm is not always clear. The program behind the ILOVEYOU email is a good example. It needed a click, but then it sent itself to everybody in the address book. Some people call it a virus, others a worm.
-->

---
minutes: 3.5
---

# Watch it spread

<WormSpread />

<!--
The picture shows 40 computers. One is infected at the start.

With the button Virus, nothing happens until somebody clicks. A click on an infected computer means that its user opens the infected file. The virus then reaches two more computers. A dashed frame shows a computer whose file was already opened. It takes 20 clicks to reach all computers.

With the button Worm, each infected computer finds a new one every minute. The numbers are 1, 2, 4, 8, 16, 32 and then all 40. This takes only 6 minutes, without any click. This kind of growth, in which the number doubles again and again, is called exponential growth.

With the button "Most computers are updated", 30 of the 40 computers have the newest software. The mistake that the malware uses is corrected there. Now only 10 computers can be infected.

This is a simplified model. Real malware does not hit every computer it tries.
-->

---
minutes: 2
---

# A Trojan horse is a false gift

<div class="cols wide-left center">
<div>

- **The old story:** soldiers hid in a wooden horse, and Troy pulled it into the city
- **In computing:** it looks useful, but has a hidden, harmful part. **You** install it!

<div class="card orange">

**Example:** you download the VLC Media Player from the first link. It works, but it is a **changed copy** with malware inside.

</div>

</div>
<div class="ph">
<img src="/trojan-horse.jpg" alt="A large dark wooden horse statue on a square by the sea" style="height: 330px" />
<p>Trojan horse from the film &ldquo;Troy&rdquo;, Çanakkale, Türkiye. Photo: <a href="https://commons.wikimedia.org/wiki/File:%C3%87anakkale,_Turkey_-_Trojan_Horse,_March_2022.jpg" target="_blank">Sharon Hahn Darlin</a>, <a href="https://creativecommons.org/licenses/by/2.0" target="_blank">CC BY 2.0</a></p>
</div>
</div>

<style>
.ph img { display: block; margin: 0 auto; border-radius: 12px; }
.slidev-layout.slidev-layout .ph p { margin: 6px 0 0; font-size: 18px; line-height: 1.35; color: #475569; }
</style>

<!--
The name comes from an old Greek story. The Greeks could not get into the city of Troy. So they built a large wooden horse, hid soldiers inside and pretended to leave. The people of Troy took the horse into their city as a gift. At night, the soldiers came out and opened the gates.

In computing, a Trojan horse is a program that people trust, but it has a hidden harmful part. It does not need to copy itself. The users install it themselves, because they want the useful part.

The example is typical. You want the VLC Media Player, a popular free program. You search for it and click a download link. But the website is not the official one. The program works, so you notice nothing. In the background, the added malware runs. The real VLC program is not the problem. The fake download is.

The best protection is to download only from the official website or app store.
-->

---
minutes: 2
---

# Practice: virus, worm or Trojan?

<SortIt
  :bins="['Virus', 'Worm', 'Trojan horse']"
  :items="[
    { text: 'It hides in a document and copies itself when you open it', bin: 0, why: 'It needs a host file and a person who opens it.' },
    { text: 'It jumps from server to server at night, and nobody clicks', bin: 1, why: 'It spreads alone over the network.' },
    { text: 'A free game that secretly records your passwords', bin: 2, why: 'It looks useful, so you install it yourself.' },
    { text: 'It uses a mistake in a network program to enter', bin: 1, why: 'No host file and no person are needed.' },
    { text: 'It infects every program on your USB stick', bin: 0, why: 'It attaches itself to other files, its hosts.' },
  ]"
/>

<!--
A virus attaches itself to a host file and usually needs a person. A worm spreads alone over a network. A Trojan horse looks useful, and the user installs it.

A question helps: how does it get to the computer? In a file that somebody opens, alone through the network, or as a false gift?
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# Four famous cases

What happened, and what can we learn?

<!--
Part 2 looks at real cases. They are old, but the same kinds of mistakes still happen today.
-->

---
minutes: 1.5
---

# Four cases, twenty years

<EventCards name="malware-cases" :events="[
  { y: '1983', t: 'The hidden bug', say: 'Ken Thompson receives the Turing Award and shows how to hide a Trojan horse in a compiler. More in Part 3!' },
  { y: '1988', t: 'The Morris worm', say: 'A student releases a worm. It slows down a large part of the young internet.' },
  { y: '2000', t: 'ILOVEYOU', say: 'A love letter by email infects tens of millions of Windows computers.' },
  { y: '2003', t: 'Slammer', say: 'A tiny worm overloads the internet in about 15 minutes.' },
]" />

<!--
The cards show four cases in the order of time. Each click shows one sentence about the case.

1983: Ken Thompson receives the Turing Award, the most famous prize in computer science. In his speech, he explains a Trojan horse in a compiler. November 1988: the Morris worm. May 2000: ILOVEYOU. January 2003: Slammer.

The next slides start with ILOVEYOU, because its trick is the easiest to understand. Then come the two worms. Part 3 is about the compiler.
-->

---
minutes: 2
---

# ILOVEYOU: one click was enough

1. **You click** the attached file. It is a **program**, not a letter
2. It copies itself into the Windows **system folders** and starts again with every restart
3. It **replaces your photos** (JPEG) with copies of itself, and hides your MP3 music
4. It sends itself to **everyone in your address book**
5. It tries to load a second program that steals **passwords**

<div class="callout">It did not break a lock. It used <b>curiosity</b> and trust. This is called <b>social engineering</b>.</div>

<!--
The list shows what happened after the click.

The attached file is written in VBScript, and Windows runs it. First, it copies itself into the system folders and changes the settings of Windows. Now it starts each time the computer starts.

Then it searches all connected drives. It replaces JPEG pictures and some other kinds of files with copies of itself and adds vbs to the name. The old pictures are lost. MP3 music files are not deleted, only hidden, and a copy of the virus gets the same name.

Next, it sends the same email to everyone in the Outlook address book. So the next people get it from a friend. Finally, it tries to load a program called WIN-BUGSFIX.exe, which sends passwords to an account in the Philippines.

The author was a student in the Philippines. The charges were dropped, because the country had no law against such an attack at that time. A new law followed soon after.

Attacks that trick people, and not computers, are called social engineering.
-->

---
minutes: 2
---

# 1988: the Morris worm

<div class="cols">
<div class="card orange">

### What happened

- November 2: **Robert Morris**, a student at Cornell, releases a worm
- He calls it an **experiment**
- A **bug** starts too many copies, and computers become very slow

</div>
<div class="card blue">

### What followed

- Experts take the worm apart and find a **fix**
- Cost: perhaps **millions** of dollars
- Morris: 3 years probation, 400 hours of community service, a fine of $10,050

</div>
</div>

<div class="callout">He did not want to destroy anything. Is he still <b>responsible</b>?</div>

<!--
You know this worm from the lecture about the history of the internet. Now we look closer.

On November 2, 1988, Robert Morris, a graduate student at Cornell University, released a program that copied itself through the internet. He said that it was an experiment. The worm did not delete files. But because of a bug, it started many copies on the same computer, and the computers became very slow. The FBI estimates that about 6,000 of the 60,000 computers on the internet were hit within 24 hours.

Experts at Berkeley and other places analyzed the worm. This is called reverse engineering. They found a solution quickly, but the damage was perhaps millions of dollars.

Morris was the first person convicted under the Computer Fraud and Abuse Act, a law from 1986. He received three years of probation, 400 hours of community service and a fine of 10,050 dollars. His father was a leading computer security scientist at a center of the NSA, the National Security Agency.

After the worm, people took security on the internet more seriously. The question on the slide is about responsibility. Good intentions do not remove the damage, and he used the computers of other people without permission.
-->

---
minutes: 2
---

# The door: a helper called finger

<svg viewBox="0 0 860 130" role="img" aria-label="The client sends a user name to the server. The server sends back information." text-anchor="middle" fill="#0f172a">
  <defs><marker id="f1" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#0f172a" /></marker></defs>
  <rect x="4" y="20" width="250" height="90" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="129" y="61" style="font-size: 22px; font-weight: 700">Client</text><text x="129" y="86" style="font-size: 18px">finger pete@example.edu</text>
  <rect x="626" y="20" width="230" height="90" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="741" y="61" style="font-size: 22px; font-weight: 700">Server: fingerd</text><text x="741" y="86" style="font-size: 18px">waits for a name</text>
  <path d="M254 46 H622" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#f1)"/>
  <text x="440" y="36" style="font-size: 20px; font-weight: 600; text-anchor: middle; fill: #0f172a">1. the name: pete</text>
  <path d="M626 88 H258" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#f1)"/>
  <text x="440" y="114" style="font-size: 20px; font-weight: 600; text-anchor: middle; fill: #0f172a">2. information about pete</text>
</svg>

1. The server **waits** for a user name
2. It stores the name in a **buffer**, a memory area with **512 bytes**
3. It **runs** the program *finger* to find the information
4. It **sends** the information back and closes the connection

<div class="callout">What happens if the &ldquo;name&rdquo; is longer than 512 bytes?</div>

<style>
.slidev-layout svg { width: 100%; margin: 4px 0 18px; }
</style>

<!--
The worm used several ways to enter Unix computers. One of them was a small program called finger. Most computers on the internet ran a version of Unix called BSD, from Berkeley, so the same mistake was on many computers.

Finger shows public information about a user. For example, finger pete asks about the user Pete on the same computer. finger pete@example.edu asks another computer.

The other computer runs a server program, fingerd. The letter d stands for daemon: a program that waits in the background until somebody needs it.

The drawing shows the normal way. The client sends the name, and the server sends back the information. The list shows the steps of the server. In step 2, it stores the name in a buffer. A buffer is a memory area for data that has just arrived. Here it has 512 bytes. A name is much shorter, so nobody thought that this could be a problem. The server did not check the length.
-->

---
minutes: 4
---

# Too much input: buffer overflow

<BufferLab />

<!--
The activity shows the memory of a server in a very simple form. The buffer has only 8 cells. Directly behind it is the next step that the server will do: run finger.

The name pete needs 4 cells, and penelope needs exactly 8. In both cases, the next step is not changed, and the server works correctly.

christine has 9 letters. The last letter does not fit. It is written into the memory behind the buffer and damages the next step. The program crashes. This is a normal mistake, without any bad intention.

The trick input is made on purpose. The first 8 letters only fill the buffer. The rest replaces the next step with a new one: run a shell. A shell is a program that runs typed commands. Now the attacker can give commands to the server.

This is called a buffer overflow. With the button "Check the length", the server checks the input before it stores it, and the attack fails. Good programs check every input. Languages such as Java and Python do this check automatically. C does not.

In a real computer, the memory behind the buffer contains addresses and not words, but the idea is the same.
-->

---
minutes: 2
---

# How the worm copied itself

<svg viewBox="0 0 860 84" role="img" aria-label="Name buffer of 512 bytes, followed by 24 bytes too much." text-anchor="middle" fill="#0f172a">
  <rect x="4" y="8" width="650" height="66" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="329" y="37" style="font-size: 22px; font-weight: 700">512 bytes: the buffer</text><text x="329" y="62" style="font-size: 18px">filled completely</text>
  <rect x="654" y="8" width="202" height="66" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="755" y="37" style="font-size: 22px; font-weight: 700">24 bytes</text><text x="755" y="62" style="font-size: 18px">too much!</text>
</svg>

1. The worm connects to a server and sends **536 bytes** instead of a name
2. The extra bytes change step 3: the server starts a **shell**, not *finger*
3. The connection is still open, so the shell takes commands **from the worm**
4. The commands copy the worm to the server and start it there
5. The new copy looks for the **next** computer

<div class="callout">This kind of mistake is <b>still found</b> in programs today.</div>

<style>
.slidev-layout svg { width: 100%; margin: 4px 0 18px; }
</style>

<!--
Now we can understand the Morris worm. It connected to the finger server of another computer. Instead of a name, it sent 536 bytes, 24 more than the buffer could hold. The drawing shows the full buffer and the extra part.

The extra bytes were chosen carefully. They changed what the server did next. In step 3, it did not run finger. It started a shell, the program for commands.

Normally, a shell gets its commands from a keyboard. But here, the network connection was still open. So the shell took its commands from the worm. The worm sent commands that copied its files to the server and started them. Then the new copy did the same with the next computer.

Buffer overflows are still a problem today, more than 35 years later, especially in programs written in C and C++.
-->

---
minutes: 2
---

# 2003: Slammer, the fast one

<div class="cols">
<div>

- January 25, just after midnight
- Target: Microsoft **SQL Server** 2000, a database program
- Again a **buffer overflow**: the server expects a name with up to **16 bytes** and gets much more
- Each infected server sends copies to **random IP addresses**
- The author was **never found**

</div>
<div>

<div class="card orange">

**404 bytes** in one UDP packet: that is the whole worm

**8.5 seconds:** the number of infected computers doubles

**6 months:** the update that stopped it already existed!

</div>

</div>
</div>

<p class="small">Read more: <a href="https://www.wired.com/2003/07/slammer/" target="_blank">&ldquo;Slammed!&rdquo;, Wired, July 2003</a>. Numbers: <a href="https://www.caida.org/catalog/papers/2003_sapphire/sapphire.html" target="_blank">CAIDA</a></p>

<!--
Slammer started on January 25, 2003, just after midnight in the eastern United States. According to the magazine Wired, it overloaded the internet within 15 minutes.

The worm attacked SQL Server 2000, a database program from Microsoft. It was a buffer overflow again. The server expected the name of a database with a maximum of 16 bytes. The worm sent a much longer text with machine language instructions inside. The server ran them without knowing it.

Then the infected server sent copies of the worm to random IP addresses, as fast as it could. The whole worm fit into one UDP packet of 404 bytes. UDP does not need a connection, as we learned in the network lectures. So the worm did not have to wait for an answer. At the beginning, the number of infected computers doubled every 8.5 seconds. At least 75,000 computers were infected.

Slammer did not destroy files. But the many packets blocked the network. Bank machines and airlines had problems.

Microsoft had published an update six months earlier. Many people had not installed it. The author was never identified.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# Can you trust a compiler?

A famous speech about a Trojan horse that leaves no trace.

<!--
Part 3 is the most surprising part. It shows a Trojan horse that cannot be found by reading the source code. The details are tricky, but the main idea is clear at the end.
-->

---
minutes: 1.5
---

# Ken Thompson has a warning

<div class="cols wide-left center">
<div>

- **Ken Thompson** and **Dennis Ritchie** developed **Unix** at Bell Labs
- They received the **1983 Turing Award**
- Unix is written in **C**, so it needs a **compiler**
- His speech shows a Trojan horse in the C compiler: he can **log in as any user**

<div class="callout">And its source code looks <b>clean</b>!</div>

</div>
<div class="ph">
<img src="/thompson.jpg" alt="Two people with beards sit at a table on a stage" style="height: 215px" />
<p>Brian Kernighan interviews Ken Thompson, 2019. Photo: <a href="https://commons.wikimedia.org/wiki/File:Brian_Kernighan_and_Ken_Thompson.jpg" target="_blank">A.C.Diller</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank">CC BY-SA 4.0</a></p>
</div>
</div>

<style>
.ph img { display: block; margin: 0 auto; border-radius: 12px; }
.slidev-layout.slidev-layout .ph p { margin: 6px 0 0; font-size: 18px; line-height: 1.35; color: #475569; }
</style>

<!--
Ken Thompson and Dennis Ritchie developed the operating system Unix at Bell Labs, a part of the company AT&T. For this work, they received the 1983 Turing Award. Thompson's speech has the title "Reflections on Trusting Trust". It was printed in August 1984.

Unix is written mostly in C. To install it, the source code must be compiled to machine code. So everybody who uses Unix must trust the C compiler.

Thompson changed the compiler. When it compiled the login program of Unix, it added a secret back door. With it, Thompson could log in as any user. This is a Trojan horse: people trust the compiler, but it does something hidden.

The special part is this: if you read the source code of the compiler, you find nothing. The next slides explain how this is possible. It needs three ideas.
-->

---
minutes: 2
---

# Idea 1: C compiles itself

<svg viewBox="0 0 860 96" role="img" aria-label="A small compiler in another language compiles version 0.1, which compiles version 0.2, and so on." text-anchor="middle" fill="#0f172a">
  <defs><marker id="c1" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#0f172a" /></marker></defs>
  <rect x="4" y="14" width="206" height="68" rx="10" fill="#f1f5f9" stroke="#475569" stroke-width="3" /><text x="107" y="44" style="font-size: 20px; font-weight: 700">Starter compiler</text><text x="107" y="69" style="font-size: 18px">in another language</text>
  <rect x="254" y="14" width="176" height="68" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="342" y="44" style="font-size: 22px; font-weight: 700">Version 0.1</text><text x="342" y="69" style="font-size: 18px">a small part of C</text>
  <rect x="474" y="14" width="176" height="68" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="562" y="44" style="font-size: 22px; font-weight: 700">Version 0.2</text><text x="562" y="69" style="font-size: 18px">a bit more of C</text>
  <rect x="694" y="14" width="162" height="68" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="775" y="44" style="font-size: 22px; font-weight: 700">Full C</text><text x="775" y="69" style="font-size: 18px">all features</text>
  <path d="M210 48 H250" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#c1)"/>
  <path d="M430 48 H470" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#c1)"/>
  <path d="M650 48 H690" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#c1)"/>
</svg>

- The C compiler is itself **written in C**. Which came first: the chicken or the egg?
- The first small compiler is written in **another language**
- Each version compiles the **next** one, which understands a little more

<div class="callout">Like tools: a simple hammer helps you to make a <b>better</b> hammer.</div>

<style>
.slidev-layout svg { width: 100%; margin: 4px 0 18px; }
</style>

<!--
The first idea: the C compiler is a program, and it is written in C. But to run it, we must compile it, and for this we need a C compiler. This is like the question about the chicken and the egg.

The solution is to start small. The first compiler, called a bootstrap compiler, is written in another language. It understands only a small part of C. With this small part, people write a small C compiler, version 0.1. The starter compiler translates it.

From now on, C compiles itself. The programmers add a few features to the source code and compile it with version 0.1. The result is version 0.2. The next version can already use the new features. This continues until the compiler understands the whole language.

The important point: every compiler was made by an older compiler.
-->

---
minutes: 3
---

# Idea 2: a compiler can learn

<TeachCompiler />

<!--
The second idea: a compiler can learn something and keep it, although it is not in the source code anymore.

In C, a backslash followed by a letter stands for a special character. Backslash n is a new line, and backslash t is a tab, a wide space. The code on the slide is a part of the compiler. It is a little simplified. It reads the next character. If this is a backslash, it reads one more character and decides what is meant.

Version X knows the backslash and the new line, but not the tab.

In version X+1, we add one line: if the letter is t, return 9. The number 9 is the ASCII code of the tab. We compile this version. Now the machine code of the compiler knows that backslash t is 9.

In version X+2, we replace the 9 with backslash t. The source code now says: backslash t is backslash t. This sounds useless. But we compile it with version X+1, which already knows the answer, and it puts in the 9 again.

From now on, the number 9 is not in the source code anywhere. But every new version knows it, because each compiler passes it on to the next one.

A similar example is a family recipe that is never written down. Each generation teaches it to the next.
-->

---
minutes: 1
---

# Idea 3: code that prints itself

A program can print an **exact copy** of its own source code. This one is in Python:

```python
s='s=%r;print(s%%s)';print(s%s)
```

<div class="cols">
<div class="card">

**Run it.** The output is exactly the same line!

</div>
<div class="card orange">

**Why it matters:** a hidden piece of code can put a copy of **itself** into another program.

</div>
</div>

<!--
The third idea: a program can print its own source code, without reading its own file. Such a program is called self-reproducing. Another name is quine.

The example has one line of Python. The variable s contains a text that describes the program. The second part prints the text and puts the text into itself. The output is exactly the same line. It is not necessary to understand every sign. It can be tested in any Python program.

Thompson showed an example in C in his speech. The idea is important for the trick: a hidden piece of code can carry a full copy of itself and put this copy into another program.
-->

---
minutes: 2
---

# Two bugs in the compiler

<div class="cols wide-left">
<div>

```c
void compile(String line) {
  if (line == "login code") {
    compile("back door");      // bug 1
    return;
  }
  if (line == "compiler code") {
    compile("bug 1 + bug 2");  // bug 2
    return;
  }
  ...                 // normal work
}
```

</div>
<div>

- **Bug 1** waits for the **login** program and adds a back door
- **Bug 2** waits for the **compiler** itself and adds **both bugs** again

<div class="callout">Bug 2 uses idea 3: it copies <b>itself</b>.</div>

</div>
</div>

<style>
.cols.wide-left { grid-template-columns: 560px 1fr; }
.slidev-layout pre, .slidev-layout pre code { font-size: 19px !important; line-height: 1.5 !important; }
</style>

<!--
Now we put the ideas together. The code shows a function of the compiler that translates one line. It is simplified and not real C.

Bug 1: if the line belongs to the login program of Unix, the compiler does not translate this line. It translates a different line, which contains a back door. The bug is active only when somebody compiles Unix. For every other program, the compiler works correctly, so nobody notices anything.

But bug 1 alone would be found quickly. Anybody who reads the source code of the compiler can see it.

Bug 2 solves this problem for the attacker. If the line belongs to the compiler itself, the compiler adds both bugs to the result. This uses the idea of code that copies itself.

So it is possible to delete both bugs from the source code. The next slide shows why they do not disappear.
-->

---
minutes: 3.5
---

# Follow the invisible Trojan

<TrustLab />

<!--
The table follows the source code and the machine code of the compiler.

Step 1: both are clean. Step 2: Thompson adds the two bugs to the source code. Now the source code is dirty, and everybody can see it. Step 3: he compiles the compiler. The machine code is dirty, too.

Step 4: he removes the bugs from the source code. It looks as clean as before. Step 5: somebody compiles the clean source code to make a new compiler. But they use the dirty machine code for this. Bug 2 sees that a compiler is compiled and puts both bugs into the result. So the new machine code is dirty again, although the source code is clean.

Step 6: somebody compiles the login program. Bug 1 adds the back door.

The bugs were in the source code only once. After that, they live in the machine code and go from one version to the next. To find them, somebody would have to study the machine code itself. This is possible, but it is very hard work.
-->

---
minutes: 1.5
---

# The moral of the story

<div class="card orange">

&ldquo;You can&rsquo;t trust code that you did not **totally create yourself**.&rdquo;

Ken Thompson, *Reflections on Trusting Trust*, 1984

</div>

- Nobody can write **everything** alone: apps, compiler, operating system, chips
- So we must decide **whom** we trust, and why

<div class="callout">Whom do you trust when you install an app? The author, the store, the reviews?</div>

<!--
Even if some details are difficult, the main point is simple. The bugs were written into the source code one time and then removed. After that, each new version of the compiler still contained them, because the code copied itself.

Thompson's conclusion is on the slide: "You can't trust code that you did not totally create yourself." Reading the source code is not enough, because the tools that translate it may be dirty.

Of course, nobody can write all programs alone. We use apps, compilers, operating systems and computer chips from thousands of people. So security is also a question of trust. We trust people and companies with a good reputation, and we use many small checks. Experts have also found ways to test compilers, for example by compiling the same source code with two different compilers and comparing the results.

Today, attacks on the tools and parts that programmers use are called supply chain attacks.
-->

---
minutes: 1.5
---

# How to protect yourself

| Do this | It helps against |
| --- | --- |
| **Install updates** soon | worms that use known mistakes |
| **Think before you click** on a file or link | viruses and tricks like ILOVEYOU |
| Download only from **official** sites and stores | Trojan horses |
| Keep a **backup** that is not always connected | lost or replaced files |

<div class="callout">Strange message from a friend? Ask the friend in <b>another way</b> first.</div>

<style>
.slidev-layout.slidev-layout table { font-size: 23px; }
</style>

<!--
Simple habits stop most malware.

Updates correct known mistakes. The Slammer worm could infect only computers without an update that was already six months old.

Thinking before clicking helps against viruses and social engineering. An unexpected file is suspicious, even if it comes from a friend. A short phone call or a message in another app can clear it up.

Official websites and app stores check their programs. This is not perfect, but much safer than an unknown download link.

A backup is a copy of your files. If malware destroys the files, you can get them back. The backup should not be connected all the time, because malware can also reach connected drives.
-->

---
minutes: 1
---

# Four ideas about malware

<div class="card">

- A **virus** needs a host, a **worm** travels alone, a **Trojan horse** is a false gift
- Many attacks use **people**, not only computers
- A **buffer overflow** happens when a program does not check its input
- **Clean source code** is not proof: trust also depends on the tools

</div>

<!--
The four ideas follow the lecture. The three kinds of malware differ in the way they reach a computer. ILOVEYOU shows that people are often the easiest way in. The Morris worm and Slammer used the same kind of mistake: a program did not check the length of its input. And Ken Thompson showed that we must trust not only the source code, but also the tools that translate it.
-->

---
hide: true
minutes: 0
---

# How malware connects to CS2023

| In this lecture | CS2023 knowledge unit |
| --- | --- |
| Viruses, worms and Trojan horses | SEP-Security 4 (CS Core); SEC-Coding 14 (KA Core) |
| ILOVEYOU: social engineering | SEP-Security 2 (CS Core) |
| Buffer overflow, checking input | SEC-Coding 4, 6 (CS Core) |
| Computer crime and the law | SEP-Security 1 (CS Core) |
| Trusting a compiler | SEC-Foundations 10 (KA Core) |

- **Dispositions:** collaborative, meticulous

<p class="small">Numbers are topic numbers. Checked against the CS2023 Body of Knowledge (csed.acm.org). Introductory coverage; not full CS Core or KA Core treatment.</p>

<style>
.slidev-layout.slidev-layout table { font-size: 20px; }
.slidev-layout.slidev-layout .small { font-size: 18px; }
</style>

<!--
How this lecture maps to Computer Science Curricula 2023 (CS2023), checked against the Body of Knowledge published at csed.acm.org.

SEP-Security: topic 1 is computer crimes, topic 2 is social engineering, and topic 4 is malware, viruses and worms. SEC-Coding: topic 4 is input validation, topic 6 is buffer overflows, and topic 14 is varieties of malware and the defense against them. SEC-Foundations topic 10 is concepts of trust and trustworthiness.

Sources of the facts: FBI, History, Morris Worm; E. H. Spafford, "A Failure to Learn from the Past", ACSAC 2003 (512 and 536 bytes); RFC 1135; CISA, Virus Basics; CAIDA, "The Spread of the Sapphire/Slammer Worm", 2003; Wired, July 2003; K. Thompson, "Reflections on Trusting Trust", Communications of the ACM, August 1984; Wikipedia articles on ILOVEYOU, the Morris worm and SQL Slammer.

The coverage is introductory and does not complete any CS2023 unit.
-->

---
minutes: 0.5
---

# Next time: ethics

<div class="cols">
<div class="card blue">

### Try this at home

Look at the last five apps that you installed. **Who made them**, and where did you get them?

Are all updates installed?

</div>
<div class="card orange">

### Think about it

Robert Morris called his worm an **experiment**.

What should he have done **before** he started it?

</div>
</div>

<Credit />

<!--
The next lecture is about ethics.

The first exercise uses the ideas of trust and updates in everyday life.

The second question is a bridge to the next lecture. Possible answers: he could have tested the worm in a closed network, asked the owners of the computers for permission, or told the programmers about the mistake.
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
