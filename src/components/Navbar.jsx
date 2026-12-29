import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { academyConfig } from '../config/academy';
import { AcademyLogoMark } from './Ornamental';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);

      const offsets = academyConfig.navigation.map((item) => {
        const id = item.href.replace('#', '');
        const el = document.getElementById(id);
        if (!el) return { id, top: Infinity };
        return { id, top: Math.abs(el.getBoundingClientRect().top - 120) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0] && offsets[0].top < 600) {
        setActiveSection(offsets[0].id);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-burgundy/95 backdrop-blur-md shadow-[0_10px_36px_-12px_rgba(36,9,17,0.65)] border-b border-gold-antique/25 py-3'
          : 'bg-gradient-to-b from-burgundy-deep/80 via-burgundy-deep/35 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Left: Emblem + Wordmark */}
        <a
          href="#home"
          className="flex items-center gap-3 group shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-antique rounded-full"
          aria-label="Nrithya Sakhiss Academy Home"
        >
          <AcademyLogoMark className="w-10 h-10 sm:w-11 sm:h-11 transition-transform duration-500 group-hover:scale-105" />
          <div className="flex flex-col leading-none">
            <span className="font-display-serif text-sm sm:text-base font-semibold tracking-[0.14em] text-ivory group-hover:text-gold-antique transition-colors uppercase">
              Nrithya Sakhiss
            </span>
            <span className="text-[10px] tracking-[0.28em] uppercase text-gold-antique/90 mt-1">
              Academy
            </span>
          </div>
        </a>

        {/* Center: Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-6" aria-label="Primary Navigation">
          {academyConfig.navigation.map((item) => {
            const id = item.href.replace('#', '');
            const isActive = activeSection === id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative text-[12px] font-medium uppercase tracking-[0.14em] transition-colors py-1 ${
                  isActive ? 'text-gold-antique' : 'text-ivory/85 hover:text-gold-antique'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-px bg-gradient-to-r from-transparent via-gold-antique to-transparent transition-opacity duration-300 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right: Gold CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <a
            href="#demo"
            className="hidden sm:inline-flex items-center justify-center rounded-full px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-burgundy-deep btn-gold-shimmer shadow-goldGlow hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap"
          >
            Join Our Academy
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-gold-antique/40 bg-burgundy/60 text-ivory hover:text-gold-antique hover:border-gold-antique transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="xl:hidden overflow-hidden bg-burgundy-deep/98 backdrop-blur-xl border-b border-gold-antique/30"
          >
            <nav
              className="max-w-7xl mx-auto px-6 py-7 flex flex-col gap-1"
              aria-label="Mobile Navigation"
            >
              {academyConfig.navigation.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.035 }}
                  className="py-3 px-2 border-b border-gold-antique/15 text-sm font-medium uppercase tracking-[0.16em] text-ivory/90 hover:text-gold-antique flex items-center justify-between transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="text-gold-antique/60 text-xs">✦</span>
                </motion.a>
              ))}
              <a
                href="#demo"
                onClick={handleNavClick}
                className="mt-5 inline-flex items-center justify-center rounded-full px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-burgundy-deep btn-gold-shimmer shadow-goldGlow"
              >
                Join Our Academy
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
