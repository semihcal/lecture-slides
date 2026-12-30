---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1500 – How Devices Get Online
info: |
  Your phone, your laptop and a server on another continent can talk to each
  other. You will see what the internet is made of, how homes and schools get
  connected, and how a photo travels in small packets.
layout: cover
minutes: 0.5
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1500</div>

# How devices <span class="hl">get online</span>

<p class="cover-course">Introduction to Computer Science</p>

<div class="cover-topics">
  <span>Hosts and routers</span>
  <span>Home networks</span>
  <span>Cables and radio</span>
  <span>Packets</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
<path d="M52 70 L160 130 L268 60 M160 130 L90 236 M160 130 L250 236 M90 236 H250 M52 70 L90 236 M268 60 L250 236" stroke="#94a3b8" stroke-width="5" fill="none" /><path d="M52 70 L160 130 L250 236" stroke="#c2410c" stroke-width="9" fill="none" />
    <circle cx="160" cy="130" r="30" fill="#c7d2fe" stroke="#3730a3" stroke-width="5" /><circle cx="90" cy="236" r="30" fill="#c7d2fe" stroke="#3730a3" stroke-width="5" />
    <rect x="10" y="40" width="84" height="58" rx="8" fill="#fff" stroke="#0f172a" stroke-width="5" /><path d="M2 108 H102" stroke="#0f172a" stroke-width="7" /><rect x="246" y="24" width="46" height="80" rx="9" fill="#fff" stroke="#0f172a" stroke-width="5" /><rect x="212" y="204" width="80" height="66" rx="8" fill="#fed7aa" stroke="#c2410c" stroke-width="5" /><path d="M224 226 H280 M224 248 H280" stroke="#c2410c" stroke-width="5" />
  </svg>
</div>
</div>

<!--
This is the first of three lectures about networks. It starts at the edge of the internet, with the devices that people use, and moves toward the middle.

The drawing shows devices and routers with several links between them. The orange line is the way that data takes from a laptop to a server.
-->

---
minutes: 1
---

# Today you will learn to do four things

<div class="card">

- **Name** the parts of the internet <span class="tag">NC</span>
- **Compare** ways to get online: DSL, cable, fiber, radio <span class="tag">NC</span>
- **Choose** the right parts for a home network <span class="tag">NC</span>
- **Trace** packets through a network <span class="tag">NC</span>

</div>

<!--
There are four goals: name the parts of the internet, compare the ways to get online, choose the right parts for a home network, and trace packets through a network.

NC is the CS2023 code for the knowledge area Networking and Communication.
-->

---
minutes: 1.5
---

# Predict: how does a photo travel?

<div class="cols center">
<div>

Maya sends a photo to Leo, who lives in another country.

**What happens to the photo on the way?**

</div>
<div>

<Quiz
  :options="['It travels in one piece over one long cable', 'It is cut into small pieces that travel through many networks', 'A satellite sends it directly to Leo']"
  :answer="1"
  explain="The pieces are called packets. You will send some later today."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is B. The photo is cut into small pieces called packets. They travel through many networks that belong to different organizations, and Leo's phone puts them together again.

There is no single cable from Maya to Leo. Satellites exist, but most traffic between continents goes through glass fiber cables on the ocean floor.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# What is the internet made of?

Devices, connections, and somebody in between.

<!--
Part 1 names the parts of the internet.
-->

---
minutes: 1.5
---

# Three kinds of parts

<div class="three">
<div class="card blue">

### Hosts

The devices **at the edge**: phones, laptops, servers, cars, even light bulbs

Also called *end systems*

</div>
<div class="card orange">

### Packet switches

They **pass data on** in small chunks, called **packets**

*Routers* and *switches*

</div>
<div class="card">

### Links

They **carry the bits**: copper, glass fiber, radio, satellite

Speed = *bandwidth*

</div>
</div>

<div class="callout">Billions of hosts are connected to the internet.</div>

<style>
.three { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.three p { font-size: 21px; }
</style>

<!--
Everything on the internet belongs to one of three groups.

Hosts are the devices at the edge of the network. The name comes from the idea that they host the apps: a browser runs on a laptop, and a web server program runs on a server. They are also called end systems, because they are at the ends of every conversation.

Packet switches are in between. They receive a small chunk of data, a packet, and pass it on. The two most important kinds are routers and switches.

Links are the connections: copper cable, glass fiber, radio and satellite. The bandwidth or transmission rate of a link says how many bits it can carry per second. For example, 1 Gbps means one billion bits per second.
-->

---
minutes: 3
---

# Explore: find the parts

<NetMap />

<!--
The map shows four networks. At home, there is a laptop with a cable, a phone with Wi-Fi, and a router. The internet provider, called ISP for Internet Service Provider, has four routers that are connected in several ways. The campus has a router, a switch, a PC and a printer. The data center has a router and a server.

Hosts are the devices at the edge. Links connect everything, and the dashed line is Wi-Fi. A switch connects devices inside one network. Routers connect networks and pass data on. A network is a group of devices and links that is run by one person or organization.

The data from the laptop to the server goes through the home router, two or three routers of the provider and the router of the data center.
-->

---
minutes: 1.5
---

# The internet is a network of networks

| Network | Who runs it? |
| --- | --- |
| **Home** network | you or your family |
| **Mobile** network | a phone company |
| **Enterprise** network | a company or a university |
| **ISP** network | an internet service provider |
| **Data center** | a company such as Google or Netflix |

<div class="callout">Nobody owns the whole internet. <b>Many networks agree to work together.</b></div>

<!--
A network is a collection of devices, routers and links that is managed by one person or organization. A family manages a home network, a phone company manages a mobile network, and a university manages its campus network.

An Internet Service Provider, or ISP, sells the connection to the internet. Large companies run data centers, which are buildings full of servers.

The internet connects all of these networks. That is why it is called a network of networks. The word internet itself comes from "interconnected networks".
-->

---
minutes: 1.5
---

# Shared rules make it work

<div class="cols">
<div class="card blue">

### Protocols

**Rules** for sending and receiving messages

*Wi-Fi, Ethernet, 4G/5G, IP, TCP, HTTP*

</div>
<div class="card orange">

### Standards

The rules are **written down for everybody**

*IETF* publishes the internet rules as *RFCs*

</div>
</div>

<div class="callout">A phone from Korea can talk to a server in Ohio, because both follow the <b>same published rules</b>.</div>

<p class="cred">Read more: <a href="https://www.ietf.org/about/introduction/" target="_blank">ietf.org</a></p>

<style>
.cred { margin: 10px 0 0 !important; font-size: 18px !important; color: #475569; }
</style>

<!--
Protocols control how messages are sent and received. Every activity on the internet follows some protocol. Wi-Fi, Ethernet and 4G/5G connect devices. IP and TCP move the data. HTTP is for the web. The next lecture explains the idea in detail.

Protocols only work when everybody uses the same ones. So they are published as standards. The Internet Engineering Task Force, IETF, was founded in 1986 and develops the standards of the internet. Its documents are called RFC, which stands for Request for Comments. Everybody can read them for free. Other groups write other standards: IEEE, for example, writes the ones for Wi-Fi and Ethernet.

The IETF makes voluntary standards. It does not control the internet.
-->

---
minutes: 2
---

# Practice: host, switch or link?

<SortIt
  :bins="['Host', 'Packet switch', 'Link']"
  :items="[
    { text: 'A web server in a data center', bin: 0, why: 'It runs an app at the edge of the network.' },
    { text: 'A glass fiber cable under the ocean', bin: 2, why: 'It only carries the bits.' },
    { text: 'The router in your home', bin: 1, why: 'It passes packets on between two networks.' },
    { text: 'A smart TV', bin: 0, why: 'You use it at the edge, and it runs apps.' },
    { text: 'The Wi-Fi signal in this room', bin: 2, why: 'Radio waves carry the bits, without a cable.' },
  ]"
/>

<!--
A web server is a host: it runs a program and is at the edge of the network. An ocean cable is a link. A home router is a packet switch. A smart TV is a host, because it runs apps. A Wi-Fi signal is a link, although nobody can see it.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# Getting online

From your home, your campus and your phone.

<!--
Part 2 is about access networks: the first part of the way, from a device to the first router of the internet provider.
-->

---
minutes: 1.5
---

# Three ways to the first router

<div class="three">
<div class="card blue">

### At home

**DSL, cable or fiber** from an internet provider

</div>
<div class="card blue">

### At school or work

**Ethernet and Wi-Fi**, shared by hundreds of people

</div>
<div class="card blue">

### On the move

**4G/5G** from cell towers, or public Wi-Fi

</div>
</div>

<div class="callout">Ask two questions: How <b>fast</b> is it? Do I <b>share</b> it with others?</div>

<style>
.three { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.three p { font-size: 22px; }
</style>

<!--
An access network connects a device to the first router of the internet, which is called the edge router. There are three typical situations.

At home, an internet provider brings a line to the house: DSL, cable or fiber. In a school or a company, there is a local network, a LAN, with Ethernet cables and Wi-Fi. One fast line connects the whole campus to the internet. On the move, a phone uses the mobile network of a phone company, or the Wi-Fi of a café.

Two questions help to compare them: how fast is the connection, and is it shared with other people?
-->

---
minutes: 2
---

# DSL uses the old telephone line

<svg viewBox="0 0 868 200" role="img" aria-label="A phone and a computer with a DSL modem share one telephone line. In the central office of the phone company, a DSLAM separates calls and data." text-anchor="middle" fill="#0f172a">
  <path d="M150 48 H196 L230 96 M176 150 H196 L230 104" fill="none" stroke="#475569" stroke-width="4" />
  <path d="M330 100 H470" fill="none" stroke="#c2410c" stroke-width="7" />
  <path d="M620 82 L684 48 M620 118 L684 150" fill="none" stroke="#475569" stroke-width="4" />
  <rect x="4" y="20" width="146" height="56" rx="10" fill="#fff" stroke="#0f172a" stroke-width="3" /><text x="77" y="55.7" style="font-size: 22px; font-weight: 700">Phone</text>
  <rect x="4" y="122" width="172" height="56" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="90" y="157.7" style="font-size: 22px; font-weight: 700">DSL modem</text>
  <rect x="214" y="72" width="116" height="56" rx="10" fill="#f1f5f9" stroke="#475569" stroke-width="3" /><text x="272" y="107.7" style="font-size: 22px; font-weight: 700">Splitter</text>
  <rect x="470" y="62" width="150" height="76" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="545" y="96" style="font-size: 22px; font-weight: 700">DSLAM</text><text x="545" y="121" style="font-size: 18px">splits it again</text>
  <rect x="684" y="20" width="180" height="56" rx="10" fill="#fff" stroke="#0f172a" stroke-width="3" /><text x="774" y="55" style="font-size: 20px; font-weight: 700">Phone network</text>
  <rect x="684" y="122" width="180" height="56" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="774" y="157.7" style="font-size: 22px; font-weight: 700">Internet</text>
  <text x="400" y="84" style="font-size: 20px; font-weight: 600; text-anchor: middle; fill: #c2410c">one line</text>
  <text x="400" y="130" style="font-size: 18px; font-weight: 600; text-anchor: middle; fill: #0f172a">calls + data</text>
</svg>

- Calls and data use **different frequencies** on the same wire
- Your line is **your own**; it is not shared with the neighbors
- Weak point: the **longer** the line, the **slower** it gets

<div class="callout">Many homes already had a phone line. DSL gave it a second job.</div>

<!--
DSL stands for Digital Subscriber Line. It uses the telephone line that many homes already had.

From left to right: the phone and the computer's DSL modem share one line. A splitter separates the calls from the data in the house. The line goes to a building of the phone company, the central office. There, a device called DSLAM, a DSL access multiplexer, separates the signals of many customers: calls go to the telephone network, and data goes to the internet.

Both can happen at the same time because calls use low frequencies and data uses higher ones. This is like two people who speak in a very deep and a very high voice.

The line belongs to one home only. But the signal gets weaker with the distance, so homes far from the central office get a slower connection.
-->

---
minutes: 2
---

# Cable internet is shared

<svg viewBox="0 0 868 196" role="img" aria-label="Three homes are connected to one shared coaxial cable. It leads to a neighborhood box, and fiber leads from there to the cable company and the internet." text-anchor="middle" fill="#0f172a">
  <path d="M70 66 V112 M200 66 V112 M330 66 V112" fill="none" stroke="#3730a3" stroke-width="4" />
  <path d="M40 112 H440" fill="none" stroke="#3730a3" stroke-width="8" />
  <path d="M590 112 H690" fill="none" stroke="#c2410c" stroke-width="8" />
  <rect x="20" y="12" width="100" height="54" rx="10" fill="#fff" stroke="#0f172a" stroke-width="3" /><text x="70" y="46.7" style="font-size: 22px; font-weight: 700">Home</text>
  <rect x="150" y="12" width="100" height="54" rx="10" fill="#fff" stroke="#0f172a" stroke-width="3" /><text x="200" y="46.7" style="font-size: 22px; font-weight: 700">Home</text>
  <rect x="280" y="12" width="100" height="54" rx="10" fill="#fff" stroke="#0f172a" stroke-width="3" /><text x="330" y="46.7" style="font-size: 22px; font-weight: 700">Home</text>
  <rect x="440" y="78" width="150" height="68" rx="10" fill="#f1f5f9" stroke="#475569" stroke-width="3" /><text x="515" y="119.7" style="font-size: 22px; font-weight: 700">Street box</text>
  <rect x="690" y="78" width="174" height="68" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="777" y="108" style="font-size: 20px; font-weight: 700">Cable company</text><text x="777" y="133" style="font-size: 18px">to the internet</text>
  <text x="236" y="144" style="font-size: 20px; font-weight: 600; text-anchor: middle; fill: #3730a3">coaxial cable: shared by the neighbors</text>
  <text x="640" y="96" style="font-size: 20px; font-weight: 600; text-anchor: middle; fill: #c2410c">fiber</text>
</svg>

- Uses the **TV cable**: TV and data travel on different frequencies
- **HFC** = *hybrid fiber coax*: fiber for the long way, coax for the last part
- Everybody online in the evening? Then it can get **slower**

<div class="callout">DSL: a private path. Cable: a wide street that you share.</div>

<!--
Cable internet uses the cable that brings TV to a home. TV channels and data use different frequencies on the same cable.

The network has two parts. Fiber goes from the cable company to a box in the neighborhood. From there, a coaxial cable goes from home to home. This mix is called hybrid fiber coax, HFC. At home, a cable modem connects the devices. At the company, a device called CMTS, cable modem termination system, talks to all the modems.

The important difference to DSL: the homes in a neighborhood share the same cable. When many people watch movies in the evening, each one may get less speed.
-->

---
minutes: 2
---

# How fast is it really?

| Connection | Download | Upload |
| --- | --- | --- |
| **DSL** | 31 Mbps | 9.5 Mbps |
| **Cable** | 483 Mbps | 16.6 Mbps |
| **Fiber** | 586 Mbps | 528 Mbps |

<p class="cred">Average advertised speeds of large US providers, fall 2022: <a href="https://data.fcc.gov/download/measuring-broadband-america/2023/2023-Fixed-Measuring-Broadband-America-Report.pdf" target="_blank">FCC, Measuring Broadband America</a></p>

- **Download** = to you, for example a movie
- **Upload** = from you, for example your camera in a video call

<div class="callout">DSL and cable are <b>asymmetric</b>: most people download much more than they upload.</div>

<style>
.cred { margin: 6px 0 10px !important; font-size: 18px !important; color: #475569; }
</style>

<!--
The numbers come from a report of the Federal Communications Commission, FCC, which measures home internet in the United States. They are weighted averages of the speeds that large providers advertised in September and October 2022. The offers of a single provider can be much faster or slower, and speeds grow every year.

Mbps means megabits per second. A byte has 8 bits, so 483 Mbps are about 60 megabytes per second.

DSL is the slowest. Cable is fast for downloads, but its upload is much slower. This is called asymmetric. Fiber is fast in both directions. People usually download more than they upload, because they watch videos and read web pages. But a video call also needs a good upload.

Access is also a question of fairness. In some places, no fast connection is available, and this makes homework, job applications and online doctor visits harder.
-->

---
minutes: 3.5
---

# Build it: your home network

<HomeNet />

<!--
Five problems lead to a complete home network.

The line from the ISP uses its own signals. The modem translates between this line and the home. All devices must share one line, so a router sends each packet to the right device. The router also does NAT, network address translation: all devices at home share one public address, and the ISP sees only this one.

The desktop PC gets an Ethernet cable, which is fast and steady. The phone uses the Wi-Fi access point, which talks to it by radio. A firewall protects the devices from strangers: it blocks traffic that nobody inside asked for.

In many homes, one box from the ISP contains the modem, the router, the firewall and the access point.
-->

---
minutes: 2
---

# A campus needs more: switches

<svg viewBox="0 0 868 216" role="img" aria-label="A campus network. PCs and a Wi-Fi access point are connected to switches in two buildings. The switches are connected to the campus router, which leads to the internet provider." text-anchor="middle" fill="#0f172a">
  <path d="M118 34 H232 M118 88 H232 M118 142 H232 M118 192 H232" fill="none" stroke="#475569" stroke-width="4" />
  <path d="M352 62 L456 100 M352 166 L456 128 M606 114 H690" fill="none" stroke="#475569" stroke-width="4" />
  <rect x="4" y="10" width="114" height="44" rx="10" fill="#fff" stroke="#0f172a" stroke-width="3" /><text x="61" y="39" style="font-size: 20px; font-weight: 700">PC</text>
  <rect x="4" y="64" width="114" height="44" rx="10" fill="#fff" stroke="#0f172a" stroke-width="3" /><text x="61" y="93" style="font-size: 20px; font-weight: 700">Printer</text>
  <rect x="4" y="118" width="114" height="44" rx="10" fill="#fff" stroke="#0f172a" stroke-width="3" /><text x="61" y="147" style="font-size: 20px; font-weight: 700">Wi-Fi</text>
  <rect x="4" y="172" width="114" height="40" rx="10" fill="#fff" stroke="#0f172a" stroke-width="3" /><text x="61" y="199" style="font-size: 20px; font-weight: 700">Server</text>
  <rect x="232" y="26" width="120" height="72" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="292" y="58" style="font-size: 22px; font-weight: 700">Switch</text><text x="292" y="83" style="font-size: 18px">library</text>
  <rect x="232" y="130" width="120" height="72" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="292" y="162" style="font-size: 22px; font-weight: 700">Switch</text><text x="292" y="187" style="font-size: 18px">lab</text>
  <rect x="456" y="76" width="150" height="76" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="531" y="110" style="font-size: 22px; font-weight: 700">Router</text><text x="531" y="135" style="font-size: 18px">whole campus</text>
  <rect x="690" y="76" width="174" height="76" rx="10" fill="#f1f5f9" stroke="#475569" stroke-width="3" /><text x="777" y="110" style="font-size: 22px; font-weight: 700">Internet</text><text x="777" y="135" style="font-size: 18px">through an ISP</text>
</svg>

- A **switch** connects devices **inside** one network or building
- A **router** connects **different** networks, for example campus and internet
- Ethernet cables: often **1 Gbps**, for servers **10 Gbps** and more

<div class="callout">Switch = the hallway inside. Router = the door to the street.</div>

<!--
Companies and universities run enterprise networks. They work like a home network, but with hundreds or thousands of devices, so they need more equipment.

On the left are the devices: PCs, printers, Wi-Fi access points and servers. Every building has switches that connect the devices inside. All switches lead to the campus router. It connects the campus to the internet through an ISP.

A switch connects devices inside one network. A router connects different networks. A switch is like a hallway between the rooms of a building, and a router is like the door to the street.

Ethernet is the standard for cables in these networks. Common speeds are 100 Mbps, 1 Gbps and 10 Gbps. Access points in the rooms and halls add Wi-Fi.
-->

---
minutes: 2
---

# Wireless: Wi-Fi or cellular?

| | **Wi-Fi** | **Cellular (4G/5G)** |
| --- | --- | --- |
| Reach | one building, about 100 ft | a city, up to about 20 miles |
| Who runs it? | you, a school, a café | a phone company |
| Speed | 54 Mbps (2003) up to 9.6 Gbps (Wi-Fi 6, in theory) | 5G goal: at least 100 Mbps for users |
| Shared? | yes | yes |

<p class="cred">5G goal: <a href="https://www.itu.int/en/ITU-R/study-groups/rsg5/rwp5d/imt-2020/Documents/S01-1_Requirements%20for%20IMT-2020_Rev.pdf" target="_blank">ITU, IMT-2020</a>. Wi-Fi 6: <a href="https://www.mathworks.com/help/wlan/ug/overview-of-wifi-7-or-ieee-802-11-be.html" target="_blank">MathWorks</a></p>

<div class="callout">Radio is always <b>shared</b>: more people in the room means less speed for each.</div>

<style>
.slidev-layout.slidev-layout table { font-size: 21px; }
.cred { margin: 6px 0 8px !important; font-size: 18px !important; color: #475569; }
</style>

<!--
Wireless access networks use radio. There are two kinds.

Wi-Fi is a local network. It reaches about 100 feet inside a building. An access point connects the wireless devices to a router with a cable. The standard is called IEEE 802.11. An early version from 2003, 802.11g, reached 54 Mbps. Wi-Fi 6 can reach 9.6 Gbps in theory, but real speeds are much lower.

By the way, Wi-Fi is not short for "wireless fidelity". It is a brand name that was invented to sound good.

Cellular networks cover large areas. A cell tower can reach phones up to about 20 miles away, but in cities the cells are much smaller. Each generation got faster: roughly 3 Mbps with 3G, 30 Mbps with 4G, and 100 Mbps or more with 5G. The International Telecommunication Union, ITU, set 100 Mbps for users as a goal for 5G.

Both are shared: all devices near an access point or a tower use the same radio channel.
-->

---
minutes: 2
---

# Practice: which connection is it?

<SortIt
  :bins="['DSL', 'Cable', 'Wi-Fi', 'Cellular']"
  :items="[
    { text: 'It uses the telephone line of the house.', bin: 0, why: 'Calls and data share one phone line.' },
    { text: 'It gets slower when all neighbors watch movies.', bin: 1, why: 'The homes share one coaxial cable.' },
    { text: 'You watch a video on a bus on the highway.', bin: 3, why: 'Only cell towers reach that far.' },
    { text: 'Your laptop connects to the access point in the library.', bin: 2, why: 'It is local radio inside a building.' },
  ]"
/>

<!--
DSL uses the telephone line. Cable internet can get slower when the neighbors are online, because they share the coaxial cable. On a bus, the phone uses the cellular network. In the library, the laptop uses Wi-Fi.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# What carries the bits?

Copper, glass and radio.

<!--
Part 3 is about the physical media: the materials that carry the bits.
-->

---
minutes: 2.5
---

# Three cables you may meet

<div class="three">
<figure>
<img src="/twisted-pair.jpg" alt="A yellow network cable is cut open. Four pairs of thin colored wires come out, and the two wires of each pair are twisted around each other." />

**Twisted pair:** copper wires, twisted against noise. *Up to 10 Gbps*

</figure>
<figure>
<img src="/coax.jpg" alt="A coaxial cable next to a coin. The outer cover is removed, so the woven metal shield and the inner wire are visible." />

**Coaxial:** one inner wire and a metal shield. *Hundreds of Mbps per channel*

</figure>
<figure>
<img src="/fiber.jpg" alt="Twelve glass fibers in different colors next to a paper clip. Each fiber is much thinner than the paper clip." />

**Glass fiber:** light pulses. *Fastest, long distances, no electric noise*

</figure>
</div>

<p class="cred">Photos: <a href="https://commons.wikimedia.org/wiki/File:CAT6_twisted_pair.JPG" target="_blank">Agott</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank">CC BY-SA 3.0</a>; <a href="https://commons.wikimedia.org/wiki/File:Coaxial_cable_braided_wire.jpg" target="_blank">Wtshymanski</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank">CC BY-SA 4.0</a>; <a href="https://commons.wikimedia.org/wiki/File:12_Optical_fibers_(1).jpg" target="_blank">Cjp24</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank">CC BY-SA 4.0</a></p>

<style>
.three { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
.three figure { margin: 0; }
.three img { width: 100%; height: 190px; object-fit: cover; border-radius: 10px; }
.three p { margin: 10px 0 0 !important; font-size: 21px; line-height: 1.4; }
.cred { margin: 14px 0 0 !important; font-size: 18px !important; color: #475569; }
</style>

<!--
Twisted pair cable contains pairs of copper wires. The two wires of a pair are twisted around each other, because this reduces disturbance from other cables. Ethernet cables are of this kind. Category 5 cables carry 100 Mbps to 1 Gbps, and category 6 cables carry up to 10 Gbps.

Coaxial cable has an inner copper wire and a metal shield around it. Both have the same center, which explains the name. The shield keeps noise out. The cable can carry many channels at different frequencies, with hundreds of Mbps per channel. This is called broadband. Data travels in both directions. Cable TV and cable internet use it.

Glass fiber carries pulses of light. One pulse can stand for one bit. Fiber reaches tens to hundreds of Gbps. Electric noise does not disturb light, so there are very few errors, and the signal can travel far before it needs to be refreshed. The photo shows twelve fibers next to a paper clip.
-->

---
minutes: 2.5
---

# Radio waves need no cable

<WaveLab />

<!--
Radio signals are electromagnetic waves, like light. Four words describe a wave.

The wavelength is the length of one wave. The frequency says how many waves pass per second. They belong together: wavelength = speed of light divided by frequency. The speed of light is about 300,000,000 meters per second. For Wi-Fi at 2.4 GHz, this is 300,000,000 ÷ 2,400,000,000 = 0.125 m, or 12.5 cm. For 700 MHz, it is about 43 cm, and for 5 GHz it is 6 cm. So a higher frequency means a shorter wave.

The amplitude is the height of the wave. A stronger signal has a higher amplitude, and it changes over time. The direction says where the wave travels: a cell tower sends in many directions, and a satellite dish points in one.

Lower frequencies usually reach farther and pass through walls better. Higher frequencies are often faster, but they do not reach as far. The drawing shows 60 cm of space.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 4</div>

# The middle of the internet

How data finds its way.

<!--
Part 4 leaves the edge and looks at the network core, the middle of the internet.
-->

---
minutes: 2
---

# Big data travels in small packets

<svg viewBox="0 0 868 150" role="img" aria-label="A photo is cut into three packets. Each packet has a header with the addresses and a number, and a piece of the data." text-anchor="middle" fill="#0f172a">
  <defs><marker id="pk" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#0f172a" /></marker></defs>
  <rect x="4" y="42" width="150" height="66" rx="10" fill="#fff" stroke="#0f172a" stroke-width="3" /><text x="79" y="82.7" style="font-size: 22px; font-weight: 700">Photo</text>
  <path d="M160 75 H214" fill="none" stroke="#0f172a" stroke-width="4" marker-end="url(#pk)"/>
  <rect x="224" y="20" width="96" height="110" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="272" y="82" style="font-size: 20px; font-weight: 700">Header</text><rect x="320" y="20" width="100" height="110" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="370" y="82" style="font-size: 20px; font-weight: 700">Piece 1</text>
  <rect x="440" y="20" width="96" height="110" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="488" y="82" style="font-size: 20px; font-weight: 700">Header</text><rect x="536" y="20" width="100" height="110" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="586" y="82" style="font-size: 20px; font-weight: 700">Piece 2</text>
  <rect x="656" y="20" width="96" height="110" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="704" y="82" style="font-size: 20px; font-weight: 700">Header</text><rect x="752" y="20" width="100" height="110" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="802" y="82" style="font-size: 20px; font-weight: 700">Piece 3</text>
</svg>

- The **core** is a mesh of routers: many routers, many possible ways
- **Packet switching:** a host cuts its message into packets
- **Header:** from whom, to whom, which number?
- Each router reads the address and sends the packet **one step closer**

<div class="callout">Small packets let many people <b>share the same links</b>.</div>

<!--
The core of the internet is a mesh of routers. Mesh means that the routers are connected in many ways, so there are many possible paths and no single center.

A host does not send a large photo in one piece. It cuts the data into packets. Every packet gets a header with the address of the sender, the address of the receiver and information about its place in the message.

A router reads the destination address, chooses the next router, and forwards the packet. Then the next router does the same, until the packet arrives. This is called packet switching. The receiver puts the pieces together.

The advantage: nobody blocks a link for a long time. The packets of many people can take turns on the same link.
-->

---
minutes: 4
---

# Send it: three packets to Leo

<RouteLab />

<!--
Maya sends a photo in three packets. Between Maya and Leo are six routers.

All links work: packet 1 takes the upper way, R1, R2, R4, R6. Then the upper way is busy, so R1 sends packet 2 the lower way, R1, R3, R5, R6. Packet 3 takes the upper way again and arrives before packet 2. The packets arrive in the order 1, 3, 2, but each one has a number, so Leo's phone can sort them.

The link between R2 and R4 is broken: R2 sends packet 1 to R5 instead. The routers inform each other about the problem, and R1 uses the lower way for the next packets. All of them arrive. This is a great strength of packet switching: the network can find another way by itself.

The example is simplified. In real networks, the packets of one message often take the same way, but they do not have to.
-->

---
minutes: 1.5
---

# Quick check: slow in the evening

<div class="cols center">
<div>

Every evening at 8 pm, the internet in Ana’s home gets slow. Her neighbors say the same.

**Which connection is most likely?**

</div>
<div>

<Quiz
  :options="['DSL', 'Cable', 'An Ethernet cable']"
  :answer="1"
  explain="The neighbors share one coaxial cable, and in the evening everybody uses it."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is B, cable. The homes in a neighborhood share the same coaxial cable. In the evening, many people are online at the same time, so each one gets less.

With DSL, each home has its own line to the phone company. An Ethernet cable connects a device to the router inside the home, so the neighbors have no effect on it.
-->

---
minutes: 1
---

# Four ideas to take home

- **Hosts** at the edge, **routers and switches** in the middle, **links** in between
- The internet is a **network of networks** with shared **protocols**
- Homes get online by **DSL, cable, fiber or radio**; some links are **shared**
- Data travels in **packets**, and routers find the way

<!--
Four ideas summarize the lecture. Hosts are at the edge, routers and switches are in the middle, and links connect them. The internet is a network of networks, and shared protocols make it work. Homes get online by DSL, cable, fiber or radio, and some of these connections are shared. Data travels in packets, and routers find the way for each one.
-->

---
hide: true
minutes: 0
---

# How getting online connects to CS2023

| In this lecture | CS2023 knowledge unit |
| --- | --- |
| Importance of networks; access and fairness | NC-Fundamentals 1 (CS Core) |
| ISPs, networks, content providers | NC-Fundamentals 2 (CS Core) |
| Packet switching | NC-Fundamentals 3 (CS Core) |
| Hosts, switches, routers, access points | NC-Fundamentals 6 (CS Core) |
| Bandwidth, cables, radio; Ethernet and Wi-Fi | NC-SingleHop 1, 4 (KA Core) |

- **Dispositions:** collaborative, meticulous

<p class="small">Numbers are topic numbers. Checked against the CS2023 Body of Knowledge (csed.acm.org). Introductory coverage; not full CS Core or KA Core treatment.</p>

<style>
.slidev-layout.slidev-layout table { font-size: 20px; }
.slidev-layout.slidev-layout .small { font-size: 18px; }
</style>

<!--
How this lecture maps to Computer Science Curricula 2023 (CS2023), checked against the Body of Knowledge published at csed.acm.org.

NC-Fundamentals: topic 1 is the importance of networking and its challenges, topic 2 is the organization of the internet, topic 3 is switching techniques, and topic 6 is network elements. NC-SingleHop: topic 1 is modulation, bandwidth and communication media, and topic 4 is Ethernet and Wi-Fi.

Sources of the facts: the FCC report Measuring Broadband America (data from September and October 2022), the ITU requirements for IMT-2020 (5G), the introduction to the IETF at ietf.org, and CableLabs for hybrid fiber coax. All explanations, examples and drawings were made for this course.

The coverage is introductory and does not complete any CS2023 unit.
-->

---
minutes: 0.5
---

# Next time: networks work together

<div class="cols">
<div class="card blue">

### Coming up

How millions of networks connect, what **layers** are, and what happens when you open a **web page**

</div>
<div class="card orange">

### Try this at home

Find the box that connects your home. Which parts are inside: modem, router, access point? Which devices use a **cable**, and which use **radio**?

</div>
</div>

<Credit />

<!--
The next lecture shows how millions of networks are connected, how layers make this manageable, and what happens when somebody opens a web page.

The take-home task: find the box that connects your home to the internet. The label on the box or the website of the provider says which parts are inside. In a dorm, look for the access point on the ceiling and the network socket in the wall.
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
