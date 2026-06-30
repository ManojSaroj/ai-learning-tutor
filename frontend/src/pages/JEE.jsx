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

const JEE = () => {
  const navigate = useNavigate();
  const goToTutor = () => navigate("/tutor?exam=jee");

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      <h1 className="text-3xl font-bold text-slate-50">JEE Preparation Hub 🚀</h1>
      <p className="text-slate-400 text-sm">
        AI-powered preparation for JEE Main & Advanced.
      </p>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Card title="Important Chapters – Physics" onClick={goToTutor}>
          • Kinematics, Laws of Motion, Work/Energy{"\n"}
          • Rotational Motion, SHM & Waves{"\n"}
          • Electrostatics, Current Electricity, Modern Physics{"\n\n"}
          <span className="text-xs text-slate-500">
            Click to ask doubts from any JEE Physics chapter.
          </span>
        </Card>

        <Card title="Important Chapters – Chemistry" onClick={goToTutor}>
          • Physical: Thermodynamics, Electrochemistry, Equilibrium{"\n"}
          • Organic: GOC, Hydrocarbons, Carbonyls{"\n"}
          • Inorganic: Periodicity, Chemical Bonding, Coordination{"\n\n"}
          <span className="text-xs text-slate-500">
            Click to generate concept explanations & practice questions.
          </span>
        </Card>

        <Card title="Important Chapters – Maths" onClick={goToTutor}>
          • Calculus (Limits, Differentiation, Integration){"\n"}
          • Coordinate Geometry{"\n"}
          • Algebra (Sequences, Complex Numbers, Matrices){"\n\n"}
          <span className="text-xs text-slate-500">
            Click to solve JEE-level problems with AI help.
          </span>
        </Card>

        <Card title="AI – Generate JEE Problems" onClick={goToTutor}>
          Let AI create chapter-wise JEE Main/Advanced problems with detailed
          solutions for your practice.{"\n\n"}
          <span className="text-xs text-slate-500">
            Click and say: &quot;Generate 5 JEE questions from Definite
            Integration.&quot;
          </span>
        </Card>
      </section>
    </div>
  );
};

export default JEE;
