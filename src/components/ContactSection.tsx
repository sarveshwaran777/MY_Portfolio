import { useRef, useState, type FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { AlertCircle, ArrowUpRight, Check, Copy } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { CONTACT_DATA } from '../data/portfolio';
import { EditorialReveal } from './EditorialMotion';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

type SubmitState =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'success'; text: string }
  | { kind: 'unconfigured'; text: string }
  | { kind: 'error'; text: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ kind: 'idle' });
  const [copied, setCopied] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const contactRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: contactRef,
    offset: ['start end', 'start 50%'],
  });
  const sectionScale = useSpring(
    useTransform(scrollYProgress, [0, 1], [0.97, 1]),
    { stiffness: 150, damping: 24 },
  );

  const emailLink = SITE_CONFIG.socialLinks.find(
    (link) => link.id === 'email' && link.isConfigured && link.href,
  );
  const hasUnconfiguredLinks = SITE_CONFIG.socialLinks.some(
    (link) => !link.isConfigured || !link.href,
  );
  const mailtoDraftHref = emailLink
    ? `${emailLink.href}?subject=${encodeURIComponent(values.subject.trim())}&body=${encodeURIComponent(
        `From: ${values.name.trim()} (${values.email.trim()})\n\n${values.message.trim()}`,
      )}`
    : undefined;

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (values.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (values.subject.trim().length < 3) {
      next.subject = 'Please add a short subject (at least 3 characters).';
    }
    if (values.message.trim().length < 15) {
      next.message = 'Please share a brief message (at least 15 characters).';
    }
    return next;
  };

  const handleSelectOpportunity = (opportunity: string) => {
    setValues((prev) => ({
      ...prev,
      subject: `Inquiry: ${opportunity}`,
    }));
    setErrors((prev) => ({ ...prev, subject: undefined }));
  };

  const handleCopyInquiry = async () => {
    const formatted = [
      `To: ${SITE_CONFIG.owner.name}`,
      `From: ${values.name} <${values.email}>`,
      `Subject: ${values.subject}`,
      '',
      values.message,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmitState({
        kind: 'error',
        text: 'Please resolve the highlighted fields before submitting.',
      });
      return;
    }

    if (!SITE_CONFIG.emailjs.isConfigured) {
      setSubmitState({
        kind: 'unconfigured',
        text: emailLink
          ? 'Message validated locally. Live EmailJS delivery is not configured in .env yet — open it directly in your email client or copy the formatted inquiry below.'
          : 'Message validated locally. EmailJS credentials (VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY) are not configured in .env yet — copy your formatted inquiry below or configure EmailJS for live delivery.',
      });
      return;
    }

    setSubmitState({ kind: 'submitting' });
    try {
      await emailjs.send(
        SITE_CONFIG.emailjs.serviceId,
        SITE_CONFIG.emailjs.templateId,
        {
          from_name: values.name.trim(),
          from_email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          to_name: SITE_CONFIG.owner.name,
        },
        {
          publicKey: SITE_CONFIG.emailjs.publicKey,
        },
      );
      setSubmitState({
        kind: 'success',
        text: 'Thank you — your message was delivered via EmailJS.',
      });
      setValues({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : 'Unable to reach EmailJS service right now.';
      setSubmitState({
        kind: 'error',
        text: `Delivery failed (${errorMessage}). Verify your EmailJS keys or try again later.`,
      });
    }
  };

  return (
    <motion.section
      ref={contactRef}
      style={prefersReducedMotion ? undefined : { scale: sectionScale }}
      id="contact"
      className="mx-2 mb-6 origin-top rounded-[26px] bg-[#EFE9DD] px-4 py-7 sm:mx-4 sm:mb-10 sm:rounded-[38px] sm:px-8 sm:py-11 lg:px-12"
    >
      <div className="mx-auto max-w-[1140px]">
        <EditorialReveal className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12">
          {/* Left: Headline, Opportunities, Compact 2x2 Direct Channels */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#FAF6EE] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#790B13]">
                <span className="h-2 w-2 rounded-full bg-[#790B13]" aria-hidden="true" />
                <span>Direct Contact</span>
              </span>

              <h2 className="mt-3 font-display text-2xl font-bold leading-[1.12] tracking-tight text-[#171717] sm:text-4xl">
                Start a <span className="text-[#790B13]">Conversation</span>
              </h2>

              <p className="mt-2.5 text-sm leading-relaxed text-[#5A5D66] sm:text-[15px]">
                {CONTACT_DATA.supportingText}
              </p>

              {/* Opportunity Selector Pills */}
              <div className="mt-4">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5A5D66]">
                  Select interest to prefill subject
                </span>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {CONTACT_DATA.opportunities.map((opp) => {
                    const selected = values.subject === `Inquiry: ${opp}`;
                    return (
                      <button
                        key={opp}
                        type="button"
                        onClick={() => handleSelectOpportunity(opp)}
                        className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                          selected
                            ? 'bg-[#790B13] text-white'
                            : 'border border-[#171717]/10 bg-[#FCF9F4] text-[#171717] hover:border-[#790B13] hover:text-[#790B13]'
                        }`}
                      >
                        {opp}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Compact 2x2 Direct Channels */}
            <div className="border-t border-[#171717]/10 pt-4">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5A5D66]">
                  Direct Channels
                </span>
                {hasUnconfiguredLinks && (
                  <span className="font-mono text-[11px] text-[#5A5D66]">
                    src/config/site.ts
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 gap-2 min-[400px]:grid-cols-2 sm:grid-cols-2">
                {SITE_CONFIG.socialLinks.map((link) => {
                  const isExternal = link.id !== 'email' && link.id !== 'phone';
                  return link.isConfigured && link.href ? (
                    <a
                      key={link.id}
                      href={link.href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noreferrer' : undefined}
                      title={link.handle}
                      className="group flex items-center justify-between gap-2 rounded-xl border border-[#171717]/10 bg-[#FCF9F4] px-3.5 py-2 transition-all hover:border-[#790B13] hover:bg-[#790B13] hover:text-white"
                    >
                      <div className="min-w-0">
                        <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#790B13] group-hover:text-white">
                          {link.label}
                        </span>
                        <span className="block truncate text-xs font-medium text-[#171717] group-hover:text-white">
                          {link.handle}
                        </span>
                      </div>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#5A5D66] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                    </a>
                  ) : null;
                })}
              </div>
            </div>
          </div>

          {/* Right: Compact White Rounded Contact Form */}
          <div className="rounded-[20px] border border-[#171717]/8 bg-[#FCF9F4] p-4 text-[#171717] shadow-[0_12px_32px_rgba(23,23,23,0.05)] sm:rounded-[24px] sm:p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#171717]/10 pb-3">
              <span className="font-display text-base font-bold text-[#171717] sm:text-lg">
                Send a Message
              </span>
              <span className="rounded-full bg-[#EFE9DD] px-3 py-0.5 font-mono text-[11px] text-[#5A5D66]">
                {SITE_CONFIG.emailjs.isConfigured
                  ? 'EmailJS Live'
                  : emailLink
                    ? 'Direct Email Draft'
                    : 'Local Validation'}
              </span>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-3.5">
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-[#5A5D66]"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, name: e.target.value }));
                      setErrors((er) => ({ ...er, name: undefined }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    placeholder="Your full name"
                    className="mt-1 w-full rounded-xl border border-[#171717]/15 bg-[#FAF6EE] px-3.5 py-2.5 text-sm text-[#171717] placeholder:text-[#5A5D66]/65 focus:border-[#790B13] focus:bg-white focus:outline-none"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1 text-xs font-medium text-[#B91C1C]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-[#5A5D66]"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, email: e.target.value }));
                      setErrors((er) => ({ ...er, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    placeholder="you@example.com"
                    className="mt-1 w-full rounded-xl border border-[#171717]/15 bg-[#FAF6EE] px-3.5 py-2.5 text-sm text-[#171717] placeholder:text-[#5A5D66]/65 focus:border-[#790B13] focus:bg-white focus:outline-none"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1 text-xs font-medium text-[#B91C1C]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-[#5A5D66]"
                >
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => {
                    setValues((v) => ({ ...v, subject: e.target.value }));
                    setErrors((er) => ({ ...er, subject: undefined }));
                  }}
                  aria-invalid={Boolean(errors.subject)}
                  placeholder="Robotics collaboration, internship, hackathon..."
                  className="mt-1 w-full rounded-xl border border-[#171717]/15 bg-[#FAF6EE] px-3.5 py-2.5 text-sm text-[#171717] placeholder:text-[#5A5D66]/65 focus:border-[#790B13] focus:bg-white focus:outline-none"
                />
                {errors.subject && (
                  <p role="alert" className="mt-1 text-xs font-medium text-[#B91C1C]">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-[#5A5D66]"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={3}
                  value={values.message}
                  onChange={(e) => {
                    setValues((v) => ({ ...v, message: e.target.value }));
                    setErrors((er) => ({ ...er, message: undefined }));
                  }}
                  aria-invalid={Boolean(errors.message)}
                  placeholder="Tell me about the idea or opportunity..."
                  className="mt-1 w-full resize-y rounded-xl border border-[#171717]/15 bg-[#FAF6EE] px-3.5 py-2.5 text-sm text-[#171717] placeholder:text-[#5A5D66]/65 focus:border-[#790B13] focus:bg-white focus:outline-none"
                />
                {errors.message && (
                  <p role="alert" className="mt-1 text-xs font-medium text-[#B91C1C]">
                    {errors.message}
                  </p>
                )}
              </div>

              {submitState.kind !== 'idle' && submitState.kind !== 'submitting' && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-xl border p-3.5 text-sm leading-relaxed ${
                    submitState.kind === 'success'
                      ? 'border-[#171717]/20 bg-[#EFE9DD] text-[#171717]'
                      : submitState.kind === 'unconfigured'
                        ? 'border-[#790B13]/35 bg-[#FBF0F1] text-[#171717]'
                        : 'border-[#B91C1C]/40 bg-[#FEF2F2] text-[#B91C1C]'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {submitState.kind === 'success' ? (
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#790B13]" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    )}
                    <div className="space-y-2.5">
                      <p>{submitState.text}</p>
                      {submitState.kind === 'unconfigured' && (
                        <div className="flex flex-wrap gap-2">
                          {mailtoDraftHref && (
                            <a
                              href={mailtoDraftHref}
                              className="inline-flex items-center gap-1.5 rounded-full bg-[#790B13] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#171717]"
                            >
                              <span>Open in Email App</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={handleCopyInquiry}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#171717] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#790B13]"
                          >
                            <Copy className="h-3.5 w-3.5" />
                            <span>
                              {copied ? 'Copied to Clipboard' : 'Copy Formatted Message'}
                            </span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={submitState.kind === 'submitting'}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#790B13] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#171717] disabled:opacity-60 sm:w-auto"
              >
                <span>
                  {submitState.kind === 'submitting'
                    ? 'Sending...'
                    : 'Send Message'}
                </span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </EditorialReveal>
      </div>
    </motion.section>
  );
}
