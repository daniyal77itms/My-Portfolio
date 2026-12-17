import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { profileData } from '@/data/profile';
import { fadeUpVariant, viewportConfig } from '@/animations/variants';
import SectionHeading from '@/components/common/SectionHeading';
import MagneticButton from '@/components/common/MagneticButton';

const socialIconMap = {
  GitHub: Github,
  LinkedIn: Linkedin,
  Facebook: Facebook,
  Instagram: Instagram,
};

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function ContactSection() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = (values) => {
    const nextErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!values.email.trim() || !emailRegex.test(values.email.trim())) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    if (!values.subject.trim() || values.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a short subject (at least 3 characters).';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(formData.subject.trim());
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );
    return `mailto:${profileData.contact.recipientEmail}?subject=${subject}&body=${body}`;
  };

  const handleCopyDraft = async () => {
    const text = `Subject: ${formData.subject.trim()}\nFrom: ${formData.name.trim()} (${formData.email.trim()})\n\n${formData.message.trim()}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setStatus({
        type: 'error',
        message: 'Could not access clipboard in this browser context. Please copy manually.',
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus({
        type: 'error',
        message: 'Please fix the highlighted fields before continuing.',
      });
      return;
    }

    // If a real form endpoint (e.g., Formspree / Web3Forms) is configured in profile.js, submit to it.
    if (profileData.contact.formEndpoint) {
      setIsSubmitting(true);
      try {
        const res = await fetch(profileData.contact.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(formData),
        });
        if (!res.ok) {
          throw new Error(`Submission failed with status ${res.status}`);
        }
        setStatus({
          type: 'success',
          message: 'Your message has been delivered successfully. Thank you for reaching out!',
        });
        setFormData(initialForm);
      } catch {
        setStatus({
          type: 'error',
          message:
            'Unable to reach the configured mail service right now. You can use the direct email option below.',
        });
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    // Static hosting mode: do NOT pretend a backend delivered the message.
    setStatus({
      type: 'static-ready',
      message:
        'Your inquiry passed validation! Since this portfolio is hosted as a static site without a backend email server configured, nothing was sent automatically. Use "Open in Email App" or "Copy Message" below to send it directly.',
    });
  };

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/4 w-[36rem] h-[24rem] rounded-full bg-cyanGlow-500/10 blur-[140px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={profileData.contact.eyebrow}
          title={profileData.contact.heading}
          subtitle={profileData.contact.description}
        />

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Info & Social Links */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={fadeUpVariant}
            className="lg:col-span-5 space-y-6"
          >
            <div className="glass-panel rounded-3xl p-7 sm:p-8 border border-slate-800/90">
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-cyanGlow-400 mb-3">
                {profileData.contact.locationLabel}
              </p>

              <h3 className="font-display text-2xl font-bold text-white">
                Direct Channels
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-slate-400 leading-relaxed">
                Whether you want to discuss a full stack web application, frontend redesign, or collaboration opportunity, feel free to connect.
              </p>

              <a
                href={`mailto:${profileData.contact.recipientEmail}`}
                className="mt-6 flex items-center gap-3.5 p-4 rounded-2xl bg-navy-950/80 border border-slate-800 hover:border-cyanGlow-400/50 transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-electric-500/15 border border-electric-400/30 flex items-center justify-center text-cyanGlow-400">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono text-slate-400">Email</p>
                  <p className="text-sm sm:text-base font-medium text-white truncate group-hover:text-cyanGlow-400 transition-colors">
                    {profileData.contact.recipientEmail}
                  </p>
                </div>
              </a>

              {/* Social Links (rendered only when social profiles are configured) */}
              {profileData.socials.length > 0 && (
                <div className="mt-7 pt-6 border-t border-slate-800/80">
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-4">
                    Social Profiles
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {profileData.socials.map((social) => {
                      const Icon = socialIconMap[social.name] || Github;
                      return (
                        <a
                          key={social.name}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 p-3 rounded-2xl bg-navy-950/75 border border-slate-800 hover:border-electric-400/50 hover:bg-navy-900/90 transition-all group"
                        >
                          <Icon
                            className="w-4 h-4 text-slate-400 group-hover:text-cyanGlow-400 transition-colors shrink-0"
                            aria-hidden="true"
                          />
                          <span className="text-sm font-medium text-slate-200 group-hover:text-white truncate">
                            {social.name}
                          </span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right Contact Form */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={fadeUpVariant}
            custom={0.12}
            className="lg:col-span-7 glass-panel rounded-3xl p-7 sm:p-9 border border-slate-800/90"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-slate-200 mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    className={`w-full px-4 py-3 rounded-xl bg-navy-950/85 border text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:ring-2 transition-all ${
                      errors.name
                        ? 'border-rose-500/80 focus:ring-rose-500/30'
                        : 'border-slate-800 focus:border-cyanGlow-400 focus:ring-cyanGlow-400/20'
                    }`}
                  />
                  {errors.name && (
                    <p id="error-name" className="mt-1.5 text-xs text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-slate-200 mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={`w-full px-4 py-3 rounded-xl bg-navy-950/85 border text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:ring-2 transition-all ${
                      errors.email
                        ? 'border-rose-500/80 focus:ring-rose-500/30'
                        : 'border-slate-800 focus:border-cyanGlow-400 focus:ring-cyanGlow-400/20'
                    }`}
                  />
                  {errors.email && (
                    <p id="error-email" className="mt-1.5 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-slate-200 mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project inquiry, collaboration, or question"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  className={`w-full px-4 py-3 rounded-xl bg-navy-950/85 border text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:ring-2 transition-all ${
                    errors.subject
                      ? 'border-rose-500/80 focus:ring-rose-500/30'
                      : 'border-slate-800 focus:border-cyanGlow-400 focus:ring-cyanGlow-400/20'
                  }`}
                />
                {errors.subject && (
                  <p id="error-subject" className="mt-1.5 text-xs text-rose-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-slate-200 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your idea, timeline, or technical goals..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  className={`w-full px-4 py-3 rounded-xl bg-navy-950/85 border text-slate-100 placeholder-slate-500 text-sm resize-y focus:outline-none focus:ring-2 transition-all ${
                    errors.message
                      ? 'border-rose-500/80 focus:ring-rose-500/30'
                      : 'border-slate-800 focus:border-cyanGlow-400 focus:ring-cyanGlow-400/20'
                  }`}
                />
                {errors.message && (
                  <p id="error-message" className="mt-1.5 text-xs text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Validation / Delivery Feedback Banner */}
              {status.type !== 'idle' && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`p-4 rounded-2xl border text-sm ${
                    status.type === 'error'
                      ? 'bg-rose-500/10 border-rose-500/40 text-rose-200'
                      : status.type === 'success'
                      ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-200'
                      : 'bg-electric-500/10 border-electric-400/40 text-slate-200'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {status.type === 'error' ? (
                      <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
                    ) : (
                      <CheckCircle2 className="w-5 h-5 text-cyanGlow-400 shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                    <div className="space-y-3 flex-1">
                      <p>{status.message}</p>
                      {status.type === 'static-ready' && (
                        <div className="flex flex-wrap gap-3">
                          <a
                            href={buildMailtoHref()}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-gradient-to-r from-electric-600 to-cyanGlow-500 text-white"
                          >
                            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Open in Email App</span>
                          </a>
                          <button
                            type="button"
                            onClick={handleCopyDraft}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-navy-900 border border-slate-700 text-slate-200 hover:text-white"
                          >
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{copied ? 'Copied!' : 'Copy Message'}</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div className="pt-2">
                <MagneticButton
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-obsidian bg-white hover:bg-cyanGlow-400 transition-colors duration-200 gap-2"
                >
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                  <Send className="w-4 h-4" aria-hidden="true" />
                </MagneticButton>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
