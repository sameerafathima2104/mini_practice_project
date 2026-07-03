let db;
let SQL;

// Initialize SQL.js and create table
initSqlJs({ locateFile: file => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/${file}` })
  .then(sqlModule => {
    SQL = sqlModule;
    db = new SQL.Database();

    db.run(`
      CREATE TABLE students (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        roll_no TEXT UNIQUE NOT NULL,
        name TEXT NOT NULL,
        sub1 INTEGER NOT NULL,
        sub2 INTEGER NOT NULL,
        sub3 INTEGER NOT NULL,
        total INTEGER NOT NULL,
        average REAL NOT NULL,
        grade TEXT NOT NULL
      );
    `);

    setStatus("Add a student to begin.");
    renderTable();
  })
  .catch(err => {
    setStatus("Failed to load SQL engine. Check your internet connection.");
    console.error(err);
  });

function setStatus(msg) {
  document.getElementById('statusMsg').textContent = msg;
}

function calculateGrade(average) {
  if (average >= 90) return "A+";
  if (average >= 80) return "A";
  if (average >= 70) return "B";
  if (average >= 60) return "C";
  if (average >= 40) return "D";
  return "F";
}

document.getElementById('studentForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const rollNo = document.getElementById('rollNo').value.trim();
  const name = document.getElementById('name').value.trim();
  const sub1 = parseInt(document.getElementById('sub1').value);
  const sub2 = parseInt(document.getElementById('sub2').value);
  const sub3 = parseInt(document.getElementById('sub3').value);

  const total = sub1 + sub2 + sub3;
  const average = total / 3;
  const grade = calculateGrade(average);

  try {
    db.run(
      `INSERT INTO students (roll_no, name, sub1, sub2, sub3, total, average, grade)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?);`,
      [rollNo, name, sub1, sub2, sub3, total, average.toFixed(2), grade]
    );
    setStatus(`Added ${name} successfully.`);
    document.getElementById('studentForm').reset();
    renderTable();
  } catch (err) {
    setStatus("Error: Roll No must be unique.");
    console.error(err);
  }
});

function renderTable(filter = null) {
  const tbody = document.getElementById('resultBody');
  tbody.innerHTML = "";

  let query = "SELECT * FROM students";
  let params = [];

  if (filter) {
    query += " WHERE roll_no LIKE ? OR name LIKE ?";
    params = [`%${filter}%`, `%${filter}%`];
  }

  const stmt = db.prepare(query);
  stmt.bind(params);

  while (stmt.step()) {
    const row = stmt.getAsObject();
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${row.roll_no}</td>
      <td>${row.name}</td>
      <td>${row.sub1}</td>
      <td>${row.sub2}</td>
      <td>${row.sub3}</td>
      <td>${row.total}</td>
      <td>${row.average}</td>
      <td>${row.grade}</td>
      <td><button class="delete-btn" data-id="${row.id}">Delete</button></td>
    `;
    tbody.appendChild(tr);
  }
  stmt.free();

  document.querySelectorAll('.delete-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      db.run("DELETE FROM students WHERE id = ?;", [this.dataset.id]);
      renderTable();
      setStatus("Record deleted.");
    });
  });
}

document.getElementById('searchBtn').addEventListener('click', () => {
  const val = document.getElementById('searchInput').value.trim();
  renderTable(val);
});

document.getElementById('resetBtn').addEventListener('click', () => {
  document.getElementById('searchInput').value = "";
  renderTable();
});