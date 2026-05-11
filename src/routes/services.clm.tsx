import { createFileRoute } from "@tanstack/react-router";
import { Workflow, Lock, BarChart3, FileSearch, ScrollText, Bell } from "lucide-react";
import { ServicePage, type ServicePageData } from "@/components/service-page";

export const Route = createFileRoute("/services/clm")({
  head: () => ({
    meta: [
      { title: "Contract Lifecycle Management — AI-Driven CLM | Keva Systems" },
      { name: "description", content: "AI-driven CLM that extracts clauses, tracks obligations, and accelerates revenue recognition." },
      { property: "og:title", content: "Contract Lifecycle Management — Keva Systems" },
      { property: "og:description", content: "Turn legal documents into structured revenue intelligence." },
    ],
  }),
  component: () => <ServicePage data={data} />,
});

const data: ServicePageData = {
  eyebrow: "Contract Lifecycle Management",
  title: <>Turn legal documents into <span className="text-gradient-cyber">revenue intelligence.</span></>,
  hero: {
    headline: "CLM",
    sub: "AI-driven contract intelligence that extracts clauses, tracks obligations, and surfaces risk — automating the bottleneck between deal closed and revenue recognized.",
    cta: "Request CLM Demo",
  },
  capabilities: [
    { icon: Workflow, title: "Automated workflows", desc: "Approval routing, redlines, and signature integrations end-to-end." },
    { icon: Lock, title: "Risk & compliance", desc: "Clause-level risk scoring against your playbook and regulations." },
    { icon: BarChart3, title: "Revenue intelligence", desc: "Obligation tracking that protects margin and accelerates renewals." },
    { icon: FileSearch, title: "Clause extraction", desc: "AI that reads MSAs, NDAs, and SOWs and structures every term." },
    { icon: ScrollText, title: "Playbook enforcement", desc: "Suggest fallbacks and flag deviations from approved language in real time." },
    { icon: Bell, title: "Obligation alerts", desc: "Automated reminders for renewals, milestones, and compliance deadlines." },
  ],
  problems: [
    { problem: "Contract approvals stuck in email chains for days", solution: "Automated routing with parallel approvers, redline tracking, and audit trails." },
    { problem: "Compliance risk hidden inside thousands of legacy contracts", solution: "Bulk AI extraction with clause-level risk scoring against your playbook." },
    { problem: "Missed renewals and unenforced obligations leaking revenue", solution: "Centralized obligation registry with proactive alerts and dashboards." },
  ],
  impact: [
    { metric: "60%", label: "Reduction in contract review time" },
    { metric: "90%", label: "Of obligations tracked automatically" },
    { metric: "$2.4M", label: "Average annual revenue recovered" },
  ],
  caseStudy: {
    before: "A global manufacturer's legal team took an average of 5 days to approve standard MSAs and renewal opportunities slipped through the cracks.",
    after: "An AI-driven CLM platform reduced approval to 6 hours and recovered $2.4M in missed renewals in the first year.",
  },
  process: [
    { title: "Discover", desc: "We audit your contract estate, current workflow, and risk exposure." },
    { title: "Design", desc: "We codify your playbook into AI rules and design the approval workflow." },
    { title: "Deploy", desc: "We migrate legacy contracts, integrate with CRM and ERP, and train your team." },
  ],
  faqs: [
    { q: "Do we need to replace our existing CLM?", a: "Not necessarily. We layer intelligence on top of Ironclad, DocuSign CLM, Agiloft, or build standalone — whatever serves the outcome best." },
    { q: "How accurate is the clause extraction?", a: "95%+ on standard clauses out of the box. We tune to your playbook over the first weeks for near-perfect accuracy on critical terms." },
    { q: "Can it handle non-English contracts?", a: "Yes — 40+ languages with localized risk playbooks." },
    { q: "What about data privacy?", a: "Deployed in your tenancy, SOC 2 Type II controls, and contracts never leave your perimeter unless you choose otherwise." },
  ],
};
