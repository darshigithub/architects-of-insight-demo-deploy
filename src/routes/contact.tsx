import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import emailjs from "@emailjs/browser";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
} from "lucide-react";

import { Section } from "@/components/section";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Book a Strategy Call | Keva Systems" },
      {
        name: "description",
        content:
          "30-minute discovery call. We'll map a path from your messiest data to your highest-value outcome.",
      },
      {
        property: "og:title",
        content: "Contact Keva Systems",
      },
      {
        property: "og:description",
        content:
          "Schedule a strategy call with the Architects of Intelligence.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    company: "",
    role: "",
    pillar: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const adminTemplateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const autoReplyTemplateId =
        import.meta.env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      // DEBUG CHECK (VERY IMPORTANT)
      if (!formData.email || !formData.fullName) {
        alert("Name and Email are required");
        return;
      }


      //  ADMIN EMAIL

      await emailjs.send(
        serviceId,
        adminTemplateId,
        {
          from_name: formData.fullName,
          from_email: formData.email,
          company: formData.company,
          role: formData.role,
          service: formData.pillar,
          message: formData.message,
        },
        publicKey
      );


      // AUTO REPLY EMAIL (FIXED SAFE VERSION)

      await emailjs.send(
        serviceId,
        autoReplyTemplateId,
        {
          to_name: formData.fullName || "there",
          from_email: formData.email,
        },
        publicKey
      );

      setSubmitted(true);

      setFormData({
        fullName: "",
        email: "",
        company: "",
        role: "",
        pillar: "",
        message: "",
      });
    } catch (error: any) {
      console.error("EMAIL ERROR FULL DEBUG:", error);


      console.log("Payload sent to EmailJS:");
      console.log({
        to_name: formData.fullName,
        from_email: formData.email,
      });

      alert("Email failed. Check EmailJS template variables.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Section
      eyebrow="Contact"
      title={
        <>
          Let's architect your{" "}
          <span className="text-gradient-cyber">
            intelligence layer.
          </span>
        </>
      }
      description="Tell us a little about your goals. A senior partner will respond within one business day — not a salesperson."
    >
      <div className="grid lg:grid-cols-5 gap-8">
        {/* LEFT FORM */}
        <div className="lg:col-span-3 rounded-2xl glass p-8 md:p-10">
          {submitted ? (
            <div className="text-center py-12">
              <div className="mx-auto h-14 w-14 rounded-full bg-gradient-cyber flex items-center justify-center text-primary-foreground shadow-glow">
                <CheckCircle2 size={26} />
              </div>

              <h3 className="mt-6 font-display text-2xl font-semibold">
                Signal received.
              </h3>

              <p className="mt-2 text-muted-foreground">
                A partner will reach out within one business day.
              </p>
            </div>
          ) : (
            <form
              className="space-y-5"
              onSubmit={handleSubmit}
            >
              {/* NAME + EMAIL */}
              <div className="grid sm:grid-cols-2 gap-5">
                <Field
                  label="Full name"
                  name="fullName"
                  placeholder="Jane Doe"
                  value={formData.fullName}
                  onChange={handleChange}
                />

                <Field
                  label="Work email"
                  type="email"
                  name="email"
                  placeholder="jane@company.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              {/* COMPANY + ROLE */}
              <div className="grid sm:grid-cols-2 gap-5">
                <Field
                  label="Company"
                  name="company"
                  placeholder="Acme Corp"
                  value={formData.company}
                  onChange={handleChange}
                />

                <Field
                  label="Role"
                  name="role"
                  placeholder="VP, Data"
                  value={formData.role}
                  onChange={handleChange}
                />
              </div>

              {/* SERVICE */}
              <div>
                <label className="text-xs uppercase tracking-wider text-muted-foreground">
                  Area of interest
                </label>

                <div className="mt-2 grid grid-cols-3 gap-2">
                  {["AI / ML", "Data Eng.", "CLM"].map((p) => (
                    <label
                      key={p}
                      className="rounded-md glass px-3 py-2.5 text-sm text-center cursor-pointer hover:bg-white/10 has-[:checked]:bg-gradient-cyber has-[:checked]:text-primary-foreground transition-all"
                    >
                      <input
                        type="radio"
                        name="pillar"
                        value={p}
                        className="hidden"
                        onChange={handleChange}
                      />

                      {p}
                    </label>
                  ))}
                </div>
              </div>

              {/* MESSAGE */}
              <div>
                <label className="text-xs uppercase tracking-wider text-muted-foreground">
                  What outcome are you targeting?
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="e.g. cut contract review time by 70%, build a real-time fraud signal, deploy a customer support copilot..."
                  className="mt-2 w-full rounded-md glass px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                />
              </div>

              {/* BUTTON */}
              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-gradient-cyber px-5 py-3.5 text-sm font-medium text-primary-foreground shadow-glow hover:shadow-glow-lg transition-all disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send message"}

                <Send size={14} />
              </button>
            </form>
          )}
        </div>

        {/* RIGHT SIDE */}
        <div className="lg:col-span-2 space-y-4">
          <InfoCard
            icon={Mail}
            label="Email"
            value="hello@kevasystems.com"
          />

          <InfoCard
            icon={Phone}
            label="Phone"
            value="+1 (555) 014-3320"
          />

          <InfoCard
            icon={MapPin}
            label="HQ"
            value="Wilmington, DE · Remote-first team across 4 time zones"
          />

          <div className="rounded-2xl glass-strong p-7 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-cyber opacity-[0.1]" />

            <div className="relative">
              <div className="text-xs uppercase tracking-wider text-muted-foreground">
                Response time
              </div>

              <div className="mt-2 font-display text-3xl font-semibold text-gradient-cyber">
                &lt; 1 business day
              </div>

              <p className="mt-3 text-sm text-muted-foreground">
                Every inquiry routes to a senior partner.
                No SDR funnels.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* FIELD COMPONENT */

function Field({
  label,
  type = "text",
  placeholder,
  name,
  value,
  onChange,
}: {
  label: string;
  type?: string;
  placeholder?: string;
  name: string;
  value: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement>
  ) => void;
}) {
  return (
    <div>
      <label className="text-xs uppercase tracking-wider text-muted-foreground">
        {label}
      </label>

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="mt-2 w-full rounded-md glass px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
      />
    </div>
  );
}

/* INFO CARD */

function InfoCard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{
    size?: number;
    className?: string;
  }>;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl glass p-6 flex items-start gap-4">
      <div className="h-10 w-10 rounded-lg bg-gradient-cyber flex items-center justify-center text-primary-foreground shrink-0">
        <Icon size={18} />
      </div>

      <div>
        <div className="text-xs uppercase tracking-wider text-muted-foreground">
          {label}
        </div>

        <div className="mt-1 text-sm text-foreground">
          {value}
        </div>
      </div>
    </div>
  );
}