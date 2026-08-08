const express = require("express");
const OpenAI = require("openai");

const router = express.Router();

const client = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

router.post("/", async (req, res) => {
  try {
    const { name, job, company, description } = req.body;

    if (!name || !job || !company || !description) {
      return res.status(400).json({
        success: false,
        message: "Please fill all fields.",
      });
    }

    const completion = await client.chat.completions.create({
      model: "meta-llama/llama-3.1-8b-instruct",
      messages: [
        {
          role: "system",
          content:
            "You are an expert career coach. Write a professional, ATS-friendly cover letter.",
        },
        {
          role: "user",
          content: `
Name: ${name}
Job Role: ${job}
Company: ${company}

Job Description:
${description}

Write a professional cover letter.
`,
        },
      ],
    });

    res.json({
      success: true,
      coverLetter: completion.choices[0].message.content,
    });
  } catch (error) {
    console.error("FULL ERROR:");
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to generate cover letter.",
    });
  }
});

module.exports = router;
