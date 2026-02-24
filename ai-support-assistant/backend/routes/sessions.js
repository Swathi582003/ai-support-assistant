const express = require("express");
const db = require("../db");

const router = express.Router();

router.get("/conversations/:sessionId", (req, res) => {
  db.all(
    "SELECT * FROM messages WHERE session_id = ? ORDER BY created_at ASC",
    [req.params.sessionId],
    (err, rows) => {
      if (err) return res.status(500).json({ error: "DB error" });
      res.json(rows);
    }
  );
});

router.get("/sessions", (req, res) => {
  db.all(
    "SELECT id, updated_at FROM sessions ORDER BY updated_at DESC",
    [],
    (err, rows) => {
      if (err) return res.status(500).json({ error: "DB error" });
      res.json(rows);
    }
  );
});

module.exports = router;