---
theme: ../../../../theme
addons:
  - ../addon
title: COMP 1600 – Calling Methods, Scope and Binding
info: |
  We review how to write static methods, then look at how they are called:
  the calling syntax, methods in other classes, scope, and binding, where
  argument values are copied into parameters. We finish by writing a method
  that tests whether a String is a palindrome.
layout: cover
minutes: 1
---

<div class="cover-grid">
<div class="cover-text">

<div class="cover-pill">COMP 1600</div>

# A method gets <span class="hl">copies</span> of the values

<p class="cover-course">Introduction to Programming</p>

<div class="cover-topics">
  <span>Static methods</span>
  <span>Calling</span>
  <span>Scope</span>
  <span>Binding</span>
</div>

</div>
<div class="cover-art" aria-hidden="true">
  <svg viewBox="0 0 320 320">
    <defs>
      <marker id="cover-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto">
        <path d="M0,0 L10,5 L0,10 z" fill="#c2410c" />
      </marker>
    </defs>
    <rect x="14" y="40" width="130" height="240" rx="16" fill="#eef2ff" stroke="#3730a3" stroke-width="3" />
    <text x="79" y="74" text-anchor="middle" class="cover-art-name" style="font-size: 22px">main</text>
    <rect x="30" y="110" width="98" height="56" rx="10" fill="#ffffff" stroke="#3730a3" stroke-width="3" />
    <text x="79" y="146" text-anchor="middle" class="cover-art-name" style="font-size: 22px">a = 10</text>
    <rect x="176" y="40" width="130" height="240" rx="16" fill="#fff7ed" stroke="#c2410c" stroke-width="3" />
    <text x="241" y="74" text-anchor="middle" class="cover-art-obj" style="font-size: 22px">add</text>
    <rect x="192" y="110" width="98" height="56" rx="10" fill="#ffffff" stroke="#c2410c" stroke-width="3" />
    <text x="241" y="146" text-anchor="middle" class="cover-art-obj" style="font-size: 22px">y = 10</text>
    <path d="M130 138 L 188 138" fill="none" stroke="#c2410c" stroke-width="4" stroke-dasharray="7 5" marker-end="url(#cover-arrow)" />
    <text x="160" y="28" text-anchor="middle" class="cover-art-obj" style="font-size: 18px">copy ↓</text>
  </svg>
</div>
</div>

<!--
This lecture has three parts. First, a review of static methods: what they are, how to declare them, and value-returning versus void methods. Second, calling static methods: the syntax, methods in other classes, scope, and binding, the copying of values from a call into a method's parameters. Third, a worked example: a method that tests whether a String is a palindrome.

The drawing on the right shows two boxes side by side: main, in indigo, holding a variable a = 10, and the method add, in orange, holding its own variable y = 10. A dashed orange arrow goes from a to y, with the label "copy" above the boxes. When main calls add(5, a), the value of a is copied into add's parameter; add has its own variable, not main's.

CS2023 mapping (indicative, introductory coverage): primary knowledge area is Software Development Fundamentals (SDF) for methods, parameters, and scope; secondary is Foundations of Programming Languages (FPL) for parameter passing by value.
-->

---
hide: true
minutes: 1
---

# By the end of today, you can do four things

<div class="card">

- **Call** a static method in the same class or in another class <span class="tag">SDF</span>
- **Explain** which variables exist inside a method (scope) <span class="tag">FPL</span>
- **Trace** binding: arguments are copied into parameters <span class="tag">FPL</span>
- **Write** a method that tests whether a String is a palindrome <span class="tag">SDF</span>

</div>

<!--
These are the four objectives for today. The tags are CS2023 knowledge area codes: SDF is Software Development Fundamentals and FPL is Foundations of Programming Languages.
-->

---
minutes: 2
---

# Predict first: what does this program print?

<div class="cols wide-left center">
<div>

```java
public static void bump(int n) {
    n = n + 1;
}
// in main:
int x = 5;
bump(x);
System.out.println(x);
```

</div>
<div>

<Quiz
  :options="['5', '6', 'A compile error']"
  :answer="0"
  explain="5. bump gets a copy of x's value in its own variable n. Adding 1 to n changes only the copy; x in main is still 5."
/>

</div>
</div>

<!--
The method bump takes an int n and adds 1 to it. main sets x to 5, calls bump(x), and prints x.

The answer is 5. When bump is called, the value of x, 5, is copied into bump's own variable n. n becomes 6, but that is a different variable from x, and it disappears when bump ends. x in main is never touched. This copying is called binding, and it is today's main idea.

6 is what you would get if bump worked on x itself. It compiles fine: there is no error, just a method that has no lasting effect. To get a changed value back, a method must return it.
-->

---
minutes: 1
---

# Last time: StdDraw examples and static methods

<div class="cols center">
<div class="card blue">

### StdDraw

- Scales, canvas size, animation
- The cannon simulator, plotting

</div>
<div class="card orange">

### Static methods

- `public static type name(args)`
- `return` gives back an answer

</div>
</div>

<!--
What did we talk about last time? StdDraw examples: scales, canvas size, animation, the cannon simulator, and function plotting. And we started static methods: how to declare them, and how return gives back an answer.
-->

---
layout: center
class: text-center
minutes: 1
---

# Questions about last time?

<!--
Time for questions about last lecture: StdDraw and static methods.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 1</div>

# Static methods

A review of declaring them.

<!--
Part 1 of 3. A review of static methods.
-->

---
minutes: 1
---

# M.E.T.H.O.D. man: main can't do everything

- All our code so far has been inside **main()**
- In a big program, main gets **really long** and hard to read
- Sometimes you need to do **similar things several times**:
  - Read input and check that it falls within certain values
  - Draw a green hexagon at several different locations
  - Find the square root of several different numbers

<!--
We have written lots of code so far, and it has all been inside of the main method. What about a big program? The main method is going to get really long and hard to read: thousands of lines in one place.

Sometimes you need to do similar things several times: read some input and check that it falls within certain values, draw a green hexagon at several different locations, or find the square root of several different numbers. Copying the same lines each time makes the program longer, and every copy must be fixed when a bug is found.
-->

---
minutes: 1
---

# The idea of a method: packaged code with inputs and an answer

- A method packages up some code to **run over and over**
- It usually takes some **input** (numbers, Strings) so it can be customized
- It often gives back an **answer** (like a square root)
- Called **functions** in some other languages

<!--
Methods allow you to package up some code to run over and over. Methods usually take some input, like numbers or Strings, so that they can be customized: the same method draws a hexagon wherever it is told to. Methods often give back an answer, like the square root of a number. They are also called functions in some other languages, and procedures or subroutines in others. Math.sqrt and System.out.println are methods someone else wrote; today we write our own.
-->

---
minutes: 1
---

# Advantages of methods: modular, reusable, readable

<div class="cols3">
<div class="card blue">

### Modular

Break a program into separate **tasks**; each could go to a different programmer

</div>
<div class="card orange">

### Reusable

Use code over and over, even from other programs, like `Math.sqrt()`: **less duplication**

</div>
<div class="card">

### Readable

Each method does a **few, clear** tasks

</div>
</div>

<style>
.cols3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
</style>

<!--
The advantages of methods. More modular programming: break a program into separate tasks, and each task could be assigned to a different programmer. Code reusability: use code over and over, even from other programs, like Math.sqrt(), with less code duplication. Improved readability: each method can do a few, clear tasks, and a good method name says what it does, so main reads like a list of steps.
-->

---
minutes: 1.5
---

# Anatomy of a static method

<div class="msig"><span class="m1">public static</span> <span class="m2">type</span> <span class="m3">name</span>(<span class="m4">type arg1</span>, …, <span class="m4">type argn</span>) {<br>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="m5">statement1; … statementm;</span><br>
}</div>

<div class="mlab">
<div><span class="m1">public static</span> required syntax</div>
<div><span class="m2">type</span> type of the answer</div>
<div><span class="m3">name</span> name of the method</div>
<div><span class="m4">type arg</span> type and name of each argument</div>
<div><span class="m5">statements</span> code done by the method</div>
</div>

<style>
.msig { font-family: var(--slidev-font-mono, monospace); font-size: 19px; font-weight: 700; line-height: 1.9; margin-bottom: 14px; }
.m1, .m2, .m3, .m4, .m5 { padding: 1px 6px; border-radius: 6px; border: 3px solid; }
.m1 { border-color: #94a3b8; color: #475569; }
.m2 { border-color: var(--c-accent-2); color: var(--c-accent-2); }
.m3 { border-color: var(--c-accent); color: var(--c-accent); }
.m4 { border-color: #7c3aed; color: #7c3aed; }
.m5 { border-color: #15803d; color: #15803d; border-style: dashed; }
.mlab { display: grid; grid-template-columns: 1fr 1fr; gap: 8px 18px; font-size: 20px; }
.mlab span { font-family: var(--slidev-font-mono, monospace); font-size: 18px; font-weight: 700; margin-right: 8px; border-width: 2px; }
</style>

<!--
The anatomy of a static method, with each part boxed in its own color. public static, in gray, is required syntax for now. Then the type of the answer, in orange: int, double, String, or void for a method that gives back no answer. Then the name of the method, in indigo. In parentheses, the type and name of the first argument, through the type and name of the last argument, in purple, separated by commas; a method may have no arguments, but the parentheses are still needed. Then, in braces, dashed in green, the code done by the method: statement1 to statementm.

Methods are written inside the class, but outside main, alongside it. The arguments in the declaration are also called parameters: they are variables that receive the values passed in each call.
-->

---
minutes: 1
---

# Simple method example: given two integers, find the smaller

```java {1|2-4|5-7|all}
public static int min(int a, int b) {
    if (a < b) {
        return a;
    }
    else {
        return b;
    }
}
```

<!--
Given two integers, find the smaller. The first line declares a method named min that takes two ints, a and b, and gives back an int. Inside, if a is less than b, it returns a; otherwise it returns b. Every path through the method ends in a return with an int, which the compiler checks: a method declared to give back an int must always give back an int. When a equals b, the else branch returns b, which is the same number.
-->

---
minutes: 2
---

# Try it: follow a call to min

<CallDemo />

<!--
The interactive follows one call, int small = min(x, y), step by step. The buttons set x and y. The left box is main and the right box is min; the box that is running is highlighted. Step 1: the call jumps into min, and the values of x and y are copied into a and b. Step 2: the condition a < b is checked, and the matching return runs. Step 3: return hands the answer back to main, min ends, and its variables a and b are gone; main stores the answer in small.

a and b are copies: if min changed a, x in main would not change. And a and b only exist while min is running.
-->

---
minutes: 1
---

# Why static? For now, every method is static

- **static** methods are not connected to a particular **object**
- They perform some **simple task**
- We focus on static methods for the next week or so
- For now, every method definition includes **static**

<!--
Why static? static methods are methods that are not connected to a particular object. They are supposed to perform some simple task, given their inputs, like Math.sqrt: no Math object is needed to call it. Methods that belong to an object, like word.length() on a String, are not static; those come later. We are going to focus on static methods for the next week or so. For now, just take it as a given that the definition of every method will include the static keyword.
-->

---
minutes: 1
---

# Value-returning methods give an answer

- Methods come in two types: **value-returning** and **void**
- A value-returning method gives an **answer**:

```java
int small = min(x, y);
```

<div class="callout">The call is replaced by its answer, so it can go anywhere a value can.</div>

<!--
It is possible to divide methods into two types: value-returning methods and void methods. Value-returning methods give an answer: int small = min(x, y) calls min and stores its answer in small. The call can be used anywhere a value of its type can: in arithmetic, in a condition, as the argument to another method, as in min(min(a, b), c) for the smallest of three numbers.
-->

---
minutes: 1
---

# Void methods do something but give back no answer

```java
public static void help(int times) {
    for (int i = 0; i < times; ++i) {
        System.out.println("Help!");
    }
}
```

- Declared with **void** as the return type
- Saving their "answer" is a **compile error**: `int x = help(3);` ✗

<!--
Void methods are declared with void as their return type. Void methods do something, but give back no answer. help takes an int, times, and prints "Help!" that many times: help(3) prints it three times. It needs no return statement.

If you try to save the value they give back, there will be a compiler error: int x = help(3) does not compile, because help gives back nothing. A void method is called as a statement on its own line: help(3);. System.out.println is a void method too.
-->

---
minutes: 1
---

# return statements stop the method and hand back the answer

- Code in a method executes **line by line**, with ifs and loops allowed
- A method stops and **jumps back** to wherever it was called when it hits a **return**
- The value after `return` is **given back to the caller**

```java
public static int firstEven(int a, int b) {
    if (a % 2 == 0) return a;   // leaves here if a is even
    return b;                   // only reached if a is odd
}
```

<!--
Like most code in Java, the code inside of a method executes line by line. Of course, you are allowed to put if statements and loops inside methods. You can also put in return statements. A method will stop executing and jump back to wherever it was called from when it hits a return. The return statement is where you put the value that will be given back to the caller.

The example returns a if a is even. When that return runs, the method ends immediately, so the second line is never reached; it only runs when a is odd. (This example is added to show that a return ends the method.) A void method can use return; with no value, to stop early.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 2</div>

# Calling static methods

Using the methods we write.

<!--
Part 2 of 3. Calling static methods.
-->

---
minutes: 1.5
---

# Calling methods: defining a method is only half the game

- You have to **call** a method to use it
- Calling means giving it the **arguments** it needs, then waiting for its **answer**
- You have done many calls already: `System.out.println()`, `Math.sqrt()`
- You call **your own** methods the same way

<!--
Defining a method is only half the game: you have to call methods to use them. A method that is never called never runs. Calling a method means giving the method the parameters, or arguments, it needs, and then waiting for its answer. By now, you have done many method calls, such as System.out.println() and Math.sqrt(). You can call your own methods the same way.
-->

---
minutes: 1.5
---

# Calling syntax: Class, dot, name, then the arguments

<div class="csyn"><span class="c1">Class</span>.<span class="c2">name</span>(<span class="c3">arg1, arg2, arg3</span>);</div>

- In the **same class**? Leave off the `Class.` part
- Value-returning? Store the answer in a variable of the **right type**

```java
int small = min(4, 9);        // min is in this class
double r = Math.sqrt(2.0);    // sqrt is in the Math class
```

<style>
.csyn { font-family: var(--slidev-font-mono, monospace); font-size: 34px; font-weight: 700; text-align: center; margin: 4px 0 14px; }
.c1, .c2, .c3 { padding: 1px 8px; border-radius: 8px; border: 3px solid; }
.c1 { border-color: #94a3b8; color: #475569; }
.c2 { border-color: var(--c-accent); color: var(--c-accent); }
.c3 { border-color: var(--c-accent-2); color: var(--c-accent-2); }
</style>

<!--
The proper syntax for calling a static method gives first the name of the class that the method is in, a dot, the name of the method, then the arguments in parentheses. The syntax line shows it boxed: Class in gray, name in indigo, and the arguments in orange.

If the method is in the same class as the code calling it, you can leave off the Class. part: min(4, 9) calls a min method written in the same class. If it's a value-returning method, you can store the value into a variable of the right type: Math.sqrt gives back a double, so its answer goes into a double. The arguments must match the method's parameters in number, order, and type.
-->

---
minutes: 1.5
---

# Methods from other classes: put the class name first

```java
double length = Math.sin(angle);
double value = Math.random();
double[] samples = StdAudio.read(file);
```

- A static method in **another class** needs the class name and a dot
- By convention, class names in Java always start with a **capital letter**

<!--
If a static method is in another class, you have to put the name of the class first, followed by a dot. We've seen a few of these already: Math.sin(angle), Math.random(), and StdAudio.read(file). By convention, class names in Java always start with a capital letter, which is how Math is recognized as a class, while variable names start with a lowercase letter.
-->

---
minutes: 2
---

# Scope: inside a method, only its own variables exist

```java
public static int add(int x, int y) {
    int z = x + y;
    return z;
}
```

- Variables from outside don't exist unless **passed in** as parameters
- However complex the program, inside `add` only **x, y, and z** exist

<!--
Variables from outside of the method don't exist inside it unless they've been passed in as parameters. No matter how complex a program is, inside this method, only the x, y, and z variables exist: x and y are its parameters, and z is declared inside it. A variable named a in main is out of reach; using it inside add is a compile error, "cannot find symbol".

The part of a program where a variable can be used is called its scope. A parameter's scope is its whole method; a variable declared inside a method or a block exists from its declaration to the end of that block. Scope is what lets each method be understood on its own.
-->

---
minutes: 2
---

# Binding: the call's values are copied into the parameters

- A magical process called **binding** copies the values from the calling code into the method's **parameters**
- The caller can use variables with the **same** names, **different** names, or **literals**
- The method does **not** change the caller's variables: it only has **copies**

<!--
A magical process called binding happens, which copies the values from the calling code into the parameters of the method. The calling code can use variables with the same names as the parameters, with different names, or even just literals like 5; all that is passed is the value. The method does not change the values of the variables in the original code. Remember, it only has copies of the values. This is why bump in the opening question could not change x.
-->

---
minutes: 2.5
---

# Binding example: no connection between the two x's and y's

```java
public static int add(int x, int y) {
    int z = x + y;   // 5 + 10
    return z;
}
```

```java
int a = 10;
int x = 3;
int y = add(5, a);   // y contains 15 now
```

<div v-click class="callout">5 → add's <b>x</b>, a's 10 → add's <b>y</b>. main's x stays <b>3</b>.</div>

<!--
The binding example. At the top, add takes x and y, computes z = x + y, and returns z. Below it, main sets a to 10 and its own x to 3, then calls add(5, a) and stores the answer in its own variable y.

During the call, the literal 5 is copied into add's x, and the value of a, 10, is copied into add's y. Inside add, z = 5 + 10 = 15, and 15 is returned. Back in main, y now contains 15.

There is no connection between the two different x's and y's. main's x is still 3: add's x was a separate variable that held 5 and disappeared when add returned. main's y was not passed in at all; it just receives the answer.
-->

---
minutes: 2
---

# Check: what does this print?

<div class="cols wide-left center">
<div>

```java
public static int sub(int a, int b) {
    return a - b;
}
// in main:
int a = 2;
int b = 9;
System.out.println(sub(b, a));
```

</div>
<div>

<Quiz
  :options="['-7', '7', '11']"
  :answer="1"
  explain="7. Binding goes by position, not by name: main's b (9) is copied into sub's a, and main's a (2) into sub's b. 9 - 2 = 7."
/>

</div>
</div>

<!--
The method sub returns a - b. main has its own a = 2 and b = 9, and prints sub(b, a).

The answer is 7. Binding goes by position, not by name: the first argument, main's b, which is 9, is copied into the first parameter, sub's a; the second argument, main's a, which is 2, is copied into sub's b. So sub computes 9 - 2 = 7.

-7 assumes the values travel by name, so that a stays 2 and b stays 9 inside sub. 11 adds instead of subtracting.
-->

---
minutes: 1.5
---

# Static method rules

1. Start with the keywords **public static**
2. Next comes the **return type**
3. Then the **name** of the method
4. Then, in parentheses, the **arguments** to give the method
5. Inside braces, the **body** of the method
6. A **return** statement gives back a value, if needed

<!--
The rules for writing a static method. Start a method with the keywords public static. Next comes the return type, or void. Then the name of the method. Then, in parentheses, the arguments you want to give to the method, each with its type. Inside braces, put the body of the method. Include a return statement that gives back a value if needed, which is always for a value-returning method.
-->

---
layout: section
minutes: 0.5
---

<div class="kicker">Part 3</div>

# Palindrome?

Writing a method from its header.

<!--
Part 3 of 3. Writing a method: the palindrome test.
-->

---
minutes: 1.5
---

# Palindrome? A word spelled the same forwards and backwards

- **"bob"**, **"radar"**, **"satanoscillatemymetallicsonatas"**
- Write a method that returns **true** if a String is a palindrome, **false** otherwise:

```java
public static boolean isPalindrome(String phrase) {
```

<!--
A palindrome is a word or phrase spelled the same forwards and backwards: "bob", "radar", and the long one, "satan oscillate my metallic sonatas", with the spaces taken out. Write a method with the header shown that returns true if a String is a palindrome and false otherwise. The header says it all: it takes a String called phrase, and gives back a boolean.
-->

---
minutes: 3
---

# One solution: compare characters from both ends

```java {1|2|3|4-5|6}
public static boolean isPalindrome(String phrase) {
    int n = phrase.length();
    for (int i = 0; i < n / 2; ++i)
        if (phrase.charAt(i) != phrase.charAt(n - 1 - i))
            return false;
    return true;
}
```

<!--
One solution. (The original slide gives only the header; this is one way to complete it.) n is the length of the phrase. The loop compares the character at position i, counting from the front, with the character at position n - 1 - i, the same distance from the back: first with last, second with second-to-last, and so on. It only needs to go halfway, i less than n / 2, because after that the pairs repeat; for an odd length, the middle character is never compared, since it matches itself.

As soon as one pair differs, the method returns false, and the return ends the method immediately. If the loop finishes without finding a difference, every pair matched, so the method returns true. chars are compared with !=, because char is a primitive type. Uppercase and lowercase letters are different chars, so "Bob" is not a palindrome to this method; Character.toLowerCase could fix that.
-->

---
minutes: 3
---

# Try it: test words with isPalindrome

<PalindromeDemo />

<!--
The interactive runs isPalindrome on any phrase typed in the box, or on the preset words. The characters are shown with their indexes. Each comparison the loop makes is listed, and the compared characters are highlighted, indigo when they match and red at the first mismatch, where the method returns false.

"radar" compares r with r and a with a, never needing the middle d, and returns true. "robot" fails on the first comparison, r with t. "noon" has an even length, so every character is compared. "Bob" returns false, because B and b are different characters.
-->

---
hide: true
minutes: 2
---

# Five things to remember from today

- Call a method with `Class.name(args)`; leave off `Class.` in the same class
- Class names start with a **capital letter**
- **Scope**: inside a method, only its parameters and its own variables exist
- **Binding** copies argument values into parameters, **by position**
- A method can't change the caller's variables; it can **return** a value

<!--
Summary. One: call a static method with the class name, a dot, the method name, and the arguments, leaving off the class name in the same class. Two: class names start with a capital letter. Three: inside a method, only its parameters and its own variables exist; that is its scope. Four: binding copies the values of the arguments into the parameters, matched by position. Five: a method cannot change the caller's variables, but it can return a value for the caller to store.
-->

---
hide: true
minutes: 0
---

# How this lecture connects to CS2023

<div class="card small" style="color: var(--c-ink)">

- **Primary area:** Software Development Fundamentals (SDF)
- **Related area:** Foundations of Programming Languages (FPL)
- **Competency:** call methods, reason about scope, and trace parameter passing by value
- **Dispositions:** meticulous, persistent
- **Society and ethics:** not covered in this lecture
- **Accessibility:** labeled diagrams, text alternatives, full speaker notes

</div>

<p class="small">Indicative mapping. Introductory coverage; not full CS Core or KA Core treatment.</p>

<!--
This slide records how this lecture maps to Computer Science Curricula 2023 (CS2023), the ACM, IEEE Computer Society, and AAAI curricular guidelines.

The knowledge area mapping is indicative and has not been checked against the official Body of Knowledge at csed.acm.org. This lecture is introductory coverage and does not claim to satisfy CS Core or KA Core.
-->

---
minutes: 1
---

# Next time: 2D arrays

<div class="cols">
<div class="card blue">

### Next time

- **2D arrays**

</div>
<div class="card orange">

### Reminders

- Keep reading Chapter 8
- Practice Java on **codingbat.com**

</div>
</div>

<Credit />

<!--
Next time: two-dimensional arrays. Reminders: keep reading Chapter 8 of the textbook, and use codingbat.com to practice your Java, especially writing small methods.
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
