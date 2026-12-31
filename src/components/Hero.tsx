import { useState } from 'react';
import { motion } from 'motion/react';
import { Download, Mail, Phone, Linkedin, Github, ArrowRight, User } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const HERO_METRICS = [
  { value: '8.32', label: 'B.Tech CSE CGPA (2021–2025)' },
  { value: 'Feb 2025', label: 'UI/UX Intern · Tarcin Robotics' },
  { value: '9', label: 'Animated UI/UX Mini-Designs' },
  { value: '2018', label: 'Bharatanatyam Arangetram' },
];

const MARQUEE_ITEMS = [
  'UI/UX Design',
  'Motion & Micro-Interactions',
  'Responsive Web Design',
  'Interactive Prototypes',
  'Data Analytics',
  'Python & Java',
  'Classical Bharatanatyam',
  'Design Systems',
];

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="relative overflow-hidden bg-[#091314] text-white">
      {/* Subtle architectural dark grid + gentle drifting aqua orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #2DD4BF 1px, transparent 1px), linear-gradient(to bottom, #2DD4BF 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
        <motion.div
          animate={{ x: [0, 32, -14, 0], y: [0, -20, 22, 0], scale: [1, 1.08, 0.96, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-24 right-[-6%] w-[480px] h-[480px] rounded-full bg-[#14B8A6]/18 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -26, 20, 0], y: [0, 24, -18, 0], scale: [1, 0.94, 1.08, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-32 left-[-8%] w-[440px] h-[440px] rounded-full bg-[#0F766E]/25 blur-3xl"
        />
      </div>

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 lg:pt-16 lg:pb-16">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Bold Editorial Hierarchy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#2DD4BF] mb-3">
              {PROFILE.title}
            </p>

            <h1 className="font-serif text-[clamp(2.75rem,5.4vw,4.75rem)] leading-[1.02] font-bold tracking-tight text-white text-balance">
              {PROFILE.name}
            </h1>

            <p className="mt-4 text-base sm:text-lg font-medium text-[#D7E5E3]">
              {PROFILE.tagline}
            </p>

            <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-[#BBD0CD] max-w-xl">
              Designing clear, user-friendly digital experiences backed by hands-on UI/UX
              internship exposure at Tarcin Robotics, responsive web development, and
              years of classical Bharatanatyam discipline.
            </p>

            {/* Primary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <motion.a
                whileTap={{ scale: 0.96 }}
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-[#091314] bg-[#2DD4BF] hover:bg-[#5EEAD4] rounded-xl shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download UI/UX Resume</span>
              </motion.a>

              <motion.a
                whileTap={{ scale: 0.96 }}
                href="#uiux-designs"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-white/[0.06] backdrop-blur-sm border border-[#2DD4BF]/30 hover:border-[#2DD4BF] hover:bg-white/[0.1] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF]"
              >
                <span>Explore UI/UX Designs</span>
                <ArrowRight className="w-4 h-4 text-[#2DD4BF]" aria-hidden="true" />
              </motion.a>
            </div>

            {/* Social Links: Email, Phone, LinkedIn, GitHub */}
            <div className="mt-8 pt-6 border-t border-white/12 flex flex-wrap items-center gap-3">
              <span className="text-xs font-medium text-[#BBD0CD] mr-1">Connect:</span>

              <a
                href={PROFILE.contact.emailHref}
                aria-label="Send email to Madhumitha M"
                title={PROFILE.contact.email}
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/[0.06] border border-white/12 text-[#2DD4BF] hover:bg-[#2DD4BF] hover:text-[#091314] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF]"
              >
                <Mail className="w-4 h-4" />
              </a>

              <a
                href={PROFILE.contact.phoneHref}
                aria-label="Call Madhumitha M"
                title={PROFILE.contact.phone}
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/[0.06] border border-white/12 text-[#2DD4BF] hover:bg-[#2DD4BF] hover:text-[#091314] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF]"
              >
                <Phone className="w-4 h-4" />
              </a>

              <a
                href={PROFILE.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile of Madhumitha M"
                title="LinkedIn"
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/[0.06] border border-white/12 text-[#2DD4BF] hover:bg-[#2DD4BF] hover:text-[#091314] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF]"
              >
                <Linkedin className="w-4 h-4" />
              </a>

              <a
                href={PROFILE.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile of Madhumitha M"
                title="GitHub"
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/[0.06] border border-white/12 text-[#2DD4BF] hover:bg-[#2DD4BF] hover:text-[#091314] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF]"
              >
                <Github className="w-4 h-4" />
              </a>

              <a
                href={PROFILE.contact.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Behance portfolio of Madhumitha M"
                title="Behance"
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/[0.06] border border-white/12 text-[#2DD4BF] hover:bg-[#2DD4BF] hover:text-[#091314] text-xs font-bold tracking-tight transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF]"
              >
                Bē
              </a>
            </div>
          </motion.div>

          {/* Right Column: Matching-Height Portrait Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
            className="lg:col-span-5 flex"
          >
            <div className="relative w-full min-h-[380px] sm:min-h-[460px] lg:min-h-[500px] rounded-2xl overflow-hidden border border-[#2DD4BF]/30 bg-[#112222] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.55)]">
              {!imgError ? (
                <img
                  src={PROFILE.profileImage}
                  alt="Portrait of Madhumitha M, Computer Science graduate and Bharatanatyam dancer"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-[#112222] text-[#2DD4BF] p-8 text-center">
                  <User className="w-12 h-12 mb-3 text-[#2DD4BF]" />
                  <p className="font-serif text-xl font-semibold text-white">Madhumitha M</p>
                  <p className="text-xs text-[#BBD0CD] mt-1">B.Tech CSE · Chennai</p>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#091314]/85 via-[#091314]/30 to-transparent"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                <div className="text-xs font-medium tracking-wide">
                  Velachery, Chennai
                </div>
                <div className="text-xs text-[#2DD4BF] font-medium">
                  CSE Graduate · Class of 2025
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Highlight Strip below the split */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.16 }}
          className="mt-10 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          {HERO_METRICS.map((item) => (
            <motion.div
              key={item.label}
              whileHover={{ y: -3 }}
              className="rounded-xl bg-white/[0.05] backdrop-blur-md border border-white/12 hover:border-[#2DD4BF]/45 px-5 py-4 transition-colors"
            >
              <div className="font-serif text-2xl sm:text-3xl font-bold text-[#2DD4BF] tabular-nums">
                {item.value}
              </div>
              <div className="mt-1 text-xs sm:text-sm text-[#D7E5E3]">{item.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div className="border-y border-white/10 bg-[#0C1717] py-3 overflow-hidden">
        <div className="animate-marquee items-center gap-8 text-xs sm:text-sm font-medium text-[#BBD0CD]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((text, idx) => (
            <span key={`${text}-${idx}`} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{text}</span>
              <span aria-hidden="true" className="text-[#2DD4BF]">
                ·
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
