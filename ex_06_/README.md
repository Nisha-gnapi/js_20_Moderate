# Async/Await Sequential vs Parallel Comparison

## Overview

This project compares:

- Sequential API requests
- Parallel API requests

and measures performance differences.

---

# Concepts Used

| Concept | Meaning |
|---|---|
| async/await | handle async code |
| Promise.all | run promises together |
| fetch | API requests |
| Date.now | measure execution time |
| Destructuring | unpack array values |

---

# Sequential vs Parallel

## Sequential

Requests run one after another.

Used when:
next request depends on previous request.

---

## Parallel

Requests run simultaneously.

Used when:
requests are independent.

---

# File Structure

```bash
ex_06_async_compare/
│
├── index.html
├── style.css
├── app.js
└── README.md
```

---

# How to Run

1. Open project in VS Code
2. Install Live Server extension
3. Right click index.html
4. Open with Live Server

---

# Expected Output

Sequential slower than Parallel.

Example:

```bash
Sequential: 800ms
Parallel: 250ms

Parallel was 550ms faster
```

![alt text](image.png)