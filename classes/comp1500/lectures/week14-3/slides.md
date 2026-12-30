---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1500 – Artificial Intelligence, Part 1
info: |
  Face unlock, autocorrect, video picks: which of these use AI? You will play
  the judge in a Turing test, travel through seventy years of AI, and watch
  part of the film “The Thinking Machine”.
layout: cover
minutes: 0.5
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1500</div>

# AI, Part 1: <span class="hl">How Machines Learn</span>

<p class="cover-course">Introduction to Computer Science</p>

<div class="cover-topics">
  <span>Artificial intelligence</span>
  <span>Turing test</span>
  <span>History</span>
  <span>Film</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
<rect x="70" y="86" width="180" height="140" rx="28" fill="#e0e7ff" stroke="#3730a3" stroke-width="8" /><path d="M160 86 V48" stroke="#3730a3" stroke-width="8" /><circle cx="160" cy="40" r="14" fill="#c2410c" />
    <circle cx="122" cy="142" r="15" fill="#3730a3" /><circle cx="198" cy="142" r="15" fill="#3730a3" /><path d="M122 186 Q160 212 198 186" fill="none" stroke="#c2410c" stroke-width="9" stroke-linecap="round" />
    <path d="M46 134 V180 M274 134 V180" stroke="#3730a3" stroke-width="12" stroke-linecap="round" /><path d="M110 270 H210" stroke="#c7d2fe" stroke-width="16" stroke-linecap="round" />
  </svg>
</div>
</div>

<!--
This is the first of two lectures about artificial intelligence, AI. The topic of both lectures is how machines learn. Today is about what AI is and where it comes from. A large part of the lecture is a film about the history of AI.

The drawing shows a friendly robot face.
-->

---
minutes: 1
---

# Today&rsquo;s goals: four things you can do

<div class="card">

- **Tell** AI, machine learning and deep learning apart <span class="tag">AI</span>
- **Compare** rule-based and learning-based programs <span class="tag">AI</span>
- **Train and test** a tiny model by hand <span class="tag">AI</span>
- **Explain** how biased data leads to unfair results <span class="tag">SEP</span>

</div>

<!--
These four goals belong to both lectures about AI. Today we begin with the first one: what is AI? The next lecture explains machine learning, deep learning, the tiny model and biased data in detail.

AI is the CS2023 knowledge area Artificial Intelligence. SEP is Society, Ethics, and the Profession.
-->

---
minutes: 2.5
---

# Which of these use AI?

<SortIt
  :bins="['Uses AI', 'No AI']"
  :items="[
    { text: 'Spam filter', bin: 0, why: 'It learned from many emails what spam looks like.' },
    { text: 'Calculator', bin: 1, why: 'It follows fixed steps. It never has to guess.' },
    { text: 'Face unlock', bin: 0, why: 'It learned to recognize faces in pictures.' },
    { text: 'Autocorrect', bin: 0, why: 'It predicts which word you wanted to write.' },
    { text: 'Simple thermostat', bin: 1, why: 'One rule is enough: too cold, turn on the heat.' },
    { text: 'Video picks', bin: 0, why: 'It predicts what you will like from what you watched.' },
  ]"
/>

<!--
Six things from everyday life. Which ones use AI?

Spam filter: yes. It learned from many emails what spam looks like.

Calculator: no. It follows fixed steps and always gets the same result.

Face unlock: yes. It learned to recognize faces.

Autocorrect: yes. It predicts the word that you wanted to write.

Simple thermostat: no. It has one simple rule: if it is too cold, turn on the heat. Some modern "smart" thermostats also learn when people are at home, and these do use AI.

Video picks: yes. The program predicts what you will like from the videos that you and other people watched.

The border is not always clear. Experts do not always agree about what counts as AI.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# What is AI?

And how could we test it?

<!--
Part 1 explains what the words artificial intelligence mean. Then it shows a famous test for machines.
-->

---
minutes: 2
---

# AI: computers doing tasks we call smart

<div class="grid4">
<div class="card blue"><b>Seeing</b><br>face unlock, reading road signs</div>
<div class="card blue"><b>Language</b><br>translation, autocorrect, chatbots</div>
<div class="card blue"><b>Deciding</b><br>chess, planning a route</div>
<div class="card blue"><b>Predicting</b><br>recommendations, spam filters</div>
</div>

<div class="callout">We ask what a machine can <b>do</b>, not what it <b>feels</b>.</div>

<style>
.grid4 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
</style>

<!--
Artificial intelligence, AI, is the field of building computer systems that do tasks which normally need human intelligence.

There are four common groups of tasks. Seeing: face unlock and reading road signs. Language: translation, autocorrect and chatbots. Deciding: playing chess and planning a route. Predicting: recommendations, spam filters and the weather.

This definition is about behavior, not about feelings. Does a machine really think? That is a question for philosophy. Computer scientists mostly ask what a machine can do, and how well it does it.
-->

---
minutes: 2
---

# Practice: what kind of AI task is it?

<SortIt
  :bins="['Seeing', 'Language', 'Deciding', 'Predicting']"
  :items="[
    { text: 'A car reads a stop sign', bin: 0, why: 'It must understand a picture from a camera.' },
    { text: 'An app translates a menu into English', bin: 1, why: 'It works with words in two languages.' },
    { text: 'A program chooses its next chess move', bin: 2, why: 'It picks the best of many possible moves.' },
    { text: 'A shop shows “You may also like”', bin: 3, why: 'It guesses what you want to buy next.' },
  ]"
/>

<!--
A car reads a stop sign: seeing. The computer must understand a picture.

An app translates a menu: language. If the app reads the menu with the camera, it also needs seeing. Many real systems use several kinds of AI together.

A program chooses its next chess move: deciding.

A shop shows "You may also like": predicting. The program guesses what the customer wants next.
-->

---
minutes: 2
---

# Turing&rsquo;s test: is it a machine?

<svg viewBox="0 0 860 240" role="img" aria-label="A judge asks questions by text chat to two hidden partners, A and B. One is a person and one is a machine." text-anchor="middle" fill="#0f172a">
  <defs><marker id="ai1" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#0f172a" /></marker></defs>
  <rect x="6" y="72" width="210" height="92" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="111" y="114" style="font-size: 22px; font-weight: 700">Judge</text><text x="111" y="139" style="font-size: 18px">asks questions</text>
  <text x="430" y="30" style="font-size: 22px; font-weight: 600; text-anchor: middle; fill: #0f172a">Text chat only</text>
  <path d="M430 44 V230" fill="none" stroke="#475569" stroke-width="4" stroke-dasharray="10 9"/>
  <rect x="610" y="14" width="240" height="86" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="730" y="53" style="font-size: 22px; font-weight: 700">Partner A</text><text x="730" y="78" style="font-size: 18px">person or machine?</text>
  <rect x="610" y="142" width="240" height="86" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="730" y="181" style="font-size: 22px; font-weight: 700">Partner B</text><text x="730" y="206" style="font-size: 18px">person or machine?</text>
  <path d="M222 104 L604 58" fill="none" stroke="#0f172a" stroke-width="4" marker-start="url(#ai1)" marker-end="url(#ai1)"/>
  <path d="M222 134 L604 184" fill="none" stroke="#0f172a" stroke-width="4" marker-start="url(#ai1)" marker-end="url(#ai1)"/>
</svg>

- **Alan Turing, 1950:** &ldquo;Can machines think?&rdquo;
- If the judge **cannot tell** who is the machine, call it **intelligent**

<style>
.slidev-layout svg { width: 100%; margin: 4px 0 16px; }
</style>

<!--
We know Alan Turing from the last two lectures. In 1950, he published the paper "Computing Machinery and Intelligence". It begins with the question "Can machines think?"

The word "think" is hard to define. So Turing replaced the question with a game, the imitation game. Today we call it the Turing test.

The diagram shows a judge on the left. The judge chats with two hidden partners, A and B, only by text. One partner is a person, and the other one is a machine. The judge asks questions and must find out who is who.

If the judge cannot reliably tell the difference, then we should be ready to say that the machine behaves intelligently.

Text only is important. The judge should not see or hear the partners, because the test is about answers and not about looks.
-->

---
minutes: 2.5
---

# You are the judge: find the machine

<JudgeGame />

<!--
This is a small Turing test with three questions. The answers are made-up examples for this lecture, not answers from a real program.

Question 1: A is the machine. 3,482 times 67 is 233,294, and A knows it at once. But a clever machine could wait a little, or make a mistake on purpose. In Turing's own example, the machine takes about 30 seconds for an addition, and its answer is wrong.

Question 2: B is the machine. It is polite, but it does not say what it smelled. It only talks about smells in general.

Question 3: A is the machine. This one is hard, because A sounds very human. But a machine has no sister and no birthday cake. It can write such a sentence because people often write such sentences. The text does not have to be true.

So the test shows how well a machine can imitate a person. It does not show if the machine tells the truth.
-->

---
minutes: 1
---

# Quiz: a chatbot passes the test

<div class="cols center">
<div>

A chatbot passes the **Turing test**. What do we know for sure?

</div>
<div>

<Quiz
  :options="['It has feelings', 'It always tells the truth', 'It can imitate a person in a chat']"
  :answer="2"
  explain="The test checks only behavior in a text chat."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is the third one: it can imitate a person in a chat.

The test does not look inside the machine. So it says nothing about feelings. It also does not check facts, so a machine that passes can still give wrong answers.

This is one weakness of the Turing test. Another one: a machine can be very useful and never pass. A chess computer plays better than all people, but it cannot chat.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# Seventy years of AI

Big hopes, big disappointments, big success.

<!--
Part 2 is about the history of AI. After a short timeline, we watch a film.
-->

---
minutes: 2.5
---

# Seventy years of AI: booms and busts

<EventCards name="ai" :events="[
  { y: '1950', t: 'Turing test', say: 'Alan Turing asks: “Can machines think?” and describes his test.' },
  { y: '1956', t: '“AI” gets its name', say: 'Researchers meet for a summer workshop at Dartmouth College in the USA. Its topic: “artificial intelligence”.' },
  { y: '1970s', t: 'First AI winter', say: 'AI is slower than promised. The money for research dries up.' },
  { y: '1980s', t: 'Expert systems', say: 'Companies use programs with many if-then rules, written by human experts.' },
  { y: 'Late 1980s', t: 'Second AI winter', say: 'Again, the promises were too big. The money dries up a second time.' },
  { y: '1997', t: 'Deep Blue', say: 'A computer beats the world chess champion, Garry Kasparov, in a match.' },
  { y: '2012', t: 'Deep learning', say: 'Programs that learn from huge numbers of pictures are suddenly much better at recognizing them.' },
  { y: '2022', t: 'Chatbots', say: 'ChatGPT comes out in November. Soon, millions of people use AI chatbots.' },
]" />

<!--
1950: Alan Turing proposes his test.

1956: a summer workshop at Dartmouth College gives the field its name. John McCarthy and his colleagues used the words "artificial intelligence" in the proposal for this workshop, which they wrote in 1955. Early researchers had very big hopes.

1970s: progress was slower than promised. There was much less money for research. Such a time is called an AI winter.

1980s: expert systems were used in business. These programs contain many if-then rules, written down by human experts.

Late 1980s: expert systems were expensive and hard to keep up to date. The second AI winter began.

1997: the IBM computer Deep Blue beat the world chess champion Garry Kasparov.

2012: deep learning takes off. A neural network with many layers, trained with more than a million pictures, was much better at recognizing images than the older methods. The next lecture explains what a neural network is.

2022: ChatGPT was published on November 30, 2022. Chatbots with large language models became part of everyday life.

The pattern repeats: big promises, disappointment, and then new ideas.
-->

---
minutes: 1
---

# 1997: a computer wins at chess

<div class="cols wide-left center">
<div>

- **Deep Blue** was built by IBM
- **1996:** it loses the match against Garry **Kasparov**
- **1997:** it wins the second match
- It could play chess, and **nothing else**

</div>
<div class="db">

<img src="/deepblue.jpg" alt="Deep Blue: a tall black computer cabinet in a museum" />

<p class="small">Photo: <a href="https://commons.wikimedia.org/wiki/File:IBM_Deep_Blue_at_Computer_History_Museum_(9361685537).jpg" target="_blank">Anton Chiang</a>, <a href="https://creativecommons.org/licenses/by/2.0" target="_blank">CC BY 2.0</a></p>

</div>
</div>

<style>
.db { text-align: center; }
.db img { height: 330px; margin: 0 auto 6px; border-radius: 12px; }
.slidev-layout.slidev-layout .db .small { margin: 0; font-size: 18px; }
</style>

<!--
Deep Blue was a chess computer from IBM. In February 1996, it played six games against the world champion, Garry Kasparov. It won the first game, but it lost the match.

In May 1997, there was a second match of six games in New York. This time, Deep Blue won. It was the first time that a computer beat a world champion in a match under normal tournament rules.

Deep Blue could only play chess. It could not chat, drive a car or recognize a face. An AI that is good at one task only is often called narrow AI.

The photo shows a part of Deep Blue in the Computer History Museum: a tall black cabinet. The photo is by Anton Chiang, from Wikimedia Commons, with the licence CC BY 2.0.
-->

---
minutes: 30
---

# Watch: The Thinking Machine

<div class="video">

<iframe src="https://www.youtube-nocookie.com/embed/enWWlx7-t0k" title="The Machine That Changed the World, episode 4: The Thinking Machine" allow="fullscreen; encrypted-media; picture-in-picture" allowfullscreen></iframe>

<p class="small">&ldquo;The Machine That Changed the World&rdquo;, episode 4, 1992 (57 min). <a href="https://www.youtube.com/watch?v=enWWlx7-t0k" target="_blank">Watch on YouTube</a></p>

</div>

<style>
.video { text-align: center; }
.video iframe { display: block; height: 366px; aspect-ratio: 16 / 9; margin: 0 auto 8px; border: 1px solid #cbd5e1; border-radius: 14px; background: #0f172a; }
.slidev-layout.slidev-layout .video .small { margin: 0; font-size: 19px; }
</style>

<!--
"The Thinking Machine" is episode 4 of the documentary series "The Machine That Changed the World". The first lecture of this course used another episode of the same series.

The series is from 1992. This is important: the film was made before Deep Blue won, before deep learning and before chatbots. It shows what people thought about AI at that time.

The whole episode is 57 minutes long. The link under the video opens it on YouTube, so the rest can be watched at home.
-->

---
minutes: 2.5
---

# Discuss: 1992 and today

<div class="card blue">

1. What was **hard** for computers in the film?
2. Which of these things can AI do **today**?
3. Are we in a **boom** again? Could a new **winter** come?

</div>

<div class="callout">Talk with a partner, then share one idea.</div>

<!--
The questions compare the film from 1992 with today. There are many good answers, and they depend on the part of the film that was shown.

Question 1: in the history of AI, things that are easy for people were often hard for computers, for example recognizing objects, understanding everyday language, and common sense.

Question 2: today, AI programs recognize faces, translate texts and hold a conversation. They still make mistakes, and they can sound sure when they are wrong.

Question 3: nobody knows. Today many companies and people really use AI every day, which is different from the 1970s. But big promises are being made again, and we saw twice that hopes can be bigger than results.
-->

---
hide: true
minutes: 0
---

# How this AI lecture connects to CS2023

| In this lecture | CS2023 knowledge unit |
| --- | --- |
| What AI is, everyday examples | AI-Introduction 1, 6 (CS Core) |
| The Turing test and its flaws | AI-Introduction 3a (CS Core) |
| Timeline, Deep Blue, film | AI-Introduction 11 (Non-core) |

- **Dispositions:** collaborative, meticulous

<p class="small">Numbers are topic numbers. Checked against the CS2023 Body of Knowledge (csed.acm.org). Introductory coverage; not full CS Core or KA Core treatment.</p>

<style>
.slidev-layout.slidev-layout table { font-size: 20px; }
.slidev-layout.slidev-layout .small { font-size: 18px; }
</style>

<!--
How this lecture maps to Computer Science Curricula 2023 (CS2023), checked against the Body of Knowledge published at csed.acm.org.

AI-Introduction is Fundamental Issues. Topic 1 is the overview of AI problems and applications, topic 3a is the Turing test and its flaws, topic 6 is the overview of AI applications, growth and impact, and topic 11 is the history of AI. The goals about machine learning and biased data are taught in the next lecture.

Sources of the facts: A. M. Turing, "Computing Machinery and Intelligence", Mind, 1950; J. McCarthy and others, "A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence", 1955; Stanford University, One Hundred Year Study on Artificial Intelligence, "A Short History of AI", 2016; Stanford Encyclopedia of Philosophy, "Artificial Intelligence" and "The Turing Test"; IBM, "Deep Blue"; A. Krizhevsky, I. Sutskever and G. Hinton, "ImageNet Classification with Deep Convolutional Neural Networks", 2012; OpenAI, "Introducing ChatGPT", November 30, 2022; Wikipedia, "AI winter", for the years of the two winters.

The coverage is introductory and does not complete any CS2023 unit.
-->

---
minutes: 0.5
---

# Next time: AI, part 2

<div class="cols">
<div class="card blue">

### Try this at home

Watch the **rest of the film**.

Then count: how many times do you use **AI** in one day?

</div>
<div class="card orange">

### Think about it

A program can follow **rules** that people wrote. Or it can **learn** from examples.

Which way is better for finding spam?

</div>
</div>

<Credit />

<!--
The next lecture explains how machines learn.

The home exercise: AI is in many everyday things, for example face unlock, autocorrect, maps, recommendations, spam filters and voice assistants.

The question about spam leads to the next lecture. Written rules are easy to read and check, but spammers find ways around them. A program that learns from examples can also find new tricks, but it needs many good examples.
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
