---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1500 – Ethics in Computing
info: |
  A computer can do almost anything we tell it to do. But should it? You will
  learn simple tools for hard questions, and use them on two true stories: free
  music for everyone, and a phone system that spied on its own users.
layout: cover
minutes: 0.5
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1500</div>

# Just because we can, <span class="hl">should we?</span>

<p class="cover-course">Introduction to Computer Science</p>

<div class="cover-topics">
  <span>Ethics</span>
  <span>ACM Code</span>
  <span>Napster</span>
  <span>Privacy</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
<g stroke="#0f172a" stroke-width="8" stroke-linecap="round" fill="none"><path d="M160 60 V262" /><path d="M100 268 H220" /><path d="M60 96 L260 76" /></g>
    <g stroke="#475569" stroke-width="4" fill="none"><path d="M60 96 L28 176 M60 96 L92 176" /><path d="M260 76 L228 156 M260 76 L292 156" /></g>
    <path d="M18 176 H102 A42 34 0 0 1 18 176 Z" fill="#c7d2fe" stroke="#3730a3" stroke-width="5" /><path d="M218 156 H302 A42 34 0 0 1 218 156 Z" fill="#fed7aa" stroke="#c2410c" stroke-width="5" />
    <circle cx="160" cy="56" r="12" fill="#0f172a" /><g text-anchor="middle" style="font-size: 25px; font-weight: 700" fill="#0f172a"><text x="60" y="246">can</text><text x="260" y="226">should</text></g>
  </svg>
</div>
</div>

<!--
This lecture is about ethics in computing: how we decide what is right when we build and use technology.

The drawing shows a scale. On one side is the question "can we?", on the other side "should we?". The second question weighs more.
-->

---
minutes: 1
---

# Today you will learn to do four things

<div class="card">

- **Explain** how ethics differs from law <span class="tag">SEP</span>
- **Apply** two ethical lenses to a real case <span class="tag">SEP</span>
- **Weigh** privacy against security <span class="tag">SEP</span>
- **Connect** a case to the ACM Code of Ethics <span class="tag">SEP</span>

</div>

<!--
The four goals follow the lecture. We first learn how people judge right and wrong. Then we meet the ACM Code of Ethics, the rules that computing professionals gave themselves. After that, we use both on two true cases.

SEP is the CS2023 knowledge area Society, Ethics, and the Profession.
-->

---
minutes: 3
---

# Two different questions

<div class="cols">
<div class="card blue">

### Can we?

A **technical** question: what is possible?

</div>
<div class="card orange">

### Should we?

An **ethical** question: what is right?

</div>
</div>

- **Watch:** <a href="https://www.youtube.com/watch?v=yZjCQ3T5yXo" target="_blank">a one-minute clip from the film &ldquo;Office Space&rdquo;</a>
- The plan: a program takes a **fraction of a penny** from every payment
- Is it wrong if nobody notices?

<div class="callout">And the <b>Morris worm</b>: was it wrong?</div>

<!--
In computing, two questions are often mixed up. "Can we do it?" is a technical question. "Should we do it?" is an ethical question. This lecture is about the second one.

The clip is from the film Office Space and is a little over one minute long. Peter tells his girlfriend about a plan. A program will take fractions of a penny from each transaction of his company. He says that it is like taking pennies from the tray in a shop. The program is technically possible, and each person loses almost nothing. But is it right?

The Morris worm from the last lecture raises the same question. Robert Morris was able to write a worm, and he said that he did not want to do damage. The worm still slowed down thousands of computers. People can disagree about how wrong it was, but the court found him guilty.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# How we judge right and wrong

Two lenses and three tools for hard questions.

<!--
Part 1 explains what ethics is and introduces the tools for this lecture.
-->

---
minutes: 1.5
---

# Ethics is not the same as law

<svg viewBox="0 0 860 100" role="img" aria-label="Three boxes: law, social norms and ethics." text-anchor="middle" fill="#0f172a">
  <rect x="4" y="8" width="270" height="84" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="139" y="46" style="font-size: 22px; font-weight: 700">Law</text><text x="139" y="71" style="font-size: 18px">what society requires</text>
  <rect x="295" y="8" width="270" height="84" rx="10" fill="#fff" stroke="#0f172a" stroke-width="3" /><text x="430" y="46" style="font-size: 22px; font-weight: 700">Social norms</text><text x="430" y="71" style="font-size: 18px">what people expect</text>
  <rect x="586" y="8" width="270" height="84" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="721" y="46" style="font-size: 22px; font-weight: 700">Ethics</text><text x="721" y="71" style="font-size: 18px">how we decide what is right</text>
</svg>

- **Law:** you must pay for what you take from a shop
- **Social norm:** you do not talk loudly on the phone in a cinema
- **Ethics:** you give back a lost wallet, even if nobody saw you

<div class="callout">Careful: <b>legal</b> does not always mean <b>right</b>.</div>

<style>
.slidev-layout svg { width: 100%; margin: 4px 0 18px; }
</style>

<!--
Three things guide our behavior.

The law is what society requires. If you break it, you can be punished.

Social norms are what the people around you expect. A loud phone call in a cinema is usually not a crime, but others will be annoyed.

Ethics is how we decide what is right. You find a wallet and nobody sees you. What do you do, and why?

The three often agree, but not always. Something can be legal and still be wrong. For example, slavery was once legal in many countries. Also, new technology is often faster than the law. Then there is no law yet, and ethics is all we have.
-->

---
minutes: 1.5
---

# Practice: which question is it?

<SortIt
  :bins="['Can we?', 'Is it legal?', 'Should we?']"
  :items="[
    { text: 'Is our computer fast enough to recognize every face in a crowd?', bin: 0, why: 'This asks what is technically possible.' },
    { text: 'Does copyright law allow us to copy this song?', bin: 1, why: 'This asks what the law says.' },
    { text: 'Is it fair to watch workers through their webcams all day?', bin: 2, why: 'This asks what is right, even if a law allows it.' },
    { text: 'Is it right to sell the location of our users?', bin: 2, why: 'This asks what is right.' },
  ]"
/>

<!--
Each sentence is one of the three questions.

The speed of a computer is a technical question: can we?

Copyright law is about the law: is it legal?

Watching workers all day may be possible and may even be legal in some places. The question is whether it is fair, so it is an ethical question. Selling the location of users is an ethical question in the same way.
-->

---
minutes: 1.5
---

# Two lenses: outcomes and duties

<div class="cols">
<div class="card blue">

### Consequentialism

Judge an act by its **outcomes**

**Utilitarianism:** the greatest good for all people affected

</div>
<div class="card orange">

### Deontology

Judge an act by **duties and rights**

Intent matters. People are **never just a means**

</div>
</div>

<div class="callout">No lens is &ldquo;the best&rdquo;. Use more than one!</div>

<!--
A lens changes how you see something. Ethical theories work like lenses: they show different sides of the same case.

Consequentialism looks at the outcomes, also called consequences. An act is good if its results are good. The best-known form is utilitarianism. It asks for the greatest good for all people who are affected, not only for me.

Deontology looks at duties and rights. The word comes from the Greek word for duty. Some acts are wrong even if the result is good, for example lying. The intent, meaning what you wanted to do, matters. People must never be used only as a tool for a goal.

An example: is it okay to lie to a friend to make them happy? Outcomes: perhaps yes, because the friend feels good. Duties: no, because you should be honest.

No single lens is the best one. There are also other lenses, for example virtue ethics, which asks what a good person would do.
-->

---
minutes: 2.5
---

# Look through both lenses

<LensLab />

<!--
Choose a case, think about it, and then open both lenses.

The penny trick is the plan from the film. Outcomes: each person loses almost nothing, but the total is large, and people lose their trust in the company. Duties: it is stealing, whatever the amount is, and nobody was asked. Both lenses say no, but for different reasons.

The hidden bug: outcomes say that the cost is worth it, because many people are protected. Duties say that you must be honest. Both lenses say that you should tell the users.

The secret test is harder. A company changes what its users see and measures their feelings, but does not tell them. Outcomes: the results may help many people. Duties: the users are used as a means, because nobody asked them. Here the lenses can disagree. Then you need good reasons for your decision.
-->

---
minutes: 1.5
---

# Three tools for hard cases

1. **Dialectic:** argue **both sides** to understand more
2. **Analogy:** compare with a case that we **already agree on**
3. **Stakeholders:** ask **who gains** and **who loses**

<div class="card">

**Example:** may a teacher read your messages on a school laptop?

- **Analogy:** is it more like a school locker, or like a private letter?
- **Stakeholders:** students, parents, teachers, the school

</div>

<!--
Three tools help us when a case is difficult.

Dialectic means that you argue for both sides, one after the other. The goal is not to win. The goal is to understand the case better.

An analogy compares the new case with an old case that is already clear. Then we check what fits and what does not fit.

Stakeholders are all people who are affected by a decision. For each group, we ask what they gain and what they lose.

The example shows two of the tools. If the laptop is like a school locker, the school may perhaps look inside. If a message is like a private letter, it may not. The answer depends on which comparison fits better. We use dialectic in case 1, and analogies and stakeholders in case 2.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# The ACM Code of Ethics

Many professions have rules. Doctors do, and so do we.

<!--
Part 2 introduces the most important code of ethics for computing.
-->

---
minutes: 1
---

# A code for everyone in computing

- **Who wrote it?** ACM, a large professional society for computing
- **What is it?** The Code of Ethics and Professional Conduct, **2018**
- **For whom?** Professionals, teachers and **students**: also for you!
- **Core idea:** the **public good** always comes first

<p class="small">Read it: <a href="https://www.acm.org/code-of-ethics" target="_blank">ACM Code of Ethics</a></p>

<!--
ACM is the Association for Computing Machinery. It is a large professional society for people who work in computing.

Its code of ethics has the full name ACM Code of Ethics and Professional Conduct. The current version is from 2018.

The Code is for all computing professionals. It names current and future professionals, teachers and students, too.

The most important idea is that the public good always comes first. The public good means what is good for all people, not only for your company or for you.
-->

---
minutes: 3
---

# Twelve principles to act on

<AcmCode />

<!--
The page shows twelve principles from the ACM Code in shortened form. The numbers are the original numbers. A click on a principle shows an everyday example.

The seven blue ones are the general ethical principles, 1.1 to 1.7: contribute to society and human well-being, avoid harm, be honest and trustworthy, be fair and do not discriminate, respect the work of creators, respect privacy, and honor confidentiality.

The orange ones are professional duties. 2.3: know and respect the rules of your work. 2.5: evaluate computer systems and their risks thoroughly. 2.8: access systems only when you are authorized or when the public good requires it. 2.9: build systems that are secure and also usable. 3.7: take special care of systems that society relies on.

The full Code has more principles than these twelve.
-->

---
minutes: 2
---

# Practice: which principle is broken?

<SortIt
  :bins="['1.3 Be honest', '1.6 Respect privacy', '2.8 Get permission']"
  :items="[
    { text: 'A flashlight app secretly collects your contacts', bin: 1, why: 'It takes personal data that it does not need.' },
    { text: 'You log in to a friend&rsquo;s account because you know the password', bin: 2, why: 'Knowing a password is not the same as permission.' },
    { text: 'A company hides a serious bug from its customers', bin: 0, why: 'The customers get a false picture of the product.' },
    { text: 'An ad says that an app is 100% secure', bin: 0, why: 'No app is 100% secure, so the ad is not honest.' },
  ]"
/>

<!--
Each case breaks one principle most clearly. Often, more than one principle fits, and that is normal.

The flashlight app breaks 1.6, because a flashlight does not need your contacts. Because it does this secretly, it is also not honest.

The friend's account breaks 2.8. A password that you know is like a key that you found. It opens the door, but you still need permission.

The hidden bug breaks 1.3, and it can also cause harm, which is 1.2.

The ad breaks 1.3, because nobody can promise 100 percent security.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# Case 1: is sharing good?

Napster gave the world free music. Was that right?

<!--
Part 3 is the first case: Napster and the sharing of music files.
-->

---
minutes: 2
---

# Napster, 1999: how it worked

<NapsterFlow />

<!--
Napster was a program for sharing music, launched in June 1999. In that time, most people bought music on CDs.

The picture shows how it worked. User A wants a song. First, A asks the Napster server who has it. The server has a list of all users and their songs. Second, the server answers that User B has it. Third, the song file goes directly from B to A.

This is called peer-to-peer, because two equal computers talk to each other directly. The important point is that the song never passes through the Napster server. The server only knows who has it. This point became important in court.
-->

---
minutes: 1.5
---

# The record companies sued, and won

<div class="cols">
<div class="card blue">

### The facts

- Most of the shared music was **copyrighted**
- Many artists feared to lose income, but some liked Napster

</div>
<div class="card orange">

### Napster&rsquo;s defense

- &ldquo;We only **list** where the songs are&rdquo;
- &ldquo;The **users** are responsible, and it is **fair use**&rdquo;

</div>
</div>

<div class="callout">Napster lost in court and shut down its network in <b>July 2001</b>.</div>

<!--
Copyright means that the creator of a work decides who may copy it. Most of the music on Napster was protected by copyright, and nobody had paid for the copies. Many artists and record companies were angry. Some artists liked the publicity.

The record companies took Napster to court. Napster defended itself in two ways. It said that it only keeps a list and never copies a song itself. It also said that the copies of the users are fair use. Fair use is a rule in U.S. law that allows some copying without permission, for example a short quote in a review.

The court did not agree. In February 2001, the appeals court decided that Napster could be held responsible for the copying of its users. Napster shut down its network in July 2001.

The law gave an answer. But is it also the ethical answer?
-->

---
minutes: 3
---

# Weigh it: is copying OK?

<WeighIt />

<!--
This activity uses only one lens: outcomes. There are three arguments on each side. A click puts an argument on the scale.

Copying is OK: there are far more listeners than publishers, so more people are happy. Free copies are publicity, like songs on the radio. Many listeners buy the album later.

Copying is not OK: the sales of music fell in the long term. With less profit, less new music is made. And it encourages people to break the law.

If you count all six arguments, the scale is level. If you leave some out, it tips to one side. So the same lens can give two opposite answers. The result depends on what you count. In real life, the arguments also do not all have the same weight.

Therefore it is a good habit to ask: which argument did I forget?
-->

---
minutes: 1.5
---

# Dialectic: two sides, one new idea

<svg viewBox="0 0 860 120" role="img" aria-label="Thesis and antithesis lead to a synthesis." text-anchor="middle" fill="#0f172a">
  <defs><marker id="d1" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#0f172a" /></marker></defs>
  <rect x="4" y="16" width="250" height="88" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="129" y="56" style="font-size: 22px; font-weight: 700">Thesis</text><text x="129" y="81" style="font-size: 18px">fewer sales, less music</text>
  <rect x="300" y="16" width="250" height="88" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="425" y="56" style="font-size: 22px; font-weight: 700">Antithesis</text><text x="425" y="81" style="font-size: 18px">new fans, more concerts</text>
  <rect x="606" y="16" width="250" height="88" rx="10" fill="#fff" stroke="#0f172a" stroke-width="3" /><text x="731" y="56" style="font-size: 22px; font-weight: 700">Synthesis</text><text x="731" y="81" style="font-size: 18px">streaming and touring</text>
  <path d="M254 60 H296" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#d1)"/>
  <path d="M550 60 H602" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#d1)"/>
</svg>

- **Thesis:** falling sales mean that less music is made
- **Antithesis:** new artists find fans and earn money with concerts
- **Synthesis:** find a new way, for example **streaming**

<div class="callout">Each side makes the other side&rsquo;s argument better.</div>

<style>
.slidev-layout svg { width: 100%; margin: 4px 0 18px; }
</style>

<!--
Dialectic was one of our three tools. It has three steps.

The thesis is the first opinion: when sales fall, less music is made.

The antithesis is the opposite opinion: free music helps new artists. More people know them and buy tickets for their concerts.

The synthesis is a new idea that takes both sides seriously. People want easy access to all music, and artists need money. Today, streaming services such as Spotify try to give both: listeners pay a monthly price or hear ads, and artists get a part of the money. Many artists also earn money with concerts. Some artists say that their part is too small, so the discussion goes on.
-->

---
minutes: 2
---

# Case 1 and the ACM Code

| Principle | In this case |
| --- | --- |
| **1.5** Respect creators | Musicians decide about their work |
| **2.3** Know the rules | Copyright law also counts online |
| **1.1** Help society | Access to music is good for people, too |

<div class="card orange">

**Discuss:** AI programs learn from the work of artists. Is this the **new Napster**?

</div>

<style>
.slidev-layout.slidev-layout table { font-size: 22px; }
</style>

<!--
Three principles of the ACM Code fit the Napster case.

1.5 says that we should respect the work of creators. 2.3 says that we should know and respect the rules, such as copyright. 1.1 says that we should contribute to society, and access to music is good for people. So the principles can pull in different directions. The Code does not decide for us, but it helps us to ask the right questions.

The discussion question is about today. AI programs that make pictures, music or text learn from many works of people. Often, the creators were not asked or paid.

What is similar: creative works are used without permission, the technology is new, and the law is not yet clear everywhere. What is different: Napster users got an exact copy of a song, while an AI program usually makes something new in a similar style. There is no simple answer, and several court cases have dealt with this question.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 4</div>

# Case 2: the Athens affair

What happens when the police door is used by someone else?

<!--
Part 4 is the second case. It is about privacy and security.
-->

---
minutes: 1.5
---

# Wiretaps are built into the system

<div class="cols wide-left center">
<div>

- **Before:** a wiretap was a split in the wire
- **Now:** calls pass through computers
- **Lawful intercept:** with a court order, the police can listen. In many countries, phone companies **must** support it
- **Risk:** a built-in way to listen is also a **back door**

</div>
<div class="ph">
<img src="/exchange.jpg" alt="A technician stands among tall cabinets of circuit boards in a digital telephone exchange" style="height: 290px" />
<p>A digital telephone exchange, 1980s. Photo: <a href="https://commons.wikimedia.org/wiki/File:Ericsson_AXE_Phone_Exchange.jpg" target="_blank">Televerkets fotokontor</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank">CC0</a></p>
</div>
</div>

<style>
.ph img { display: block; margin: 0 auto; border-radius: 12px; }
.slidev-layout.slidev-layout .ph p { margin: 6px 0 0; font-size: 18px; line-height: 1.35; color: #475569; }
</style>

<!--
A wiretap means that somebody secretly listens to a phone call. In the past, a technician connected a second wire to the phone line.

Today, phone calls pass through computers. The photo shows a digital telephone exchange from the 1980s. The tall cabinets are full of circuit boards that connect the calls.

The police may listen to a suspect if a judge allows it. This is called lawful intercept. In many countries, phone companies must build this function into their systems. In the United States, a law from 1994 requires it.

The problem is that a built-in way to listen is a kind of back door. In the last lecture, we saw a back door in the login program of Unix. If the wrong person finds the door, they can listen, too.
-->

---
minutes: 1.5
---

# Athens: the wiretap was hijacked

- **Who was tapped?** About **100** leaders of Greece, even the **prime minister**
- **How?** The attackers misused the **built-in** wiretap system
- **Who did it?** Unknown for years. In 2015, Greece issued an **arrest warrant**

<div class="callout">Does a built-in wiretap make us <b>safer</b>?</div>

<p class="small">Read more: <a href="https://spectrum.ieee.org/the-athens-affair" target="_blank">&ldquo;The Athens Affair&rdquo;, IEEE Spectrum, 2007</a></p>

<!--
This is a true story from Greece in 2004 and 2005. Somebody secretly put software into the computers of the phone company Vodafone Greece. The software copied the phone calls of about 100 people. Among them were the prime minister, several ministers, the mayor of Athens and business people.

The attackers did not have to build a wiretap system. It was already there, as a function for the police. They only had to switch it on secretly.

For years, nobody knew who did it. In 2015, Greek authorities issued an arrest warrant for an American intelligence official. An arrest warrant means that somebody is suspected. It is not a proof in court.

The question on the slide is the heart of this case. The function was built to make people safer, but it was used against the government itself.
-->

---
minutes: 1.5
---

# Analogy 1: record every conversation?

<div class="cols">
<div class="card blue">

### ✓ What fits

- Both are **private** communication
- Recordings invite **abuse**

</div>
<div class="card orange">

### ✗ What does not fit

- Society accepts **some** phone taps
- A phone company sits **in the middle**

</div>
</div>

<div class="callout">We need an analogy with a <b>middleman</b>.</div>

<!--
Now we use the second tool, the analogy.

Imagine that every conversation at your kitchen table is recorded, just in case the police need it later. Most people would say no. Is a wiretap in the phone system the same thing?

Some parts fit. Both are private talks, and recordings can be misused in both cases.

Other parts do not fit. Most people accept that the police may listen to some phone calls, if a judge allows it. And in a phone call there is a third party in the middle: the phone company.

So this analogy is useful, but not good enough. We need one with a middleman, a person or company in the middle.
-->

---
minutes: 1.5
---

# Analogy 2: banks report payments

<div class="cols">
<div class="card blue">

### ✓ What fits

- Banks report **suspicious** payments
- An honest **middleman** helps the police
- Reports show **links** between suspects

</div>
<div class="card orange">

### ✗ What does not fit

- Banks **start** the report themselves
- They give **names and dates**, not private talks

</div>
</div>

<div class="callout">One possible answer: keep <b>call records</b>, but do not record <b>calls</b>.</div>

<!--
The second analogy has a middleman: the bank. In many countries, banks must report suspicious payments to the authorities, for example very large amounts of cash.

What fits: the bank is an honest company in the middle that helps the police. The reports can show links between suspects, because they show who paid whom.

What does not fit: banks start the report themselves, while a wiretap starts with the police. And banks give names, dates and amounts. They do not give the content of private talks.

From this comes a possible compromise. The phone company keeps call records: who called whom, when, and for how long. It does not record what the people said. But call records also tell a lot about a person, for example how often somebody calls a doctor. So this answer can be discussed, too.
-->

---
minutes: 1.5
---

# Three options, two stakeholders

| Option | Police | The public |
| --- | --- | --- |
| **1. Require** wiretaps | Best: saves time and money | Risk: abuse by the state or hackers |
| **2. No** wiretaps | Less effective | More privacy, less protection |
| **3. Report only** | Somewhat less effective | A middle ground |

<div class="callout">Every option <b>helps one side</b> and <b>costs the other</b>.</div>

<style>
.slidev-layout.slidev-layout table { font-size: 22px; }
</style>

<!--
Now we use the third tool: stakeholders. The table compares three options for two groups.

Option 1: the law requires built-in wiretaps. This is best for the police, because it is fast and cheap. For the public, there is a risk. The state or hackers can misuse the system, as in Athens.

Option 2: no built-in wiretaps. The police have a harder job. People have more privacy, but may be less protected from crime.

Option 3: report only. The phone company gives records, but no content. The police get less than in option 1, and the public keeps more privacy.

No option is perfect for everybody. There are also more stakeholders, for example the phone companies, journalists and other countries.
-->

---
minutes: 3.5
---

# Think, pair, share: choose an option

1. Which of the **three options** would you choose: require wiretaps, no wiretaps, or report only?
2. Which **stakeholder** was most important for you, and why?
3. Which **ACM principle** supports your choice?

<div class="cols">
<div class="card">

**1.6** Respect privacy<br>
**2.5** Check the risks: who else could use it?

</div>
<div class="card">

**2.9** Build secure systems<br>
**3.7** Take special care of vital systems

</div>
</div>

<!--
The three options are: 1. require built-in wiretaps, 2. no wiretaps, 3. report only.

There is no single correct answer. A good answer names a choice, the people it helps, the people it costs something, and a reason.

The four principles fit this case. 1.6, respect privacy, speaks against wiretaps that are too easy to use. 2.5, evaluate the risks, asks who else could use the system. 2.9 asks for systems that are robustly secure. 3.7 asks for special care of systems that society relies on, and a phone network is such a system.

An example of an answer: "I choose option 3. The public was most important for me, because everybody uses a phone. Principle 1.6 supports this, because the content of the calls stays private."

An example for option 1: "I choose option 1, because the police can stop dangerous crimes. But principle 2.9 says that the system must be very secure, and every use must be recorded."
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 5</div>

# Your ethics first-aid kit

Five questions that work for almost every case.

<!--
Part 5 puts all the tools together in one short list.
-->

---
minutes: 1
---

# Paramedic ethics: five questions

1. Who are the **stakeholders**?
2. What does each one **gain or lose**?
3. Which **duties and responsibilities** matter?
4. Is there a **similar situation** that we already understand?
5. **Decide**, or argue both sides again

<div class="callout">Like first aid: a few clear steps that help you to <b>start</b>.</div>

<!--
Paramedics are the people in an ambulance. They have a short list of steps for an emergency. The name "paramedic ethics" comes from a 1992 article by W. Robert Collins and Keith W. Miller, "Paramedic ethics for computer professionals".

The five questions put our tools in order. Questions 1 and 2 are the stakeholder tool and look at the outcomes. Question 3 looks at duties. Question 4 is the analogy. Question 5 is the decision, or another round of dialectic.

The list does not give an automatic answer. It makes sure that we do not forget something important.
-->

---
minutes: 4
---

# Your turn: two cases from last time

<div class="cols">
<div class="card blue">

### The Morris worm

An &ldquo;experiment&rdquo; that slowed down **thousands** of computers

</div>
<div class="card orange">

### Thompson&rsquo;s compiler

A back door that he later **explained** to everybody

</div>
</div>

Choose one case. Answer the **five questions**. Which **ACM principles** fit?

<WorkTimer :minutes="3" />

<!--
Possible answers for the Morris worm:

1. Stakeholders: Robert Morris, the owners and users of the computers, the people who repaired them, and all users of the internet.
2. Gain and loss: Morris wanted to learn something. The others lost time, money and trust. A gain is that people started to take security more seriously.
3. Duties: do not enter systems without permission, test carefully, and tell people quickly when something goes wrong.
4. Similar situation: somebody tries the doors of all houses in a city to show that many are open, and breaks some of them.
5. Decision: most people say that it was wrong, even if he did not want to do damage. ACM principles 1.2 avoid harm, 2.5 check the risks, and 2.8 get permission.

Possible answers for Thompson's compiler:

1. Stakeholders: Thompson, his colleagues, the users of Unix, and all programmers.
2. Gain and loss: everybody learned an important lesson about trust. If the back door had spread widely, many users would have lost their security. Thompson later said that he once let other people take his compiler in a controlled way, to see if they would find the trick.
3. Duties: be honest, and protect the users.
4. Similar situation: a locksmith explains in public how a lock can be opened.
5. Decision: teaching about the danger is good. Using the back door on other people without asking them would be wrong. ACM principles 1.3 be honest, 1.1 help society, and 2.8 get permission.
-->

---
minutes: 1.5
---

# Ethics in your life as a student

- **Integrity:** give credit for code and words that you use
- **Generative AI:** be honest about how you use it
- **Privacy:** protect the data that people give you
- **Inclusion:** build things that everyone can use

<div class="card">

**Example:** your app shows errors only in red. A user who cannot see red misses them. Add a **word** or a symbol!

</div>

<!--
Ethics is not only for big court cases. It is part of your life as a student.

Integrity: if you use code or words of other people, say where they come from.

Generative AI: follow the rules of each course, and be honest about what the AI did and what you did.

Privacy: if you make a survey or an app, collect only the data that you need, and keep it safe.

Inclusion: people are different. Some do not see well, some cannot use a mouse, some have a slow internet connection. Good software works for all of them. The example shows a small change that helps: a word or a symbol next to the color.
-->

---
minutes: 1
---

# Four ideas about ethics

1. Ethics asks **&ldquo;should we?&rdquo;** The law alone does not answer it
2. Use **two lenses**: outcomes and duties
3. **Dialectic, analogy and stakeholders** make hard cases clearer
4. The ACM Code says: the **public good** comes first

<!--
These are the four main ideas of the lecture.

First, "can we?" and "should we?" are different questions, and something legal can still be wrong.

Second, look at each case through more than one lens.

Third, the three tools help when the lenses disagree.

Fourth, the ACM Code puts the public good first.
-->

---
hide: true
minutes: 0
---

# How ethics connects to CS2023

| In this lecture | CS2023 knowledge unit |
| --- | --- |
| Ethics, law and social norms | SEP-Ethical-Analysis 4 (CS Core) |
| Two lenses, stakeholders | SEP-Ethical-Analysis 2 (CS Core); 7, 9 (KA Core) |
| Napster, copyright and AI | SEP-IP 1 (CS Core); 8, 10, 12 (KA Core) |
| Wiretaps and privacy | SEP-Privacy 1, 4 (CS Core) |
| ACM Code of Ethics; can we, should we? | SEP-Professional-Ethics 4, 5 (CS Core) |

- **Dispositions:** collaborative, meticulous

<p class="small">Numbers are topic numbers. Checked against the CS2023 Body of Knowledge (csed.acm.org). Introductory coverage; not full CS Core or KA Core treatment.</p>

<style>
.slidev-layout.slidev-layout table { font-size: 20px; }
.slidev-layout.slidev-layout .small { font-size: 18px; }
</style>

<!--
How this lecture maps to Computer Science Curricula 2023 (CS2023), checked against the Body of Knowledge published at csed.acm.org.

SEP-Ethical-Analysis: topic 2 is ethical theories and decision-making, topic 4 is why ethics is important in computing and how it differs from laws and social norms, topic 7 is stakeholder analysis, and topic 9 is an introduction to ethical frameworks. SEP-IP: topic 1 is intellectual property rights, topic 8 is limitations such as fair use, topic 10 is piracy, and topic 12 is systems that use the data of others. SEP-Privacy: topic 1 is widespread data collection including surveillance systems, and topic 4 is civil liberties and privacy rights. SEP-Professional-Ethics: topic 4 is codes of ethics such as the one of the ACM, and topic 5 includes the question whether something should be built, not only whether it is possible.

Sources of the facts: ACM Code of Ethics and Professional Conduct, 2018; A&M Records v. Napster, 239 F.3d 1004 (9th Cir. 2001), and its summary by the U.S. Copyright Office; Encyclopedia.com, Napster (shutdown in July 2001); V. Prevelakis and D. Spinellis, "The Athens Affair", IEEE Spectrum, 2007; J. Bamford, The Intercept, 28 September 2015, and Courthouse News Service, 16 November 2017 (arrest warrant); European Court of Human Rights, press release on the case Tsalikidis and Others v. Greece, 2017 (the wiretaps); K. Thompson, quoted by R. Cox in "Running the Reflections on Trusting Trust Compiler", 2023 (the controlled test); 47 U.S. Code § 1002 (lawful intercept in the United States); W. R. Collins and K. W. Miller, "Paramedic ethics for computer professionals", Journal of Systems and Software, 1992; Wikipedia article on Napster.

The coverage is introductory and does not complete any CS2023 unit.
-->

---
minutes: 0.5
---

# Next time: Turing machines

<div class="cols">
<div class="card blue">

### Try this at home

Choose an app on your phone. Ask the **five questions** about it.

Who gains? Who loses?

</div>
<div class="card orange">

### Think about it

Can a machine with only a **paper tape** and a few **rules** solve the same problems as your laptop?

</div>
</div>

<Credit />

<!--
The next lecture is about Turing machines, a very simple model of a computer.

The first exercise uses the five questions of paramedic ethics. For example, a free app with ads: the user gains a free app, the company earns money, and the user pays with attention and data.

The second question is the topic of the next lecture. The surprising answer is yes: with enough tape and time, a Turing machine can compute everything that a laptop can compute.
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
