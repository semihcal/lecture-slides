---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1500 – Protocols, Layers and the Web
info: |
  Millions of networks work together, although nobody is the boss. You will
  see how they connect, what a protocol is, why layers help, and what happens
  when you open a web page.
layout: cover
minutes: 0.5
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1500</div>

# Protocols, layers <span class="hl">and the web</span>

<p class="cover-course">Introduction to Computer Science</p>

<div class="cover-topics">
  <span>Network of networks</span>
  <span>Protocols</span>
  <span>Layers</span>
  <span>HTTP and DNS</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
<rect x="14" y="20" width="292" height="280" rx="18" fill="#e2e8f0" stroke="#0f172a" stroke-width="5" /><rect x="44" y="76" width="232" height="206" rx="16" fill="#fed7aa" stroke="#c2410c" stroke-width="5" /><rect x="74" y="132" width="172" height="132" rx="14" fill="#c7d2fe" stroke="#3730a3" stroke-width="5" /><rect x="104" y="186" width="112" height="58" rx="10" fill="#3730a3" />
    <g text-anchor="middle" style="font-size: 24px; font-weight: 700"><text x="160" y="57">link</text><text x="160" y="113">network</text><text x="160" y="168">transport</text><text x="160" y="224" fill="#fff">web</text></g>
  </svg>
</div>
</div>

<!--
This is the second of three lectures about networks. The first one was about getting online. This one explains how all the networks work together.

The drawing shows a web message inside three wrappers: transport, network and link. This idea is called encapsulation.
-->

---
minutes: 1
---

# Today you will learn to do four things

<div class="card">

- **Explain** how millions of networks connect <span class="tag">NC</span>
- **Describe** what a protocol is <span class="tag">NC</span>
- **Trace** a message through the five layers <span class="tag">NC</span>
- **Read** a web request and its answer <span class="tag">NC</span>

</div>

<!--
There are four goals: explain how millions of networks connect, describe what a protocol is, trace a message through the five layers of the internet, and read a web request and its answer.

NC is the CS2023 code for the knowledge area Networking and Communication.
-->

---
minutes: 2
---

# Warm-up: what was it again?

<SortIt
  :bins="['Host', 'Router', 'Packet', 'Protocol']"
  :items="[
    { text: 'A small piece of a message, with a header.', bin: 2, why: 'Big data travels in small packets.' },
    { text: 'A set of rules for messages.', bin: 3, why: 'Wi-Fi, IP and HTTP are protocols.' },
    { text: 'It connects networks and finds the next step.', bin: 1, why: 'Every router brings the packet closer.' },
    { text: 'A device at the edge, for example your phone.', bin: 0, why: 'It runs the apps.' },
  ]"
/>

<!--
These words come from the last lecture. A packet is a small piece of a message with a header. A protocol is a set of rules for messages. A router connects networks and passes packets on. A host is a device at the edge of the network, such as a phone or a server.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# A network of networks

How do they all connect?

<!--
Part 1 asks how millions of networks can reach each other.
-->

---
minutes: 1.5
---

# Predict: how many cables?

<div class="cols center">
<div>

Five towns want to talk to each other.

Every town gets a **direct cable** to every other town.

**How many cables do they need?**

</div>
<div>

<Quiz
  :options="['5', '10', '25']"
  :answer="1"
  explain="5 × 4 ÷ 2 = 10. Each cable is shared by two towns."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is B, 10. Each of the 5 towns needs a cable to 4 other towns, which gives 20. But every cable connects two towns, so it was counted twice. 20 ÷ 2 = 10.
-->

---
minutes: 3
---

# Try it: direct or in the middle?

<MeshLab />

<!--
On the left, every network has a direct connection to every other one. The number of connections is N times N minus 1, divided by 2. For 3 networks, it is 3. For 5, it is 10. For 8, it is 28. For 12, it is already 66.

For one million networks, it is 1,000,000 × 999,999 ÷ 2 = 499,999,500,000, almost 500 billion. Nobody can build that.

On the right, all networks meet at one point. Now the number of connections is equal to the number of networks. This is much cheaper. But one single meeting point for the whole world would be too busy, and if it fails, everything fails. The real internet uses a mix: many meeting points on several levels.
-->

---
minutes: 2
---

# Roads solve the same problem

<svg viewBox="0 0 868 206" role="img" aria-label="A trip in five steps: home street, main road, highway, main road, and the street of a friend. Below are the matching networks." text-anchor="middle" fill="#0f172a">
  <defs><marker id="rd" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#0f172a" /></marker></defs>
  <path d="M120 60 H748" fill="none" stroke="#475569" stroke-width="6" />
  <rect x="4" y="24" width="150" height="72" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="79" y="56" style="font-size: 20px; font-weight: 700">Street</text><text x="79" y="81" style="font-size: 18px">to every house</text>
  <rect x="182" y="24" width="150" height="72" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="257" y="56" style="font-size: 20px; font-weight: 700">Main road</text><text x="257" y="81" style="font-size: 18px">collects a town</text>
  <rect x="360" y="24" width="150" height="72" rx="10" fill="#f1f5f9" stroke="#475569" stroke-width="3" /><text x="435" y="56" style="font-size: 20px; font-weight: 700">Highway</text><text x="435" y="81" style="font-size: 18px">cross-country</text>
  <rect x="538" y="24" width="150" height="72" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="613" y="56" style="font-size: 20px; font-weight: 700">Main road</text><text x="613" y="81" style="font-size: 18px">another town</text>
  <rect x="716" y="24" width="148" height="72" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="790" y="56" style="font-size: 20px; font-weight: 700">Street</text><text x="790" y="81" style="font-size: 18px">a friend</text>
  <path d="M79 102 V132" fill="none" stroke="#0f172a" stroke-width="3" marker-end="url(#rd)"/>
  <path d="M257 102 V132" fill="none" stroke="#0f172a" stroke-width="3" marker-end="url(#rd)"/>
  <path d="M435 102 V132" fill="none" stroke="#0f172a" stroke-width="3" marker-end="url(#rd)"/>
  <path d="M613 102 V132" fill="none" stroke="#0f172a" stroke-width="3" marker-end="url(#rd)"/>
  <path d="M790 102 V132" fill="none" stroke="#0f172a" stroke-width="3" marker-end="url(#rd)"/>
  <rect x="4" y="136" width="150" height="56" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="79" y="171" style="font-size: 20px; font-weight: 700">Access ISP</text>
  <rect x="182" y="136" width="150" height="56" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="257" y="171" style="font-size: 20px; font-weight: 700">Regional ISP</text>
  <rect x="360" y="136" width="150" height="56" rx="10" fill="#f1f5f9" stroke="#475569" stroke-width="3" /><text x="435" y="171" style="font-size: 20px; font-weight: 700">Tier-1 ISP</text>
  <rect x="538" y="136" width="150" height="56" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="613" y="171" style="font-size: 20px; font-weight: 700">Regional ISP</text>
  <rect x="716" y="136" width="148" height="56" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="790" y="171" style="font-size: 20px; font-weight: 700">Access ISP</text>
</svg>

- No street goes **directly** from your house to every other house
- Small roads lead to bigger roads, and back to small ones
- Internet providers are organized in the **same way**

<div class="callout">On a long trip, a packet changes roads many times.</div>

<!--
Roads have the same problem as networks: it is impossible to build a direct road from every house to every other house. The solution is levels. A street reaches every house. Main roads collect the traffic of a town. Highways carry it across the country. At the other end, the trip goes back to a main road and then to a street.

Internet providers work the same way. An access ISP connects homes, schools and companies. A regional ISP collects the traffic of many access ISPs. A tier-1 ISP has a very large network across countries and continents. On the other side, the packet goes down the levels again.
-->

---
minutes: 2.5
---

# Who carries your packets?

<svg viewBox="0 0 868 262" role="img" aria-label="Two tier-1 providers at the top are connected directly and through an exchange point. Regional providers are below, access providers at the bottom. A content provider is connected to a tier-1 provider, to the exchange point and directly to an access provider." text-anchor="middle" fill="#0f172a">
  <path d="M268 44 H330 M268 56 C330 110 330 110 352 122 M516 122 L560 60 M560 44 H484" fill="none" stroke="#475569" stroke-width="4" />
  <path d="M330 44 H560" fill="none" stroke="#475569" stroke-width="4" />
  <path d="M150 74 V116 M150 172 L74 208 M150 172 L226 208 M650 74 L690 116 M690 172 V208 M434 162 V208" fill="none" stroke="#475569" stroke-width="4" />
  <path d="M352 138 H238 M516 138 H590" fill="none" stroke="#c2410c" stroke-width="4" />
  <rect x="30" y="16" width="240" height="58" rx="10" fill="#f1f5f9" stroke="#475569" stroke-width="3" /><text x="150" y="52.7" style="font-size: 22px; font-weight: 700">Tier-1 ISP</text>
  <rect x="560" y="16" width="240" height="58" rx="10" fill="#f1f5f9" stroke="#475569" stroke-width="3" /><text x="680" y="52.7" style="font-size: 22px; font-weight: 700">Tier-1 ISP</text>
  <rect x="352" y="108" width="164" height="56" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="434" y="143.7" style="font-size: 22px; font-weight: 700">IXP</text>
  <rect x="62" y="116" width="176" height="56" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="150" y="151" style="font-size: 20px; font-weight: 700">Regional ISP</text>
  <rect x="590" y="116" width="200" height="56" rx="10" fill="#fff" stroke="#0f172a" stroke-width="3" /><text x="690" y="151" style="font-size: 20px; font-weight: 700">Content provider</text>
  <rect x="4" y="208" width="140" height="48" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="74" y="239" style="font-size: 20px; font-weight: 700">Access ISP</text>
  <rect x="156" y="208" width="140" height="48" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="226" y="239" style="font-size: 20px; font-weight: 700">Access ISP</text>
  <rect x="364" y="208" width="140" height="48" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="434" y="239" style="font-size: 20px; font-weight: 700">Access ISP</text>
  <rect x="620" y="208" width="140" height="48" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="690" y="239" style="font-size: 20px; font-weight: 700">Access ISP</text>
</svg>

- **Tier-1 ISPs** are the largest: for example AT&T, Lumen and NTT
- **IXP** = *internet exchange point*, such as <a href="https://www.ohioix.net/" target="_blank">Ohio IX</a> in Columbus
- **Content providers** (Google, Netflix) bring their data close to you

<!--
The drawing shows the levels of the internet.

At the top are the tier-1 ISPs. There are only a few of them. They have very large networks, and they are connected to each other. Examples are AT&T, Lumen and NTT. Below are regional ISPs, and at the bottom are the access ISPs that connect homes and schools.

An internet exchange point, IXP, is a physical place, usually inside a data center, where many networks connect and exchange their traffic directly. This is faster and cheaper than a long way over other providers. Ohio IX is an exchange point in Columbus, Ohio.

Content providers such as Google, Meta and Netflix have their own large networks. They connect at exchange points or directly with access ISPs, so their videos do not have to travel far.

Who connects with whom is a business decision. Some networks exchange traffic for free, which is called peering. Others pay a larger network to carry their packets, which is called transit. The laws of a country also play a role.
-->

---
minutes: 2
---

# Practice: who is it?

<SortIt
  :bins="['Access ISP', 'Tier-1 ISP', 'Exchange point', 'Content provider']"
  :items="[
    { text: 'It brings the internet to your home.', bin: 0, why: 'It is the first network that you reach.' },
    { text: 'A building where many networks connect to each other.', bin: 2, why: 'They exchange traffic directly.' },
    { text: 'It has cables across countries and continents.', bin: 1, why: 'There are only a few networks of this size.' },
    { text: 'It fills its own data centers with videos for you.', bin: 3, why: 'Netflix and Google are examples.' },
  ]"
/>

<!--
The access ISP brings the internet to a home. An exchange point is a building where networks meet. A tier-1 ISP has cables across countries and continents. A content provider has its own data centers with videos, pictures or web pages.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# Protocols

The rules of a conversation.

<!--
Part 2 explains the word protocol.
-->

---
minutes: 3
---

# People follow protocols too

<CoffeeLab />

<!--
Ordering tea is a protocol. Nobody writes it down, but everybody knows it.

With the rules: the customer says hello, the barista asks, the customer orders with a size and a drink, the barista names the price, the customer pays, and the barista hands over the tea. Every message has the right form, comes at the right time and leads to an action.

Without the rules: the customer pays first, which is the wrong order. Then the customer says only "Small!", which is the wrong format. Finally, the customer does not answer at all. The barista waits for some time and gives up. Computers do the same: when no answer comes for some time, this is called a timeout.
-->

---
minutes: 2
---

# A protocol answers three questions

| Question | At the café | On the web |
| --- | --- | --- |
| **Format:** what does a message look like? | size + drink | `GET /index.html` |
| **Order:** who says what, and when? | greet, order, pay | connect, ask, answer |
| **Action:** what happens next? | make the tea | send the page |

<div class="callout"><b>Protocol</b> = the rules for the format, the order and the actions of messages</div>

**Your turn:** raising your hand in class is a protocol too. Which other ones do you know?

<!--
A protocol answers three questions. Format: what does a message look like? Order: who sends which message, and when? Action: what does somebody do when a message arrives, or when it does not arrive?

At the café, the format is a size and a drink, the order is greet, order, pay, and the action is to make the tea. On the web, the format is a line such as GET /index.html, the order is connect, ask, answer, and the action is to send the page.

The difference is that computers follow the rules exactly. They cannot guess what somebody meant.

Other human protocols are answering the phone, shaking hands, waiting in line, or stopping at a four-way stop.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# Layers

Many small jobs instead of one big one.

<!--
Part 3 is about the most important idea for understanding networks: layers.
-->

---
minutes: 1.5
---

# Networks are complicated

<div class="cols center">
<div>

**So many different parts:**

- phones, servers, routers
- copper, glass, radio
- web, email, games, video
- hundreds of protocols

</div>
<div class="card orange">

### The solution: layers

Split the work into **small jobs**

Each layer does **one job** and uses the layer **below** it

</div>
</div>

<div class="callout">You know this idea: divide a big problem into smaller ones (top-down design).</div>

<!--
A network has many different parts: devices, routers, cables, radio, apps and protocols. Nobody can think about all of them at the same time.

The solution is to split the work into layers. Each layer has one job. It uses the service of the layer below and offers a service to the layer above. It does not need to know how the other layers do their work.

This is similar to top-down design in problem solving: a big problem is divided into smaller problems that can be solved one by one.
-->

---
minutes: 3
---

# Layers at the post office

<WrapLab mode="mug" />

<!--
Maya sends a birthday mug to Leo. Five layers work together.

At Maya's home, the present goes into a gift box with Leo's name. In his family, this says which person it is for. Around it comes the address label with both addresses. At the post office, the truck gets a tag with the next stop only. Then the truck drives on the road, and it does not matter what is inside.

At the sorting center, the old truck tag comes off. Somebody reads the address label and decides on the next truck, which gets a new tag. The address label does not change.

At Leo's home, everything comes off in the opposite order: truck tag, address label, gift box. Leo has the mug. Every layer added one wrapper at the start, and the same layer used it at the end.
-->

---
minutes: 1.5
---

# Why are layers a good idea?

<div class="three">
<div class="card blue">

### Easy to talk about

Everybody knows **which part** you mean

</div>
<div class="card blue">

### Easy to change

A **plane** instead of a truck? The gift box stays the same

</div>
<div class="card blue">

### Easy to repair

You can check **one layer** at a time

</div>
</div>

<div class="callout">You change from Wi-Fi to a cable, and your browser does not notice. <b>Only one layer changed.</b></div>

<style>
.three { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.three p { font-size: 22px; }
</style>

<!--
Layers have three advantages.

First, they give names to the parts of a complex system, so people can talk about them. Second, one layer can change without the others. If the post office uses a plane instead of a truck, nobody has to change the gift box. If a laptop moves from Wi-Fi to an Ethernet cable, the browser works as before. Third, problems are easier to find, because each layer can be checked separately.
-->

---
minutes: 2.5
---

# The five layers of the internet

| Layer | Its job | Protocols | Mug |
| --- | --- | --- | --- |
| **Application** | what the apps say | HTTP, SMTP, IMAP, DNS | present |
| **Transport** | from **app to app** | TCP, UDP | gift box |
| **Network** | from **computer to computer** | IP | address label |
| **Link** | to the **next device** | Ethernet, Wi-Fi | truck tag |
| **Physical** | send the **bits** | signals on cable or air | road |

<div class="callout">Every layer thinks only about its own job.</div>

<style>
.slidev-layout.slidev-layout table { font-size: 22px; }
</style>

<!--
The internet has five layers.

The application layer is where the apps speak: HTTP is for web pages, SMTP and IMAP are for email, and DNS finds addresses. The transport layer brings data from one app to another app, with TCP or UDP. The network layer brings data from one computer to another computer, possibly around the world, with IP. Routing protocols help to find the way. The link layer brings data to the next device, for example with Ethernet or Wi-Fi. The physical layer sends the bits as signals.

The last column connects the layers with the birthday mug: the present, the gift box, the address label, the truck tag and the road.
-->

---
minutes: 3.5
---

# Wrap it: a message for a server

<WrapLab mode="net" />

<!--
The browser on Maya's laptop writes a message. The transport layer adds a header that says which app it is for and which piece it is. Together, this is called a segment. The network layer adds the IP addresses of both computers. Now it is a datagram. The link layer adds the address of the next device. Now it is a frame. The physical layer sends the frame as bits.

The switch reads only the outer wrapper and passes the frame on. The router takes the frame off and reads the IP address, because it needs to find the way. Then it packs the datagram into a new frame for the next step. In the real internet, this happens at many routers.

At the web server, the headers come off in the opposite order. The web server program gets exactly the message that the browser wrote.

This wrapping is called encapsulation.
-->

---
minutes: 2.5
---

# Practice: which layer does it?

<SortIt
  :bins="['Application', 'Transport', 'Network', 'Link', 'Physical']"
  :items="[
    { text: 'It turns bits into light pulses.', bin: 4, why: 'It sends the signals.' },
    { text: 'It finds the way to a computer in Japan.', bin: 2, why: 'IP and the routers do this.' },
    { text: 'It passes a frame to the next device.', bin: 3, why: 'It thinks only one step ahead.' },
    { text: 'The browser asks for a web page.', bin: 0, why: 'HTTP is the language of this app.' },
    { text: 'It sends a lost piece again.', bin: 1, why: 'TCP takes care of missing pieces.' },
  ]"
/>

<!--
The physical layer turns bits into light, electricity or radio. The network layer finds the way to a computer far away. The link layer passes a frame to the next device. A browser that asks for a page works on the application layer. Sending a lost piece again is a job of the transport layer, done by TCP.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 4</div>

# What happens on the web?

The top layer, where your apps are.

<!--
Part 4 looks at the application layer with the best-known example, the web.
-->

---
minutes: 1.5
---

# Browsers ask, servers answer

<svg viewBox="0 0 868 196" role="img" aria-label="A laptop with Firefox and a phone with Safari send HTTP requests to one web server. The server sends HTTP responses back." text-anchor="middle" fill="#0f172a">
  <defs><marker id="ht" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#0f172a" /></marker></defs>
  <path d="M214 40 H612" fill="none" stroke="#3730a3" stroke-width="4" marker-end="url(#ht)"/>
  <path d="M214 142 H612" fill="none" stroke="#3730a3" stroke-width="4" marker-end="url(#ht)"/>
  <path d="M612 66 H214" fill="none" stroke="#c2410c" stroke-width="4" marker-end="url(#ht)"/>
  <path d="M612 168 H214" fill="none" stroke="#c2410c" stroke-width="4" marker-end="url(#ht)"/>
  <rect x="4" y="12" width="206" height="72" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="107" y="44" style="font-size: 22px; font-weight: 700">Laptop</text><text x="107" y="69" style="font-size: 18px">browser: Firefox</text>
  <rect x="4" y="114" width="206" height="72" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="107" y="146" style="font-size: 22px; font-weight: 700">Phone</text><text x="107" y="171" style="font-size: 18px">browser: Safari</text>
  <rect x="616" y="12" width="248" height="174" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="740" y="95" style="font-size: 22px; font-weight: 700">Web server</text><text x="740" y="120" style="font-size: 18px">always on, always waiting</text>
  <text x="412" y="30" style="font-size: 20px; font-weight: 600; text-anchor: middle; fill: #3730a3">HTTP request: page, please!</text>
  <text x="412" y="90" style="font-size: 20px; font-weight: 600; text-anchor: middle; fill: #c2410c">HTTP response: here it is</text>
  <text x="412" y="132" style="font-size: 20px; font-weight: 600; text-anchor: middle; fill: #3730a3">HTTP request</text>
  <text x="412" y="192" style="font-size: 20px; font-weight: 600; text-anchor: middle; fill: #c2410c">HTTP response</text>
</svg>

- **HTTP** = *Hypertext Transfer Protocol*, the protocol of the web
- **Client:** asks and shows the result. **Server:** waits and answers
- **HTTPS** is the same, but encrypted: nobody on the way can read it

<div class="callout">Different devices and browsers, one protocol. That is why it works.</div>

<!--
The web uses the client-server model. The client is the browser. It asks for something and shows the result. The server is a program on a computer that is always on. It waits for questions and answers them.

They speak HTTP, the Hypertext Transfer Protocol. The browser sends an HTTP request, and the server sends an HTTP response. It does not matter if the client is a laptop with Firefox or a phone with Safari, because both use the same protocol.

HTTP uses a transport protocol below it, traditionally TCP. HTTPS is HTTP with encryption. The S stands for secure. Passwords and bank data should only travel over HTTPS.
-->

---
minutes: 3.5
---

# Read it: a request and an answer

<HttpLab />

<!--
HTTP messages of this kind are plain text, so people can read them.

The request starts with the request line. GET is the method and means "please give me". Other methods are POST, which sends data to the server, for example a form, and HEAD, which asks only for the header. /index.html is the page, and HTTP/1.1 is the version. Then come header lines: Host is the website, User-Agent is the browser, and Accept-Language is the preferred language. An empty line ends the header. With POST, the data would follow after it.

The response starts with the status line: version, status code and a short phrase. 200 OK means that it worked. The header lines describe the data: Content-Type says that it is a web page, and Content-Length is its size in bytes. After the empty line comes the data, here the web page itself.

At the end of each line, the browser also sends two invisible characters, carriage return and line feed. They mean "new line". The values in the example are invented. Newer versions of HTTP send the same information in a binary form.
-->

---
minutes: 1.5
---

# Quick check: 404

<div class="cols center">
<div>

You click a link, and the browser shows:

<div class="big">404 Not Found</div>

**What happened?**

</div>
<div>

<Quiz
  :options="['The internet connection is broken', 'The server answered, but it does not have this page', 'The server is turned off']"
  :answer="1"
  explain="A 404 is an answer, so the connection and the server both work."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
.big { padding: 10px 20px; border: 3px solid var(--c-accent-2, #c2410c); border-radius: 12px; background: var(--c-accent-2-soft, #fff7ed); font-family: var(--slidev-font-mono, monospace); font-size: 28px; font-weight: 700; text-align: center; }
</style>

<!--
The answer is B. 404 is a status code in an HTTP response. So the request reached the server, and the server answered. But it does not have a page with this name. Perhaps the page was deleted, or the link has a typo.

If the connection were broken or the server were turned off, no answer would come at all, and the browser would show its own error message.
-->

---
minutes: 3
---

# DNS finds the number for a name

<DnsLab />

<!--
People remember names, but computers find each other by numbers, the IP addresses. The Domain Name System, DNS, translates a name into a number.

The laptop asks a helper, the resolver, which usually belongs to the internet provider or the campus. If the resolver does not know the answer, it asks step by step. The root server knows where the servers for .com are. The server for .com knows which server is responsible for example.com. This last server knows the number.

The resolver gives the number to the laptop and remembers it for a while, so the next question is answered faster. This is similar to a cache.

The name example.com is reserved for teaching, and the address 203.0.113.80 comes from a range that is reserved for examples.
-->

---
minutes: 1.5
---

# One phone book for the world

<div class="cols">
<div class="card blue">

### Levels of names

`www.example.com`

Read it from **right to left**:

**com** → **example** → **www**

</div>
<div class="card orange">

### Root servers

**13 names**, from A to M

but more than **2,000 machines** around the world

</div>
</div>

<div class="callout">Many copies make DNS <b>fast</b> and <b>safe</b>: if one machine fails, others answer.</div>

<p class="cred">Count from December 2026: <a href="https://root-servers.org/" target="_blank">root-servers.org</a></p>

<style>
.cred { margin: 10px 0 0 !important; font-size: 18px !important; color: #475569; }
</style>

<!--
Domain names have levels, and they are read from right to left. In www.example.com, com is the top level, example is the name of the owner's domain, and www is one computer or service in it. Other top levels are .edu, .org, and countries such as .de or .jp.

At the top are the root servers. There are 13 names, from A to M, run by 12 independent organizations. But behind these names are many machines: in December 2026, there were 2,060 of them around the world. So a computer in Asia does not have to ask a machine in America.

This design is reliable. If one machine fails, others answer.
-->

---
minutes: 1
---

# Four ideas you can use

- Networks connect in **levels**: access, regional, tier-1, and they meet at **IXPs**
- A **protocol** = format, order and actions of messages
- Five **layers**: each one adds its own wrapper (**encapsulation**)
- **DNS** finds the number, then **HTTP** gets the page

<!--
Four ideas summarize the lecture. Networks connect in levels, and they meet at exchange points. A protocol defines the format, the order and the actions of messages. There are five layers, and each one adds its own wrapper, which is called encapsulation. To open a web page, DNS first finds the number of the server, and then HTTP gets the page.
-->

---
hide: true
minutes: 0
---

# How protocols and layers connect to CS2023

| In this lecture | CS2023 knowledge unit |
| --- | --- |
| ISPs, exchange points, content providers | NC-Fundamentals 2 (CS Core) |
| The five layers and their roles | NC-Fundamentals 4 (CS Core) |
| Layering principles, encapsulation | NC-Fundamentals 5 (CS Core) |
| Names and addresses (DNS) | NC-Applications 1 (CS Core) |
| Client-server; HTTP | NC-Applications 2, 4 (CS Core) |

- **Dispositions:** collaborative, meticulous

<p class="small">Numbers are topic numbers. Checked against the CS2023 Body of Knowledge (csed.acm.org). Introductory coverage; not full CS Core or KA Core treatment.</p>

<style>
.slidev-layout.slidev-layout table { font-size: 20px; }
.slidev-layout.slidev-layout .small { font-size: 18px; }
</style>

<!--
How this lecture maps to Computer Science Curricula 2023 (CS2023), checked against the Body of Knowledge published at csed.acm.org.

NC-Fundamentals: topic 2 is the organization of the internet, topic 4 is the layers and their roles, and topic 5 is layering principles such as encapsulation. NC-Applications: topic 1 is naming and address schemes such as DNS, topic 2 is distributed application paradigms such as client/server, and topic 4 is application-layer protocols such as HTTP.

Sources of the facts: RFC 9110 (HTTP), RFC 2606 (reserved example names), RFC 5737 (reserved example addresses), IANA and root-servers.org for the root servers, and ohioix.net for Ohio IX. All explanations, examples and drawings were made for this course.

The coverage is introductory and does not complete any CS2023 unit.
-->

---
minutes: 0.5
---

# Next time: delivering the data

<div class="cols">
<div class="card blue">

### Coming up

The **lower layers**: how lost pieces are found, how addresses work, and how **bits become waves**

</div>
<div class="card orange">

### Try this at home

Open a page on a site you like, then change the end of its address to `/abc123`. Which **status code** do you get?

</div>
</div>

<Credit />

<!--
The next lecture looks at the four lower layers: transport, network, link and physical.

The take-home task: an address that does not exist usually leads to the status code 404 Not Found. Many websites show their own page with a joke or a search box, but the code behind it is still 404. Some sites send the visitor to the start page instead.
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
