const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const DATA_FILE = "./data.json";

function readData() {
  return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}

function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

/* 🔹 ROUTE PRINCIPALE */
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

/* LOGIN FAMILLE */
app.post("/login", (req, res) => {
  const { familyId, familyCode } = req.body;
  const data = readData();

  res.json({
    success: familyId === data.familyId && familyCode === data.familyCode
  });
});

/* LOGIN ADMIN */
app.post("/admin-login", (req, res) => {
  const data = readData();
  res.json({ success: req.body.adminCode === data.adminCode });
});

/* GET DATA */
app.get("/data", (req, res) => {
  res.json(readData());
});

/* UPDATE DATA */
app.post("/update", (req, res) => {
  const data = readData();
  data.infoFamille = req.body.info;
  data.contactFamille = req.body.contact;
  writeData(data);
  res.json({ success: true });
});

app.listen(3000, () => {
  console.log("✅ Serveur lancé : http://localhost:3000");
});
