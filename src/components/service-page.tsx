import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, ChevronDown, type LucideIcon } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Section } from "@/components/section";

export type ServicePageData = {
  eyebrow: string;
  title: ReactNode;
  hero: { headline: string; sub: string; cta: string };
  problems: { problem: string; solution: string }[];
  impact: { metric: string; label: string }[];
  caseStudy: { before: string; after: string };
  process: { title: string; desc: string }[];
  faqs: { q: string; a: string }[];
  capabilities: { icon: LucideIcon; title: string; desc: string }[];
};

export function ServicePage({ data }: { data: ServicePageData }) {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-gradient-mesh opacity-60" />
        <div className="absolute inset-0 grid-pattern opacity-[0.06]" />
        <div className="relative mx-auto max-w-7xl px-6 py-24 md:py-32 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs uppercase tracking-[0.18em] text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              {data.eyebrow}
            </div>
            <h1 className="mt-6 font-display text-4xl md:text-6xl font-semibold tracking-tight leading-[1.02]">
              {data.title}
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl">{data.hero.sub}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-md bg-gradient-cyber px-5 py-3 text-sm font-medium text-primary-foreground shadow-glow hover:shadow-glow-lg transition-all">
                {data.hero.cta} <ArrowRight size={14} />
              </Link>
              <a href="#impact" className="inline-flex items-center rounded-md glass px-5 py-3 text-sm font-medium hover:bg-white/[0.06] transition-all">
                See business impact
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl glass-strong p-2 shadow-glow">
              <div className="aspect-[4/3] rounded-xl bg-gradient-cyber/20 grid-pattern relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-transparent to-accent/20" />
                <div className="absolute inset-6 rounded-lg glass flex items-center justify-center">
                  <div className="text-center">
                    <div className="font-display text-5xl font-bold text-gradient-cyber animate-pulse-glow">{data.hero.headline}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <Section eyebrow="Capabilities" title={<>What we <span className="text-gradient-cyber">build</span></>}>
        <div className="grid md:grid-cols-3 gap-4">
          {data.capabilities.map((c) => (
            <div key={c.title} className="rounded-xl glass p-6 hover:bg-white/[0.06] transition-all">
              <c.icon size={20} className="text-primary" />
              <div className="mt-4 font-display text-base font-semibold">{c.title}</div>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* PROBLEMS / SOLUTIONS */}
      <section className="bg-gradient-mesh border-y border-border">
        <Section eyebrow="Challenges We Solve" title={<>From friction to <span className="text-gradient-cyber">flow.</span></>}>
          <div className="space-y-4">
            {data.problems.map((p, i) => (
              <div key={i} className="grid md:grid-cols-2 gap-4 rounded-2xl glass p-6">
                <div className="flex gap-3">
                  <div className="h-9 w-9 shrink-0 rounded-md bg-destructive/15 text-destructive flex items-center justify-center text-sm font-semibold">!</div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-muted-foreground">Problem</div>
                    <div className="mt-1 text-foreground">{p.problem}</div>
                  </div>
                </div>
                <div className="flex gap-3 md:border-l md:border-border md:pl-6">
                  <CheckCircle2 size={18} className="text-primary shrink-0 mt-1" />
                  <div>
                    <div className="text-xs uppercase tracking-wider text-primary">Keva Solution</div>
                    <div className="mt-1 text-foreground">{p.solution}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Section>
      </section>

      {/* IMPACT */}
      <Section eyebrow="Business Impact" title={<>Measured in <span className="text-gradient-cyber">outcomes.</span></>}>
        <div id="impact" className="grid sm:grid-cols-3 gap-4">
          {data.impact.map((m) => (
            <div key={m.label} className="rounded-2xl glass-strong p-7 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-cyber opacity-[0.06]" />
              <div className="relative">
                <div className="font-display text-5xl font-semibold text-gradient-cyber">{m.metric}</div>
                <div className="mt-3 text-sm text-muted-foreground">{m.label}</div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* CASE STUDY */}
      <section className="bg-gradient-mesh border-y border-border">
        <Section eyebrow="Mini Case Study" title={<>Before. <span className="text-gradient-cyber">After.</span></>}>
          <div className="grid md:grid-cols-2 gap-5">
            <div className="rounded-2xl glass p-8">
              <div className="text-xs uppercase tracking-wider text-muted-foreground">Before</div>
              <p className="mt-3 text-lg text-foreground/80 leading-relaxed">{data.caseStudy.before}</p>
            </div>
            <div className="rounded-2xl glass-strong p-8 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-cyber opacity-[0.08]" />
              <div className="relative">
                <div className="text-xs uppercase tracking-wider text-primary">After</div>
                <p className="mt-3 text-lg text-foreground leading-relaxed">{data.caseStudy.after}</p>
              </div>
            </div>
          </div>
        </Section>
      </section>

      {/* PROCESS */}
      <Section eyebrow="The Keva Methodology" title={<>How we <span className="text-gradient-cyber">work.</span></>}>
        <div className="grid md:grid-cols-3 gap-4">
          {data.process.map((s, i) => (
            <div key={s.title} className="rounded-2xl glass p-7 relative">
              <div className="font-mono text-xs text-muted-foreground">0{i + 1}</div>
              <div className="mt-3 font-display text-xl font-semibold">{s.title}</div>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <section className="bg-gradient-mesh border-y border-border">
        <Section eyebrow="FAQ" title="Questions, answered.">
          <div className="space-y-3 max-w-3xl">
            {data.faqs.map((f, i) => (
              <FaqItem key={i} q={f.q} a={f.a} />
            ))}
          </div>
        </Section>
      </section>

      {/* CTA */}
      <Section>
        <div className="rounded-3xl glass-strong p-10 md:p-14 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-cyber opacity-[0.1]" />
          <div className="relative">
            <h3 className="font-display text-3xl md:text-4xl font-semibold tracking-tight">
              Ready to architect your <span className="text-gradient-cyber">intelligence layer?</span>
            </h3>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">A senior partner will respond within one business day.</p>
            <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-md bg-gradient-cyber px-6 py-3.5 text-sm font-medium text-primary-foreground shadow-glow hover:shadow-glow-lg transition-all">
              {data.hero.cta} <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-xl glass overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
        <span className="font-medium text-foreground">{q}</span>
        <ChevronDown size={18} className={`text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="px-6 pb-5 text-sm text-muted-foreground leading-relaxed">{a}</div>}
    </div>
  );
}
