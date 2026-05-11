import { createFileRoute, Link, notFound, useRouter } from "@tanstack/react-router";
import { ArrowLeft, MapPin, Briefcase, Clock, CheckCircle2 } from "lucide-react";
import { Section } from "@/components/section";
import { jobs } from "@/data/jobs";
import { ResumeUploadForm } from "@/components/resume-upload-form";

export const Route = createFileRoute("/careers/$jobId")({
  loader: ({ params }) => {
    const job = jobs.find((j) => j.id === params.jobId);
    if (!job) throw notFound();
    return { job };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.job.title} — Careers | Keva Systems` : "Careers | Keva Systems" },
      { name: "description", content: loaderData?.job.short ?? "Open role at Keva Systems." },
    ],
  }),
  errorComponent: ({ error, reset }) => {
    const router = useRouter();
    return (
      <Section title="Something went wrong">
        <p className="text-muted-foreground">{error.message}</p>
        <button className="mt-4 rounded-md glass px-4 py-2" onClick={() => { router.invalidate(); reset(); }}>Retry</button>
      </Section>
    );
  },
  notFoundComponent: () => (
    <Section title="Role not found" description="That position may have been filled. Check our open roles.">
      <Link to="/careers" className="inline-flex items-center gap-2 rounded-md bg-gradient-cyber px-5 py-3 text-sm font-medium text-primary-foreground">
        Back to careers
      </Link>
    </Section>
  ),
  component: JobDetail,
});

function JobDetail() {
  const { job } = Route.useLoaderData();

  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-gradient-mesh opacity-60" />
        <div className="relative mx-auto max-w-5xl px-6 py-20">
          <Link to="/careers" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft size={14} /> All roles
          </Link>
          <div className="mt-6 text-xs uppercase tracking-wider text-primary">{job.team}</div>
          <h1 className="mt-2 font-display text-4xl md:text-5xl font-semibold tracking-tight leading-[1.05]">{job.title}</h1>
          <div className="mt-5 flex flex-wrap gap-4 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5"><MapPin size={14} />{job.location}</span>
            <span className="inline-flex items-center gap-1.5"><Briefcase size={14} />{job.type}</span>
            <span className="inline-flex items-center gap-1.5"><Clock size={14} />{job.experience}</span>
          </div>
          <p className="mt-6 text-lg text-muted-foreground max-w-3xl leading-relaxed">{job.short}</p>
          <a href="#apply" className="mt-8 inline-flex items-center rounded-md bg-gradient-cyber px-5 py-3 text-sm font-medium text-primary-foreground shadow-glow">
            Apply now
          </a>
        </div>
      </section>

      <Section>
        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-10">
            <Block title="Responsibilities" items={job.responsibilities} />
            <Block title="Skills" items={job.skills} />
            <Block title="Qualifications" items={job.qualifications} />
            <Block title="Technologies you'll use" items={job.technologies} />
            <Block title="Benefits" items={job.benefits} />
          </div>
          <aside className="lg:col-span-1">
            <div className="sticky top-24 rounded-2xl glass-strong p-7 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-cyber opacity-[0.08]" />
              <div className="relative">
                <div className="text-xs uppercase tracking-wider text-muted-foreground">At a glance</div>
                <dl className="mt-4 space-y-3 text-sm">
                  <Row label="Team" value={job.team} />
                  <Row label="Location" value={job.location} />
                  <Row label="Type" value={job.type} />
                  <Row label="Experience" value={job.experience} />
                </dl>
                <a href="#apply" className="mt-6 w-full inline-flex items-center justify-center rounded-md bg-gradient-cyber px-5 py-3 text-sm font-medium text-primary-foreground shadow-glow">
                  Apply now
                </a>
              </div>
            </div>
          </aside>
        </div>
      </Section>

      <section id="apply" className="bg-gradient-mesh border-t border-border">
        <Section eyebrow="Apply" title={<>Send us your <span className="text-gradient-cyber">resume.</span></>}>
          <ResumeUploadForm defaultPosition={job.title} />
        </Section>
      </section>
    </>
  );
}

function Block({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h2 className="font-display text-xl font-semibold">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {items.map((it) => (
          <li key={it} className="flex gap-3 text-sm text-foreground/90">
            <CheckCircle2 size={16} className="text-primary shrink-0 mt-0.5" />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-foreground text-right">{value}</dd>
    </div>
  );
}
