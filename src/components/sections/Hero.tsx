import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { ArrowDown, Download, Mail, Sparkles } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import { SiFlutter, SiMysql, SiNestjs, SiNodedotjs, SiPython } from 'react-icons/si';
import { PORTFOLIO } from '../../data/portfolio';
import { MagneticButton } from '../ui/MagneticButton';

const CHIP_ICONS: Record<string, React.ReactNode> = {
  NestJS: <SiNestjs className="w-3.5 h-3.5 text-[#E0234E]" />,
  Flutter: <SiFlutter className="w-3.5 h-3.5 text-[#54C5F8]" />,
  Python: <SiPython className="w-3.5 h-3.5 text-[#FFD43B]" />,
  MySQL: <SiMysql className="w-3.5 h-3.5 text-[#22D3EE]" />,
  'Node.js': <SiNodedotjs className="w-3.5 h-3.5 text-[#5FA04E]" />,
};

interface HeroProps {
  onJumpToHisaab?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onJumpToHisaab }) => {
  const [imgError, setImgError] = useState(false);
  const avatarBoxRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), {
    stiffness: 180,
    damping: 20,
  });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [12, -12]), {
    stiffness: 180,
    damping: 20,
  });
  const chipShiftX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-14, 14]), {
    stiffness: 120,
    damping: 18,
  });
  const chipShiftY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-12, 12]), {
    stiffness: 120,
    damping: 18,
  });

  const handlePhotoMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = avatarBoxRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePhotoLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const nameLetters = Array.from(PORTFOLIO.meta.name);

  return (
    <section
      id="home"
      className="relative min-h-screen pt-24 pb-16 flex flex-col justify-center overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left text column */}
          <div className="lg:col-span-7 text-center lg:text-left order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-glass-border bg-glass-bg font-mono text-xs text-accent-secondary mb-5"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Open to Software Engineering Opportunities
            </motion.div>

            {/* Letter-by-letter gradient name reveal */}
            <h1
              aria-label={PORTFOLIO.meta.name}
              className="font-display font-bold text-4xl sm:text-5xl xl:text-6xl tracking-tight leading-[1.08] gradient-text"
            >
              {nameLetters.map((char, idx) => (
                <motion.span
                  key={`${char}-${idx}`}
                  initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{
                    duration: 0.38,
                    delay: 0.03 * idx,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block"
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
            </h1>

            {/* Typing role line */}
            <div className="mt-4 h-9 sm:h-10 flex items-center justify-center lg:justify-start font-display text-lg sm:text-2xl font-medium text-text">
              <span className="text-accent-secondary mr-2 font-mono text-base sm:text-lg">&gt;</span>
              <TypeAnimation
                sequence={PORTFOLIO.hero.typingSequence}
                wrapper="span"
                speed={52}
                deletionSpeed={65}
                repeat={Infinity}
              />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.45 }}
              className="mt-3 text-sm sm:text-base text-text-muted max-w-xl mx-auto lg:mx-0"
            >
              {PORTFOLIO.hero.subline}
            </motion.p>

            {/* Magnetic CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.48, duration: 0.45 }}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3.5"
            >
              <MagneticButton
                onClick={() =>
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-accent-primary to-accent-secondary text-white font-semibold text-sm shadow-glow hover:opacity-95 transition-opacity"
              >
                View My Work
                <ArrowDown className="w-4 h-4" />
              </MagneticButton>

              <MagneticButton
                href={PORTFOLIO.meta.cvPath}
                download="Muhammad_Mohib_Akram_CV.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-glass-border bg-glass-bg hover:bg-glass-hover hover:border-accent-secondary/50 text-text font-medium text-sm transition-colors"
              >
                <Download className="w-4 h-4 text-accent-secondary" />
                Download CV
              </MagneticButton>

              <MagneticButton
                onClick={() =>
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-glass-border bg-transparent hover:bg-glass-bg hover:border-accent-violet/50 text-text font-medium text-sm transition-colors"
              >
                <Mail className="w-4 h-4 text-accent-violet" />
                Contact Me
              </MagneticButton>
            </motion.div>

            {/* DevFest pill linking to Hisaab.Bot */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.45 }}
              className="mt-6 flex justify-center lg:justify-start"
            >
              <button
                type="button"
                onClick={() => {
                  onJumpToHisaab?.();
                  document.getElementById('project-hisaab-bot')?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center',
                  });
                }}
                className="group inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent-secondary/45 bg-accent-secondary/10 hover:bg-accent-secondary/20 text-xs font-medium text-text shadow-glow-cyan transition-all"
              >
                <Sparkles className="w-3.5 h-3.5 text-accent-secondary group-hover:rotate-12 transition-transform" />
                <span>{PORTFOLIO.hero.pillText}</span>
              </button>
            </motion.div>

            {/* Social icons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.72, duration: 0.45 }}
              className="mt-7 flex items-center justify-center lg:justify-start gap-3"
            >
              <a
                href={PORTFOLIO.meta.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="w-10 h-10 rounded-xl border border-glass-border bg-glass-bg flex items-center justify-center text-text-muted hover:text-text hover:border-accent-secondary/50 transition-colors"
              >
                <FaGithub className="w-4 h-4" />
              </a>
              <a
                href={PORTFOLIO.meta.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="w-10 h-10 rounded-xl border border-glass-border bg-glass-bg flex items-center justify-center text-text-muted hover:text-text hover:border-accent-secondary/50 transition-colors"
              >
                <FaLinkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PORTFOLIO.meta.email}`}
                aria-label="Send email"
                className="w-10 h-10 rounded-xl border border-glass-border bg-glass-bg flex items-center justify-center text-text-muted hover:text-text hover:border-accent-secondary/50 transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </motion.div>
          </div>

          {/* Right photo column with 3D tilt & floating tech chips */}
          <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
            <motion.div
              ref={avatarBoxRef}
              onMouseMove={handlePhotoMove}
              onMouseLeave={handlePhotoLeave}
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center [perspective:900px]"
            >
              {/* Soft outer ambient glow */}
              <div
                aria-hidden="true"
                className="absolute inset-2 rounded-full blur-3xl opacity-35 bg-gradient-to-tr from-accent-primary via-accent-secondary to-accent-violet"
              />

              {/* Tilting profile frame */}
              <motion.div
                style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                className="relative w-56 h-56 sm:w-72 sm:h-72 rounded-full p-1.5"
              >
                {/* Rotating gradient ring */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full animate-spin-slow"
                  style={{
                    background:
                      'conic-gradient(from 0deg, #3B4EF0, #22D3EE, #8B5CF6, transparent 72%, #3B4EF0)',
                  }}
                />

                {/* Photo inner circle */}
                <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-bg-primary bg-bg-secondary flex items-center justify-center shadow-2xl">
                  {!imgError ? (
                    <img
                      src={PORTFOLIO.meta.profilePhoto}
                      alt={`${PORTFOLIO.meta.name} portrait`}
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover object-center"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0A1633] via-[#102454] to-[#060D1F] text-center p-4">
                      <span className="font-display text-5xl sm:text-6xl font-bold gradient-text tracking-tight">
                        {PORTFOLIO.meta.initials}
                      </span>
                      <span className="mt-2 font-mono text-[10px] uppercase tracking-widest text-[#9AA7C7]">
                        Add /public/profile.jpg
                      </span>
                    </div>
                  )}
                </div>
              </motion.div>

              {/* Floating parallax tech chips */}
              {PORTFOLIO.hero.floatingChips.map((chip, idx) => (
                <motion.div
                  key={chip.label}
                  style={{ x: chipShiftX, y: chipShiftY }}
                  animate={{ y: [0, idx % 2 === 0 ? -7 : 7, 0] }}
                  transition={{
                    duration: 3.6 + idx * 0.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className={`hidden sm:flex absolute ${chip.position} items-center gap-1.5 px-3 py-1.5 rounded-full glass-card border border-glass-border shadow-card text-xs font-medium text-text z-20`}
                >
                  {CHIP_ICONS[chip.label]}
                  <span>{chip.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll-down animated mouse indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-12 lg:mt-16 mx-auto flex flex-col items-center gap-2 text-text-subtle hover:text-accent-secondary transition-colors"
      >
        <div className="w-5 h-8 rounded-full border-2 border-current flex justify-center pt-1.5">
          <motion.span
            animate={{ y: [0, 8, 0], opacity: [1, 0.25, 1] }}
            transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1 h-1.5 rounded-full bg-current"
          />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em]">Scroll</span>
      </motion.a>
    </section>
  );
};
