# Full Stack Developer Assignment

Complete implementation of all 11 JavaScript, HTML, and CSS tasks with zero external dependencies.

## Project Structure

```text
assignment/
├── README.md
├── basic-tasks.js       # Tasks 1–7, 9, and 11
├── tests.js             # Automated Node.js unit tests for JS tasks
├── counter-app/         # Task 8: Persistent counter web app
│   ├── index.html
│   ├── style.css
│   └── script.js
└── car-listing/         # Task 10: Responsive searchable car listing app
    ├── index.html
    ├── style.css
    └── script.js
```

## Prerequisites

- **Node.js** (v18 or higher recommended; tested with v20.20.2)
- Any modern web browser (Chrome, Firefox, Safari, Edge)

## Running the JavaScript Tasks & Tests

Run all JavaScript task examples together:

```bash
node assignment/basic-tasks.js
```

Run a single task one by one (pass the task number `1`–`11`):

```bash
node assignment/basic-tasks.js 1
node assignment/basic-tasks.js 2
node assignment/basic-tasks.js 3
# ... up to 11
```

Or run any function with custom input from the terminal:

```bash
node -e 'const t = require("./assignment/basic-tasks"); console.log(t.reverseString("V3Cars"));'
```

Run the full automated test suite (examples + edge cases):

```bash
node assignment/tests.js
```

## Running the Browser Applications

Both web applications use vanilla HTML, CSS, and JavaScript. You can open their `index.html` files directly in a browser or serve the `assignment/` directory over HTTP (recommended for consistent `localStorage` behavior across origins):

```bash
npx serve assignment
```

Or using Python 3:

```bash
python3 -m http.server 8080 --directory assignment
```

Then visit:

- **Task 8 — Counter App:** `http://localhost:8080/counter-app/`
- **Task 10 — Car Listing App:** `http://localhost:8080/car-listing/`

## Implemented Tasks Overview

| # | Task | Location | Notes |
|---|------|----------|-------|
| 1 | Reverse a string | `basic-tasks.js` (`reverseString`) | Uses a reverse `for` loop without `reverse()` |
| 2 | Print a triangle | `basic-tasks.js` (`printTriangle`) | Uses nested `for` loops to print `n` rows |
| 3 | Remove duplicates | `basic-tasks.js` (`removeDuplicates`) | Preserves first occurrence & order without `Set` |
| 4 | Count characters | `basic-tasks.js` (`countCharacters`) | Returns character frequency object |
| 5 | Find missing number | `basic-tasks.js` (`findMissingNumber`) | Arithmetic sum formula in O(n) time, O(1) space |
| 6 | Second-largest distinct | `basic-tasks.js` (`findSecondLargest`) | Single-pass scan without `sort()`; returns `null` if < 2 distinct |
| 7 | Group cars by brand | `basic-tasks.js` (`groupCarsByBrand`) | Supports any brand and preserves input order |
| 8 | Counter web app | `counter-app/` | Increment, Decrement, Reset, non-negative guard, `localStorage` persistence |
| 9 | Flatten nested arrays | `basic-tasks.js` (`flattenArray`) | Recursive flattening without `flat()` |
| 10 | Searchable car listing | `car-listing/` | Responsive grid, case-insensitive search, brand filter, price sort, INR format, count, reset |
| 11 | Two Sum | `basic-tasks.js` (`twoSum`) | O(n) `Map`-based lookup returning zero-based distinct indices |
