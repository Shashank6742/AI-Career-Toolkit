require("dotenv").config();

const express = require("express");
const cors = require("cors");

const summarizeRoute = require("./routes/summarize");
const resumeRoute = require("./routes/resume");
const coverLetterRoute = require("./routes/coverletter");
const jobMatchRoute = require("./routes/jobmatch");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/summarize", summarizeRoute);
app.use("/resume", resumeRoute);
app.use("/coverletter", coverLetterRoute);
app.use("/jobmatch", jobMatchRoute);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "AI Career Toolkit Backend is Running 🚀",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});