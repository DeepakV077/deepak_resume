import { useState } from "react";
import emailjs from "@emailjs/browser";
import {
  FiCheckCircle,
  FiAlertCircle,
  FiGithub,
  FiLinkedin,
  FiMapPin,
  FiSend,
} from "react-icons/fi";
import SectionHeader from "../components/ui/SectionHeader";
import ResumeAction from "../components/ui/ResumeAction";
import { contactData, siteConfig, socialLinks } from "../data/profileData";

const INITIAL_FORM = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "", // Honeypot spam protection field
};

const Contact = () => {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [feedback, setFeedback] = useState("");
  const [lastSubmittedAt, setLastSubmittedAt] = useState(0);

  const isEmailJsConfigured = Boolean(
    contactData.emailjs.serviceId &&
      contactData.emailjs.templateId &&
      contactData.emailjs.publicKey
  );

  const githubUrl = socialLinks.find((s) => s.name === "GitHub")?.href;
  const linkedinUrl = socialLinks.find((s) => s.name === "LinkedIn")?.href;

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = "Please enter a brief subject.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = "Please include a message of at least 10 characters.";
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Honeypot check: silently ignore automated bot submissions
    if (form.website.trim() !== "") {
      return;
    }

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("error");
      setFeedback("Please review the highlighted fields before submitting.");
      return;
    }

    if (!isEmailJsConfigured) {
      setStatus("error");
      setFeedback(
        "Direct form delivery is not configured in this environment. Please connect via LinkedIn or GitHub."
      );
      return;
    }

    const now = Date.now();
    if (now - lastSubmittedAt < 30000) {
      setStatus("error");
      setFeedback("Please wait a moment before sending another message.");
      return;
    }

    setStatus("loading");
    setFeedback("");

    try {
      await emailjs.send(
        contactData.emailjs.serviceId,
        contactData.emailjs.templateId,
        {
          from_name: form.name.trim(),
          from_email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        },
        { publicKey: contactData.emailjs.publicKey }
      );

      setStatus("success");
      setFeedback("Thank you for reaching out. Your message has been sent.");
      setForm(INITIAL_FORM);
      setLastSubmittedAt(Date.now());
    } catch {
      setStatus("error");
      setFeedback(
        "Unable to send message right now. Please try connecting via LinkedIn instead."
      );
    }
  };

  return (
    <section id="contact" className="bg-white py-20 sm:py-24">
      <div className="container-editorial">
        <SectionHeader
          eyebrow={contactData.eyebrow}
          title={contactData.headline}
          description={contactData.description}
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Info Column */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-[14px] border border-[#E5E7EB] bg-[#F8FAFC] p-6">
              <h3 className="font-display text-base font-bold text-[#111111]">
                Open For
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#334155]">
                {contactData.opportunities.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <FiCheckCircle
                      size={16}
                      className="shrink-0 text-[#2563EB]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[14px] border border-[#E5E7EB] bg-white p-6 space-y-4">
              <div className="flex items-center gap-3 text-sm text-[#475569]">
                <FiMapPin size={16} className="text-[#2563EB]" aria-hidden="true" />
                <span>{siteConfig.location}</span>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-1">
                {linkedinUrl && (
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#111111] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#2563EB] transition-colors"
                  >
                    <FiLinkedin size={15} aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                )}

                {githubUrl && (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm font-medium text-[#111111] hover:bg-[#F8FAFC] transition-colors"
                  >
                    <FiGithub size={15} aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                )}

                <ResumeAction
                  label="Resume"
                  iconSize={15}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm font-medium text-[#111111] hover:bg-[#F8FAFC] transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-[14px] border border-[#E5E7EB] bg-white p-6 sm:p-8"
            >
              {!isEmailJsConfigured && (
                <div
                  role="note"
                  className="mb-6 flex items-start gap-3 rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] p-4 text-sm text-[#1E3A8A]"
                >
                  <FiAlertCircle
                    size={18}
                    className="mt-0.5 shrink-0 text-[#2563EB]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#111111]">
                      Contact service configuration required for direct form delivery
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                      EmailJS credentials (<code className="font-mono-tech">VITE_EMAILJS_*</code>) are not configured in this build. Please reach out directly via{" "}
                      <a
                        href={linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#2563EB] underline"
                      >
                        LinkedIn
                      </a>{" "}
                      or{" "}
                      <a
                        href={githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#2563EB] underline"
                      >
                        GitHub
                      </a>
                      .
                    </p>
                  </div>
                </div>
              )}

              {/* Honeypot field hidden from human users */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={handleChange}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[#111111]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1 text-xs text-red-600">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[#111111]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1 text-xs text-red-600">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-[#111111]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                  placeholder="Internship, engineering role, or project inquiry"
                  className="mt-1.5 w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none"
                />
                {errors.subject && (
                  <p id="contact-subject-error" className="mt-1 text-xs text-red-600">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#111111]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  placeholder="Share context about your team, timeline, or project goals..."
                  className="mt-1.5 w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none"
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1 text-xs text-red-600">
                    {errors.message}
                  </p>
                )}
              </div>

              <div aria-live="polite" className="mt-4">
                {status === "success" && (
                  <p className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm text-emerald-800">
                    <FiCheckCircle size={16} aria-hidden="true" />
                    <span>{feedback}</span>
                  </p>
                )}
                {status === "error" && feedback && (
                  <p className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-800">
                    <FiAlertCircle size={16} aria-hidden="true" />
                    <span>{feedback}</span>
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] disabled:opacity-60 transition-colors"
                >
                  <FiSend size={15} aria-hidden="true" />
                  <span>{status === "loading" ? "Sending..." : "Send Message"}</span>
                </button>

                <span className="text-xs text-[#64748B]">
                  Protected against automated spam submissions.
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
