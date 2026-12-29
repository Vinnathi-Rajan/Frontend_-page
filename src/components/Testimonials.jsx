import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { academyConfig } from '../config/academy';
import { CornerFiligree, GoldDivider, SectionHeading } from './Ornamental';

export default function Testimonials() {
  const items = academyConfig.testimonials;
  const [active, setActive] = useState(0);

  const prev = () => setActive((i) => (i - 1 + items.length) % items.length);
  const next = () => setActive((i) => (i + 1) % items.length);

  return (
    <section className="relative py-24 lg:py-28 bg-ivory overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Student Testimonials"
          title="Stories of Growth, Grace & Confidence"
          subtitle="Genuine reflections from parents, young students, and adult learners will be shared here as they are collected."
        />

        {/* Desktop 3-column preview + Mobile/Interactive Slider */}
        <div className="mt-12 relative">
          {/* Interactive Featured Slider */}
          <div className="relative bg-ivory-warm border border-gold/45 rounded-sm p-8 sm:p-12 shadow-card max-w-4xl mx-auto">
            <CornerFiligree position="tl" className="absolute top-2.5 left-2.5 w-6 h-6 text-gold/75" />
            <CornerFiligree position="tr" className="absolute top-2.5 right-2.5 w-6 h-6 text-gold/75" />
            <CornerFiligree position="bl" className="absolute bottom-2.5 left-2.5 w-6 h-6 text-gold/75" />
            <CornerFiligree position="br" className="absolute bottom-2.5 right-2.5 w-6 h-6 text-gold/75" />

            <Quote className="w-9 h-9 text-gold/55 mx-auto mb-4" />

            <div className="min-h-[155px] flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={items[active].id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                  className="text-center max-w-2xl mx-auto"
                >
                  <span className="inline-block rounded-full border border-gold/45 bg-sandalwood/45 px-3.5 py-1 text-[10px] font-display-serif uppercase tracking-[0.2em] text-maroon mb-4">
                    Placeholder • {items[active].roleLabel}
                  </span>
                  <p className="font-display italic text-xl sm:text-2xl text-burgundy leading-relaxed">
                    “{items[active].quote}”
                  </p>
                  <GoldDivider className="my-5" />
                  <p className="text-sm font-semibold text-umber">
                    {items[active].authorPlaceholder}
                  </p>
                  <p className="text-xs text-umber/65 mt-0.5">{items[active].category}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial placeholder"
                className="w-10 h-10 rounded-full border border-gold/50 bg-ivory text-burgundy hover:bg-burgundy hover:text-gold-antique flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2">
                {items.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActive(idx)}
                    aria-label={`View ${item.roleLabel}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === active ? 'w-8 bg-burgundy' : 'w-2 bg-gold/45 hover:bg-gold'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial placeholder"
                className="w-10 h-10 rounded-full border border-gold/50 bg-ivory text-burgundy hover:bg-burgundy hover:text-gold-antique flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <p className="mt-5 text-center text-xs text-umber/60">
            Note: Only authentic testimonials provided by academy parents and students will be published here.
          </p>
        </div>
      </div>
    </section>
  );
}
