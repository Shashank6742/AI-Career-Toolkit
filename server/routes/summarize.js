const express = require("express");
const OpenAI = require("openai");

const router = express.Router();

const client = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

router.post("/", async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({
        success: false,
        message: "Please enter some text.",
      });
    }

    console.log("Summarize request received");

    const completion = await client.chat.completions.create({
      model: "cohere/north-mini-code:free",
      messages: [
        {
          role: "system",
          content: "You are a helpful assistant that summarizes text into short bullet points.",
        },
        {
          role: "user",
          content: text,
        },
      ],
    });

    const summary = completion.choices[0].message.content;

    res.json({
      success: true,
      summary,
    });

  } catch (error) {
    console.error("FULL ERROR:");
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;