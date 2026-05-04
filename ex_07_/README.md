# Fetch With Timeout & Retry Logic

## Overview

This project builds an advanced fetch wrapper with:

- Timeout support
- Automatic retry
- Exponential backoff
- Custom error handling

---

# Concepts Used

| Concept | Meaning |
|---|---|
| fetch | makes API requests |
| AbortController | cancels fetch |
| async/await | handles async code |
| Retry Logic | retries failed requests |
| Exponential Backoff | increases retry delay |
| Custom Error | custom timeout error |

---

# File Structure

```bash
ex_07_fetch_retry/
│
├── app.js
└── README.md
```

---

# Main Features

- Cancels slow requests
- Retries 500 errors
- Does not retry 404 errors
- Uses exponential retry delays

---

# Retry Flow

```bash
Attempt 1
Wait 500ms

Attempt 2
Wait 1000ms

Attempt 3
Wait 2000ms
```

---

# How to Run

## Step 1

Create:

```bash
app.js
```

---

## Step 2

Paste code.

---

## Step 3

Run:

```bash
node app.js
```

---

# Expected Output

## Normal Request

```bash
User data returned successfully
```

---

## Timeout Test

```bash
TimeoutError:
Request timed out after 1ms
```

---

## 500 Retry Test

```bash
Attempt 1
Retrying in 500 ms

Attempt 2
Retrying in 1000 ms

Attempt 3
Retrying in 2000 ms
```

---

## 404 Test

```bash
4xx error → no retry
```

---

# Important Notes

- 5xx errors retry automatically
- 4xx errors fail immediately
- Timeout uses AbortController
- Exponential backoff prevents server overload



![alt text](image.png)

![alt text](image-1.png)
![alt text](image-2.png)