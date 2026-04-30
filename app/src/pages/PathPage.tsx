import { useParams, Link } from 'react-router';
import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import {
  Brain,
  Crown,
  Code2,
  Box,
  ArrowRight,
  ChevronLeft,
  BookOpen,
  CheckCircle2,
  Circle,
} from 'lucide-react';
import { getPathBySlug, getBooksByPath } from '@/data/curriculum';
import type { Book } from '@/data/curriculum';

gsap.registerPlugin(ScrollTrigger);

// ─── Data Maps ───

const PATH_ICON_MAP: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  'mindset-mastery': Brain,
  'leadership-career': Crown,
  'code-craft': Code2,
  'rust-mastery': Box,
};

const PATH_SKILL_NODES: Record<string, string[]> = {
  'mindset-mastery': [
    'Short-Term Memory',
    'Long-Term Memory',
    'Working Memory',
    'Cognitive Load',
    'Expert Pattern Recognition',
  ],
  'leadership-career': [
    'Survival Mode',
    'Learning Mode',
    'Self-Organization',
    'Personal Branding',
    'Career Mapping',
    'Technology Strategy',
    'Executive Communication',
  ],
  'code-craft': [
    'Code Quality Fundamentals',
    'Testing Strategies',
    'Refactoring Patterns',
    'Tradeoff Analysis',
    'System Design Decisions',
    'Technical Decision Making',
  ],
  'rust-mastery': [
    'Ownership & Borrowing',
    'Memory Safety',
    'Systems Programming',
    'Concurrency Patterns',
    'Async Runtime',
    'REST API Design',
    'Web Frameworks',
    'Game Networking',
    'Client-Server Architecture',
  ],
};

const PATH_DESCRIPTIONS: Record<string, string> = {
  'mindset-mastery':
    'Understand how your brain processes code, learns new skills, and develops expertise. This path combines cognitive science with practical programming psychology.',
  'leadership-career':
    'Grow from individual contributor to tech leader. Learn adaptive leadership, career strategy, and how to think at the CTO level.',
  'code-craft':
    'Master the craft of writing software. Go beyond syntax — learn to make good decisions, write maintainable code, and avoid costly mistakes.',
  'rust-mastery':
    'Build fast, safe, concurrent systems with Rust. From memory management to async web services to multiplayer game networking.',
};

const COGNITIVE_PRINCIPLES: string[] = [
  'Active Recall',
  'Spaced Repetition',
  'Elaborative Interrogation',
  'Dual Coding',
  'Interleaving',
  'Concrete Examples',
  'Generation Effect',
  'Desirable Difficulty',
];

// ─── Skill Tree GSAP Component ───

function SkillTreeSVG({ color, nodes }: { color: string; nodes: string[] }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRefs = useRef<SVGPathElement[]>([]);
  const nodeRefs = useRef<(SVGGElement | null)[]>([]);
  const labelRefs = useRef<(SVGTextElement | null)[]>([]);

  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 640;

  useEffect(() => {
    if (isMobile) return;

    const section = sectionRef.current;
    const svg = svgRef.current;
    if (!section || !svg) return;

    const ctx = gsap.context(() => {
      // Animate each connecting line
      pathRefs.current.forEach((path) => {
        if (!path) return;
        const length = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
            end: 'bottom 80%',
            scrub: 1,
          },
        });
      });

      // Animate nodes popping in
      nodeRefs.current.forEach((node, i) => {
        if (!node) return;
        gsap.set(node, { scale: 0, transformOrigin: 'center' });
        gsap.to(node, {
          scale: 1,
          duration: 0.3,
          ease: 'back.out(2)',
          scrollTrigger: {
            trigger: section,
            start: `top+=${(i / nodes.length) * 300} 70%`,
            toggleActions: 'play none none reverse',
          },
        });
      });

      // Animate labels fading in
      labelRefs.current.forEach((label, i) => {
        if (!label) return;
        gsap.set(label, { opacity: 0 });
        gsap.to(label, {
          opacity: 1,
          duration: 0.3,
          scrollTrigger: {
            trigger: section,
            start: `top+=${(i / nodes.length) * 300 + 50} 70%`,
            toggleActions: 'play none none reverse',
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, [color, nodes, isMobile]);

  // Layout calculation
  const nodeCount = nodes.length;
  const nodeRadius = 24;
  const nodeSpacing = isMobile ? 100 : 140;
  const startX = isMobile ? 60 : 80;
  const svgWidth = startX * 2 + (nodeCount - 1) * nodeSpacing;
  const svgHeight = isMobile ? 200 : 220;
  const centerY = svgHeight / 2;

  return (
    <div ref={sectionRef} className="w-full overflow-x-auto overflow-y-visible pb-4">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        className="mx-auto"
        style={{ minWidth: isMobile ? `${svgWidth}px` : '100%', maxWidth: '1000px' }}
      >
        {/* Connecting lines */}
        {nodes.map((_, i) => {
          if (i === 0) return null;
          const x1 = startX + (i - 1) * nodeSpacing;
          const x2 = startX + i * nodeSpacing;
          return (
            <path
              key={`line-${i}`}
              ref={(el) => {
                if (el) pathRefs.current[i - 1] = el;
              }}
              d={`M ${x1 + nodeRadius} ${centerY} L ${x2 - nodeRadius} ${centerY}`}
              fill="none"
              stroke={color}
              strokeWidth="2"
              opacity={0.3}
              strokeLinecap="round"
            />
          );
        })}

        {/* Nodes */}
        {nodes.map((nodeName, i) => {
          const x = startX + i * nodeSpacing;
          const Icon = i === 0 ? BookOpen : i === nodes.length - 1 ? CheckCircle2 : Circle;

          return (
            <g key={`node-${i}`}>
              <g
                ref={(el) => {
                  nodeRefs.current[i] = el;
                }}
              >
                {/* Outer glow ring */}
                <circle
                  cx={x}
                  cy={centerY}
                  r={nodeRadius + 4}
                  fill="none"
                  stroke={color}
                  strokeWidth="2"
                  opacity={0.2}
                />
                {/* Main circle */}
                <circle
                  cx={x}
                  cy={centerY}
                  r={nodeRadius}
                  fill={i === 0 ? color : '#262626'}
                  stroke={color}
                  strokeWidth="2"
                  strokeDasharray={i === 0 ? '0' : '4 2'}
                />
                {/* Icon */}
                <foreignObject x={x - 12} y={centerY - 12} width={24} height={24}>
                  <div className="flex h-full w-full items-center justify-center">
                    <Icon size={16} color={i === 0 ? '#1A1A1A' : color} />
                  </div>
                </foreignObject>
              </g>
              {/* Label */}
              <text
                ref={(el) => {
                  labelRefs.current[i] = el;
                }}
                x={x}
                y={centerY + nodeRadius + 24}
                textAnchor="middle"
                fill="#A3A3A3"
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '10px',
                  letterSpacing: '0.02em',
                }}
              >
                {nodeName.length > 14 && isMobile
                  ? nodeName.slice(0, 12) + '...'
                  : nodeName}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// ─── Book Card ───

function BookCard({ book, pathColor }: { book: Book; pathColor: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
      className="group cursor-pointer"
    >
      <Link to={`/book/${book.slug}`} className="block">
        <div
          className="overflow-hidden rounded-xl transition-all duration-300 hover:-translate-y-1"
          style={{
            backgroundColor: '#262626',
            border: '1px solid rgba(245, 239, 230, 0.08)',
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.borderColor = pathColor + '66';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.borderColor = 'rgba(245, 239, 230, 0.08)';
          }}
        >
          {/* Cover */}
          <div className="relative aspect-[2/3] overflow-hidden">
            <img
              src={book.coverImage}
              alt={book.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {/* Path badge */}
            <div
              className="absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] uppercase"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                letterSpacing: '0.1em',
                backgroundColor: pathColor + '26',
                color: pathColor,
                borderLeft: `4px solid ${pathColor}`,
              }}
            >
              {book.pathName}
            </div>
          </div>

          {/* Info */}
          <div className="p-6">
            <h3
              className="text-xl text-[#F5EFE6]"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 500 }}
            >
              {book.title}
            </h3>
            <p className="mt-1 text-sm text-[#A3A3A3]" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
              {book.author}
            </p>

            {/* Meta */}
            <div className="mt-3 flex items-center gap-3">
              <span
                className="rounded-full px-2.5 py-0.5 text-[11px]"
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  backgroundColor: '#1A1A1A',
                  color: '#A3A3A3',
                }}
              >
                {book.difficulty}
              </span>
              <span
                className="text-[11px] text-[#A3A3A3]"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                {book.timeEstimate}
              </span>
            </div>

            {/* Description */}
            <p className="mt-3 text-sm leading-relaxed text-[#A3A3A3]/70" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
              {book.description}
            </p>

            {/* CTA */}
            <div
              className="mt-4 flex items-center gap-1 text-sm font-medium"
              style={{ color: pathColor, fontFamily: "'Inter', system-ui, sans-serif" }}
            >
              View Curriculum
              <ArrowRight size={14} />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

// ─── Mini Skill Tree (for cognitive science section) ───

function MiniSkillTree({ color, nodes }: { color: string; nodes: string[] }) {
  const displayNodes = nodes.slice(0, 4);
  const nodeCount = displayNodes.length;
  const nodeRadius = 18;
  const spacing = 70;
  const startY = 40;
  const svgWidth = 140;
  const svgHeight = nodeCount * spacing + 20;

  return (
    <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="mx-auto w-full max-w-[300px]">
      {/* Vertical connecting line */}
      <line
        x1={svgWidth / 2}
        y1={startY}
        x2={svgWidth / 2}
        y2={startY + (nodeCount - 1) * spacing}
        stroke={color}
        strokeWidth="2"
        opacity={0.3}
      />

      {displayNodes.map((nodeName, i) => {
        const y = startY + i * spacing;
        return (
          <g key={i}>
            <circle
              cx={svgWidth / 2}
              cy={y}
              r={nodeRadius}
              fill={i === 0 ? color : '#262626'}
              stroke={color}
              strokeWidth="2"
            />
            <text
              x={svgWidth / 2 + nodeRadius + 12}
              y={y + 4}
              fill="#F5EFE6"
              style={{
                fontFamily: "'Inter', system-ui, sans-serif",
                fontSize: '12px',
              }}
            >
              {nodeName}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─── Main Path Page ───

export default function PathPage() {
  const { slug } = useParams<{ slug: string }>();
  const path = getPathBySlug(slug ?? '');
  const books = slug ? getBooksByPath(slug) : [];

  const skillNodes = slug ? PATH_SKILL_NODES[slug] || [] : [];
  const description = slug ? PATH_DESCRIPTIONS[slug] || '' : '';
  const PathIcon = slug ? PATH_ICON_MAP[slug] || Brain : Brain;
  const gridCols = books.length <= 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-3';

  if (!path) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl text-[#F5EFE6]">Path not found</h1>
          <p className="mt-2 text-[#A3A3A3]">The learning path you are looking for does not exist.</p>
        </div>
      </div>
    );
  }

  const firstBookSlug = path.books[0]?.slug;

  return (
    <div>
      {/* ── Section 1: Path Hero ── */}
      <section
        className="relative flex min-h-[70vh] items-center overflow-hidden"
        style={{ backgroundColor: '#1A1A1A' }}
      >
        {/* Background gradient */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at 30% 50%, ${path.color}26 0%, transparent 70%)`,
          }}
        />

        <div className="relative mx-auto w-full max-w-[1200px] px-6">
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-6 flex items-center gap-2"
            style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '12px' }}
          >
            <Link to="/" className="text-[#A3A3A3] transition-colors hover:text-[#E8A838]">
              BookLevel
            </Link>
            <span className="text-[#A3A3A3]">/</span>
            <Link to="/" className="text-[#A3A3A3] transition-colors hover:text-[#E8A838]">
              Paths
            </Link>
          </motion.div>

          {/* Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number] }}
            className="mb-4"
          >
            <div
              className="flex h-16 w-16 items-center justify-center rounded-2xl"
              style={{ backgroundColor: path.color + '26', border: `1px solid ${path.color}40` }}
            >
              <PathIcon size={32} color={path.color} />
            </div>
          </motion.div>

          {/* Label */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="mb-2 text-[11px] uppercase"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              letterSpacing: '0.15em',
              color: path.color,
            }}
          >
            {path.name}
          </motion.p>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="max-w-3xl"
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
              color: '#F5EFE6',
            }}
          >
            {path.name}
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-4 max-w-2xl text-base leading-relaxed"
            style={{
              fontFamily: "'Inter', system-ui, sans-serif",
              color: '#A3A3A3',
            }}
          >
            {description}
          </motion.p>

          {/* Meta */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-4 text-xs text-[#A3A3A3]"
            style={{ fontFamily: "'JetBrains Mono', monospace", letterSpacing: '0.02em' }}
          >
            {books.length} books ·{' '}
            {books.reduce((acc, b) => {
              const hours = b.timeEstimate.split('-').map((h) => parseInt(h));
              return acc + (hours[0] || 0);
            }, 0)}
            –
            {books.reduce((acc, b) => {
              const hours = b.timeEstimate.split('-').map((h) => parseInt(h));
              return acc + (hours[1] || hours[0] || 0);
            }, 0)}{' '}
            hours · {books[0]?.difficulty || ''}
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-8"
          >
            <Link
              to={`/book/${firstBookSlug}`}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-transform duration-200 hover:scale-105"
              style={{
                backgroundColor: path.color,
                color: '#1A1A1A',
                fontFamily: "'Inter', system-ui, sans-serif",
              }}
            >
              Start First Book
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── Section 2: Skill Tree Overview ── */}
      <section className="py-[140px]" style={{ backgroundColor: '#1A1A1A' }}>
        <div className="mx-auto max-w-[1200px] px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <p
              className="mb-3 text-[11px] uppercase"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                letterSpacing: '0.1em',
                color: path.color,
              }}
            >
              Your Skill Tree
            </p>
            <h2
              className="max-w-xl"
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                lineHeight: 1.2,
                letterSpacing: '-0.02em',
                color: '#F5EFE6',
              }}
            >
              What You&apos;ll Master
            </h2>
            <p
              className="mt-3 text-sm text-[#A3A3A3]"
              style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
            >
              Each node represents a key competency. Complete chapters to unlock new skills.
            </p>
          </motion.div>

          <SkillTreeSVG color={path.color} nodes={skillNodes} />
        </div>
      </section>

      {/* ── Section 3: Books in This Path ── */}
      <section className="py-[140px]" style={{ backgroundColor: '#1A1A1A' }}>
        <div className="mx-auto max-w-[1200px] px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <p
              className="mb-3 text-[11px] uppercase"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                letterSpacing: '0.1em',
                color: path.color,
              }}
            >
              The Curriculum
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
              Books in This Path
            </h2>
          </motion.div>

          <div className={`grid gap-8 sm:grid-cols-2 ${gridCols}`}>
            {books.map((book) => (
              <BookCard key={book.id} book={book} pathColor={path.color} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Section 4: Cognitive Science Integration ── */}
      <section className="py-[120px]" style={{ backgroundColor: '#262626' }}>
        <div className="mx-auto max-w-[1200px] px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <p
              className="mb-3 text-[11px] uppercase"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                letterSpacing: '0.1em',
                color: path.color,
              }}
            >
              Learning Science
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
              How This Path Uses Cognitive Science
            </h2>
          </motion.div>

          <div className="grid gap-12 lg:grid-cols-2">
            {/* Left: Principles List */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8 }}
              className="flex flex-col gap-4"
            >
              {COGNITIVE_PRINCIPLES.map((principle, i) => (
                <motion.div
                  key={principle}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: path.color }}
                  />
                  <div>
                    <p
                      className="text-base text-[#F5EFE6]"
                      style={{ fontFamily: "'Inter', system-ui, sans-serif", fontWeight: 500 }}
                    >
                      {principle}
                    </p>
                    <p className="text-sm text-[#A3A3A3]" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
                      Applied throughout this path to maximize retention
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Right: Mini Skill Tree */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: 0.3 }}
            >
              <MiniSkillTree color={path.color} nodes={skillNodes} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Section 5: CTA ── */}
      <section className="py-[120px]" style={{ backgroundColor: '#1A1A1A' }}>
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
            Ready to Begin?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-4 text-base text-[#A3A3A3]"
            style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
          >
            Start with the first book and begin unlocking skills.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-8 flex flex-col items-center gap-4"
          >
            <Link
              to={`/book/${firstBookSlug}`}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-transform duration-200 hover:scale-105"
              style={{
                backgroundColor: path.color,
                color: '#1A1A1A',
                fontFamily: "'Inter', system-ui, sans-serif",
              }}
            >
              Start First Book
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/"
              className="flex items-center gap-1 text-sm font-medium text-[#A3A3A3] transition-colors hover:text-[#F5EFE6]"
              style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
            >
              <ChevronLeft size={14} />
              Back to All Paths
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
