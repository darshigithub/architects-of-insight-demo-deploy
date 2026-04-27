import { createFileRoute, Link } from "@tanstack/react-router";
import { Compass, Telescope, Hammer, Rocket, ArrowRight } from "lucide-react";
import { Section } from "@/components/section";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — The Architects of Intelligence | Keva Systems" },
      { name: "description", content: "Keva Systems is a high-tech consultancy bridging cutting-edge AI with the business outcomes enterprises actually pay for." },
      { property: "og:title", content: "About Keva Systems" },
      { property: "og:description", content: "Engineers, scientists, and operators building the intelligence layer of the modern enterprise." },
    ],
  }),
  component: AboutPage,
});

const principles = [
  { icon: Compass, title: "Outcome over algorithm", desc: "Every engagement opens with a P&L hypothesis. The model is just the means." },
  { icon: Telescope, title: "Engineering rigor", desc: "Production observability, governance, and testing — from day one, not retrofitted." },
  { icon: Hammer, title: "Build, then transfer", desc: "We hand you systems your team owns. No vendor lock-in. No mystery boxes." },
  { icon: Rocket, title: "Velocity with discipline", desc: "Weeks-to-value cycles inside an architecture that scales to billions of events." },
];

const methodology = [
  { step: "01", title: "Discover", desc: "Workshops to map your data estate, business outcomes, and constraints. Output: an opportunity map ranked by ROI and feasibility." },
  { step: "02", title: "Architect", desc: "A blueprint that bridges algorithms with revenue impact. Output: reference architecture, governance plan, and success metrics." },
  { step: "03", title: "Build", desc: "Production-grade AI, pipelines, and CLM workflows shipped in weeks, not quarters. Output: live systems with observability." },
  { step: "04", title: "Scale", desc: "Continuous tuning, retraining, and capability expansion. Output: a self-sustaining intelligence practice inside your org." },
];

function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="absolute inset-0 grid-pattern opacity-40" />
        <div className="relative mx-auto max-w-5xl px-6 pt-28 pb-24 text-center">
          <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs uppercase tracking-[0.2em] text-silver mb-6">
            About Keva Systems
          </div>
          <h1 className="font-display text-5xl md:text-7xl font-semibold tracking-tight leading-[0.98]">
            We architect the <span className="text-gradient-cyber">intelligence layer</span> of the modern enterprise.
          </h1>
          <p className="mt-7 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Keva Systems is a senior team of AI engineers, data architects, and former enterprise operators.
            We exist to close the gap between what's technically possible and what's measurably valuable.
          </p>
        </div>
      </section>

      <Section eyebrow="Principles" title={<>How we <span className="text-gradient-cyber">operate.</span></>}>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {principles.map((p) => (
            <div key={p.title} className="rounded-2xl glass p-7 hover:bg-white/[0.06] transition-all">
              <p.icon size={22} className="text-primary" />
              <div className="mt-5 font-display text-base font-semibold">{p.title}</div>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <section className="bg-gradient-mesh relative">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <Section
          eyebrow="The Keva Methodology"
          title={<>A repeatable path from <span className="text-gradient-cyber">signal to scale.</span></>}
          description="Four phases. Predictable timelines. Measurable wins at every gate."
        >
          <div className="grid gap-5 md:grid-cols-2">
            {methodology.map((m) => (
              <div key={m.step} className="rounded-2xl glass p-8">
                <div className="flex items-baseline gap-4">
                  <div className="font-mono text-xs text-primary tracking-widest">{m.step}</div>
                  <div className="font-display text-xl font-semibold">{m.title}</div>
                </div>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </Section>
      </section>

      <Section eyebrow="Trust" title="Certifications & posture." align="center">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
          {["SOC 2 Type II", "ISO 27001", "HIPAA Ready", "GDPR Aligned"].map((c) => (
            <div key={c} className="rounded-xl glass px-4 py-6 text-center">
              <div className="font-display text-sm font-semibold">{c}</div>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="rounded-3xl glass-strong p-10 md:p-14 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-cyber opacity-[0.08]" />
          <div className="relative">
            <h2 className="font-display text-3xl md:text-4xl font-semibold">Let's architect what's next.</h2>
            <Link to="/contact" className="mt-7 inline-flex items-center gap-2 rounded-md bg-gradient-cyber px-7 py-3.5 text-sm font-medium text-primary-foreground shadow-glow">
              Start the conversation <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
