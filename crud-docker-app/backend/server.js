const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let db;

// ✅ Connect with retry
function connectDB() {
  db = mysql.createConnection({
    host: "mysql",
    user: "root",
    password: "root",
    database: "testdb"
  });

  db.connect((err) => {
    if (err) {
      console.log("⏳ MySQL not ready, retrying...");
      setTimeout(connectDB, 3000);
    } else {
      console.log("✅ MySQL Connected");

      db.query(`
        CREATE TABLE IF NOT EXISTS users (
          id INT AUTO_INCREMENT PRIMARY KEY,
          name VARCHAR(100),
          email VARCHAR(100),
          phone VARCHAR(20),
          branch VARCHAR(50),
          year VARCHAR(10),
          college VARCHAR(100),
          skills VARCHAR(255)
        )
      `, (err) => {
        if (err) console.log(err);
        else console.log("✅ Table ready");
      });
    }
  });
}

connectDB();

// ✅ CREATE
app.post("/api/users", (req, res) => {
  console.log("📥 Data:", req.body);

  const { name, email, phone, branch, year, college, skills } = req.body;

  const query = `
    INSERT INTO users (name, email, phone, branch, year, college, skills)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    query,
    [name, email, phone, branch, year, college, skills],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).send(err);
      }
      res.send("✅ User Added");
    }
  );
});

// ✅ READ
app.get("/api/users", (req, res) => {
  db.query("SELECT * FROM users ORDER BY id DESC", (err, data) => {
    if (err) return res.status(500).send(err);
    res.json(data);
  });
});

app.listen(5000, () => console.log("🚀 Server running on 5000"));

