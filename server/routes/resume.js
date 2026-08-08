const express = require("express");
const multer = require("multer");
const mammoth = require("mammoth");
const fs = require("fs");
const OpenAI = require("openai");

const router = express.Router();

const client = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

const upload = multer({
  dest: "uploads/",
});

router.post("/", upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a resume.",
      });
    }

    let resumeText = "";

    if (
      req.file.mimetype !==
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ) {
      fs.unlinkSync(req.file.path);

      return res.status(400).json({
        success: false,
        message: "For now, please upload a .docx resume.",
      });
    }

    const result = await mammoth.extractRawText({
      path: req.file.path,
    });

    resumeText = result.value;

    fs.unlinkSync(req.file.path);

    const completion = await client.chat.completions.create({
      model: "cohere/north-mini-code:free",
      messages: [
        {
          role: "system",
          content:
            "You are a professional ATS Resume Analyzer. Analyze the resume and provide:\n\n1. Resume Score (out of 100)\n2. Strengths\n3. Weaknesses\n4. Missing Skills\n5. Suggestions for Improvement.",
        },
        {
          role: "user",
          content: resumeText,
        },
      ],
    });

    res.json({
      success: true,
      analysis: completion.choices[0].message.content,
    });
  } catch (error) {
    console.error("FULL ERROR:");
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Resume analysis failed.",
    });
  }
});

module.exports = router;