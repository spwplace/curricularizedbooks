import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useParams, Link } from 'react-router';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Check,
  Lock,
  Flame,
  Target,
  RotateCcw,
  ChevronRight,
  BookOpen,
  Sparkles,
  ArrowRight,
  Trophy,
  Zap,
  Star,
} from 'lucide-react';
import { getBookBySlug, books } from '@/data/curriculum';
import { useGamification } from '@/hooks/useGamification';

gsap.registerPlugin(ScrollTrigger);

// ─── XP Values for Ratings ───
const XP_VALUES = {
  again: 10,
  hard: 20,
  good: 35,
  easy: 50,
} as const;

const RATING_COLORS = {
  again: '#EF4444',
  hard: '#F97316',
  good: '#3B82F6',
  easy: '#22C55E',
} as const;

const RATING_LABELS = {
  again: 'Again',
  hard: 'Hard',
  good: 'Good',
  easy: 'Easy',
} as const;

// ─── Skill Tree Concepts per Chapter (for 10 books) ───
const SKILL_TREE_CONCEPTS: Record<string, string[][]> = {
  'programmers-brain': [
    ['STM capacity', 'Code reading', 'Variable tracking', 'Syntax recognition'],
    ['Fluency building', 'Drilling techniques', 'Pattern matching', 'Syntax trees', 'Muscle memory'],
    ['Cognitive load theory', 'Extraneous load', 'Germane load', 'Chunking strategies'],
    ['Working memory limits', 'Refactoring tactics', 'Beacons', 'Mental models'],
    ['LTM storage', 'Retrieval practice', 'Schema building', 'Expert memory'],
    ['Interleaving', 'Deliberate practice', 'Code review', 'Expert patterns', 'Transfer'],
  ],
  'design-for-the-mind': [
    ['Reciprocity', 'Commitment', 'Social proof', 'Liking'],
    ['Intrinsic motivation', 'Extrinsic motivation', 'Autonomy', 'Mastery', 'Purpose'],
    ['Choice architecture', 'Defaults', 'Anchoring', 'Loss aversion'],
    ['Credibility signals', 'Trust patterns', 'Transparency', 'Consistency'],
    ['Visual hierarchy', 'Selective attention', 'Change blindness', 'Gestalt principles'],
    ['Working memory', 'Spacing effect', 'Testing effect', 'Multimodal learning', 'Forgetting curve'],
  ],
  'elastic-leadership': [
    ['Team mode detection', 'Leadership adaptability', 'Context awareness', 'Situational leadership'],
    ['Crisis management', 'Direct control', 'Short-term focus', 'Rapid decisions', 'Damage control'],
    ['Skill building', 'Mentoring', 'Safe-to-fail experiments', 'Growth mindset'],
    ['Delegation', 'Trust building', 'Autonomy', 'Decision distribution', 'Self-correction'],
    ['Mode transitions', 'Leadership styles', 'Team assessment', 'Adaptation triggers'],
    ['Continuous improvement', 'Feedback loops', 'Team evolution', 'Sustainability', 'Maturity model'],
  ],
  'own-your-tech-career': [
    ['Career ownership mindset', 'Proactive planning', 'Self-assessment', 'Goal setting'],
    ['Personal branding', 'Online presence', 'Thought leadership', 'Portfolio building', 'Reputation'],
    ['Network value', 'Relationship building', 'Mentorship', 'Community participation', 'Reciprocity'],
    ['Career mapping', 'Opportunity evaluation', 'Risk assessment', 'Timing decisions'],
    ['Negotiation', 'Strategic moves', 'Lateral moves', 'Promotion strategy'],
    ['Continuous learning', 'Adaptability', 'Long-term vision', 'Resilience', 'Legacy'],
  ],
  'think-like-a-cto': [
    ['Strategy alignment', 'Business goals', 'Technical vision', 'Roadmapping', 'KPIs'],
    ['Team composition', 'Hiring strategy', 'Culture building', 'Performance management'],
    ['Decision frameworks', 'Risk analysis', 'Tradeoff evaluation', 'Architecture review'],
    ['Stakeholder management', 'Executive communication', 'Board presentations', 'Influence'],
    ['Debt classification', 'Refactoring strategy', 'Quality metrics', 'Investment decisions'],
    ['Scaling patterns', 'Growth planning', 'Infrastructure', 'Team scaling', 'Maturity'],
  ],
  'skills-of-successful-software-engineer': [
    ['Clean code', 'Naming', 'Functions', 'Comments'],
    ['Unit testing', 'TDD', 'Integration testing', 'Test pyramid', 'Mocking'],
    ['Code smells', 'Refactoring patterns', 'Technical debt', 'Safe refactoring'],
    ['SOLID principles', 'Design patterns', 'Architecture', 'Abstraction', 'Coupling'],
    ['Code review', 'Pair programming', 'Communication', 'Feedback', 'Conflict resolution'],
    ['Learning strategies', 'Skill acquisition', 'Adaptability', 'Curiosity', 'Teaching'],
  ],
  'software-mistakes-and-tradeoffs': [
    ['Tradeoff analysis', 'Context factors', 'Decision records', 'Reversibility'],
    ['Optimization timing', 'Profiling', 'Hot paths', 'Readability value'],
    ['Storage options', 'Query patterns', 'Scaling axes', 'Migration cost'],
    ['Error types', 'Recovery strategies', 'Failure modes', 'Resilience patterns'],
    ['Monolith vs microservices', 'Communication', 'Data ownership', 'Consistency'],
    ['Post-mortems', 'Blameless culture', 'Learning loops', 'Pattern recognition'],
  ],
  'rust-in-action': [
    ['Variables', 'Mutability', 'Types', 'Functions'],
    ['Ownership rules', 'Borrowing', 'References', 'Lifetimes', 'Slices'],
    ['Structs', 'Enums', 'Pattern matching', 'Methods', 'Traits'],
    ['Lifetime annotations', 'Generic lifetimes', 'Lifetime elision', 'Static lifetime'],
    ['Vectors', 'Strings', 'HashMaps', 'Iterators', 'Closures'],
    ['File I/O', 'Error handling', 'Command-line args', 'Standard output'],
  ],
  'rust-web-development': [
    ['HTTP basics', 'Web frameworks', 'Routing', 'Middleware'],
    ['async/await', 'Futures', 'Streams', 'Task scheduling', 'Runtime'],
    ['CRUD operations', 'Request handling', 'Response formatting', 'Status codes'],
    ['Connection pooling', 'Migrations', 'Query builders', 'Transactions', 'ORMs'],
    ['JWT', 'OAuth', 'Password hashing', 'HTTPS', 'CORS'],
    ['Unit tests', 'Integration tests', 'Docker', 'CI/CD', 'Deployment'],
  ],
  'multiplayer-game-development-in-rust': [
    ['Game loops', 'State management', 'Rendering', 'Input handling'],
    ['Entities', 'Components', 'Systems', 'World', 'Queries'],
    ['TCP vs UDP', 'Serialization', 'Protocol design', 'Message framing'],
    ['Authoritative server', 'Client prediction', 'Reconciliation', 'Interpolation'],
    ['Snapshot interpolation', 'Entity interpolation', 'Dead reckoning', 'Lag compensation'],
    ['Containerization', 'Load balancing', 'Matchmaking', 'Monitoring', 'Scaling'],
  ],
};

// ─── Cross-book connections ───
function getCrossBookConnections(currentBookSlug: string) {
  const allBooks = books;
  const currentBook = allBooks.find((b) => b.slug === currentBookSlug);
  if (!currentBook) return [];

  return allBooks
    .filter(
      (b) =>
        b.slug !== currentBookSlug &&
        b.pathSlug === currentBook.pathSlug
    )
    .slice(0, 2)
    .map((book) => ({
      slug: book.slug,
      title: book.title,
      pathColor: book.pathColor,
      connection: `Shared concepts with ${currentBook.title} on ${book.pathName}`,
    }));
}

// ─── Confetti Component ───
function ConfettiCanvas({
  active,
  color,
}: {
  active: boolean;
  color: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.offsetWidth * 2;
    canvas.height = canvas.offsetHeight * 2;
    ctx.scale(2, 2);

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      color: string;
      size: number;
      alpha: number;
      rotation: number;
      rotationSpeed: number;
    }> = [];

    const colors = [color, '#E8A838', '#22C55E', '#3B82F6', '#F43F5E'];
    const w = canvas.offsetWidth;
    const h = canvas.offsetHeight;

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: w / 2,
        y: h / 2,
        vx: (Math.random() - 0.5) * 12,
        vy: (Math.random() - 1) * 14 - 2,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 6 + 3,
        alpha: 1,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.3,
      });
    }

    let animId: number;
    const gravity = 0.3;

    function animate() {
      if (!ctx) return;
      ctx.clearRect(0, 0, w, h);
      let alive = false;

      for (const p of particles) {
        if (p.alpha <= 0) continue;
        alive = true;
        p.vy += gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;
        p.alpha -= 0.008;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      }

      if (alive) {
        animId = requestAnimationFrame(animate);
      }
    }

    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, [active, color]);

  if (!active) return null;
  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 50,
      }}
    />
  );
}

// ─── XP Progress Ring ───
function XPProgressRing({
  xp,
  level,
  size = 80,
  color,
}: {
  xp: number;
  level: number;
  size?: number;
  color: string;
}) {
  const radius = (size - 8) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = (xp % 100) / 100;
  const offset = circumference * (1 - progress);

  return (
    <div className="relative flex flex-col items-center gap-1">
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(245, 239, 230, 0.08)"
          strokeWidth={4}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={4}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
        />
      </svg>
      <div
        className="absolute flex items-center justify-center font-display text-[#F5EFE6]"
        style={{
          top: size / 2,
          left: '50%',
          transform: 'translate(-50%, -50%)',
          fontSize: size * 0.3,
          fontWeight: 700,
        }}
      >
        {level}
      </div>
      <span
        className="font-mono-label text-xs uppercase tracking-[0.1em]"
        style={{ color: '#A3A3A3' }}
      >
        Level {level}
      </span>
    </div>
  );
}

// ─── Floating XP Animation ───
function FloatingXP({
  amount,
  x,
  y,
  onDone,
}: {
  amount: number;
  x: number;
  y: number;
  onDone: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 1, y: 0, scale: 1 }}
      animate={{ opacity: 0, y: -60, scale: 1.5 }}
      transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
      onAnimationComplete={onDone}
      className="pointer-events-none fixed z-[100] font-mono-label text-lg font-bold"
      style={{
        left: x,
        top: y,
        color: '#E8A838',
        textShadow: '0 0 10px rgba(232, 168, 56, 0.5)',
      }}
    >
      +{amount} XP
    </motion.div>
  );
}

// ─── Main Page Component ───
export default function CurriculumPage() {
  const { slug } = useParams<{ slug: string }>();
  const book = getBookBySlug(slug ?? '');
  const gamification = useGamification();

  // Active chapter & concept state
  const [activeChapter, setActiveChapter] = useState(0);
  const [activeConcept, setActiveConcept] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [floatingXP, setFloatingXP] = useState<
    Array<{ id: number; amount: number; x: number; y: number }>
  >([]);
  const [showCelebration, setShowCelebration] = useState(false);
  const [teachBackText, setTeachBackText] = useState('');
  const [teachBackSubmitted, setTeachBackSubmitted] = useState(false);
  const [cardFlipped, setCardFlipped] = useState(false);

  // Refs
  const skillTreeRef = useRef<HTMLDivElement>(null);
  const activeRecallRef = useRef<HTMLDivElement>(null);
  const xpCounterRef = useRef<HTMLSpanElement>(null);

  // Get concepts for this book
  const concepts = useMemo(
    () => SKILL_TREE_CONCEPTS[slug ?? ''] || book?.chapters.map(() => []) || [],
    [slug, book]
  );

  // Computed values
  const completionPercent = book
    ? gamification.getBookCompletionPercent(book.slug, book.chapters.length)
    : 0;
  const bookXP = book ? gamification.getBookXP(book.slug) : 0;

  // Chapter is "unlocked" if previous chapter is completed (or it's the first)
  const isChapterUnlocked = useCallback(
    (idx: number) => {
      if (idx === 0) return true;
      if (!book) return false;
      return gamification.isChapterCompleted(book.slug, book.chapters[idx - 1].number);
    },
    [book, gamification]
  );

  const isChapterCompleted = useCallback(
    (idx: number) => {
      if (!book) return false;
      return gamification.isChapterCompleted(book.slug, book.chapters[idx].number);
    },
    [book, gamification]
  );

  // Skill tree GSAP
  useEffect(() => {
    if (!skillTreeRef.current || !book) return;

    const ctx = gsap.context(() => {
      const nodes = skillTreeRef.current!.querySelectorAll('.skill-node');
      const lines = skillTreeRef.current!.querySelectorAll('.skill-line');

      gsap.set(nodes, { scale: 0, opacity: 0 });
      gsap.set(lines, { strokeDasharray: 200, strokeDashoffset: 200 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: skillTreeRef.current,
          start: 'top 70%',
          end: 'bottom 30%',
          toggleActions: 'play none none none',
        },
      });

      lines.forEach((line, i) => {
        tl.to(line, { strokeDashoffset: 0, duration: 0.4, ease: 'power2.out' }, i * 0.15);
        tl.to(
          nodes[i + 1],
          { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(1.7)' },
          '-=0.1'
        );
      });

      // Last nodes batch
      if (nodes.length > lines.length + 1) {
        tl.to(
          nodes[nodes.length - 1],
          { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(1.7)' },
          '-=0.05'
        );
      }
    }, skillTreeRef);

    return () => ctx.revert();
  }, [book]);

  // Handle rating click
  const handleRating = useCallback(
    (rating: keyof typeof XP_VALUES) => {
      if (!book) return;
      const xpGained = XP_VALUES[rating];
      gamification.rateChapter(book.slug, book.chapters[activeChapter].number, rating);

      // Floating XP
      const id = Date.now() + Math.random();
      setFloatingXP((prev) => [
        ...prev,
        { id, amount: xpGained, x: window.innerWidth / 2 - 40, y: window.innerHeight / 2 },
      ]);

      // Move to next after delay
      setTimeout(() => {
        setCardFlipped(false);
        setShowAnswer(false);

        const chapterConcepts = concepts[activeChapter] || [];
        if (activeConcept < chapterConcepts.length - 1) {
          setActiveConcept((c) => c + 1);
        } else if (activeChapter < (book?.chapters.length ?? 0) - 1) {
          setActiveChapter((c) => c + 1);
          setActiveConcept(0);
        } else {
          setShowCelebration(true);
        }
      }, 600);
    },
    [book, activeChapter, activeConcept, concepts, gamification]
  );

  // Remove floating XP
  const removeFloatingXP = useCallback((id: number) => {
    setFloatingXP((prev) => prev.filter((f) => f.id !== id));
  }, []);

  // Handle teach back submit
  const handleTeachBackSubmit = useCallback(() => {
    if (!book || !teachBackText.trim()) return;
    gamification.awardXP(25, book.slug, book.chapters[activeChapter].number);
    setTeachBackSubmitted(true);
    const id = Date.now() + Math.random();
    setFloatingXP((prev) => [
      ...prev,
      { id, amount: 25, x: window.innerWidth / 2 - 30, y: window.innerHeight / 2 + 100 },
    ]);
  }, [book, teachBackText, activeChapter, gamification]);

  // Scroll to active recall
  const scrollToActiveRecall = useCallback(() => {
    activeRecallRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  if (!book) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <h1
            className="text-2xl text-[#F5EFE6]"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            Curriculum not found
          </h1>
          <p className="mt-2 text-[#A3A3A3]">
            The curriculum you are looking for does not exist.
          </p>
          <Link
            to="/"
            className="mt-6 inline-block rounded-full px-6 py-2 text-sm text-[#1A1A1A]"
            style={{ backgroundColor: '#E8A838' }}
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const chapterConcepts = concepts[activeChapter] || [];
  const currentConcept = chapterConcepts[activeConcept] ||
    book.chapters[activeChapter]?.keyLessons[0] ||
    'What is the key insight from this chapter?';
  const modelAnswer = book.chapters[activeChapter]?.summary ||
    book.chapters[activeChapter]?.keyLessons.join(' ') ||
    'Review the chapter material to find the answer.';

  const crossBooks = getCrossBookConnections(book.slug);

  return (
    <div className="min-h-[100dvh]" style={{ backgroundColor: '#1A1A1A' }}>
      {/* ─── Floating XP ─── */}
      <AnimatePresence>
        {floatingXP.map((fxp) => (
          <FloatingXP
            key={fxp.id}
            amount={fxp.amount}
            x={fxp.x}
            y={fxp.y}
            onDone={() => removeFloatingXP(fxp.id)}
          />
        ))}
      </AnimatePresence>

      {/* ═══════════════════════════════════════
          SECTION 1: HEADER
      ═══════════════════════════════════════ */}
      <section
        className="relative w-full"
        style={{
          backgroundColor: '#1A1A1A',
          paddingTop: '120px',
          paddingBottom: '60px',
        }}
      >
        <div className="mx-auto max-w-[1200px] px-6">
          {/* Breadcrumb */}
          <div className="mb-4 flex items-center gap-2">
            <Link to="/" className="font-mono-label text-xs hover:text-[#E8A838]" style={{ color: '#A3A3A3' }}>
              BookLevel
            </Link>
            <ChevronRight size={12} style={{ color: '#A3A3A3' }} />
            <Link
              to={`/path/${book.pathSlug}`}
              className="font-mono-label text-xs hover:text-[#E8A838]"
              style={{ color: '#A3A3A3' }}
            >
              {book.pathName}
            </Link>
            <ChevronRight size={12} style={{ color: '#A3A3A3' }} />
            <span className="font-mono-label text-xs" style={{ color: book.pathColor }}>
              {book.title}
            </span>
          </div>

          {/* Title Row */}
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="flex-1">
              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
                className="font-display text-[#F5EFE6]"
                style={{
                  fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                  lineHeight: 1.2,
                  letterSpacing: '-0.02em',
                }}
              >
                {book.title}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="mt-2 font-display italic"
                style={{ fontSize: '20px', color: book.pathColor }}
              >
                Interactive Curriculum
              </motion.p>

              {/* Progress bar */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="mt-6"
              >
                <div
                  className="h-1.5 w-full overflow-hidden rounded-full md:max-w-[600px]"
                  style={{ backgroundColor: 'rgba(245, 239, 230, 0.08)' }}
                >
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: book.pathColor }}
                    initial={{ width: 0 }}
                    animate={{ width: `${completionPercent}%` }}
                    transition={{
                      duration: 1,
                      delay: 0.3,
                      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
                    }}
                  />
                </div>
                <div className="mt-2 flex items-center gap-4">
                  <span className="font-mono-label text-xs" style={{ color: '#A3A3A3' }}>
                    {completionPercent}% Complete
                  </span>
                  <span className="font-mono-label text-xs" style={{ color: '#A3A3A3' }}>
                    {book.chapters.length} chapters &middot; {chapterConcepts.length} concepts
                  </span>
                </div>
              </motion.div>
            </div>

            {/* XP Ring + Stats */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex items-center gap-6"
            >
              <XPProgressRing
                xp={gamification.state.xp}
                level={gamification.state.level}
                size={80}
                color={book.pathColor}
              />
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <Trophy size={14} style={{ color: '#E8A838' }} />
                  <span ref={xpCounterRef} className="font-mono-label text-sm" style={{ color: '#E8A838' }}>
                    {gamification.state.xp + bookXP} XP
                  </span>
                </div>
                {gamification.state.streak > 0 && (
                  <div className="flex items-center gap-2">
                    <Flame size={14} style={{ color: '#E8A838' }} />
                    <span className="font-mono-label text-sm" style={{ color: '#E8A838' }}>
                      {gamification.state.streak} day streak
                    </span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Target size={14} style={{ color: '#A3A3A3' }} />
                  <span className="font-mono-label text-xs" style={{ color: '#A3A3A3' }}>
                    {book.timeEstimate} remaining
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SECTION 2: CHAPTER NAVIGATION
      ═══════════════════════════════════════ */}
      <section
        className="sticky top-16 z-40 w-full"
        style={{
          backgroundColor: 'rgba(26, 26, 26, 0.95)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(245, 239, 230, 0.08)',
        }}
      >
        <div className="mx-auto max-w-[1200px] px-6 py-3">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {book.chapters.map((chapter, idx) => {
              const unlocked = isChapterUnlocked(idx);
              const completed = isChapterCompleted(idx);
              const isActive = idx === activeChapter;

              return (
                <button
                  key={chapter.number}
                  onClick={() => {
                    if (unlocked) {
                      setActiveChapter(idx);
                      setActiveConcept(0);
                      setCardFlipped(false);
                      setShowAnswer(false);
                      setTeachBackSubmitted(false);
                      setTeachBackText('');
                    }
                  }}
                  disabled={!unlocked}
                  className="group relative flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 transition-all duration-200"
                  style={{
                    backgroundColor: isActive
                      ? book.pathColor + '20'
                      : completed
                        ? 'rgba(34, 197, 94, 0.1)'
                        : unlocked
                          ? 'rgba(245, 239, 230, 0.04)'
                          : 'transparent',
                    border: isActive
                      ? `1px solid ${book.pathColor}40`
                      : completed
                        ? '1px solid rgba(34, 197, 94, 0.3)'
                        : '1px solid transparent',
                    opacity: unlocked ? 1 : 0.4,
                    cursor: unlocked ? 'pointer' : 'not-allowed',
                  }}
                >
                  {completed ? (
                    <div
                      className="flex h-5 w-5 items-center justify-center rounded-full"
                      style={{ backgroundColor: '#22C55E' }}
                    >
                      <Check size={12} className="text-[#1A1A1A]" />
                    </div>
                  ) : unlocked ? (
                    <div
                      className="h-5 w-5 rounded-full"
                      style={{
                        backgroundColor: isActive ? book.pathColor : 'rgba(245, 239, 230, 0.15)',
                        border: isActive ? 'none' : `2px solid ${book.pathColor}`,
                      }}
                    />
                  ) : (
                    <Lock size={14} style={{ color: '#A3A3A3' }} />
                  )}
                  <span
                    className="whitespace-nowrap font-mono-label text-xs"
                    style={{
                      color: isActive ? book.pathColor : completed ? '#22C55E' : unlocked ? '#F5EFE6' : '#A3A3A3',
                    }}
                  >
                    Ch {chapter.number}
                  </span>

                  {/* Progress dot */}
                  {unlocked && !completed && (
                    <div
                      className="h-1.5 w-1.5 rounded-full"
                      style={{
                        backgroundColor: isActive ? book.pathColor : 'rgba(245, 239, 230, 0.3)',
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SECTION 3: SKILL TREE
      ═══════════════════════════════════════ */}
      <section className="relative w-full" style={{ backgroundColor: '#1A1A1A', padding: '100px 0' }}>
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="mb-12 text-center">
            <span
              className="font-mono-label text-xs uppercase tracking-[0.1em]"
              style={{ color: book.pathColor }}
            >
              YOUR SKILL TREE
            </span>
            <h2
              className="mt-3 font-display text-[#F5EFE6]"
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                lineHeight: 1.2,
                letterSpacing: '-0.02em',
              }}
            >
              Master These Skills
            </h2>
          </div>

          {/* Legend */}
          <div className="mb-8 flex flex-wrap items-center justify-center gap-4">
            {[
              { icon: <Lock size={12} />, label: 'Locked', color: '#A3A3A3' },
              { icon: <div className="h-2.5 w-2.5 rounded-full border border-[#A3A3A3]" />, label: 'Unlocked', color: '#A3A3A3' },
              { icon: <div className="h-2.5 w-2.5 rounded-full bg-[#3B82F6]" />, label: 'In Progress', color: '#3B82F6' },
              { icon: <Check size={12} />, label: 'Complete', color: '#22C55E' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-1.5">
                <span style={{ color: item.color }}>{item.icon}</span>
                <span className="font-mono-label text-[10px]" style={{ color: '#A3A3A3' }}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* Skill Tree SVG */}
          <div
            ref={skillTreeRef}
            className="relative mx-auto overflow-x-auto"
            style={{ maxWidth: '900px' }}
          >
            <svg
              viewBox="0 0 900 600"
              className="mx-auto w-full"
              style={{ minWidth: '600px' }}
            >
              {/* Chapter groups */}
              {book.chapters.slice(0, 6).map((chapter, chIdx) => {
                const chX = 120 + chIdx * 140;
                const chY = 80;
                const conceptCount = concepts[chIdx]?.length || 4;
                const chapterUnlocked = isChapterUnlocked(chIdx);
                const chapterCompleted = isChapterCompleted(chIdx);
                const isCurrent = chIdx === activeChapter;

                return (
                  <g key={chapter.number}>
                    {/* Line from top center to chapter */}
                    <line
                      className="skill-line"
                      x1={450}
                      y1={30}
                      x2={chX}
                      y2={chY}
                      stroke={
                        chapterCompleted
                          ? '#22C55E'
                          : chapterUnlocked
                            ? book.pathColor + '40'
                            : 'rgba(245, 239, 230, 0.08)'
                      }
                      strokeWidth={2}
                    />

                    {/* Chapter node */}
                    <g
                      className="skill-node"
                      style={{ cursor: chapterUnlocked ? 'pointer' : 'default' }}
                      onClick={() => {
                        if (chapterUnlocked) {
                          setActiveChapter(chIdx);
                          setActiveConcept(0);
                          setCardFlipped(false);
                          setShowAnswer(false);
                          scrollToActiveRecall();
                        }
                      }}
                    >
                      <circle
                        cx={chX}
                        cy={chY}
                        r={24}
                        fill={
                          chapterCompleted
                            ? '#22C55E'
                            : isCurrent
                              ? '#3B82F6'
                              : chapterUnlocked
                                ? book.pathColor
                                : '#262626'
                        }
                        stroke={
                          chapterCompleted
                            ? '#22C55E'
                            : chapterUnlocked
                              ? book.pathColor
                              : '#A3A3A3'
                        }
                        strokeWidth={2}
                        strokeDasharray={chapterUnlocked ? '0' : '4,3'}
                      />
                      {chapterCompleted && (
                        <text
                          x={chX}
                          y={chY + 1}
                          textAnchor="middle"
                          dominantBaseline="middle"
                          fill="#1A1A1A"
                          fontSize={16}
                          fontWeight="bold"
                        >
                          ✓
                        </text>
                      )}
                      {!chapterCompleted && (
                        <text
                          x={chX}
                          y={chY + 1}
                          textAnchor="middle"
                          dominantBaseline="middle"
                          fill={chapterUnlocked ? '#F5EFE6' : '#A3A3A3'}
                          fontSize={12}
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}
                        >
                          {chapter.number}
                        </text>
                      )}
                    </g>

                    {/* Chapter label */}
                    <text
                      x={chX}
                      y={chY + 42}
                      textAnchor="middle"
                      fill={chapterUnlocked ? book.pathColor : '#A3A3A3'}
                      fontSize={10}
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      Ch{chapter.number}
                    </text>

                    {/* Concept nodes */}
                    {Array.from({ length: Math.min(conceptCount, 5) }).map((_, cIdx) => {
                      const cx = chX + (cIdx - 2) * 28;
                      const cy = chY + 90 + (cIdx % 2) * 20;
                      const conceptUnlocked = chapterUnlocked && (chapterCompleted || (isCurrent && cIdx <= activeConcept));

                      return (
                        <g key={cIdx}>
                          <line
                            className="skill-line"
                            x1={chX}
                            y1={chY + 24}
                            x2={cx}
                            y2={cy - 14}
                            stroke={
                              chapterCompleted
                                ? '#22C55E30'
                                : conceptUnlocked
                                  ? book.pathColor + '30'
                                  : 'rgba(245, 239, 230, 0.06)'
                            }
                            strokeWidth={1.5}
                          />
                          <g className="skill-node">
                            <circle
                              cx={cx}
                              cy={cy}
                              r={14}
                              fill={
                                chapterCompleted
                                  ? '#22C55E'
                                  : conceptUnlocked
                                    ? book.pathColor + '40'
                                    : '#262626'
                              }
                              stroke={
                                chapterCompleted
                                  ? '#22C55E'
                                  : conceptUnlocked
                                    ? book.pathColor
                                    : 'rgba(245, 239, 230, 0.1)'
                              }
                              strokeWidth={1.5}
                              strokeDasharray={conceptUnlocked ? '0' : '3,2'}
                            />
                          </g>
                          {/* Concept label */}
                          <text
                            x={cx}
                            y={cy + 26}
                            textAnchor="middle"
                            fill={conceptUnlocked ? '#A3A3A3' : 'rgba(163, 163, 163, 0.4)'}
                            fontSize={7}
                            style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
                          >
                            {(concepts[chIdx]?.[cIdx] || '').slice(0, 12)}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                );
              })}

              {/* Root node */}
              <g className="skill-node">
                <circle
                  cx={450}
                  cy={30}
                  r={28}
                  fill={book.pathColor + '20'}
                  stroke={book.pathColor}
                  strokeWidth={2}
                />
                <text
                  x={450}
                  y={34}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill={book.pathColor}
                  fontSize={16}
                >
                  📖
                </text>
              </g>
            </svg>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SECTION 4: ACTIVE RECALL EXERCISE
      ═══════════════════════════════════════ */}
      <section
        ref={activeRecallRef}
        className="relative w-full"
        style={{
          backgroundColor: '#262626',
          padding: '120px 0',
          minHeight: '80vh',
        }}
      >
        <div className="relative mx-auto max-w-[800px] px-6">
          {/* Streak indicator */}
          {gamification.state.streak > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute right-6 top-0 flex items-center gap-1.5"
            >
              <Flame size={14} style={{ color: '#E8A838' }} />
              <span className="font-mono-label text-xs" style={{ color: '#E8A838' }}>
                {gamification.state.streak} day streak
              </span>
            </motion.div>
          )}

          {/* Section label */}
          <div className="mb-8 text-center">
            <span
              className="font-mono-label text-xs uppercase tracking-[0.1em]"
              style={{ color: book.pathColor }}
            >
              ACTIVE RECALL
            </span>
            <h3
              className="mt-3 font-display text-[#F5EFE6]"
              style={{
                fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                lineHeight: 1.2,
                letterSpacing: '-0.01em',
              }}
            >
              Chapter {book.chapters[activeChapter]?.number} &middot;{' '}
              {book.chapters[activeChapter]?.title}
            </h3>

            {/* Progress dots */}
            <div className="mt-4 flex items-center justify-center gap-2">
              {chapterConcepts.map((_, idx) => (
                <div
                  key={idx}
                  className="h-2 w-2 rounded-full transition-all duration-300"
                  style={{
                    backgroundColor:
                      idx < activeConcept
                        ? '#22C55E'
                        : idx === activeConcept
                          ? book.pathColor
                          : 'rgba(245, 239, 230, 0.15)',
                    transform: idx === activeConcept ? 'scale(1.4)' : 'scale(1)',
                    boxShadow:
                      idx === activeConcept ? `0 0 8px ${book.pathColor}60` : 'none',
                  }}
                />
              ))}
              {chapterConcepts.length === 0 && (
                <span className="font-mono-label text-xs" style={{ color: '#A3A3A3' }}>
                  Using chapter key lessons
                </span>
              )}
            </div>
          </div>

          {/* Active Recall Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeChapter}-${activeConcept}`}
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 94] as [number, number, number, number] }}
              className="mx-auto"
              style={{ maxWidth: '640px', perspective: '1000px' }}
            >
              {/* Card flip container */}
              <div
                className="relative"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: cardFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  transition: 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                  minHeight: '320px',
                }}
              >
                {/* FRONT */}
                <div
                  className="absolute inset-0 flex cursor-pointer flex-col items-center justify-center rounded-2xl p-8"
                  style={{
                    backgroundColor: '#1A1A1A',
                    border: '1px solid rgba(245, 239, 230, 0.08)',
                    backfaceVisibility: 'hidden',
                    borderLeft: `4px solid ${book.pathColor}`,
                  }}
                  onClick={() => {
                    if (!cardFlipped) {
                      setCardFlipped(true);
                      setShowAnswer(true);
                    }
                  }}
                >
                  <div
                    className="mb-4 flex h-10 w-10 items-center justify-center rounded-full"
                    style={{ backgroundColor: book.pathColor + '20' }}
                  >
                    <Zap size={18} style={{ color: book.pathColor }} />
                  </div>
                  <p
                    className="text-center font-display text-[#F5EFE6]"
                    style={{ fontSize: '24px', lineHeight: 1.4 }}
                  >
                    {currentConcept}
                  </p>
                  <p
                    className="mt-6 font-body text-sm italic"
                    style={{ color: '#A3A3A3' }}
                  >
                    Click to reveal answer
                  </p>
                </div>

                {/* BACK */}
                <div
                  className="flex min-h-[320px] flex-col justify-between rounded-2xl p-8"
                  style={{
                    backgroundColor: '#1A1A1A',
                    border: '1px solid rgba(245, 239, 230, 0.08)',
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                    borderLeft: `4px solid ${book.pathColor}`,
                  }}
                >
                  <div>
                    <p
                      className="font-body text-[#F5EFE6]"
                      style={{ fontSize: '18px', lineHeight: 1.7 }}
                    >
                      {modelAnswer}
                    </p>

                    {/* Key insight box */}
                    {book.chapters[activeChapter]?.keyLessons[0] && (
                      <div
                        className="mt-6 rounded-lg p-4"
                        style={{
                          backgroundColor: '#262626',
                          borderLeft: `3px solid ${book.pathColor}`,
                        }}
                      >
                        <p
                          className="font-body text-sm text-[#F5EFE6]"
                          style={{ lineHeight: 1.6 }}
                        >
                          <strong>Key Insight:</strong>{' '}
                          {book.chapters[activeChapter].keyLessons[0]}
                        </p>
                      </div>
                    )}

                    <p
                      className="mt-4 font-mono-label text-xs"
                      style={{ color: '#A3A3A3' }}
                    >
                      From {book.title}, Chapter {book.chapters[activeChapter]?.number}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Self-Assessment Buttons */}
          <AnimatePresence>
            {showAnswer && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.2, duration: 0.4 }}
                className="mx-auto mt-8"
                style={{ maxWidth: '640px' }}
              >
                <p
                  className="mb-4 text-center font-mono-label text-xs"
                  style={{ color: '#A3A3A3' }}
                >
                  How well did you know this?
                </p>
                <div className="grid grid-cols-4 gap-3">
                  {(Object.keys(RATING_LABELS) as Array<keyof typeof RATING_LABELS>).map(
                    (key) => (
                      <motion.button
                        key={key}
                        whileHover={{ scale: 1.03, backgroundColor: 'rgba(245, 239, 230, 0.08)' }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => handleRating(key)}
                        className="rounded-full px-4 py-3 text-center transition-colors"
                        style={{
                          backgroundColor: '#1A1A1A',
                          borderLeft: `3px solid ${RATING_COLORS[key]}`,
                          border: `1px solid rgba(245, 239, 230, 0.08)`,
                          borderLeftWidth: 3,
                          borderLeftColor: RATING_COLORS[key],
                        }}
                      >
                        <span
                          className="block font-body text-xs font-medium text-[#F5EFE6]"
                        >
                          {RATING_LABELS[key]}
                        </span>
                        <span
                          className="mt-1 block font-mono-label text-[10px]"
                          style={{ color: RATING_COLORS[key] }}
                        >
                          +{XP_VALUES[key]} XP
                        </span>
                      </motion.button>
                    )
                  )}
                </div>

                {/* Flip back button */}
                <button
                  onClick={() => {
                    setCardFlipped(false);
                    setShowAnswer(false);
                  }}
                  className="mx-auto mt-4 flex items-center gap-2 font-mono-label text-xs transition-colors hover:text-[#E8A838]"
                  style={{ color: '#A3A3A3' }}
                >
                  <RotateCcw size={12} />
                  Flip back
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Completion Celebration within Active Recall */}
          <AnimatePresence>
            {showCelebration && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="relative mx-auto mt-8 overflow-hidden rounded-2xl p-10 text-center"
                style={{
                  maxWidth: '640px',
                  backgroundColor: '#1A1A1A',
                  border: `2px solid ${book.pathColor}40`,
                }}
              >
                <ConfettiCanvas active={showCelebration} color={book.pathColor} />
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
                  className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full"
                  style={{ backgroundColor: book.pathColor + '20' }}
                >
                  <Star size={28} style={{ color: book.pathColor }} />
                </motion.div>
                <h3
                  className="font-display text-[#F5EFE6]"
                  style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}
                >
                  Level Complete!
                </h3>
                <p className="mt-3 font-body text-sm" style={{ color: '#A3A3A3' }}>
                  You mastered {book.chapters.length} chapters and earned{' '}
                  <span style={{ color: '#E8A838' }}>{bookXP + gamification.state.xp} XP</span> total.
                </p>

                {/* Next chapter or next book */}
                {activeChapter < book.chapters.length - 1 ? (
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => {
                      setShowCelebration(false);
                      setActiveChapter((c) => c + 1);
                      setActiveConcept(0);
                      setCardFlipped(false);
                      setShowAnswer(false);
                    }}
                    className="mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-[#1A1A1A]"
                    style={{ backgroundColor: book.pathColor }}
                  >
                    Next Chapter
                    <ArrowRight size={16} />
                  </motion.button>
                ) : (
                  <div className="mt-6">
                    <Link
                      to={`/path/${book.pathSlug}`}
                      className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-[#1A1A1A]"
                      style={{ backgroundColor: book.pathColor }}
                    >
                      Explore Path
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SECTION 5: TEACH BACK EXERCISE
      ═══════════════════════════════════════ */}
      <section
        className="relative w-full"
        style={{ backgroundColor: '#1A1A1A', padding: '100px 0' }}
      >
        <div className="mx-auto max-w-[800px] px-6">
          <div className="mb-8 text-center">
            <span
              className="font-mono-label text-xs uppercase tracking-[0.1em]"
              style={{ color: book.pathColor }}
            >
              TEACH BACK
            </span>
            <h3
              className="mt-3 font-display text-[#F5EFE6]"
              style={{
                fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                lineHeight: 1.2,
              }}
            >
              Explain This Concept
            </h3>
            <p className="mt-2 font-body text-sm" style={{ color: '#A3A3A3' }}>
              Teaching is the best way to solidify understanding. Explain the key concept in your own words.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl p-6 md:p-8"
            style={{
              backgroundColor: '#262626',
              border: '1px solid rgba(245, 239, 230, 0.08)',
            }}
          >
            {!teachBackSubmitted ? (
              <>
                <div
                  className="mb-4 rounded-lg p-4"
                  style={{
                    backgroundColor: '#1A1A1A',
                    borderLeft: `3px solid ${book.pathColor}`,
                  }}
                >
                  <p className="font-body text-sm text-[#F5EFE6]">
                    Explain: <em>{book.chapters[activeChapter]?.title}</em>
                  </p>
                </div>
                <textarea
                  value={teachBackText}
                  onChange={(e) => setTeachBackText(e.target.value)}
                  placeholder="Write your explanation here..."
                  rows={5}
                  className="w-full resize-none rounded-xl border bg-transparent p-4 font-body text-sm text-[#F5EFE6] outline-none transition-colors placeholder:text-[#A3A3A3]/50 focus:border-opacity-40"
                  style={{
                    borderColor: 'rgba(245, 239, 230, 0.12)',
                    backgroundColor: '#1A1A1A',
                  }}
                />
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-mono-label text-xs" style={{ color: '#A3A3A3' }}>
                    +25 XP reward
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleTeachBackSubmit}
                    disabled={!teachBackText.trim()}
                    className="rounded-full px-6 py-2.5 text-sm font-medium text-[#1A1A1A] transition-opacity disabled:opacity-40"
                    style={{ backgroundColor: book.pathColor }}
                  >
                    Submit
                  </motion.button>
                </div>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="mb-4 flex items-center gap-2">
                  <Check size={18} style={{ color: '#22C55E' }} />
                  <span className="font-body text-sm font-medium" style={{ color: '#22C55E' }}>
                    Submitted! +25 XP
                  </span>
                </div>

                <div className="mb-4">
                  <p className="mb-2 font-mono-label text-xs uppercase tracking-[0.1em]" style={{ color: '#A3A3A3' }}>
                    Your answer:
                  </p>
                  <p className="rounded-lg p-4 font-body text-sm text-[#F5EFE6]" style={{ backgroundColor: '#1A1A1A' }}>
                    {teachBackText}
                  </p>
                </div>

                <div>
                  <p className="mb-2 font-mono-label text-xs uppercase tracking-[0.1em]" style={{ color: book.pathColor }}>
                    Model Answer:
                  </p>
                  <div
                    className="rounded-lg p-4"
                    style={{
                      backgroundColor: '#1A1A1A',
                      borderLeft: `3px solid ${book.pathColor}`,
                    }}
                  >
                    <p className="font-body text-sm text-[#F5EFE6]" style={{ lineHeight: 1.7 }}>
                      {book.chapters[activeChapter]?.summary}
                    </p>
                    {book.chapters[activeChapter]?.keyLessons.map((lesson, i) => (
                      <p key={i} className="mt-2 font-body text-sm" style={{ color: '#A3A3A3' }}>
                        &bull; {lesson}
                      </p>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => {
                    setTeachBackSubmitted(false);
                    setTeachBackText('');
                  }}
                  className="mt-4 flex items-center gap-2 font-mono-label text-xs transition-colors hover:text-[#E8A838]"
                  style={{ color: '#A3A3A3' }}
                >
                  <RotateCcw size={12} />
                  Try again
                </button>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SECTION 6: CONNECT THE DOTS
      ═══════════════════════════════════════ */}
      <section
        className="relative w-full"
        style={{ backgroundColor: '#262626', padding: '80px 0' }}
      >
        <div className="mx-auto max-w-[1000px] px-6">
          <div className="mb-8 text-center">
            <span
              className="font-mono-label text-xs uppercase tracking-[0.1em]"
              style={{ color: book.pathColor }}
            >
              CONNECT THE DOTS
            </span>
            <h3
              className="mt-3 font-display text-[#F5EFE6]"
              style={{
                fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                lineHeight: 1.2,
              }}
            >
              Related Insights
            </h3>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {crossBooks.length > 0 ? (
              crossBooks.map((related) => (
                <motion.div
                  key={related.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5 }}
                >
                  <Link
                    to={`/curriculum/${related.slug}`}
                    className="group block rounded-2xl p-6 transition-all duration-200"
                    style={{
                      backgroundColor: '#1A1A1A',
                      border: '1px solid rgba(245, 239, 230, 0.08)',
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = `${related.pathColor}40`;
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = 'rgba(245, 239, 230, 0.08)';
                    }}
                  >
                    <div className="mb-3 flex items-center gap-2">
                      <Sparkles size={14} style={{ color: related.pathColor }} />
                      <span
                        className="font-mono-label text-xs"
                        style={{ color: related.pathColor }}
                      >
                        {book.pathName}
                      </span>
                    </div>
                    <h4 className="font-display text-lg text-[#F5EFE6] group-hover:text-[#E8A838] transition-colors">
                      {related.title}
                    </h4>
                    <p className="mt-2 font-body text-sm" style={{ color: '#A3A3A3' }}>
                      This concept also appears in {related.title} — explore how{' '}
                      {book.chapters[activeChapter]?.title.toLowerCase()} connects across your learning path.
                    </p>
                    <div className="mt-4 flex items-center gap-1 font-mono-label text-xs" style={{ color: related.pathColor }}>
                      Explore curriculum
                      <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                </motion.div>
              ))
            ) : (
              <div
                className="col-span-2 rounded-2xl p-8 text-center"
                style={{
                  backgroundColor: '#1A1A1A',
                  border: '1px solid rgba(245, 239, 230, 0.08)',
                }}
              >
                <BookOpen size={24} className="mx-auto mb-3" style={{ color: '#A3A3A3' }} />
                <p className="font-body text-sm" style={{ color: '#A3A3A3' }}>
                  Explore more books in the <Link to={`/path/${book.pathSlug}`} className="hover:underline" style={{ color: book.pathColor }}>{book.pathName}</Link> path to see cross-book connections.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SECTION 7: PROGRESS SUMMARY
      ═══════════════════════════════════════ */}
      <section
        className="relative w-full"
        style={{ backgroundColor: '#1A1A1A', padding: '100px 0' }}
      >
        <div className="mx-auto max-w-[1000px] px-6">
          <div className="mb-10 text-center">
            <span
              className="font-mono-label text-xs uppercase tracking-[0.1em]"
              style={{ color: book.pathColor }}
            >
              YOUR PROGRESS
            </span>
            <h3
              className="mt-3 font-display text-[#F5EFE6]"
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                lineHeight: 1.2,
                letterSpacing: '-0.02em',
              }}
            >
              Keep Going
            </h3>
          </div>

          <div className="grid gap-12 md:grid-cols-2">
            {/* Left: Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-center md:items-start"
            >
              <XPProgressRing
                xp={gamification.state.xp + bookXP}
                level={gamification.state.level}
                size={120}
                color={book.pathColor}
              />

              <div className="mt-8 flex w-full max-w-[320px] flex-col gap-4">
                {[
                  { label: 'Total XP', value: `${gamification.state.xp + bookXP}`, color: '#F5EFE6' },
                  {
                    label: 'Concepts Mastered',
                    value: `${gamification.state.bookProgress[book.slug]?.completedChapters.length || 0} / ${book.chapters.length}`,
                    color: '#A3A3A3',
                  },
                  {
                    label: 'Study Streak',
                    value: `${gamification.state.streak} days`,
                    color: '#E8A838',
                    icon: <Flame size={14} style={{ color: '#E8A838' }} />,
                  },
                  {
                    label: 'Book XP',
                    value: `${bookXP} XP`,
                    color: '#A3A3A3',
                  },
                  {
                    label: 'Completion',
                    value: `${completionPercent}%`,
                    color: book.pathColor,
                  },
                ].map((stat) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                      {stat.icon}
                      <span className="font-mono-label text-sm" style={{ color: '#A3A3A3' }}>
                        {stat.label}
                      </span>
                    </div>
                    <span
                      className="font-mono-label text-sm font-medium"
                      style={{ color: stat.color }}
                    >
                      {stat.value}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right: Next Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h4
                className="mb-4 font-display text-[#F5EFE6]"
                style={{ fontSize: 'clamp(1.25rem, 2vw, 1.5rem)' }}
              >
                Continue Learning
              </h4>

              {/* Next concept preview */}
              <div
                className="mb-6 rounded-xl p-5"
                style={{
                  backgroundColor: '#262626',
                  border: '1px solid rgba(245, 239, 230, 0.08)',
                }}
              >
                <p className="font-mono-label text-xs" style={{ color: '#A3A3A3' }}>
                  NEXT CONCEPT
                </p>
                <p className="mt-2 font-body text-sm" style={{ color: '#F5EFE6' }}>
                  {chapterConcepts[activeConcept + 1] ||
                    (activeChapter < book.chapters.length - 1
                      ? `Chapter ${book.chapters[activeChapter + 1]?.number}: ${book.chapters[activeChapter + 1]?.title}`
                      : 'All concepts completed!')}
                </p>
              </div>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={scrollToActiveRecall}
                className="mb-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-[#1A1A1A]"
                style={{ backgroundColor: book.pathColor }}
              >
                Resume
                <ArrowRight size={16} />
              </motion.button>

              <div
                className="mb-6 w-full"
                style={{ borderTop: '1px solid rgba(245, 239, 230, 0.08)' }}
              />

              <p className="mb-4 font-body text-sm" style={{ color: '#A3A3A3' }}>
                Other books in this path
              </p>

              <div className="flex flex-wrap gap-4">
                {books
                  .filter((b) => b.pathSlug === book.pathSlug && b.slug !== book.slug)
                  .slice(0, 3)
                  .map((b) => (
                    <Link
                      key={b.slug}
                      to={`/curriculum/${b.slug}`}
                      className="group flex items-center gap-3 rounded-xl p-3 transition-all duration-200"
                      style={{
                        backgroundColor: '#262626',
                        border: '1px solid rgba(245, 239, 230, 0.08)',
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.borderColor = `${b.pathColor}40`;
                        (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(245, 239, 230, 0.08)';
                        (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                      }}
                    >
                      <div
                        className="flex h-12 w-9 shrink-0 items-center justify-center rounded"
                        style={{ backgroundColor: b.cardBg }}
                      >
                        <BookOpen size={14} style={{ color: b.pathColor }} />
                      </div>
                      <span className="max-w-[140px] font-body text-xs text-[#F5EFE6] group-hover:text-[#E8A838] transition-colors line-clamp-2">
                        {b.title}
                      </span>
                    </Link>
                  ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
