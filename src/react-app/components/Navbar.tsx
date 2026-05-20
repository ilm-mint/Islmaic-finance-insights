import { useState, useEffect, useCallback, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/react-app/components/ui/button';
import ThemeToggle from '@/react-app/components/ThemeToggle';
import { useTheme } from '@/react-app/hooks/useTheme';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: 'Home', href: '#hero' },
  { name: 'The Gap', href: '#problem' },
  { name: 'What is Islamic Banking', href: '#what' },
  { name: 'Why It Matters', href: '#why' },
  { name: 'Global Perspective', href: '#examples' },
  { name: 'Challenges', href: '#challenges' },
];

// Light and dark mode style maps for the mobile nav glow effect
const glowStyles = {
  light: {
    idle: {
      boxShadow: 'none',
      borderColor: 'rgba(203, 213, 225, 0.7)',
      background: 'rgba(255, 255, 255, 0.6)',
      color: '#334155',
    },
    active: {
      boxShadow: '0 0 24px rgba(16, 185, 129, 0.3), 0 0 8px rgba(16, 185, 129, 0.15)',
      borderColor: 'rgba(16, 185, 129, 0.5)',
      background: 'rgba(236, 253, 245, 0.9)',
      color: '#059669',
    },
    dot: { idle: '#cbd5e1', active: '#10b981' },
    dotGlow: '0 0 12px rgba(16, 185, 129, 0.7)',
  },
  dark: {
    idle: {
      boxShadow: 'none',
      borderColor: 'rgba(63, 63, 70, 0.5)',
      background: 'rgba(39, 39, 42, 0.4)',
      color: '#d4d4d8',
    },
    active: {
      boxShadow: '0 0 24px rgba(52, 211, 153, 0.25), 0 0 10px rgba(52, 211, 153, 0.12)',
      borderColor: 'rgba(52, 211, 153, 0.45)',
      background: 'rgba(6, 78, 59, 0.35)',
      color: '#34d399',
    },
    dot: { idle: '#52525b', active: '#34d399' },
    dotGlow: '0 0 12px rgba(52, 211, 153, 0.6)',
  },
};

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const palette = isDark ? glowStyles.dark : glowStyles.light;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      setIsMobileMenuOpen(false);
      setTimeout(() => {
        element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  // Track finger sliding over menu items
  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    const touch = e.touches[0];
    const el = document.elementFromPoint(touch.clientX, touch.clientY);
    if (el) {
      const btn = el.closest('[data-nav-index]');
      if (btn) {
        const idx = parseInt(btn.getAttribute('data-nav-index') || '-1', 10);
        setHoveredIndex(idx);
      } else {
        setHoveredIndex(null);
      }
    }
  }, []);

  const handleTouchEnd = useCallback(() => {
    setTimeout(() => setHoveredIndex(null), 250);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-md bg-white/70 border-b border-slate-200/50 dark:bg-zinc-950/70 dark:border-b dark:border-emerald-500/20 shadow-sm ${
        isScrolled ? 'shadow-md bg-white/80 dark:bg-zinc-950/80' : ''
      }`}
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <button
              onClick={() => scrollToSection('#hero')}
              className="text-lg sm:text-xl lg:text-2xl font-bold text-[#0f766e] dark:text-[#14b8a6] hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              Islamic Finance Insight – India
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className="px-2 py-2 xl:px-4 xl:py-2.5 rounded-lg text-sm xl:text-base font-medium text-slate-600 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-all duration-300 relative after:content-[''] after:absolute after:bottom-1 after:left-1/2 after:-translate-x-1/2 after:w-0 after:h-[2px] after:bg-emerald-600 dark:after:bg-emerald-400 after:transition-all after:duration-300 hover:after:w-1/2 whitespace-nowrap"
              >
                {link.name}
              </button>
            ))}
            <div className="pl-2 xl:pl-3">
              <ThemeToggle />
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center gap-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="dark:text-zinc-300"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden backdrop-blur-2xl border-t border-slate-200/60 dark:border-emerald-500/20 shadow-2xl"
            style={{
              background: isDark
                ? 'linear-gradient(to bottom, rgba(9,9,11,0.98), rgba(24,24,27,0.95), rgba(9,9,11,0.90))'
                : 'linear-gradient(to bottom, rgba(255,255,255,0.98), rgba(248,250,252,0.95), rgba(255,255,255,0.90))',
            }}
          >
            <div
              ref={menuRef}
              className="px-5 py-6 space-y-2"
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              {navLinks.map((link, idx) => {
                const isActive = hoveredIndex === idx;
                return (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ delay: idx * 0.05, duration: 0.3, ease: 'easeOut' }}
                  >
                    <button
                      data-nav-index={idx}
                      onClick={() => scrollToSection(link.href)}
                      onMouseEnter={() => setHoveredIndex(idx)}
                      onMouseLeave={() => setHoveredIndex(null)}
                      onTouchStart={() => setHoveredIndex(idx)}
                      className="block w-full text-left px-5 py-3.5 rounded-xl text-[15px] font-semibold border"
                      style={{
                        transition: 'all 0.25s ease',
                        transform: isActive ? 'translateY(-2px) scale(1.01)' : 'translateY(0) scale(1)',
                        ...(isActive ? palette.active : palette.idle),
                      }}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span
                          style={{
                            width: '8px',
                            height: '8px',
                            borderRadius: '50%',
                            transition: 'all 0.25s ease',
                            background: isActive ? palette.dot.active : palette.dot.idle,
                            boxShadow: isActive ? palette.dotGlow : 'none',
                          }}
                        />
                        {link.name}
                      </span>
                    </button>
                  </motion.div>
                );
              })}
            </div>
            {/* Bottom accent bar */}
            <div
              style={{
                height: '2px',
                background: 'linear-gradient(to right, transparent, rgba(16, 185, 129, 0.3), transparent)',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
