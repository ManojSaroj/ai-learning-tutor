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

const Engineering = () => {
  const navigate = useNavigate();
  const goToTutor = () => navigate("/tutor?exam=engineering");

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      <h1 className="text-3xl font-bold text-slate-50">Engineering Hub 🛠</h1>
      <p className="text-slate-400 text-sm">
        Resources for B.Tech CSE / IT / ECE / Mechanical and more.
      </p>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Card title="Core Subjects" onClick={goToTutor}>
          • DBMS • Operating Systems • Data Structures • Computer Networks • Machine
          Learning{"\n\n"}
          <span className="text-xs text-slate-500">
            Click to ask theory or numerical doubts for any core subject.
          </span>
        </Card>

        <Card title="Project Ideas" onClick={goToTutor}>
          AI & ML Projects, MERN Projects, IoT Projects — with high-level
          architecture and tech stack suggestions.{"\n\n"}
          <span className="text-xs text-slate-500">
            Click and ask: &quot;Suggest 5 final-year projects for CSE with brief
            roadmap.&quot;
          </span>
        </Card>

        <Card title="AI Code Debugger" onClick={goToTutor}>
          Paste your code → AI finds bugs, explains errors and suggests optimized
          versions.{"\n\n"}
          <span className="text-xs text-slate-500">
            Click to use Tutor as your personal debugging partner.
          </span>
        </Card>

        <Card title="Placement Preparation" onClick={goToTutor}>
          • HR Questions • DSA Tutorials • OS/DBMS/CN Interview Theory • System
          Design basics{"\n\n"}
          <span className="text-xs text-slate-500">
            Click and say: &quot;Prepare me for a product-based company interview.&quot;
          </span>
        </Card>
      </section>
    </div>
  );
};

export default Engineering;
