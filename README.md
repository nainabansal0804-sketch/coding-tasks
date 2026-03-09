# JavaScript Coding and Timer Challenge

## Overview

This project contains solutions for four JavaScript programming tasks as part of the assignment.

---

## Task Summaries

### Task 1 — Find Second Largest Number (`second-largest.js`)
Iterates through the array `[23, 45, 67, 89, 12, 90, 44]` using a single pass (no sorting), tracking the largest and second-largest values as it goes. Logs the second largest number to the console.

**Result:** `89`

---

### Task 2 — Return Unique Elements (`unique-elements.js`)
Takes two arrays and returns only the elements that appear exclusively in one of the two arrays (symmetric difference). Elements present in both arrays are excluded.

**Example:** `[1,2,3,4,5]` and `[3,4,5,6,7]` → `[1, 2, 6, 7]`

---

### Task 3 — Student Score Analysis (`student-average.js`)
Creates a student array with names, ages, and score arrays. Calculates the average score per student, identifies the top student, and logs:
- Each student's average score
- `Top Student: [Name] with an average score of [score]`

---

### Task 4 — Countdown Timer (`index.html`, `style.css`, `script.js`)
A one-hour countdown timer built with HTML, CSS, and JavaScript.

**Features:**
- Displays time in `MM:SS` format
- Start, Pause, and Reset buttons
- Prevents negative countdown
- Shows **"Time's Up!"** message when timer reaches zero
- Visual urgency effect (red + pulse) in the last 10 seconds

---

## File Structure

```
├── second-largest.js      # Task 1
├── unique-elements.js     # Task 2
├── student-average.js     # Task 3
├── index.html             # Task 4 - Main HTML
├── style.css              # Task 4 - Styling
├── script.js              # Task 4 - Timer logic
└── README.md              # This file
```

---

## Setup Instructions

**No installation required.** All files are plain HTML/CSS/JavaScript.

---

## How to Run

### Tasks 1, 2, 3 (Node.js)

1. Make sure [Node.js](https://nodejs.org/) is installed on your machine.
2. Open a terminal in the project folder.
3. Run each file individually:

```bash
node second-largest.js
node unique-elements.js
node student-average.js
```

Each script will print its output directly to the terminal.

---

### Task 4 (Countdown Timer)

**Option A — Open directly in browser:**
1. Double-click `index.html` to open it in your default browser.
2. Use the **Start**, **Pause**, and **Reset** buttons to control the timer.

**Option B — Use Live Server (VS Code):**
1. Install the [Live Server extension](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) in VS Code.
2. Right-click `index.html` → **Open with Live Server**.
3. The timer will open in your browser with hot-reload support.

> **Note:** Make sure `index.html`, `style.css`, and `script.js` are all in the **same folder** for the timer to work correctly.
