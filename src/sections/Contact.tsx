import { useState, type FormEvent } from 'react';
import { Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { profileData } from '../data/profile';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SpotlightCard } from '../components/ui/SpotlightCard';

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [botField, setBotField] = useState('');
  const prefersReducedMotion = useReducedMotion();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitState === 'submitting') return;

    setSubmitState('submitting');

    const payload = new URLSearchParams({
      'form-name': 'contact',
      'bot-field': botField,
      name,
      email,
      message,
    });

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: payload.toString(),
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      setSubmitState('success');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setSubmitState('error');
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <SectionHeader
          index="07"
          label="CONTACT"
          title="Get in Touch"
          subtitle="Open to internship, full-time, and research opportunities."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="space-y-4 lg:col-span-5"
          >
            <SpotlightCard className="p-6">
              <span className="font-mono text-xs uppercase tracking-wider text-accent">
                Direct Email
              </span>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${profileData.email}`}
                  className="inline-flex items-center gap-2 font-mono text-sm font-medium text-text-primary transition-colors hover:text-accent"
                >
                  <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>{profileData.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-bg-elevated px-3 py-1.5 font-mono text-xs font-medium text-text-primary transition-colors hover:border-accent hover:text-accent"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </SpotlightCard>

            <SpotlightCard className="p-6">
              <span className="font-mono text-xs uppercase tracking-wider text-accent">
                Profiles
              </span>
              <div className="mt-3 flex flex-col gap-3">
                {profileData.socials.map((social) => {
                  const Icon = social.kind === 'github' ? Github : Linkedin;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-lg border border-border bg-bg-elevated/60 px-4 py-3 text-sm font-semibold text-text-primary transition-colors hover:border-accent hover:text-accent"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                        <span>{social.label}</span>
                      </span>
                      <span className="font-mono text-xs text-text-muted">↗</span>
                    </a>
                  );
                })}
              </div>
            </SpotlightCard>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="p-6 sm:p-8">
              <form
                name="contact"
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                className="space-y-5"
              >
                <input type="hidden" name="form-name" value="contact" />

                <p className="hidden">
                  <label>
                    Do not fill this out if you are human:
                    <input
                      name="bot-field"
                      value={botField}
                      onChange={(e) => setBotField(e.target.value)}
                    />
                  </label>
                </p>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs uppercase tracking-wider text-text-secondary"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-2 w-full rounded-lg border border-border-strong bg-bg-elevated px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs uppercase tracking-wider text-text-secondary"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-2 w-full rounded-lg border border-border-strong bg-bg-elevated px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs uppercase tracking-wider text-text-secondary"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message..."
                    className="mt-2 w-full rounded-lg border border-border-strong bg-bg-elevated px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={submitState === 'submitting'}
                    className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-bold text-[#070B10] transition-colors hover:bg-accent-hover disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {submitState === 'submitting' ? 'Sending...' : 'Send Message'}
                    </span>
                  </button>

                  {submitState === 'success' && (
                    <p role="status" className="font-mono text-xs text-accent">
                      Message sent! Thank you for reaching out.
                    </p>
                  )}

                  {submitState === 'error' && (
                    <p role="alert" className="font-mono text-xs text-accent-warm">
                      Could not send right now. Please email {profileData.email} directly.
                    </p>
                  )}
                </div>
              </form>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
