import { type ReactNode } from "react";

export function Section({
  eyebrow,
  title,
  description,
  children,
  className = "",
  align = "left",
}: {
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <section className={`mx-auto max-w-7xl px-6 py-24 ${className}`}>
      {(eyebrow || title || description) && (
        <div className={`max-w-3xl mb-14 ${align === "center" ? "mx-auto text-center" : ""}`}>
          {eyebrow && (
            <div className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs uppercase tracking-[0.18em] text-muted-foreground mb-5">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              {eyebrow}
            </div>
          )}
          {title && (
            <h2 className="font-display text-3xl md:text-5xl font-semibold tracking-tight leading-[1.05]">
              {title}
            </h2>
          )}
          {description && (
            <p className="mt-5 text-base md:text-lg text-muted-foreground leading-relaxed">
              {description}
            </p>
          )}
        </div>
      )}
      {children}
    </section>
  );
}
