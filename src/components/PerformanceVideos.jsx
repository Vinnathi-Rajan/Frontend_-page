import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Instagram, Play, RotateCcw } from 'lucide-react';
import { academyConfig } from '../config/academy';
import { CornerFiligree, SectionHeading } from './Ornamental';

/**
 * Loads Instagram's official embed URL on demand ONLY when the user clicks play.
 * Keeps page load lightning-fast, avoids heavy unnecessary scripts, and provides
 * an immediate graceful fallback link to the original Instagram Reel.
 */
function ReelCard({ reel, index }) {
  const [embedActive, setEmbedActive] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay: index * 0.1 }}
      className="group relative flex flex-col bg-burgundy-deep border border-gold-antique/40 rounded-sm overflow-hidden shadow-temple hover:border-gold-antique transition-colors duration-500 min-w-[82vw] sm:min-w-[340px] lg:min-w-0 snap-center"
    >
      <CornerFiligree position="tl" className="absolute top-1.5 left-1.5 w-5 h-5 text-gold-antique/70 z-20" />
      <CornerFiligree position="tr" className="absolute top-1.5 right-1.5 w-5 h-5 text-gold-antique/70 z-20" />

      {/* Video / Preview Container (9:16 portrait reel frame capped for balanced desktop row) */}
      <div className="relative aspect-[4/5] sm:aspect-[3/4] w-full bg-burgundy overflow-hidden">
        {embedActive ? (
          <div className="relative w-full h-full bg-burgundy-deep flex flex-col">
            <iframe
              src={reel.embedUrl}
              title={reel.title}
              className="w-full h-full border-0 bg-ivory"
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
            />
            <button
              type="button"
              onClick={() => setEmbedActive(false)}
              className="absolute top-2.5 right-2.5 z-30 inline-flex items-center gap-1.5 rounded-full bg-burgundy-deep/90 border border-gold-antique/50 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-ivory hover:text-gold-antique transition-colors"
              aria-label="Close Instagram embed preview"
            >
              <RotateCcw className="w-3 h-3" />
              Poster
            </button>
          </div>
        ) : (
          <>
            <img
              src={reel.thumbnail}
              alt={`${reel.title} — preview poster`}
              style={{ objectPosition: reel.thumbPosition || 'center' }}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-burgundy-deep/95 via-burgundy/30 to-burgundy-deep/35" />

            {/* Top Label */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-10">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-burgundy-deep/80 backdrop-blur-sm border border-gold-antique/45 px-3 py-1 text-[10px] font-display-serif uppercase tracking-[0.2em] text-gold-antique">
                <Instagram className="w-3 h-3" />
                {reel.label}
              </span>
            </div>

            {/* Play Overlay Button */}
            <button
              type="button"
              onClick={() => setEmbedActive(true)}
              aria-label={`Load official Instagram Reel embed for ${reel.title}`}
              className="absolute inset-0 flex flex-col items-center justify-center gap-3 z-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold-antique"
            >
              <span className="relative flex items-center justify-center w-16 h-16 sm:w-[4.5rem] sm:h-[4.5rem] rounded-full bg-gold-antique/95 text-burgundy-deep shadow-[0_0_40px_rgba(214,181,109,0.55)] transition-all duration-300 group-hover:scale-110">
                <span className="absolute inset-0 rounded-full border border-gold-soft/80 animate-ping opacity-30" />
                <Play className="w-6 h-6 ml-1 fill-burgundy-deep" />
              </span>
              <span className="rounded-full bg-burgundy-deep/75 backdrop-blur-sm border border-gold-antique/35 px-3.5 py-1 text-[10px] uppercase tracking-[0.2em] text-ivory/95">
                Load Reel Preview
              </span>
            </button>

            <p className="absolute bottom-3 left-4 right-4 text-[10px] text-ivory/65 text-center z-10">
              Sample cover visual • Click play to load official Instagram embed or watch directly on Instagram.
            </p>
          </>
        )}
      </div>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-1 justify-between bg-burgundy-deep text-ivory">
        <div>
          <h3 className="text-2xl font-semibold text-ivory leading-snug">
            {reel.title}
          </h3>
          <p className="mt-2.5 text-sm text-ivory/75 leading-relaxed font-light">
            {reel.description}
          </p>
          {embedActive && (
            <p className="mt-3 text-[11px] text-gold-soft/80 bg-maroon/50 border border-gold-antique/25 rounded-sm px-3 py-2 leading-relaxed">
              If your browser or network blocks embedded Instagram Reels, use the button below to watch the original video directly on Instagram.
            </p>
          )}
        </div>

        <div className="mt-5 pt-4 border-t border-gold-antique/20 flex items-center justify-between gap-3">
          <a
            href={reel.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold-antique hover:text-gold-soft transition-colors"
          >
            <Instagram className="w-3.5 h-3.5" />
            Watch on Instagram
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function PerformanceVideos() {
  return (
    <section
      id="performances"
      className="relative py-24 lg:py-32 bg-ivory-warm bg-temple-pattern overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Featured Performance Reels"
          title="Masters in Motion"
          subtitle="Experience the Elegance. Witness the Art. Celebrate the Tradition."
        />

        <p className="mt-4 max-w-2xl mx-auto text-center text-sm sm:text-base text-umber/80 leading-relaxed font-light">
          Discover the beauty of Bharatanatyam through the performances of our masters. Every
          movement carries meaning, every expression tells a story, and every performance
          celebrates our timeless classical heritage.
        </p>

        {/* Three Reel Cards: touch-friendly horizontal scroll on mobile, 3-col grid on desktop */}
        <div className="mt-14 flex lg:grid lg:grid-cols-3 gap-6 lg:gap-8 overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-4 lg:pb-0 -mx-5 px-5 lg:mx-0 lg:px-0 no-scrollbar">
          {academyConfig.performanceReels.map((reel, idx) => (
            <ReelCard key={reel.id} reel={reel} index={idx} />
          ))}
        </div>

        {/* Mobile scroll hint */}
        <p className="lg:hidden text-center text-[11px] uppercase tracking-[0.2em] text-maroon/70 mt-2">
          Swipe to explore all three performances →
        </p>

        {/* Secondary CTA */}
        <div className="mt-12 text-center">
          <a
            href={academyConfig.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full bg-burgundy text-ivory px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] border border-gold-antique/55 hover:bg-maroon hover:border-gold-antique shadow-card transition-all duration-300"
          >
            <Instagram className="w-4 h-4 text-gold-antique" />
            Follow Us for More Performances
            <ExternalLink className="w-3.5 h-3.5 text-gold-antique" />
          </a>
        </div>
      </div>
    </section>
  );
}
