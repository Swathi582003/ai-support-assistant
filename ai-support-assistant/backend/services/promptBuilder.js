const fs = require("fs");

const docs = JSON.parse(fs.readFileSync("./docs.json", "utf-8"));

function buildPrompt(history, userMessage) {
  const docsText = docs
    .map(d => `Title: ${d.title}\nContent: ${d.content}`)
    .join("\n\n");

  const historyText = history
    .map(m => `${m.role.toUpperCase()}: ${m.content}`)
    .join("\n");

  return `
You are an AI Support Assistant.

STRICT RULES:
- Answer ONLY from the provided documentation.
- If answer is not found, reply exactly:
"Sorry, I don’t have information about that."

DOCUMENTATION:
${docsText}

CHAT HISTORY:
${historyText}

USER QUESTION:
${userMessage}

ANSWER:
`;
}

module.exports = buildPrompt;