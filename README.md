# 🚀 AI Career Toolkit

An AI-powered career assistant designed to help students and job seekers improve their resumes, understand job requirements, generate personalized cover letters, and summarize text using AI.

## 🌐 Live Demo

**[AI Career Toolkit – Live Website](https://ai-career-toolkit-m4lk5weos-shashank6742s-projects.vercel.app/)**

---

## 📌 Project Overview

Finding a job requires preparing a strong resume, understanding job descriptions, writing professional cover letters, and identifying the skills required for a particular role.

The **AI Career Toolkit** combines these tasks into one web application.

Users can upload their resume, analyze job descriptions, generate personalized cover letters, and summarize text through a simple web interface.

The application uses an AI-powered backend to process the provided information and return useful career-related insights.

---

## ✨ Features

### 📄 AI Resume Analyzer

Upload a PDF or DOCX resume and receive an AI-powered analysis including:

- Resume score
- Resume strengths
- Weaknesses
- Missing skills
- ATS compatibility
- Improvement suggestions

### 🎯 ATS Job Match Analyzer

Compare your resume with a target job description and identify:

- Resume/job match score
- Matching skills
- Missing skills
- Improvement areas
- ATS-focused recommendations

### ✉️ AI Cover Letter Generator

Generate a personalized cover letter based on:

- Candidate name
- Target job role
- Company name
- Job description

The generated content is tailored to the provided job information.

### 📝 AI Text Summarizer

Enter text or document content and receive a concise AI-generated summary.

This can help users quickly understand lengthy content.

---

## 🛠️ Technologies Used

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
- PDF Parsing

### AI

- OpenRouter API
- Large Language Model based text generation and analysis

### Deployment

- Vercel – Frontend deployment
- Render – Backend deployment
- GitHub – Source code and version control

---

## 🏗️ System Architecture

```text
                    ┌─────────────────────┐
                    │       User          │
                    │  Mobile / Desktop   │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │   React Frontend    │
                    │   Vite + TypeScript │
                    └──────────┬──────────┘
                               │
                               │ API Requests
                               ▼
                    ┌─────────────────────┐
                    │   Node.js Backend   │
                    │      Express.js     │
                    └──────────┬──────────┘
                               │
                ┌──────────────┼──────────────┐
                │              │              │
                ▼              ▼              ▼
          Resume Analysis  Job Matching  Cover Letter
                │              │              │
                └──────────────┼──────────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │    OpenRouter API   │
                    │     AI Processing   │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │   AI Generated      │
                    │      Results        │
                    └─────────────────────┘