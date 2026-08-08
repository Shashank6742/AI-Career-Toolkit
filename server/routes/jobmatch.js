const express = require("express");
const multer = require("multer");
const pdf = require("pdf-parse");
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
    const { jobDescription } = req.body;

    if (!req.file || !jobDescription) {
      return res.status(400).json({
        success: false,
        message: "Please upload a resume and enter a job description.",
      });
    }

    let resumeText = "";

    if (req.file.mimetype === "application/pdf") {
      const data = await pdf(fs.readFileSync(req.file.path));
      resumeText = data.text;
    } else {
      const result = await mammoth.extractRawText({
        path: req.file.path,
      });
      resumeText = result.value;
    }

    fs.unlinkSync(req.file.path);

    const completion = await client.chat.completions.create({
      model: "meta-llama/llama-3.1-8b-instruct",
      messages: [
        {
          role: "system",
          content: `
You are an expert ATS resume and career analyzer.

Compare the candidate's resume with the job description.

Return the result in this exact structure:

ATS MATCH SCORE: XX/100

MATCHING SKILLS:
- skill 1
- skill 2
- skill 3

MISSING SKILLS:
- skill 1
- skill 2
- skill 3

MATCHING KEYWORDS:
- keyword 1
- keyword 2
- keyword 3

MISSING KEYWORDS:
- keyword 1
- keyword 2
- keyword 3

RESUME IMPROVEMENTS:
1. improvement
2. improvement
3. improvement

FINAL ADVICE:
Give a short paragraph explaining how the candidate can improve their chances for this specific job.

Be realistic. Do not invent skills that are not present in the resume.
`,
        },
        {
          role: "user",
          content: `
CANDIDATE RESUME:

${resumeText}

JOB DESCRIPTION:

${jobDescription}
`,
        },
      ],
    });

    res.json({
      success: true,
      analysis: completion.choices[0].message.content,
    });
  } catch (error) {
    console.error("JOB MATCH ERROR:");
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Job match analysis failed.",
    });
  }
});

module.exports = router;