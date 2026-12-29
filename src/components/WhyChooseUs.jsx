import React from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Crown,
  Flower2,
  Landmark,
  Sparkles,
  Theater,
} from 'lucide-react';
import { academyConfig } from '../config/academy';
import { CornerFiligree, MandalaWatermark, SectionHeading } from './Ornamental';

const ICON_MAP = {
  Flower2,
  Landmark,
  Sparkles,
  BookOpen,
  Theater,
  Crown,
};

export default function WhyChooseUs() {
  return (
    <section className="relative py-24 lg:py-28 bg-royal-temple text-ivory overflow-hidden">
      <MandalaWatermark className="w-[34rem] h-[34rem] text-gold-antique opacity-[0.05] absolute -top-24 -left-24" />
      <MandalaWatermark className="w-80 h-80 text-gold-antique opacity-[0.05] absolute -bottom-24 -right-20" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <SectionHeading
          dark
          eyebrow="Why Choose Nrithya Sakhiss Academy?"
          title="Where Every Student Learns to Shine"
          subtitle="A nurturing space rooted in heritage, dedicated attention, and the joyful discipline of classical dance."
        />

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {academyConfig.whyChooseUs.map((feature, idx) => {
            const Icon = ICON_MAP[feature.iconName] || Sparkles;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.06 }}
                className="group relative p-7 rounded-sm bg-burgundy-deep/65 border border-gold-antique/30 hover:border-gold-antique/75 hover:bg-burgundy-deep/90 transition-all duration-300"
              >
                <CornerFiligree
                  position="tr"
                  className="absolute top-2 right-2 w-4 h-4 text-gold-antique/45 group-hover:text-gold-antique transition-colors"
                />
                <div className="w-12 h-12 rounded-full bg-maroon/80 border border-gold-antique/50 flex items-center justify-center text-gold-antique mb-5 group-hover:scale-105 group-hover:bg-gold-antique group-hover:text-burgundy-deep transition-all duration-300">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-2xl font-semibold text-ivory leading-snug">
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-sm text-ivory/75 leading-relaxed font-light">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
