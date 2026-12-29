import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Camera, Quote } from 'lucide-react';
import { academyConfig } from '../config/academy';
import {
  AcademyLogoMark,
  CornerFiligree,
  GoldDivider,
  MandalaWatermark,
  SectionHeading,
} from './Ornamental';

export default function Founders() {
  return (
    <section
      id="founders"
      className="relative py-24 lg:py-32 bg-royal-temple text-ivory overflow-hidden"
    >
      <MandalaWatermark className="w-[38rem] h-[38rem] text-gold-antique opacity-[0.05] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <SectionHeading
          dark
          eyebrow="Two Masters • One Vision"
          title="Meet Our Founders"
          subtitle="Two Masters. One Passion. A Shared Vision of Preserving Bharatanatyam."
        />

        {/* Introductory Quote */}
        <motion.blockquote
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mt-10 max-w-3xl mx-auto text-center px-6 py-6 rounded-sm border border-gold-antique/25 bg-burgundy-deep/40 backdrop-blur-sm"
        >
          <Quote className="w-7 h-7 text-gold-antique/70 mx-auto mb-3" />
          <p className="font-display text-xl sm:text-2xl lg:text-[1.7rem] italic leading-relaxed text-ivory/95">
            “{academyConfig.foundersQuote}”
          </p>
        </motion.blockquote>

        {/* Two Side-by-Side Founder Cards */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
          {academyConfig.founders.map((founder, idx) => (
            <motion.article
              key={founder.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: idx * 0.14 }}
              className="group relative flex flex-col bg-burgundy-deep/80 border border-gold-antique/40 p-6 sm:p-7 rounded-sm shadow-2xl hover:border-gold-antique/80 transition-colors duration-500"
            >
              <CornerFiligree position="tl" className="absolute top-2 left-2 w-6 h-6 text-gold-antique/75" />
              <CornerFiligree position="tr" className="absolute top-2 right-2 w-6 h-6 text-gold-antique/75" />
              <CornerFiligree position="bl" className="absolute bottom-2 left-2 w-6 h-6 text-gold-antique/75" />
              <CornerFiligree position="br" className="absolute bottom-2 right-2 w-6 h-6 text-gold-antique/75" />

              {/* Portrait Frame — strictly uses authentic photo OR tasteful ornamental placeholder */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[999px] rounded-b-sm border-2 border-gold-antique/50 bg-gradient-to-b from-maroon via-burgundy to-burgundy-deep mb-6">
                {founder.portrait ? (
                  <img
                    src={founder.portrait}
                    alt={`${founder.name}, ${founder.designation} at Nrithya Sakhiss Academy`}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center px-6 text-center relative">
                    <MandalaWatermark className="w-64 h-64 text-gold-antique opacity-[0.12] absolute" />
                    <div className="relative z-10 flex flex-col items-center">
                      <AcademyLogoMark className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-[0_10px_24px_rgba(0,0,0,0.45)] mb-5" />
                      <span className="font-display-serif text-3xl sm:text-4xl tracking-[0.2em] text-gold-antique/95 mb-2">
                        {founder.monogram}
                      </span>
                      <span className="h-px w-16 bg-gold-antique/50 mb-4" />
                      <span className="inline-flex items-center gap-2 rounded-full border border-gold-antique/40 bg-burgundy-deep/70 px-4 py-1.5 text-[10px] uppercase tracking-[0.22em] text-gold-soft">
                        <Camera className="w-3 h-3 text-gold-antique" />
                        Official Portrait Placeholder
                      </span>
                      <p className="text-[11px] text-ivory/55 mt-3 max-w-[200px] leading-relaxed">
                        Authentic photograph of {founder.name} to be added here.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Details */}
              <div className="text-center flex-1 flex flex-col">
                <p className="font-display-serif text-[11px] uppercase tracking-[0.26em] text-gold-antique">
                  {founder.designation}
                </p>
                <h3 className="mt-2 text-3xl sm:text-4xl font-semibold text-ivory tracking-wide">
                  {founder.name}
                </h3>
                <GoldDivider dark className="my-4" />

                <p className="text-sm sm:text-[0.95rem] text-ivory/75 leading-relaxed font-light">
                  {founder.bioPlaceholder}
                </p>

                <div className="mt-5 pt-4 border-t border-gold-antique/20 text-left sm:text-center">
                  <p className="text-[10px] font-display-serif uppercase tracking-[0.22em] text-gold-antique/85 mb-1.5">
                    Teaching Philosophy
                  </p>
                  <p className="font-display italic text-base sm:text-lg text-ivory/85 leading-relaxed">
                    {founder.philosophyPlaceholder}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Shared Founders' Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75 }}
          className="mt-14 max-w-3xl mx-auto text-center"
        >
          <p className="font-display-serif text-[10px] uppercase tracking-[0.3em] text-gold-antique mb-3">
            Shared Vision • Thamarai Selvi &amp; Geetha Lochini
          </p>
          <p className="text-base sm:text-lg text-ivory/85 leading-relaxed font-light">
            {academyConfig.foundersSharedMessage}
          </p>
          <div className="mt-8">
            <a
              href="#performances"
              className="inline-flex items-center gap-2.5 rounded-full px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-burgundy-deep btn-gold-shimmer shadow-goldGlow hover:-translate-y-0.5 transition-all duration-300 group"
            >
              Explore Our Dance Journey
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
