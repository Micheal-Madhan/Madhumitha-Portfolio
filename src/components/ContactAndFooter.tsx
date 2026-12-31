import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  Phone,
  Mail,
  MapPin,
  Copy,
  Check,
  Download,
  Send,
  Linkedin,
  Github,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ContactAndFooter() {
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [messageText, setMessageText] = useState('');
  const [formNotice, setFormNotice] = useState<string | null>(null);

  const handleCopy = async (value: string, field: 'phone' | 'email') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      setCopiedField(null);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !messageText.trim()) {
      setFormNotice('Please complete your name, email, and message before sending.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName.trim()}`);
    const body = encodeURIComponent(
      `Name: ${senderName.trim()}\nEmail: ${senderEmail.trim()}\n\n${messageText.trim()}`
    );
    window.location.href = `mailto:${PROFILE.contact.email}?subject=${subject}&body=${body}`;
    setFormNotice('Your email client has been opened with your message ready to send.');
    setSenderName('');
    setSenderEmail('');
    setMessageText('');
  };

  return (
    <>
      <section id="contact" className="py-16 sm:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Contact Information & Resume CTA */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 space-y-6"
            >
              <div>
                <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#0F766E] mb-2">
                  09. Placements &amp; Collaborations
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#0C1717]">
                  Get in Touch
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#526664]">
                  Actively seeking UI/UX Design, Web Development, Frontend, and Data
                  Analytics roles, as well as creative and cultural collaborations.
                </p>
              </div>

              {/* Contact Cards */}
              <div className="space-y-3.5">
                {/* Phone */}
                <div className="rounded-xl bg-[#F6F9F8] border border-[#0F766E]/12 p-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-white border border-[#0F766E]/12 flex items-center justify-center shrink-0 text-[#0F766E]">
                      <Phone className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#526664]">Phone</p>
                      <a
                        href={PROFILE.contact.phoneHref}
                        className="text-sm font-semibold text-[#0C1717] hover:text-[#0F766E] tabular-nums transition-colors"
                      >
                        {PROFILE.contact.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.contact.phone, 'phone')}
                    aria-label="Copy phone number"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#0F766E]/12 text-xs font-medium text-[#0F766E] hover:border-[#0D9488] transition-colors shrink-0"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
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

                {/* Email */}
                <div className="rounded-xl bg-[#F6F9F8] border border-[#0F766E]/12 p-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-white border border-[#0F766E]/12 flex items-center justify-center shrink-0 text-[#0F766E]">
                      <Mail className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#526664]">Email</p>
                      <a
                        href={PROFILE.contact.emailHref}
                        className="block truncate text-sm font-semibold text-[#0C1717] hover:text-[#0F766E] transition-colors"
                      >
                        {PROFILE.contact.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.contact.email, 'email')}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#0F766E]/12 text-xs font-medium text-[#0F766E] hover:border-[#0D9488] transition-colors shrink-0"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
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

                {/* Location */}
                <div className="rounded-xl bg-[#F6F9F8] border border-[#0F766E]/12 p-4 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-white border border-[#0F766E]/12 flex items-center justify-center shrink-0 text-[#0F766E]">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#526664]">Location</p>
                    <p className="text-sm font-semibold text-[#0C1717]">
                      {PROFILE.contact.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Download Resume Card */}
              <div className="rounded-2xl bg-[#0C1717] text-white p-6 border border-[#0D9488]/35 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#2DD4BF]">Latest Resume · UI/UX Edition</p>
                    <p className="mt-0.5 font-serif text-xl font-bold">
                      Madhumitha M — UI/UX Resume
                    </p>
                  </div>
                  <a
                    href={PROFILE.resumeUrl}
                    download={PROFILE.resumeFileName}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#0C1717] bg-[#2DD4BF] hover:bg-[#14B8A6] rounded-xl transition-colors whitespace-nowrap shrink-0"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Download PDF</span>
                  </a>
                </div>
                <div className="pt-3 border-t border-white/12 flex items-center justify-between gap-2 text-xs">
                  <span className="text-[#D7E5E3]/80">Looking for the general CSE version?</span>
                  <a
                    href={PROFILE.generalResumeUrl}
                    download={PROFILE.generalResumeFileName}
                    className="font-semibold text-[#2DD4BF] hover:underline whitespace-nowrap shrink-0"
                  >
                    CSE Resume PDF
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Right: Inquiry Form */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl bg-[#F6F9F8] border border-[#0F766E]/12 p-6 sm:p-8 shadow-[0_10px_30px_-15px_rgba(9,19,20,0.08)] space-y-5"
              >
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0C1717]">
                    Send a Message
                  </h3>
                  <p className="mt-1 text-sm text-[#526664]">
                    Reach out regarding full-time roles, internships, or project inquiries.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#0C1717] mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Recruiter or collaborator name"
                      className="w-full rounded-xl bg-white border border-[#0F766E]/15 px-4 py-2.5 text-sm text-[#0C1717] placeholder:text-[#526664]/55 focus:outline-none focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/15 transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#0C1717] mb-1.5"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full rounded-xl bg-white border border-[#0F766E]/15 px-4 py-2.5 text-sm text-[#0C1717] placeholder:text-[#526664]/55 focus:outline-none focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/15 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#0C1717] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    placeholder="Share role details, project scope, or schedule a conversation..."
                    className="w-full rounded-xl bg-white border border-[#0F766E]/15 px-4 py-3 text-sm text-[#0C1717] placeholder:text-[#526664]/55 focus:outline-none focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/15 transition-colors resize-y"
                  />
                </div>

                {formNotice && (
                  <p
                    role="status"
                    className="text-xs font-medium text-[#0F766E] bg-white border border-[#0F766E]/15 rounded-lg px-4 py-2.5"
                  >
                    {formNotice}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488]"
                  >
                    <Send className="w-4 h-4 text-[#2DD4BF]" aria-hidden="true" />
                    <span>Compose Email</span>
                  </button>

                  <div className="flex items-center gap-3 text-xs text-[#526664]">
                    <a
                      href={PROFILE.contact.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-[#0F766E] transition-colors"
                    >
                      <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>LinkedIn</span>
                    </a>
                    <span aria-hidden="true" className="text-[#0D9488]">
                      ·
                    </span>
                    <a
                      href={PROFILE.contact.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-[#0F766E] transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                    <span aria-hidden="true" className="text-[#0D9488]">
                      ·
                    </span>
                    <a
                      href={PROFILE.contact.behanceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#0F766E] transition-colors font-semibold"
                    >
                      <span>Behance</span>
                    </a>
                  </div>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#091314] text-white border-t border-[#2DD4BF]/25 py-10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="font-serif text-xl font-bold tracking-tight text-white">
              MADHUMITHA M
            </p>
            <p className="mt-1 text-sm italic font-serif text-[#2DD4BF]">
              “Designed with passion for technology and art.”
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center justify-center gap-6 text-xs text-[#BBD0CD]">
            <a href="#about" className="hover:text-[#2DD4BF] transition-colors">
              About
            </a>
            <a href="#education" className="hover:text-[#2DD4BF] transition-colors">
              Education
            </a>
            <a href="#skills" className="hover:text-[#2DD4BF] transition-colors">
              Skills
            </a>
            <a href="#projects" className="hover:text-[#2DD4BF] transition-colors">
              Projects
            </a>
            <a href="#dance" className="hover:text-[#2DD4BF] transition-colors">
              Bharatanatyam
            </a>
            <a href="#contact" className="hover:text-[#2DD4BF] transition-colors">
              Contact
            </a>
          </nav>

          <p className="text-xs text-[#BBD0CD]/80">
            © 2025 Madhumitha M · Chennai, Tamil Nadu
          </p>
        </div>
      </footer>
    </>
  );
}
