# Nested Destructuring Explorer

## Overview

This project demonstrates advanced JavaScript destructuring techniques using:

- Nested Object Destructuring
- Array Destructuring
- Rest Operator
- Spread Operator
- Template Literals
- Parameter Destructuring
- map()

---

# File Structure

```bash
Js_Moderate_20/
│
├── app.js
└── README.md
```

---

# Concepts Used

## 1. Object Destructuring

Extract values directly from objects.

Example:

```javascript
const { name } = user;
```

---

## 2. Nested Destructuring

Extract deeply nested values.

Example:

```javascript
const {
  address: { city }
} = user;
```

---

## 3. Array Destructuring

Extract array elements into variables.

Example:

```javascript
const [first, second] = skills;
```

---

## 4. Spread Operator

Create copies without mutating original objects.

Example:

```javascript
const copy = { ...user };
```

---

## 5. Rest Operator

Collect remaining values.

Example:

```javascript
const [first, ...rest] = skills;
```

---

# How to Run

## Step 1

Open terminal inside project folder.

---

## Step 2

Run command:

```bash
node app.js
```

---

# Expected Output

```bash
===== EXTRACTED VALUES =====
42
Maya Sharma
Chennai
India
JS
Python
null

===== PROCESS USER =====
User #42 — Maya Sharma — Chennai — Primary: JS — Others: Python, Docker

===== ORIGINAL USER =====
{ ... }

===== COPIED USER =====
{ ...updated values... }

===== USER CARDS =====
[
  'Vivaan (Chennai)',
  'Advika (Bangalore)',
  'Myra (Hyderabad)'
]
```

---

# Important Notes

- Destructuring reduces repetitive object access.
- Spread operator helps maintain immutability.
- map() returns a new array.
- Arrow functions are commonly used with map().

![alt text](image.png)

![alt text](image-1.png)