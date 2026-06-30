import { useEffect, useMemo, useState } from "react";
import API from "../api";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user } = useAuth();

  const [recentSessions, setRecentSessions] = useState([]);
  const [analytics, setAnalytics] = useState({
    totalCount: 0,
    questionsToday: 0,
    byExam: [],
  });

  // Fetch recent chat history + analytics
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [historyRes, analyticsRes] = await Promise.all([
          API.get("/tutor/history?limit=5"),
          API.get("/analytics/overview"),
        ]);

        setRecentSessions(historyRes.data.sessions || []);
        setAnalytics(analyticsRes.data || {
          totalCount: 0,
          questionsToday: 0,
          byExam: [],
        });
      } catch (err) {
        console.error("Dashboard data load failed:", err.message);
      }
    };

    fetchData();
  }, []);

  // Derive some "nice-looking" stats from analytics
  const mockStats = useMemo(() => {
    const streakDays = Math.min(
      analytics.questionsToday > 0 ? analytics.questionsToday : 1,
      7
    ); // simple placeholder streak
    const minutesToday = analytics.questionsToday * 8 || 0; // assume avg 8 min/doubt

    return {
      streakDays,
      questionsToday: analytics.questionsToday || 0,
      minutesToday,
      targetExam: user?.targetExam || "school",
      level: user?.level || "beginner",
      weakAreas: ["DBMS Normalization", "Calculus – Integration"], // placeholder; can be computed later
    };
  }, [analytics, user]);

  const mockProgress = [
    { subject: "Math / Quantitative", value: 65 },
    { subject: "Computer Science", value: 45 },
    { subject: "Physics", value: 30 },
    { subject: "Reasoning / Logic", value: 55 },
  ];

  const getTargetLabel = (targetExam) => {
    switch (targetExam) {
      case "jee":
        return "JEE Preparation";
      case "neet":
        return "NEET Preparation";
      case "gate":
        return "GATE Preparation";
      case "upsc":
        return "UPSC / Civil Services";
      case "other":
        return "Competitive Exams";
      default:
        return "School / Board Studies";
    }
  };

  const examName = (examType) => {
    if (!examType) return "General";
    switch (examType) {
      case "jee":
        return "JEE";
      case "neet":
        return "NEET";
      case "boards":
        return "Boards";
      case "engineering":
        return "Engineering";
      default:
        return examType;
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      {/* Hero / Overview */}
      <section className="bg-gradient-to-r from-indigo-600/25 via-purple-600/15 to-sky-500/15 border border-indigo-500/30 rounded-2xl p-6 flex flex-col md:flex-row gap-4 md:gap-6 justify-between">
        <div className="flex-1">
          <p className="text-xs uppercase tracking-wide text-indigo-200 mb-1">
            Personalized Learning Overview
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold text-slate-50 mb-2">
            Hey {user?.name?.split(" ")[0] || "Learner"}, ready to study smart
            today? 🎯
          </h1>
          <p className="text-slate-200/90 text-sm sm:text-base max-w-xl">
            You are currently set to{" "}
            <span className="font-semibold capitalize">
              {mockStats.level}
            </span>{" "}
            level, focusing on{" "}
            <span className="font-semibold">
              {getTargetLabel(mockStats.targetExam)}
            </span>
            . Use the tutor for doubts, then come back here to track your
            progress and decide what to do next.
          </p>
        </div>

        <div className="w-full md:w-64 flex flex-col gap-3">
          <div className="bg-slate-950/70 border border-slate-800/60 rounded-xl px-4 py-3">
            <p className="text-xs text-slate-400 mb-1">Today&apos;s streak</p>
            <p className="text-3xl font-semibold text-indigo-300 leading-none">
              {mockStats.streakDays} 🔥
            </p>
            <p className="text-[11px] text-slate-400 mt-1">
              Study at least 15 more minutes to keep your streak growing.
            </p>
          </div>
          <button
            onClick={() => (window.location.href = "/tutor")}
            className="w-full text-sm px-4 py-2.5 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-white font-medium shadow-sm shadow-indigo-900/40"
          >
            Jump to AI Tutor →
          </button>
        </div>
      </section>

      {/* Key stats */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4">
          <p className="text-xs text-slate-400 mb-1 uppercase tracking-wide">
            Questions today
          </p>
          <p className="text-3xl font-semibold text-slate-50">
            {mockStats.questionsToday}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">
            Try to ask at least 8–10 focused questions daily.
          </p>
        </div>
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4">
          <p className="text-xs text-slate-400 mb-1 uppercase tracking-wide">
            Study time today
          </p>
          <p className="text-3xl font-semibold text-slate-50">
            {mockStats.minutesToday}
            <span className="text-base text-slate-300 ml-1">min</span>
          </p>
          <p className="text-[11px] text-slate-500 mt-1">
            Short, consistent sessions work better than long cramming.
          </p>
        </div>
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4">
          <p className="text-xs text-slate-400 mb-1 uppercase tracking-wide">
            Total doubts asked
          </p>
          <p className="text-3xl font-semibold text-slate-50">
            {analytics.totalCount || 0}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">
            The more you ask, the faster you grow. Keep using the tutor!
          </p>
        </div>
      </section>

      {/* Two-column: Progress + Today plan */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Subject progress + per-exam usage */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-slate-100">
              Subject-wise progress (mock)
            </h2>
            <span className="text-[11px] text-slate-500">
              We&apos;ll hook this to real quiz data later.
            </span>
          </div>
          <div className="space-y-3 mb-4">
            {mockProgress.map((p) => (
              <div key={p.subject}>
                <div className="flex justify-between mb-1">
                  <span className="text-xs text-slate-200">{p.subject}</span>
                  <span className="text-xs text-slate-400">{p.value}%</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-400"
                    style={{ width: `${p.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Per-exam usage summary */}
          <div>
            <h3 className="text-xs font-semibold text-slate-200 mb-2">
              Where you use the tutor most
            </h3>
            {analytics.byExam && analytics.byExam.length > 0 ? (
              <div className="flex flex-wrap gap-2 text-[11px]">
                {analytics.byExam.map((item) => (
                  <span
                    key={item._id || "general"}
                    className="px-2.5 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-200"
                  >
                    {examName(item._id)}:{" "}
                    <span className="font-semibold">{item.count}</span> doubts
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-[11px] text-slate-500">
                Once you start asking doubts from JEE / NEET / Boards /
                Engineering sections, you&apos;ll see a breakdown here.
              </p>
            )}
          </div>
        </div>

        {/* Today focus / checklist */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-semibold text-slate-100 mb-2">
              Today&apos;s smart plan
            </h2>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex gap-2">
                <span className="mt-[3px] h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Revise{" "}
                <span className="font-medium">
                  {mockStats.weakAreas[0]}
                </span>{" "}
                using 1–2 short theory questions.
              </li>
              <li className="flex gap-2">
                <span className="mt-[3px] h-1.5 w-1.5 rounded-full bg-indigo-400" />
                Ask the tutor one{" "}
                <span className="font-medium">conceptual doubt</span> and one{" "}
                <span className="font-medium">numerical/practical</span>.
              </li>
              <li className="flex gap-2">
                <span className="mt-[3px] h-1.5 w-1.5 rounded-full bg-amber-400" />
                Spend <span className="font-medium">10 min</span> revising a
                strong topic to keep it fresh.
              </li>
            </ul>
          </div>

          <button
            onClick={() => (window.location.href = "/tutor")}
            className="mt-4 w-full text-xs px-3 py-2 rounded-lg border border-slate-700 text-slate-100 hover:border-indigo-400 hover:text-indigo-300"
          >
            Start with a doubt →
          </button>
        </div>
      </section>

      {/* Recent sessions */}
      <section className="bg-slate-900/80 border border-slate-800 rounded-xl p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-slate-100">
            Recent tutor sessions
          </h2>
          <span className="text-[11px] text-slate-500">
            These come from your actual AI tutor chats.
          </span>
        </div>

        {recentSessions.length === 0 ? (
          <p className="text-xs text-slate-500">
            No sessions yet. Ask a doubt in the tutor to see history here.
          </p>
        ) : (
          <div className="space-y-2">
            {recentSessions.map((s) => (
              <div
                key={s._id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-3 py-2 border-b border-slate-800 last:border-b-0"
              >
                <div className="flex-1">
                  <p className="text-xs text-slate-100 line-clamp-2">
                    {s.question}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {examName(s.examType)} • Topic: {s.topic} • Level:{" "}
                    {s.level}
                  </p>
                </div>
                <span className="text-[11px] text-slate-500">
                  {s.createdAt
                    ? new Date(s.createdAt).toLocaleString()
                    : ""}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Dashboard;
