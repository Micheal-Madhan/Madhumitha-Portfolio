import { motion } from 'motion/react';
import {
  GraduationCap,
  Compass,
  Languages as LanguagesIcon,
  Briefcase,
  CheckCircle2,
} from 'lucide-react';
import { PROFILE, INTERNSHIPS, EDUCATION, STRENGTHS, LANGUAGES } from '../data/portfolioData';

export default function AboutAndEducation() {
  return (
    <section id="about" className="py-16 sm:py-24 bg-[#F6F9F8]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* About Me + Strengths & Languages */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Professional Summary */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#0F766E] mb-2">
              01. Profile &amp; Philosophy
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#0C1717] text-balance">
              About Me
            </h2>

            <div className="mt-6 rounded-2xl bg-white/85 backdrop-blur-md border border-[#0F766E]/12 p-6 sm:p-8 shadow-[0_10px_30px_-15px_rgba(9,19,20,0.08)]">
              <p className="text-base sm:text-[17px] leading-[1.75] text-[#243635]">
                {PROFILE.summary}
              </p>

              {/* Languages Row (Clean unboxed metadata separated by dividers) */}
              <div className="mt-8 pt-6 border-t border-[#0F766E]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0C1717]">
                  <LanguagesIcon className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
                  <span>Languages</span>
                </div>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#526664]">
                  {LANGUAGES.map((lang, idx) => (
                    <div key={lang.name} className="flex items-center gap-2">
                      {idx > 0 && (
                        <span aria-hidden="true" className="hidden sm:inline text-[#0D9488]">
                          ·
                        </span>
                      )}
                      <span className="font-semibold text-[#0C1717]">{lang.name}</span>
                      <span className="text-xs text-[#526664]">({lang.proficiency})</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Core Strengths */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wide text-[#0F766E] mb-2">
              <Compass className="w-4 h-4" aria-hidden="true" />
              <span>Personal Strengths</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0C1717]">
              Core Attributes
            </h3>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
              {STRENGTHS.map((strength, idx) => (
                <div
                  key={strength.title}
                  className="rounded-xl bg-white/80 backdrop-blur-md border border-[#0F766E]/10 px-5 py-4 transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#0D9488]/50"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="font-serif text-lg font-bold text-[#0C1717]">
                      {strength.title}
                    </h4>
                    <span className="text-xs font-medium text-[#0F766E] tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#526664]">
                    {strength.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Internship Experience Section */}
        <div id="experience" className="pt-4 border-t border-[#0F766E]/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#0F766E] mb-2">
                02. Practical Industry Exposure
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#0C1717]">
                Internship Experience
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 text-sm text-[#526664]">
              <Briefcase className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
              <span>UI/UX Design &amp; Usability Practice</span>
            </div>
          </div>

          <div className="space-y-5">
            {INTERNSHIPS.map((intern) => (
              <motion.article
                key={`${intern.company}-${intern.period}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl bg-white/90 backdrop-blur-md border border-[#0D9488]/35 p-6 sm:p-8 shadow-[0_10px_28px_-14px_rgba(9,19,20,0.09)] flex flex-col lg:flex-row lg:items-start justify-between gap-6"
              >
                <div className="space-y-3 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#526664]">
                    <span className="text-[#0F766E] font-semibold">{intern.period}</span>
                    <span aria-hidden="true" className="text-[#0D9488]">
                      ·
                    </span>
                    <span>{intern.location}</span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0C1717]">
                    {intern.role}
                  </h3>
                  <p className="text-sm sm:text-base font-semibold text-[#0F766E]">
                    {intern.company}, {intern.location}
                  </p>
                  <ul className="pt-2 space-y-2">
                    {intern.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#243635]"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:text-right shrink-0 lg:max-w-[260px] pt-2 lg:pt-0 border-t lg:border-t-0 border-[#0F766E]/10">
                  <p className="text-xs font-semibold text-[#0C1717] mb-2">Focus Areas</p>
                  <p className="text-xs leading-relaxed text-[#526664]">
                    {intern.focusAreas.join(' · ')}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Education Section */}
        <div id="education" className="pt-4 border-t border-[#0F766E]/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#0F766E] mb-2">
                03. Academic Foundation
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#0C1717]">
                Education
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 text-sm text-[#526664]">
              <GraduationCap className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
              <span>Computer Science &amp; Engineering · Chennai &amp; Thanjavur</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {EDUCATION.map((edu, index) => (
              <motion.article
                key={`${edu.institution}-${index}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between rounded-2xl bg-white/85 backdrop-blur-md border border-[#0F766E]/12 p-6 sm:p-7 shadow-[0_8px_24px_-12px_rgba(9,19,20,0.08)] hover:border-[#0D9488]/60 transition-colors duration-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#526664]">
                    <span className="tabular-nums">{edu.period}</span>
                    <span aria-hidden="true" className="text-[#0D9488]">
                      ·
                    </span>
                    <span>{edu.location}</span>
                  </div>

                  <h3 className="mt-3 font-serif text-xl sm:text-2xl font-bold leading-snug text-[#0C1717]">
                    {edu.degree}
                  </h3>

                  <p className="mt-2 text-sm font-medium text-[#0F766E] leading-relaxed">
                    {edu.institution}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#0F766E]/10 flex items-baseline justify-between">
                  <span className="text-xs font-medium text-[#526664]">
                    {edu.scoreLabel}
                  </span>
                  <span className="font-serif text-2xl font-bold text-[#0F766E] tabular-nums">
                    {edu.scoreValue}
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
