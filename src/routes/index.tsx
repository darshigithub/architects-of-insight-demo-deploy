import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Brain, Database, FileText, Shield, Zap, TrendingUp, CheckCircle2 } from "lucide-react";
import heroImage from "@/assets/hero-network.jpg";
import { Section } from "@/components/section";
import { RoiCalculator } from "@/components/roi-calculator";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Keva Systems — Architects of Intelligence" },
      { name: "description", content: "We turn unstructured enterprise data into actionable revenue using proprietary AI, scalable data pipelines, and contract intelligence." },
      { property: "og:title", content: "Keva Systems — Architects of Intelligence" },
      { property: "og:description", content: "AI, data engineering, and contract lifecycle management for the modern enterprise." },
      { property: "og:image", content: heroImage },
      { property: "twitter:image", content: heroImage },
    ],
  }),
  component: HomePage,
});

const services = [
  {
    icon: Brain,
    title: "AI / ML Excellence",
    blurb: "Generative AI integration, predictive analytics, and neural network optimization — engineered for production, not pilots.",
    points: ["LLM fine-tuning & RAG", "Predictive forecasting", "Computer vision"],
  },
  {
    icon: Database,
    title: "Data Engineering",
    blurb: "Scalable pipelines, ETL/ELT, warehousing, and real-time streaming so every decision draws from a single source of truth.",
    points: ["Lakehouse architecture", "Streaming (Kafka/Flink)", "dbt + Snowflake"],
  },
  {
    icon: FileText,
    title: "Contract Lifecycle Mgmt",
    blurb: "AI-driven contract intelligence and automated workflows that mitigate risk and unlock revenue trapped in legal documents.",
    points: ["Clause extraction", "Obligation tracking", "Risk scoring"],
  },
];

const stats = [
  { value: "$420M+", label: "Revenue unlocked for clients" },
  { value: "8.4x", label: "Avg. ROI within 12 months" },
  { value: "99.99%", label: "Pipeline uptime SLA" },
  { value: "40+", label: "Enterprise deployments" },
];

const methodology = [
  { step: "01", title: "Discover", desc: "Workshops to map your data estate, business outcomes, and constraints." },
  { step: "02", title: "Architect", desc: "A blueprint that bridges algorithms with measurable revenue impact." },
  { step: "03", title: "Build", desc: "Production-grade AI, pipelines, and CLM workflows shipped in weeks." },
  { step: "04", title: "Scale", desc: "Continuous tuning, observability, and governance as you grow." },
];

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="absolute inset-0 grid-pattern opacity-40" />
        <div
          className="absolute inset-0 opacity-50"
          style={{ backgroundImage: `url(${heroImage})`, backgroundSize: "cover", backgroundPosition: "center", maskImage: "linear-gradient(180deg, black 0%, transparent 90%)" }}
        />
        <div className="relative mx-auto max-w-7xl px-6 pt-28 pb-32 md:pt-40 md:pb-44">
          <div className="max-w-3xl animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs uppercase tracking-[0.2em] text-silver mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              Architects of Intelligence
            </div>
            <h1 className="font-display text-5xl md:text-7xl font-semibold tracking-tight leading-[0.98]">
              Turn enterprise data into{" "}
              <span className="text-gradient-cyber">measurable revenue.</span>
            </h1>
            <p className="mt-7 text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              Keva Systems builds AI, data, and contract intelligence systems that move the
              business — not just the dashboard. We bridge cutting-edge models with the
              outcomes your CFO actually cares about.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-md bg-gradient-cyber px-6 py-3.5 text-sm font-medium text-primary-foreground shadow-glow hover:shadow-glow-lg transition-all">
                Book Strategy Call <ArrowRight size={16} />
              </Link>
              <Link to="/services" className="inline-flex items-center gap-2 rounded-md glass px-6 py-3.5 text-sm font-medium text-foreground hover:bg-white/10 transition-all">
                Explore capabilities
              </Link>
            </div>
          </div>

          {/* Trust strip */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px rounded-2xl glass overflow-hidden">
            {stats.map((s) => (
              <div key={s.label} className="px-6 py-7 bg-background/40">
                <div className="font-display text-3xl md:text-4xl font-semibold text-gradient-cyber">{s.value}</div>
                <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <Section
        eyebrow="Three Pillars"
        title={<>Intelligence, engineered for <span className="text-gradient-cyber">outcomes.</span></>}
        description="We don't sell algorithms. We sell the bridge between proprietary AI and the revenue, risk, and efficiency metrics on your boardroom slides."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="group relative rounded-2xl glass p-7 hover:bg-white/[0.06] transition-all hover:-translate-y-1 duration-500">
              <div className="absolute -top-px left-8 right-8 h-px bg-gradient-cyber opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="h-11 w-11 rounded-lg bg-gradient-cyber flex items-center justify-center text-primary-foreground shadow-glow">
                <s.icon size={20} />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold">{s.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.blurb}</p>
              <ul className="mt-5 space-y-2">
                {s.points.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-sm text-foreground/90">
                    <CheckCircle2 size={14} className="text-primary" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/services" className="inline-flex items-center gap-2 text-sm text-primary hover:gap-3 transition-all">
            See full service catalog <ArrowRight size={14} />
          </Link>
        </div>
      </Section>

      {/* METHODOLOGY */}
      <section className="relative bg-gradient-mesh">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <Section
          eyebrow="The Keva Methodology"
          title={<>From signal to <span className="text-gradient-cyber">scaled outcome.</span></>}
          description="A repeatable framework refined across 40+ enterprise engagements. Predictable timelines. Measurable wins."
        >
          <div className="grid gap-5 md:grid-cols-4">
            {methodology.map((m, i) => (
              <div key={m.step} className="relative rounded-2xl glass p-6">
                <div className="font-mono text-xs text-primary tracking-widest">{m.step}</div>
                <div className="mt-3 font-display text-lg font-semibold">{m.title}</div>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{m.desc}</p>
                {i < methodology.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 h-px w-6 bg-gradient-cyber" />
                )}
              </div>
            ))}
          </div>
        </Section>
      </section>

      {/* ROI CALCULATOR */}
      <Section
        eyebrow="Interactive"
        title={<>Estimate the <span className="text-gradient-cyber">ROI of AI</span> for your enterprise.</>}
        description="Move the sliders to model the conservative payback of an AI + data engineering deployment in your business."
      >
        <RoiCalculator />
      </Section>

      {/* CASE STUDIES */}
      <Section
        eyebrow="Proof"
        title="Outcomes that moved P&L."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { tag: "Fortune 500 Insurer", icon: Shield, headline: "Reduced contract review cycle by 78%", metric: "$14M annual savings" },
            { tag: "Global Logistics", icon: TrendingUp, headline: "Real-time demand forecasts with 94% accuracy", metric: "11% margin lift" },
            { tag: "FinTech Scale-up", icon: Zap, headline: "Migrated to streaming lakehouse in 9 weeks", metric: "32x query speedup" },
          ].map((c) => (
            <div key={c.headline} className="rounded-2xl glass p-7 hover:bg-white/[0.06] transition-all">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
                <c.icon size={14} className="text-primary" />
                {c.tag}
              </div>
              <div className="mt-4 font-display text-xl font-semibold leading-snug">{c.headline}</div>
              <div className="mt-6 pt-6 border-t border-border">
                <div className="text-2xl font-display font-semibold text-gradient-cyber">{c.metric}</div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section>
        <div className="relative overflow-hidden rounded-3xl glass-strong p-10 md:p-16 text-center">
          <div className="absolute inset-0 bg-gradient-cyber opacity-10" />
          <div className="relative">
            <h2 className="font-display text-3xl md:text-5xl font-semibold tracking-tight">
              Ready to architect your <span className="text-gradient-cyber">intelligence layer?</span>
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
              30-minute discovery call. No decks. We'll map a path from your messiest data to your highest-value outcome.
            </p>
            <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-md bg-gradient-cyber px-7 py-3.5 text-sm font-medium text-primary-foreground shadow-glow hover:shadow-glow-lg transition-all">
              Schedule discovery <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
