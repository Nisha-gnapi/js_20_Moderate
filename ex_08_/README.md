# SessionStorage Form Draft Saver

## Overview

This project builds a job application form that:

- Auto-saves form data
- Restores draft after refresh
- Clears draft after submit
- Uses sessionStorage

---

# Concepts Used

| Concept | Meaning |
|---|---|
| sessionStorage | temporary tab storage |
| JSON.stringify | object → string |
| JSON.parse | string → object |
| Forms | collect user data |
| input events | detect typing |
| preventDefault | stop page refresh |
| try/catch | handle storage errors |

---

# Features

- Auto-save while typing
- Draft restoration
- Validation errors
- Submission success banner
- sessionStorage clearing

---

# File Structure

```bash
ex_08_session_storage/
│
├── index.html
├── style.css
├── app.js
└── README.md
```

---

# How to Run

1. Open project in VS Code
2. Open index.html using Live Server
3. Type in form
4. Refresh page
5. Draft restores automatically

---

# Expected Output

## While Typing

```bash
Data auto-saved
```

---

## After Refresh

```bash
Draft restored — your previous work has been saved.
```

---

## After Submit

```bash
Application submitted!
```

---

# Important Notes

- sessionStorage works only in same tab
- New tab will NOT restore draft
- localStorage survives across tabs
![alt text](image.png)
onc refresh then enter the value dont submit press f5 then

![alt text](image-1.png)
sessionStorage DOES NOT STORE VERSIONS/HISTORY
It stores:
only ONE latest value per key.
![alt text](image-2.png)

so it will save the new data recent one.