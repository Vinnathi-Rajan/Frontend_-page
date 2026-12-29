import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CalendarDays, X } from 'lucide-react';
import { academyConfig } from '../config/academy';
import { CornerFiligree, GoldDivider, SectionHeading } from './Ornamental';

export default function Events() {
  const [selectedEvent, setSelectedEvent] = useState(null);

  return (
    <section
      id="events"
      className="relative py-24 lg:py-32 bg-ivory-warm bg-temple-pattern overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Events & Cultural Celebrations"
          title="Celebrating the Spirit of Classical Dance"
          subtitle="Honoring devotion, milestones, and community through performances, workshops, and temple celebrations."
        />

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {academyConfig.events.map((event, idx) => (
            <motion.article
              key={event.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.06 }}
              className="group flex flex-col bg-ivory border border-gold/35 rounded-sm overflow-hidden shadow-card hover:border-gold/80 hover:shadow-temple transition-all duration-300"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-burgundy-deep">
                <img
                  src={event.image}
                  alt={event.title}
                  style={{ objectPosition: event.imagePosition || 'center' }}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-burgundy-deep/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 inline-flex items-center gap-1.5 rounded-full bg-burgundy-deep/85 border border-gold-antique/45 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-gold-antique">
                  <CalendarDays className="w-3 h-3" />
                  {event.dateLabel}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="text-2xl font-semibold text-burgundy leading-snug">
                    {event.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-umber/80 leading-relaxed font-light">
                    {event.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedEvent(event)}
                  className="mt-5 pt-4 border-t border-gold/25 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-burgundy hover:text-maroon transition-colors group/btn text-left"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 text-gold transition-transform group-hover/btn:translate-x-1" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Event Details Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedEvent(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-burgundy-deep/80 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full bg-ivory rounded-sm overflow-hidden border border-gold/60 shadow-2xl"
            >
              <CornerFiligree position="tl" className="absolute top-2 left-2 w-5 h-5 text-gold z-20" />
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                aria-label="Close event details"
                className="absolute top-3 right-3 z-30 w-9 h-9 rounded-full bg-burgundy-deep/80 text-ivory hover:text-gold-antique flex items-center justify-center border border-gold-antique/40"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative h-52 bg-burgundy-deep overflow-hidden">
                <img
                  src={selectedEvent.image}
                  alt={selectedEvent.title}
                  style={{ objectPosition: selectedEvent.imagePosition || 'center' }}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-burgundy-deep/90 to-transparent" />
                <div className="absolute bottom-4 left-6 right-6">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-display-serif uppercase tracking-[0.2em] text-gold-antique mb-1">
                    <CalendarDays className="w-3 h-3" />
                    {selectedEvent.dateLabel}
                  </span>
                  <h3 className="text-3xl font-semibold text-ivory">{selectedEvent.title}</h3>
                </div>
              </div>

              <div className="p-6">
                <p className="text-umber/85 leading-relaxed">{selectedEvent.description}</p>
                <GoldDivider className="my-5" />
                <p className="text-xs text-umber/65 leading-relaxed bg-sandalwood/40 border border-gold/25 rounded-sm px-4 py-3">
                  Official dates, venues, and participation details will be announced by Nrithya
                  Sakhiss Academy. Follow us on Instagram or submit an enquiry for upcoming updates.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <a
                    href="#contact"
                    onClick={() => setSelectedEvent(null)}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-burgundy text-ivory px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-maroon transition-colors"
                  >
                    Enquire About Events
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedEvent(null)}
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
