import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Sparkles, X } from 'lucide-react';
import { academyConfig } from '../config/academy';
import { CornerFiligree, GoldDivider, SectionHeading } from './Ornamental';

export default function DanceClasses({ onSelectClass }) {
  const [selected, setSelected] = useState(null);

  const handleBookForClass = (courseName) => {
    setSelected(null);
    if (onSelectClass) onSelectClass(courseName);
    const demoEl = document.getElementById('demo');
    if (demoEl) {
      demoEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="classes"
      className="relative py-24 lg:py-32 bg-ivory overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Our Bharatanatyam Classes"
          title="Every Journey Begins With a Single Step"
          subtitle="Explore the beauty of Bharatanatyam through traditional learning and graceful expression."
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {academyConfig.classes.map((course, idx) => (
            <motion.article
              key={course.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.08 }}
              className={`group relative flex flex-col bg-ivory-warm rounded-sm overflow-hidden border transition-all duration-500 shadow-card hover:shadow-temple ${
                course.id === 'little-nrithyas'
                  ? 'border-gold/55 hover:border-gold'
                  : 'border-gold/35 hover:border-gold/80'
              }`}
            >
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden bg-burgundy-deep">
                <img
                  src={course.image}
                  alt={`${course.name} Bharatanatyam class at Nrithya Sakhiss Academy`}
                  style={{ objectPosition: course.imagePosition || 'center' }}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-burgundy-deep/85 via-burgundy-deep/20 to-transparent" />

                {/* Age Badge & Program Pill */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-3.5 py-1 text-[10px] font-display-serif uppercase tracking-[0.2em] border backdrop-blur-sm ${
                      course.id === 'little-nrithyas'
                        ? 'bg-amber-600/85 border-gold-soft/70 text-ivory'
                        : 'bg-burgundy-deep/80 border-gold-antique/50 text-gold-antique'
                    }`}
                  >
                    {course.badge}
                  </span>
                  <span className="rounded-full bg-ivory/95 px-3.5 py-1 text-[11px] font-semibold tracking-wide text-burgundy shadow-sm">
                    Age: {course.ageGroup}
                  </span>
                </div>

                <h3 className="absolute bottom-4 left-5 right-5 text-2xl sm:text-3xl font-semibold text-ivory drop-shadow">
                  {course.name}
                </h3>
              </div>

              {/* Body */}
              <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                <div>
                  <p className="text-sm sm:text-[0.98rem] text-umber/80 leading-relaxed font-light">
                    {course.description}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {course.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-umber/85">
                        <Sparkles className="w-3.5 h-3.5 text-gold mt-1 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-5 border-t border-gold/25 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelected(course)}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-burgundy hover:text-maroon transition-colors group/btn"
                  >
                    Explore Class
                    <ArrowRight className="w-4 h-4 text-gold transition-transform group-hover/btn:translate-x-1" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleBookForClass(course.name)}
                    className="inline-flex items-center rounded-full border border-maroon/25 bg-sandalwood/45 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-burgundy hover:bg-burgundy hover:text-ivory hover:border-burgundy transition-all duration-300"
                  >
                    Book Demo
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mt-10 text-center text-xs text-umber/60 italic">
          Batch schedules, class timings, and fee details are shared directly by the academy upon enquiry.
        </p>
      </div>

      {/* Interactive Explore Class Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-burgundy-deep/80 backdrop-blur-sm"
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="class-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 18 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-xl bg-ivory rounded-sm overflow-hidden border border-gold/60 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <CornerFiligree position="tl" className="absolute top-2 left-2 w-5 h-5 text-gold z-20" />
              <CornerFiligree position="br" className="absolute bottom-2 right-2 w-5 h-5 text-gold z-20" />

              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close class details"
                className="absolute top-3 right-3 z-30 w-9 h-9 rounded-full bg-burgundy-deep/80 text-ivory hover:text-gold-antique flex items-center justify-center border border-gold-antique/40 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative h-52 sm:h-60 bg-burgundy-deep overflow-hidden">
                <img
                  src={selected.image}
                  alt={selected.name}
                  style={{ objectPosition: selected.imagePosition || 'center' }}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-burgundy-deep/90 via-burgundy-deep/20 to-transparent" />
                <div className="absolute bottom-4 left-6 right-6">
                  <span className="inline-block rounded-full bg-gold-antique/95 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-burgundy-deep mb-2">
                    Age Group: {selected.ageGroup}
                  </span>
                  <h3 id="class-modal-title" className="text-3xl font-semibold text-ivory">
                    {selected.name}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-7">
                <p className="text-umber/85 leading-relaxed">{selected.description}</p>
                <GoldDivider className="my-5" />
                <h4 className="font-display-serif text-[11px] uppercase tracking-[0.22em] text-maroon mb-3">
                  Focus Areas
                </h4>
                <ul className="space-y-2.5">
                  {selected.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-umber/85">
                      <CheckCircle2 className="w-4 h-4 text-gold mt-0.5 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 text-[11px] text-umber/60 bg-sandalwood/45 border border-gold/25 rounded-sm px-3.5 py-2.5">
                  {selected.imageNote} Please enquire below for current batch availability, schedules, and fees.
                </p>

                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => handleBookForClass(selected.name)}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-burgundy-deep btn-gold-shimmer shadow-goldGlow"
                  >
                    Reserve Free Demo Class
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] border border-maroon/30 text-burgundy hover:bg-sandalwood/50 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
