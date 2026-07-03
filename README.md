# Student Result Manager

A browser-based Student Result Management System built with HTML, CSS, JavaScript, and SQL (via SQL.js — SQLite compiled to WebAssembly, running entirely client-side).

## Features
- Add student records (Roll No, Name, 3 subject marks)
- Auto-calculates Total, Average, and Grade
- Search by Roll No or Name (SQL LIKE query)
- Delete records (SQL DELETE query)
- All data stored and queried using real SQL statements in-browser

## Tech Stack
- HTML5, CSS3, JavaScript (ES6)
- SQL.js (SQLite via WebAssembly)

## How to Run
1. Clone this repo
2. Open `index.html` in any browser (internet required to load SQL.js from CDN)
3. Start adding student records

## Note
Data is stored in-memory per session (resets on page reload). This can be extended with `db.export()` to save to localStorage or a downloadable `.sqlite` file.