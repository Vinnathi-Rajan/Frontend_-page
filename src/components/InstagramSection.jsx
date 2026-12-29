import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Instagram, Play } from 'lucide-react';
import { academyConfig } from '../config/academy';
import { SectionHeading } from './Ornamental';

export default function InstagramSection() {
  return (
    <section className="relative py-24 lg:py-28 bg-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Instagram • @nrithya_sakhiss"
          title="Follow Our Journey of Grace"
          subtitle="Stay connected with our performances, practice sessions, student journeys, celebrations, and beautiful Bharatanatyam moments."
        />

        {/* Instagram Profile Header Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 rounded-sm border border-gold/45 bg-ivory-warm px-6 py-5 shadow-card"
        >
          <div className="flex items-center gap-4">
            <span className="w-12 h-12 rounded-full bg-gradient-to-tr from-maroon via-burgundy to-gold flex items-center justify-center text-ivory shadow-md">
              <Instagram className="w-6 h-6" />
            </span>
            <div className="text-center sm:text-left">
              <p className="font-semibold text-burgundy text-base">
                {academyConfig.social.instagramHandle}
              </p>
              <p className="text-xs text-umber/70">
                Official Profile • {academyConfig.name}
              </p>
            </div>
          </div>

          <a
            href={academyConfig.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-burgundy text-ivory px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-maroon border border-gold-antique/45 transition-all duration-300"
          >
            <Instagram className="w-3.5 h-3.5 text-gold-antique" />
            Follow Us
            <ExternalLink className="w-3.5 h-3.5 text-gold-antique" />
          </a>
        </motion.div>

        {/* Manually Managed 6-Tile Instagram-Inspired Grid */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {academyConfig.instagramGrid.map((tile, idx) => (
            <motion.a
              key={tile.id}
              href={tile.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="group relative aspect-square overflow-hidden rounded-sm border border-gold/35 bg-burgundy-deep shadow-sm hover:border-gold transition-colors"
              aria-label={`Open ${tile.caption} on Instagram`}
            >
              <img
                src={tile.image}
                alt={tile.caption}
                style={{ objectPosition: tile.imagePosition || 'center' }}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              {tile.isReel && (
                <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-burgundy-deep/80 border border-gold-antique/50 text-gold-antique flex items-center justify-center">
                  <Play className="w-3 h-3 fill-gold-antique ml-0.5" />
                </span>
              )}
              <div className="absolute inset-0 bg-burgundy-deep/75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-3 text-center">
                <Instagram className="w-5 h-5 text-gold-antique mb-1.5" />
                <span className="text-[11px] font-medium text-ivory leading-snug">
                  {tile.caption}
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        <p className="mt-5 text-center text-[11px] text-umber/60">
          Curated preview linked directly to our official Instagram profile — click any tile to view posts and Reels on Instagram.
        </p>
      </div>
    </section>
  );
}
