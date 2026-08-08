import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

export default function Home() {
  const [message, setMessage] = useState("Connecting...");

  useEffect(() => {
    api
      .get("/")
      .then((res) => {
        setMessage(res.data.message);
      })
      .catch(() => {
        setMessage("❌ Backend not connected");
      });
  }, []);

  const tools = [
    {
      to: "/summarizer",
      icon: "📝",
      title: "AI Text Summarizer",
      description:
        "Turn long articles, documents, and text into clear, concise summaries.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      to: "/resume",
      icon: "📄",
      title: "Resume Analyzer",
      description:
        "Upload your resume and get an AI-powered ATS score with improvement suggestions.",
      color: "from-green-500 to-emerald-500",
    },
    {
      to: "/coverletter",
      icon: "✉️",
      title: "Cover Letter Generator",
      description:
        "Create personalized, professional cover letters tailored to your job applications.",
      color: "from-pink-500 to-rose-500",
    },
    {
      to: "/jobmatch",
      icon: "🎯",
      title: "ATS Job Match",
      description:
        "Compare your resume with a job description and discover your compatibility score.",
      color: "from-orange-500 to-yellow-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-700 via-indigo-700 to-blue-700 text-white">

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-12 text-center">

        <div className="inline-block bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
          <span className="text-sm font-medium">
            🚀 AI-Powered Career Assistant
          </span>
        </div>

        <h1 className="text-5xl md:text-6xl font-extrabold mb-5">
          AI Career Toolkit
        </h1>

        <p className="text-xl md:text-2xl text-purple-100 max-w-2xl mx-auto">
          Everything you need to build a stronger resume, find better job
          matches, and accelerate your career.
        </p>

      </section>

      {/* Backend Status */}
      <section className="max-w-2xl mx-auto px-6 mb-12">

        <div className="bg-white/95 text-gray-900 rounded-2xl p-5 shadow-2xl text-center">

          <div className="flex items-center justify-center gap-3">
            <div
              className={`w-3 h-3 rounded-full ${
                message.includes("Backend")
                  ? "bg-green-500"
                  : "bg-red-500"
              }`}
            />

            <span className="font-semibold">
              Backend Status
            </span>
          </div>

          <p className="text-green-600 font-medium mt-2">
            {message}
          </p>

        </div>

      </section>

      {/* Tools */}
      <section className="max-w-6xl mx-auto px-6 pb-16">

        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold">
            Choose Your Career Tool
          </h2>

          <p className="text-purple-100 mt-2">
            Select a tool below to get started
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {tools.map((tool) => (
            <Link
              key={tool.to}
              to={tool.to}
              className="group bg-white rounded-2xl p-7 text-gray-900 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >

              <div
                className={`w-14 h-14 rounded-xl bg-gradient-to-r ${tool.color} flex items-center justify-center text-3xl mb-5 shadow-lg`}
              >
                {tool.icon}
              </div>

              <h3 className="text-2xl font-bold mb-3 group-hover:text-indigo-600 transition">
                {tool.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">
                {tool.description}
              </p>

              <div className="mt-5 text-indigo-600 font-semibold">
                Get Started →
              </div>

            </Link>
          ))}

        </div>

      </section>

      {/* Footer */}
      <footer className="border-t border-white/20 py-6 text-center text-purple-100">
        <p>
          AI Career Toolkit • Built with React, Node.js & AI 🤖
        </p>
      </footer>

    </div>
  );
}