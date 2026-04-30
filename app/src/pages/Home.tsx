import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { Brain, Crown, Code2, Box, RotateCcw, CalendarClock, Target, ArrowRight } from 'lucide-react';
import { paths } from '@/data/curriculum';

// ─── Particle System ───

interface Particle {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  size: number;
}

function useParticleCanvas(canvasRef: React.RefObject<HTMLCanvasElement | null>) {
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });
  const rafRef = useRef<number>(0);
  const isMobileRef = useRef(false);

  const initParticlesRef = useRef<(w: number, h: number) => void>(() => {});

  useEffect(() => {
    initParticlesRef.current = (w: number, h: number) => {
      const particles: Particle[] = [];
      for (let i = 0; i < 200; i++) {
        const x = Math.random() * w;
        const y = Math.random() * h;
        particles.push({
          x,
          y,
          baseX: x,
          baseY: y,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          size: 3 + Math.random() * 2,
        });
      }
      particlesRef.current = particles;
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    isMobileRef.current = window.innerWidth <= 640;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio, 2);
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.scale(dpr, dpr);
      initParticlesRef.current(w, h);
    };

    resize();
    window.addEventListener('resize', resize);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    const handleClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;
      for (let i = 0; i < 30; i++) {
        const angle = (Math.PI * 2 * i) / 30 + Math.random() * 0.5;
        const speed = 2 + Math.random() * 4;
        const p: Particle = {
          x: cx,
          y: cy,
          baseX: cx + Math.cos(angle) * 100,
          baseY: cy + Math.sin(angle) * 100,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 3 + Math.random() * 2,
        };
        particlesRef.current.push(p);
      }
      // Remove excess particles
      if (particlesRef.current.length > 300) {
        particlesRef.current = particlesRef.current.slice(-200);
      }
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    canvas.addEventListener('click', handleClick);

    const animate = () => {
      const w = canvas.width / Math.min(window.devicePixelRatio, 2);
      const h = canvas.height / Math.min(window.devicePixelRatio, 2);
      ctx.clearRect(0, 0, w, h);

      const mouse = mouseRef.current;
      const isMobile = isMobileRef.current;

      for (const p of particlesRef.current) {
        // Ambient drift
        p.vx += (Math.random() - 0.5) * 0.02;
        p.vy += (Math.random() - 0.5) * 0.02;

        if (!isMobile && mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150 && dist > 0) {
            const force = (150 - dist) / 150 * 0.15;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }

        // Damping
        p.vx *= 0.95;
        p.vy *= 0.95;

        // Gentle return to base
        const homeDx = p.baseX - p.x;
        const homeDy = p.baseY - p.y;
        p.vx += homeDx * 0.001;
        p.vy += homeDy * 0.001;

        p.x += p.vx;
        p.y += p.vy;

        // Wrap around edges
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        // Draw particle with glow
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(232, 168, 56, 0.6)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3);
        gradient.addColorStop(0, 'rgba(232, 168, 56, 0.4)');
        gradient.addColorStop(1, 'rgba(232, 168, 56, 0)');
        ctx.fillStyle = gradient;
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      canvas.removeEventListener('click', handleClick);
    };
  }, [canvasRef]);
}

// ─── Path Card Icons ───

const pathIcons: Record<string, React.ReactNode> = {
  Brain: <Brain size={32} />,
  Crown: <Crown size={32} />,
  Code2: <Code2 size={32} />,
  Box: <Box size={32} />,
};

// ─── Feature Card Icons ───

const featureIcons = [
  <RotateCcw size={28} key="recall" />,
  <CalendarClock size={28} key="spaced" />,
  <Target size={28} key="deliberate" />,
];

// ─── Animation Variants ───

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariant = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  },
};

// ─── Home Page ───

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pathsRef = useRef<HTMLDivElement>(null);
  useParticleCanvas(canvasRef);

  const scrollToPaths = () => {
    pathsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* ─── Section 1: Hero ─── */}
      <section
        className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden"
        style={{ backgroundColor: '#1A1A1A' }}
      >
        {/* Canvas particle field */}
        <div className="absolute inset-0">
          <canvas
            ref={canvasRef}
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
          />
        </div>

        {/* Text overlay */}
        <div
          className="relative z-10 mx-auto max-w-[720px] px-6 text-center"
          style={{ pointerEvents: 'none' }}
        >
          <motion.p
            className="mb-6 text-xs uppercase tracking-[0.15em] text-[#E8A838]"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
          >
            A COGNITIVE-SCIENCE POWERED CURRICULUM
          </motion.p>

          <motion.h1
            className="leading-[1.1] tracking-[-0.02em] text-[#F5EFE6]"
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(4rem, 8vw, 7rem)',
              fontWeight: 400,
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.2,
              delay: 0.3,
              ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
            }}
          >
            Every Book Is a Boss Fight
          </motion.h1>

          <motion.p
            className="mx-auto mt-6 max-w-[560px] text-lg leading-relaxed"
            style={{ color: 'rgba(163, 163, 163, 0.8)', fontFamily: "'Inter', system-ui, sans-serif" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: 0.6,
              ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
            }}
          >
            10 Manning books. 4 learning paths. Active recall, spaced repetition, and
            deliberate practice built into every chapter.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 0.6,
              delay: 1,
              ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
            }}
            style={{ pointerEvents: 'auto' }}
          >
            <button
              onClick={scrollToPaths}
              className="mt-10 inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-medium transition-all duration-200 hover:translate-y-[-2px]"
              style={{
                backgroundColor: '#E8A838',
                color: '#1A1A1A',
                fontFamily: "'Inter', system-ui, sans-serif",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = '#F0BE52';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = '#E8A838';
              }}
            >
              Choose Your Path
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ArrowRight size={18} />
              </motion.span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* ─── Section 2: The Four Paths ─── */}
      <section
        ref={pathsRef}
        style={{
          backgroundColor: '#1A1A1A',
          paddingTop: 160,
          paddingBottom: 120,
        }}
      >
        <div className="mx-auto max-w-[1200px] px-6">
          {/* Section header */}
          <motion.div
            className="mb-16 text-center"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.8,
              ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
            }}
          >
            <p
              className="mb-4 text-xs uppercase tracking-[0.15em] text-[#E8A838]"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              CHOOSE YOUR ADVENTURE
            </p>
            <h2
              className="text-[#F5EFE6]"
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                lineHeight: 1.2,
                letterSpacing: '-0.02em',
              }}
            >
              Four Paths to Mastery
            </h2>
            <p
              className="mx-auto mt-4 max-w-[600px] text-base"
              style={{ color: '#A3A3A3', fontFamily: "'Inter', system-ui, sans-serif" }}
            >
              Each path is a complete curriculum built from Manning books, structured around
              cognitive science principles.
            </p>
          </motion.div>

          {/* Path cards grid */}
          <motion.div
            className="grid gap-8 sm:grid-cols-2"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {paths.map((path) => {
              const totalHours = path.books.reduce((acc, b) => {
                const [min] = b.timeEstimate.replace(' hours', '').split('-');
                return acc + (parseInt(min) || 0);
              }, 0);
              const maxHours = path.books.reduce((acc, b) => {
                const parts = b.timeEstimate.replace(' hours', '').split('-');
                return acc + (parseInt(parts[parts.length - 1]) || 0);
              }, 0);

              return (
                <motion.div
                  key={path.slug}
                  variants={cardVariant}
                  className="group relative rounded-2xl p-10 transition-all duration-300 hover:translate-y-[-4px]"
                  style={{
                    backgroundColor: '#262626',
                    borderLeft: `4px solid ${path.color}`,
                    border: `1px solid rgba(245, 239, 230, 0.08)`,
                    borderLeftWidth: 4,
                    borderLeftColor: path.color,
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = `${path.color}66`;
                    (e.currentTarget as HTMLElement).style.boxShadow = `0 4px 24px ${path.cardBg}`;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(245, 239, 230, 0.08)';
                    (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                  }}
                >
                  {/* Icon */}
                  <div style={{ color: path.color }}>{pathIcons[path.icon]}</div>

                  {/* Title */}
                  <h3
                    className="mt-6 text-2xl text-[#F5EFE6]"
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                      lineHeight: 1.2,
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {path.name}
                  </h3>

                  {/* Description */}
                  <p
                    className="mt-3 text-sm leading-relaxed"
                    style={{ color: '#A3A3A3', fontFamily: "'Inter', system-ui, sans-serif" }}
                  >
                    {path.description}
                  </p>

                  {/* Book count */}
                  <p
                    className="mt-4 text-xs"
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      color: path.color,
                      letterSpacing: '0.02em',
                    }}
                  >
                    {path.books.length} books &middot; {totalHours}–{maxHours} hours
                  </p>

                  {/* Books listed */}
                  <p
                    className="mt-2 text-xs"
                    style={{
                      fontFamily: "'Inter', system-ui, sans-serif",
                      color: 'rgba(163, 163, 163, 0.7)',
                    }}
                  >
                    {path.books.map((b) => b.title).join(' \u00B7 ')}
                  </p>

                  {/* Enter Path link */}
                  <Link
                    to={`/path/${path.slug}`}
                    className="mt-6 inline-flex items-center gap-1 text-sm font-medium transition-all duration-200"
                    style={{
                      color: path.color,
                      fontFamily: "'Inter', system-ui, sans-serif",
                    }}
                  >
                    Enter Path
                    <ArrowRight
                      size={14}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ─── Section 3: How It Works ─── */}
      <section
        style={{
          backgroundColor: '#262626',
          paddingTop: 140,
          paddingBottom: 140,
        }}
      >
        <div className="mx-auto max-w-[1200px] px-6">
          {/* Section header */}
          <motion.div
            className="mb-16 text-center"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.8,
              ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
            }}
          >
            <p
              className="mb-4 text-xs uppercase tracking-[0.15em] text-[#E8A838]"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              THE SCIENCE
            </p>
            <h2
              className="text-[#F5EFE6]"
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                lineHeight: 1.2,
                letterSpacing: '-0.02em',
              }}
            >
              Built on Cognitive Science
            </h2>
            <p
              className="mx-auto mt-4 max-w-[560px] text-base"
              style={{ color: '#A3A3A3', fontFamily: "'Inter', system-ui, sans-serif" }}
            >
              Every feature in BookLevel is grounded in research on how humans learn best.
            </p>
          </motion.div>

          {/* Feature cards */}
          <motion.div
            className="grid gap-8 sm:grid-cols-3"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {[
              {
                icon: featureIcons[0],
                title: 'Active Recall',
                body: "Instead of re-reading, you pull knowledge from memory. Our exercises force retrieval, which research shows strengthens memory far more than passive review.",
              },
              {
                icon: featureIcons[1],
                title: 'Spaced Repetition',
                body: "Questions resurface at optimal intervals. Struggling with a concept? You'll see it again tomorrow. Nailing it? It comes back in a week.",
              },
              {
                icon: featureIcons[2],
                title: 'Deliberate Practice',
                body: 'Each book is broken into skill-sized chunks. Practice exercises target specific competencies with immediate feedback.',
              },
            ].map((feature) => (
              <motion.div
                key={feature.title}
                variants={cardVariant}
                className="rounded-2xl p-8"
                style={{
                  backgroundColor: '#1A1A1A',
                  border: '1px solid rgba(245, 239, 230, 0.08)',
                }}
              >
                <div className="text-[#E8A838]">{feature.icon}</div>
                <h3
                  className="mt-5 text-xl text-[#F5EFE6]"
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                    lineHeight: 1.2,
                    letterSpacing: '-0.01em',
                  }}
                >
                  {feature.title}
                </h3>
                <p
                  className="mt-3 text-sm leading-relaxed"
                  style={{ color: '#A3A3A3', fontFamily: "'Inter', system-ui, sans-serif" }}
                >
                  {feature.body}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── Section 4: CTA Row ─── */}
      <section
        style={{
          backgroundColor: '#1A1A1A',
          paddingTop: 120,
          paddingBottom: 120,
        }}
      >
        <div
          className="absolute inset-x-0 h-px"
          style={{
            background: 'linear-gradient(to bottom, #262626, transparent)',
          }}
        />
        <motion.div
          className="mx-auto max-w-[720px] px-6 text-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.8,
            ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
          }}
        >
          <h2
            className="text-[#F5EFE6]"
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
            }}
          >
            Start Your Journey
          </h2>
          <p
            className="mt-4 text-base"
            style={{ color: '#A3A3A3', fontFamily: "'Inter', system-ui, sans-serif" }}
          >
            Pick a path. Open a book. Level up.
          </p>
          <Link
            to="/path/mindset-mastery"
            className="mt-10 inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-medium transition-all duration-200 hover:translate-y-[-2px]"
            style={{
              backgroundColor: '#E8A838',
              color: '#1A1A1A',
              fontFamily: "'Inter', system-ui, sans-serif",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = '#F0BE52';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = '#E8A838';
            }}
          >
            Explore All Paths
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
