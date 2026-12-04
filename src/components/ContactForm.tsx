"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { LinkedInIcon } from "@/components/Icons";
import { portfolioData } from "@/data/portfolio";
import { AnimatedButton } from "@/components/AnimatedButton";
import { RevealAnimation } from "@/components/RevealAnimation";

interface FormState {
  fullName: string;
  email: string;
  company: string;
  subject: string;
  message: string;
  // Honeypot field to catch automated bots
  website: string;
}

interface FieldErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactForm() {
  const [form, setForm] = useState<FormState>({
    fullName: "",
    email: "",
    company: "",
    subject: "",
    message: "",
    website: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error" | "unconfigured"
  >("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = "Please enter your full name (at least 2 characters).";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = "Please provide a brief subject (at least 3 characters).";
    }
    if (!form.message.trim() || form.message.trim().length < 15) {
      next.message = "Please enter a message (at least 15 characters).";
    }
    return next;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2600);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus("submitting");
    setServerMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();

      if (response.ok && data.delivered) {
        setStatus("success");
        setServerMessage(
          data.message || "Your message has been delivered successfully."
        );
        setForm({
          fullName: "",
          email: "",
          company: "",
          subject: "",
          message: "",
          website: "",
        });
        return;
      }

      if (response.status === 503 && data.configured === false) {
        setStatus("unconfigured");
        setServerMessage(
          data.message ||
            "Direct email service credentials are not yet configured on this server."
        );
        return;
      }

      setStatus("error");
      setServerMessage(
        data.message || "Unable to send your message. Please try emailing directly."
      );
    } catch {
      setStatus("error");
      setServerMessage(
        "A network error occurred while sending your message. Please email directly instead."
      );
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      form.subject.trim() || "Portfolio Inquiry"
    );
    const body = encodeURIComponent(
      [
        form.message.trim(),
        "",
        form.fullName ? `From: ${form.fullName}` : "",
        form.company ? `Company: ${form.company}` : "",
      ]
        .filter(Boolean)
        .join("\n")
    );
    return `mailto:${portfolioData.contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[#0B2B23] bg-[#123D32] py-16 sm:py-20 md:py-[128px] text-white"
    >
      {/* Subtle architectural dark-green backdrop layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(184,155,104,0.14),transparent_55%)]"
      />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left CTA & Direct Details */}
          <div className="lg:col-span-5 space-y-8">
            <RevealAnimation y={20}>
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2.5 text-eyebrow-fluid font-semibold uppercase text-[#B89B68]">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#B89B68]"
                    aria-hidden="true"
                  />
                  <span>{portfolioData.contactSection.eyebrow}</span>
                </div>

                <h2 className="font-heading text-section-fluid font-semibold text-white">
                  {portfolioData.contactSection.headingLine1}
                  <br />
                  <span className="text-[#B9D2C0]">
                    {portfolioData.contactSection.headingLine2}
                  </span>
                </h2>

                <p className="text-body-fluid text-[#B9D2C0] text-pretty">
                  {portfolioData.contactSection.supportingText}
                </p>
              </div>
            </RevealAnimation>

            <RevealAnimation delay={0.1} y={16}>
              <div className="flex flex-wrap items-center gap-4">
                <AnimatedButton
                  href={`mailto:${portfolioData.contact.email}`}
                  magnetic
                  variant="light"
                  className="font-heading font-semibold"
                >
                  <span>{portfolioData.contactSection.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </AnimatedButton>
              </div>
            </RevealAnimation>

            {/* Contact Cards */}
            <RevealAnimation delay={0.16} y={18}>
              <div className="space-y-3 pt-2">
                {/* Email + Copy button */}
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#0B2B23]/75 p-4 transition-colors hover:border-[#B9D2C0]/50">
                  <a
                    href={`mailto:${portfolioData.contact.email}`}
                    className="flex min-w-0 items-center gap-3.5 text-white"
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#B9D2C0]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#B9D2C0]">
                        Email
                      </span>
                      <span className="block truncate text-[14.5px] font-medium text-white">
                        {portfolioData.contact.email}
                      </span>
                    </div>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[12px] font-medium text-white transition-colors hover:bg-white hover:text-[#123D32] cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#B89B68]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Configurable Phone Number */}
                {portfolioData.contact.showPhone ? (
                  <a
                    href={`tel:${portfolioData.contact.phone.replace(/\s+/g, "")}`}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#0B2B23]/75 p-4 transition-colors hover:border-[#B9D2C0]/50"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#B9D2C0]">
                        <Phone className="h-4 w-4" />
                      </span>
                      <div>
                        <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#B9D2C0]">
                          Phone
                        </span>
                        <span className="block text-[14.5px] font-medium tabular-nums text-white">
                          {portfolioData.contact.phone}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#B9D2C0] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ) : null}

                {/* LinkedIn */}
                <a
                  href={portfolioData.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#0B2B23]/75 p-4 transition-colors hover:border-[#B9D2C0]/50"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#B9D2C0]">
                      <LinkedInIcon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#B9D2C0]">
                        LinkedIn
                      </span>
                      <span className="block truncate text-[14.5px] font-medium text-white">
                        {portfolioData.contact.linkedinLabel}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#B9D2C0] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </RevealAnimation>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7">
            <RevealAnimation delay={0.12} y={24}>
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-[24px] border border-white/15 bg-white p-6 sm:p-9 text-[#1B211E] shadow-2xl space-y-5"
              >
                <div className="space-y-1">
                  <h3 className="font-heading text-[22px] font-bold text-[#1B211E]">
                    Send a Message
                  </h3>
                  <p className="text-[14px] text-[#626B65]">
                    Share details about a role, campaign, or website inquiry.
                  </p>
                </div>

                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, website: e.target.value }))
                    }
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-fullName"
                      className="block text-[13px] font-semibold text-[#1B211E]"
                    >
                      Full name <span className="text-[#B89B68]">*</span>
                    </label>
                    <input
                      id="contact-fullName"
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      value={form.fullName}
                      onChange={(e) => {
                        setForm((p) => ({ ...p, fullName: e.target.value }));
                        if (errors.fullName)
                          setErrors((er) => ({ ...er, fullName: undefined }));
                      }}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={
                        errors.fullName ? "err-fullName" : undefined
                      }
                      className="w-full rounded-xl border border-[#E1E5DF] bg-[#F7F6F2] px-4 py-3 text-[14.5px] text-[#1B211E] placeholder:text-[#626B65]/65 transition-all duration-200 focus:border-[#123D32] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#123D32]/15"
                    />
                    {errors.fullName ? (
                      <p id="err-fullName" className="text-[12px] text-red-700">
                        {errors.fullName}
                      </p>
                    ) : null}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block text-[13px] font-semibold text-[#1B211E]"
                    >
                      Email address <span className="text-[#B89B68]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm((p) => ({ ...p, email: e.target.value }));
                        if (errors.email)
                          setErrors((er) => ({ ...er, email: undefined }));
                      }}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "err-email" : undefined}
                      className="w-full rounded-xl border border-[#E1E5DF] bg-[#F7F6F2] px-4 py-3 text-[14.5px] text-[#1B211E] placeholder:text-[#626B65]/65 transition-all duration-200 focus:border-[#123D32] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#123D32]/15"
                    />
                    {errors.email ? (
                      <p id="err-email" className="text-[12px] text-red-700">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-company"
                      className="block text-[13px] font-semibold text-[#1B211E]"
                    >
                      Company name{" "}
                      <span className="font-normal text-[#626B65]">
                        (optional)
                      </span>
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      value={form.company}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, company: e.target.value }))
                      }
                      placeholder="Organization"
                      className="w-full rounded-xl border border-[#E1E5DF] bg-[#F7F6F2] px-4 py-3 text-[14.5px] text-[#1B211E] placeholder:text-[#626B65]/65 transition-all duration-200 focus:border-[#123D32] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#123D32]/15"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-subject"
                      className="block text-[13px] font-semibold text-[#1B211E]"
                    >
                      Subject <span className="text-[#B89B68]">*</span>
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      required
                      value={form.subject}
                      onChange={(e) => {
                        setForm((p) => ({ ...p, subject: e.target.value }));
                        if (errors.subject)
                          setErrors((er) => ({ ...er, subject: undefined }));
                      }}
                      placeholder="Digital Marketing Opportunity"
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={
                        errors.subject ? "err-subject" : undefined
                      }
                      className="w-full rounded-xl border border-[#E1E5DF] bg-[#F7F6F2] px-4 py-3 text-[14.5px] text-[#1B211E] placeholder:text-[#626B65]/65 transition-all duration-200 focus:border-[#123D32] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#123D32]/15"
                    />
                    {errors.subject ? (
                      <p id="err-subject" className="text-[12px] text-red-700">
                        {errors.subject}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-[13px] font-semibold text-[#1B211E]"
                  >
                    Message <span className="text-[#B89B68]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => {
                      setForm((p) => ({ ...p, message: e.target.value }));
                      if (errors.message)
                        setErrors((er) => ({ ...er, message: undefined }));
                    }}
                    placeholder="Tell me about your goals, team, or project..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "err-message" : undefined}
                    className="w-full resize-y rounded-xl border border-[#E1E5DF] bg-[#F7F6F2] px-4 py-3 text-[14.5px] text-[#1B211E] placeholder:text-[#626B65]/65 transition-all duration-200 focus:border-[#123D32] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#123D32]/15"
                  />
                  {errors.message ? (
                    <p id="err-message" className="text-[12px] text-red-700">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                {/* Honest Status Alerts (no simulated success) */}
                {status === "success" ? (
                  <div
                    role="status"
                    className="flex items-start gap-3 rounded-xl border border-[#B9D2C0] bg-[#E8EFE9] p-4 text-[13.5px] text-[#123D32]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    <p>{serverMessage}</p>
                  </div>
                ) : null}

                {status === "unconfigured" ? (
                  <div
                    role="alert"
                    className="space-y-2.5 rounded-xl border border-[#B89B68]/45 bg-[#F7F6F2] p-4 text-[13.5px] text-[#1B211E]"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B89B68]" />
                      <p>{serverMessage}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 pl-6">
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#123D32] px-4 py-1.5 text-[12.5px] font-semibold text-white hover:bg-[#0B2B23]"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Open in Email App</span>
                      </a>
                    </div>
                  </div>
                ) : null}

                {status === "error" ? (
                  <div
                    role="alert"
                    className="space-y-2 rounded-xl border border-red-200 bg-red-50 p-4 text-[13.5px] text-red-900"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
                      <p>{serverMessage}</p>
                    </div>
                    <div className="pl-6">
                      <a
                        href={buildMailtoHref()}
                        className="text-[12.5px] font-semibold underline underline-offset-4"
                      >
                        Email {portfolioData.contact.email} directly
                      </a>
                    </div>
                  </div>
                ) : null}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                  <AnimatedButton
                    type="submit"
                    disabled={status === "submitting"}
                    variant="primary"
                    className="font-heading font-semibold"
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                      </>
                    )}
                  </AnimatedButton>

                  <p className="text-[12px] text-[#626B65]">
                    Protected against spam · Direct reply via email
                  </p>
                </div>
              </form>
            </RevealAnimation>
          </div>
        </div>
      </div>
    </section>
  );
}
