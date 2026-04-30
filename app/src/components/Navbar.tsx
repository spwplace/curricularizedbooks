import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Paths', path: '/path/mindset-mastery' },
  { label: 'About', path: '/about' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 h-16"
      style={{
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        backgroundColor: 'rgba(26, 26, 26, 0.8)',
        borderBottom: '1px solid rgba(245, 239, 230, 0.08)',
      }}
    >
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-0.5">
          <span
            className="text-xl tracking-tight text-[#F5EFE6]"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 700 }}
          >
            BookLevel
          </span>
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#E8A838]" />
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const isActive =
              link.path === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(link.path.split('/').slice(0, -1).join('/'));
            return (
              <Link
                key={link.path}
                to={link.path}
                className="text-sm font-medium transition-colors duration-200"
                style={{
                  fontFamily: "'Inter', system-ui, sans-serif",
                  color: isActive ? '#E8A838' : '#A3A3A3',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) (e.target as HTMLElement).style.color = '#E8A838';
                }}
                onMouseLeave={(e) => {
                  if (!isActive) (e.target as HTMLElement).style.color = '#A3A3A3';
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Right side: XP display */}
        <div className="hidden items-center gap-3 md:flex">
          <span
            className="text-xs text-[#E8A838]"
            style={{ fontFamily: "'JetBrains Mono', monospace", letterSpacing: '0.1em' }}
          >
            XP 0
          </span>
          <div
            className="flex h-8 w-8 items-center justify-center rounded-full"
            style={{ backgroundColor: 'rgba(232, 168, 56, 0.2)', border: '1px solid rgba(232, 168, 56, 0.3)' }}
          >
            <span className="text-xs text-[#E8A838]">B</span>
          </div>
        </div>

        {/* Mobile hamburger */}
        <button
          className="flex items-center justify-center text-[#F5EFE6] md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu overlay */}
      {mobileOpen && (
        <div
          className="absolute left-0 right-0 top-16 flex flex-col gap-6 px-6 py-8 md:hidden"
          style={{
            backgroundColor: 'rgba(26, 26, 26, 0.95)',
            backdropFilter: 'blur(12px)',
            borderBottom: '1px solid rgba(245, 239, 230, 0.08)',
          }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-lg font-medium text-[#A3A3A3] transition-colors hover:text-[#E8A838]"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
