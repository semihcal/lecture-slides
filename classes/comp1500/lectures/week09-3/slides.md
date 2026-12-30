---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1500 – Files and Directories in Windows and Linux
info: |
  Where is my file? You will see how a computer organizes thousands of files
  in a tree of directories, how to read the address of a file, and how
  Windows and Linux do the same job in two different ways.
layout: cover
minutes: 0.5
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1500</div>

# Where is <span class="hl">my file?</span>

<p class="cover-course">Introduction to Computer Science</p>

<div class="cover-topics">
  <span>Directories</span>
  <span>Paths</span>
  <span>Windows</span>
  <span>Linux</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <path d="M160 74 V120 M66 166 V120 H254 V166 M66 212 V250 M254 212 V250" fill="none" stroke="#0f172a" stroke-width="5" />
    <g stroke-width="5"><path d="M104 74 V20 H142 L154 32 H216 V74 Z" fill="#3730a3" stroke="#3730a3" /><path d="M14 212 V156 H50 L62 168 H118 V212 Z" fill="#eef2ff" stroke="#3730a3" /><path d="M202 212 V156 H238 L250 168 H306 V212 Z" fill="#eef2ff" stroke="#3730a3" /><path d="M40 250 H78 L92 264 V312 H40 Z M228 250 H266 L280 264 V312 H228 Z" fill="#fff7ed" stroke="#c2410c" /></g>
    <text x="160" y="62" text-anchor="middle" style="font-size: 24px; font-weight: 700; fill: #fff">root</text>
    <path d="M50 282 H80 M50 296 H80 M238 282 H268 M238 296 H268" stroke="#c2410c" stroke-width="4" />
  </svg>
</div>
</div>

<!--
This lecture is about files and directories. A computer stores many thousands of files. The operating system organizes them in a tree of directories, so that every file has a clear place.

The drawing shows such a tree. The root is at the top, two directories are below it, and each directory contains a file.

The lecture is about the structure only. No commands are needed.
-->

---
minutes: 1
---

# Today you will learn to do four things

<div class="card">

- **Explain** what files, directories and the root are <span class="tag">OS</span>
- **Read** the path of a file <span class="tag">OS</span>
- **Compare** the trees of Windows and Linux <span class="tag">OS</span>
- **Build** a path from the root to a file <span class="tag">OS</span>

</div>

<div class="callout"><b>Directory</b> is the computer science word for <b>folder</b>.</div>

<!--
There are four goals: explain what files, directories and the root are, read the path of a file, compare the directory trees of Windows and Linux, and build a path from the root to a file.

Directory and folder mean the same thing. People who work with Linux usually say directory, and Windows shows the word folder on the screen.

OS is the CS2023 code for the knowledge area Operating Systems.
-->

---
minutes: 1.5
---

# Predict first: a lost essay

<div class="cols center">
<div>

You saved your homework as **essay.docx**.

There are three files with this name on your computer.

**What tells you which one is yours?**

</div>
<div>

<Quiz
  :options="['The color of its icon', 'The directory where it is saved', 'Nothing. Names must be unique']"
  :answer="1"
  explain="The same name can exist in different directories."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is B. A file name alone does not identify a file. Three different directories can each contain a file called essay.docx. The place of the file together with its name makes it unique.

It is like the name of a student. There can be two people called Ana at a university, but only one Ana in room 12 of the north hall.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# A tree of directories

The idea is the same on every computer.

<!--
Part 1 explains the words that are the same for all operating systems: file, directory, root, parent, child and path.
-->

---
minutes: 2
---

# Files hold data, directories hold files

<div class="cols">
<div class="card orange">

### File

- Holds **data**: a text, a photo, a song, a program
- Name and ending: <span class="mono">essay.docx</span>
- The ending tells the **type**

</div>
<div class="card blue">

### Directory (folder)

- Holds **files**
- Can also hold **other directories**
- Has a name, but usually no ending

</div>
</div>

<div class="callout"><span class="mono">.docx</span> a Word text &nbsp;·&nbsp; <span class="mono">.jpg</span> a photo &nbsp;·&nbsp; <span class="mono">.mp3</span> a song &nbsp;·&nbsp; <span class="mono">.pdf</span> a document</div>

<p class="cred">Source: <a href="https://learn.microsoft.com/en-us/windows/win32/fileio/naming-a-file" target="_blank">Microsoft Learn, Naming Files, Paths, and Namespaces</a></p>

<style>
.mono { font-family: var(--slidev-font-mono, monospace); font-weight: 700; }
.cred { margin: 12px 0 0 !important; font-size: 18px !important; }
</style>

<!--
A file holds data. In earlier lectures, you saw that texts, photos and songs are all stored as bits. A file is a collection of such bits with a name.

Most file names have two parts with a period between them: the base name and the extension. In essay.docx, the base name is essay and the extension is docx. The extension tells people and programs what type of data is inside. Windows often hides the extension on the screen.

A directory holds files and other directories. To the file system, a directory is also a file, but a special one: its data is the list of the things in it. The rules for names are the same for both.
-->

---
minutes: 2.5
---

# Directories form a tree

<svg viewBox="0 0 880 300" role="img" aria-label="A tree. School is at the top and is labeled the root. Below it are Fall and Spring. Below Fall are Math and COMP 1500. In COMP 1500 is the file essay.docx.">
  <path d="M440 56 V82 M240 108 V82 H640 V108 M240 154 V180 M120 206 V180 H360 V206 M360 252 V262" fill="none" stroke="#0f172a" stroke-width="4" />
  <g stroke="#3730a3" stroke-width="4" fill="#eef2ff"><rect x="350" y="10" width="180" height="46" rx="8" fill="#3730a3" /><rect x="150" y="108" width="180" height="46" rx="8" /><rect x="550" y="108" width="180" height="46" rx="8" /><rect x="30" y="206" width="180" height="46" rx="8" /><rect x="270" y="206" width="180" height="46" rx="8" /></g>
  <rect x="270" y="262" width="180" height="36" rx="4" fill="#fff7ed" stroke="#c2410c" stroke-width="4" />
  <g text-anchor="middle" fill="#0f172a" style="font-size: 23px; font-weight: 700"><text x="440" y="41" style="fill: #fff">School</text><text x="240" y="139">Fall</text><text x="640" y="139">Spring</text><text x="120" y="237">Math</text><text x="360" y="237">COMP 1500</text><text x="360" y="288">essay.docx</text></g>
  <g fill="#c2410c" style="font-size: 21px; font-weight: 700"><text x="546" y="40">the root: the tree starts here</text><text x="490" y="222">Fall is the parent of COMP 1500.</text><text x="490" y="252">COMP 1500 is a child of Fall.</text></g>
</svg>

- The **root** is the top directory. It has no parent.
- Every other directory has **exactly one parent**

<!--
A directory can contain other directories, and these can contain directories again. This gives a structure like a tree, called a directory tree. Computer scientists draw this tree upside down: the root is at the top.

In the example, School is the root. It contains Fall and Spring. Fall contains Math and COMP 1500. The file essay.docx is in COMP 1500.

A directory that contains another directory is its parent. The directory inside is the child. Fall is the parent of COMP 1500, and COMP 1500 is a child of Fall. It works like a family tree, except that every directory has only one parent. The root is the only directory without a parent.

There is no fixed limit to the number of levels in this idea, but too many levels make files hard to find.
-->

---
minutes: 2
---

# Practice: what is it?

<SortIt
  :bins="['File', 'Directory', 'Root directory']"
  :items="[
    { text: 'vacation.jpg', bin: 0, why: 'The ending .jpg shows that it is a photo.' },
    { text: 'It holds 12 photos and is called Summer.', bin: 1, why: 'Only a directory can hold files.' },
    { text: 'It has children, but no parent.', bin: 2, why: 'The tree starts there.' },
    { text: 'You open it and hear a song.', bin: 0, why: 'A song is data, and data is in files.' },
  ]"
/>

<!--
vacation.jpg is a file, and its ending shows that it is a photo. Something that holds 12 photos is a directory. Something with children but without a parent is the root directory, because the whole tree starts there. Something that plays a song is a file, because it holds data.
-->

---
minutes: 2.5
---

# A path is the address of a file

A path lists every step **from the root to the file**.

<div class="addr">
<div><span>C:&#92;</span><small>root</small></div><i>→</i><div><span>Users</span><small>directory</small></div><i>→</i><div><span>Ana</span><small>directory</small></div><i>→</i><div><span>Documents</span><small>directory</small></div><i>→</i><div class="f"><span>essay.docx</span><small>file</small></div>
</div>

<div class="full">C:&#92;Users&#92;Ana&#92;Documents&#92;essay.docx</div>

- Like a mailing address: country, city, street, house
- Two files can have the same **name**, but never the same **path**

<style>
.addr { display: flex; align-items: center; justify-content: space-between; margin: 14px 0; }
.addr div { text-align: center; }
.addr span { display: block; padding: 8px 14px; border: 3px solid #3730a3; border-radius: 10px; background: #eef2ff; font-family: var(--slidev-font-mono, monospace); font-size: 21px; font-weight: 700; }
.addr .f span { border-color: #c2410c; background: #fff7ed; }
.addr small { font-size: 18px; }
.addr i { margin-bottom: 26px; font-style: normal; font-size: 26px; }
.full { margin: 6px 0 16px; padding: 10px 18px; border-radius: 10px; background: #0f172a; color: #fff; font-family: var(--slidev-font-mono, monospace); font-size: 25px; text-align: center; }
</style>

<!--
A path is the address of a file or directory. It lists every step from the root down to the file. In the example, the path starts at the root of drive C:, goes to Users, then to Ana, then to Documents, and ends with the file essay.docx.

A special character separates the steps. On Windows, it is the backslash. A path that is written in this way is called an absolute path or full path, because it starts at the root.

A mailing address works in the same way: a country contains cities, a city contains streets, and a street contains houses. Many houses have the number 5, but the complete address belongs to only one house. In the same way, many files can have the same name, but each path belongs to only one file.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# The Windows tree

One tree for every drive.

<!--
Part 2 looks at the directory structure of Windows.
-->

---
minutes: 2
---

# Windows: one tree for every drive

<svg viewBox="0 0 880 210" role="img" aria-label="Two separate trees. Drive C has Program Files, Users and Windows below its root. Drive E, a USB stick, has report.pdf below its root.">
  <path d="M290 56 V84 M105 112 V84 H475 V112 M290 84 V112 M740 56 V112" fill="none" stroke="#0f172a" stroke-width="4" />
  <g stroke="#3730a3" stroke-width="4" fill="#eef2ff"><rect x="215" y="10" width="150" height="46" rx="8" fill="#3730a3" /><rect x="665" y="10" width="150" height="46" rx="8" fill="#3730a3" /><rect x="10" y="112" width="190" height="46" rx="8" /><rect x="215" y="112" width="150" height="46" rx="8" /><rect x="380" y="112" width="190" height="46" rx="8" /></g>
  <rect x="650" y="112" width="180" height="46" rx="4" fill="#fff7ed" stroke="#c2410c" stroke-width="4" />
  <g text-anchor="middle" fill="#0f172a" style="font-size: 22px; font-weight: 700"><text x="290" y="41" style="fill: #fff">C:\</text><text x="740" y="41" style="fill: #fff">E:\</text><text x="105" y="143">Program Files</text><text x="290" y="143">Users</text><text x="475" y="143">Windows</text><text x="740" y="143">report.pdf</text></g>
  <g text-anchor="middle" fill="#c2410c" style="font-size: 21px; font-weight: 700"><text x="290" y="196">the disk in the computer</text><text x="740" y="196">a USB stick</text></g>
</svg>

- Every drive has a **letter** and its own **root**
- Windows itself is usually on drive **C:**
- The parts of a path are separated by a **backslash** <span class="mono">&#92;</span>

<p class="cred">Sources: Microsoft Learn, <a href="https://learn.microsoft.com/en-us/windows/win32/fileio/naming-a-file" target="_blank">Naming Files</a> and <a href="https://learn.microsoft.com/en-us/windows/win32/shell/knownfolderid" target="_blank">Known Folders</a></p>

<style>
.mono { font-family: var(--slidev-font-mono, monospace); font-weight: 700; }
.cred { margin: 10px 0 0 !important; font-size: 18px !important; }
</style>

<!--
On Windows, every drive has its own directory tree. A drive is, for example, the disk in the computer or a USB stick. Each drive gets a letter, followed by a colon. The root of drive C: is written C:\.

The drawing shows two trees that are not connected. The first one belongs to drive C:, the disk in the computer. It contains Program Files, Users and Windows. The second one belongs to a USB stick, which has the letter E: in this example. The letter can be different on another computer.

Windows itself is usually installed on drive C:. The backslash separates the parts of a path.
-->

---
minutes: 3
---

# Explore the Windows tree

<PathTree os="windows" />

<!--
The tree starts with two roots, C:\ and E:\. A click on a directory opens it and shows its path and its purpose.

C:\Program Files contains the programs that are installed on the computer. C:\Users contains one directory for every person who uses the computer. C:\Windows contains the operating system itself. Files there should not be changed or deleted, because Windows needs them to run.

C:\Users\Ana is the home directory of the user Ana. It contains directories such as Documents, Downloads and Pictures. The full path of her essay is C:\Users\Ana\Documents\essay.docx.

E:\ is the root of a USB stick. The file on it has the path E:\report.pdf.

The tree is simplified. A real computer has many more directories.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# The Linux tree

One tree for everything.

<!--
Part 3 looks at the directory structure of Linux. Linux runs on many servers on the internet, and Android phones are built on it too.
-->

---
minutes: 2.5
---

# Linux: one tree for everything

<svg viewBox="0 0 880 218" role="img" aria-label="One tree. The root is a slash. Below it are bin, etc, home, media, tmp, usr and var. Below home is ana. Below media is usb, which is a USB stick.">
  <path d="M440 50 V74 M70 98 V74 H810 V98 M193 74 V98 M316 74 V98 M440 74 V98 M563 74 V98 M686 74 V98 M316 140 V164 M440 140 V164" fill="none" stroke="#0f172a" stroke-width="4" />
  <g stroke="#3730a3" stroke-width="4" fill="#eef2ff"><rect x="385" y="6" width="110" height="44" rx="8" fill="#3730a3" /><rect x="18" y="98" width="104" height="42" rx="8" /><rect x="141" y="98" width="104" height="42" rx="8" /><rect x="264" y="98" width="104" height="42" rx="8" /><rect x="388" y="98" width="104" height="42" rx="8" /><rect x="511" y="98" width="104" height="42" rx="8" /><rect x="634" y="98" width="104" height="42" rx="8" /><rect x="758" y="98" width="104" height="42" rx="8" /><rect x="264" y="164" width="104" height="42" rx="8" /></g>
  <rect x="388" y="164" width="104" height="42" rx="8" fill="#fff7ed" stroke="#c2410c" stroke-width="4" />
  <g text-anchor="middle" fill="#0f172a" style="font-size: 23px; font-weight: 700"><text x="440" y="37" style="fill: #fff">/</text><text x="70" y="127">bin</text><text x="193" y="127">etc</text><text x="316" y="127">home</text><text x="440" y="127">media</text><text x="563" y="127">tmp</text><text x="686" y="127">usr</text><text x="810" y="127">var</text><text x="316" y="193">ana</text><text x="440" y="193">usb</text></g>
  <text x="506" y="193" fill="#c2410c" style="font-size: 21px; font-weight: 700">a USB stick joins the same tree</text>
</svg>

- There are **no drive letters**. The root is just a slash: <span class="mono">/</span>
- A USB stick becomes a **branch** of the tree
- The parts of a path are separated by a **slash** <span class="mono">/</span>

<p class="cred">Source: <a href="https://refspecs.linuxfoundation.org/FHS_3.0/fhs-3.0.html" target="_blank">Linux Foundation, Filesystem Hierarchy Standard 3.0</a></p>

<style>
.mono { font-family: var(--slidev-font-mono, monospace); font-weight: 700; }
.cred { margin: 8px 0 0 !important; font-size: 18px !important; }
</style>

<!--
Linux has only one directory tree for the whole system. Its root is written as a single slash. There are no drive letters.

If somebody connects a USB stick, its files appear in a directory inside this one tree, for example below /media. Connecting a device to the tree in this way is called mounting. The exact place depends on the Linux system. Many systems add the name of the user, for example /media/ana/usb.

The slash is used for two things. At the beginning of a path, it means the root. Between two names, it separates them. The path /home/ana starts at the root, goes to home, and then to ana.

The Linux Foundation publishes a standard for this structure, the Filesystem Hierarchy Standard. It describes which directories a Linux system has and what they are for. Most Linux systems follow it closely, with small differences.
-->

---
minutes: 3.5
---

# Explore the Linux tree

<PathTree os="linux" />

<!--
The tree has only one root, the slash. A click on a directory opens it and shows its path and its purpose.

/bin contains important programs that every user needs. The name is short for binaries. /etc contains the settings of this computer. /home contains one directory for every user. /media is the place for removable devices such as USB sticks. /tmp is for temporary files. /usr contains most of the programs for users. /var contains data that changes all the time, for example logs, which are lists of the things that happened on the system.

/home/ana is the home directory of the user ana. The full path of her essay is /home/ana/Documents/essay.docx. The file on the USB stick has the path /media/usb/report.pdf.

The names are short because people had to type them often. The tree is simplified. On many modern systems, /bin is only a link that leads to /usr/bin.
-->

---
minutes: 1.5
---

# Quick check: the USB stick on Linux

<div class="cols center">
<div>

Ben connects a USB stick to a **Linux** computer.

**Where does he find its files?**

</div>
<div>

<Quiz
  :options="['On a new drive E:', 'In a directory inside the one tree', 'In a second tree with its own root']"
  :answer="1"
  explain="For example, below /media."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is B. Linux has one tree for everything, so the USB stick appears as a directory in this tree, for example below /media. Answers A and C describe Windows, where a USB stick gets its own letter and its own root.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 4</div>

# Windows and Linux together

Same idea, different details.

<!--
Part 4 compares both systems side by side and practices reading and building paths.
-->

---
minutes: 2.5
---

# Same idea, different details

| | Windows | Linux |
| --- | --- | --- |
| Trees | one for **every drive** | **one** for everything |
| Root | <span class="mono">C:&#92;</span> | <span class="mono">/</span> |
| Between names | backslash <span class="mono">&#92;</span> | slash <span class="mono">/</span> |
| Home of Ana | <span class="mono">C:&#92;Users&#92;Ana</span> | <span class="mono">/home/ana</span> |
| Programs | <span class="mono">C:&#92;Program Files</span> | <span class="mono">/bin</span>, <span class="mono">/usr</span> |
| USB stick | a new letter, like <span class="mono">E:&#92;</span> | a directory in <span class="mono">/media</span> |

<div class="callout"><b>Mac?</b> Like Linux: one tree with the root <span class="mono">/</span>. Your home is in <span class="mono">/Users</span>.</div>

<style>
.mono { font-family: var(--slidev-font-mono, monospace); font-weight: 600; }
</style>

<!--
Both systems organize files in trees of directories. The details are different.

Windows has one tree for every drive, and Linux has one tree for everything. The root is C:\ on Windows and a single slash on Linux. Windows separates names with a backslash, and Linux uses a slash. The home directories are in C:\Users on Windows and in /home on Linux. Programs are mostly in C:\Program Files on Windows, and in /bin and /usr on Linux. A USB stick gets a new letter on Windows, and it becomes a directory in the tree on Linux.

A Mac works in the same way as Linux: one tree that starts at the slash. The home directories are in /Users, and connected devices appear in /Volumes. This information comes from the File System Programming Guide by Apple.
-->

---
minutes: 1.5
---

# Practice: Windows or Linux?

<SortIt
  :bins="['Windows', 'Linux']"
  :items="[
    { text: '/home/ben/notes.txt', bin: 1, why: 'It starts with a slash and has no drive letter.' },
    { text: 'D:\\Photos\\2026\\beach.jpg', bin: 0, why: 'It has a drive letter and backslashes.' },
    { text: 'C:\\Users\\Ben\\Downloads', bin: 0, why: 'Home directories are in C:\\Users on Windows.' },
    { text: '/etc', bin: 1, why: 'The settings of a Linux computer are in /etc.' },
  ]"
/>

<!--
/home/ben/notes.txt is a Linux path: it starts with a slash, and home directories are in /home. D:\Photos\2026\beach.jpg is a Windows path: it has a drive letter and backslashes. C:\Users\Ben\Downloads is a Windows path to a directory. /etc is a Linux path to the directory with the settings.
-->

---
minutes: 1.5
---

# Essay.txt and essay.txt: one or two?

<div class="cols center">
<div>

You want to keep **both** files in the **same directory**:

<span class="mono">Essay.txt</span> and <span class="mono">essay.txt</span>

**Where does this normally work?**

</div>
<div>

<Quiz
  :options="['Only on Windows', 'Only on Linux', 'On both']"
  :answer="1"
  explain="For Linux, E and e are different letters."
/>

</div>
</div>

<p class="cred">Source: <a href="https://learn.microsoft.com/en-us/windows/wsl/case-sensitivity" target="_blank">Microsoft Learn, Case sensitivity</a></p>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
.mono { font-family: var(--slidev-font-mono, monospace); font-weight: 700; }
.cred { margin: 16px 0 0 !important; font-size: 18px !important; }
</style>

<!--
The answer is B. Linux is case-sensitive. This means that capital and small letters are different, so Essay.txt and essay.txt are two files.

Windows normally treats both names as the same name, so they cannot be in the same directory. This is called case-insensitive. Windows can change this for single directories, but it is not the normal setting.

This matters in practice. A web page that works on a Windows laptop can have missing pictures on a Linux server, because somebody wrote Photo.jpg in one place and photo.jpg in another.
-->

---
minutes: 3.5
---

# Practice: build the path

<PathBuild />

<!--
Each task describes where a file is, and the path is built from left to right, from the root to the file. One part in every task is not needed.

Windows 1: C:\Users\Ana\Documents\essay.docx. The extra part is Windows.

Linux 1: /home/ana/Pictures/cat.jpg. The extra part is C:, because Linux has no drive letters.

Linux 2: /media/usb/report.pdf. The extra part is home, because the file is on the USB stick and not in a home directory.
-->

---
minutes: 2
---

# Full path or short path?

You are in the directory <span class="mono">/home/ana</span>. You need **essay.docx**.

<div class="cols">
<div class="card blue">

### Absolute path

Starts at the **root**

<span class="mono">/home/ana/Documents/essay.docx</span>

Works from **everywhere**

</div>
<div class="card orange">

### Relative path

Starts **where you are now**

<span class="mono">Documents/essay.docx</span>

Works only **from here**

</div>
</div>

<div class="callout">Absolute: the full mailing address. Relative: “second door on the left”.</div>

<style>
.mono { font-family: var(--slidev-font-mono, monospace); font-size: 20px; font-weight: 700; }
</style>

<!--
An absolute path starts at the root. It describes the complete way, so it always leads to the same file. A relative path starts at the directory where you are now, which is called the current directory. It is shorter, but it only works from the right place.

In the example, the current directory is /home/ana. From there, the relative path Documents/essay.docx is enough. From another directory, the same relative path would lead to a different place or to nothing.

On Linux, it is easy to see the difference: an absolute path begins with a slash. On Windows, a full path begins with a drive letter and a backslash, for example C:\.

If you ask for the way in a building, "second door on the left" is a relative description. It is only correct if you stand at the right place.
-->

---
minutes: 2
---

# Good names save you time

<div class="cols">
<div class="card blue">

### Do

- One directory **per class**
- Clear names: <span class="mono">comp1500-hw3.docx</span>
- Know **where** you save a file

</div>
<div class="card orange">

### Do not

- <span class="mono">final-final2-NEW.docx</span>
- Everything on the desktop
- These characters on Windows:<br><span class="mono">&lt; &gt; : " / &#92; | ? *</span>

</div>
</div>

<div class="callout"><b>Think:</b> why can a file name not contain <span class="mono">&#92;</span> or <span class="mono">/</span> on Windows?</div>

<p class="cred">Source: <a href="https://learn.microsoft.com/en-us/windows/win32/fileio/naming-a-file" target="_blank">Microsoft Learn, Naming Files, Paths, and Namespaces</a></p>

<style>
.mono { font-family: var(--slidev-font-mono, monospace); font-size: 20px; font-weight: 700; }
.cred { margin: 10px 0 0 !important; font-size: 18px !important; }
</style>

<!--
A clear structure saves time. One directory per class, with a clear name for every file, makes it easy to find homework again after some weeks. A name such as final-final2-NEW does not say what is inside or which version is the last one.

Windows does not allow nine characters in names: less than, greater than, colon, double quote, slash, backslash, vertical bar, question mark and asterisk. On Linux, only the slash is not allowed among the characters on a keyboard, but simple names avoid problems when files move between systems.

The answer to the question: these characters separate the parts of a path. If a name contained a backslash, the computer could not know if it is part of the name or the beginning of the next step.
-->

---
minutes: 10
---

# Now on a real computer

<div class="card">

**Watch for these five things:**

1. The **root** of the tree
2. The **home directory** of the user
3. The full **path** of one file
4. The **ending** of a file name
5. The place where a **USB stick** appears

</div>

<div class="callout">Which of them look different on Windows and on Linux?</div>

<!--
This part shows the directory structure on a real computer.

On Windows, the program File Explorer shows the drives below This PC. A click on drive C: opens its root. The home directory is in Users. A click into the address bar at the top shows the full path of the open directory. The endings of file names can be made visible in the View menu.

On Linux, the file manager shows the home directory first. The root of the tree is usually under a name such as Other Locations or Computer. Hidden files have names that begin with a period.

The differences: the root is a drive letter on Windows and a slash on Linux. The home directory is in C:\Users or in /home. The path has backslashes or slashes. A USB stick gets a letter on Windows and appears as a directory on Linux. The endings of file names are the same on both systems.
-->

---
minutes: 1
---

# Four ideas to take home

- Directories form a **tree** that starts at the **root**
- A **path** is the address of a file
- **Windows**: one tree per drive, with <span class="mono">&#92;</span>
- **Linux**: one tree for everything, with <span class="mono">/</span>

<style>
.mono { font-family: var(--slidev-font-mono, monospace); font-weight: 700; }
</style>

<!--
Four ideas summarize the lecture. Directories contain files and other directories, and together they form a tree that starts at the root. A path is the address of a file, and it lists every step from the root to the file. Windows has one tree for every drive and uses the backslash. Linux has one tree for everything and uses the slash.
-->

---
hide: true
minutes: 0
---

# How directories connect to CS2023

| In this lecture | CS2023 knowledge unit |
| --- | --- |
| Files, names and types | OS-Files 1 (KA Core) |
| A USB stick joins the tree | OS-Files 2 (KA Core) |
| Directory structures; a path identifies a file | OS-Files 6 (KA Core) |
| Directories keep track of file locations | OS-Files 9 (KA Core) |
| Keeping data as a basic job of an OS | OS-Purpose 2 (CS Core) |

- **Dispositions:** meticulous

<p class="small">Numbers are topic numbers. Checked against the CS2023 Body of Knowledge (csed.acm.org). Introductory coverage; not full CS Core or KA Core treatment.</p>

<style>
.slidev-layout.slidev-layout table { font-size: 20px; }
.slidev-layout.slidev-layout .small { font-size: 18px; }
</style>

<!--
How this lecture maps to Computer Science Curricula 2023 (CS2023), checked against the Body of Knowledge published at csed.acm.org.

OS-Files: topic 1 is the concept of a file, topic 2 is file system mounting, topic 6 is file system structures, including directory structures and methods for uniquely identifying files, and topic 9 is the implementation of directories to track file location. OS-Purpose, topic 2, is universal operating system functions, including the persistence of data.

The coverage is introductory and does not complete any CS2023 unit.

Sources of the lecture: Microsoft Learn (Naming Files, Paths, and Namespaces; Directory Management; KNOWNFOLDERID; Case sensitivity), the Filesystem Hierarchy Standard 3.0 by the Linux Foundation, the Linux manual pages hier(7) and path_resolution(7), the GNOME help for hidden files, and the File System Programming Guide by Apple.
-->

---
minutes: 0.5
---

# Next time: networks

<div class="cols">
<div class="card blue">

### Coming up

**Network structures**: how computers are connected to each other

</div>
<div class="card orange">

### Try this at home

Choose one file on your computer. Write down its **full path** and draw the tree from the root to the file.

</div>
</div>

<!--
The next lecture is about networks: how computers are connected to each other.

The take-home exercise: choose one file, write down its full path, and draw the tree from the root to this file. For C:\Users\Ana\Documents\essay.docx, the drawing has five boxes in a line: the root, Users, Ana, Documents and the file.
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
