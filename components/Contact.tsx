import React, { useId, useState } from 'react';
import { ArrowRight, Dribbble, Github, Linkedin, Mail } from 'lucide-react';

const EMAIL = 'hello@avachen.design';

export const Contact = () => {
  const nameId = useId();
  const emailId = useId();
  const messageId = useId();

  const [status, setStatus] = useState<'idle' | 'sent'>('idle');

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const name = (formData.get('name') || '').toString().trim();
    const fromEmail = (formData.get('email') || '').toString().trim();
    const message = (formData.get('message') || '').toString().trim();

    const subject = encodeURIComponent(`Portfolio inquiry${name ? ` from ${name}` : ''}`);
    const body = encodeURIComponent(
      `${message}\n\n---\nName: ${name || '(not provided)'}\nEmail: ${fromEmail || '(not provided)'}`
    );

    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setStatus('sent');
  };

  return (
    <section id="contact" aria-labelledby="contact-title">
      <div className="px-5 sm:px-8 py-16 sm:py-20">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <h2 id="contact-title" className="text-2xl sm:text-3xl font-semibold tracking-tight">
              Contact
            </h2>
            <p className="mt-3 text-neutral-300 max-w-2xl leading-relaxed">
              Have a project in mind? Send a message and I'll respond within 1–2 business days.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-neutral-200 hover:bg-white/10 hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              aria-label="Send an email"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-neutral-200 hover:bg-white/10 hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://dribbble.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-neutral-200 hover:bg-white/10 hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              aria-label="Dribbble"
            >
              <Dribbble className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-neutral-200 hover:bg-white/10 hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7">
            <form onSubmit={onSubmit} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor={nameId} className="block text-sm text-neutral-200">
                    Name
                  </label>
                  <input
                    id={nameId}
                    name="name"
                    autoComplete="name"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-brand-orange/60"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor={emailId} className="block text-sm text-neutral-200">
                    Email
                  </label>
                  <input
                    id={emailId}
                    name="email"
                    type="email"
                    autoComplete="email"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-brand-orange/60"
                    placeholder="you@company.com"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor={messageId} className="block text-sm text-neutral-200">
                  Message
                </label>
                <textarea
                  id={messageId}
                  name="message"
                  rows={6}
                  required
                  className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-brand-orange/60"
                  placeholder="Tell me a bit about what you're building and how I can help."
                />
              </div>

              <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-full bg-brand-orange text-black px-6 py-3 text-base font-medium hover:bg-orange-500 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Send message
                  <ArrowRight className="ml-2 w-4 h-4" />
                </button>

                <p aria-live="polite" className="text-sm text-neutral-400">
                  {status === 'sent' ? 'Your email client should open automatically.' : `Or email directly: ${EMAIL}`}
                </p>
              </div>
            </form>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 h-full">
              <h3 className="text-sm font-mono uppercase tracking-widest text-neutral-300">What I can help with</h3>
              <ul className="mt-5 space-y-3 text-neutral-300">
                <li>• Product UI/UX and rapid prototyping</li>
                <li>• Design systems and token strategy</li>
                <li>• Responsive marketing pages</li>
                <li>• Accessibility reviews</li>
              </ul>

              <div className="mt-10 rounded-xl border border-white/10 bg-black/30 p-4">
                <div className="text-xs font-mono uppercase tracking-widest text-neutral-400">Based in</div>
                <div className="mt-1 text-sm text-neutral-200">San Francisco · Remote-friendly</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
