import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/industries", label: "Industries" },
  { to: "/insights", label: "Insights" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 glass-strong">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="relative h-8 w-8">
            <div className="absolute inset-0 rounded-md bg-gradient-cyber opacity-90 group-hover:animate-pulse-glow transition-all" />
            <div className="absolute inset-[3px] rounded-[5px] bg-background flex items-center justify-center">
              <span className="font-display text-sm font-bold text-gradient-cyber">K</span>
            </div>
          </div>
          <div className="leading-none">
            <div className="font-display text-base font-semibold tracking-tight">Keva Systems</div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Architects of Intelligence</div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-md"
              activeProps={{ className: "px-3 py-2 text-sm text-foreground rounded-md bg-white/5" }}
              activeOptions={{ exact: l.to === "/" }}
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
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="py-2 text-sm text-muted-foreground"
              activeProps={{ className: "py-2 text-sm text-foreground" }}
            >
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
