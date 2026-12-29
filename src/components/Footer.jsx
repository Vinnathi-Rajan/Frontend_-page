import React from 'react';
import { Facebook, Instagram, MapPin, Youtube } from 'lucide-react';
import { academyConfig } from '../config/academy';
import { AcademyLogoMark, GoldDivider } from './Ornamental';

export default function Footer() {
  return (
    <footer className="relative bg-burgundy-deep text-ivory border-t border-gold-antique/35 overflow-hidden">
      {/* Final Brand Message Banner */}
      <div className="border-b border-gold-antique/20 bg-maroon/40">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-12 text-center">
          <GoldDivider dark className="mb-5" />
          <p className="font-display italic text-xl sm:text-2xl lg:text-[1.7rem] text-ivory/95 leading-relaxed">
            “{academyConfig.finalBrandMessage}”
          </p>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <a href="#home" className="inline-flex items-center gap-3 group">
              <AcademyLogoMark className="w-12 h-12 transition-transform group-hover:scale-105" />
              <div>
                <p className="font-display-serif text-base font-semibold tracking-[0.14em] text-ivory uppercase">
                  Nrithya Sakhiss
                </p>
                <p className="text-[10px] tracking-[0.28em] uppercase text-gold-antique">
                  Academy
                </p>
              </div>
            </a>
            <p className="font-display italic text-lg text-gold-soft">
              “{academyConfig.tagline}”
            </p>
            <p className="text-sm text-ivory/70 leading-relaxed font-light">
              A dedicated Bharatanatyam classical dance academy in {academyConfig.location},
              nurturing heritage, grace, and confident artistic expression.
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="font-display-serif text-xs uppercase tracking-[0.22em] text-gold-antique mb-5">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              {academyConfig.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-ivory/75 hover:text-gold-antique transition-colors inline-flex items-center gap-2"
                  >
                    <span className="text-gold-antique/50 text-[10px]">✦</span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Bharatanatyam Classes */}
          <div>
            <h4 className="font-display-serif text-xs uppercase tracking-[0.22em] text-gold-antique mb-5">
              Bharatanatyam Classes
            </h4>
            <ul className="space-y-2.5 text-sm">
              {academyConfig.classes.map((course) => (
                <li key={course.id}>
                  <a
                    href="#classes"
                    className="text-ivory/75 hover:text-gold-antique transition-colors flex items-center justify-between gap-2 max-w-[240px]"
                  >
                    <span>{course.name}</span>
                    <span className="text-[11px] text-gold-antique/70">{course.ageGroup}</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-6 pt-5 border-t border-gold-antique/15">
              <p className="font-display-serif text-[10px] uppercase tracking-[0.22em] text-gold-antique/85 mb-1.5">
                Founders
              </p>
              <p className="text-sm text-ivory/85">Thamarai Selvi &amp; Geetha Lochini</p>
            </div>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="font-display-serif text-xs uppercase tracking-[0.22em] text-gold-antique mb-5">
              Connect With Us
            </h4>
            <div className="space-y-3 text-sm text-ivory/75">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold-antique shrink-0 mt-0.5" />
                <span>{academyConfig.location}</span>
              </p>
              <p className="text-xs text-ivory/55 leading-relaxed">
                Phone, WhatsApp, and email placeholders are ready to be updated inside{' '}
                <code className="text-gold-soft/80">src/config/academy.js</code>.
              </p>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={academyConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Nrithya Sakhiss Academy on Instagram"
                className="w-10 h-10 rounded-full border border-gold-antique/45 bg-burgundy text-gold-antique hover:bg-gold-antique hover:text-burgundy-deep flex items-center justify-center transition-all duration-300"
              >
                <Instagram className="w-4 h-4" />
              </a>

              {academyConfig.social.facebook ? (
                <a
                  href={academyConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-10 h-10 rounded-full border border-gold-antique/45 bg-burgundy text-gold-antique hover:bg-gold-antique hover:text-burgundy-deep flex items-center justify-center transition-all duration-300"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              ) : (
                <span
                  title="Official Facebook link coming soon"
                  aria-label="Facebook link coming soon"
                  className="w-10 h-10 rounded-full border border-gold-antique/25 bg-burgundy/40 text-ivory/40 flex items-center justify-center cursor-default"
                >
                  <Facebook className="w-4 h-4" />
                </span>
              )}

              {academyConfig.social.youtube ? (
                <a
                  href={academyConfig.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="w-10 h-10 rounded-full border border-gold-antique/45 bg-burgundy text-gold-antique hover:bg-gold-antique hover:text-burgundy-deep flex items-center justify-center transition-all duration-300"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              ) : (
                <span
                  title="Official YouTube link coming soon"
                  aria-label="YouTube link coming soon"
                  className="w-10 h-10 rounded-full border border-gold-antique/25 bg-burgundy/40 text-ivory/40 flex items-center justify-center cursor-default"
                >
                  <Youtube className="w-4 h-4" />
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gold-antique/20 bg-burgundy-deep">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p className="text-xs text-ivory/65">
            © 2026 {academyConfig.name}. All Rights Reserved.
          </p>
          <p className="font-display-serif text-[10px] uppercase tracking-[0.26em] text-gold-antique/90">
            {academyConfig.footerTagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
