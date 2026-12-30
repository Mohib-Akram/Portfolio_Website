import React from 'react';
import {
  CheckCircle2,
  ExternalLink,
  FileText,
  PlayCircle,
  Sparkles,
  Users,
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import type { ProjectItem, ProjectLink } from '../../data/portfolio';
import { Modal } from '../ui/Modal';
import { FlowDiagram } from '../ui/FlowDiagram';
import { ChatMockup, type ChatMessage } from '../ui/ChatMockup';
import { BankCompareCard } from '../ui/BankCompareCard';
import { ExpenseDonutChart } from '../ui/ExpenseDonutChart';
import { MiniDashboardMockup } from '../ui/MiniDashboardMockup';

export const HISAAB_CHAT_MESSAGES: ChatMessage[] = [
  { id: '1', sender: 'user', text: 'Lunch pe 850 lagay', time: '1:42 PM' },
  {
    id: '2',
    sender: 'bot',
    text: 'Logged PKR 850 under Food (manual entry). Exact total updated from database query.',
    time: '1:42 PM',
  },
  {
    id: '3',
    sender: 'alert',
    text: 'Heads up: First-time payee detected on a late-night bank debit alert. Who is "RAZA M"? Reply Rider / Dost / Customer / Family / Bill.',
    time: '11:18 PM',
  },
  { id: '4', sender: 'user', text: 'Rider', time: '11:19 PM' },
  {
    id: '5',
    sender: 'bot',
    text: 'Got it — remembered as Rider (Raza) for future alerts.',
    time: '11:19 PM',
  },
];

export const SALES_AGENT_MESSAGES: ChatMessage[] = [
  { id: '1', sender: 'user', text: 'Assalam o Alaikum, is item available and price?', time: '3:10 PM' },
  {
    id: '2',
    sender: 'bot',
    text: 'Wa Alaikum Assalam! Yes, in stock right now. Checking live Supabase inventory — standard price is listed with timings & location below.',
    time: '3:10 PM',
  },
  { id: '3', sender: 'user', text: 'Thora discount mil sakta hai?', time: '3:11 PM' },
  {
    id: '4',
    sender: 'bot',
    text: 'Applying controlled negotiation rules: I can offer the best approved rate within store limits. Would you like photos too?',
    time: '3:11 PM',
  },
];

const LINK_ICON: Record<ProjectLink['kind'], React.ReactNode> = {
  live: <ExternalLink className="w-3.5 h-3.5" />,
  pdf: <FileText className="w-3.5 h-3.5" />,
  github: <FaGithub className="w-3.5 h-3.5" />,
  video: <PlayCircle className="w-3.5 h-3.5" />,
  linkedin: <FaLinkedin className="w-3.5 h-3.5" />,
};

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNotify: (msg: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onNotify,
}) => {
  if (!project) return null;

  const isHisaab = project.visualType === 'hisaab-bot';

  const getFlowPaths = () => {
    if (isHisaab) {
      return [
        {
          label: 'Path 1 • WhatsApp Message Flow',
          color: '#22D3EE',
          steps: [
            'WhatsApp message',
            'Cloud API + Express webhook',
            'Groq AI',
            'Supabase',
            'Confirmation reply',
          ],
        },
        {
          label: 'Path 2 • Automated Gmail Alert Flow',
          color: '#8B5CF6',
          steps: [
            'node-cron (every 5 min)',
            'Gmail API',
            'Bank sender filter',
            'Groq AI',
            'P2P match + alert',
          ],
        },
      ];
    }
    if (project.visualType === 'sales-agent') {
      return [
        {
          label: 'Customer Query Flow',
          color: '#22D3EE',
          steps: ['Customer WhatsApp', 'WhatsApp API', 'LLM API + Negotiation Rules', 'Supabase Inventory', 'Instant Reply'],
        },
      ];
    }
    if (project.visualType === 'finance-assistant') {
      return [
        {
          label: 'Email & Manual Entry Flow',
          color: '#3B4EF0',
          steps: ['Gmail Alert / WhatsApp', 'OAuth 2.0 + Cloud Functions', 'Duplicate Check', 'LLM Categorizer', 'Firestore Summary'],
        },
      ];
    }
    return [
      {
        label: 'Full-Stack Architecture Flow',
        color: '#22D3EE',
        steps: ['React (Vite) Portal', 'Express API (Render)', 'Profit-Split Logic', 'Supabase DB', 'Read-Only Investor View'],
      },
    ];
  };

  return (
    <Modal isOpen={Boolean(project)} onClose={onClose} title={project.title} maxWidthClass="max-w-5xl">
      <div className="space-y-7">
        {/* Header */}
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            {project.featured && (
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-3 py-1 rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary text-white">
                <Sparkles className="w-3 h-3" />
                Featured • Hackathon Project
              </span>
            )}
            {project.event && (
              <span className="font-mono text-[11px] px-3 py-1 rounded-full border border-glass-border bg-glass-bg text-accent-secondary">
                {project.event}
              </span>
            )}
          </div>

          <h2 className="font-display text-2xl sm:text-4xl font-bold text-text">{project.title}</h2>
          {project.subtitle && (
            <p className="mt-1 text-base text-accent-secondary font-medium">{project.subtitle}</p>
          )}
          {project.tagline && (
            <p className="mt-2 font-mono text-xs sm:text-sm text-text-muted italic">
              “{project.tagline}”
            </p>
          )}
        </div>

        {/* Overview */}
        <div className="space-y-2">
          <h3 className="font-mono text-xs uppercase tracking-widest text-text-subtle">Overview</h3>
          <p className="text-sm sm:text-base text-text-muted leading-relaxed">{project.overview}</p>
          {isHisaab && (
            <p className="text-xs font-mono text-text-subtle pt-1">
              My individual role:{' '}
              {project.myRole && project.myRole.trim().length > 0 ? (
                <span className="text-text">{project.myRole}</span>
              ) : (
                <span className="italic">
                  To be added in <code className="text-accent-secondary">src/data/portfolio.ts</code>
                </span>
              )}
            </p>
          )}
        </div>

        {/* Key Features */}
        <div>
          <h3 className="font-mono text-xs uppercase tracking-widest text-text-subtle mb-3">
            Key Features
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {project.features.map((feat, i) => (
              <li
                key={i}
                className="flex gap-2.5 p-3.5 rounded-xl border border-glass-border bg-glass-bg text-xs sm:text-sm text-text-muted leading-relaxed"
              >
                <CheckCircle2 className="w-4 h-4 text-accent-secondary shrink-0 mt-0.5" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* How it works Flow Diagram */}
        <div>
          <h3 className="font-mono text-xs uppercase tracking-widest text-text-subtle mb-3">
            How It Works
          </h3>
          <FlowDiagram paths={getFlowPaths()} />
        </div>

        {/* Extra visuals per project */}
        {isHisaab && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <ChatMockup
                title="Hisaab.Bot"
                subtitle="WhatsApp Finance Assistant"
                messages={HISAAB_CHAT_MESSAGES}
                label="Illustrative demo"
              />
              <div className="space-y-4 flex flex-col justify-between">
                <BankCompareCard />

                {/* Pilot goals (clearly NOT results) */}
                {project.pilotGoals && (
                  <div className="rounded-2xl border border-glass-border bg-bg/50 p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
                        Pilot Goals (Targets, not achieved results)
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {project.pilotGoals.map((goal) => (
                        <div
                          key={goal.label}
                          className="rounded-xl border border-glass-border bg-glass-bg p-2.5 text-center"
                        >
                          <p className="font-display font-bold text-base text-accent-secondary">
                            {goal.target}
                          </p>
                          <p className="text-[10px] text-text-muted mt-0.5">{goal.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Planned Roadmap */}
            {project.roadmap && (
              <div className="rounded-2xl border border-glass-border bg-bg/50 p-4">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-mono text-xs uppercase tracking-widest text-text-subtle">
                    Roadmap
                  </h4>
                  <span className="font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-violet-500/15 text-violet-300 border border-violet-400/30">
                    Planned
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {project.roadmap.map((step) => (
                    <div
                      key={step.phase}
                      className="rounded-xl border border-glass-border bg-glass-bg p-3"
                    >
                      <span className="font-mono text-[10px] text-accent-secondary">
                        Phase {step.phase}
                      </span>
                      <p className="font-display font-semibold text-sm text-text mt-0.5">
                        {step.label}
                      </p>
                      <p className="text-[11px] text-text-muted mt-1">{step.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Team of 6 */}
            {project.team && (
              <div className="rounded-2xl border border-glass-border bg-glass-bg p-4">
                <div className="flex items-center gap-2 mb-3 text-xs font-mono uppercase tracking-wider text-text-subtle">
                  <Users className="w-4 h-4 text-accent-secondary" />
                  Team of 6 • DevFest Hackathon 2026
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.team.map((member) => (
                    <div
                      key={member.name}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-glass-border bg-bg/50 text-xs text-text"
                    >
                      <span className="w-6 h-6 rounded-full bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center text-[10px] font-bold text-white">
                        {member.initials}
                      </span>
                      <span>{member.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {project.visualType === 'sales-agent' && (
          <ChatMockup
            title="Sales Agent"
            subtitle="WhatsApp Store Assistant"
            messages={SALES_AGENT_MESSAGES}
            label="Illustrative demo"
          />
        )}

        {project.visualType === 'finance-assistant' && <ExpenseDonutChart />}
        {project.visualType === 'investor-app' && <MiniDashboardMockup />}

        {/* Tech stack */}
        <div>
          <h3 className="font-mono text-xs uppercase tracking-widest text-text-subtle mb-3">
            Tech Stack
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="font-mono text-xs px-3 py-1.5 rounded-lg border border-accent-secondary/30 bg-accent-secondary/10 text-text"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Links */}
        <div className="pt-4 border-t border-glass-border flex flex-wrap gap-3">
          {project.links.map((link) => {
            const hasUrl = Boolean(link.url && link.url.trim().length > 0);
            if (hasUrl) {
              return (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                    link.kind === 'live'
                      ? 'bg-gradient-to-r from-accent-primary to-accent-secondary text-white shadow-glow'
                      : 'border border-glass-border bg-glass-bg hover:border-accent-secondary/50 text-text'
                  }`}
                >
                  {LINK_ICON[link.kind]}
                  {link.label}
                </a>
              );
            }
            return (
              <button
                key={link.label}
                type="button"
                onClick={() =>
                  onNotify(`${link.label} link is a placeholder — update src/data/portfolio.ts`)
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium border border-dashed border-glass-border text-text-subtle hover:text-text-muted transition-colors"
              >
                {LINK_ICON[link.kind]}
                {link.label} (Placeholder)
              </button>
            );
          })}
        </div>
      </div>
    </Modal>
  );
};
