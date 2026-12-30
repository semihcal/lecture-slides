---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1500 – From Packets to Waves
info: |
  What happens below your browser? You will find lost pieces with TCP, read
  the labels on packets, change an IP address bit by bit, and turn zeros and
  ones into waves.
layout: cover
minutes: 0.5
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1500</div>

# From packets <span class="hl">to waves</span>

<p class="cover-course">Introduction to Computer Science</p>

<div class="cover-topics">
  <span>TCP and UDP</span>
  <span>IP addresses</span>
  <span>Ethernet</span>
  <span>Signals</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
<rect x="40" y="26" width="240" height="70" rx="12" fill="#c7d2fe" stroke="#3730a3" stroke-width="5" /><path d="M120 26 V96" stroke="#3730a3" stroke-width="5" /><path d="M160 104 V138" stroke="#0f172a" stroke-width="6" /><path d="M146 130 L160 148 L174 130 Z" fill="#0f172a" />
    <g text-anchor="middle" style="font-size: 34px; font-weight: 700"><text x="80" y="73">IP</text><text x="200" y="73">data</text><text x="160" y="190" style="font-family: monospace">1 0 1 1</text></g>
    <path d="M10 256 q14 -56 28 0 t28 0 t28 0 q12 -18 24 0 t24 0 t24 0 q14 -56 28 0 t28 0 t28 0 t28 0" fill="none" stroke="#c2410c" stroke-width="7" />
  </svg>
</div>
</div>

<!--
This is the last of three lectures about networks. It goes down through the lower layers: transport, network, link and physical.

The drawing shows a packet with an IP header, the bits that it consists of, and a wave that carries these bits.
-->

---
minutes: 1
---

# Today you will learn to do four things

<div class="card">

- **Compare** TCP and UDP <span class="tag">NC</span>
- **Read** the important parts of a packet <span class="tag">NC</span>
- **Tell apart** IP addresses and MAC addresses <span class="tag">NC</span>
- **Show** how bits become signals <span class="tag">NC</span>

</div>

<!--
There are four goals: compare TCP and UDP, read the important parts of a packet, tell IP addresses and MAC addresses apart, and show how bits become signals.

NC is the CS2023 code for the knowledge area Networking and Communication.
-->

---
minutes: 1.5
---

# Warm-up: who does this job?

<SortIt
  :bins="['Transport', 'Network', 'Link', 'Physical']"
  :items="[
    { text: 'From computer to computer, around the world', bin: 1, why: 'IP and the routers do this.' },
    { text: 'To the next device only', bin: 2, why: 'Like the tag on the truck.' },
    { text: 'From app to app', bin: 0, why: 'Like the name on the gift box.' },
    { text: 'Send the bits as signals', bin: 3, why: 'Like the road.' },
  ]"
/>

<!--
The network layer brings data from computer to computer. The link layer brings it to the next device. The transport layer connects two apps. The physical layer sends the bits as signals. This lecture visits these four layers from top to bottom.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# The transport layer

From app to app.

<!--
Part 1 is about the transport layer and its two protocols, TCP and UDP.
-->

---
minutes: 2
---

# One computer, many apps

<svg viewBox="0 0 868 176" role="img" aria-label="A laptop runs a browser, a mail app and a game. Each has a port number. Data arrives with a port number and goes to the right app." text-anchor="middle" fill="#0f172a">
  <defs><marker id="po" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#0f172a" /></marker></defs>
  <path d="M380 88 H476" fill="none" stroke="#0f172a" stroke-width="5" marker-end="url(#po)"/>
  <path d="M640 88 L686 32 M640 88 H686 M640 88 L686 144" fill="none" stroke="#475569" stroke-width="4" />
  <rect x="4" y="48" width="376" height="80" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="192" y="84" style="font-size: 22px; font-weight: 700">Data for port 51544</text><text x="192" y="109" style="font-size: 18px">arrives at the laptop</text>
  <rect x="476" y="48" width="164" height="80" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="558" y="84" style="font-size: 22px; font-weight: 700">Transport</text><text x="558" y="109" style="font-size: 18px">reads the port</text>
  <rect x="686" y="6" width="178" height="50" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="775" y="37.3" style="font-size: 18px; font-weight: 700">Browser 51544</text>
  <rect x="686" y="63" width="178" height="50" rx="10" fill="#fff" stroke="#0f172a" stroke-width="3" /><text x="775" y="94.3" style="font-size: 18px; font-weight: 700">Mail 51620</text>
  <rect x="686" y="120" width="178" height="50" rx="10" fill="#fff" stroke="#0f172a" stroke-width="3" /><text x="775" y="151.3" style="font-size: 18px; font-weight: 700">Game 52001</text>
</svg>

- A **port** is a number for an app, like a room number in a hotel
- **Sender:** cuts the message into *segments*
- **Receiver:** puts the segments together again

<div class="callout">The two apps feel directly connected. They do not see the routers in between.</div>

<!--
Many apps use the internet at the same time on one laptop. When data arrives, the transport layer must give it to the right app. For this, each app uses a number, the port. In the example, the data is for port 51544, which is the browser.

A hotel works in a similar way. The street address leads to the building, and the room number leads to the guest. The IP address leads to the computer, and the port leads to the app.

On the sender's side, the transport layer cuts a message into segments and passes them to the network layer. On the receiver's side, it puts the segments together and passes the message to the app.

The transport layer runs only on the hosts, at both ends. For the apps, it looks like a direct connection. This is called logical communication. Servers use fixed port numbers: 80 for HTTP and 443 for HTTPS. The port numbers for the apps on the laptop are invented examples.
-->

---
minutes: 4
---

# Try it: one piece gets lost

<TcpUdpLab />

<!--
The message "SEE YOU AT 6" is sent in three pieces, and piece 2 gets lost.

With TCP, both sides first set up a connection. Piece 1 arrives and is confirmed. Piece 2 is lost. Piece 3 arrives, and now the receiver sees that number 2 is missing. The sender sends piece 2 again. At the end, the app gets the complete message in the right order.

With UDP, there is no connection. The pieces are just sent. Piece 2 is lost, and nobody notices or repairs it. The app gets "SEE ... AT 6". But it was faster and simpler.

The example is simplified. Real TCP counts bytes instead of pieces, and it also sends a piece again when no confirmation arrives in time.
-->

---
minutes: 2
---

# Careful TCP, quick UDP

| | **TCP** | **UDP** |
| --- | --- | --- |
| Connection first? | yes | no |
| Lost data | is **sent again** | stays lost |
| Order | always **right** | may be mixed |
| Slows down for a busy receiver or network? | yes | no |
| Good for | web, email, files | calls, live games, DNS |

<div class="callout"><b>Neither one promises</b> a fixed speed or a maximum waiting time.</div>

<!--
TCP is the Transmission Control Protocol. It sets up a connection, sends lost data again, and delivers everything in the right order. It also has two kinds of brakes. Flow control: the sender slows down when the receiver is too busy. Congestion control: the sender slows down when the network is too full.

UDP is the User Datagram Protocol. It has no connection and no extras. It does its best, but it gives no guarantee. This is called best effort.

Why would anybody want UDP? In a video call, an old sound that arrives late is useless. It is better to continue with the new sound. The same is true for the position of a player in a live game. An app can also build its own checks on top of UDP. Modern web traffic with HTTP/3 does this.

Neither protocol can promise a certain speed or a maximum delay.
-->

---
minutes: 2
---

# Practice: TCP or UDP?

<SortIt
  :bins="['TCP', 'UDP']"
  :items="[
    { text: 'You download your homework file.', bin: 0, why: 'One missing piece would break the file.' },
    { text: 'You talk to a friend in a video call.', bin: 1, why: 'A late sound is useless. Better to go on.' },
    { text: 'Your bank shows your account.', bin: 0, why: 'Every digit must arrive.' },
    { text: 'A live game sends your position many times per second.', bin: 1, why: 'The next position comes in a moment anyway.' },
  ]"
/>

<!--
A file needs every piece, so TCP is right. A video call needs speed, and a lost sound does not matter much, so UDP is the usual choice. Bank data must be complete, so it uses TCP. A live game sends the position many times per second. If one message is lost, the next one replaces it, so UDP fits well.
-->

---
minutes: 2.5
---

# Read the TCP label

<LabelLab
  name="TCP header (the important parts)"
  data="Data: a piece of the web page"
  :fields="[
    { q: 'From which app?', v: '443', say: 'Source port: the app that sends. 443 is the number for secure web servers.' },
    { q: 'To which app?', v: '51544', say: 'Destination port: the app that receives, here the browser on the laptop.' },
    { q: 'Which piece is it?', v: '2001', say: 'Sequence number: the number of the first byte in this piece. It keeps the order.' },
    { q: 'What do I expect next?', v: '731', say: 'Acknowledgment number: “I have everything before byte 731.”' },
    { q: 'How much can I take?', v: '64240', say: 'Receive window: the free space in bytes. This is flow control.' },
    { q: 'Is it damaged?', v: '0x5C1E', say: 'Checksum: a check number. If it does not match, the piece is thrown away.' },
  ]"
/>

<!--
The header of a TCP segment works like the label on a package. Every field answers a question.

The source port and the destination port say which apps are talking. The sequence number says which piece this is. TCP counts bytes, so 2001 means that this piece starts with byte number 2001. The acknowledgment number says which byte is expected next, so everything before it has arrived. The receive window says how many bytes the other side may send now. The checksum shows if the data was damaged on the way.

There are more fields. Small flags control the connection: SYN starts it, ACK marks a confirmation, FIN ends it, and RST stops it at once. The header length says where the data begins. There is also a rarely used urgent pointer, and optional fields. Without options, the TCP header has 20 bytes. The values on the slide are invented. The format is defined in RFC 9293.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# The network layer

From computer to computer.

<!--
Part 2 is about the network layer and its protocol, IP.
-->

---
minutes: 1.5
---

# Routers work at this layer

<svg viewBox="0 0 868 128" role="img" aria-label="A laptop, three routers and a server in a row. Laptop and server use all layers. Routers read only up to the network layer." text-anchor="middle" fill="#0f172a">
  <path d="M130 50 H740" fill="none" stroke="#475569" stroke-width="4" />
  <rect x="4" y="12" width="140" height="76" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="74" y="46" style="font-size: 22px; font-weight: 700">Laptop</text><text x="74" y="71" style="font-size: 18px">all layers</text>
  <rect x="212" y="12" width="112" height="76" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="268" y="46" style="font-size: 22px; font-weight: 700">Router</text><text x="268" y="71" style="font-size: 18px">reads IP</text>
  <rect x="384" y="12" width="112" height="76" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="440" y="46" style="font-size: 22px; font-weight: 700">Router</text><text x="440" y="71" style="font-size: 18px">reads IP</text>
  <rect x="556" y="12" width="112" height="76" rx="10" fill="#fed7aa" stroke="#c2410c" stroke-width="3" /><text x="612" y="46" style="font-size: 22px; font-weight: 700">Router</text><text x="612" y="71" style="font-size: 18px">reads IP</text>
  <rect x="728" y="12" width="136" height="76" rx="10" fill="#e0e7ff" stroke="#3730a3" stroke-width="3" /><text x="796" y="46" style="font-size: 22px; font-weight: 700">Server</text><text x="796" y="71" style="font-size: 18px">all layers</text>
  <text x="434" y="120" style="font-size: 20px; font-weight: 600; text-anchor: middle; fill: #0f172a">one IP packet, many steps</text>
</svg>

- The sender packs the segment into a **datagram** with two IP addresses
- **Every router** reads the destination and chooses the next step: *routing*
- The protocol is called **IP**, the *Internet Protocol*

<div class="callout">IP does its best, but packets can get lost. That is why TCP is useful.</div>

<!--
The network layer brings data from one computer to another computer, even in a different network far away. Its protocol is IP, the Internet Protocol.

The sender puts the segment of the transport layer into a datagram. The new header contains the IP address of the sender and of the receiver. The receiver takes the segment out again.

In between are the routers. The laptop and the server use all five layers, but a router only needs the lower three. It reads the destination address and decides where the packet goes next. This is called routing.

IP gives no guarantee. A packet can be lost, for example when a router is too busy. TCP, one layer higher, notices this and sends the data again.
-->

---
minutes: 2.5
---

# Read the IP label

<LabelLab
  name="IP header (the important parts)"
  data="Data: the TCP segment with its own header"
  :fields="[
    { q: 'From which computer?', v: '203.0.113.80', say: 'Source IP address: here the web server.' },
    { q: 'To which computer?', v: '192.0.2.10', say: 'Destination IP address: here the laptop. Every router reads it.' },
    { q: 'How many steps are left?', v: '64', say: 'Time to live (TTL): each router subtracts 1. At 0, the packet is thrown away, so it cannot travel forever.' },
    { q: 'Who gets the data?', v: 'TCP', say: 'Protocol: the data goes up to TCP or to UDP.' },
    { q: 'How long is it?', v: '1500 bytes', say: 'Total length: header and data together.' },
    { q: 'Which version of IP?', v: '4', say: 'Version: 4 or 6. You will see the difference soon.' },
  ]"
/>

<!--
The IP header also works like a label. The two addresses say where the packet comes from and where it goes. The time to live, TTL, is a counter. Each router subtracts 1, and when it reaches 0, the packet is thrown away. Without it, a packet could travel in circles forever. The protocol field says if the data is for TCP or UDP. The length is the size of the whole datagram. The version is 4 or 6.

There are more fields in IPv4. The header length says where the data begins. Type of service can give some packets priority. Three fields, identifier, flags and offset, are used when a large packet has to be cut into smaller ones. The header has its own checksum, and there are optional fields.

An IPv4 header without options has 20 bytes, and a TCP header also has 20 bytes. So every packet carries at least 40 bytes of labels. The addresses are reserved for examples. The format is defined in RFC 791.
-->

---
minutes: 3
---

# Try it: change an IP address

<IpLab />

<!--
An IPv4 address has 32 bits. People write it as four numbers with dots. Each number stands for 8 bits, so it is between 0 and 255.

The example starts with 192.0.2.10. The last number, 10, is 00001010 in binary: 8 + 2. When all eight bits are 1, the number is 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 255. So an address such as 192.0.2.300 cannot exist.

This is the same place value system as in the lecture about binary numbers.

A device can have more than one address. Each network connection, for example Wi-Fi and Ethernet, gets its own.
-->

---
minutes: 1.5
---

# We ran out of addresses!

<div class="cols">
<div class="card orange">

### IPv4

**32 bits**

`192.0.2.10`

About **4.3 billion** addresses. Too few for all devices!

</div>
<div class="card blue">

### IPv6

**128 bits**

`2001:db8::10`

About **340 trillion trillion trillion** addresses

</div>
</div>

- At home, **NAT** helps: many devices share one public address

<div class="callout">One more bit doubles the number. 96 more bits: 2 × 2 × 2 … 96 times!</div>

<!--
With 32 bits, there are 2 to the power of 32 addresses, which is 4,294,967,296, about 4.3 billion. This sounds like a lot, but there are more people and even more devices.

There are two answers to this problem. The first one is NAT: all devices in a home share one public address, and the router keeps track of who asked for what. The second one is a new version, IPv6, with 128 bits. 2 to the power of 128 is about 3.4 × 10 to the power of 38. IPv6 addresses are written in hexadecimal, and the two colons mean that there are only zeros in between.

Both versions are in use today. The addresses on the slide are reserved for examples.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# The link layer

To the next device.

<!--
Part 3 is about the link layer, which brings a packet only one step further.
-->

---
minutes: 2
---

# Where is the link layer?

<div class="cols center">
<div>

- It moves data to the **next device** on the same link
- The datagram travels inside a **frame**
- Most of it is in the **network card** (NIC), today often a small chip

<div class="card blue">

**Hardware** (the card) + **firmware** (inside it) + **software** (the driver)

</div>

</div>
<div>
<img src="/network-card.jpg" alt="A green network card for a PC. It has two sockets for Ethernet cables on the left, a large black cooler and gold contacts at the bottom." />

<p class="cred">Network card with two Ethernet sockets. Photo: <a href="https://commons.wikimedia.org/wiki/File:Intel_X540-T2.jpg" target="_blank">Dmitry Nosachev</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank">CC BY-SA 4.0</a></p>

</div>
</div>

<style>
img { width: 100%; border-radius: 10px; }
.cred { margin: 8px 0 0 !important; font-size: 18px !important; color: #475569; }
</style>

<!--
The link layer moves data from one device to the next one on the same link, for example from a laptop to the Wi-Fi access point or from a switch to a router. The sender puts the datagram into a frame, and the receiver takes it out.

Every host has a link layer. Most of it is in the network interface card, NIC. In a desktop PC, it can be a separate card such as the one in the photo. It has two sockets for Ethernet cables, and the gold contacts connect it to the system bus. In a laptop, it is a small chip on the main board.

The link layer is a mix of hardware, firmware and software. The card sends and receives the signals. Small programs inside the card, the firmware, control it. The driver is the part of the operating system that talks to the card.
-->

---
minutes: 1.5
---

# Two addresses, two jobs

| | **IP address** | **MAC address** |
| --- | --- | --- |
| Example | `192.0.2.10` | `00-00-5E-00-53-01` |
| Size | 32 or 128 bits | 48 bits, in hexadecimal |
| Used for | the **whole way** | the **next step** only |
| Belongs to | the network you are in | the network card |
| Like | an address label | a name tag |

<div class="callout">In a café, your laptop gets a <b>new IP address</b>. Its MAC address comes with the card.</div>

<!--
A computer has two kinds of addresses. The IP address is used for the whole way through the internet. It depends on the network, so a laptop gets a new one when it moves from home to a café.

The MAC address is used only on the local network, to bring a frame to the next device. MAC stands for Media Access Control. It has 48 bits, written as 12 hexadecimal digits, and each digit stands for 4 bits. The manufacturer gives it to the network card.

A MAC address is not always fixed. Many phones and laptops can use a random MAC address in public Wi-Fi networks, which protects privacy: a shop or an airport cannot recognize the device so easily.

The addresses on the slide are reserved for examples.
-->

---
minutes: 1.5
---

# Quick check: Wi-Fi and cable

<div class="cols center">
<div>

A laptop has a **Wi-Fi adapter** and a **socket for an Ethernet cable**.

**How many MAC addresses can it have?**

</div>
<div>

<Quiz
  :options="['One, because it is one computer', 'One for each network adapter', 'None, only routers have MAC addresses']"
  :answer="1"
  explain="The address belongs to the adapter, not to the computer."
/>

</div>
</div>

<style>
:deep(.opt .text) { font-family: var(--slidev-font-sans); }
</style>

<!--
The answer is B. Every network adapter has its own MAC address. A laptop with Wi-Fi and Ethernet has two adapters, so it can have two different MAC addresses.

Routers have MAC addresses too, one for each of their connections, but they are not the only devices that have them.
-->

---
minutes: 2
---

# Read the Ethernet label

<LabelLab
  name="Ethernet frame"
  data="Data: the IP datagram, up to 1,500 bytes"
  :fields="[
    { q: 'Ready to listen?', v: '10101010…', say: 'Preamble: 8 bytes before the frame. They wake up the receiver and set the same rhythm.' },
    { q: 'Who is next?', v: '00-00-5E-00-53-02', say: 'Destination MAC address: the next device, for example the router.' },
    { q: 'Who sends it?', v: '00-00-5E-00-53-01', say: 'Source MAC address: the device that sends this frame.' },
    { q: 'What is inside?', v: 'IPv4', say: 'Type: which protocol gets the data? Usually it is IP.' },
    { q: 'Is it damaged?', v: '0x8D41A2F7', say: 'CRC: a check number at the end. If it is wrong, the frame is thrown away.' },
  ]"
/>

<style>
:deep(.lbl-g b) { font-size: 20px; }
</style>

<!--
Ethernet is the most common link protocol for cables. Its frame has a few fields.

The preamble is a pattern of ones and zeros with 8 bytes. It tells the receiver that a frame is coming and helps both sides to use the same speed. Then come the destination and the source MAC address with 6 bytes each. The type says what is inside, usually an IP datagram. The data can have up to 1,500 bytes.

At the end comes the CRC, the cyclic redundancy check. The sender calculates a number from the bits, and the receiver calculates it again. If the two numbers are different, the frame was damaged and is thrown away. The idea is similar to a parity bit, but it finds many more errors.

The values are invented examples.
-->

---
minutes: 3
---

# Two devices, one channel: CSMA

<CsmaLab />

<!--
When several devices share one channel, they need a rule. CSMA stands for Carrier Sense Multiple Access. In simple words: listen before you talk.

One after the other: A listens, and the channel is free, so A sends. B also wants to send, but it hears A and waits. When A is done, B listens again and sends.

Both at the same time: A and B listen in the same moment. Both think that the channel is free and start. The signals mix, and both frames are destroyed. This is a collision. A signal needs some time to travel, so a device cannot always hear that another one has just started. Then each device waits for a random time. It is unlikely that both choose the same time, so the second try works.

People do the same in a conversation: when two people start to speak at once, both stop, and one of them begins again.

Early Ethernet could also detect a collision and stop at once. This is called CSMA/CD. Wi-Fi tries to avoid collisions, which is called CSMA/CA. Modern Ethernet with switches gives every device its own link, so collisions do not happen there anymore.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 4</div>

# The physical layer

Only bits, no messages.

<!--
Part 4 is about the lowest layer, which sends the bits.
-->

---
minutes: 1.5
---

# How does a 1 travel?

<div class="three">
<div class="card blue">

### Copper

**Electric** signals

*DSL, cable, Ethernet*

</div>
<div class="card orange">

### Glass fiber

**Light** pulses

*Long distances, data centers*

</div>
<div class="card">

### Air

**Radio** waves

*Wi-Fi, 4G/5G*

</div>
</div>

**The problem:** bits are **digital**, only 0 or 1. Waves are **analog**, smooth and continuous.

<div class="callout">How can a smooth wave carry 0s and 1s? We <b>change the wave</b>: this is called <b>modulation</b>.</div>

<style>
.three { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.three p { font-size: 22px; }
</style>

<!--
The physical layer does not know anything about messages, packets or addresses. It only sends bits. Copper cables carry electric signals, glass fiber carries light, and the air carries radio waves.

There is one problem. Bits are digital: they are only 0 or 1. Many media carry analog signals, which are smooth waves. The lecture about digital information showed how an analog signal becomes digital. Here, the opposite is needed: digital data must travel on an analog wave.

The solution is modulation. The sender changes the wave in a way that both sides know, and the receiver translates the changes back into bits.
-->

---
minutes: 3
---

# Try it: turn bits into waves

<ModLab />

<!--
A wave can be changed in three ways.

Amplitude shift keying changes the height of the wave, like a loud and a soft sound. A high wave means 1, and a low wave means 0. Frequency shift keying changes the speed of the wave, like a high and a low tone. Many short waves mean 1, and a few long waves mean 0. Phase shift keying changes where the wave starts. If it first goes up, it means 1, and if it first goes down, it means 0.

The example starts with the bits 1 0 1 1 0. Each bit gets the same amount of time.

AM radio changes the amplitude and FM radio changes the frequency, which explains their names: amplitude modulation and frequency modulation.
-->

---
minutes: 2
---

# More levels carry more bits

<div class="cols center">
<div>

| Levels of the wave | Bits per signal |
| --- | --- |
| 2 | 1 |
| 4 | 2 |
| 8 | 3 |
| 16 | **?** |

</div>
<div>

<Quiz
  :options="['4 bits', '8 bits', '16 bits']"
  :answer="0"
  explain="2 × 2 × 2 × 2 = 16, so 4 bits."
/>

</div>
</div>

<div class="callout">With 4 levels, one signal can mean 00, 01, 10 or 11.</div>

<!--
With two levels, one signal carries one bit. With four levels, one signal can stand for 00, 01, 10 or 11, so it carries two bits. With eight levels, it carries three bits.

The answer is A, 4 bits, because 2 to the power of 4 is 16. The number of levels doubles for each additional bit.

This makes a connection faster without sending more signals per second. But there is a limit: when the levels are very close together, noise can change one into another, and the receiver makes mistakes. That is one reason why Wi-Fi gets slower when the signal is weak.
-->

---
minutes: 1.5
---

# The whole trip in five lines

| Layer | What it adds to your click |
| --- | --- |
| **Application** | “Please send me this page” (HTTP) |
| **Transport** | which app, which piece; repairs losses (TCP) |
| **Network** | which computer in the world (IP) |
| **Link** | which device is next (MAC address) |
| **Physical** | a wave with 0s and 1s |

<div class="callout">All of this happens <b>for every packet</b>, usually in less than a second.</div>

<!--
This table summarizes all three lectures. A click in the browser creates an HTTP request on the application layer. The transport layer adds the port numbers and the number of the piece, and TCP repairs losses. The network layer adds the IP addresses. The link layer adds the MAC address of the next device. The physical layer turns everything into signals.

On the other side, everything is unwrapped in the opposite order, and the answer comes back in the same way.
-->

---
hide: true
minutes: 0
---

# How packets and waves connect to CS2023

| In this lecture | CS2023 knowledge unit |
| --- | --- |
| The five layers; encapsulation | NC-Fundamentals 4, 5 (CS Core) |
| UDP; reliable delivery; sending again; flow and congestion control | NC-Reliability 1–5 (KA Core) |
| Forwarding; IP versions and NAT | NC-Routing 2, 3 (KA Core) |
| Modulation, framing, CSMA, Ethernet | NC-SingleHop 1–4 (KA Core) |

- **Dispositions:** collaborative, meticulous

<p class="small">Numbers are topic numbers. Checked against the CS2023 Body of Knowledge (csed.acm.org). Introductory coverage; not full CS Core or KA Core treatment.</p>

<style>
.slidev-layout.slidev-layout table { font-size: 20px; }
.slidev-layout.slidev-layout .small { font-size: 18px; }
</style>

<!--
How this lecture maps to Computer Science Curricula 2023 (CS2023), checked against the Body of Knowledge published at csed.acm.org.

NC-Fundamentals: topic 4 is the layers and their roles, and topic 5 is layering principles such as encapsulation. NC-Reliability: topic 1 is unreliable delivery such as UDP, topic 2 is principles of reliability, topic 3 is error control, topic 4 is flow control, and topic 5 is congestion control. NC-Routing: topic 2 is forwarding, and topic 3 is IP and scalability with NAT and different versions of IP. NC-SingleHop: topic 1 is modulation, bandwidth and media, topic 2 is encoding and framing, topic 3 is medium access control, and topic 4 is Ethernet and Wi-Fi.

Sources of the facts: RFC 9293 (TCP), RFC 768 (UDP), RFC 791 (IPv4), RFC 8200 (IPv6), RFC 5737 and RFC 9542 (addresses reserved for examples). All explanations, examples and drawings were made for this course.

The coverage is introductory and does not complete any CS2023 unit.
-->

---
minutes: 0.5
---

# Keep exploring networks

<div class="cols">
<div class="card blue">

### Want to read more?

*Computer Networking: A Top-Down Approach* by James Kurose and Keith Ross (Pearson)

Optional: it is a full university textbook

</div>
<div class="card orange">

### Try this at home

Look up the **IP address** of your phone in its Wi-Fi settings. Four numbers, or a long one with colons? Is it **IPv4** or **IPv6**?

</div>
</div>

<Credit />

<!--
The book Computer Networking: A Top-Down Approach by James Kurose and Keith Ross is optional further reading. It explains networks from the application layer down to the physical layer, in much more detail than this course.

The take-home task: the Wi-Fi settings of a phone show its IP address. An address with four numbers and dots is IPv4. A long address with colons is IPv6. Many devices have both. At home, the IPv4 address often starts with 192.168, which is a private address behind NAT.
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
