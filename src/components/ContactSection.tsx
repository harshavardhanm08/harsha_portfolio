import { useForm, ValidationError } from '@formspree/react';
import {
  Mail,
  Github,
  Linkedin,
  Send,
  FileText,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import { profile } from '../data/profile';
import { Reveal, SectionHeader } from './MotionPrimitives';

export function ContactSection() {
  const [state, handleSubmit, reset] = useForm('xrpkoyyw');

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader
          eyebrow="Contact"
          title="Let's build something intelligent"
          subtitle="Open to AI/ML internships, software engineering roles, and ambitious collaborations."
        />

        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Direct Channels */}
          <Reveal className="lg:col-span-5 space-y-4">
            <a
              href={`mailto:${profile.links.email}`}
              className="glass-panel glass-panel-hover flex min-h-[68px] items-center gap-4 rounded-2xl p-5"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                <Mail className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-mono-label uppercase text-slate-400">Email</p>
                <p className="truncate text-sm font-medium text-white">{profile.links.email}</p>
              </div>
            </a>

            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel glass-panel-hover flex min-h-[68px] items-center gap-4 rounded-2xl p-5"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white">
                <Github className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-mono-label uppercase text-slate-400">GitHub</p>
                <p className="truncate text-sm font-medium text-white">
                  github.com/harshavardhanm08
                </p>
              </div>
            </a>

            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel glass-panel-hover flex min-h-[68px] items-center gap-4 rounded-2xl p-5"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/10 text-violet-300">
                <Linkedin className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-mono-label uppercase text-slate-400">LinkedIn</p>
                <p className="truncate text-sm font-medium text-white">
                  Harsha Vardhan Maradana
                </p>
              </div>
            </a>

            {profile.links.resumePdf && (
              <a
                href={profile.links.resumePdf}
                download
                className="glass-panel glass-panel-hover flex min-h-[68px] items-center gap-4 rounded-2xl p-5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                  <FileText className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono-label uppercase text-slate-400">Resume</p>
                  <p className="truncate text-sm font-medium text-white">Download PDF</p>
                </div>
              </a>
            )}
          </Reveal>

          {/* Formspree React Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="glass-panel rounded-2xl p-6 sm:p-8">
              {state.succeeded ? (
                <div className="py-8 text-center space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/35 bg-emerald-500/15 text-emerald-300">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Message sent to Harsha!
                  </h3>
                  <p className="mx-auto max-w-md text-sm text-slate-300 leading-relaxed">
                    Thanks for reaching out. I&apos;ve received your message and will get back to
                    you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={reset}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-2 text-xs font-medium text-slate-200 hover:border-cyan-400/50 hover:text-white transition-colors cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-mono-label uppercase tracking-wider text-slate-300"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        required
                        placeholder="Your name"
                        className="w-full min-h-[46px] rounded-xl border border-white/15 bg-white/5 px-4 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                      />
                      <ValidationError
                        prefix="Name"
                        field="name"
                        errors={state.errors}
                        className="text-xs text-rose-400"
                      />
                    </div>
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-mono-label uppercase tracking-wider text-slate-300"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        required
                        placeholder="you@company.com"
                        className="w-full min-h-[46px] rounded-xl border border-white/15 bg-white/5 px-4 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                      />
                      <ValidationError
                        prefix="Email"
                        field="email"
                        errors={state.errors}
                        className="text-xs text-rose-400"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-mono-label uppercase tracking-wider text-slate-300"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      placeholder="Tell me about the role, project, or idea..."
                      className="w-full rounded-xl border border-white/15 bg-white/5 p-4 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                    />
                    <ValidationError
                      prefix="Message"
                      field="message"
                      errors={state.errors}
                      className="text-xs text-rose-400"
                    />
                  </div>

                  {state.errors && state.errors.getFormErrors().length > 0 && (
                    <p className="text-xs text-rose-400">
                      Something went wrong sending your message. Please try again or email directly.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={state.submitting}
                    className="btn-shine inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-8 py-3 text-sm font-semibold text-slate-950 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                  >
                    {state.submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Send to Harsha
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
