---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1500 – How the Internet Began
info: |
  From four computers in 1969 to billions today. You will watch the first
  network grow on a map, meet the people who connected the networks, and find
  out why the internet and the web are not the same.
layout: cover
minutes: 0.5
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1500</div>

# How the internet <span class="hl">began</span>

<p class="cover-course">Introduction to Computer Science</p>

<div class="cover-topics">
  <span>ARPANET</span>
  <span>TCP/IP</span>
  <span>The web</span>
  <span>Growth</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
<g stroke="#3730a3" stroke-width="7"><path d="M80 110 L70 230 M80 110 L160 250 M70 230 L160 250 M80 110 L240 80" /></g>
    <g stroke="#0f172a" stroke-width="5"><circle cx="80" cy="110" r="36" fill="#c7d2fe" /><circle cx="70" cy="230" r="36" fill="#c7d2fe" /><circle cx="160" cy="250" r="36" fill="#c7d2fe" /><circle cx="240" cy="80" r="36" fill="#fed7aa" /></g>
    <g text-anchor="middle" style="font-size: 30px; font-weight: 700"><text x="80" y="121">2</text><text x="70" y="241">3</text><text x="160" y="261">1</text><text x="240" y="91">4</text><text x="236" y="190" style="font-size: 40px">1969</text></g>
  </svg>
</div>
</div>

<!--
This lecture tells the history of the internet. The last three lectures explained how the internet works. This one explains where it came from.

The drawing shows the first four computers of the ARPANET in 1969, with the lines between them.
-->

---
minutes: 1
---

# Today you will learn to do four things

<div class="card">

- **Put in order** the main steps from ARPANET to the web <span class="tag">SEP</span>
- **Explain** why networks needed a common protocol <span class="tag">NC</span>
- **Tell apart** the internet and the web <span class="tag">NC</span>
- **Read** a graph of very fast growth <span class="tag">SEP</span>

</div>

<!--
There are four goals: put the main steps from ARPANET to the web in order, explain why networks needed a common protocol, tell the internet and the web apart, and read a graph of very fast growth.

SEP is the CS2023 code for Society, Ethics and the Profession, which includes the history of computing. NC is Networking and Communication.
-->

---
minutes: 1.5
---

# Make a guess: which is older?

<div class="cols center">
<div>

**The internet** or **the web**?

You use both every day. When did they start?

</div>
<div>

<Quiz
  :options="['The web is older', 'The internet is older', 'They are the same']"
  :answer="1"
  explain="The network started in 1969, the web only around 1990."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is B. The network that became the internet started in 1969. The web was invented at the end of the 1980s and released in 1991, more than 20 years later.

Many people use the two words for the same thing, but they are different. The internet is the network that connects computers. The web is one service that uses this network. Part 3 comes back to this.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# The first network

1957 to 1969: from a satellite to four computers.

<!--
Part 1 tells how the first network, the ARPANET, was planned and built.
-->

---
minutes: 2.5
---

# It started with a satellite

<EventCards name="start" :events="[
  { y: '1957', t: 'Sputnik', say: 'The Soviet Union launches the first satellite. The USA is surprised and worried.' },
  { y: '1958', t: 'ARPA', say: 'The answer: the US Department of Defense starts ARPA, an agency for new research.' },
  { y: '1966–67', t: 'A plan', say: 'Larry Roberts at ARPA designs a network, the ARPANET. RAND and NPL (UK) had similar ideas.' },
  { y: '1969', t: 'A contract', say: 'The company BBN gets the job: build special computers that send packets.' },
]" />

<div class="callout">The goal was <b>research</b>: share computers that were rare and very expensive.</div>

<!--
In 1957, the Soviet Union launched Sputnik, the first satellite. It was a metal ball about as wide as a beach ball, 58 centimeters, and it sent simple radio beeps. The United States did not want to fall behind. In 1958, it founded ARPA, the Advanced Research Projects Agency, in the Department of Defense.

In 1966 and 1967, Larry Roberts of ARPA designed a computer network, the ARPANET. Leonard Kleinrock had worked on the mathematics of such networks. The RAND Corporation in the United States and the National Physical Laboratory in the United Kingdom worked on similar ideas.

In January 1969, the company Bolt Beranek and Newman, BBN, received the contract to build the packet switching computers, called IMPs.

Computers were rare and very expensive then. With a network, researchers in one city could use a computer in another city.
-->

---
minutes: 2
---

# The IMP: grandparent of the router

<div class="cols center">
<div>

- **IMP** = *Interface Message Processor*
- One IMP stood next to each big computer
- It sent and received the **packets**
- As big as a refrigerator!

<div class="callout">Today, a small box at home does this job: your <b>router</b>.</div>

</div>
<div class="ph">
<img src="/imp.jpg" alt="A gray metal cabinet, as tall as a refrigerator, with rows of switches and the sign Interface Message Processor" style="height: 344px" />
<p>An IMP. Photo: <a href="https://commons.wikimedia.org/wiki/File:BBN_Interface_Message_Processor_CHM.agr.jpg" target="_blank">ArnoldReinhold</a>, <a href="https://creativecommons.org/licenses/by/4.0" target="_blank">CC BY 4.0</a></p>
</div>
</div>

<style>
.ph img { display: block; margin: 0 auto; border-radius: 12px; }
.slidev-layout.slidev-layout .ph p { margin: 6px 0 0; font-size: 18px; line-height: 1.35; color: #475569; }
</style>

<!--
IMP stands for Interface Message Processor. Each place in the ARPANET got one. The big computer of the university was connected to the IMP, and the IMPs were connected to each other with telephone lines.

This was a good idea, because all the big computers were different. They did not have to understand each other's hardware. Each one only had to talk to its own IMP.

The photo shows an IMP in the Computer History Museum in California. It is a gray metal cabinet with switches and lamps. The job of an IMP is the job of a router today: read the address of a packet and send it on.
-->

---
minutes: 2
---

# Autumn 1969: four computers

<div class="cols center">
<div>

| | Place | Computer |
| --- | --- | --- |
| 1 | **UCLA**, September | Sigma 7 |
| 2 | **Stanford** (SRI), October | SDS 940 |
| 3 | **Santa Barbara**, November | IBM 360/75 |
| 4 | **Utah**, December | PDP-10 |

</div>
<div>

<svg viewBox="0 0 360 250" role="img" aria-label="Four places connected by lines: UCLA, Stanford and Santa Barbara form a triangle, and Utah is connected to Stanford." text-anchor="middle" fill="#0f172a">
  <path d="M90 60 L280 60 M90 60 L70 200 M90 60 L270 200 M70 200 H270" fill="none" stroke="#3730a3" stroke-width="5" />
  <circle cx="270" cy="200" r="36" fill="#c7d2fe" stroke="#3730a3" stroke-width="4" /><text x="270" y="211" style="font-size: 30px; font-weight: 700">1</text>
  <circle cx="90" cy="60" r="36" fill="#c7d2fe" stroke="#3730a3" stroke-width="4" /><text x="90" y="71" style="font-size: 30px; font-weight: 700">2</text>
  <circle cx="70" cy="200" r="36" fill="#c7d2fe" stroke="#3730a3" stroke-width="4" /><text x="70" y="211" style="font-size: 30px; font-weight: 700">3</text>
  <circle cx="290" cy="60" r="36" fill="#fed7aa" stroke="#c2410c" stroke-width="4" /><text x="290" y="71" style="font-size: 30px; font-weight: 700">4</text>
</svg>

</div>
</div>

<div class="callout">Four <b>different</b> computers. The IMPs made them work together.</div>

<style>
.slidev-layout.slidev-layout table { font-size: 21px; }
.cols svg { width: 100%; }
</style>

<!--
The first four places were three universities and one research institute. UCLA, the University of California, Los Angeles, was the first. Its IMP was connected on September 2, 1969. The Stanford Research Institute, SRI, followed in October, the University of California, Santa Barbara in November, and the University of Utah in December.

Each place had a different computer: an SDS Sigma 7, an SDS 940, an IBM 360/75 and a DEC PDP-10.

The drawing shows the lines. Places 1, 2 and 3 are all connected to each other, like a triangle. Place 4, Utah, is connected only to place 2, Stanford. If this one line breaks, Utah is cut off.
-->

---
minutes: 2
---

# The first message was “LO”

<div class="cols center">
<div>

- October 29, 1969, in the evening
- UCLA wants to type **LOGIN** on the computer in Stanford
- **L** arrives. **O** arrives. **G** … crash!
- About an hour later, it worked

<div class="callout">Even the first message had a bug. Do not give up when yours has one, too.</div>

</div>
<div class="ph">
<img src="/imp-log.jpg" alt="A handwritten page with the title IMP LOG. An entry at 22:30 says: Talked to SRI, host to host" style="height: 316px" />
<p>The logbook, 22:30: “Talked to SRI Host to Host”. Photo: <a href="https://commons.wikimedia.org/wiki/File:The_IMP_Log_The_Very_First_Message_Sent_on_the_Internet_(6293913865).jpg" target="_blank">A. Adams</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0" target="_blank">CC BY-SA 2.0</a></p>
</div>
</div>

<style>
.ph img { display: block; margin: 0 auto; border-radius: 12px; }
.slidev-layout.slidev-layout .ph p { margin: 6px 0 0; font-size: 18px; line-height: 1.35; color: #475569; }
</style>

<!--
On October 29, 1969, the student Charley Kline at UCLA tried to log in to the computer at the Stanford Research Institute. He wanted to type the word LOGIN. The letters L and O arrived, and then the other computer crashed. So the first message on the network was "LO". After a repair, the login worked later that evening.

The photo shows a page of the logbook. The entry at 22:30, which is 10:30 at night, says "Talked to SRI Host to Host".

Source: Leonard Kleinrock's page at UCLA about the first message.
-->

---
minutes: 4
---

# Explore: the network grows

<ArpaMap />

<!--
The map shows the ARPANET in six years. One dot stands for an area, which can have several computers. The map is simplified from the original maps, and it does not show every place and every line.

In 1969, there are four places in the West. In 1970, the first lines cross the country, and MIT, Harvard and BBN in the Boston area join. RAND and SDC near Los Angeles join too. In 1971, the Midwest follows, with the University of Illinois, Case in Cleveland and Carnegie in Pittsburgh. In 1973, satellites connect Hawaii and Norway, and London is connected through Norway. In 1979, there are many ways across the country. In 1983, the network has more than 500 computers.

The numbers of computers are 4, 9, 23, 35, 188 and 562. They come from Hobbes' Internet Timeline. Its count for 1973 is from January, and the satellite links came later that year.

Early on, the computers used the protocol NCP, the Network Control Protocol. On January 1, 1983, all of them switched to TCP/IP.
-->

---
minutes: 9.5
---

# Watch: the pioneers tell the story

<div class="video">

<iframe src="https://www.youtube-nocookie.com/embed/VkmSjfPfXXI" title="How the Internet Began, with Vint Cerf and Leonard Kleinrock" allow="fullscreen; encrypted-media; picture-in-picture" allowfullscreen></iframe>

<p class="small">“How the Internet Began” (9:09), National Science and Media Museum. <a href="https://www.youtube.com/watch?v=VkmSjfPfXXI" target="_blank">Watch on YouTube</a></p>

</div>

<style>
.video { text-align: center; }
.video iframe { display: block; height: 366px; aspect-ratio: 16 / 9; margin: 0 auto 8px; border: 1px solid #cbd5e1; border-radius: 14px; background: #0f172a; }
.slidev-layout.slidev-layout .video .small { margin: 0; font-size: 19px; }
</style>

<!--
In this video of the National Science and Media Museum, Vint Cerf and Leonard Kleinrock talk about the years from 1969 to 1983. Kleinrock's laboratory at UCLA was the first place on the ARPANET. Cerf developed TCP/IP together with Bob Kahn.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# The 1970s: inventing

Email, Ethernet and one common protocol.

<!--
Part 2 is about the 1970s. In this decade, many things were invented that we still use today.
-->

---
minutes: 3
---

# Explore the 1970s

<EventCards name="seventies" :events="[
  { y: '1971', t: '15 places', say: '15 places with 23 computers are on the ARPANET now.' },
  { y: '1972', t: 'Email and chat', say: 'Ray Tomlinson&rsquo;s email becomes a hit. He chose the @ sign. The first computer chat happens too.' },
  { y: '1973', t: 'Ethernet', say: 'Bob Metcalfe at Xerox PARC invents Ethernet. We still use it for cables today.' },
  { y: '1974', t: 'TCP', say: 'Vint Cerf and Bob Kahn describe how to connect different networks: the internet idea.' },
  { y: '1976', t: 'A royal email', say: 'Queen Elizabeth II sends an email, long before most people have heard of it.' },
  { y: '1978', t: 'TCP + IP', say: 'TCP is split in two: TCP takes care of the data, IP takes care of the addresses.' },
  { y: '1978', t: 'First spam', say: 'A salesperson of the company DEC sends the first advertising email to many people.' },
  { y: '1979', t: 'About 200', say: 'The ARPANET has about 200 computers. Many other small networks start.' },
]" />

<!--
In 1971, the ARPANET connected 15 places with 23 computers. Ray Tomlinson of BBN wrote the first network email program in 1971, and in 1972 email became a success on the ARPANET. He chose the @ sign because it means "at": a person at a computer. In 1972, there was also the first chat between two computers.

In 1973, Bob Metcalfe developed Ethernet at the research center Xerox PARC. In 1974, Vint Cerf and Bob Kahn published their paper about TCP. In 1976, Queen Elizabeth II sent an email. In 1978, TCP was split into TCP and IP, and an employee of the computer company DEC sent the first known commercial spam. By the end of 1979, there were 188 computers on the ARPANET, about 200. Many small company networks appeared, and they could not talk to each other.

Sources: Hobbes' Internet Timeline and the Internet Society's "A Brief History of the Internet".
-->

---
minutes: 2
---

# Many networks, no common language

<div class="cols center">
<div>

- **Problem 1:** every network had its own rules
- **Problem 2:** the old protocol (NCP) could not repair **lost packets**
- **Solution:** one protocol for all: **TCP/IP**

<div class="callout">A network <b>between</b> networks: an <i>inter-net</i>.</div>

</div>
<div class="ph">
<img src="/cerf-kahn.jpg" alt="Two men in dark suits stand next to each other: Vint Cerf with a white beard and Bob Kahn with glasses" style="height: 290px" />
<p>Vint Cerf (left) and Bob Kahn, 2005. Photo: <a href="https://commons.wikimedia.org/wiki/File:CerfKahnMedalOfFreedom.jpg" target="_blank">Paul Morse</a>, public domain</p>
</div>
</div>

<style>
.ph img { display: block; margin: 0 auto; border-radius: 12px; }
.slidev-layout.slidev-layout .ph p { margin: 6px 0 0; font-size: 18px; line-height: 1.35; color: #475569; }
</style>

<!--
In the 1970s, there were several kinds of networks: with cables, with radio and with satellites. Each had its own rules. The old protocol of the ARPANET, NCP, could not reach computers in other networks. It also expected a network that never loses packets. With radio, packets get lost all the time.

Bob Kahn and Vint Cerf solved this with a new protocol, which became TCP/IP. The name internet comes from this idea: it is a network between networks.

The photo shows Vint Cerf and Bob Kahn at the White House in 2005, where they received the Presidential Medal of Freedom for this work.
-->

---
minutes: 2
---

# Four rules that still hold today

| Rule | In plain words |
| --- | --- |
| **Autonomy** | Join as you are. No changes inside your network |
| **Best effort** | Try to deliver. If a packet gets lost, send it again |
| **Stateless routers** | Routers keep it simple and do not remember packets |
| **No central control** | Nobody is the boss of the whole internet |

<div class="callout">Simple rules let the internet grow from 4 computers to billions.</div>

<!--
Cerf and Kahn followed four rules, and they still define the internet today.

Autonomy means that a network does not have to change anything inside to join. Best effort means that the network tries to deliver each packet but gives no guarantee. If a packet gets lost, the sender sends it again. Stateless routers do not remember earlier packets. They look at the address of each packet and send it on, which keeps them simple and fast. No central control means that no single place runs everything, so there is also no single place that can stop everything.

Together, these rules follow one idea, minimalism: demand as little as possible from each network.
-->

---
minutes: 2
---

# Practice: which rule is it?

<SortIt
  :bins="['Autonomy', 'Best effort', 'Stateless', 'No boss']"
  :items="[
    { text: 'A school joins and keeps its own network as it is.', bin: 0, why: 'No changes inside are necessary.' },
    { text: 'A packet is lost, so the sender sends it again.', bin: 1, why: 'The network tries, but gives no guarantee.' },
    { text: 'A router sends a packet on and forgets it.', bin: 2, why: 'Stateless means: no memory of earlier packets.' },
    { text: 'No single company can switch off the internet.', bin: 3, why: 'There is no central control.' },
  ]"
/>

<!--
A school that joins without changes is an example of autonomy. Sending a lost packet again belongs to best effort. A router that forgets each packet is stateless. That no company can switch off the whole internet is a result of having no central control.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# Growth and the web

The 1980s and 1990s.

<!--
Part 3 is about the 1980s and 1990s. The network leaves the research world and reaches everybody.
-->

---
minutes: 3
---

# Explore the 1980s

<EventCards name="eighties" :events="[
  { y: '1981', t: 'BITNET', say: '“Because It&rsquo;s Time”: a network for universities. It starts between New York (CUNY) and Yale.' },
  { y: '1982', t: 'SMTP', say: 'The protocol for sending email. Mail servers still use it today.' },
  { y: '1983', t: 'DNS', say: 'Names instead of numbers: example.com is easier than an IP address.' },
  { y: '1984', t: '1,000', say: 'More than 1,000 computers are connected.' },
  { y: '1985', t: 'FTP', say: 'The standard for copying files between computers. The first version is from 1971.' },
  { y: '1987', t: '10,000', say: 'More than 10,000 computers: ten times more in three years.' },
  { y: '1988', t: 'The worm', say: 'A program copies itself from computer to computer. More on the next slide!' },
  { y: '1989', t: '100,000', say: 'More than 100,000 computers: ten times more in only two years.' },
]" />

<p class="more">More networks start: NSFNET, USENET, CSNET, Minitel, FidoNet, FreeNet, UUNET …</p>

<style>
.slidev-layout.slidev-layout .more { margin: 10px 0 0; font-size: 20px; }
</style>

<!--
In the 1980s, the protocols appeared that the earlier lectures explained. BITNET connected universities from 1981. SMTP, the Simple Mail Transfer Protocol, was defined in 1982. DNS, the Domain Name System, was defined in 1983. The official standard for FTP, the File Transfer Protocol, is from 1985, but its first version is from 1971.

The number of computers passed 1,000 in 1984, 10,000 in 1987 and 100,000 in 1989.

Many other networks started in these years or a little earlier, for example NSFNET for science, USENET for discussion groups, CSNET for computer science departments, Minitel in France, and FidoNet for home computers.

Sources: Hobbes' Internet Timeline; RFC 821 (SMTP), RFC 114 and RFC 959 (FTP).
-->

---
minutes: 2
---

# 1988: a worm slows the internet

<div class="cols center">
<div>

A student wrote a program that **copied itself** from computer to computer.

It hit about **6,000 of 60,000** computers in one day. How many is that?

</div>
<div>

<Quiz
  :options="['1 of 100', '1 of 10', '1 of 2']"
  :answer="1"
  explain="6,000 ÷ 60,000 = 1/10. Emails were late for days."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is B, one of ten, because 6,000 divided by 60,000 is one tenth.

On November 2, 1988, the student Robert Morris released a program that copied itself through the network. Such a program is called a worm. It did not delete files, but it made computers very slow, and emails were delayed for days. Within 24 hours, it hit about 6,000 of the 60,000 computers on the internet.

People said that it was meant as an experiment. But an experiment on other people's computers without their permission does real damage. Before, the network was a small community in which people trusted each other. After the worm, security became an important topic.

Source: FBI, History, Morris Worm.
-->

---
minutes: 2.5
---

# Explore the 1990s

<EventCards name="nineties" :events="[
  { y: '1990', t: 'Goodbye', say: 'The ARPANET is switched off. Its job is done: newer networks are faster.' },
  { y: '1990', t: 'EFF', say: 'The Electronic Frontier Foundation starts. It protects free speech and privacy online.' },
  { y: '1991', t: 'The web', say: 'CERN in Switzerland releases the World Wide Web. Tim Berners-Lee invented it.' },
  { y: '1992', t: '1,000,000', say: 'More than one million computers are connected.' },
  { y: '1993', t: 'Mosaic', say: 'The first popular browser. It shows pictures and text together and is easy to use.' },
]" />

<style>
:deep(.evc-g) { grid-template-columns: repeat(5, 1fr); }
</style>

<!--
In 1990, the ARPANET was switched off, because newer and faster networks had taken over. In the same year, Mitch Kapor and others founded the Electronic Frontier Foundation, EFF, which protects civil rights online.

In 1991, the research center CERN released the World Wide Web, which Tim Berners-Lee had developed there. He also wrote the first browser in 1990. In 1992, the number of computers passed one million.

In 1993, the browser Mosaic appeared. It was not the first browser, but the first one that became popular. It was easy to install, and it showed pictures and text on the same page.

Sources: Hobbes' Internet Timeline, EFF, W3C and NCSA.
-->

---
minutes: 2
---

# The web is not the internet

<div class="cols center">
<div>

- **Internet:** the network, like the **roads**
- **Web:** pages with links, like the **shops** on the roads
- Email, games and video calls use the same roads

<div class="callout">Mosaic did for the internet what the Macintosh did for computers in 1984: <b>click instead of type</b>.</div>

</div>
<div class="ph">
<img src="/first-web-server.jpg" alt="A black computer with a screen and a keyboard. A handwritten label asks people not to switch it off" style="height: 260px" />
<p>The first web server. Its label says: “Do not power it down!!” Photo: <a href="https://commons.wikimedia.org/wiki/File:First_Web_Server.jpg" target="_blank">Coolcaesar</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank">CC BY-SA 3.0</a></p>
</div>
</div>

<style>
.ph img { display: block; margin: 0 auto; border-radius: 12px; }
.slidev-layout.slidev-layout .ph p { margin: 6px 0 0; font-size: 18px; line-height: 1.35; color: #475569; }
</style>

<!--
The internet is the network: computers, cables, routers and the protocols TCP/IP. The web is one service on this network: pages that are connected with links and that a browser shows. Email, online games and video calls also use the internet, but they are not the web.

Before the web, people had to type commands to use the internet. Mosaic had a graphical user interface, a GUI, with buttons and pictures. The Apple Macintosh had made the same step for personal computers in 1984. Now everybody could use the internet, not only experts.

The photo shows the computer that Tim Berners-Lee used as the first web server at CERN. The label asks people not to switch it off, because then the whole web would have been offline.
-->

---
minutes: 3
---

# Explore: how fast did it grow?

<NetGrowth />

<p class="src">Numbers: <a href="https://www.zakon.org/robert/internet/timeline/" target="_blank">Hobbes&rsquo; Internet Timeline</a>, Copyright © 1993–2018 Robert H Zakon</p>

<style>
.slidev-layout.slidev-layout .src { margin: 8px 0 0; font-size: 18px; color: #475569; }
</style>

<!--
The bars show how many computers were on the internet: 4 in 1969, 188 in 1979, 1,024 in 1984, 28,174 in 1987, 159,000 in 1989, about 1.1 million in 1992 and about 12.9 million in 1996. The second view shows the number of websites: 1 in 1990, 10 in 1991, 50 in 1992, 623 in 1993, 10,022 in 1994, 252,000 in 1996 and about 1.1 million in 1997.

On the normal scale, only the last bars are visible, because the last numbers are so large. On the times ten scale, each line means ten times more than the line below. This is called a logarithmic scale. The steps are now easy to compare.

The growth continued. According to the timeline, there were about one billion computers on the internet in 2014 and more than 1.7 billion websites in 2017. According to the International Telecommunication Union, ITU, 6 billion people used the internet in 2025, which is 74 percent of the world. 2.2 billion people were still offline.
-->

---
minutes: 2.5
---

# Practice: which decade?

<SortIt
  :bins="['1960s', '1970s', '1980s', '1990s']"
  :items="[
    { text: 'Four computers form the first network.', bin: 0, why: 'UCLA, Stanford, Santa Barbara and Utah in 1969.' },
    { text: 'Cerf and Kahn describe TCP.', bin: 1, why: 'Their paper is from 1974.' },
    { text: 'Mosaic makes the web popular.', bin: 3, why: 'Mosaic appeared in 1993.' },
    { text: 'Names replace numbers: DNS.', bin: 2, why: 'DNS was defined in 1983.' },
    { text: 'The first spam email is sent.', bin: 1, why: 'It was in 1978.' },
  ]"
/>

<!--
The first four computers belong to the 1960s, more exactly to 1969. TCP by Cerf and Kahn is from 1974, so it belongs to the 1970s. Mosaic is from 1993. DNS was defined in 1983. The first commercial spam was sent in 1978.
-->

---
hide: true
minutes: 0
---

# Four ideas you can use

- **1969:** the ARPANET starts with four computers
- **1970s:** TCP/IP connects different networks to one internet
- **1980s:** email, names and files get the protocols we still use
- **1990s:** the web and easy browsers bring everybody online

<div class="callout">Small, simple and open: that is how the internet became so big.</div>

<!--
The four ideas follow the four decades. The ARPANET started in 1969 with four computers. In the 1970s, TCP/IP was developed to connect different networks. In the 1980s, SMTP, DNS and FTP became standards. In the 1990s, the web and browsers such as Mosaic brought everybody online.
-->

---
hide: true
minutes: 0
---

# How this history connects to CS2023

| In this lecture | CS2023 knowledge unit |
| --- | --- |
| From ARPANET to the web; people and organizations | SEP-History 1 (CS Core) |
| How old decisions shape today’s internet | SEP-History 2 (CS Core) |
| Why networks matter; how the internet is organized | NC-Fundamentals 1, 2 (CS Core) |
| Packet switching | NC-Fundamentals 3 (CS Core) |

- **Dispositions:** collaborative, meticulous

<p class="small">Numbers are topic numbers. Checked against the CS2023 Body of Knowledge (csed.acm.org). Introductory coverage; not full CS Core or KA Core treatment.</p>

<style>
.slidev-layout.slidev-layout table { font-size: 20px; }
.slidev-layout.slidev-layout .small { font-size: 18px; }
</style>

<!--
How this lecture maps to Computer Science Curricula 2023 (CS2023), checked against the Body of Knowledge published at csed.acm.org.

SEP-History: topic 1 is the history of computing, with hardware, software and people and organizations, and topic 2 is the role of history in the present. NC-Fundamentals: topic 1 is the importance of networking, topic 2 is the organization of the internet, and topic 3 is switching techniques such as packet switching.

Sources of the facts: Hobbes' Internet Timeline 25 (Robert H Zakon), the Internet Society's "A Brief History of the Internet", UCLA (Leonard Kleinrock), the FBI, EFF, NCSA, W3C, ITU Facts and Figures 2025, and RFC 114, 821 and 959.

The coverage is introductory and does not complete any CS2023 unit.
-->

---
minutes: 0.5
---

# Keep exploring the history

<div class="cols">
<div class="card blue">

### Want to see more?

Hobbes&rsquo; Internet Timeline lists almost every step, year by year: <a href="https://www.zakon.org/robert/internet/timeline/" target="_blank">zakon.org</a>

</div>
<div class="card orange">

### Try this at home

Ask an older person: **When did you first use the internet, and what for?** Which decade of today&rsquo;s lecture was it?

</div>
</div>

<Credit />

<!--
Hobbes' Internet Timeline by Robert H Zakon is a long list of events in the history of the internet, from the 1950s on.

The take-home task connects the history with people in the family or neighborhood. Many of them first went online in the 1990s or 2000s, after the web and easy browsers had appeared.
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
