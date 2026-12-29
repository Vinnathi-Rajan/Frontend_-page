import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { academyConfig, buildWhatsAppUrl } from '../config/academy';
import { CornerFiligree, GoldDivider, SectionHeading } from './Ornamental';

export default function Contact() {
  const [form, setForm] = useState({ name: '', contact: '', message: '' });
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const directWhatsAppUrl = buildWhatsAppUrl(
    `Namaskaram! I would like to enquire about Bharatanatyam classes at ${academyConfig.name}.`
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.contact.trim() || !form.message.trim()) {
      setError('Please complete all fields before sending your message.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32 bg-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Contact & Location"
          title="Begin Your Classical Dance Journey With Us"
          subtitle="Connect with Nrithya Sakhiss Academy in Kanchipuram to learn more about classes, demo sessions, and upcoming cultural celebrations."
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left: Academy Info + Map Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="relative p-7 sm:p-8 rounded-sm bg-ivory-warm border border-gold/45 shadow-card">
              <CornerFiligree position="tl" className="absolute top-2 left-2 w-5 h-5 text-gold/75" />
              <CornerFiligree position="tr" className="absolute top-2 right-2 w-5 h-5 text-gold/75" />

              <h3 className="text-3xl font-semibold text-burgundy">
                {academyConfig.name}
              </h3>
              <p className="text-xs font-display-serif uppercase tracking-[0.22em] text-maroon/80 mt-1">
                Founders: Thamarai Selvi &amp; Geetha Lochini
              </p>

              <GoldDivider className="my-5 !justify-start" />

              <ul className="space-y-4 text-sm text-umber/85">
                <li className="flex items-start gap-3.5">
                  <span className="w-9 h-9 rounded-full bg-burgundy text-gold-antique flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="font-semibold text-burgundy text-xs uppercase tracking-[0.14em]">
                      Location
                    </p>
                    <p className="mt-0.5 leading-relaxed">{academyConfig.contact.address}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="w-9 h-9 rounded-full bg-burgundy text-gold-antique flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="font-semibold text-burgundy text-xs uppercase tracking-[0.14em]">
                      Contact &amp; WhatsApp Number
                    </p>
                    <p className="mt-0.5 text-umber/70 italic">
                      {academyConfig.contact.phoneRaw || academyConfig.contact.phoneDisplay}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="w-9 h-9 rounded-full bg-burgundy text-gold-antique flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="font-semibold text-burgundy text-xs uppercase tracking-[0.14em]">
                      Email Address
                    </p>
                    <p className="mt-0.5 text-umber/70 italic">
                      {academyConfig.contact.email || academyConfig.contact.emailDisplay}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="w-9 h-9 rounded-full bg-burgundy text-gold-antique flex items-center justify-center shrink-0">
                    <Instagram className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="font-semibold text-burgundy text-xs uppercase tracking-[0.14em]">
                      Official Instagram
                    </p>
                    <a
                      href={academyConfig.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-flex items-center gap-1.5 text-maroon hover:text-burgundy underline underline-offset-4 decoration-gold/60"
                    >
                      {academyConfig.social.instagramHandle}
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </li>
              </ul>

              <div className="mt-6 flex flex-wrap gap-3">
                {directWhatsAppUrl ? (
                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-burgundy text-ivory px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-maroon transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-gold-antique" />
                    WhatsApp Enquiry
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-full bg-sandalwood/65 border border-gold/40 text-umber/75 px-5 py-2.5 text-[11px] font-medium">
                    <MessageCircle className="w-4 h-4 text-maroon" />
                    WhatsApp activates once number is configured
                  </span>
                )}

                <a
                  href={academyConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-maroon/35 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-burgundy hover:bg-burgundy hover:text-ivory transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                  Visit Instagram
                </a>
              </div>
            </div>

            {/* Google Maps Embed Placeholder */}
            <div className="rounded-sm border border-gold/45 bg-sandalwood/35 overflow-hidden shadow-card">
              {academyConfig.contact.googleMapsEmbedUrl ? (
                <iframe
                  src={academyConfig.contact.googleMapsEmbedUrl}
                  title="Nrithya Sakhiss Academy Location Map"
                  className="w-full h-60 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="p-7 text-center flex flex-col items-center justify-center min-h-[210px] bg-gradient-to-br from-ivory-warm via-sandalwood/45 to-ivory-warm">
                  <span className="w-11 h-11 rounded-full bg-burgundy/10 border border-gold/50 text-burgundy flex items-center justify-center mb-3">
                    <MapPin className="w-5 h-5" />
                  </span>
                  <p className="font-display-serif text-[11px] uppercase tracking-[0.2em] text-maroon">
                    Google Maps Embed Placeholder
                  </p>
                  <p className="text-sm text-umber/75 mt-1.5 max-w-sm">
                    Exact pin &amp; directions for {academyConfig.location} will appear once the
                    full street address is confirmed.
                  </p>
                  <a
                    href={academyConfig.contact.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-burgundy hover:text-maroon underline underline-offset-4 decoration-gold"
                  >
                    Open Kanchipuram on Google Maps
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right: General Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6"
          >
            <div className="relative h-full p-7 sm:p-9 rounded-sm bg-royal-temple text-ivory border border-gold-antique/45 shadow-temple flex flex-col justify-center">
              <CornerFiligree position="tl" className="absolute top-2.5 left-2.5 w-6 h-6 text-gold-antique/75" />
              <CornerFiligree position="br" className="absolute bottom-2.5 right-2.5 w-6 h-6 text-gold-antique/75" />

              <p className="font-display-serif text-[11px] uppercase tracking-[0.24em] text-gold-antique">
                Send an Enquiry
              </p>
              <h3 className="text-3xl font-semibold text-ivory mt-2">
                We Would Love to Hear From You
              </h3>
              <p className="text-sm text-ivory/75 mt-2 font-light leading-relaxed">
                Have a question about classes for children or adults, workshops, or cultural
                performances? Leave a note below.
              </p>

              {sent ? (
                <div className="mt-8 rounded-sm bg-burgundy-deep/70 border border-gold-antique/40 p-6 text-center">
                  <CheckCircle2 className="w-10 h-10 text-gold-antique mx-auto mb-3" />
                  <h4 className="text-2xl font-semibold text-ivory">Message Validated (Demo Mode)</h4>
                  <p className="text-sm text-ivory/75 mt-2 leading-relaxed">
                    Thank you, {form.name}. Connect a form backend or WhatsApp number in{' '}
                    <code className="text-gold-soft">src/config/academy.js</code> to deliver messages live.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setForm({ name: '', contact: '', message: '' });
                    }}
                    className="mt-5 rounded-full border border-gold-antique/50 px-6 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold-antique hover:bg-gold-antique/15 transition-colors"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                  <div>
                    <label htmlFor="contactName" className="block text-[11px] font-display-serif uppercase tracking-[0.18em] text-gold-antique mb-1.5">
                      Your Name
                    </label>
                    <input
                      id="contactName"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                      placeholder="Full name"
                      className="w-full rounded-sm bg-burgundy-deep/75 border border-gold-antique/35 px-4 py-3 text-sm text-ivory placeholder:text-ivory/40 focus:outline-none focus:border-gold-antique"
                    />
                  </div>

                  <div>
                    <label htmlFor="contactInfo" className="block text-[11px] font-display-serif uppercase tracking-[0.18em] text-gold-antique mb-1.5">
                      Mobile Number or Email
                    </label>
                    <input
                      id="contactInfo"
                      type="text"
                      value={form.contact}
                      onChange={(e) => setForm((p) => ({ ...p, contact: e.target.value }))}
                      placeholder="How may we reach you?"
                      className="w-full rounded-sm bg-burgundy-deep/75 border border-gold-antique/35 px-4 py-3 text-sm text-ivory placeholder:text-ivory/40 focus:outline-none focus:border-gold-antique"
                    />
                  </div>

                  <div>
                    <label htmlFor="contactMessage" className="block text-[11px] font-display-serif uppercase tracking-[0.18em] text-gold-antique mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="contactMessage"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                      placeholder="Tell us about your interest in Bharatanatyam classes or events..."
                      className="w-full rounded-sm bg-burgundy-deep/75 border border-gold-antique/35 px-4 py-3 text-sm text-ivory placeholder:text-ivory/40 focus:outline-none focus:border-gold-antique resize-none"
                    />
                  </div>

                  {error && <p className="text-xs text-rose-300">{error}</p>}

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-burgundy-deep btn-gold-shimmer shadow-goldGlow hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <Send className="w-4 h-4" />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
