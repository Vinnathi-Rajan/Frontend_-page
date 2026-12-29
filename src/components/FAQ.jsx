import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { academyConfig } from '../config/academy';
import { SectionHeading } from './Ornamental';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="relative py-24 lg:py-28 bg-ivory-warm bg-temple-pattern overflow-hidden">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Frequently Asked Questions"
          title="Everything You Need to Know"
          subtitle="Helpful answers for parents, beginners, and classical dance enthusiasts considering Nrithya Sakhiss Academy."
        />

        <div className="mt-12 space-y-3.5">
          {academyConfig.faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className={`rounded-sm border transition-colors duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-ivory border-gold/75 shadow-card'
                    : 'bg-ivory/75 border-gold/30 hover:border-gold/60'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
                >
                  <span className="font-display text-xl sm:text-[1.3rem] font-semibold text-burgundy leading-snug">
                    {faq.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25 }}
                    className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center border transition-colors ${
                      isOpen
                        ? 'bg-burgundy border-burgundy text-gold-antique'
                        : 'bg-sandalwood/45 border-gold/40 text-burgundy'
                    }`}
                  >
                    <Plus className="w-4 h-4" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="px-6 pb-5 text-sm sm:text-[0.96rem] text-umber/80 leading-relaxed font-light border-t border-gold/15 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
