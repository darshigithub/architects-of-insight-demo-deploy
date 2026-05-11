import { useState } from "react";
import { Gauge, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

const questions = [
  {
    q: "How is your data currently stored?",
    options: [
      { label: "Mostly in spreadsheets and email", score: 1 },
      { label: "Multiple databases, no central source", score: 2 },
      { label: "A central warehouse with some pipelines", score: 3 },
      { label: "A governed lakehouse with streaming", score: 4 },
    ],
  },
  {
    q: "How fast can you answer a new business question?",
    options: [
      { label: "Weeks — needs engineering", score: 1 },
      { label: "Days — analyst writes SQL", score: 2 },
      { label: "Hours — self-serve dashboards", score: 3 },
      { label: "Seconds — semantic layer + AI copilot", score: 4 },
    ],
  },
  {
    q: "Where do AI/ML models live in your org?",
    options: [
      { label: "We don't use ML yet", score: 1 },
      { label: "A few notebooks, nothing in production", score: 2 },
      { label: "Some production models, manual retraining", score: 3 },
      { label: "MLOps with monitoring and CI/CD", score: 4 },
    ],
  },
  {
    q: "How is data quality enforced?",
    options: [
      { label: "We catch issues when stakeholders complain", score: 1 },
      { label: "Some manual checks", score: 2 },
      { label: "Automated tests in pipelines", score: 3 },
      { label: "Data contracts + SLAs + observability", score: 4 },
    ],
  },
];

export function DataMaturityAssessment() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);

  const total = answers.reduce((a, b) => a + b, 0);
  const max = questions.length * 4;
  const pct = Math.round((total / max) * 100);

  const tier =
    pct >= 80 ? { label: "Optimized", color: "text-gradient-cyber", desc: "You're in the top 10%. Talk to us about agentic workflows and revenue intelligence." }
    : pct >= 60 ? { label: "Scaling", color: "text-primary", desc: "Strong foundation. Time to layer production AI on top." }
    : pct >= 40 ? { label: "Emerging", color: "text-foreground", desc: "Pipelines exist, but quality and governance need investment." }
    : { label: "Foundational", color: "text-muted-foreground", desc: "Start with a unified source of truth before AI investments pay off." };

  function answer(score: number) {
    const next = [...answers, score];
    setAnswers(next);
    setStep(step + 1);
  }

  function reset() {
    setStep(0);
    setAnswers([]);
  }

  if (step >= questions.length) {
    return (
      <div className="rounded-2xl glass-strong p-8 md:p-10 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-cyber opacity-[0.08]" />
        <div className="relative text-center">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-cyber text-primary-foreground shadow-glow">
            <Gauge size={20} />
          </div>
          <div className="mt-5 text-xs uppercase tracking-wider text-muted-foreground">Your data maturity</div>
          <div className={`mt-2 font-display text-6xl font-semibold ${tier.color}`}>{pct}</div>
          <div className="mt-2 font-display text-2xl font-semibold">{tier.label}</div>
          <p className="mt-3 text-muted-foreground max-w-md mx-auto">{tier.desc}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-md bg-gradient-cyber px-5 py-3 text-sm font-medium text-primary-foreground shadow-glow">
              Talk to our experts <ArrowRight size={14} />
            </Link>
            <button onClick={reset} className="rounded-md glass px-5 py-3 text-sm hover:bg-white/[0.06]">Retake</button>
          </div>
        </div>
      </div>
    );
  }

  const q = questions[step];
  return (
    <div className="rounded-2xl glass p-8 md:p-10">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span className="uppercase tracking-wider">Question {step + 1} of {questions.length}</span>
        <span>{Math.round((step / questions.length) * 100)}%</span>
      </div>
      <div className="mt-3 h-1 w-full rounded-full bg-white/10 overflow-hidden">
        <div className="h-full bg-gradient-cyber transition-all" style={{ width: `${(step / questions.length) * 100}%` }} />
      </div>
      <h3 className="mt-6 font-display text-2xl font-semibold">{q.q}</h3>
      <div className="mt-5 grid sm:grid-cols-2 gap-3">
        {q.options.map((o) => (
          <button
            key={o.label}
            onClick={() => answer(o.score)}
            className="text-left rounded-lg glass px-4 py-4 text-sm hover:bg-white/[0.08] hover:border-primary/40 border border-transparent transition-all"
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
