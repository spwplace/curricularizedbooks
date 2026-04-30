import { Link } from 'react-router';
import { Github, Twitter } from 'lucide-react';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Paths', path: '/path/mindset-mastery' },
  { label: 'About', path: '/about' },
  { label: 'Privacy', path: '/about' },
];

export default function Footer() {
  return (
    <footer
      className="w-full"
      style={{
        backgroundColor: '#1A1A1A',
        borderTop: '1px solid rgba(245, 239, 230, 0.08)',
      }}
    >
      <div className="mx-auto grid max-w-[1200px] gap-12 px-6 py-16 sm:grid-cols-3">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-0.5">
            <span
              className="text-xl tracking-tight text-[#F5EFE6]"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 700 }}
            >
              BookLevel
            </span>
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#E8A838]" />
          </div>
          <p
            className="mt-2 text-sm"
            style={{ color: '#A3A3A3', fontFamily: "'Inter', system-ui, sans-serif" }}
          >
            Level Up Your Mind
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h4
            className="mb-4 text-xs uppercase tracking-[0.1em] text-[#A3A3A3]"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            Navigation
          </h4>
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.path}
                className="text-sm text-[#A3A3A3] transition-colors duration-200 hover:text-[#F5EFE6]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Social */}
        <div>
          <h4
            className="mb-4 text-xs uppercase tracking-[0.1em] text-[#A3A3A3]"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            Connect
          </h4>
          <div className="flex gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#A3A3A3] transition-colors duration-200 hover:text-[#F5EFE6]"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#A3A3A3] transition-colors duration-200 hover:text-[#F5EFE6]"
              aria-label="Twitter"
            >
              <Twitter size={20} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="mx-auto max-w-[1200px] px-6 py-6 text-center"
        style={{ borderTop: '1px solid rgba(245, 239, 230, 0.08)' }}
      >
        <p
          className="text-xs"
          style={{ fontFamily: "'JetBrains Mono', monospace", color: '#A3A3A3' }}
        >
          &copy; 2024 BookLevel. Built for learners who read.
        </p>
      </div>
    </footer>
  );
}
