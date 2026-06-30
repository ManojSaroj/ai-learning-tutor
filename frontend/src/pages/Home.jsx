import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <div className="max-w-4xl mx-auto px-4 py-10 text-center space-y-6">
        <h1 className="text-4xl sm:text-5xl font-bold text-slate-50">
          Your Personal AI Learning Tutor 🧠
        </h1>
        <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
          Clear doubts instantly, generate quizzes, summarize notes and prepare
          smartly for JEE, NEET, Boards and Engineering – all in one place.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          {user ? (
            <Link
              to="/dashboard"
              className="px-5 py-2.5 rounded-full bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium"
            >
              Go to Dashboard →
            </Link>
          ) : (
            <>
              <Link
                to="/register"
                className="px-5 py-2.5 rounded-full bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium"
              >
                Get Started (Free)
              </Link>
              <Link
                to="/login"
                className="px-5 py-2.5 rounded-full border border-slate-600 text-slate-100 text-sm"
              >
                Login
              </Link>
            </>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-300 mt-4">
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-3">
            🎯 Exam-focused tutors for JEE, NEET, Boards & Engineering.
          </div>
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-3">
            📚 AI quiz generator, PDF summarizer, and chat history.
          </div>
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-3">
            🔐 Your data stays private in your own account.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
