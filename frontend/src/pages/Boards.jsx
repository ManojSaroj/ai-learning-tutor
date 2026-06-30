import { useNavigate } from "react-router-dom";

const Card = ({ title, children, onClick }) => (
  <div
    onClick={onClick}
    className={`bg-slate-900/80 border border-slate-800 rounded-xl p-5 transition-colors
      ${onClick ? "cursor-pointer hover:border-indigo-400 hover:bg-slate-900" : ""}`}
  >
    <h3 className="text-lg font-semibold text-slate-50">{title}</h3>
    <div className="text-slate-400 text-sm mt-2 whitespace-pre-line">
      {children}
    </div>
  </div>
);

const Boards = () => {
  const navigate = useNavigate();
  const goToTutor = () => navigate("/tutor?exam=boards");

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      <h1 className="text-3xl font-bold text-slate-50">Boards Preparation 📘</h1>
      <p className="text-slate-400 text-sm">
        Class 9–12 CBSE & State Board concepts explained in simple language.
      </p>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Card title="NCERT Chapter Explanations" onClick={goToTutor}>
          Get every chapter explained in easy language with examples, diagrams and
          step-by-step derivations.{"\n\n"}
          <span className="text-xs text-slate-500">
            Click and ask: &quot;Explain Class 10 Light – Reflection & Refraction in
            simple words.&quot;
          </span>
        </Card>

        <Card title="AI Homework Helper" onClick={goToTutor}>
          Stuck on a textbook or assignment question? Paste the question and let AI
          solve + explain it, not just give final answer.{"\n\n"}
          <span className="text-xs text-slate-500">
            Click to ask doubts from Maths, Science, English, SST etc.
          </span>
        </Card>

        <Card title="Sample Paper Generator" onClick={goToTutor}>
          Create board-style sample papers with a mix of 1-mark, 2-mark and 5-mark
          questions.{"\n\n"}
          <span className="text-xs text-slate-500">
            Click and say: &quot;Generate a Class 12 Physics sample paper.&quot;
          </span>
        </Card>

        <Card title="Notes Summarizer" onClick={goToTutor}>
          Paste long notes or textbook paragraphs → AI will create crisp revision
          notes and important questions.{"\n\n"}
          <span className="text-xs text-slate-500">
            Click to start using AI as your revision buddy.
          </span>
        </Card>
      </section>
    </div>
  );
};

export default Boards;
