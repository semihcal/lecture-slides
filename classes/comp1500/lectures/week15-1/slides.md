---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1500 – Artificial Intelligence, Part 2
info: |
  How can a program learn something that nobody wrote down? You will compare
  two spam filters, train a tiny model that tells apples from oranges, look
  inside a neural network, and see why biased data makes unfair programs.
layout: cover
minutes: 0.5
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1500</div>

# AI, Part 2: <span class="hl">How Machines Learn</span>

<p class="cover-course">Introduction to Computer Science</p>

<div class="cover-topics">
  <span>Learning from data</span>
  <span>Testing</span>
  <span>Neural networks</span>
  <span>Fairness</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
<path d="M44 40 V272 H290" fill="none" stroke="#475569" stroke-width="7" stroke-linecap="round" /><path d="M56 166 H286" stroke="#0f172a" stroke-width="6" stroke-dasharray="16 11" />
    <g fill="#3730a3"><circle cx="86" cy="232" r="15" /><circle cx="124" cy="206" r="15" /><circle cx="160" cy="240" r="15" /></g>
    <g fill="#c2410c"><path d="M190 88 l19 34 h-38 Z" /><path d="M234 50 l19 34 h-38 Z" /><path d="M262 104 l19 34 h-38 Z" /></g>
  </svg>
</div>
</div>

<!--
This is the second of two lectures about artificial intelligence, AI. The first lecture explained what AI is and showed its history. Today we look inside: how can a machine learn from examples?

The drawing shows a plot with two groups of points and a dashed line between them. Later, we will draw such a line for apples and oranges. This line is a small machine learning model.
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
These are the same four goals as in the last lecture. Today we reach all of them.

The third goal is the practical one: we train and test a small model, step by step.

AI is the CS2023 knowledge area Artificial Intelligence. SEP is Society, Ethics, and the Profession.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# Rules or learning?

Two ways to build a smart program.

<!--
Part 1 compares programs that follow written rules with programs that learn from examples. Then it explains how AI, machine learning and deep learning belong together.
-->

---
minutes: 2.5
---

# Two ways to build a smart program

<div class="cols">
<div class="card blue">

### Rules

- People write **if-then** rules
- Easy to check
- Misses **new** cases

</div>
<div class="card orange">

### Learning

- The program finds **patterns** in examples
- Handles messy cases
- Needs **good data**

</div>
</div>

<div class="callout">Both are ordinary programs. A learning program <b>adjusts itself</b> from data.</div>

<!--
There are two ways to build a smart program.

Rules: people write down their knowledge as if-then rules. The expert systems of the 1980s worked like this. The good side: we can read and check every rule. The bad side: somebody must think of every case.

Learning: this is called machine learning. Nobody writes the rules. The program gets many examples with the right answers, and it adjusts itself until it finds the pattern. The good side: it can handle messy cases that nobody wrote down. The bad side: it is only as good as its examples.

A learning program is still an ordinary program. In principle, a Turing machine could run it. "Learning" means that it changes some numbers that it stores.

An everyday comparison: you can learn a language with grammar rules, or by listening to many people.
-->

---
minutes: 2.5
---

# Catching spam in two ways

<SpamLab />

<!--
Four emails go through two spam filters. The results are examples made for this lecture.

The first filter has one rule, written by a person: if the email contains the words "free money", it is spam. The second filter learned from many emails that people had marked as spam or not spam.

"Get free money now!" is spam. Both filters are right.

"Get fr3e m0ney now!" is spam, too. But the rule looks for the exact words, so it misses the email. For every new trick, somebody must write a new rule. The learning filter has seen many such tricks.

"Campus talk: how free money scams work" is a good email. The rule blocks it, because it contains the two words. The learning filter also looks at the other words.

"Lunch at noon?" is a good email. Both filters are right.

People help the learning filter: every click on "Report spam" is one more example with a label. A real learning filter also makes mistakes, but usually fewer than a few simple rules.
-->

---
minutes: 2
---

# AI contains ML, ML contains deep learning

<svg viewBox="0 0 860 300" role="img" aria-label="Three boxes inside each other. The outer box is artificial intelligence. Inside it is machine learning. Inside that is deep learning." text-anchor="middle" fill="#0f172a">
  <rect x="6" y="6" width="848" height="288" rx="18" fill="#f1f5f9" stroke="#475569" stroke-width="3" />
  <text x="430" y="46" style="font-size: 23px; font-weight: 700; text-anchor: middle; fill: #0f172a">Artificial intelligence (AI): tasks we call intelligent</text>
  <rect x="66" y="70" width="728" height="206" rx="18" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" />
  <text x="430" y="112" style="font-size: 23px; font-weight: 700; text-anchor: middle; fill: #0f172a">Machine learning (ML): learns from data</text>
  <rect x="136" y="138" width="588" height="116" rx="18" fill="#fed7aa" stroke="#c2410c" stroke-width="3" />
  <text x="430" y="190" style="font-size: 23px; font-weight: 700; text-anchor: middle; fill: #0f172a">Deep learning</text>
  <text x="430" y="222" style="font-size: 21px; font-weight: 600; text-anchor: middle; fill: #0f172a">neural networks with many layers</text>
</svg>

<div class="callout">Every deep learning system is AI. But not every AI is deep learning.</div>

<style>
.slidev-layout svg { width: 100%; margin: 4px 0 16px; }
</style>

<!--
People often mix up these three words. They are like boxes inside boxes.

The outer box is artificial intelligence: the whole field. It includes every technique that makes computers do tasks that we call intelligent, also programs with written rules.

The middle box is machine learning, ML: the part of AI where programs learn patterns from data.

The inner box is deep learning: the part of machine learning that uses neural networks with many layers. It is used for face recognition, speech recognition and chatbots.

An everyday comparison: every apple is a fruit, and every fruit is food. But not all food is fruit.
-->

---
minutes: 2
---

# Practice: which box fits best?

<SortIt
  :bins="['AI, but not ML', 'ML, but not deep', 'Deep learning']"
  :items="[
    { text: 'Chess program with only written rules', bin: 0, why: 'It is smart, but it does not learn.' },
    { text: 'One line that splits apples and oranges', bin: 1, why: 'It learns one number from data. No layers.' },
    { text: 'Chatbot built on a huge neural network', bin: 2, why: 'Many layers, trained on a lot of text.' },
    { text: 'Face unlock with a many-layered network', bin: 2, why: 'Many layers find edges, shapes, then faces.' },
  ]"
/>

<!--
The practice question asks for the smallest box that fits.

A chess program with only written rules is AI, but it is not machine learning. It does not learn from data.

One line that splits apples and oranges is machine learning. Its position comes from the data. It is not deep learning, because there is no network with many layers. We will build exactly this model in a few minutes.

A chatbot built on a huge neural network is deep learning.

Face unlock with a many-layered network is deep learning, too.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# How a machine learns

Let&rsquo;s train a model: apple or orange?

<!--
Part 2 is the main example of the lecture. We train and test a tiny machine learning model that tells apples from oranges.
-->

---
minutes: 2.5
---

# Four words you need

<svg viewBox="0 0 860 120" role="img" aria-label="Features go into training data, training data makes a model, and the model makes a prediction." text-anchor="middle" fill="#0f172a">
  <defs><marker id="ml1" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#0f172a" /></marker></defs>
  <rect x="4" y="14" width="182" height="86" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="95" y="53" style="font-size: 22px; font-weight: 700">Features</text><text x="95" y="78" style="font-size: 18px">what we measure</text>
  <rect x="228" y="14" width="182" height="86" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="319" y="53" style="font-size: 22px; font-weight: 700">Training data</text><text x="319" y="78" style="font-size: 18px">with answers</text>
  <rect x="452" y="14" width="182" height="86" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="543" y="53" style="font-size: 22px; font-weight: 700">Model</text><text x="543" y="78" style="font-size: 18px">the pattern</text>
  <rect x="676" y="14" width="180" height="86" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="766" y="53" style="font-size: 22px; font-weight: 700">Prediction</text><text x="766" y="78" style="font-size: 18px">a new answer</text>
  <path d="M189 57 H225" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#ml1)"/>
  <path d="M413 57 H449" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#ml1)"/>
  <path d="M637 57 H673" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#ml1)"/>
</svg>

- **Features:** the weight and the bumpiness of a fruit
- **Training data:** fruits with a **label**, such as &ldquo;apple&rdquo;
- **Model:** the pattern that the program learned
- **Prediction:** its answer for a **new** fruit

<style>
.slidev-layout svg { width: 100%; margin: 4px 0 16px; }
</style>

<!--
Machine learning has four important words.

Features are the facts that we measure. For our fruits, we use the weight in grams and the bumpiness of the skin. The bumpiness goes from 0, very smooth, to 10, very bumpy.

Training data are examples for which we already know the right answer. This answer is called the label: "This one is an apple."

The model is the pattern that the program learns from the training data. In the end, it is only a rule with some numbers in it.

A prediction is the answer of the model for a new example.

A comparison: you learn to recognize birds with a bird book. The features are the size, the color and the beak. The training data is the book with the names. The model is what you have in your head at the end. The prediction is the name that you give to a bird that you have never seen before.
-->

---
minutes: 1.5
---

# Training data: ten labeled fruits

<div class="cols">
<div>

| Weight | Bumpiness | Label |
| --- | --- | --- |
| 130 g | 2 | apple |
| 150 g | 3 | apple |
| 160 g | 1 | apple |
| 170 g | 2 | apple |
| 180 g | 3 | apple |

</div>
<div>

| Weight | Bumpiness | Label |
| --- | --- | --- |
| 190 g | 7 | orange |
| 200 g | 8 | orange |
| 215 g | 6 | orange |
| 230 g | 9 | orange |
| 245 g | 7 | orange |

</div>
</div>

<div class="callout">Two <b>features</b> and one <b>label</b> for each fruit. Do you see a pattern?</div>

<style>
.slidev-layout.slidev-layout table { font-size: 22px; }
</style>

<!--
This is our training data: ten fruits. Each fruit has two features, weight and bumpiness, and one label, the right answer. The numbers are made up for this lecture.

The left table shows five apples. They weigh from 130 to 180 grams, and their bumpiness is from 1 to 3.

The right table shows five oranges. They weigh from 190 to 245 grams, and their bumpiness is from 6 to 9.

In a table, a pattern is hard to see. In a picture, it is much easier. So the next slide draws the fruits.
-->

---
minutes: 2
---

# In a plot, we see two groups

<FruitLab mode="data" />

<!--
Each fruit is now one point. The weight goes from left to right, and the bumpiness goes from bottom to top. Apples are blue circles, and oranges are orange triangles. The apples are low on the left, and the oranges are high on the right.

There are two simple ways to split the groups.

Split by weight: a line between 180 and 190 grams works, but the gap is only 10 grams. A slightly heavier apple would already be on the wrong side.

Split by bumpiness: a line between 3 and 6 works, too, and this gap is wide. So we choose bumpiness for our model.

To choose good features is an important part of machine learning.
-->

---
minutes: 2
---

# A new fruit: look at its neighbors

<FruitLab mode="near" />

<!--
A new fruit arrives, and nobody tells us the label. It is the white diamond with the question mark.

A very simple method is: find the training examples that are nearest, and copy their label. This is called the nearest-neighbor method. Here we use the three nearest fruits, and they vote.

Fruit 1 weighs 205 grams and has bumpiness 6. All three neighbors are oranges, so the prediction is orange.

Fruit 2 weighs 155 grams and has bumpiness 2. All three neighbors are apples, so the prediction is apple.

Fruit 3 weighs 185 grams and has bumpiness 5. It is between the groups. Two neighbors are oranges and one is an apple. So the prediction is orange, but we are less sure.

"Nearest" means the distance in the picture.
-->

---
minutes: 3
---

# Train the model: move the line

<FruitLab mode="line" />

<!--
This is another way to learn: find a line that separates the groups. Everything above the line is called orange. Everything below is called apple.

The line starts at 8. This is much too high, and four oranges are on the wrong side. A ring marks each mistake.

When we move the line down, there are fewer mistakes. From 5.5 down to 3, there are none. We choose 4.5, because it is in the middle of the gap between 3 and 6.

The button "Computer: one step" shows how a program does it. It counts the mistakes, moves the line a little, and counts again. This is training.

Now we have our model: if the bumpiness is above 4.5, predict orange. Otherwise, predict apple. It is a rule with one number. But no person wrote the number 4.5 into the program. It comes from the data.
-->

---
minutes: 3
---

# Test it on fruit it has never seen

<FruitLab mode="test" />

<!--
A model must be tested with new examples, not with the ones from the training. Otherwise, it could just remember the answers. The new examples are called the test set.

There are four test fruits:

165 grams, bumpiness 2: the model predicts apple. This is right.

220 grams, bumpiness 8: the model predicts orange. This is right.

140 grams, bumpiness 3: the model predicts apple. This is right.

210 grams, bumpiness 4: the model predicts apple, but it is an orange with a very smooth skin. This is wrong.

Three of four are correct, so the accuracy is 75 percent.

How could we improve the model? We could add smooth oranges to the training data. We could also use both features: this fruit weighs 210 grams, and all heavy fruits in our training data are oranges. Or we could add a new feature, such as the color.

Real systems are tested with thousands of examples. Almost no model is right all the time.
-->

---
minutes: 2
---

# Overfitting: memorizing is not learning

<div class="cols">
<div class="card orange">

### The memorizer ✗

- Knows **last year&rsquo;s exam** by heart
- Fails the **new** questions

</div>
<div class="card blue">

### The learner ✓

- Understands the **idea**
- Does well on **new** questions

</div>
</div>

<div class="callout"><b>Overfitting:</b> great on the training data, bad on new data.</div>

<!--
Two students prepare for an exam with the exam from last year.

The memorizer learns every answer by heart. With last year's exam, this student gets 100 percent. But this year, the questions are new, and the student fails.

The learner understands the ideas. This student does well on both exams.

A model can have the same problem. If it fits the training data too closely, it also learns every small accident in the data. This is called overfitting. The model looks perfect on the training data, but it is bad on new data.

In our fruit example, a line that goes in a zigzag around every single fruit would be overfitting. A simple straight line works better for new fruit.

Only a test with new data shows the difference between a memorizer and a learner.
-->

---
minutes: 1
---

# Quiz: a model with two scores

<div class="cols center">
<div>

A model is right on **100%** of its training photos, but only on **60%** of new photos.<br><br>What happened?

</div>
<div>

<Quiz
  :options="['It needs no more tests', 'It is overfitting', 'It learned the idea very well']"
  :answer="1"
  explain="It memorized the photos. The score on new data counts."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is the second one: the model is overfitting.

It is perfect on the training photos, but much worse on new photos. So it memorized the training photos and did not learn the general pattern.

The score on new data is the important one, because the model will be used for new data.
-->

---
minutes: 4
---

# Think, pair, share: our fruit model

<div class="card blue">

1. A new fruit: **150 g, bumpiness 8**. What does our model say? Do you agree?
2. Why must we test with fruit that the model has **never seen**?
3. Name an app that learned from **your** data. Which data?

</div>

<!--
Possible answers:

1. The bumpiness is 8. This is above 4.5, so the model predicts orange. But 150 grams is very light for an orange in our data. It could be a different fruit, for example a small bumpy lemon. Our model can only say apple or orange, because it has never seen anything else.

2. A model can memorize its training data. Only new data shows if it learned the pattern.

3. There are many answers. A music app learns from the songs that you skip or play again. A map app learns about traffic from the speed of many phones. A keyboard learns the words that you often write.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# Inside machine learning

Three ways to learn, and one famous kind of model.

<!--
Part 3 shows the three main ways in which machines learn. Then we look inside a neural network.
-->

---
minutes: 2.5
---

# Three ways a machine can learn

| Type | Learns from | Example |
| --- | --- | --- |
| **Supervised** | examples **with answers** | spam filter, our fruit model |
| **Unsupervised** | data **without answers**: it finds groups | grouping similar songs |
| **Reinforcement** | trying, with **rewards** | playing games, walking robots |

<div class="callout">Like: studying with an answer key, sorting photos, learning to ride a bike.</div>

<style>
.slidev-layout.slidev-layout table { font-size: 22px; }
</style>

<!--
There are three main ways in which a machine can learn.

Supervised learning uses examples with the right answers, like our fruits with their labels. Spam filters and face recognition often work this way. It is like studying with an answer key.

Unsupervised learning gets data without answers. The program finds groups by itself. For example, it groups songs that are similar. It is like sorting a pile of photos when nobody tells you the groups.

Reinforcement learning means learning by trying. The program gets a reward for a good result and a penalty for a bad one. Programs that play games and robots that learn to walk use it. It is like learning to ride a bike: you fall, and you try again.
-->

---
minutes: 1.5
---

# Practice: how does it learn?

<SortIt
  :bins="['Supervised', 'Unsupervised', 'Reinforcement']"
  :items="[
    { text: '1,000 X-ray images, labeled by doctors', bin: 0, why: 'The labels are the right answers.' },
    { text: 'A store groups customers by habits', bin: 1, why: 'Nobody tells it the groups.' },
    { text: 'A robot gets points when it stays upright', bin: 2, why: 'The points are the reward.' },
  ]"
/>

<!--
1,000 X-ray images, labeled by doctors: supervised learning. The doctors give the right answers.

A store groups customers with similar habits: unsupervised learning. Nobody tells the program which groups exist.

A robot gets points when it stays upright: reinforcement learning. The points are the reward.
-->

---
minutes: 3
---

# A neural network learns our fruits

<NeuronLab />

<!--
A neural network is a model with many small units in layers. The units are called neurons. The idea comes from the brain, but only very loosely. Each neuron takes numbers in, multiplies them with the strengths of the connections, adds them up, and passes a number on.

The diagram shows three layers. The two input neurons get the features: the weight and the bumpiness. The three hidden neurons combine them. The two output neurons give a score for apple and a score for orange. The higher score is the prediction.

This is a real network that runs in the slide. It learns with our ten training fruits. The two percentages are its answer for a new fruit with 205 grams and bumpiness 6.

Before the training, the strengths are more or less random, and only 4 of 10 fruits are right. In each round, the program changes every strength a little, so that the answers fit better. After four rounds, all ten fruits are right. With more rounds, the network becomes more sure that the new fruit is an orange.

A thick line is a strong connection. A dashed line counts against the neuron that it goes to.

Learning is only this: many numbers are changed a little, again and again.

"Deep" learning means that there are many hidden layers. Large networks have billions of connections. With photos, such a network can find edges first, then shapes, and then faces.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 4</div>

# Limits and responsibility

What can go wrong, and who is responsible?

<!--
Part 4 is about the limits of AI. It also shows why the choice of the data is a question of fairness.
-->

---
minutes: 3.5
---

# Bad data in, unfair results out

Programs guessed the gender of people in photos. How often were they **wrong**?

<div class="bias">
<b>Lighter-skinned men</b><span class="bar"><i style="width: 2.4%"></i></span><strong>under 1%</strong>
<b>Darker-skinned women</b><span class="bar"><i class="o" style="width: 100%"></i></span><strong>up to 35%</strong>
</div>

- **Likely reason:** too few photos of darker-skinned women in the data
- **Discuss:** who should check a model **before** it is used?

<p class="small">Source: Buolamwini and Gebru, <a href="https://proceedings.mlr.press/v81/buolamwini18a.html" target="_blank">&ldquo;Gender Shades&rdquo;</a>, 2018</p>

<style>
.bias { display: grid; grid-template-columns: auto 1fr auto; gap: 14px 18px; align-items: center; margin: 14px 0 18px; padding: 16px 20px; border: 2px solid #cbd5e1; border-radius: 12px; background: #fff; }
.bias .bar { height: 30px; border-radius: 6px; background: #f1f5f9; }
.bias i { display: block; height: 100%; border-radius: 6px; background: #3730a3; } .bias .o { background: #c2410c; }
.slidev-layout.slidev-layout .small { margin: 6px 0 0; font-size: 18px; }
</style>

<!--
A model learns from its training data, including the gaps. If one group of people is missing in the data, the model usually works worse for this group.

The example is a real study from 2018, "Gender Shades", by Joy Buolamwini and Timnit Gebru. They tested three commercial programs that guess the gender of a person in a photo. For men with lighter skin, at most 0.8 percent of the answers were wrong. For women with darker skin, up to 34.7 percent were wrong. That is about one in three.

The bars show the two numbers. The first bar is very short, and the second one is long.

Why did this happen? The companies did not say which photos they used for the training. But the researchers looked at two well-known photo collections for testing such programs. About 80 and 86 percent of the people in them had lighter skin. So a likely reason is that people with darker skin were often missing in the data.

Our fruit model had the same problem: it never saw a smooth orange, so it was wrong about one. For fruit, this is not important. But for police work, loans or jobs, such mistakes can harm people.

Who should check a model? Possible answers are the developers, the company, independent experts, the government, and the people who are affected. The ACM Code of Ethics says in principle 1.4: be fair and take action not to discriminate. Principle 2.5 says that computing professionals should evaluate systems carefully, including the possible risks.
-->

---
minutes: 2
---

# AI is still a program, with limits

- **Still a program:** no AI can solve the **halting problem**
- **Patterns, not understanding:** our model knows a number, not what an orange **is**
- **Wrong, but sure:** it always gives an answer, even when it is only guessing

<div class="card orange">

Show our model a **tennis ball**. It will say &ldquo;apple&rdquo; or &ldquo;orange&rdquo;. It cannot say &ldquo;I don&rsquo;t know&rdquo;.

</div>

<!--
There are three limits to remember.

First, every AI is a program on an ordinary computer. So the limits of computing are also true for AI. No AI can solve the halting problem for all programs.

Second, a model finds patterns, but it does not understand like a person. Our fruit model knows only one thing: is the bumpiness above 4.5? It does not know that an orange is sweet or that it grows on a tree.

Third, a model can be wrong and still look sure. Our fruit model must say apple or orange, also for a tennis ball. Chatbots have a similar problem. Sometimes they write false facts in a very convincing way. This is called hallucination. So important answers should be checked with another source.
-->

---
minutes: 1
---

# Four ideas about machine learning

1. **AI** contains **machine learning**, which contains **deep learning**
2. Learning means: find **patterns** in examples
3. Test a model on data it has **never seen**
4. **Biased data** makes unfair models

<!--
These are the four main ideas of the lecture, and they fit the four goals.

First, AI is the whole field. Machine learning is a part of it, and deep learning is a part of machine learning.

Second, a machine learning program finds patterns in examples. Often, the examples have labels.

Third, only a test with new data shows if the model really learned the pattern.

Fourth, if the data is biased, the results are unfair.
-->

---
hide: true
minutes: 0
---

# How machine learning connects to CS2023

| In this lecture | CS2023 knowledge unit |
| --- | --- |
| Learning types, simple model, overfitting | AI-ML 1, 3, 4 (CS Core) |
| Testing, accuracy, neural network | AI-ML 7, 8a (CS Core) |
| Gender Shades, biased data | AI-ML 9; AI-SEP 1, 3 (CS Core) |
| Rules, AI and its limits | AI-Introduction 1, 6; AL-Models 4 (CS Core) |

- **Dispositions:** collaborative, meticulous

<p class="small">Numbers are topic numbers. Checked against the CS2023 Body of Knowledge (csed.acm.org). Introductory coverage; not full CS Core or KA Core treatment.</p>

<style>
.slidev-layout.slidev-layout table { font-size: 20px; }
.slidev-layout.slidev-layout .small { font-size: 18px; }
</style>

<!--
How this lecture maps to Computer Science Curricula 2023 (CS2023), checked against the Body of Knowledge published at csed.acm.org.

AI-ML is Machine Learning. Topic 1 is the kinds of learning, topic 3 is a simple supervised model, topic 4 is overfitting, topic 7 is evaluation with separate test data, topic 8a is how neural networks work without the calculations, and topic 9 is ethics for machine learning. AI-SEP is Applications and Societal Impact: topic 1 includes data set bias, and topic 3 is about ethics and fairness. AI-Introduction 1 and 6 are the overview of AI and its impact. AL-Models 4 is decidability and halting.

Sources of the facts: J. Buolamwini and T. Gebru, "Gender Shades: Intersectional Accuracy Disparities in Commercial Gender Classification", Proceedings of Machine Learning Research 81, 2018; ACM Code of Ethics and Professional Conduct, 2018, principles 1.4 and 2.5. The fruit numbers and the emails are made up for teaching.

The coverage is introductory and does not complete any CS2023 unit.
-->

---
minutes: 0.5
---

# This was our last lecture!

<div class="cols">
<div class="card blue">

### Try this at home

Find an app that **recommends** things to you.

What data does it use? When is it **wrong**?

</div>
<div class="card orange">

### Look back

You started with **0 and 1**.

Now you know hardware, algorithms, networks, security, and **AI**. Well done!

</div>
</div>

<Credit />

<!--
There is no next lecture. This was the last one of the course.

The home exercise: many apps recommend videos, songs, products or friends. They often use what you watched, liked, bought or searched for. They can be wrong, for example when somebody else used your account, or when you bought a present for another person.

Looking back: the course began with algorithms and with bits, 0 and 1. Then came the processor, memory and assembly language, high-level languages, operating systems, networks and the internet, secret messages and security, ethics, the limits of computing, and artificial intelligence. All of these topics build on each other: an AI is a program that runs on hardware and works with bits.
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
