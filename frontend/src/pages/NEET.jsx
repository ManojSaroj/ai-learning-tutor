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

const NEET = () => {
  const navigate = useNavigate();
  const goToTutor = () => navigate("/tutor?exam=neet");

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      <h1 className="text-3xl font-bold text-slate-50">NEET Preparation Hub 🧬</h1>
      <p className="text-slate-400 text-sm">
        AI-powered Biology, Chemistry & Physics for NEET aspirants.
      </p>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Card title="High-Yield Biology Chapters" onClick={goToTutor}>
          • Human Physiology (Breathing, Circulation, Digestion, Nervous system){"\n"}
          • Genetics & Evolution{"\n"}
          • Plant Physiology & Morphology{"\n"}
          • Ecology & Environment{"\n\n"}
          <span className="text-xs text-slate-500">
            Click to get NCERT-based explanations & diagrams.
          </span>
        </Card>

        <Card title="NEET Chemistry – Must Do" onClick={goToTutor}>
          • Physical: Thermodynamics, Chemical & Ionic Equilibrium{"\n"}
          • Organic: GOC, Hydrocarbons, Alcohols, Amines{"\n"}
          • Inorganic: Coordination, P-block, Periodic Table{"\n\n"}
          <span className="text-xs text-slate-500">
            Click to practice NEET-style numericals and theory.
          </span>
        </Card>

        <Card title="AI Flashcard Generator" onClick={goToTutor}>
          Turn long NCERT paragraphs into short Q&A flashcards for quick revision.{"\n\n"}
          <span className="text-xs text-slate-500">
            Click and ask: &quot;Create 10 flashcards for Human Reproduction
            NEET.&quot;
          </span>
        </Card>

        <Card title="NEET MCQ Practice" onClick={goToTutor}>
          Auto-generate chapter-wise MCQs and get instant explanations for each
          option.{"\n\n"}
          <span className="text-xs text-slate-500">
            Click to let AI act as your NEET test series.
          </span>
        </Card>
      </section>
    </div>
  );
};

export default NEET;
