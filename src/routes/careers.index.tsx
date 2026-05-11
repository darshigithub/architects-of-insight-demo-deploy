import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin, Briefcase, Clock, Sparkles, Heart, Globe2 } from "lucide-react";
import { Section } from "@/components/section";
import { jobs } from "@/data/jobs";

export const Route = createFileRoute("/careers/")({
  head: () => ({
    meta: [
      { title: "Careers — Build the Future with AI & Data | Keva Systems" },
      { name: "description", content: "Join the Architects of Intelligence. Open roles in AI/ML, data engineering, product, and CLM consulting." },
      { property: "og:title", content: "Careers at Keva Systems" },
      { property: "og:description", content: "Remote-first. Senior teams. Real production AI." },
    ],
  }),
  component: CareersIndex,
});

function CareersIndex() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-gradient-mesh opacity-60" />
        <div className="absolute inset-0 grid-pattern opacity-[0.06]" />
        <div className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">
          <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" /> Careers
          </div>
          <h1 className="mt-6 font-display text-5xl md:text-7xl font-semibold tracking-tight leading-[1.02] max-w-4xl">
            Build the future with <span className="text-gradient-cyber">AI & Data.</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl leading-relaxed">
            We're a senior, remote-first team shipping production AI for the world's most ambitious enterprises. No SDR funnels, no junior cosplay — just deep work with people who care.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#open-roles" className="inline-flex items-center gap-2 rounded-md bg-gradient-cyber px-5 py-3 text-sm font-medium text-primary-foreground shadow-glow">
              See open roles <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* CULTURE */}
      <Section eyebrow="What it's like" title={<>The way we <span className="text-gradient-cyber">work.</span></>}>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { icon: Globe2, title: "Remote-first, async by default", desc: "Four time zones, deep-work culture, and meetings only when they earn their place." },
            { icon: Sparkles, title: "Senior teams, real ownership", desc: "Every engagement is led by a partner. No layers, no SDR funnels, no busywork." },
            { icon: Heart, title: "Compensation that matches the bar", desc: "Top-of-band salary, equity track, learning budget, and best-in-class hardware." },
          ].map((c) => (
            <div key={c.title} className="rounded-2xl glass p-7">
              <c.icon size={20} className="text-primary" />
              <div className="mt-4 font-display text-lg font-semibold">{c.title}</div>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* OPEN ROLES */}
      <section id="open-roles" className="bg-gradient-mesh border-y border-border">
        <Section eyebrow="Open roles" title={<>Find your <span className="text-gradient-cyber">next role.</span></>}>
          <div className="grid gap-3">
            {jobs.map((j) => (
              <Link
                key={j.id}
                to="/careers/$jobId"
                params={{ jobId: j.id }}
                className="group rounded-2xl glass p-6 hover:bg-white/[0.06] transition-all flex flex-col md:flex-row md:items-center gap-5"
              >
                <div className="flex-1">
                  <div className="text-xs uppercase tracking-wider text-primary">{j.team}</div>
                  <div className="mt-1 font-display text-xl font-semibold">{j.title}</div>
                  <p className="mt-2 text-sm text-muted-foreground">{j.short}</p>
                  <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5"><MapPin size={12} />{j.location}</span>
                    <span className="inline-flex items-center gap-1.5"><Briefcase size={12} />{j.type}</span>
                    <span className="inline-flex items-center gap-1.5"><Clock size={12} />{j.experience}</span>
                  </div>
                </div>
                <div className="inline-flex items-center gap-2 rounded-md glass px-4 py-2.5 text-sm font-medium group-hover:bg-gradient-cyber group-hover:text-primary-foreground transition-all">
                  View details <ArrowRight size={14} />
                </div>
              </Link>
            ))}
          </div>
        </Section>
      </section>
    </>
  );
}
