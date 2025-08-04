const { OpenAI } = require("openai");
const { config } = require("dotenv");

// Load environment variables from .env file
config();

const openai = new OpenAI();

async function getAISuggestion(prompt) {
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "You are an interview coach assistant." },
      {
        role: "user",
        content: `Interviewer asked: "${prompt}"\nHow should I respond?`,
      },
    ],
  });

  return response.choices[0].message.content.trim();
}

module.exports = { getAISuggestion };
