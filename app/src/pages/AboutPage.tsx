import { useRef, useEffect } from 'react';
import { Link } from 'react-router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import {
  ChevronDown,
  Brain,
  Crown,
  Code2,
  Box,
  BookOpen,
  RotateCcw,
  Sparkles,
  ArrowRight,
  Zap,
  Clock,
  Eye,
  Layers,
  Puzzle,
  Lightbulb,
  PenTool,
  Target,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// ─── Data ───

interface Principle {
  title: string;
  description: string;
  bookLevelApplication: string;
  color: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const PRINCIPLES: Principle[] = [
  {
    title: 'Active Recall',
    description:
      'Retrieving information from memory strengthens neural pathways far more than re-reading or highlighting. Each time you actively recall a concept, you make it more durable.',
    bookLevelApplication:
      'Every concept has a recall question. You must answer before seeing the explanation.',
    color: '#8B5CF6',
    icon: Zap,
  },
  {
    title: 'Spaced Repetition',
    description:
      "We forget on a predictable curve. Reviewing material at increasing intervals (next day, then 3 days, then a week) interrupts forgetting and creates long-term retention.",
    bookLevelApplication:
      'Concepts you struggle with resurface sooner. Concepts you nail come back less frequently.',
    color: '#22D3EE',
    icon: Clock,
  },
  {
    title: 'Elaborative Interrogation',
    description:
      "Asking 'why' and 'how' questions while learning forces deeper processing. When you explain why a principle works, you integrate it with your existing knowledge.",
    bookLevelApplication:
      'Exercises ask you to explain concepts in your own words and connect them to your experience.',
    color: '#E8A838',
    icon: Lightbulb,
  },
  {
    title: 'Dual Coding',
    description:
      'Information presented in both verbal and visual formats creates two memory traces, making recall more robust. Words and images reinforce each other.',
    bookLevelApplication:
      'Skill trees provide visual structure alongside textual explanations. Concepts are mapped, not just listed.',
    color: '#F43F5E',
    icon: Eye,
  },
  {
    title: 'Interleaving',
    description:
      'Mixing different topics during practice produces better long-term learning than blocking (studying one topic at a time). Your brain works harder to identify which strategy applies.',
    bookLevelApplication:
      'Cross-book connections surface related concepts from different paths, forcing you to discriminate.',
    color: '#8B5CF6',
    icon: Layers,
  },
  {
    title: 'Concrete Examples',
    description:
      'Abstract concepts become memorable when tied to specific, concrete examples. The more vivid and personal the example, the stronger the memory.',
    bookLevelApplication:
      'Every principle is illustrated with real code scenarios, not just definitions.',
    color: '#22D3EE',
    icon: Puzzle,
  },
  {
    title: 'Generation Effect',
    description:
      'Information you generate yourself is remembered better than information you passively consume. The act of producing an answer, even an imperfect one, deepens learning.',
    bookLevelApplication:
      'You answer before seeing the solution. Generating your own response is the core exercise.',
    color: '#E8A838',
    icon: PenTool,
  },
  {
    title: 'Desirable Difficulty',
    description:
      "Learning that's too easy doesn't stick. Introducing appropriate challenge — making retrieval effortful but successful — creates stronger, more flexible knowledge.",
    bookLevelApplication:
      "Questions are calibrated to be challenging but answerable. The 'Hard' and 'Easy' self-assessment adjusts future difficulty.",
    color: '#F43F5E',
    icon: Target,
  },
];

// ─── Timeline Steps Data ───

interface TimelineStep {
  number: number;
  title: string;
  body: string;
  visualType: 'icons' | 'icon';
  icon?: React.ComponentType<{ size?: number; className?: string; color?: string }>;
}

const TIMELINE_STEPS: TimelineStep[] = [
  {
    number: 1,
    title: 'Choose Your Path',
    body: 'Pick a learning path based on your goals. Each path is a curated sequence of Manning books arranged in order of increasing complexity.',
    visualType: 'icons',
  },
  {
    number: 2,
    title: 'Read the Chapter',
    body: "Read a chapter from your chosen book — but read actively. Pay attention to key concepts, mental models, and frameworks. You're not just consuming; you're gathering raw material for recall.",
    visualType: 'icon',
    icon: BookOpen,
  },
  {
    number: 3,
    title: 'Test Your Recall',
    body: 'For every key concept, you\'ll face an active recall question. Flip the card, answer from memory, then check your understanding. Rate yourself: Again, Hard, Good, or Easy. This rating drives the spaced repetition schedule.',
    visualType: 'icon',
    icon: RotateCcw,
  },
  {
    number: 4,
    title: 'Unlock & Progress',
    body: 'Each correct answer unlocks the next skill node on your skill tree. Earn XP, build your streak, and watch your mastery grow. The visual progress keeps you motivated while the science ensures you actually learn.',
    visualType: 'icon',
    icon: Sparkles,
  },
];

// ─── Sub-Components ───

/* Section 2: Learning Pyramid */

function LearningPyramid() {
  const levels = [
    { label: 'Lecture', pct: '5%', highlight: false },
    { label: 'Reading', pct: '10%', highlight: false },
    { label: 'Audio-Visual', pct: '20%', highlight: false },
    { label: 'Demonstration', pct: '30%', highlight: false },
    { label: 'Discussion', pct: '50%', highlight: false },
    { label: 'Practice', pct: '75%', highlight: true, accent: '#E8A838' },
    { label: 'Teach Others', pct: '90%', highlight: true, accent: '#22C55E' },
  ];

  const pyramidRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!pyramidRef.current) return;
    const ctx = gsap.context(() => {
      const items = pyramidRef.current!.querySelectorAll('.pyramid-level');
      gsap.from(items, {
        y: 40,
        opacity: 0,
        stagger: 0.15,
        duration: 0.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: pyramidRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      });
    }, pyramidRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={pyramidRef} className="mx-auto w-full max-w-[400px]">
      <div className="flex flex-col items-center gap-1">
        {levels.map((level, i) => {
          const widthPct = 30 + (i / (levels.length - 1)) * 70;
          const bgColor = level.highlight
            ? (level.accent as string)
            : '#262626';
          const textColor = level.highlight ? '#1A1A1A' : level.pct === '50%' ? '#F5EFE6' : '#A3A3A3';

          return (
            <div
              key={i}
              className="pyramid-level flex items-center justify-between rounded-sm px-3 py-2.5 transition-all"
              style={{
                width: `${widthPct}%`,
                backgroundColor: bgColor,
              }}
            >
              <span
                className="text-xs font-medium"
                style={{ color: textColor, fontFamily: "'Inter', system-ui, sans-serif" }}
              >
                {level.label}
              </span>
              <span
                className="text-xs font-medium"
                style={{
                  color: textColor,
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                {level.pct}
              </span>
            </div>
          );
        })}
      </div>

      {/* Annotation */}
      <div className="mt-4 flex items-center justify-center gap-2">
        <div className="h-px w-8 bg-[#E8A838]" />
        <p
          className="text-[11px] text-[#E8A838]"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          This is where we focus
        </p>
      </div>
    </div>
  );
}

/* Section 4: Methodology Timeline (GSAP) */

function MethodologyTimeline() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Animate the vertical line drawing
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 60%',
              end: 'bottom 80%',
              scrub: 1,
            },
          }
        );
      }

      // Animate each step
      stepRefs.current.forEach((step) => {
        if (!step) return;
        const content = step.querySelector('.step-content');
        const node = step.querySelector('.step-node');

        if (node) {
          gsap.from(node, {
            scale: 0,
            ease: 'back.out(2)',
            duration: 0.3,
            scrollTrigger: {
              trigger: step,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          });
        }

        if (content) {
          gsap.from(content, {
            opacity: 0,
            y: 20,
            duration: 0.6,
            delay: 0.2,
            scrollTrigger: {
              trigger: step,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          });
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="relative mx-auto max-w-[720px]">
      {/* Vertical line */}
      <div
        className="absolute left-5 top-0 h-full w-0.5 origin-top md:left-1/2 md:-translate-x-px"
        style={{
          backgroundColor: 'rgba(232, 168, 56, 0.3)',
        }}
      >
        <div
          ref={lineRef}
          className="h-full w-full origin-top"
          style={{ backgroundColor: '#E8A838' }}
        />
      </div>

      <div className="flex flex-col gap-16">
        {TIMELINE_STEPS.map((step, i) => {
          const isLeft = i % 2 === 0;
          const StepIcon = step.icon;

          return (
            <div
              key={step.number}
              ref={(el) => {
                stepRefs.current[i] = el;
              }}
              className={`relative flex items-start gap-6 md:items-center ${
                isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Node circle */}
              <div className="step-node relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full md:absolute md:left-1/2 md:-translate-x-1/2"
                style={{
                  backgroundColor: '#262626',
                  border: '2px solid #E8A838',
                }}
              >
                <span
                  className="text-sm"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    color: '#E8A838',
                  }}
                >
                  {step.number}
                </span>
              </div>

              {/* Content */}
              <div
                className={`step-content flex-1 ${
                  isLeft ? 'md:mr-auto md:pr-16 md:text-right' : 'md:ml-auto md:pl-16 md:text-left'
                }`}
                style={{ paddingLeft: '0' }}
              >
                <div className={`md:hidden ${isLeft ? '' : ''}`} />
                <h3
                  className="text-xl text-[#F5EFE6]"
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontWeight: 500,
                  }}
                >
                  {step.title}
                </h3>
                <p
                  className="mt-2 text-sm leading-relaxed text-[#A3A3A3]/80"
                  style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
                >
                  {step.body}
                </p>

                {/* Visual */}
                {step.visualType === 'icons' ? (
                  <div className="mt-4 flex items-center gap-3">
                    <Brain size={20} color="#8B5CF6" />
                    <Crown size={20} color="#22D3EE" />
                    <Code2 size={20} color="#E8A838" />
                    <Box size={20} color="#F43F5E" />
                  </div>
                ) : StepIcon ? (
                  <div className="mt-4">
                    <StepIcon size={28} color="#E8A838" />
                  </div>
                ) : null}
              </div>

              {/* Spacer for opposite side on desktop */}
              <div className="hidden md:block md:w-1/2" />
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Main About Page ───

export default function AboutPage() {
  return (
    <div>
      {/* ── Section 1: About Hero ── */}
      <section
        className="relative flex min-h-[100dvh] items-center justify-center"
        style={{ backgroundColor: '#1A1A1A' }}
      >
        <div className="mx-auto max-w-[800px] px-6 text-center">
          {/* Label */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-4 text-[11px] uppercase"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              letterSpacing: '0.15em',
              color: '#E8A838',
            }}
          >
            The Method
          </motion.p>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              color: '#F5EFE6',
            }}
          >
            Learning Shouldn&apos;t Be Passive
          </motion.h1>

          {/* Subline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mx-auto mt-6 max-w-[600px] text-base leading-[1.7]"
            style={{
              fontFamily: "'Inter', system-ui, sans-serif",
              color: 'rgba(163, 163, 163, 0.8)',
              fontSize: '18px',
            }}
          >
            Most people read technical books like novels — cover to cover, highlighting as they go. But the research is clear: passive reading creates an illusion of competence. BookLevel turns every chapter into an active learning experience.
          </motion.p>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="mt-16"
          >
            <div className="flex justify-center">
              <ChevronDown
                size={24}
                color="#E8A838"
                className="animate-bounce"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Section 2: The Learning Philosophy ── */}
      <section className="py-[160px]" style={{ backgroundColor: '#1A1A1A' }}>
        <div className="mx-auto max-w-[1000px] px-6">
          <div className="grid gap-16 lg:grid-cols-[55%_45%] lg:items-start">
            {/* Left Column: Philosophy Text */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
            >
              <p
                className="mb-3 text-[11px] uppercase"
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  letterSpacing: '0.1em',
                  color: '#E8A838',
                }}
              >
                Our Approach
              </p>
              <h2
                className="mb-8"
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: 'clamp(2rem, 4vw, 3rem)',
                  lineHeight: 1.2,
                  letterSpacing: '-0.02em',
                  color: '#F5EFE6',
                }}
              >
                Books Are Boss Fights
              </h2>

              <div className="flex flex-col gap-6">
                <p
                  className="text-base leading-[1.7]"
                  style={{
                    fontFamily: "'Inter', system-ui, sans-serif",
                    color: 'rgba(163, 163, 163, 0.8)',
                    fontSize: '16px',
                  }}
                >
                  Traditional learning treats books as information delivery systems. You read, you highlight, you move on. But cognitive science tells us that the act of retrieving information — pulling it from memory, not just recognizing it — is what creates durable learning.
                </p>
                <p
                  className="text-base leading-[1.7]"
                  style={{
                    fontFamily: "'Inter', system-ui, sans-serif",
                    color: 'rgba(163, 163, 163, 0.8)',
                    fontSize: '16px',
                  }}
                >
                  BookLevel treats each book as a series of &lsquo;boss fights&rsquo; — challenges that require you to actively demonstrate understanding. You can&rsquo;t just read about working memory; you have to explain how it affects your code reading. You can&rsquo;t just skim the chapter on ownership; you have to apply it to a novel problem.
                </p>
                <p
                  className="text-base leading-[1.7]"
                  style={{
                    fontFamily: "'Inter', system-ui, sans-serif",
                    color: 'rgba(163, 163, 163, 0.8)',
                    fontSize: '16px',
                  }}
                >
                  This isn&rsquo;t gamification for gamification&rsquo;s sake. The XP, levels, and skill trees are scaffolding — motivational structures that keep you engaged while the real work (active recall, spaced repetition, deliberate practice) happens underneath.
                </p>
              </div>
            </motion.div>

            {/* Right Column: Learning Pyramid */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex items-center"
            >
              <LearningPyramid />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Section 3: Cognitive Science Principles ── */}
      <section className="py-[160px]" style={{ backgroundColor: '#262626' }}>
        <div className="mx-auto max-w-[1200px] px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <p
              className="mb-3 text-[11px] uppercase"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                letterSpacing: '0.1em',
                color: '#E8A838',
              }}
            >
              The Science
            </p>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                lineHeight: 1.2,
                letterSpacing: '-0.02em',
                color: '#F5EFE6',
              }}
            >
              Built on Research
            </h2>
            <p
              className="mt-3 max-w-[600px] text-base text-[#A3A3A3]"
              style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
            >
              Every feature in BookLevel maps to a well-established principle from cognitive psychology and learning science.
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2">
            {PRINCIPLES.map((principle, i) => {
              const Icon = principle.icon;
              return (
                <motion.div
                  key={principle.title}
                  initial={{ opacity: 0, y: 25, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{
                    duration: 0.7,
                    delay: i < 4 ? i * 0.12 : (i - 4) * 0.12 + 0.06,
                    ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
                  }}
                  className="group cursor-default"
                >
                  <div
                    className="h-full rounded-xl p-8 transition-all duration-300 hover:-translate-y-[3px]"
                    style={{
                      backgroundColor: '#1A1A1A',
                      border: '1px solid rgba(245, 239, 230, 0.08)',
                      borderLeft: `3px solid ${principle.color}`,
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = 'rgba(232, 168, 56, 0.4)';
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = 'rgba(245, 239, 230, 0.08)';
                    }}
                  >
                    <div className="mb-4 flex items-center gap-3">
                      <div
                        className="flex h-10 w-10 items-center justify-center rounded-lg"
                        style={{ backgroundColor: principle.color + '1A' }}
                      >
                        <div style={{ color: principle.color }}><Icon size={20} /></div>
                      </div>
                      <h3
                        className="text-lg text-[#F5EFE6]"
                        style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 500 }}
                      >
                        {principle.title}
                      </h3>
                    </div>

                    <p
                      className="text-sm leading-relaxed"
                      style={{
                        fontFamily: "'Inter', system-ui, sans-serif",
                        color: 'rgba(163, 163, 163, 0.8)',
                      }}
                    >
                      {principle.description}
                    </p>

                    <p
                      className="mt-3 text-xs leading-relaxed"
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        color: '#E8A838',
                        fontSize: '12px',
                      }}
                    >
                      In BookLevel: {principle.bookLevelApplication}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Section 4: The Methodology ── */}
      <section className="py-[160px]" style={{ backgroundColor: '#1A1A1A' }}>
        <div className="mx-auto max-w-[1000px] px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="mb-16 text-center"
          >
            <p
              className="mb-3 text-[11px] uppercase"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                letterSpacing: '0.1em',
                color: '#E8A838',
              }}
            >
              How It Works
            </p>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                lineHeight: 1.2,
                letterSpacing: '-0.02em',
                color: '#F5EFE6',
              }}
            >
              The BookLevel Method
            </h2>
          </motion.div>

          <MethodologyTimeline />
        </div>
      </section>

      {/* ── Section 5: CTA + Footer hint ── */}
      <section
        className="py-[140px]"
        style={{
          background: 'linear-gradient(180deg, #262626 0%, #1A1A1A 100%)',
        }}
      >
        <div className="mx-auto max-w-[800px] px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
              color: '#F5EFE6',
            }}
          >
            Ready to Learn Differently?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-4 text-lg text-[#A3A3A3]"
            style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
          >
            10 books. 4 paths. Infinite levels.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-transform duration-200 hover:scale-105"
              style={{
                backgroundColor: '#E8A838',
                color: '#1A1A1A',
                fontFamily: "'Inter', system-ui, sans-serif",
              }}
            >
              Choose Your Path
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/path/mindset-mastery"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-[#A3A3A3] transition-colors duration-200 hover:text-[#F5EFE6]"
              style={{
                border: '1px solid rgba(245, 239, 230, 0.08)',
                fontFamily: "'Inter', system-ui, sans-serif",
              }}
            >
              Browse All Books
              <ArrowRight size={14} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
