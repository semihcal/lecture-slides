---
theme: ../../../../theme
addons:
  - ../addon
title: COURSE 0000 – Topic
info: |
  Two or three plain sentences, addressed to students, on what this lecture
  covers. They appear on the home page card.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COURSE 0000</div>

# The lecture's main idea, with <span class="hl">one phrase</span> highlighted

<p class="cover-course">Course Name</p>

<div class="cover-topics">
  <span>Topic one</span>
  <span>Topic two</span>
  <span>Topic three</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <!-- A small drawing of the lecture's main idea. Indigo #3730a3 for names
       and references, orange #c2410c for objects. Replace this example. -->
  <svg viewBox="0 0 320 320">
    <defs>
      <marker id="cover-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto">
        <path d="M0,0 L10,5 L0,10 z" fill="#3730a3" />
      </marker>
    </defs>
    <path d="M118 160 L 208 160" fill="none" stroke="#3730a3" stroke-width="4" marker-end="url(#cover-arrow)" />
    <rect x="8" y="134" width="110" height="52" rx="26" fill="#eef2ff" stroke="#3730a3" stroke-width="3" />
    <text x="63" y="168" text-anchor="middle" class="cover-art-name">name</text>
    <rect x="212" y="104" width="104" height="112" rx="24" fill="#fff7ed" stroke="#c2410c" stroke-width="3" />
    <text x="264" y="168" text-anchor="middle" class="cover-art-obj">Object</text>
  </svg>
</div>
</div>

<!--
This lecture covers ... (one or two sentences on the topics, in order).

The drawing on the right shows ... (describe it in words).
-->

---
minutes: 1
---

# By the end of today, you can do N things

<div class="card">

- **Trace** ... <span class="tag">SDF</span>
- **Compare** ... <span class="tag">FPL</span>
- **Predict** ... <span class="tag">FPL</span>

</div>

<!--
The objectives: ... (restate each one in plain words). The tags are CS2023 knowledge area codes: SDF is Software Development Fundamentals, FPL is Foundations of Programming Languages.
-->

---
minutes: 2
---

# Predict first: what does this code print?

<div class="cols wide-left center">
<div>

```java
int x = 5;
int y = x;
y++;
System.out.println(x);
```

<p class="small">Decide with a neighbor, then click an answer.</p>

</div>
<div>

<Quiz
  :options="['5', '6', 'Compile error']"
  :answer="0"
  explain="Why this answer is right, in one sentence."
/>

</div>
</div>

<!--
The code sets x to 5, copies it into y, and adds one to y. It prints 5: y holds its own copy of the value, so changing y does not change x.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# First part of the lecture

One sentence that sets it up.

<!--
Part 1 covers ... (one sentence).
-->

---
minutes: 2
---

# A slide title is a full statement of the idea

<div class="cols center">
<div>

- One idea per slide
- About 25 words of body text
- **Bold** each new term

</div>
<div class="mem" role="img" aria-label="A box named name with an arrow pointing to an object.">
  <div class="mem-row"><span class="mem-name">name</span><span class="mem-arrow"></span><span class="mem-obj">object</span></div>
</div>
</div>

<div class="callout">The one-line takeaway.</div>

<!--
Explain the idea in 2 to 4 plain sentences, as a student reading the notes would need it. Describe the diagram in words: the box named name has an arrow pointing to a separate object.
-->

---
minutes: 2
---

# Five things to remember from today

- ...

<!--
A summary of the lecture's main points, one sentence each.
-->

---
hide: true
minutes: 0
---

# How this lecture connects to CS2023

<div class="card small" style="color: var(--c-ink)">

- **Primary areas:** ...
- **Related area:** ...
- **Competency:** ...
- **Dispositions:** ...
- **Society and ethics:** ...
- **Accessibility:** labeled diagrams, text alternatives, full speaker notes

</div>

<p class="small">Indicative mapping. Introductory coverage; not full CS Core or KA Core treatment.</p>

<!--
How this lecture maps to Computer Science Curricula 2023 (CS2023). The mapping is indicative: introductory coverage, not full CS Core or KA Core treatment.
-->

---
minutes: 1
---

# Next time: the next topic

<div class="cols">
<div class="card blue">

### Next time

- ...

</div>
<div class="card orange">

### Reminders

- ...

</div>
</div>

<Credit />

<!--
Next time: ... Reminders: ...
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
