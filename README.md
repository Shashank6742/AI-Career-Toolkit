# 🚀 AI Career Toolkit

An AI-powered career assistant that helps job seekers improve their resumes, analyze job opportunities, summarize text, and generate personalized cover letters.

## 🌟 Features

### 📝 AI Text Summarizer
Paste any article, document, or text and get a concise AI-generated summary.

### 📄 AI Resume Analyzer
Upload a PDF or DOCX resume and receive an AI-powered analysis including:

- Resume score
- Strengths
- Weaknesses
- Missing skills
- ATS compatibility
- Improvement suggestions

### ✉️ AI Cover Letter Generator
Generate a personalized cover letter using:

- Your name
- Target job role
- Company name
- Job description

### 🎯 ATS Job Match Analyzer
Upload your resume and paste a job description to discover:

- Resume/job match score
- Matching skills
- Missing skills
- Improvement areas
- ATS-focused recommendations

---
## 📸 Screenshots

### Home
![Home](screenshots/home.png)

### Resume Analyzer
![Resume Analyzer](screenshots/resume-analyzer.png)

### Cover Letter
![Cover Letter](screenshots/cover-letter.png)

### Job Match
![Job Match](screenshots/job-match.png)

### Summarizer
![Summarizer](screenshots/summarizer.png)
## 🛠️ Tech Stack

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Axios

### Backend

- Node.js
- Express.js
- Multer
- Mammoth
- PDF parsing
- OpenRouter API

### AI

The application uses an AI API through OpenRouter to generate career-related analysis and content.

---

## 📁 Project Structure

```text
AI-Career-Toolkit/
│
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.tsx
│   │   │   ├── Summarizer.tsx
│   │   │   ├── ResumeAnalyzer.tsx
│   │   │   ├── CoverLetter.tsx
│   │   │   └── JobMatch.tsx
│   │   │
│   │   ├── services/
│   │   │   └── api.ts
│   │   │
│   │   └── App.tsx
│   │
│   └── package.json
│
├── server/
│   ├── routes/
│   │   ├── summarize.js
│   │   ├── resume.js
│   │   ├── coverletter.js
│   │   └── jobmatch.js
│   │
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md