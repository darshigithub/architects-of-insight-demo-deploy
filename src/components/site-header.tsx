import { Link, useLocation } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, ChevronDown, Brain, Database, FileText } from "lucide-react";
import logo from "@/assets/keva-logo.png"; 

const services = [
  { to: "/services/ai-ml", label: "AI / ML Solutions", icon: Brain, desc: "Generative AI & predictive models" },
  { to: "/services/data-engineering", label: "Data Engineering", icon: Database, desc: "Pipelines, lakehouse, streaming" },
  { to: "/services/clm", label: "Contract Lifecycle Mgmt", icon: FileText, desc: "AI-driven contract intelligence" },
] as const;

const links = [
  { to: "/", label: "Home" },
  { to: "/industries", label: "Industries" },
  { to: "/insights", label: "Insights" },
  { to: "/careers", label: "Careers" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [svcOpen, setSvcOpen] = useState(false);
  const location = useLocation();
  const servicesActive = location.pathname.startsWith("/services");

  return (
    <header className="sticky top-0 z-50 glass-strong">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center shrink-0 group">
          <div className="relative">

            {/* glow effect */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500/30 to-purple-500/30 blur-xl opacity-0 group-hover:opacity-100 transition-all duration-300" />

            {/* wider cylindrical logo */}
            <div className="relative overflow-hidden rounded-full border border-white/10 shadow-xl bg-background px-2 py-1">

              <img
                src={logo}
                alt="Keva Systems"
                className="
          h-11
          w-72
          object-cover
          rounded-full 
          transition-all
          duration-300
          group-hover:scale-105
        "
              />
            </div>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          <Link
            to="/"
            className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-md"
            activeProps={{ className: "px-3 py-2 text-sm text-foreground rounded-md bg-white/5" }}
            activeOptions={{ exact: true }}
          >
            Home
          </Link>

          {/* Services dropdown */}
          <div className="relative" onMouseEnter={() => setSvcOpen(true)} onMouseLeave={() => setSvcOpen(false)}>
            <Link
              to="/services"
              className={`inline-flex items-center gap-1 px-3 py-2 text-sm rounded-md transition-colors ${servicesActive ? "text-foreground bg-white/5" : "text-muted-foreground hover:text-foreground"}`}
            >
              Services <ChevronDown size={14} className={`transition-transform ${svcOpen ? "rotate-180" : ""}`} />
            </Link>
            {svcOpen && (
              <div className="absolute left-0 top-full pt-2 w-80">
                <div className="rounded-xl glass-strong border border-border p-2 shadow-glow">
                  {services.map((s) => (
                    <Link
                      key={s.to}
                      to={s.to}
                      className="flex items-start gap-3 rounded-lg px-3 py-3 hover:bg-white/[0.06] transition-colors"
                      activeProps={{ className: "flex items-start gap-3 rounded-lg px-3 py-3 bg-white/[0.06]" }}
                    >
                      <div className="h-9 w-9 shrink-0 rounded-md bg-gradient-cyber flex items-center justify-center text-primary-foreground">
                        <s.icon size={16} />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-foreground">{s.label}</div>
                        <div className="text-xs text-muted-foreground">{s.desc}</div>
                      </div>
                    </Link>
                  ))}
                  <Link to="/services" className="block mt-1 px-3 py-2 text-xs text-primary hover:underline">
                    View all services →
                  </Link>
                </div>
              </div>
            )}
          </div>

          {links.slice(1).map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-md"
              activeProps={{ className: "px-3 py-2 text-sm text-foreground rounded-md bg-white/5" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <Link
          to="/contact"
          className="hidden md:inline-flex items-center rounded-md bg-gradient-cyber px-4 py-2 text-sm font-medium text-primary-foreground shadow-glow hover:shadow-glow-lg transition-all"
        >
          Book Strategy Call
        </Link>

        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-border px-6 py-4 flex flex-col gap-1 glass-strong">
          <Link to="/" onClick={() => setOpen(false)} className="py-2 text-sm text-muted-foreground" activeProps={{ className: "py-2 text-sm text-foreground" }} activeOptions={{ exact: true }}>Home</Link>
          <Link to="/services" onClick={() => setOpen(false)} className="py-2 text-sm text-muted-foreground" activeProps={{ className: "py-2 text-sm text-foreground" }}>Services</Link>
          {services.map((s) => (
            <Link key={s.to} to={s.to} onClick={() => setOpen(false)} className="pl-4 py-2 text-xs text-muted-foreground" activeProps={{ className: "pl-4 py-2 text-xs text-foreground" }}>
              → {s.label}
            </Link>
          ))}
          {links.slice(1).map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="py-2 text-sm text-muted-foreground" activeProps={{ className: "py-2 text-sm text-foreground" }}>
              {l.label}
            </Link>
          ))}
          <Link to="/contact" onClick={() => setOpen(false)} className="mt-2 inline-flex justify-center rounded-md bg-gradient-cyber px-4 py-2 text-sm font-medium text-primary-foreground">
            Book Strategy Call
          </Link>
        </div>
      )}
    </header>
  );
}
