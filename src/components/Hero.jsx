import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Calendar, Compass } from 'lucide-react';
import { academyConfig } from '../config/academy';
import { CornerFiligree, GoldDivider } from './Ornamental';

const PARTICLES = [
  { left: '10%', top: '24%', size: 4, delay: 0, duration: 7.5 },
  { left: '22%', top: '68%', size: 3, delay: 1.2, duration: 6.8 },
  { left: '34%', top: '38%', size: 5, delay: 0.6, duration: 8.2 },
  { left: '48%', top: '18%', size: 3, delay: 2.1, duration: 7.0 },
  { left: '58%', top: '76%', size: 4, delay: 1.7, duration: 9.0 },
  { left: '72%', top: '30%', size: 3, delay: 0.3, duration: 6.5 },
  { left: '84%', top: '60%', size: 5, delay: 2.6, duration: 8.5 },
  { left: '91%', top: '22%', size: 3, delay: 1.0, duration: 7.2 },
  { left: '16%', top: '82%', size: 3, delay: 3.1, duration: 8.8 },
  { left: '42%', top: '58%', size: 2.5, delay: 2.4, duration: 6.2 },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-center overflow-hidden bg-burgundy-deep text-ivory"
    >
      {/* Background Cinematic Photograph */}
      <motion.div
        initial={{ scale: 1.06 }}
        animate={{ scale: 1.0 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <img
          src={academyConfig.media.hero}
          alt="Classical Bharatanatyam dancer in royal maroon and gold Kanchipuram silk inside an ancient temple mandapam"
          className="w-full h-full object-cover object-[76%_24%] sm:object-[72%_22%]"
          fetchPriority="high"
        />
      </motion.div>

      {/* Rich Deep Burgundy Editorial Overlays */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-burgundy-deep/95 via-burgundy/75 to-burgundy-deep/25"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-burgundy-deep via-transparent to-burgundy-deep/55"
        aria-hidden="true"
      />
      {/* Warm golden aura on dancer side */}
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_76%_42%,rgba(214,181,109,0.16),transparent_48%)] pointer-events-none"
        aria-hidden="true"
      />

      {/* Delicate Temple-Inspired Frame */}
      <div
        className="pointer-events-none absolute inset-4 sm:inset-7 lg:inset-9 border border-gold-antique/25 rounded-sm z-10 hidden sm:block"
        aria-hidden="true"
      >
        <CornerFiligree position="tl" className="absolute -top-0.5 -left-0.5 w-7 h-7 text-gold-antique/80" />
        <CornerFiligree position="tr" className="absolute -top-0.5 -right-0.5 w-7 h-7 text-gold-antique/80" />
        <CornerFiligree position="bl" className="absolute -bottom-0.5 -left-0.5 w-7 h-7 text-gold-antique/80" />
        <CornerFiligree position="br" className="absolute -bottom-0.5 -right-0.5 w-7 h-7 text-gold-antique/80" />
      </div>

      {/* Gentle Animated Golden Particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-10" aria-hidden="true">
        {PARTICLES.map((p, idx) => (
          <motion.span
            key={idx}
            className="absolute rounded-full bg-gold-antique"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              boxShadow: '0 0 12px rgba(214, 181, 109, 0.9)',
            }}
            animate={{
              y: [0, -28, 0],
              opacity: [0.15, 0.72, 0.15],
              scale: [0.9, 1.25, 0.9],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-5 sm:px-10 lg:px-14 pt-28 pb-24 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-3 mb-5"
          >
            <span className="h-px w-8 bg-gold-antique" />
            <span className="font-display-serif text-[11px] sm:text-xs uppercase tracking-[0.3em] text-gold-antique">
              Welcome to Nrithya Sakhiss Academy
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-6xl lg:text-[4.6rem] font-semibold leading-[1.06] tracking-tight text-ivory"
          >
            Where Tradition Becomes{' '}
            <span className="italic font-medium text-gold-gradient">Expression</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-base sm:text-lg lg:text-[1.15rem] text-ivory/85 leading-relaxed font-light max-w-xl"
          >
            Discover the timeless beauty of Bharatanatyam. Experience the art of rhythm,
            expression, devotion, and graceful movement through authentic Indian classical dance.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            <a
              href="#demo"
              className="inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] text-burgundy-deep btn-gold-shimmer shadow-goldGlow hover:-translate-y-0.5 transition-all duration-300"
            >
              <Calendar className="w-4 h-4" />
              Book a Free Demo Class
            </a>
            <a
              href="#about"
              className="inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-xs sm:text-[13px] font-medium uppercase tracking-[0.14em] text-ivory border border-gold-antique/55 bg-burgundy/40 backdrop-blur-sm hover:bg-gold-antique/15 hover:border-gold-antique transition-all duration-300"
            >
              <Compass className="w-4 h-4 text-gold-antique" />
              Explore Our Academy
            </a>
          </motion.div>

          {/* Supporting Tagline */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-10 flex flex-col items-start gap-3"
          >
            <div className="flex items-center gap-3">
              <GoldDivider dark className="!justify-start" />
            </div>
            <p className="font-display-serif text-[11px] sm:text-xs uppercase tracking-[0.26em] text-gold-soft/90">
              {academyConfig.heroSupportingTagline}
            </p>
            <p className="text-xs tracking-[0.18em] uppercase text-ivory/55">
              {academyConfig.location}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Scroll-down indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.7 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 text-gold-antique/85 hover:text-gold-antique transition-colors"
      >
        <span className="text-[9px] uppercase tracking-[0.3em] font-display-serif">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
          className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-gold-antique/40 bg-burgundy-deep/50"
        >
          <ArrowDown className="w-3.5 h-3.5" />
        </motion.span>
      </motion.a>
    </section>
  );
}
