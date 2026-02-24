const axios = require("axios");

async function callLLM(prompt) {
  const response = await axios.post(
    "https://api.openai.com/v1/chat/completions",
    {
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
      }
    }
  );

  return {
    reply: response.data.choices[0].message.content.trim(),
    tokensUsed: response.data.usage.total_tokens
  };
}

module.exports = callLLM;