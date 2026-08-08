import { useState } from "react";
import axios from "axios";

export default function ResumeAnalyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);

  const analyzeResume = async () => {
    if (!file) {
      alert("Please select a resume.");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);

    try {
      setLoading(true);
      setAnalysis("");

      const response = await axios.post(
        "https://ai-career-toolkit-p6vw.onrender.com/resume",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setAnalysis(response.data.analysis);
    } catch (error) {
      console.error(error);
      alert("Failed to analyze resume.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-700 via-indigo-700 to-blue-700 px-6 py-12">

      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="text-center text-white mb-10">

          <div className="text-5xl mb-4">
            📄
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold mb-3">
            AI Resume Analyzer
          </h1>

          <p className="text-purple-100 text-lg">
            Upload your resume and get AI-powered feedback to improve your
            chances of getting hired.
          </p>

        </div>

        {/* Upload Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">

          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Upload Your Resume
          </h2>

          <p className="text-gray-500 mb-6">
            Supported formats: PDF and DOCX
          </p>

          <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-indigo-500 transition">

            <div className="text-4xl mb-3">
              📎
            </div>

            <input
              type="file"
              accept=".pdf,.docx"
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  setFile(e.target.files[0]);
                }
              }}
              className="w-full text-gray-600"
            />

            {file && (
              <div className="mt-4 bg-indigo-50 text-indigo-700 rounded-lg p-3 font-medium">
                Selected: {file.name}
              </div>
            )}

          </div>

          <button
            onClick={analyzeResume}
            disabled={loading}
            className={`w-full text-white py-4 rounded-xl mt-6 font-bold text-lg transition ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700 hover:shadow-lg"
            }`}
          >
            {loading ? "🤖 Analyzing Resume..." : "🔍 Analyze Resume"}
          </button>

        </div>

        {/* Loading */}
        {loading && (
          <div className="bg-white rounded-2xl shadow-xl p-8 mt-8 text-center">

            <div className="text-4xl mb-4 animate-pulse">
              🤖
            </div>

            <h2 className="text-xl font-bold text-gray-900">
              AI is analyzing your resume...
            </h2>

            <p className="text-gray-500 mt-2">
              This may take a little while. Please don't close the page.
            </p>

          </div>
        )}

        {/* Results */}
        {analysis && !loading && (
          <div className="bg-white rounded-2xl shadow-2xl p-8 mt-8">

            <div className="flex items-center justify-between mb-6">

              <div>
                <h2 className="text-3xl font-bold text-gray-900">
                  Resume Analysis
                </h2>

                <p className="text-gray-500 mt-1">
                  AI-generated feedback for your resume
                </p>
              </div>

              <div className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-semibold">
                ✓ Analyzed
              </div>

            </div>

            <div className="border-t pt-6">

              <div className="bg-gray-50 rounded-xl p-6 text-gray-800 whitespace-pre-wrap leading-relaxed">
                {analysis}
              </div>

            </div>

          </div>
        )}

      </div>

    </div>
  );
}