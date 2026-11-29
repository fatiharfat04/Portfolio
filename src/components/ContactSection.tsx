import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, Github, Instagram, Linkedin, Mail, Send } from 'lucide-react';
import { SocialLinks } from '../types/portfolio';
import { CloudDoodle, HandArrow, SketchUnderline, StarDoodle, WashiTape } from './Doodles';

interface ContactSectionProps {
  socials: SocialLinks;
  personName: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ socials, personName }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(socials.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback not needed
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const handleResetForm = () => {
    setName('');
    setEmail('');
    setMessage('');
    setSubmitted(false);
  };

  return (
    <section id="contact" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Handwritten Invite & Social Channels */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <span className="font-hand text-2xl font-semibold text-[#4E593E]">
              Page 07 · Say Hello
            </span>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold leading-tight text-[#1E3B2F] text-balance">
              Let&apos;s Create Something Together!
            </h2>
            <SketchUnderline className="w-56 h-3 mt-1" />

            <p className="mt-4 text-base leading-relaxed text-[#1E3B2F]/85">
              Whether you have an internship opportunity, a weekend hackathon idea, or want to swap
              UI sketches over coffee, my sketchbook inbox is always open.
            </p>

            {/* Contact Links */}
            <div className="mt-7 space-y-3">
              <div className="sketch-card-soft flex items-center justify-between gap-3 p-3.5">
                <a
                  href={`mailto:${socials.email}`}
                  className="flex items-center gap-3 min-w-0 text-sm font-semibold text-[#1E3B2F] hover:text-[#4E593E]"
                >
                  <Mail className="w-5 h-5 text-[#4E593E] shrink-0" aria-hidden="true" />
                  <span className="truncate">{socials.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1 rounded-lg border border-[#1E3B2F]/25 bg-[#F5F0E6] px-2.5 py-1.5 text-xs font-semibold text-[#1E3B2F] hover:bg-[#C8B48A]/45 cursor-pointer shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <a
                  href={socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sketch-card-soft flex items-center justify-center gap-2 p-3 text-sm font-semibold text-[#1E3B2F] hover:bg-[#C8B48A]/30 transition-colors"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sketch-card-soft flex items-center justify-center gap-2 p-3 text-sm font-semibold text-[#1E3B2F] hover:bg-[#C8B48A]/30 transition-colors"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sketch-card-soft flex items-center justify-center gap-2 p-3 text-sm font-semibold text-[#1E3B2F] hover:bg-[#C8B48A]/30 transition-colors"
                >
                  <Instagram className="w-4 h-4" aria-hidden="true" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>

            {/* Decorative Sketch Note */}
            <div className="mt-7 hidden lg:flex items-center gap-4">
              <CloudDoodle className="w-16 h-10" />
              <HandArrow className="w-14 h-9" />
              <span className="font-hand text-xl text-[#4E593E]">
                Drop a note on the postcard →
              </span>
            </div>
          </motion.div>

          {/* Right Column: Postcard Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="relative sketch-card p-6 sm:p-8">
              <WashiTape className="absolute -top-3 right-10 rotate-2 z-10" />
              <div className="pointer-events-none absolute -bottom-4 -right-4 hidden sm:block">
                <StarDoodle className="w-8 h-8" />
              </div>

              {submitted ? (
                <div className="py-8 text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#1E3B2F] bg-[#C8B48A]/55">
                    <Check className="w-7 h-7 text-[#1E3B2F]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#1E3B2F]">
                    Note tucked into my inbox!
                  </h3>
                  <p className="mt-2 max-w-md mx-auto text-sm sm:text-base text-[#1E3B2F]/80">
                    Thanks for writing, {name}. {personName} will get back to {email} shortly.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a
                      href={`mailto:${socials.email}?subject=${encodeURIComponent(
                        `Portfolio Message from ${name}`,
                      )}&body=${encodeURIComponent(message)}`}
                      className="sketch-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="sketch-btn-secondary px-5 py-2.5 text-sm font-semibold cursor-pointer"
                    >
                      Send Another Note
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex items-center justify-between border-b border-dashed border-[#1E3B2F]/20 pb-3">
                    <span className="font-hand text-2xl font-bold text-[#1E3B2F]">
                      Postcard to {personName}
                    </span>
                    <span className="text-xs font-medium text-[#4E593E]">
                      Typically replies in 24h
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-[#1E3B2F] mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Budi Santoso"
                        className="w-full rounded-xl border-2 border-[#1E3B2F]/30 bg-[#F5F0E6]/65 px-3.5 py-2.5 text-sm text-[#1E3B2F] placeholder:text-[#4E593E]/65 focus:border-[#1E3B2F] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-semibold text-[#1E3B2F] mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@domain.com"
                        className="w-full rounded-xl border-2 border-[#1E3B2F]/30 bg-[#F5F0E6]/65 px-3.5 py-2.5 text-sm text-[#1E3B2F] placeholder:text-[#4E593E]/65 focus:border-[#1E3B2F] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-[#1E3B2F] mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about your project, team, or coffee meetup idea..."
                      className="w-full rounded-xl border-2 border-[#1E3B2F]/30 bg-[#F5F0E6]/65 px-3.5 py-2.5 text-sm text-[#1E3B2F] placeholder:text-[#4E593E]/65 focus:border-[#1E3B2F] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="sketch-btn-primary inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
