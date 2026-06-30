import { useState } from "react";
import API from "../api";

const difficultyOptions = ["easy", "medium", "hard"];

const Quiz = () => {
  const [examType, setExamType] = useState("");
  const [subject, setSubject] = useState("math");
  const [topic, setTopic] = useState("");
  const [difficulty, setDifficulty] = useState("medium");
  const [numQuestions, setNumQuestions] = useState(5);

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [checking, setChecking] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async (e) => {
    e.preventDefault();
    setError("");
    setQuestions([]);
    setAnswers({});
    setChecking(false);
    setLoading(true);

    try {
      const { data } = await API.post("/quiz/generate", {
        examType,
        subject,
        topic,
        difficulty,
        numQuestions,
      });
      setQuestions(data.questions || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to generate quiz. Try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleOptionChange = (qIndex, optionIndex) => {
    setAnswers((prev) => ({
      ...prev,
      [qIndex]: optionIndex,
    }));
  };

  const handleCheck = () => {
    setChecking(true);
  };

  const computeScore = () => {
    let score = 0;
    questions.forEach((q, idx) => {
      if (answers[idx] === q.correctIndex) score++;
    });
    return score;
  };

  const score = checking ? computeScore() : null;

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-50">
          AI Quiz Generator ✅
        </h1>
        <p className="text-slate-400 text-sm">
          Generate exam-style MCQs with answers and explanations. Choose exam,
          subject and topic, then let AI handle the rest.
        </p>
      </header>

      {/* Controls */}
      <form
        onSubmit={handleGenerate}
        className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 space-y-4"
      >
        {error && (
          <div className="text-sm text-red-400 bg-red-950/40 border border-red-500/40 rounded-lg px-3 py-2">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-sm">
          <div className="flex flex-col gap-1">
            <label className="text-slate-300 text-xs">Exam type (optional)</label>
            <select
              value={examType}
              onChange={(e) => setExamType(e.target.value)}
              className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-400"
            >
              <option value="">General</option>
              <option value="jee">JEE</option>
              <option value="neet">NEET</option>
              <option value="boards">Boards</option>
              <option value="engineering">Engineering</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-slate-300 text-xs">Subject</label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-400"
            >
              <option value="math">Math</option>
              <option value="physics">Physics</option>
              <option value="chemistry">Chemistry</option>
              <option value="biology">Biology</option>
              <option value="cs">Computer Science</option>
              <option value="reasoning">Reasoning / Aptitude</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-slate-300 text-xs">Difficulty</label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-400"
            >
              {difficultyOptions.map((d) => (
                <option key={d} value={d}>
                  {d[0].toUpperCase() + d.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-slate-300 text-xs">Number of questions</label>
            <input
              type="number"
              min={1}
              max={20}
              value={numQuestions}
              onChange={(e) => setNumQuestions(e.target.value)}
              className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-400"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1 text-sm">
          <label className="text-slate-300 text-xs">
            Topic / chapter (optional but recommended)
          </label>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g. Definite Integration, Human Physiology, Normalization in DBMS"
            className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-100 focus:outline-none focus:border-indigo-400"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-2 px-4 py-2.5 rounded-lg bg-indigo-500 hover:bg-indigo-600 disabled:opacity-60 text-sm font-medium text-white"
        >
          {loading ? "Generating quiz..." : "Generate Quiz"}
        </button>
      </form>

      {/* Quiz display */}
      {questions.length > 0 && (
        <section className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-100">
              Generated Quiz ({questions.length} questions)
            </h2>
            {checking && (
              <span className="text-xs text-emerald-400">
                Score: {score} / {questions.length}
              </span>
            )}
          </div>

          <div className="space-y-4 text-sm">
            {questions.map((q, idx) => {
              const userAnswer = answers[idx];
              const isCorrect =
                checking && userAnswer === q.correctIndex;
              const isWrong =
                checking &&
                userAnswer != null &&
                userAnswer !== q.correctIndex;

              return (
                <div
                  key={idx}
                  className="border border-slate-800 rounded-xl p-3 space-y-2"
                >
                  <p className="font-medium text-slate-100">
                    Q{idx + 1}. {q.question}
                  </p>
                  <div className="space-y-1">
                    {q.options.map((opt, optIdx) => (
                      <label
                        key={optIdx}
                        className={`flex items-center gap-2 px-2 py-1 rounded-lg cursor-pointer ${
                          userAnswer === optIdx
                            ? "bg-slate-800 border border-indigo-500/60"
                            : "bg-slate-900/40 border border-slate-800"
                        }`}
                      >
                        <input
                          type="radio"
                          name={`q-${idx}`}
                          checked={userAnswer === optIdx}
                          onChange={() =>
                            handleOptionChange(idx, optIdx)
                          }
                          className="accent-indigo-500"
                        />
                        <span className="text-slate-200">{opt}</span>
                      </label>
                    ))}
                  </div>

                  {checking && (
                    <div className="mt-2 text-xs">
                      <p
                        className={
                          isCorrect
                            ? "text-emerald-400"
                            : isWrong
                            ? "text-red-400"
                            : "text-slate-400"
                        }
                      >
                        Correct answer:{" "}
                        <span className="font-semibold">
                          {q.options[q.correctIndex]}
                        </span>
                      </p>
                      {q.explanation && (
                        <p className="text-slate-400 mt-1">
                          Explanation: {q.explanation}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={handleCheck}
              disabled={questions.length === 0}
              className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white text-sm"
            >
              Check Answers
            </button>
          </div>
        </section>
      )}
    </div>
  );
};

export default Quiz;
