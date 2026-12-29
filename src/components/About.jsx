import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Flower2, ShieldCheck, Sparkles } from 'lucide-react';
import { academyConfig } from '../config/academy';
import { CornerFiligree, MandalaWatermark, SectionHeading } from './Ornamental';

const VALUE_ICONS = [Flower2, ShieldCheck, Sparkles];

export default function About() {
  return (
    <section
      id="about"
      className="relative py-24 lg:py-32 bg-ivory bg-temple-pattern overflow-hidden"
    >
      {/* Subtle Mandala Backdrop */}
      <MandalaWatermark className="w-[34rem] h-[34rem] text-maroon opacity-[0.045] absolute -top-28 -right-28" />
      <MandalaWatermark className="w-80 h-80 text-gold opacity-[0.07] absolute -bottom-24 -left-24" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Layered Editorial Visuals */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            {/* Outer decorative temple frame */}
            <div className="relative p-3 sm:p-4 bg-ivory-warm border border-gold/45 shadow-temple rounded-sm">
              <CornerFiligree position="tl" className="absolute -top-1 -left-1 w-7 h-7 text-gold" />
              <CornerFiligree position="tr" className="absolute -top-1 -right-1 w-7 h-7 text-gold" />
              <CornerFiligree position="bl" className="absolute -bottom-1 -left-1 w-7 h-7 text-gold" />
              <CornerFiligree position="br" className="absolute -bottom-1 -right-1 w-7 h-7 text-gold" />

              <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-burgundy-deep">
                <img
                  src={academyConfig.media.about}
                  alt="Traditional Kanchipuram maroon and gold silk saree with antique temple jewellery and brass ghungroo ankle bells"
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-burgundy-deep/85 via-burgundy-deep/30 to-transparent p-5">
                  <p className="font-display-serif text-[10px] tracking-[0.26em] uppercase text-gold-antique">
                    Kanchipuram Heritage
                  </p>
                  <p className="font-display text-lg italic text-ivory mt-0.5">
                    Silk, Rhythm, Devotion & Classical Grace
                  </p>
                </div>
              </div>
            </div>

            {/* Secondary floating vertical accent frame */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden sm:block absolute -bottom-8 -right-6 w-44 md:w-52 p-2 bg-burgundy border border-gold-antique/60 shadow-2xl rounded-sm"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={academyConfig.media.aboutAccent}
                  alt="Graceful classical Bharatanatyam movement inside a carved granite temple hall"
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 lg:pl-4"
          >
            <SectionHeading
              align="left"
              eyebrow="About The Academy"
              title="The Art of Bharatanatyam. The Soul of Our Heritage."
            />

            <div className="space-y-4 text-umber/85 text-base sm:text-[1.03rem] leading-relaxed font-light">
              <p>
                At <strong className="font-medium text-burgundy">Nrithya Sakhiss Academy</strong>,
                we believe Bharatanatyam is more than a dance form. It is an expression of culture,
                storytelling, discipline, devotion, and artistic beauty.
              </p>
              <p>
                Our academy is dedicated to nurturing passionate learners and young talents through
                the timeless traditions of Indian classical dance.
              </p>
              <p>
                Located in <strong className="font-medium text-burgundy">Kanchipuram</strong>, a
                city deeply connected with South Indian cultural heritage, we aim to inspire every
                student to discover the beauty of movement, rhythm, and expression.
              </p>
            </div>

            {/* Three Highlight Values */}
            <div className="mt-9 grid grid-cols-1 gap-4">
              {academyConfig.values.map((val, idx) => {
                const Icon = VALUE_ICONS[idx % VALUE_ICONS.length];
                return (
                  <motion.div
                    key={val.title}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1, duration: 0.55 }}
                    className="flex items-start gap-4 p-4 rounded-sm bg-sandalwood/35 border border-gold/30 hover:border-gold/70 hover:bg-sandalwood/55 transition-all duration-300"
                  >
                    <span className="shrink-0 w-10 h-10 rounded-full bg-burgundy text-gold-antique flex items-center justify-center border border-gold-antique/40">
                      <Icon className="w-4 h-4" />
                    </span>
                    <div>
                      <h3 className="text-xl font-semibold text-burgundy leading-snug">
                        {val.title}
                      </h3>
                      <p className="text-sm text-umber/75 mt-1 leading-relaxed">
                        {val.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-9">
              <a
                href="#founders"
                className="inline-flex items-center gap-2.5 rounded-full bg-burgundy text-ivory px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] border border-gold-antique/50 hover:bg-maroon hover:border-gold-antique transition-all duration-300 shadow-card group"
              >
                Discover Our Academy
                <ArrowRight className="w-4 h-4 text-gold-antique transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
