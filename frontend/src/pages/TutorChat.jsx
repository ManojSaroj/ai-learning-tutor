import { useState, useEffect, useRef } from "react";
import "katex/dist/katex.min.css";
import { useLocation } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import API from "../api";
import { useAuth } from "../context/AuthContext";

const TutorChat = () => {
  const { user } = useAuth();

  const [topic, setTopic] = useState("");
  const [level, setLevel] = useState(user?.level || "beginner");
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const [examType, setExamType] = useState("");
  const [listening, setListening] = useState(false);

  const location = useLocation();
  const textareaRef = useRef(null);
  const messagesEndRef = useRef(null);

  /* ---------------- Read exam from URL ---------------- */
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setExamType(params.get("exam") || "");
  }, [location.search]);

  /* ---------------- Auto-scroll ---------------- */
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  /* ---------------- Textarea auto-resize ---------------- */
  const handleQuestionChange = (e) => {
    setQuestion(e.target.value);
    textareaRef.current.style.height = "auto";
    textareaRef.current.style.height =
      textareaRef.current.scrollHeight + "px";
  };

  /* ---------------- Ask Tutor ---------------- */
  const handleAsk = async (e) => {
    if (e) e.preventDefault();
    if (!question.trim() || loading) return;

    const userMessage = { from: "user", text: question };
    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const { data } = await API.post("/tutor/ask", {
        question,
        topic,
        level,
        examType,
      });

      setMessages((prev) => [
        ...prev,
        { from: "ai", text: data.answer },
      ]);

      setQuestion("");
      textareaRef.current.style.height = "auto";
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          from: "ai",
          text:
            "⚠️ " +
            (err.response?.data?.message ||
              "Something went wrong. Please try again."),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- Voice Output ---------------- */
  const handleSpeak = (text) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 1;
    utter.pitch = 1;
    utter.lang = "en-IN";
    window.speechSynthesis.speak(utter);
  };

  /* ---------------- Voice Input ---------------- */
  const handleMicClick = () => {
    const SR =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return alert("Speech recognition not supported");

    const recognition = new SR();
    recognition.lang = "en-IN";

    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);

    recognition.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      setQuestion((prev) => (prev ? prev + " " + transcript : transcript));
    };

    recognition.start();
  };

  /* ---------------- Exam Badge ---------------- */
  const examLabel = {
    jee: "JEE Tutor",
    neet: "NEET Tutor",
    boards: "Boards Tutor",
    engineering: "Engineering Tutor",
  }[examType];

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 h-[calc(100vh-72px)] flex flex-col">
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 flex flex-col h-full">

        {/* Header */}
        <div className="flex justify-between mb-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-50 flex gap-2">
              Ask your AI tutor 💡
              {examLabel && (
                <span className="text-xs px-2 py-1 rounded-full bg-indigo-500/20 border border-indigo-400 text-indigo-200">
                  {examLabel}
                </span>
              )}
            </h2>
            <p className="text-xs text-slate-400">
              Supports formulas, steps, and exam-oriented explanations.
            </p>
          </div>

          <div className="flex gap-2 text-xs">
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-slate-200"
            >
              <option value="">General</option>
              <option value="math">Math</option>
              <option value="physics">Physics</option>
              <option value="chemistry">Chemistry</option>
              <option value="biology">Biology</option>
              <option value="cs">Computer Science</option>
            </select>

            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-slate-200"
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 bg-slate-950/60 border border-slate-800 rounded-xl p-3 overflow-y-auto space-y-3 text-sm">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${
                msg.from === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[80%] px-3 py-2 rounded-2xl ${
                  msg.from === "user"
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-800 text-slate-100 prose prose-invert max-w-none"
                }`}
              >
                {msg.from === "ai" ? (
                  <>
                    <ReactMarkdown
                      remarkPlugins={[remarkMath]}
                      rehypePlugins={[rehypeKatex]}
                    >
                      {msg.text}
                    </ReactMarkdown>

                    <button
                      onClick={() => handleSpeak(msg.text)}
                      className="mt-2 text-xs px-2 py-1 rounded-full border border-slate-600"
                    >
                      🔊 Listen
                    </button>
                  </>
                ) : (
                  msg.text
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="text-xs text-slate-400">AI is thinking…</div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form
          onSubmit={handleAsk}
          className="mt-3 flex gap-2 border border-slate-800 rounded-xl bg-slate-950 px-3 py-2"
        >
          <textarea
            ref={textareaRef}
            rows={1}
            className="flex-1 bg-transparent text-sm text-slate-100 resize-none focus:outline-none"
            placeholder="Ask your doubt… (supports formulas)"
            value={question}
            onChange={handleQuestionChange}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleAsk(e);
              }
            }}
          />

          <button
            type="submit"
            disabled={loading}
            className="px-4 py-1.5 rounded-lg bg-indigo-500 text-white text-sm"
          >
            Ask
          </button>

          <button
            type="button"
            onClick={handleMicClick}
            className={`px-2 py-1.5 rounded-lg border text-xs ${
              listening ? "border-emerald-400" : "border-slate-600"
            }`}
          >
            🎙
          </button>
        </form>
      </div>
    </div>
  );
};

export default TutorChat;
