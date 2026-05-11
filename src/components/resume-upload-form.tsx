import { useState } from "react";
import { Upload, CheckCircle2, FileText, X } from "lucide-react";

const ACCEPTED = [".pdf", ".doc", ".docx"];

export function ResumeUploadForm({ defaultPosition = "" }: { defaultPosition?: string }) {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  function handleFile(f: File | null) {
    if (!f) return;
    const ext = "." + f.name.split(".").pop()?.toLowerCase();
    if (!ACCEPTED.includes(ext)) {
      setError("Please upload a PDF, DOC, or DOCX file.");
      return;
    }
    if (f.size > 10 * 1024 * 1024) {
      setError("File must be under 10 MB.");
      return;
    }
    setError(null);
    setFile(f);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl glass-strong p-10 text-center max-w-2xl mx-auto relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-cyber opacity-[0.08]" />
        <div className="relative">
          <div className="mx-auto h-14 w-14 rounded-full bg-gradient-cyber flex items-center justify-center text-primary-foreground shadow-glow">
            <CheckCircle2 size={26} />
          </div>
          <h3 className="mt-6 font-display text-2xl font-semibold">Application received.</h3>
          <p className="mt-2 text-muted-foreground">Thanks for applying. Our team will review your profile and reach out within a week.</p>
        </div>
      </div>
    );
  }

  return (
    <form
      className="max-w-3xl mx-auto rounded-2xl glass p-8 md:p-10 space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        if (!file) {
          setError("Please attach a resume before submitting.");
          return;
        }
        setSubmitted(true);
      }}
    >
      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="Full name" placeholder="Jane Doe" required />
        <Field label="Email" type="email" placeholder="jane@email.com" required />
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="Phone number" type="tel" placeholder="+1 555 014 3320" required />
        <Field label="Years of experience" placeholder="5" required />
      </div>
      <Field label="Position applying for" defaultValue={defaultPosition} placeholder="e.g. AI / ML Engineer" required />

      <div>
        <label className="text-xs uppercase tracking-wider text-muted-foreground">Resume (PDF, DOC, DOCX · max 10 MB)</label>
        <label className="mt-2 flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-border bg-white/[0.02] px-6 py-10 cursor-pointer hover:bg-white/[0.04] transition-colors">
          <Upload size={22} className="text-primary" />
          <div className="text-sm text-muted-foreground text-center">
            <span className="text-foreground font-medium">Click to upload</span> or drag and drop
          </div>
          <input
            type="file"
            accept={ACCEPTED.join(",")}
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
          />
        </label>
        {file && (
          <div className="mt-3 flex items-center justify-between gap-3 rounded-md glass px-4 py-3 text-sm">
            <div className="flex items-center gap-2 min-w-0">
              <FileText size={16} className="text-primary shrink-0" />
              <span className="truncate">{file.name}</span>
              <span className="text-muted-foreground shrink-0">({(file.size / 1024).toFixed(0)} KB)</span>
            </div>
            <button type="button" onClick={() => setFile(null)} className="text-muted-foreground hover:text-foreground" aria-label="Remove">
              <X size={16} />
            </button>
          </div>
        )}
        {error && <p className="mt-2 text-sm text-destructive">{error}</p>}
      </div>

      <button type="submit" className="w-full inline-flex items-center justify-center rounded-md bg-gradient-cyber px-5 py-3.5 text-sm font-medium text-primary-foreground shadow-glow hover:shadow-glow-lg transition-all">
        Submit application
      </button>
    </form>
  );
}

function Field({ label, type = "text", placeholder, defaultValue, required }: { label: string; type?: string; placeholder?: string; defaultValue?: string; required?: boolean }) {
  return (
    <div>
      <label className="text-xs uppercase tracking-wider text-muted-foreground">{label}{required && " *"}</label>
      <input
        type={type}
        defaultValue={defaultValue}
        placeholder={placeholder}
        required={required}
        maxLength={200}
        className="mt-2 w-full rounded-md glass px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
      />
    </div>
  );
}
