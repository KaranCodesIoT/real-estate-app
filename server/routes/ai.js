const express = require("express");
const router = express.Router();
const axios = require("axios");
const Groq = require("groq-sdk");

let aiRequestCount = 0;
const DAILY_LIMIT = 20;

const cache = {};

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

router.post("/generate-job", async (req, res) => {
  try {
    const { title, category, location, budget, description } = req.body;

    if (!title && !description) {
      return res.status(400).json({ error: "Missing prompt data" });
    }

    const cacheKey = `${title}-${category}-${location}-${budget}-${description}`;

    if (cache[cacheKey]) {
      console.log("Returning cached AI response");
      return res.json({ result: cache[cacheKey] });
    }

    if (aiRequestCount >= DAILY_LIMIT) {
      return res.json({
        result: "AI limit reached for today. Please try again later.",
      });
    }

    const prompt = `
You are InfraLink AI assistant for construction jobs.

Generate helpful content using this data:

Title: ${title}
Category: ${category}
Location: ${location}
Budget: ${budget}
Details: ${description}

Keep response clear and professional.
`;

    // GROQ CALL (replaces Gemini)
    const response = await groq.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "llama-3.1-8b-instant",
    });

    const text = response.choices[0].message.content;

    // CACHE RESPONSE
    cache[cacheKey] = text;

    // INCREMENT COUNTER
    aiRequestCount++;
    console.log("AI usage today:", aiRequestCount);

    res.json({ result: text });
  } catch (err) {
    console.error("AI ERROR:", err);
    res.status(500).json({ error: "AI failed" });
  }
});

module.exports = router;