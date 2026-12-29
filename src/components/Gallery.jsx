import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { academyConfig } from '../config/academy';
import { SectionHeading } from './Ornamental';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredItems =
    activeCategory === 'All'
      ? academyConfig.galleryItems
      : academyConfig.galleryItems.filter((item) => item.category === activeCategory);

  const currentItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % filteredItems.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [lightboxIndex, filteredItems.length]);

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setLightboxIndex(null);
  };

  return (
    <section id="gallery" className="relative py-24 lg:py-32 bg-ivory-warm bg-temple-pattern overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Gallery"
          title="Expressions Beyond Words"
          subtitle="A curated glimpse into the grace, silk, rhythm, and heritage of Bharatanatyam."
        />

        {/* Sample Media Disclaimer */}
        <p className="mt-4 text-center text-xs text-maroon/75 max-w-2xl mx-auto">
          Illustrative classical visuals are displayed below as replaceable placeholders until
          authentic academy photographs are uploaded. None are presented as actual founders or students.
        </p>

        {/* Category Filters */}
        <div
          className="mt-9 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
          role="tablist"
          aria-label="Gallery categories"
        >
          {academyConfig.galleryCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(category)}
                className={`rounded-full px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] border transition-all duration-300 ${
                  isActive
                    ? 'bg-burgundy text-gold-antique border-burgundy shadow-card'
                    : 'bg-ivory/90 text-umber/80 border-gold/35 hover:border-maroon/50 hover:text-burgundy'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Masonry Layout */}
        <motion.div layout className="mt-12 masonry-grid">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.figure
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35 }}
                className="masonry-item group relative overflow-hidden rounded-sm border border-gold/40 bg-burgundy-deep shadow-card cursor-pointer"
                onClick={() => setLightboxIndex(idx)}
              >
                <div className={`relative w-full ${item.aspect} overflow-hidden`}>
                  <img
                    src={item.image}
                    alt={`${item.title} (${item.category})`}
                    style={{ objectPosition: item.imagePosition || 'center' }}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-burgundy-deep/90 via-burgundy-deep/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

                  <button
                    type="button"
                    aria-label={`View ${item.title} in lightbox`}
                    className="absolute top-3 right-3 w-9 h-9 rounded-full bg-burgundy-deep/75 border border-gold-antique/50 text-gold-antique flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <Expand className="w-4 h-4" />
                  </button>

                  <figcaption className="absolute bottom-0 inset-x-0 p-4 text-ivory">
                    <span className="inline-block font-display-serif text-[10px] uppercase tracking-[0.2em] text-gold-antique mb-1">
                      {item.category}
                    </span>
                    <h3 className="text-xl font-semibold leading-snug">{item.title}</h3>
                  </figcaption>
                </div>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredItems.length === 0 && (
          <p className="mt-12 text-center text-umber/70">
            No images found in this category yet. Check back soon as new academy photographs are added.
          </p>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {currentItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-burgundy-deep/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={() => setLightboxIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={currentItem.title}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 rounded-full bg-burgundy border border-gold-antique/50 text-ivory hover:text-gold-antique flex items-center justify-center transition-colors z-20"
            >
              <X className="w-5 h-5" />
            </button>

            {filteredItems.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
                  }}
                  aria-label="Previous image"
                  className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-burgundy/85 border border-gold-antique/50 text-ivory hover:text-gold-antique flex items-center justify-center transition-colors z-20"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((prev) => (prev + 1) % filteredItems.length);
                  }}
                  aria-label="Next image"
                  className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-burgundy/85 border border-gold-antique/50 text-ivory hover:text-gold-antique flex items-center justify-center transition-colors z-20"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <motion.div
              key={currentItem.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full flex flex-col items-center"
            >
              <div className="relative max-h-[72vh] w-full flex items-center justify-center overflow-hidden rounded-sm border border-gold-antique/45 bg-burgundy">
                <img
                  src={currentItem.image}
                  alt={currentItem.title}
                  className="max-h-[72vh] w-auto object-contain"
                />
              </div>
              <div className="mt-4 text-center max-w-2xl">
                <p className="font-display-serif text-[10px] uppercase tracking-[0.25em] text-gold-antique">
                  {currentItem.category} • {lightboxIndex + 1} / {filteredItems.length}
                </p>
                <h3 className="text-2xl font-semibold text-ivory mt-1">{currentItem.title}</h3>
                <p className="text-xs sm:text-sm text-ivory/70 mt-1.5">{currentItem.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
