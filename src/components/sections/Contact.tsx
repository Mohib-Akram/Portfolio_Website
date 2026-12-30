import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import {
  Check,
  Copy,
  Globe,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import { PORTFOLIO } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { Reveal } from '../ui/Reveal';

interface ContactProps {
  onNotify: (msg: string, tone?: 'success' | 'info') => void;
}

type SubmitState = 'idle' | 'loading' | 'success';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const Contact: React.FC<ContactProps> = ({ onNotify }) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [form, setForm] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');

  const copyValue = async (key: string, value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      onNotify(`${label} copied to clipboard!`);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      onNotify(`Copy manually: ${value}`, 'info');
    }
  };

  const errors: Partial<Record<keyof FormValues, string>> = {};
  if (form.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (form.subject.trim().length < 3) errors.subject = 'Please add a short subject.';
  if (form.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.';
  }
  const isValid = Object.keys(errors).length === 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, subject: true, message: true });
    if (!isValid || submitState !== 'idle') return;

    setSubmitState('loading');

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;

    if (serviceId && templateId && publicKey) {
      try {
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: form.name,
            from_email: form.email,
            subject: form.subject,
            message: form.message,
          },
          publicKey
        );
        setSubmitState('success');
        onNotify('Message sent successfully!');
        setForm({ name: '', email: '', subject: '', message: '' });
        setTouched({});
        window.setTimeout(() => setSubmitState('idle'), 3000);
        return;
      } catch {
        onNotify('EmailJS failed — opening your email app instead.', 'info');
      }
    }

    // mailto: fallback (works cleanly out of the box with zero API keys)
    const mailtoUrl = `mailto:${PORTFOLIO.meta.email}?subject=${encodeURIComponent(
      form.subject
    )}&body=${encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    )}`;
    window.location.href = mailtoUrl;
    setSubmitState('success');
    onNotify('Opening your default email client...');
    window.setTimeout(() => setSubmitState('idle'), 2600);
  };

  const contactCards = [
    {
      key: 'phone',
      label: 'Phone',
      value: PORTFOLIO.meta.phone,
      icon: <Phone className="w-4 h-4 text-accent-secondary" />,
    },
    {
      key: 'email',
      label: 'Email',
      value: PORTFOLIO.meta.email,
      icon: <Mail className="w-4 h-4 text-accent-secondary" />,
    },
    {
      key: 'location',
      label: 'Location',
      value: PORTFOLIO.meta.location,
      icon: <MapPin className="w-4 h-4 text-accent-secondary" />,
    },
  ];

  return (
    <section id="contact" className="relative z-10 py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let’s build something meaningful"
          subtitle="Reach out for software engineering roles, collaborations, or hackathon conversations."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left column: copyable cards, social, Karachi dotted map, spoken languages */}
          <Reveal className="lg:col-span-5 space-y-4">
            {contactCards.map((item) => (
              <GlassCard
                key={item.key}
                hoverable
                onClick={() => copyValue(item.key, item.value, item.label)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    copyValue(item.key, item.value, item.label);
                  }
                }}
                className="p-4 flex items-center justify-between gap-3 cursor-pointer"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-10 h-10 rounded-xl bg-glass-bg border border-glass-border flex items-center justify-center shrink-0">
                    {item.icon}
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-text-subtle">
                      {item.label} (click to copy)
                    </p>
                    <p className="text-sm font-medium text-text truncate">{item.value}</p>
                  </div>
                </div>
                <span className="w-8 h-8 rounded-lg flex items-center justify-center text-text-muted shrink-0">
                  {copiedKey === item.key ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </span>
              </GlassCard>
            ))}

            {/* Social quick links */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href={PORTFOLIO.meta.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card p-3.5 flex items-center justify-center gap-2 text-sm font-medium text-text hover:border-accent-secondary/50 transition-colors"
              >
                <FaLinkedin className="w-4 h-4 text-[#0A66C2]" />
                LinkedIn
              </a>
              <a
                href={PORTFOLIO.meta.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card p-3.5 flex items-center justify-center gap-2 text-sm font-medium text-text hover:border-accent-secondary/50 transition-colors"
              >
                <FaGithub className="w-4 h-4" />
                GitHub
              </a>
            </div>

            {/* Stylized SVG dotted Karachi map card */}
            <GlassCard className="p-5 relative overflow-hidden">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] uppercase tracking-widest text-accent-secondary">
                  Based In
                </span>
                <span className="font-mono text-[10px] text-text-subtle">24.8607° N, 67.0011° E</span>
              </div>

              <div className="relative h-32 rounded-xl bg-bg/60 border border-glass-border overflow-hidden flex items-center justify-center">
                <svg viewBox="0 0 320 120" className="w-full h-full opacity-55" aria-hidden="true">
                  {Array.from({ length: 14 }).map((_, col) =>
                    Array.from({ length: 6 }).map((__, row) => (
                      <circle
                        key={`${col}-${row}`}
                        cx={18 + col * 22}
                        cy={14 + row * 19}
                        r={1.6}
                        fill="var(--text-subtle)"
                      />
                    ))
                  )}
                  <path
                    d="M 10 92 Q 90 70 160 76 T 310 54"
                    fill="none"
                    stroke="var(--accent-secondary)"
                    strokeOpacity="0.35"
                    strokeWidth="2"
                    strokeDasharray="4 5"
                  />
                </svg>

                {/* Pulsing Karachi pin */}
                <div className="absolute flex flex-col items-center">
                  <span className="relative flex h-5 w-5 items-center justify-center">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-secondary opacity-65" />
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-accent-secondary shadow-glow-cyan" />
                  </span>
                  <span className="mt-1.5 font-display text-xs font-bold text-text bg-bg-secondary/90 px-2.5 py-0.5 rounded-full border border-accent-secondary/40">
                    Karachi, Pakistan
                  </span>
                </div>
              </div>

              {/* Languages spoken */}
              <div className="mt-4 pt-3 border-t border-glass-border flex flex-wrap items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-accent-secondary" />
                <span className="font-mono text-[10px] uppercase tracking-wider text-text-subtle">
                  Languages:
                </span>
                {PORTFOLIO.meta.languagesSpoken.map((lang) => (
                  <span
                    key={lang.name}
                    className="text-xs px-2.5 py-0.5 rounded-full border border-glass-border bg-glass-bg text-text"
                  >
                    {lang.name}{' '}
                    <span className="text-text-subtle text-[10px]">({lang.proficiency})</span>
                  </span>
                ))}
              </div>
            </GlassCard>
          </Reveal>

          {/* Right column: glass contact form with floating labels & validation */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <GlassCard className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <FloatingInput
                    id="contact-name"
                    label="Your Name"
                    value={form.name}
                    onChange={(v) => setForm((f) => ({ ...f, name: v }))}
                    onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                    error={touched.name ? errors.name : undefined}
                  />
                  <FloatingInput
                    id="contact-email"
                    label="Email Address"
                    type="email"
                    value={form.email}
                    onChange={(v) => setForm((f) => ({ ...f, email: v }))}
                    onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                    error={touched.email ? errors.email : undefined}
                  />
                </div>

                <FloatingInput
                  id="contact-subject"
                  label="Subject"
                  value={form.subject}
                  onChange={(v) => setForm((f) => ({ ...f, subject: v }))}
                  onBlur={() => setTouched((t) => ({ ...t, subject: true }))}
                  error={touched.subject ? errors.subject : undefined}
                />

                <div className="relative">
                  <textarea
                    id="contact-message"
                    rows={5}
                    placeholder=" "
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    onBlur={() => setTouched((t) => ({ ...t, message: true }))}
                    className={`peer w-full rounded-xl bg-bg/50 border px-4 pt-6 pb-3 text-sm text-text focus:outline-none transition-colors resize-none ${
                      touched.message && errors.message
                        ? 'border-rose-400/70'
                        : 'border-glass-border focus:border-accent-secondary'
                    }`}
                  />
                  <label
                    htmlFor="contact-message"
                    className="pointer-events-none absolute left-4 top-2 text-[10px] font-mono uppercase tracking-wider text-text-subtle transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-wider peer-focus:text-accent-secondary"
                  >
                    Message
                  </label>
                  {touched.message && errors.message && (
                    <p className="mt-1 text-xs text-rose-400">{errors.message}</p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                  <p className="text-xs text-text-subtle">
                    Uses EmailJS when configured, with automatic <code className="text-accent-secondary">mailto:</code> fallback.
                  </p>

                  <button
                    type="submit"
                    disabled={submitState === 'loading'}
                    className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white transition-all shadow-glow ${
                      submitState === 'success'
                        ? 'bg-emerald-500'
                        : 'bg-gradient-to-r from-accent-primary to-accent-secondary hover:opacity-95'
                    } disabled:opacity-70`}
                  >
                    {submitState === 'loading' && <Loader2 className="w-4 h-4 animate-spin" />}
                    {submitState === 'success' && <Check className="w-4 h-4" />}
                    {submitState === 'idle' && <Send className="w-4 h-4" />}
                    {submitState === 'loading'
                      ? 'Sending...'
                      : submitState === 'success'
                      ? 'Sent!'
                      : 'Send Message'}
                  </button>
                </div>
              </form>
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

interface FloatingInputProps {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (val: string) => void;
  onBlur: () => void;
  error?: string;
}

const FloatingInput: React.FC<FloatingInputProps> = ({
  id,
  label,
  type = 'text',
  value,
  onChange,
  onBlur,
  error,
}) => (
  <div className="relative">
    <input
      id={id}
      type={type}
      placeholder=" "
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onBlur={onBlur}
      className={`peer w-full rounded-xl bg-bg/50 border px-4 pt-6 pb-2.5 text-sm text-text focus:outline-none transition-colors ${
        error ? 'border-rose-400/70' : 'border-glass-border focus:border-accent-secondary'
      }`}
    />
    <label
      htmlFor={id}
      className="pointer-events-none absolute left-4 top-2 text-[10px] font-mono uppercase tracking-wider text-text-subtle transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-wider peer-focus:text-accent-secondary"
    >
      {label}
    </label>
    {error && <p className="mt-1 text-xs text-rose-400">{error}</p>}
  </div>
);
