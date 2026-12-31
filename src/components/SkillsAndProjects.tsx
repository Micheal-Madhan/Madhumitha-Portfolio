import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Code2,
  Palette,
  Terminal,
  Server,
  Database,
  Coffee,
  BarChart3,
  PieChart,
  Layers,
  MonitorSmartphone,
  Award,
  ArrowUpRight,
  X,
  CheckCircle2,
} from 'lucide-react';
import {
  TECHNICAL_SKILLS,
  PROJECTS,
  CERTIFICATIONS,
  type SkillItem,
  type ProjectItem,
} from '../data/portfolioData';

function SkillIcon({ iconKey }: { iconKey: SkillItem['iconKey'] }) {
  const iconClass = 'w-5 h-5 text-[#0F766E] group-hover:text-[#0F766E] transition-colors';
  switch (iconKey) {
    case 'code':
      return <Code2 className={iconClass} />;
    case 'palette':
      return <Palette className={iconClass} />;
    case 'python':
      return <Terminal className={iconClass} />;
    case 'server':
      return <Server className={iconClass} />;
    case 'database':
      return <Database className={iconClass} />;
    case 'coffee':
      return <Coffee className={iconClass} />;
    case 'chart':
      return <BarChart3 className={iconClass} />;
    case 'pie':
      return <PieChart className={iconClass} />;
    case 'layers':
      return <Layers className={iconClass} />;
    case 'monitor':
      return <MonitorSmartphone className={iconClass} />;
  }
}

export default function SkillsAndProjects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  return (
    <>
      {/* Technical Skills Section */}
      <section id="skills" className="py-16 sm:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#0F766E] mb-2">
              05. Technical Capabilities
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#0C1717] text-balance">
              Technical Skills
            </h2>
            <p className="mt-3 text-[15px] sm:text-base text-[#526664] leading-relaxed">
              Foundational engineering stack spanning full-stack web technologies,
              relational databases, data analytics, and human-centered UI/UX design.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
            {TECHNICAL_SKILLS.map((skill, idx) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4 }}
                className="group rounded-2xl bg-white/85 backdrop-blur-md border border-[#0F766E]/12 p-5 shadow-[0_6px_22px_-12px_rgba(9,19,20,0.08)] hover:border-[#0D9488]/70 hover:shadow-[0_14px_30px_-14px_rgba(15,118,110,0.16)] transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#EEF4F3] group-hover:bg-[#E6F4F2] border border-[#0F766E]/10 flex items-center justify-center transition-colors">
                    <SkillIcon iconKey={skill.iconKey} />
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-bold text-[#0C1717]">
                    {skill.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#0F766E]">
                    {skill.discipline}
                  </p>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#526664]">
                  {skill.focus}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects & Certifications Section */}
      <section id="projects" className="py-16 sm:py-24 bg-[#F6F9F8] border-t border-[#0F766E]/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Projects */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#0F766E] mb-2">
                  06. Engineering Work
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#0C1717]">
                  Selected Projects
                </h2>
              </div>
              <p className="text-sm text-[#526664] max-w-md">
                Applied academic and web engineering projects combining responsive UI/UX
                craft with structured database architecture.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
              {PROJECTS.map((project, idx) => (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="group rounded-2xl bg-white/90 backdrop-blur-md border border-[#0F766E]/12 p-7 sm:p-8 shadow-[0_10px_30px_-15px_rgba(9,19,20,0.1)] hover:border-[#0D9488]/65 transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 text-xs font-medium text-[#526664]">
                      <span className="text-[#0F766E] font-semibold tabular-nums">
                        Project {project.index}
                      </span>
                      <span>{project.category}</span>
                    </div>

                    <h3 className="mt-3 font-serif text-2xl sm:text-3xl font-bold text-[#0C1717] group-hover:text-[#0F766E] transition-colors">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#526664]">
                      {project.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {project.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm text-[#243635]"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#0F766E]/10 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#526664]">
                      {project.stack.map((tech, tIdx) => (
                        <span key={tech} className="inline-flex items-center gap-2.5">
                          {tIdx > 0 && (
                            <span aria-hidden="true" className="text-[#0D9488]">
                              ·
                            </span>
                          )}
                          <span>{tech}</span>
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#0F766E] bg-[#EEF4F3] hover:bg-[#0F766E] hover:text-white rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
                    >
                      <span>Project Overview</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div id="certifications" className="pt-4 border-t border-[#0F766E]/10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#0F766E] mb-2">
                  07. Verified Credentials
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#0C1717]">
                  Certifications
                </h2>
              </div>
              <div className="inline-flex items-center gap-2 text-sm text-[#526664]">
                <Award className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
                <span>Cloud, Databases &amp; Python Programming</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {CERTIFICATIONS.map((cert, idx) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-xl bg-white/85 backdrop-blur-md border border-[#0F766E]/12 p-5 sm:p-6 hover:border-[#0D9488]/60 transition-colors duration-150 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#526664]">
                      <span>{cert.issuer}</span>
                      <span className="text-[#0F766E] font-medium">{cert.domain}</span>
                    </div>
                    <h3 className="mt-2.5 font-serif text-xl font-bold text-[#0C1717] leading-snug">
                      {cert.title}
                    </h3>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Project Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-[#0C1717]/70 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-2xl bg-white border border-[#0D9488]/35 p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#0F766E]">
                    Project {selectedProject.index} · {selectedProject.category}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-[#0C1717]"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="w-9 h-9 rounded-lg bg-[#EEF4F3] text-[#0C1717] hover:bg-[#0F766E] hover:text-white flex items-center justify-center transition-colors shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#243635]">
                <div>
                  <h4 className="font-semibold text-[#0C1717] mb-1">Architecture &amp; Approach</h4>
                  <p className="text-[#526664]">{selectedProject.architectureNote}</p>
                </div>

                <div>
                  <h4 className="font-semibold text-[#0C1717] mb-1.5">Key Deliverables</h4>
                  <ul className="space-y-1.5">
                    {selectedProject.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-[#526664]">
                        <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-[#0C1717] mb-1">Outcome</h4>
                  <p className="text-[#526664]">{selectedProject.outcome}</p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#0F766E]/10 flex items-center justify-between gap-4">
                <div className="text-xs font-medium text-[#526664]">
                  {selectedProject.stack.join(' · ')}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg transition-colors shrink-0"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
