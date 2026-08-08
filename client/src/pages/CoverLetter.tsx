import { useState } from "react";
import api from "../services/api";

export default function CoverLetter() {
  const [name, setName] = useState("");
  const [job, setJob] = useState("");
  const [company, setCompany] = useState("");
  const [description, setDescription] = useState("");
  const [coverLetter, setCoverLetter] = useState("");
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!name || !job || !company || !description) {
      alert("Please fill all fields.");
      return;
    }

    try {
      setLoading(true);
      setCoverLetter("");

      const res = await api.post("/coverletter", {
        name,
        job,
        company,
        description,
      });

      setCoverLetter(res.data.coverLetter);
    } catch (error) {
      console.error(error);
      alert("Failed to generate cover letter.");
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
            ✉️
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold mb-3">
            AI Cover Letter Generator
          </h1>

          <p className="text-purple-100 text-lg max-w-2xl mx-auto">
            Create a professional, personalized cover letter tailored to
            your target job.
          </p>

        </div>

        {/* Form */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">

          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            ✨ Tell us about the job
          </h2>

          {/* Name */}
          <label className="block font-semibold text-gray-700 mb-2">
            Your Name
          </label>

          <input
            className="border border-gray-300 p-4 rounded-xl w-full mb-5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          {/* Job */}
          <label className="block font-semibold text-gray-700 mb-2">
            Job Role
          </label>

          <input
            className="border border-gray-300 p-4 rounded-xl w-full mb-5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="e.g. AI/ML Engineer"
            value={job}
            onChange={(e) => setJob(e.target.value)}
          />

          {/* Company */}
          <label className="block font-semibold text-gray-700 mb-2">
            Company Name
          </label>

          <input
            className="border border-gray-300 p-4 rounded-xl w-full mb-5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="e.g. Google"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />

          {/* Description */}
          <label className="block font-semibold text-gray-700 mb-2">
            Job Description
          </label>

          <textarea
            className="border border-gray-300 p-4 rounded-xl w-full h-56 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Paste the job description here..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <div className="text-right text-sm text-gray-400 mt-2">
            {description.length} characters
          </div>

          {/* Generate */}
          <button
            onClick={generate}
            disabled={loading}
            className={`w-full text-white py-4 rounded-xl mt-6 font-bold text-lg transition ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 hover:shadow-lg"
            }`}
          >
            {loading
              ? "🤖 Generating Cover Letter..."
              : "✨ Generate Cover Letter"}
          </button>

        </div>

        {/* Loading */}
        {loading && (
          <div className="bg-white rounded-2xl shadow-xl p-8 mt-8 text-center">

            <div className="text-4xl mb-4 animate-pulse">
              ✍️
            </div>

            <h2 className="text-xl font-bold text-gray-900">
              AI is writing your cover letter...
            </h2>

            <p className="text-gray-500 mt-2">
              We're tailoring your letter to the job description.
            </p>

          </div>
        )}

        {/* Result */}
        {coverLetter && !loading && (
          <div className="bg-white rounded-2xl shadow-2xl p-8 mt-8">

            <div className="flex items-center justify-between mb-6">

              <div>
                <h2 className="text-3xl font-bold text-gray-900">
                  ✉️ Your Cover Letter
                </h2>

                <p className="text-gray-500 mt-1">
                  Your personalized AI-generated application letter.
                </p>
              </div>

              <div className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-semibold">
                ✓ Ready
              </div>

            </div>

            <div className="border-t pt-6">

              <div className="bg-gray-50 rounded-xl p-6 text-gray-800 whitespace-pre-wrap leading-relaxed">
                {coverLetter}
              </div>

            </div>

          </div>
        )}

      </div>

    </div>
  );
}