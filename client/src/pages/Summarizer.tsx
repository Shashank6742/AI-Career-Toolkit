import { useState } from "react";
import api from "../services/api";

export default function Summarizer() {
  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  const summarizeText = async () => {
    if (!text.trim()) {
      alert("Please enter some text.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/summarize", {
        text,
      });

      setSummary(response.data.summary);
    } catch (error) {
      console.error(error);
      alert("Failed to summarize.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="bg-white p-8 rounded-xl shadow-xl w-[700px]">

        <h1 className="text-4xl font-bold mb-6 text-center">
          📝 AI Text Summarizer
        </h1>

        <textarea
          className="w-full border rounded-lg p-4 h-60"
          placeholder="Paste your article, email or document..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button
          onClick={summarizeText}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg mt-5 w-full"
        >
          {loading ? "Summarizing..." : "Summarize"}
        </button>

        {summary && (
          <div className="mt-8">
            <h2 className="text-2xl font-bold mb-3">
              Summary
            </h2>

            <div className="bg-gray-100 p-5 rounded-lg whitespace-pre-wrap">
              {summary}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}