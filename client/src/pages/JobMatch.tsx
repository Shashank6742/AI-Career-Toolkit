import { useState } from "react";
import api from "../services/api";

export default function JobMatch() {
  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);

  const analyzeMatch = async () => {
    if (!file) {
      alert("Please upload your resume.");
      return;
    }

    if (!jobDescription.trim()) {
      alert("Please enter the job description.");
      return;
    }

    try {
      setLoading(true);
      setAnalysis("");

      const formData = new FormData();

      formData.append("resume", file);
      formData.append("jobDescription", jobDescription);

      const response = await api.post("/jobmatch", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setAnalysis(response.data.analysis);
    } catch (error) {
      console.error(error);
      alert("Failed to analyze job match.");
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
            🎯
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold mb-3">
            ATS Job Match Analyzer
          </h1>

          <p className="text-purple-100 text-lg max-w-2xl mx-auto">
            Compare your resume with a job description and discover how well
            your skills match the role.
          </p>

        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">

          {/* Resume Upload */}
          <div className="mb-8">

            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              📄 Upload Your Resume
            </h2>

            <p className="text-gray-500 mb-5">
              Supported formats: PDF, DOC, and DOCX
            </p>

            <div className="border-2 border-dashed border-gray-300 rounded-xl p-7 text-center hover:border-indigo-500 transition">

              <div className="text-4xl mb-3">
                📎
              </div>

              <input
                type="file"
                accept=".pdf,.doc,.docx"
                className="w-full text-gray-600"
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    setFile(e.target.files[0]);
                  }
                }}
              />

              {file && (
                <div className="mt-4 bg-indigo-50 text-indigo-700 rounded-lg p-3 font-medium">
                  Selected: {file.name}
                </div>
              )}

            </div>

          </div>

          {/* Job Description */}
          <div>

            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              💼 Job Description
            </h2>

            <p className="text-gray-500 mb-4">
              Paste the job description you want to compare against your
              resume.
            </p>

            <textarea
              className="w-full border border-gray-300 rounded-xl p-4 h-64 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="Example: We are looking for a Python developer with experience in machine learning, SQL, REST APIs, and cloud technologies..."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
            />

            <div className="text-right text-sm text-gray-400 mt-2">
              {jobDescription.length} characters
            </div>

          </div>

          {/* Button */}
          <button
            onClick={analyzeMatch}
            disabled={loading}
            className={`w-full text-white py-4 rounded-xl mt-6 font-bold text-lg transition ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 hover:shadow-lg"
            }`}
          >
            {loading
              ? "🤖 Analyzing Job Match..."
              : "🎯 Analyze Job Match"}
          </button>

        </div>

        {/* Loading */}
        {loading && (
          <div className="bg-white rounded-2xl shadow-xl p-8 mt-8 text-center">

            <div className="text-4xl mb-4 animate-pulse">
              🤖
            </div>

            <h2 className="text-xl font-bold text-gray-900">
              AI is comparing your resume...
            </h2>

            <p className="text-gray-500 mt-2">
              We're analyzing your skills against the job requirements.
            </p>

          </div>
        )}

        {/* Results */}
        {analysis && !loading && (
          <div className="bg-white rounded-2xl shadow-2xl p-8 mt-8">

            <div className="flex items-center justify-between mb-6">

              <div>
                <h2 className="text-3xl font-bold text-gray-900">
                  🎯 Job Match Results
                </h2>

                <p className="text-gray-500 mt-1">
                  AI-powered comparison of your resume and the job
                  requirements.
                </p>
              </div>

              <div className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-semibold">
                ✓ Complete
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