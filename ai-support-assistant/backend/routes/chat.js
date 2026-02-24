const express = require("express");
const db = require("../db");
const buildPrompt = require("../services/promptBuilder");
const callLLM = require("../services/llmService");

const router = express.Router();

router.post("/", async (req, res) => {
  const { sessionId, message } = req.body;

  if (!sessionId || !message) {
    return res.status(400).json({ error: "Missing sessionId or message" });
  }

  try {
    // Save session if new
    db.run(
      "INSERT OR IGNORE INTO sessions (id) VALUES (?)",
      [sessionId]
    );

    // Get last 10 messages (5 pairs)
    db.all(
      `SELECT role, content FROM messages 
       WHERE session_id = ?
       ORDER BY created_at DESC
       LIMIT 10`,
      [sessionId],
      async (err, rows) => {
        if (err) return res.status(500).json({ error: "DB error" });

        const history = rows.reverse();

        const prompt = buildPrompt(history, message);

        const { reply, tokensUsed } = await callLLM(prompt);

        // Store user message
        db.run(
          "INSERT INTO messages (session_id, role, content) VALUES (?, ?, ?)",
          [sessionId, "user", message]
        );

        // Store assistant reply
        db.run(
          "INSERT INTO messages (session_id, role, content) VALUES (?, ?, ?)",
          [sessionId, "assistant", reply]
        );

        res.json({ reply, tokensUsed });
      }
    );
  } catch (error) {
    res.status(500).json({ error: "LLM failure" });
  }
});

module.exports = router;