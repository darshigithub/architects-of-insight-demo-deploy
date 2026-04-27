import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t border-border mt-32">
      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-md bg-gradient-cyber" />
            <div>
              <div className="font-display text-base font-semibold">Keva Systems LLC</div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Architects of Intelligence</div>
            </div>
          </div>
          <p className="mt-4 max-w-md text-sm text-muted-foreground leading-relaxed">
            We turn unstructured enterprise data into measurable revenue using
            proprietary AI, scalable data engineering, and contract intelligence.
          </p>
        </div>

        <div>
          <div className="text-xs uppercase tracking-wider text-muted-foreground mb-4">Explore</div>
          <ul className="space-y-2 text-sm">
            <li><Link to="/services" className="hover:text-primary transition-colors">Services</Link></li>
            <li><Link to="/industries" className="hover:text-primary transition-colors">Industries</Link></li>
            <li><Link to="/insights" className="hover:text-primary transition-colors">AI Insights</Link></li>
            <li><Link to="/about" className="hover:text-primary transition-colors">About</Link></li>
          </ul>
        </div>

        <div>
          <div className="text-xs uppercase tracking-wider text-muted-foreground mb-4">Contact</div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>hello@kevasystems.com</li>
            <li>+1 (555) 014-3320</li>
            <li>Wilmington, DE · Remote-first</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} Keva Systems LLC. All rights reserved.</div>
          <div className="flex gap-5">
            <span>SOC 2 Type II</span>
            <span>ISO 27001</span>
            <span>HIPAA Ready</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
