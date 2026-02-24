const express = require("express");
const cors = require("cors");
const docs = require("./docs.json");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

/* Test Route (So browser doesn't show Cannot GET /) */
app.get("/", (req, res) => {
  res.send("Backend is running successfully 🚀");
});

/* Chat API Route */
app.post("/api/chat", (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({
      error: "Message is required"
    });
  }

  const userMessage = message.toLowerCase();

  // Find matching question
  const foundDoc = docs.find(doc =>
    userMessage.includes(doc.question.toLowerCase())
  );

  if (foundDoc) {
    return res.json({
      reply: foundDoc.answer,
      tokensUsed: 0
    });
  }

  // If no match found
  return res.json({
    reply: "Sorry, I don’t have information about that.",
    tokensUsed: 0
  });
});

/* Start Server */
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});