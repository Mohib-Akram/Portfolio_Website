import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, FileText, Sparkles, Users } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa6';
import { PORTFOLIO, type ProjectItem } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';
import { TiltCard } from '../ui/TiltCard';
import { FlowDiagram } from '../ui/FlowDiagram';
import { ChatMockup } from '../ui/ChatMockup';
import { BankCompareCard } from '../ui/BankCompareCard';
import { ExpenseDonutChart } from '../ui/ExpenseDonutChart';
import { MiniDashboardMockup } from '../ui/MiniDashboardMockup';
import {
  HISAAB_CHAT_MESSAGES,
  ProjectModal,
  SALES_AGENT_MESSAGES,
} from './ProjectModal';

const FILTER_CATEGORIES = [
  'All',
  'Hackathon',
  'AI & Automation',
  'Full-Stack',
  'Mobile',
  'Web',
] as const;

type FilterCategory = (typeof FILTER_CATEGORIES)[number];

interface ProjectsProps {
  onNotify: (msg: string) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onNotify }) => {
  const [filter, setFilter] = useState<FilterCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects = useMemo(() => {
    if (filter === 'All') return PORTFOLIO.projects;
    return PORTFOLIO.projects.filter((p) =>
      (p.categories as readonly string[]).includes(filter)
    );
  }, [filter]);

  const featuredProject = visibleProjects.find((p) => p.featured);
  const regularProjects = visibleProjects.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative z-10 py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Work"
          title="Projects built for real-world workflows"
          subtitle="Move across any card for 3D spotlight tilt, or click to explore full architecture diagrams, demos, and details."
        />

        {/* Category Filter Chips */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {FILTER_CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`relative px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                  active
                    ? 'text-white'
                    : 'text-text-muted hover:text-text border border-glass-border bg-glass-bg'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary shadow-glow -z-10"
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>

        {/* Featured Hisaab.Bot Card */}
        <AnimatePresence mode="popLayout">
          {featuredProject && (
            <motion.div
              key={featuredProject.id}
              id={`project-${featuredProject.id}`}
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4 }}
              className="mb-8"
            >
              <div className="featured-border">
                <TiltCard
                  maxTilt={2.5}
                  onClick={() => setSelectedProject(featuredProject)}
                  ariaLabel={`Open details for ${featuredProject.title}`}
                  className="rounded-[18px] bg-bg-secondary/95 backdrop-blur-xl p-6 sm:p-8 lg:p-10"
                >
                  {/* Ribbon */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary text-white font-mono text-[10px] uppercase tracking-wider shadow-glow">
                      <Sparkles className="w-3.5 h-3.5" />
                      Featured • Hackathon Project
                    </span>
                    <span className="font-mono text-xs text-accent-secondary">
                      {featuredProject.event}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Left details */}
                    <div className="lg:col-span-7 space-y-5">
                      <div>
                        <h3 className="font-display text-3xl sm:text-4xl font-bold text-text">
                          {featuredProject.title}
                        </h3>
                        <p className="mt-1 text-base sm:text-lg text-accent-secondary font-medium">
                          {featuredProject.subtitle}
                        </p>
                        <p className="mt-2 font-mono text-xs sm:text-sm text-text-muted italic">
                          “{featuredProject.tagline}”
                        </p>
                      </div>

                      <p className="text-sm sm:text-base text-text-muted leading-relaxed">
                        {featuredProject.overview}
                      </p>

                      {/* Team of 6 initials avatars with hover names */}
                      {featuredProject.team && (
                        <div>
                          <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-text-subtle mb-2.5">
                            <Users className="w-3.5 h-3.5 text-accent-secondary" />
                            Built by Team of 6
                          </p>
                          <div className="flex flex-wrap items-center -space-x-2">
                            {featuredProject.team.map((member) => (
                              <div
                                key={member.name}
                                className="group relative"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <span className="w-9 h-9 rounded-full bg-gradient-to-br from-accent-primary to-accent-secondary border-2 border-bg-secondary flex items-center justify-center text-[11px] font-bold text-white shadow-md cursor-default transition-transform group-hover:-translate-y-1 group-hover:z-20">
                                  {member.initials}
                                </span>
                                <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md bg-bg-primary border border-accent-secondary/40 text-[10px] text-text whitespace-nowrap z-30 shadow-lg">
                                  {member.name}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Two-path animated flow diagram */}
                      <FlowDiagram
                        compact
                        paths={[
                          {
                            label: 'Path 1 • WhatsApp',
                            color: '#22D3EE',
                            steps: [
                              'WhatsApp',
                              'Webhook',
                              'Groq AI',
                              'Supabase',
                              'Reply',
                            ],
                          },
                          {
                            label: 'Path 2 • Auto Gmail Sync',
                            color: '#8B5CF6',
                            steps: [
                              'node-cron (5m)',
                              'Gmail API',
                              'Bank Filter',
                              'Groq AI',
                              'P2P Alert',
                            ],
                          },
                        ]}
                      />

                      {/* Tech pills */}
                      <div className="flex flex-wrap gap-2">
                        {featuredProject.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[11px] px-2.5 py-1 rounded-lg border border-glass-border bg-glass-bg text-text-muted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Quick action links */}
                      <div
                        className="flex flex-wrap items-center gap-3 pt-1"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <a
                          href="https://hisaabbot.netlify.app/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-accent-primary to-accent-secondary text-white text-xs font-semibold shadow-glow hover:opacity-95 transition-opacity"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          Live Site
                        </a>
                        <a
                          href="https://hisaabbot.netlify.app/assets/Hisaab_Bot_Money_Report_Nov_2026.pdf"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-glass-border bg-glass-bg hover:border-accent-secondary/50 text-text text-xs font-medium transition-colors"
                        >
                          <FileText className="w-3.5 h-3.5 text-accent-secondary" />
                          Sample PDF Report
                        </a>
                        <button
                          type="button"
                          onClick={() => setSelectedProject(featuredProject)}
                          className="inline-flex items-center gap-1 text-xs font-mono text-accent-secondary hover:underline ml-1"
                        >
                          Explore full case study
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Right interactive previews */}
                    <div
                      className="lg:col-span-5 space-y-4"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ChatMockup
                        title="Hisaab.Bot"
                        subtitle="WhatsApp Finance Assistant"
                        messages={HISAAB_CHAT_MESSAGES}
                        label="Illustrative demo"
                      />
                      <BankCompareCard />

                      {/* Pilot Goals strip */}
                      {featuredProject.pilotGoals && (
                        <div className="rounded-xl border border-glass-border bg-bg/50 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                          <span className="font-mono uppercase tracking-wider text-text-subtle">
                            Pilot goals:
                          </span>
                          <div className="flex flex-wrap gap-3 font-mono text-text-muted">
                            {featuredProject.pilotGoals.map((g) => (
                              <span key={g.label}>
                                <strong className="text-accent-secondary">{g.target}</strong>{' '}
                                {g.label}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </TiltCard>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Regular Major Projects Grid */}
        {regularProjects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {regularProjects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="h-full"
                >
                  <TiltCard
                    maxTilt={5}
                    onClick={() => setSelectedProject(project)}
                    ariaLabel={`Open details for ${project.title}`}
                    className="glass-card h-full p-6 flex flex-col justify-between gap-5 hover:border-accent-secondary/45 transition-colors"
                  >
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-accent-secondary">
                            {project.categories[0]}
                          </span>
                          <h3 className="font-display text-xl font-bold text-text mt-1">
                            {project.title}
                          </h3>
                        </div>
                        <span className="w-8 h-8 rounded-lg border border-glass-border bg-glass-bg flex items-center justify-center text-text-muted shrink-0">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                        {project.overview}
                      </p>

                      {/* Unique inline preview widget per project */}
                      <div onClick={(e) => e.stopPropagation()}>
                        {project.visualType === 'sales-agent' && (
                          <ChatMockup
                            title="Sales Agent"
                            subtitle="Live inventory bot"
                            messages={SALES_AGENT_MESSAGES}
                            label="Illustrative demo"
                          />
                        )}
                        {project.visualType === 'finance-assistant' && <ExpenseDonutChart />}
                        {project.visualType === 'investor-app' && <MiniDashboardMockup />}
                      </div>
                    </div>

                    <div className="space-y-3 pt-2 border-t border-glass-border">
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[10px] px-2 py-0.5 rounded-md border border-glass-border bg-glass-bg text-text-muted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-accent-secondary">
                        Click for details &amp; flow diagram
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {visibleProjects.length === 0 && (
          <div className="text-center py-12 glass-card">
            <p className="text-sm text-text-muted">
              No major projects match <strong className="text-text">{filter}</strong>. Check the{' '}
              <span className="text-accent-secondary">Academic Projects</span> below for Flutter
              &amp; web builds!
            </p>
          </div>
        )}

        {/* Academic Projects Sub-section (Flip Cards) */}
        <div className="mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent-secondary">
                University Coursework
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-text mt-1">
                Academic Projects
              </h3>
            </div>
            <p className="font-mono text-xs text-text-subtle">Hover or tap cards to flip</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PORTFOLIO.academicProjects.map((proj) => (
              <div key={proj.id} className="flip-scene h-60" tabIndex={0}>
                <div className="flip-inner w-full h-full">
                  {/* Front */}
                  <div className="flip-face absolute inset-0 glass-card p-6 sm:p-8 flex flex-col justify-between">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-accent-secondary">
                        Academic Build
                      </span>
                      <h4 className="font-display text-xl sm:text-2xl font-bold text-text mt-2">
                        {proj.title}
                      </h4>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {proj.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[11px] px-2.5 py-1 rounded-lg border border-glass-border bg-glass-bg text-text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Back */}
                  <div className="flip-face flip-back absolute inset-0 rounded-2xl border border-accent-secondary/50 bg-gradient-to-br from-accent-primary/20 via-bg-secondary to-accent-secondary/15 p-6 sm:p-8 flex flex-col justify-between">
                    <div>
                      <h4 className="font-display text-lg font-bold text-text mb-2">
                        {proj.title}
                      </h4>
                      <p className="text-sm text-text-muted leading-relaxed">{proj.description}</p>
                    </div>
                    {proj.linkedinUrl ? (
                      <a
                        href={proj.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="self-start inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0A66C2] text-white text-xs font-semibold hover:opacity-90 transition-opacity"
                      >
                        <FaLinkedin className="w-3.5 h-3.5" />
                        View on LinkedIn
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          onNotify(
                            `Add the LinkedIn post URL for "${proj.title}" in src/data/portfolio.ts`
                          )
                        }
                        className="self-start inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-dashed border-accent-secondary/50 text-text text-xs font-medium hover:bg-glass-bg transition-colors"
                      >
                        <FaLinkedin className="w-3.5 h-3.5 text-accent-secondary" />
                        View on LinkedIn (Placeholder)
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Full-screen detail modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNotify={onNotify}
      />
    </section>
  );
};
