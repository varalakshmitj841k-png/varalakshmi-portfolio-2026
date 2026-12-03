import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { Mail, Github, Linkedin, Copy, Check, Send, ExternalLink } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      form.subject.trim() || `Portfolio Inquiry from ${form.name.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!form.name.trim()) {
      setError('Please enter your name.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      setError('Please write a message of at least 10 characters.');
      return;
    }

    setSubmitted(true);
  };

  const handleResetForm = () => {
    setForm(INITIAL_FORM);
    setSubmitted(false);
    setError(null);
  };

  return (
    <section id="contact" className="py-20 sm:py-24 border-t border-violet-300/10 scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Links */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <div>
              <p className="text-sm font-medium text-violet-300 mb-2">06. Contact</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-50 mb-4">
                Let&apos;s Connect
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">
                Open to academic collaborations, AI/ML discussions, and web development
                opportunities. Reach out directly by email or connect through GitHub and LinkedIn.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              {/* Email Card with Copy + Mailto */}
              <div className="rounded-xl bg-[#0D132B]/90 border border-violet-300/15 p-4 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3.5 min-w-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded-lg"
                >
                  <div className="w-10 h-10 rounded-lg bg-violet-500/15 border border-violet-400/25 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-violet-300" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Email</p>
                    <p className="text-sm font-medium text-slate-100 group-hover:text-violet-300 transition-colors truncate">
                      {PROFILE.email}
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-200 hover:text-white bg-[#141C3D] hover:bg-violet-600/80 border border-violet-300/15 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-300" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* GitHub Link */}
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-[#0D132B]/90 hover:bg-[#131B3D] border border-violet-300/15 hover:border-violet-400/35 p-4 flex items-center justify-between gap-3 transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-violet-500/15 border border-violet-400/25 flex items-center justify-center shrink-0">
                    <Github className="w-4 h-4 text-violet-300" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">GitHub</p>
                    <p className="text-sm font-medium text-slate-100 group-hover:text-violet-300 transition-colors truncate">
                      github.com/varalakshmitj
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-violet-300 shrink-0" />
              </a>

              {/* LinkedIn Link */}
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-[#0D132B]/90 hover:bg-[#131B3D] border border-violet-300/15 hover:border-violet-400/35 p-4 flex items-center justify-between gap-3 transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-violet-500/15 border border-violet-400/25 flex items-center justify-center shrink-0">
                    <Linkedin className="w-4 h-4 text-violet-300" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">LinkedIn</p>
                    <p className="text-sm font-medium text-slate-100 group-hover:text-violet-300 transition-colors truncate">
                      linkedin.com/in/varalakshmitj
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-violet-300 shrink-0" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl bg-[#0D132B]/90 border border-violet-300/15 p-6 sm:p-8">
              {submitted ? (
                <div className="py-8 text-center space-y-5">
                  <div className="w-12 h-12 rounded-xl bg-violet-500/20 border border-violet-400/30 flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6 text-violet-300" />
                  </div>
                  <div className="space-y-2 max-w-md mx-auto">
                    <h3 className="font-display text-2xl font-semibold text-slate-50">
                      Message Ready to Send
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      Thank you, {form.name}. Launch your default mail application below to deliver
                      this message directly to {PROFILE.email}.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-violet-600 hover:bg-violet-500 rounded-xl transition-colors whitespace-nowrap"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-slate-200 hover:text-white bg-[#141C3D] hover:bg-[#1B2550] border border-violet-300/15 rounded-xl transition-colors whitespace-nowrap"
                    >
                      Write Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-medium text-slate-200 mb-2">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                        required
                        className="w-full h-11 px-4 rounded-xl bg-[#070B1C] border border-violet-300/20 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-violet-400 focus:ring-1 focus:ring-violet-400 transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-medium text-slate-200 mb-2">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        required
                        className="w-full h-11 px-4 rounded-xl bg-[#070B1C] border border-violet-300/20 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-violet-400 focus:ring-1 focus:ring-violet-400 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-sm font-medium text-slate-200 mb-2">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="Project collaboration, internship, or inquiry"
                      className="w-full h-11 px-4 rounded-xl bg-[#070B1C] border border-violet-300/20 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-violet-400 focus:ring-1 focus:ring-violet-400 transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-medium text-slate-200 mb-2">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Write your message here..."
                      required
                      className="w-full px-4 py-3 rounded-xl bg-[#070B1C] border border-violet-300/20 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-violet-400 focus:ring-1 focus:ring-violet-400 transition-colors resize-y"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-sm text-rose-300 bg-rose-950/40 border border-rose-400/25 rounded-lg px-4 py-2.5">
                      {error}
                    </p>
                  )}

                  <div className="flex items-center justify-end pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-violet-600 hover:bg-violet-500 rounded-xl transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D132B]"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
