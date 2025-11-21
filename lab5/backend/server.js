const express = require("express");
const fs = require("fs");
const cors = require("cors");
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use("/images", express.static(__dirname + "/../frontend/images"));

const DB_PATH = __dirname + "/db.json";

function readDB() {
  const data = fs.readFileSync(DB_PATH, "utf8");
  return JSON.parse(data);
}

function writeDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

app.get("/shoes", (req, res) => {
  const db = readDB();
  res.json(db.shoes);
});

app.post("/shoes", (req, res) => {
  const db = readDB();
  const newShoe = req.body;
  newShoe.id = db.shoes.length ? db.shoes[db.shoes.length - 1].id + 1 : 1;
  db.shoes.push(newShoe);
  writeDB(db);
  res.status(201).json(newShoe);
});

app.put("/shoes/:id", (req, res) => {
  const db = readDB();
  const id = parseInt(req.params.id);
  const index = db.shoes.findIndex(s => s.id === id);

  if (index === -1) return res.status(404).json({ message: "Shoe not found" });

  db.shoes[index] = { ...db.shoes[index], ...req.body };
  writeDB(db);
  res.json(db.shoes[index]);
});

app.delete("/shoes/:id", (req, res) => {
  const db = readDB();
  const id = parseInt(req.params.id);
  db.shoes = db.shoes.filter(s => s.id !== id);
  writeDB(db);
  res.json({ message: "Shoe deleted" });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
