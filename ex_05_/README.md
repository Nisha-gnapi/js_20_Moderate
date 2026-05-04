# Promise.allSettled Dashboard

## Overview

This project demonstrates how to fetch data from multiple public APIs simultaneously using `Promise.allSettled()`.

Unlike `Promise.all()`, `Promise.allSettled()` waits for ALL API requests to complete, even if some fail.

The dashboard displays:

- Successful API responses
- Failed API responses
- Summary statistics
- Retry failed requests feature

---

# Features

- Fetches 4 APIs simultaneously
- Handles API failures safely
- Displays success and error cards
- Retry failed requests only
- Dynamic summary bar
- Uses async/await
- Uses Promise.allSettled()

---

# File Structure

```bash
ex_05_dashboard/
│
├── index.html
├── style.css
├── app.js
└── README.md
```

---

# Technologies Used

| Concept | One Line Definition |
|---|---|
| Promise | Represents future asynchronous result |
| Promise.allSettled() | Waits for all promises whether success or failure |
| Fetch API | Used to make HTTP requests |
| async | Makes function return a Promise |
| await | Waits for Promise completion |
| DOM Manipulation | Dynamically changes webpage content |
| Event Listener | Waits for browser events like clicks |
| map() | Creates new array by transforming elements |
| forEach() | Iterates through array elements |
| JSON.stringify() | Converts object into string |
| try/catch | Handles runtime errors |
| response.ok | Checks HTTP success status |

---

# APIs Used

```javascript
https://jsonplaceholder.typicode.com/users/1

https://jsonplaceholder.typicode.com/posts?userId=1

https://jsonplaceholder.typicode.com/nonexistent

https://jsonplaceholder.typicode.com/todos?userId=1
```

---

# Main Code Flow

## Step 1 — Store API URLs

```javascript
const URLS = [...]
```

Stores all API endpoints inside an array.

---

## Step 2 — Create Fetch Requests

```javascript
urls.map(url => fetchData(url))
```

Converts URLs into Promise requests.

---

## Step 3 — Wait for All Requests

```javascript
Promise.allSettled(promises)
```

Waits for ALL requests:
- fulfilled
- rejected

---

## Step 4 — Process Results

```javascript
results.forEach(...)
```

Checks:
- success
- failure

and renders cards.

---

## Step 5 — Update Summary

```javascript
updateSummary()
```

Displays:
- total requests
- success count
- failure count

---

## Step 6 — Retry Failed Requests

```javascript
loadDashboard(failedURLs)
```

Only failed APIs are fetched again.

---

# Main Important Code

## Promise.allSettled()

```javascript
const results = await Promise.allSettled(
  promises
);
```

Used because:
- does not stop on failure
- waits for every API request

---

## Manual Error Handling

```javascript
if (!response.ok) {
  throw new Error(`HTTP ${response.status}`);
}
```

Used because fetch does NOT reject on 404 automatically.

---

## Retry Failed Requests

```javascript
failedURLs.push(currentURL);
```

Stores failed URLs for retry.

---

# How to Run

## Step 1

Create project folder:

```bash
ex_05_dashboard
```

---

## Step 2

Create files:

```bash
index.html
style.css
app.js
README.md
```

---

## Step 3

Paste code into respective files.

---

## Step 4

Open project in VS Code.

---

## Step 5

Install Live Server extension.

Extension Name:

```bash
Live Server
```

---

## Step 6

Right click:

```bash
index.html
```

Click:

```bash
Open with Live Server
```

---

# Expected Output

```bash
✅ Success Card
✅ Success Card
❌ Error Card (404)
✅ Success Card

4 requests · 3 succeeded · 1 failed
```

---

# Example Error Card

```bash
❌ Failed
HTTP 404 — https://jsonplaceholder.typicode.com/nonexistent
```

---

# Important Notes

- Promise.all() is NOT used.
- Promise.allSettled() prevents application crash.
- Failed requests are handled safely.
- Retry button retries only failed APIs.
- Fetch API returns Promises.

---

# Interview Important Points

| Question | Answer |
|---|---|
| Why not Promise.all()? | It stops on first failure |
| Why use Promise.allSettled()? | Waits for all promises |
| Does fetch reject on 404? | No |
| How to manually reject? | throw Error() |
| Why retry failed only? | Avoid unnecessary requests |

---

# Time Complexity

| Operation | Complexity |
|---|---|
| API Requests | O(n) |
| Result Processing | O(n) |
| DOM Rendering | O(n) |

---

# Final Output Summary

```bash
4 requests · 3 succeeded · 1 failed
```

---

# Author

Advanced JavaScript Week 4 Practice Project


![alt text](image.png)

when i press retry failed this what i got 
![alt text](image-1.png).
"That behavior is actually correct. ✅
Because your failed URL is:
https://jsonplaceholder.typicode.com/nonexistent
This URL will ALWAYS return:
404 Not Found
So when you click:
Retry Failed
your app retries ONLY that failed URL again.
And again:
404 error"

Browser
   ↓
fetch(url)
   ↓
Internet Request
   ↓
JSONPlaceholder Server
   ↓
Server sends JSON response
   ↓
Your dashboard renders it