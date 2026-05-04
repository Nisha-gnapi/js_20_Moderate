# JavaScript Arrow Function Refactor Workshop

## Overview

This project demonstrates how to convert traditional JavaScript functions into modern arrow functions.

The project covers:

- Arrow Functions
- Implicit Return
- Explicit Return
- Template Literals
- Object Literal Return
- Higher-Order Functions
- Closures
- Array map()

---

# File Structure

```bash
javascript-arrow-workshop/
│
├── app.js
└── README.md
```

---

# Concepts Used

## 1. Arrow Functions

Arrow functions provide shorter syntax for writing functions.

Example:

```javascript
const add = (a, b) => a + b;
```

---

## 2. Implicit Return

Used when only one expression exists.

Example:

```javascript
const square = n => n * n;
```

---

## 3. Explicit Return

Used when multiple statements exist.

Example:

```javascript
const square = n => {
  let result = n * n;
  return result;
};
```

---

## 4. Template Literals

Used for cleaner string formatting.

Example:

```javascript
const greet = name => `Hello ${name}`;
```

---

## 5. Higher-Order Functions

Functions that return another function.

Example:

```javascript
const makeMultiplier = factor => n => factor * n;
```

---

# How to Run

## Step 1 — Install Node.js

Install :contentReference[oaicite:0]{index=0} if not installed.

Check installation:

```bash
node -v
```

---

## Step 2 — Open Project Folder

Open terminal inside project folder.

---

## Step 3 — Run Program

```bash
node app.js
```

---

# Expected Output

```bash
===== ORIGINAL FUNCTIONS =====
10
Hello Maya
60
16
{ name: 'Vivaan', age: 28 }
true
Vivaan Myra Aby
undefined

===== ARROW FUNCTIONS =====
10
Hello Advika
60
16
{ name: 'Advika', age: 25 }
true
Vivaan Myra Aby
undefined

30
35
```

---

# Important Notes

- Use implicit return for single expressions.
- Use explicit return for multiple statements.
- Object literals in arrow functions must be wrapped in parentheses.
- Arrow functions do not have their own `this`.

---

# Time Complexity

| Operation | Complexity |
|---|---|
| Function Calls | O(1) |
| map() Iteration | O(n) |

---

# Author

Advanced JavaScript Practice Project
![alt text](image.png)