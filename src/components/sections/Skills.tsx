import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Brain,
  Code2,
  Database,
  Layers,
  Server,
  Sparkles,
  Wrench,
} from 'lucide-react';
import {
  SiBootstrap,
  SiCss,
  SiDart,
  SiExpress,
  SiFirebase,
  SiFlutter,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiNestjs,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSupabase,
} from 'react-icons/si';
import { VscCode } from 'react-icons/vsc';
import { FaMicrosoft } from 'react-icons/fa6';
import { TbBrandAdobePhotoshop, TbBrandCSharp } from 'react-icons/tb';
import { PORTFOLIO, type SkillLevelLabel } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';

type TabKey =
  | 'languages'
  | 'backend'
  | 'frontend'
  | 'databases'
  | 'ai'
  | 'tools';

const TABS: Array<{ key: TabKey; label: string; icon: React.ReactNode }> = [
  { key: 'languages', label: 'Languages', icon: <Code2 className="w-3.5 h-3.5" /> },
  { key: 'backend', label: 'Backend', icon: <Server className="w-3.5 h-3.5" /> },
  { key: 'frontend', label: 'Frontend & Mobile', icon: <Layers className="w-3.5 h-3.5" /> },
  { key: 'databases', label: 'Databases', icon: <Database className="w-3.5 h-3.5" /> },
  { key: 'ai', label: 'AI & Data', icon: <Brain className="w-3.5 h-3.5" /> },
  { key: 'tools', label: 'Tools & Other', icon: <Wrench className="w-3.5 h-3.5" /> },
];

const LEVEL_STYLES: Record<SkillLevelLabel, string> = {
  Comfortable: 'bg-emerald-500/15 text-emerald-400 border-emerald-400/30',
  'Working knowledge': 'bg-cyan-500/15 text-cyan-300 border-cyan-400/30',
  Foundational: 'bg-violet-500/15 text-violet-300 border-violet-400/30',
  'Applied in projects': 'bg-blue-500/15 text-blue-300 border-blue-400/30',
};

const ICON_MAP: Record<string, React.ReactNode> = {
  Python: <SiPython className="w-5 h-5 text-[#FFD43B]" />,
  'C#': <TbBrandCSharp className="w-5 h-5 text-[#A179DC]" />,
  JavaScript: <SiJavascript className="w-5 h-5 text-[#F7DF1E]" />,
  PHP: <SiPhp className="w-5 h-5 text-[#8892BE]" />,
  Dart: <SiDart className="w-5 h-5 text-[#2CB7F6]" />,
  NestJS: <SiNestjs className="w-5 h-5 text-[#E0234E]" />,
  'Node.js': <SiNodedotjs className="w-5 h-5 text-[#5FA04E]" />,
  Express: <SiExpress className="w-5 h-5 text-text" />,
  'REST APIs': <Server className="w-5 h-5 text-accent-secondary" />,
  HTML: <SiHtml5 className="w-6 h-6 text-[#E34F26]" />,
  CSS: <SiCss className="w-6 h-6 text-[#1572B6]" />,
  Bootstrap: <SiBootstrap className="w-6 h-6 text-[#7952B3]" />,
  React: <SiReact className="w-6 h-6 text-[#61DAFB]" />,
  Flutter: <SiFlutter className="w-6 h-6 text-[#54C5F8]" />,
  MySQL: <SiMysql className="w-5 h-5 text-[#22D3EE]" />,
  'MySQL Workbench': <Database className="w-5 h-5 text-[#3B4EF0]" />,
  'Supabase / Postgres': <SiSupabase className="w-5 h-5 text-[#3ECF8E]" />,
  Firestore: <SiFirebase className="w-5 h-5 text-[#FFCA28]" />,
  Git: <SiGit className="w-6 h-6 text-[#F05032]" />,
  GitHub: <SiGithub className="w-6 h-6 text-text" />,
  'VS Code': <VscCode className="w-6 h-6 text-[#007ACC]" />,
  'Adobe Photoshop': <TbBrandAdobePhotoshop className="w-6 h-6 text-[#31A8FF]" />,
  'Microsoft Office': <FaMicrosoft className="w-6 h-6 text-[#F25022]" />,
};

export const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('languages');

  return (
    <section id="skills" className="relative z-10 py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Toolkit"
          title="Skills organized honestly — no fake percentage bars"
          subtitle="Switch categories to explore a different interactive visualization for each part of my stack."
        />

        {/* Tabbed category switcher */}
        <div
          role="tablist"
          aria-label="Skill categories"
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.key)}
                className={`relative inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors ${
                  active ? 'text-white' : 'text-text-muted hover:text-text glass-card'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skills-tab-bg"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-accent-primary to-accent-secondary shadow-glow -z-10"
                  />
                )}
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Category visualizer */}
        <div className="min-h-[300px]">
          <AnimatePresence mode="wait">
            {activeTab === 'languages' && (
              <motion.div
                key="languages"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {/* Animated horizontal marquee of glowing pill badges */}
                <div className="relative overflow-hidden py-6 glass-card">
                  <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-bg-secondary to-transparent z-10" />
                  <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-bg-secondary to-transparent z-10" />
                  <div className="flex w-max marquee-track animate-marquee gap-4 px-4">
                    {[...PORTFOLIO.skills.languages, ...PORTFOLIO.skills.languages].map(
                      (lang, idx) => (
                        <div
                          key={`${lang.name}-${idx}`}
                          className="flex items-center gap-3 px-6 py-3.5 rounded-full border border-accent-secondary/35 bg-glass-bg shadow-glow-cyan whitespace-nowrap"
                        >
                          {ICON_MAP[lang.name]}
                          <span className="font-display font-semibold text-base text-text">
                            {lang.name}
                          </span>
                          <span
                            className={`font-mono text-[10px] px-2.5 py-0.5 rounded-full border ${
                              LEVEL_STYLES[lang.level]
                            }`}
                          >
                            {lang.level}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                </div>
                <p className="text-center font-mono text-xs text-text-subtle">
                  Hover the marquee to pause • Scroll stops cleanly when reduced motion is enabled
                </p>
              </motion.div>
            )}

            {activeTab === 'backend' && (
              <motion.div
                key="backend"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {/* Interactive architecture node diagram with animated SVG lines */}
                <GlassCard className="p-6 sm:p-10 relative overflow-hidden">
                  <div className="hidden md:block absolute inset-0 pointer-events-none">
                    <svg viewBox="0 0 800 280" className="w-full h-full" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="archLine" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#3B4EF0" />
                          <stop offset="100%" stopColor="#22D3EE" />
                        </linearGradient>
                      </defs>
                      {[
                        'M 180 75 Q 400 140 620 75',
                        'M 180 205 Q 400 140 620 205',
                        'M 180 75 L 400 140',
                        'M 400 140 L 620 205',
                      ].map((d, i) => (
                        <motion.path
                          key={d}
                          d={d}
                          fill="none"
                          stroke="url(#archLine)"
                          strokeWidth="2"
                          strokeDasharray="6 6"
                          strokeOpacity="0.55"
                          initial={{ strokeDashoffset: 80, opacity: 0.2 }}
                          animate={{ strokeDashoffset: 0, opacity: 1 }}
                          transition={{ duration: 1.4, delay: i * 0.14, ease: 'easeOut' }}
                        />
                      ))}
                    </svg>
                  </div>

                  <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                    <div className="space-y-4">
                      {PORTFOLIO.skills.backend.slice(0, 2).map((item) => (
                        <div
                          key={item.name}
                          className="p-4 rounded-2xl border border-glass-border bg-bg-secondary/90 hover:border-accent-secondary/50 transition-colors"
                        >
                          <div className="flex items-center gap-3 mb-2">
                            {ICON_MAP[item.name]}
                            <span className="font-display font-semibold text-text">
                              {item.name}
                            </span>
                          </div>
                          <p className="text-xs text-text-muted mb-2">{item.note}</p>
                          <span
                            className={`inline-block font-mono text-[10px] px-2 py-0.5 rounded-full border ${
                              LEVEL_STYLES[item.level]
                            }`}
                          >
                            {item.level}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Central Hub Node */}
                    <div className="flex flex-col items-center justify-center py-4">
                      <motion.div
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 3, repeat: Infinity }}
                        className="w-28 h-28 rounded-full border-2 border-accent-secondary/60 bg-gradient-to-br from-accent-primary/25 to-accent-secondary/20 flex flex-col items-center justify-center text-center shadow-glow-cyan"
                      >
                        <Server className="w-6 h-6 text-accent-secondary mb-1" />
                        <span className="font-mono text-[10px] uppercase tracking-wider text-text">
                          API Core
                        </span>
                      </motion.div>
                    </div>

                    <div className="space-y-4">
                      {PORTFOLIO.skills.backend.slice(2, 4).map((item) => (
                        <div
                          key={item.name}
                          className="p-4 rounded-2xl border border-glass-border bg-bg-secondary/90 hover:border-accent-secondary/50 transition-colors"
                        >
                          <div className="flex items-center gap-3 mb-2">
                            {ICON_MAP[item.name]}
                            <span className="font-display font-semibold text-text">
                              {item.name}
                            </span>
                          </div>
                          <p className="text-xs text-text-muted mb-2">{item.note}</p>
                          <span
                            className={`inline-block font-mono text-[10px] px-2 py-0.5 rounded-full border ${
                              LEVEL_STYLES[item.level]
                            }`}
                          >
                            {item.level}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            )}

            {activeTab === 'frontend' && (
              <motion.div
                key="frontend"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4"
              >
                {PORTFOLIO.skills.frontendMobile.map((item) => (
                  <div key={item.name} className="flip-scene h-44" tabIndex={0}>
                    <div className="flip-inner w-full h-full">
                      {/* Front */}
                      <div className="flip-face absolute inset-0 glass-card p-5 flex flex-col items-center justify-center text-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-glass-bg border border-glass-border flex items-center justify-center">
                          {ICON_MAP[item.name]}
                        </div>
                        <span className="font-display font-semibold text-text">{item.name}</span>
                        <span className="font-mono text-[10px] text-text-subtle">Hover to flip</span>
                      </div>

                      {/* Back */}
                      <div className="flip-face flip-back absolute inset-0 rounded-2xl border border-accent-secondary/50 bg-gradient-to-br from-accent-primary/20 via-bg-secondary to-accent-secondary/15 p-4 flex flex-col items-center justify-center text-center gap-2">
                        <span className="font-display font-semibold text-sm text-text">
                          {item.name}
                        </span>
                        <p className="text-xs text-text-muted leading-snug">{item.note}</p>
                        <span
                          className={`mt-1 font-mono text-[10px] px-2.5 py-0.5 rounded-full border ${
                            LEVEL_STYLES[item.level]
                          }`}
                        >
                          {item.level}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'databases' && (
              <motion.div
                key="databases"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
              >
                {/* Stacked DB-cylinder animation */}
                <div className="md:col-span-5 flex flex-col items-center justify-center py-6">
                  <div className="relative w-48 h-48 flex flex-col items-center justify-center">
                    {[0, 1, 2].map((layer) => (
                      <motion.div
                        key={layer}
                        animate={{ y: [0, -6 - layer * 2, 0] }}
                        transition={{
                          duration: 2.8,
                          repeat: Infinity,
                          delay: layer * 0.25,
                          ease: 'easeInOut',
                        }}
                        className="w-40 h-14 -mt-5 first:mt-0 rounded-[100%/45%] border border-accent-secondary/55 bg-gradient-to-b from-accent-primary/35 to-bg-secondary/90 shadow-glow flex items-center justify-center"
                        style={{ zIndex: 3 - layer }}
                      >
                        {layer === 0 && <SiPostgresql className="w-5 h-5 text-accent-secondary" />}
                      </motion.div>
                    ))}
                    <span className="mt-6 font-mono text-xs text-text-muted">
                      SQL &amp; NoSQL Storage
                    </span>
                  </div>
                </div>

                <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {PORTFOLIO.skills.databases.map((db) => (
                    <GlassCard key={db.name} hoverable className="p-4 space-y-2">
                      <div className="flex items-center gap-2.5">
                        {ICON_MAP[db.name]}
                        <span className="font-display font-semibold text-sm text-text">
                          {db.name}
                        </span>
                      </div>
                      <p className="text-xs text-text-muted">{db.note}</p>
                      <span
                        className={`inline-block font-mono text-[10px] px-2.5 py-0.5 rounded-full border ${
                          LEVEL_STYLES[db.level]
                        }`}
                      >
                        {db.level}
                      </span>
                    </GlassCard>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'ai' && (
              <motion.div
                key="ai"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
              >
                {/* Orbiting planets animation */}
                <div className="md:col-span-5 flex items-center justify-center py-6">
                  <div className="relative w-64 h-64 flex items-center justify-center">
                    {/* Orbit rings */}
                    <div className="absolute inset-2 rounded-full border border-dashed border-accent-secondary/35" />
                    <div className="absolute inset-10 rounded-full border border-dashed border-accent-violet/35" />

                    {/* Core */}
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent-primary to-accent-violet flex items-center justify-center shadow-glow">
                      <Brain className="w-7 h-7 text-white" />
                    </div>

                    {/* Orbiting dots */}
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                      className="absolute inset-2"
                    >
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full bg-bg-secondary border border-accent-secondary/60 font-mono text-[10px] text-accent-secondary whitespace-nowrap">
                        LLM APIs
                      </span>
                      <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full bg-bg-secondary border border-accent-violet/60 font-mono text-[10px] text-violet-300 whitespace-nowrap">
                        AI Basics
                      </span>
                    </motion.div>

                    <motion.div
                      animate={{ rotate: -360 }}
                      transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                      className="absolute inset-10"
                    >
                      <span className="absolute top-1/2 -left-4 -translate-y-1/2 px-2 py-0.5 rounded-full bg-bg-secondary border border-glass-border font-mono text-[9px] text-text whitespace-nowrap">
                        ML
                      </span>
                      <span className="absolute top-1/2 -right-5 -translate-y-1/2 px-2 py-0.5 rounded-full bg-bg-secondary border border-glass-border font-mono text-[9px] text-text whitespace-nowrap">
                        Data
                      </span>
                    </motion.div>
                  </div>
                </div>

                <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {PORTFOLIO.skills.aiData.map((item) => (
                    <GlassCard key={item.name} hoverable className="p-4 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display font-semibold text-sm text-text">
                          {item.name}
                        </span>
                        <Sparkles className="w-4 h-4 text-accent-violet" />
                      </div>
                      <p className="text-xs text-text-muted">{item.note}</p>
                      <span
                        className={`inline-block font-mono text-[10px] px-2.5 py-0.5 rounded-full border ${
                          LEVEL_STYLES[item.level]
                        }`}
                      >
                        {item.level}
                      </span>
                    </GlassCard>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'tools' && (
              <motion.div
                key="tools"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                  {[...PORTFOLIO.skills.tools, ...PORTFOLIO.skills.other].map((tool) => (
                    <div key={tool.name} className="group relative">
                      <GlassCard
                        hoverable
                        className="p-5 flex flex-col items-center justify-center text-center gap-3 h-full"
                      >
                        <div className="w-12 h-12 rounded-2xl bg-glass-bg border border-glass-border flex items-center justify-center group-hover:scale-110 transition-transform">
                          {ICON_MAP[tool.name]}
                        </div>
                        <span className="font-display font-semibold text-sm text-text">
                          {tool.name}
                        </span>
                        <span
                          className={`font-mono text-[10px] px-2 py-0.5 rounded-full border ${
                            LEVEL_STYLES[tool.level]
                          }`}
                        >
                          {tool.level}
                        </span>
                      </GlassCard>
                      {/* Hover tooltip */}
                      {tool.note && (
                        <div className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute -top-10 left-1/2 -translate-x-1/2 z-30 px-3 py-1.5 rounded-lg bg-bg-secondary border border-accent-secondary/40 text-[11px] text-text whitespace-nowrap shadow-xl">
                          {tool.note}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Soft skills */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          <span className="font-mono text-xs uppercase tracking-widest text-text-subtle mr-2">
            Soft Skills:
          </span>
          {PORTFOLIO.skills.softSkills.map((soft, idx) => (
            <motion.span
              key={soft}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.06, y: -2 }}
              className="px-4 py-1.5 rounded-full border border-glass-border bg-glass-bg text-xs font-medium text-text hover:border-accent-secondary/45 transition-colors"
            >
              {soft}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
};
