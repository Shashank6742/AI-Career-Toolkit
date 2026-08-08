import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Summarizer from "./pages/Summarizer";
import ResumeAnalyzer from "./pages/ResumeAnalyzer";
import CoverLetter from "./pages/CoverLetter";
import JobMatch from "./pages/JobMatch";

function App() {
  return (
    <BrowserRouter>
      <nav className="bg-gray-900 text-white px-6 py-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">

          <Link
            to="/"
            className="text-xl font-bold"
          >
            AI Career Toolkit 🚀
          </Link>

          <div className="flex flex-wrap gap-2">
            <Link
              to="/"
              className="px-3 py-2 rounded-lg hover:bg-gray-700"
            >
              Home
            </Link>

            <Link
              to="/summarizer"
              className="px-3 py-2 rounded-lg hover:bg-gray-700"
            >
              Summarizer
            </Link>

            <Link
              to="/resume"
              className="px-3 py-2 rounded-lg hover:bg-gray-700"
            >
              Resume
            </Link>

            <Link
              to="/coverletter"
              className="px-3 py-2 rounded-lg hover:bg-gray-700"
            >
              Cover Letter
            </Link>

            <Link
              to="/jobmatch"
              className="px-3 py-2 rounded-lg hover:bg-gray-700"
            >
              Job Match
            </Link>
          </div>

        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/summarizer"
          element={<Summarizer />}
        />

        <Route
          path="/resume"
          element={<ResumeAnalyzer />}
        />

        <Route
          path="/coverletter"
          element={<CoverLetter />}
        />

        <Route
          path="/jobmatch"
          element={<JobMatch />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;