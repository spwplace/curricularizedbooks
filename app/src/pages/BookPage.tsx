import { useState, useCallback } from 'react';
import { useParams, Link } from 'react-router';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Clock,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Circle,
  Lightbulb,
  PenLine,
  Dumbbell,
  Zap,
} from 'lucide-react';
import { getBookBySlug, books } from '@/data/curriculum';
import type { GoldenNugget, Chapter, ReflectionQuestion, PracticeExercise, SkillTrack } from '@/data/curriculum';

/* ------------------------------------------------------------------ */
/*  Easing tokens                                                      */
/* ------------------------------------------------------------------ */
const easeSmooth = [0.25, 0.46, 0.45, 0.94] as [number, number, number, number];

/* ------------------------------------------------------------------ */
/*  Fade-up variant                                                    */
/* ------------------------------------------------------------------ */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7, ease: easeSmooth },
  }),
};

/* ------------------------------------------------------------------ */
/*  XP localStorage helpers                                            */
/* ------------------------------------------------------------------ */
const XP_KEY = 'booklevel-xp';
const COMPLETED_EXERCISES_KEY = 'booklevel-completed-exercises';

function getTotalXP(): number {
  try {
    return parseInt(localStorage.getItem(XP_KEY) || '0', 10);
  } catch {
    return 0;
  }
}

function addXP(amount: number): void {
  try {
    const current = getTotalXP();
    localStorage.setItem(XP_KEY, String(current + amount));
  } catch { /* noop */ }
}

function getCompletedExercises(): string[] {
  try {
    return JSON.parse(localStorage.getItem(COMPLETED_EXERCISES_KEY) || '[]');
  } catch {
    return [];
  }
}

function markExerciseComplete(id: string): void {
  try {
    const completed = getCompletedExercises();
    if (!completed.includes(id)) {
      completed.push(id);
      localStorage.setItem(COMPLETED_EXERCISES_KEY, JSON.stringify(completed));
      addXP(50);
    }
  } catch { /* noop */ }
}

function isExerciseCompleted(id: string): boolean {
  return getCompletedExercises().includes(id);
}

/* ------------------------------------------------------------------ */
/*  Flip Card Component (CSS 3D)                                       */
/* ------------------------------------------------------------------ */
function FlipCard({ nugget, color, index }: { nugget: GoldenNugget; color: string; index: number }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      className="group cursor-pointer"
      style={{ perspective: '1000px' }}
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: index * 0.2, duration: 0.7, ease: easeSmooth }}
      onClick={() => setFlipped(!flipped)}
    >
      <div
        className="relative h-[220px] w-full rounded-[16px]"
        style={{
          transformStyle: 'preserve-3d',
          transition: 'transform 0.5s ease',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >
        {/* Front */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center rounded-[16px] p-6"
          style={{
            backfaceVisibility: 'hidden',
            backgroundColor: '#262626',
            border: `1px solid rgba(245, 239, 230, 0.08)`,
          }}
        >
          <div
            className="mb-4 flex h-10 w-10 items-center justify-center rounded-full"
            style={{ backgroundColor: `${color}20`, border: `1px solid ${color}40` }}
          >
            <Lightbulb size={18} style={{ color }} />
          </div>
          <h4
            className="text-center text-[18px] leading-[1.4] text-[#F5EFE6]"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 500 }}
          >
            {nugget.title}
          </h4>
          <span className="mt-4 text-[11px] uppercase tracking-[0.1em] text-[#A3A3A3]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            Tap to reveal
          </span>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 flex items-center justify-center rounded-[16px] p-6"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            backgroundColor: '#262626',
            borderLeft: `3px solid ${color}`,
            borderTop: `1px solid rgba(245, 239, 230, 0.08)`,
            borderRight: `1px solid rgba(245, 239, 230, 0.08)`,
            borderBottom: `1px solid rgba(245, 239, 230, 0.08)`,
          }}
        >
          <p className="text-[14px] leading-[1.7] text-[#F5EFE6]" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
            {nugget.content}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Chapter Accordion Item                                             */
/* ------------------------------------------------------------------ */
function ChapterItem({ chapter, color, index }: { chapter: Chapter; color: string; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      className="border-b"
      style={{ borderColor: 'rgba(245, 239, 230, 0.08)' }}
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5, ease: easeSmooth }}
    >
      <button
        className="flex w-full items-center gap-4 py-5 text-left transition-transform duration-200 hover:translate-x-1"
        onClick={() => setOpen(!open)}
      >
        <span
          className="w-10 shrink-0 text-[14px]"
          style={{ fontFamily: "'JetBrains Mono', monospace", color }}
        >
          {String(chapter.number).padStart(2, '0')}
        </span>
        <span
          className="flex-1 text-[16px] transition-colors duration-200"
          style={{
            fontFamily: "'Inter', system-ui, sans-serif",
            color: open ? color : '#F5EFE6',
          }}
        >
          {chapter.title}
        </span>
        <span
          className="hidden shrink-0 text-[12px] text-[#A3A3A3] sm:block"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          {chapter.keyLessons?.length ?? 0} concepts
        </span>
        <ChevronRight
          size={16}
          className="shrink-0 text-[#A3A3A3] transition-transform duration-200"
          style={{ transform: open ? 'rotate(90deg)' : 'rotate(0deg)' }}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: easeSmooth }}
            className="overflow-hidden"
          >
            <div className="pb-5 pl-14 pr-4">
              <p
                className="mb-3 text-[14px] leading-[1.6] text-[#A3A3A3]"
                style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
              >
                {chapter.summary}
              </p>
              {chapter.keyLessons && chapter.keyLessons.length > 0 && (
                <ul className="space-y-2">
                  {chapter.keyLessons.map((lesson, i) => (
                    <li key={i} className="flex items-start gap-2 text-[13px] text-[#F5EFE6]" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
                      <Zap size={12} className="mt-1 shrink-0" style={{ color }} />
                      {lesson}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Reflection Question Card                                           */
/* ------------------------------------------------------------------ */
function ReflectionCard({ question, color, index }: { question: ReflectionQuestion; color: string; index: number }) {
  const [showTextarea, setShowTextarea] = useState(false);
  const [response, setResponse] = useState('');

  return (
    <motion.div
      className="rounded-[16px] p-6"
      style={{
        backgroundColor: '#262626',
        border: `1px solid rgba(245, 239, 230, 0.08)`,
      }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: easeSmooth }}
    >
      <div className="flex items-start gap-3">
        <PenLine size={18} className="mt-1 shrink-0" style={{ color }} />
        <div className="flex-1">
          <p className="text-[16px] leading-[1.6] text-[#F5EFE6]" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
            {question.question}
          </p>
          <p className="mt-1 text-[13px] text-[#A3A3A3]" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
            {question.context}
          </p>
          <button
            onClick={() => setShowTextarea(!showTextarea)}
            className="mt-4 inline-flex items-center gap-2 rounded-[12px] px-4 py-2 text-[12px] font-medium uppercase tracking-[0.08em] transition-all duration-200 hover:opacity-90"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              backgroundColor: `${color}20`,
              color,
              border: `1px solid ${color}40`,
            }}
          >
            {showTextarea ? 'Close' : 'Reflect'}
          </button>

          <AnimatePresence>
            {showTextarea && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <textarea
                  value={response}
                  onChange={(e) => setResponse(e.target.value)}
                  placeholder="Write your thoughts here..."
                  className="mt-4 w-full rounded-[12px] bg-[#1A1A1A] p-4 text-[14px] text-[#F5EFE6] placeholder:text-[#A3A3A3] focus:outline-none focus:ring-1"
                  style={{
                    fontFamily: "'Inter', system-ui, sans-serif",
                    border: `1px solid rgba(245, 239, 230, 0.12)`,
                    minHeight: '120px',
                    resize: 'vertical',
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Practice Exercise Card                                             */
/* ------------------------------------------------------------------ */
const difficultyColor: Record<string, string> = {
  beginner: '#22C55E',
  intermediate: '#F97316',
  advanced: '#F43F5E',
};

function ExerciseCard({ exercise, color, index }: { exercise: PracticeExercise; color: string; index: number }) {
  const [completed, setCompleted] = useState(() => isExerciseCompleted(exercise.id));

  const handleComplete = useCallback(() => {
    if (!completed) {
      markExerciseComplete(exercise.id);
      setCompleted(true);
    }
  }, [completed, exercise.id]);

  return (
    <motion.div
      className="rounded-[16px] p-6"
      style={{
        backgroundColor: '#262626',
        border: `1px solid rgba(245, 239, 230, 0.08)`,
      }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: easeSmooth }}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-3">
            <h4 className="text-[16px] font-medium text-[#F5EFE6]" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
              {exercise.title}
            </h4>
            <span
              className="rounded-full px-2.5 py-0.5 text-[10px] uppercase tracking-[0.1em]"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                color: difficultyColor[exercise.difficulty] || '#A3A3A3',
                backgroundColor: `${difficultyColor[exercise.difficulty] || '#A3A3A3'}15`,
                border: `1px solid ${difficultyColor[exercise.difficulty] || '#A3A3A3'}30`,
              }}
            >
              {exercise.difficulty}
            </span>
          </div>
          <p className="mt-2 text-[14px] leading-[1.6] text-[#A3A3A3]" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
            {exercise.description}
          </p>
          <div className="mt-3 flex items-center gap-4 text-[12px] text-[#A3A3A3]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            <span className="flex items-center gap-1">
              <Clock size={12} />
              {exercise.estimatedMinutes} min
            </span>
            <span className="flex items-center gap-1">
              <Dumbbell size={12} />
              {exercise.type}
            </span>
          </div>
        </div>

        <button
          onClick={handleComplete}
          disabled={completed}
          className="inline-flex shrink-0 items-center gap-2 rounded-[12px] px-4 py-2.5 text-[12px] font-medium uppercase tracking-[0.08em] transition-all duration-200 disabled:cursor-not-allowed"
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            backgroundColor: completed ? '#22C55E20' : `${color}20`,
            color: completed ? '#22C55E' : color,
            border: `1px solid ${completed ? '#22C55E40' : `${color}40`}`,
          }}
        >
          {completed ? (
            <>
              <CheckCircle2 size={14} />
              +50 XP
            </>
          ) : (
            <>
              <Circle size={14} />
              Mark Complete
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Book Page                                                     */
/* ------------------------------------------------------------------ */
export default function BookPage() {
  const { slug } = useParams<{ slug: string }>();
  const book = getBookBySlug(slug ?? '');

  /* Derive prev/next books */
  const bookIndex = books.findIndex((b) => b.slug === slug);
  const prevBook = bookIndex > 0 ? books[bookIndex - 1] : null;
  const nextBook = bookIndex < books.length - 1 ? books[bookIndex + 1] : null;

  if (!book) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <h1
            className="text-[clamp(2.5rem,5vw,4rem)] text-[#F5EFE6]"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            Book not found
          </h1>
          <p className="mt-2 text-[#A3A3A3]" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
            The book you are looking for does not exist.
          </p>
          <Link
            to="/"
            className="mt-6 inline-block text-[#E8A838] transition-colors hover:underline"
            style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
          >
            Return Home
          </Link>
        </div>
      </div>
    );
  }

  const color = book.pathColor;

  /* Prepare flip-card data: use golden nuggets */
  const flipCards = book.goldenNuggets.slice(0, 3);

  return (
    <div>
      {/* ═══════════════════════════════════════════════════════════ */}
      {/* SECTION 1 — Book Hero                                         */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <section className="relative flex min-h-[80vh] items-center" style={{ backgroundColor: '#1A1A1A' }}>
        <div className="mx-auto w-full max-w-[1200px] px-6 py-16">
          <div className="flex flex-col items-center gap-12 md:flex-row md:items-center">
            {/* Left: Book Cover */}
            <motion.div
              className="flex shrink-0 justify-center md:w-[40%]"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: easeSmooth }}
            >
              <div className="group relative">
                <img
                  src={book.coverImage}
                  alt={book.title}
                  className="w-48 rounded-[12px] object-cover shadow-xl transition-all duration-300 group-hover:-translate-y-1.5 sm:w-56 md:w-64 lg:w-72"
                  style={{
                    aspectRatio: '2 / 3',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
                  }}
                />
              </div>
            </motion.div>

            {/* Right: Book Info */}
            <div className="flex-1 md:w-[60%]">
              {/* Breadcrumb */}
              <motion.div
                className="mb-4 flex items-center gap-2 text-[12px] text-[#A3A3A3]"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
                custom={0}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
              >
                <Link to="/" className="transition-colors hover:text-[#E8A838]">BookLevel</Link>
                <span>/</span>
                <Link to={`/path/${book.pathSlug}`} className="transition-colors hover:text-[#E8A838]">
                  {book.pathName}
                </Link>
              </motion.div>

              {/* Path Badge */}
              <motion.div
                className="mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1.5"
                style={{
                  backgroundColor: book.cardBg,
                  borderLeft: `4px solid ${color}`,
                }}
                custom={1}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
              >
                <span className="text-[11px] uppercase tracking-[0.1em]" style={{ fontFamily: "'JetBrains Mono', monospace", color }}>
                  {book.pathName}
                </span>
              </motion.div>

              {/* Title */}
              <motion.h1
                className="text-[clamp(2.5rem,5vw,4rem)] leading-[1.1] tracking-[-0.02em] text-[#F5EFE6]"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                custom={2}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
              >
                {book.title}
              </motion.h1>

              {/* Author */}
              <motion.p
                className="mt-3 text-[18px] text-[#A3A3A3]"
                style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
                custom={3}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
              >
                By <span className="text-[#F5EFE6]">{book.author}</span>
              </motion.p>

              {/* Meta Row */}
              <motion.div
                className="mt-4 flex flex-wrap items-center gap-3"
                custom={4}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
              >
                <span
                  className="rounded-full px-3 py-1 text-[11px] uppercase tracking-[0.1em] text-[#F5EFE6]"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    backgroundColor: '#262626',
                    border: '1px solid rgba(245, 239, 230, 0.08)',
                  }}
                >
                  {book.difficulty}
                </span>
                <span className="flex items-center gap-1 text-[12px] text-[#A3A3A3]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  <Clock size={12} />
                  {book.timeEstimate}
                </span>
                <span className="flex items-center gap-1 text-[12px] text-[#A3A3A3]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  <BookOpen size={12} />
                  {book.chapters.length} chapters
                </span>
              </motion.div>

              {/* Description */}
              <motion.p
                className="mt-6 max-w-[520px] text-[16px] leading-[1.7] text-[#A3A3A3]"
                style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
                custom={5}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
              >
                {book.description}
              </motion.p>

              {/* CTA Row */}
              <motion.div
                className="mt-8 flex flex-wrap items-center gap-4"
                custom={6}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
              >
                <Link
                  to={`/curriculum/${book.slug}`}
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-[14px] font-medium transition-all duration-200 hover:opacity-90"
                  style={{
                    fontFamily: "'Inter', system-ui, sans-serif",
                    backgroundColor: color,
                    color: '#1A1A1A',
                  }}
                >
                  Start Learning
                  <ArrowRight size={16} />
                </Link>
                <Link
                  to={`/path/${book.pathSlug}`}
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-[14px] text-[#A3A3A3] transition-all duration-200 hover:text-[#F5EFE6]"
                  style={{
                    fontFamily: "'Inter', system-ui, sans-serif",
                    border: '1px solid rgba(245, 239, 230, 0.08)',
                    backgroundColor: 'transparent',
                  }}
                >
                  Back to Path
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* SECTION 2 — Key Concepts Preview (Flip Cards)                 */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <section style={{ backgroundColor: '#1A1A1A', padding: '140px 0' }}>
        <div className="mx-auto max-w-[1000px] px-6">
          <motion.div
            className="mb-12 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: easeSmooth }}
          >
            <span
              className="mb-3 block text-[11px] uppercase tracking-[0.1em]"
              style={{ fontFamily: "'JetBrains Mono', monospace", color }}
            >
              Active Recall
            </span>
            <h2
              className="text-[clamp(2rem,4vw,3rem)] leading-[1.2] tracking-[-0.02em] text-[#F5EFE6]"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Test Your Knowledge
            </h2>
            <p
              className="mx-auto mt-3 max-w-[480px] text-[14px] text-[#A3A3A3]"
              style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
            >
              Flip these cards to preview key concepts from the book. This is how you&apos;ll learn inside the curriculum.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {flipCards.map((nugget, i) => (
              <FlipCard key={nugget.id} nugget={nugget} color={color} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* SECTION 3 — Chapter Overview                                    */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <section style={{ backgroundColor: '#262626', padding: '120px 0' }}>
        <div className="mx-auto max-w-[1000px] px-6">
          <motion.div
            className="mb-10"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: easeSmooth }}
          >
            <span
              className="mb-3 block text-[11px] uppercase tracking-[0.1em]"
              style={{ fontFamily: "'JetBrains Mono', monospace", color }}
            >
              Chapter Map
            </span>
            <h2
              className="text-[clamp(2rem,4vw,3rem)] leading-[1.2] tracking-[-0.02em] text-[#F5EFE6]"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              What You&apos;ll Learn
            </h2>
          </motion.div>

          <div>
            {book.chapters.map((chapter, i) => (
              <ChapterItem key={chapter.number} chapter={chapter} color={color} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* SECTION 4 — Skill Tracks                                        */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <section style={{ backgroundColor: '#1A1A1A', padding: '120px 0' }}>
        <div className="mx-auto max-w-[1000px] px-6">
          <motion.div
            className="mb-10"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: easeSmooth }}
          >
            <span
              className="mb-3 block text-[11px] uppercase tracking-[0.1em]"
              style={{ fontFamily: "'JetBrains Mono', monospace", color }}
            >
              Skill Tracks
            </span>
            <h2
              className="text-[clamp(2rem,4vw,3rem)] leading-[1.2] tracking-[-0.02em] text-[#F5EFE6]"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Competencies You&apos;ll Develop
            </h2>
          </motion.div>

          <div className="flex flex-wrap gap-4">
            {book.skillTracks.map((track, i) => (
              <SkillTrackPill key={track.id} track={track} color={color} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* SECTION 5 — Author Spotlight                                    */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <section style={{ backgroundColor: '#1A1A1A', padding: '120px 0' }}>
        <div className="mx-auto max-w-[800px] px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: easeSmooth }}
          >
            <span
              className="mb-3 block text-[11px] uppercase tracking-[0.1em]"
              style={{ fontFamily: "'JetBrains Mono', monospace", color }}
            >
              About the Author
            </span>
            <h2
              className="text-[clamp(2rem,4vw,3rem)] leading-[1.2] tracking-[-0.02em] text-[#F5EFE6]"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              {book.author}
            </h2>
          </motion.div>

          <motion.p
            className="mx-auto mt-6 max-w-[600px] text-[16px] leading-[1.7] text-[#A3A3A3]"
            style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8, ease: easeSmooth }}
          >
            {book.author} is the author of <em className="text-[#F5EFE6]">{book.title}</em>,
            a book in the {book.pathName} path that helps readers master
            key concepts through practical, research-backed insights.
          </motion.p>

          {book.chapters[0]?.quotes?.[0] && (
            <motion.blockquote
              className="mx-auto mt-8 max-w-[600px] border-l-[3px] pl-6 text-left"
              style={{ borderColor: color }}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8, ease: easeSmooth }}
            >
              <p
                className="text-[18px] italic leading-[1.7] text-[#F5EFE6]"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", opacity: 0.7 }}
              >
                &ldquo;{book.chapters[0].quotes[0]}&rdquo;
              </p>
            </motion.blockquote>
          )}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* SECTION 6 — Reflection Questions                                */}
      {/* ═══════════════════════════════════════════════════════════ */}
      {book.reflectionQuestions.length > 0 && (
        <section style={{ backgroundColor: '#262626', padding: '120px 0' }}>
          <div className="mx-auto max-w-[1000px] px-6">
            <motion.div
              className="mb-10"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: easeSmooth }}
            >
              <span
                className="mb-3 block text-[11px] uppercase tracking-[0.1em]"
                style={{ fontFamily: "'JetBrains Mono', monospace", color }}
              >
                Reflection
              </span>
              <h2
                className="text-[clamp(2rem,4vw,3rem)] leading-[1.2] tracking-[-0.02em] text-[#F5EFE6]"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                Think Deeper
              </h2>
            </motion.div>

            <div className="space-y-4">
              {book.reflectionQuestions.map((q, i) => (
                <ReflectionCard key={q.id} question={q} color={color} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* SECTION 7 — Practice Exercises                                  */}
      {/* ═══════════════════════════════════════════════════════════ */}
      {book.practiceExercises.length > 0 && (
        <section style={{ backgroundColor: '#1A1A1A', padding: '120px 0' }}>
          <div className="mx-auto max-w-[1000px] px-6">
            <motion.div
              className="mb-10"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: easeSmooth }}
            >
              <span
                className="mb-3 block text-[11px] uppercase tracking-[0.1em]"
                style={{ fontFamily: "'JetBrains Mono', monospace", color }}
              >
                Practice
              </span>
              <h2
                className="text-[clamp(2rem,4vw,3rem)] leading-[1.2] tracking-[-0.02em] text-[#F5EFE6]"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                Apply What You Learn
              </h2>
            </motion.div>

            <div className="space-y-4">
              {book.practiceExercises.map((ex, i) => (
                <ExerciseCard key={ex.id} exercise={ex} color={color} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* SECTION 8 — Prev / Next Book Navigation                       */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <section style={{ backgroundColor: '#1A1A1A', padding: '80px 0' }}>
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
            {/* Previous */}
            <div className="flex-1">
              {prevBook ? (
                <Link to={`/book/${prevBook.slug}`} className="group block">
                  <span
                    className="mb-2 flex items-center gap-2 text-[11px] uppercase tracking-[0.1em] text-[#A3A3A3]"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    <ChevronLeft size={14} className="transition-transform group-hover:-translate-x-1" />
                    Previous Book
                  </span>
                  <h3
                    className="text-[clamp(1.25rem,2vw,1.5rem)] leading-[1.3] text-[#F5EFE6] transition-colors group-hover:text-[#E8A838]"
                    style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                  >
                    {prevBook.title}
                  </h3>
                </Link>
              ) : (
                <div />
              )}
            </div>

            {/* Next */}
            <div className="flex-1 text-left sm:text-right">
              {nextBook ? (
                <Link to={`/book/${nextBook.slug}`} className="group block">
                  <span
                    className="mb-2 flex items-center justify-start gap-2 text-[11px] uppercase tracking-[0.1em] text-[#A3A3A3] sm:justify-end"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    Next Book
                    <ChevronRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </span>
                  <h3
                    className="text-[clamp(1.25rem,2vw,1.5rem)] leading-[1.3] text-[#F5EFE6] transition-colors group-hover:text-[#E8A838]"
                    style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                  >
                    {nextBook.title}
                  </h3>
                </Link>
              ) : (
                <div />
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Skill Track Pill                                                   */
/* ------------------------------------------------------------------ */
function SkillTrackPill({ track, color, index }: { track: SkillTrack; color: string; index: number }) {
  return (
    <motion.div
      className="flex min-w-[240px] flex-1 items-start gap-4 rounded-[16px] p-5"
      style={{
        backgroundColor: '#262626',
        border: `1px solid rgba(245, 239, 230, 0.08)`,
      }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: easeSmooth }}
    >
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
        style={{ backgroundColor: `${color}20`, border: `1px solid ${color}40` }}
      >
        <Zap size={18} style={{ color }} />
      </div>
      <div>
        <h4 className="text-[15px] font-medium text-[#F5EFE6]" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
          {track.name}
        </h4>
        <p className="mt-1 text-[13px] leading-[1.5] text-[#A3A3A3]" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
          {track.description}
        </p>
      </div>
    </motion.div>
  );
}
