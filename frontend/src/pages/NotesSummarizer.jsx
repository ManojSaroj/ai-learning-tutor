import { useState } from "react";
import API from "../api";
import ReactMarkdown from "react-markdown";

const NotesSummarizer = () => {
  const [file, setFile] = useState(null);
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;
    setError("");
    setSummary("");
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const { data } = await API.post("/notes/summarize-pdf", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setSummary(data.summary);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to summarize PDF. Try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      <header>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-50">
          PDF Notes Summarizer 📄
        </h1>
        <p className="text-slate-400 text-sm">
          Upload a chapter PDF / notes, and AI will generate a summary, key points,
          and possible exam questions.
        </p>
      </header>

      <form
        onSubmit={handleSubmit}
        className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 space-y-3"
      >
        {error && (
          <div className="text-sm text-red-400 bg-red-950/40 border border-red-500/40 rounded-lg px-3 py-2">
            {error}
          </div>
        )}
        <div className="flex flex-col gap-2 text-sm">
          <label className="text-slate-300 text-xs">
            Choose PDF file (max a chapter or notes)
          </label>
          <input
            type="file"
            accept="application/pdf"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="text-slate-200 text-xs"
          />
        </div>
        <button
          type="submit"
          disabled={loading || !file}
          className="mt-2 px-4 py-2.5 rounded-lg bg-indigo-500 hover:bg-indigo-600 disabled:opacity-60 text-sm font-medium text-white"
        >
          {loading ? "Summarizing..." : "Summarize PDF"}
        </button>
      </form>

      {summary && (
        <section className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 prose prose-invert max-w-none text-sm">
          <ReactMarkdown>{summary}</ReactMarkdown>
        </section>
      )}
    </div>
  );
};

export default NotesSummarizer;
