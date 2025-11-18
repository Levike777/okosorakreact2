import express from "express";
import cors from "cors";
import { connection } from "./db.js";

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Okosóra API szerver működik");
});

// Okosórák lekérése
app.get("/smartwatches", async (req, res) => {
  try {
    const [results] = await connection.query(
      "SELECT id, marka, modell, ar, uzemido_nap, vizallo FROM smartwatches"
    );
    res.json(results);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Szerverhiba történt" });
  }
});

// Okosóra lekérése id alapján
app.get("/smartwatches/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const [results] = await connection.query(
      "SELECT id, marka, modell, ar, uzemido_nap, vizallo FROM smartwatches WHERE id = ?",
      [id]
    );
    if (results.length === 0) return res.status(404).json({ error: "Okosóra nem található" });
    res.json(results[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Szerverhiba történt" });
  }
});

// Okosóra hozzáadása
app.post("/smartwatches", async (req, res) => {
  const { marka, modell, ar, uzemido_nap, vizallo } = req.body;
  if (!marka || !modell || ar == null || uzemido_nap == null || vizallo == null) {
    return res.status(400).json({ error: "Hiányzó kötelező mezők" });
  }
  try {
    const [result] = await connection.query(
      "INSERT INTO smartwatches (marka, modell, ar, uzemido_nap, vizallo) VALUES (?, ?, ?, ?, ?)",
      [marka, modell, ar, uzemido_nap, vizallo]
    );
    res.status(201).json({ message: "Okosóra hozzáadva", id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Nem sikerült rögzíteni az okosórát" });
  }
});

// Okosóra törlése
app.delete("/smartwatches/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await connection.query(
      "DELETE FROM smartwatches WHERE id = ?",
      [id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: "Okosóra nem található" });
    res.json({ message: "Okosóra törölve" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Nem sikerült törölni az okosórát" });
  }
});

app.listen(port, () => {
  console.log(`Az okosóra API szerver működik a ${port}-es porton.`);
});
