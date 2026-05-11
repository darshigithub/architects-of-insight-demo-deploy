import { createFileRoute, Link } from "@tanstack/react-router";
import { Brain, Database, FileText, ArrowRight, Sparkles, GitBranch, Activity, Lock, Workflow, BarChart3 } from "lucide-react";
import { Section } from "@/components/section";
import { DataMaturityAssessment } from "@/components/data-maturity-assessment";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Services — AI, Data Engineering & CLM | Keva Systems" },
      { name: "description", content: "Three intelligence pillars: production AI/ML, scalable data engineering, and AI-driven contract lifecycle management." },
      { property: "og:title", content: "Services — Keva Systems" },
      { property: "og:description", content: "AI/ML, Data Engineering, and Contract Lifecycle Management — production-ready." },
    ],
  }),
  component: ServicesPage,
});

const pillars = [
  {
    id: "ai",
    href: "/services/ai-ml" as const,
    icon: Brain,
    title: "AI / ML Excellence",
    tagline: "From prototype to production-grade intelligence.",
    blurb: "We embed generative AI, predictive models, and neural networks into the workflows that drive your revenue — with the observability and governance to keep them trustworthy.",
    capabilities: [
      { icon: Sparkles, title: "Generative AI & RAG", desc: "Domain-tuned LLMs, retrieval pipelines, and copilots embedded in your products." },
      { icon: BarChart3, title: "Predictive analytics", desc: "Forecasting, churn, demand, and propensity models with measurable lift." },
      { icon: Activity, title: "Neural optimization", desc: "Model compression, distillation, and inference acceleration." },
    ],
  },
  {
    id: "data",
    href: "/services/data-engineering" as const,
    icon: Database,
    title: "Data Engineering",
    tagline: "A single source of truth that scales with your ambition.",
    blurb: "Lakehouse architectures, streaming pipelines, and warehouses engineered for cost, speed, and governance — so every team and model draws from clean, trusted data.",
    capabilities: [
      { icon: GitBranch, title: "ETL / ELT pipelines", desc: "dbt-driven transformations with full lineage and testing." },
      { icon: Activity, title: "Real-time streaming", desc: "Kafka, Flink, and CDC architectures for sub-second freshness." },
      { icon: Database, title: "Warehouse & lakehouse", desc: "Snowflake, Databricks, BigQuery — designed for cost discipline." },
    ],
  },
  {
    id: "clm",
    href: "/services/clm" as const,
    icon: FileText,
    title: "Contract Lifecycle Mgmt",
    tagline: "Turn legal documents into structured revenue intelligence.",
    blurb: "AI-driven contract intelligence that extracts clauses, tracks obligations, and surfaces risk — automating the bottleneck between deal closed and revenue recognized.",
    capabilities: [
      { icon: Workflow, title: "Automated workflows", desc: "Approval routing, redlines, and signature integrations end-to-end." },
      { icon: Lock, title: "Risk & compliance", desc: "Clause-level risk scoring against your playbook and regulations." },
      { icon: BarChart3, title: "Revenue intelligence", desc: "Obligation tracking that protects margin and accelerates renewals." },
    ],
  },
];

function ServicesPage() {
  return (
    <>
      <Section
        eyebrow="Capabilities"
        title={<>Three pillars. One <span className="text-gradient-cyber">intelligence layer.</span></>}
        description="Each engagement is anchored to a measurable business outcome — not a model accuracy score."
      >
        <div className="grid md:grid-cols-3 gap-3">
          {pillars.map((p) => (
            <Link key={p.id} to={p.href} className="rounded-xl glass p-5 hover:bg-white/[0.06] transition-all flex items-center gap-3">
              <div className="h-9 w-9 rounded-md bg-gradient-cyber flex items-center justify-center text-primary-foreground">
                <p.icon size={16} />
              </div>
              <div>
                <div className="font-display text-sm font-semibold">{p.title}</div>
                <div className="text-xs text-muted-foreground">{p.tagline}</div>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {pillars.map((p, idx) => (
        <section key={p.id} id={p.id} className={`relative ${idx % 2 === 1 ? "bg-gradient-mesh" : ""}`}>
          <div className="mx-auto max-w-7xl px-6 py-24">
            <div className="grid lg:grid-cols-12 gap-10">
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  Pillar 0{idx + 1}
                </div>
                <div className="mt-6 h-14 w-14 rounded-xl bg-gradient-cyber flex items-center justify-center text-primary-foreground shadow-glow">
                  <p.icon size={24} />
                </div>
                <h2 className="mt-6 font-display text-3xl md:text-4xl font-semibold tracking-tight leading-[1.05]">
                  {p.title}
                </h2>
                <p className="mt-3 text-lg text-primary">{p.tagline}</p>
                <p className="mt-5 text-muted-foreground leading-relaxed">{p.blurb}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link to={p.href} className="inline-flex items-center gap-2 rounded-md bg-gradient-cyber px-5 py-3 text-sm font-medium text-primary-foreground shadow-glow">
                    Explore {p.title} <ArrowRight size={14} />
                  </Link>
                  <Link to="/contact" className="inline-flex items-center rounded-md glass px-5 py-3 text-sm hover:bg-white/[0.06]">
                    Discuss your use case
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
                {p.capabilities.map((c) => (
                  <div key={c.title} className="rounded-xl glass p-6 hover:bg-white/[0.06] transition-all">
                    <c.icon size={18} className="text-primary" />
                    <div className="mt-4 font-display text-base font-semibold">{c.title}</div>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      <Section
        eyebrow="Data Maturity Assessment"
        title={<>Where do you stand on the <span className="text-gradient-cyber">intelligence curve?</span></>}
        description="Four quick questions. A personalized maturity score and the next move for your stack."
      >
        <DataMaturityAssessment />
      </Section>
    </>
  );
}
