import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Instagram,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { academyConfig, buildWhatsAppUrl } from '../config/academy';
import { CornerFiligree, MandalaWatermark, SectionHeading } from './Ornamental';

const INITIAL_FORM = {
  parentName: '',
  studentName: '',
  studentAge: '',
  mobile: '',
  email: '',
  preferredClass: 'Little Nrithyas',
  contactTime: 'Evening (4:00 PM – 7:00 PM)',
};

export default function DemoRegistration({ preselectedClass }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  useEffect(() => {
    if (preselectedClass) {
      setForm((prev) => ({ ...prev, preferredClass: preselectedClass }));
    }
  }, [preselectedClass]);

  const validate = () => {
    const next = {};
    if (!form.parentName.trim()) {
      next.parentName = 'Please enter parent / guardian name (or your name for adult batches).';
    }
    if (!form.studentName.trim()) {
      next.studentName = 'Please enter the student name.';
    }
    const ageNum = Number(form.studentAge);
    if (!form.studentAge || Number.isNaN(ageNum) || ageNum < 4 || ageNum > 90) {
      next.studentAge = 'Please enter a valid age between 4 and 90.';
    }
    const digits = form.mobile.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      next.mobile = 'Please enter a valid 10-digit mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.preferredClass) {
      next.preferredClass = 'Please choose a preferred class.';
    }
    if (!form.contactTime) {
      next.contactTime = 'Please choose a preferred contact time.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmittedData({ ...form });
  };

  const summaryMessage = submittedData
    ? `Namaskaram! I would like to book a Free Demo Class at ${academyConfig.name}.\n` +
      `Parent/Guardian: ${submittedData.parentName}\n` +
      `Student: ${submittedData.studentName} (Age ${submittedData.studentAge})\n` +
      `Preferred Class: ${submittedData.preferredClass}\n` +
      `Mobile: ${submittedData.mobile}\n` +
      `Email: ${submittedData.email}\n` +
      `Preferred Contact Time: ${submittedData.contactTime}`
    : '';

  const whatsappUrl = submittedData ? buildWhatsAppUrl(summaryMessage) : null;

  return (
    <section
      id="demo"
      className="relative py-24 lg:py-32 bg-royal-temple text-ivory overflow-hidden"
    >
      <MandalaWatermark className="w-[40rem] h-[40rem] text-gold-antique opacity-[0.06] absolute -right-40 -top-28" />
      <MandalaWatermark className="w-80 h-80 text-gold-antique opacity-[0.05] absolute -left-24 bottom-0" />

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8 lg:px-10">
        <SectionHeading
          dark
          eyebrow="Free Demo Class Registration"
          title="Let Your Child Discover the Magic of Bharatanatyam!"
          subtitle="Give your child the opportunity to explore creativity, rhythm, discipline, confidence, and the beauty of Indian classical dance."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="relative mt-12 rounded-sm bg-burgundy-deep/85 backdrop-blur-sm border border-gold-antique/50 p-6 sm:p-10 shadow-2xl"
        >
          <CornerFiligree position="tl" className="absolute top-2.5 left-2.5 w-7 h-7 text-gold-antique/80" />
          <CornerFiligree position="tr" className="absolute top-2.5 right-2.5 w-7 h-7 text-gold-antique/80" />
          <CornerFiligree position="bl" className="absolute bottom-2.5 left-2.5 w-7 h-7 text-gold-antique/80" />
          <CornerFiligree position="br" className="absolute bottom-2.5 right-2.5 w-7 h-7 text-gold-antique/80" />

          {submittedData ? (
            <div className="text-center py-6 max-w-xl mx-auto">
              <div className="w-16 h-16 rounded-full bg-gold-antique/15 border border-gold-antique/60 text-gold-antique flex items-center justify-center mx-auto mb-5">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-3xl font-semibold text-ivory">
                Demo Registration Received (Demo Mode)
              </h3>
              <p className="mt-3 text-sm sm:text-base text-ivory/80 leading-relaxed font-light">
                Thank you, <strong className="text-gold-antique font-medium">{submittedData.parentName}</strong>.
                We have validated your request for{' '}
                <strong className="text-ivory font-medium">{submittedData.studentName}</strong> ({submittedData.preferredClass}).
              </p>

              <div className="mt-5 text-left rounded-sm bg-maroon/50 border border-gold-antique/30 p-4 text-xs sm:text-sm text-ivory/85 space-y-1.5">
                <p>
                  <span className="text-gold-antique/90 font-medium">Notice:</span> No live backend server is connected yet, so this form currently operates in preview/demo mode and does not transmit data externally.
                </p>
                <p>
                  {whatsappUrl
                    ? 'Click the WhatsApp button below to send your registration directly to the academy.'
                    : 'Once the academy adds its official WhatsApp number in src/config/academy.js, a one-click WhatsApp enquiry button will automatically appear here.'}
                </p>
              </div>

              <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-burgundy-deep btn-gold-shimmer shadow-goldGlow"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send Enquiry on WhatsApp
                  </a>
                ) : (
                  <a
                    href={academyConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-burgundy-deep btn-gold-shimmer shadow-goldGlow"
                  >
                    <Instagram className="w-4 h-4" />
                    Message Us on Instagram
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setSubmittedData(null);
                    setForm(INITIAL_FORM);
                  }}
                  className="w-full sm:w-auto rounded-full px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] border border-gold-antique/45 text-ivory hover:border-gold-antique hover:text-gold-antique transition-colors"
                >
                  Submit Another Request
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Parent Name */}
                <div>
                  <label htmlFor="parentName" className="block text-[11px] font-display-serif uppercase tracking-[0.18em] text-gold-antique mb-2">
                    Parent Name *
                  </label>
                  <input
                    id="parentName"
                    type="text"
                    value={form.parentName}
                    onChange={handleChange('parentName')}
                    placeholder="Enter parent or guardian name"
                    className={`w-full rounded-sm bg-burgundy/75 border px-4 py-3 text-sm text-ivory placeholder:text-ivory/40 focus:outline-none focus:ring-1 transition-colors ${
                      errors.parentName
                        ? 'border-rose-400 focus:ring-rose-400'
                        : 'border-gold-antique/35 focus:border-gold-antique focus:ring-gold-antique'
                    }`}
                  />
                  {errors.parentName && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-300">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.parentName}
                    </p>
                  )}
                </div>

                {/* Student Name */}
                <div>
                  <label htmlFor="studentName" className="block text-[11px] font-display-serif uppercase tracking-[0.18em] text-gold-antique mb-2">
                    Student Name *
                  </label>
                  <input
                    id="studentName"
                    type="text"
                    value={form.studentName}
                    onChange={handleChange('studentName')}
                    placeholder="Enter student name"
                    className={`w-full rounded-sm bg-burgundy/75 border px-4 py-3 text-sm text-ivory placeholder:text-ivory/40 focus:outline-none focus:ring-1 transition-colors ${
                      errors.studentName
                        ? 'border-rose-400 focus:ring-rose-400'
                        : 'border-gold-antique/35 focus:border-gold-antique focus:ring-gold-antique'
                    }`}
                  />
                  {errors.studentName && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-300">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.studentName}
                    </p>
                  )}
                </div>

                {/* Student Age */}
                <div>
                  <label htmlFor="studentAge" className="block text-[11px] font-display-serif uppercase tracking-[0.18em] text-gold-antique mb-2">
                    Student Age *
                  </label>
                  <input
                    id="studentAge"
                    type="number"
                    min="4"
                    max="90"
                    value={form.studentAge}
                    onChange={handleChange('studentAge')}
                    placeholder="e.g. 7"
                    className={`w-full rounded-sm bg-burgundy/75 border px-4 py-3 text-sm text-ivory placeholder:text-ivory/40 focus:outline-none focus:ring-1 transition-colors ${
                      errors.studentAge
                        ? 'border-rose-400 focus:ring-rose-400'
                        : 'border-gold-antique/35 focus:border-gold-antique focus:ring-gold-antique'
                    }`}
                  />
                  {errors.studentAge && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-300">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.studentAge}
                    </p>
                  )}
                </div>

                {/* Mobile Number */}
                <div>
                  <label htmlFor="mobile" className="block text-[11px] font-display-serif uppercase tracking-[0.18em] text-gold-antique mb-2">
                    Mobile Number *
                  </label>
                  <input
                    id="mobile"
                    type="tel"
                    value={form.mobile}
                    onChange={handleChange('mobile')}
                    placeholder="10-digit mobile number"
                    className={`w-full rounded-sm bg-burgundy/75 border px-4 py-3 text-sm text-ivory placeholder:text-ivory/40 focus:outline-none focus:ring-1 transition-colors ${
                      errors.mobile
                        ? 'border-rose-400 focus:ring-rose-400'
                        : 'border-gold-antique/35 focus:border-gold-antique focus:ring-gold-antique'
                    }`}
                  />
                  {errors.mobile && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-300">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.mobile}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div className="sm:col-span-2">
                  <label htmlFor="email" className="block text-[11px] font-display-serif uppercase tracking-[0.18em] text-gold-antique mb-2">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange('email')}
                    placeholder="yourname@example.com"
                    className={`w-full rounded-sm bg-burgundy/75 border px-4 py-3 text-sm text-ivory placeholder:text-ivory/40 focus:outline-none focus:ring-1 transition-colors ${
                      errors.email
                        ? 'border-rose-400 focus:ring-rose-400'
                        : 'border-gold-antique/35 focus:border-gold-antique focus:ring-gold-antique'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-300">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Preferred Class */}
                <div>
                  <label htmlFor="preferredClass" className="block text-[11px] font-display-serif uppercase tracking-[0.18em] text-gold-antique mb-2">
                    Preferred Class *
                  </label>
                  <select
                    id="preferredClass"
                    value={form.preferredClass}
                    onChange={handleChange('preferredClass')}
                    className="w-full rounded-sm bg-burgundy/90 border border-gold-antique/35 px-4 py-3 text-sm text-ivory focus:outline-none focus:border-gold-antique focus:ring-1 focus:ring-gold-antique"
                  >
                    {academyConfig.classes.map((c) => (
                      <option key={c.id} value={c.name} className="bg-burgundy-deep text-ivory">
                        {c.name} ({c.ageGroup})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Preferred Contact Time */}
                <div>
                  <label htmlFor="contactTime" className="block text-[11px] font-display-serif uppercase tracking-[0.18em] text-gold-antique mb-2">
                    Preferred Contact Time *
                  </label>
                  <select
                    id="contactTime"
                    value={form.contactTime}
                    onChange={handleChange('contactTime')}
                    className="w-full rounded-sm bg-burgundy/90 border border-gold-antique/35 px-4 py-3 text-sm text-ivory focus:outline-none focus:border-gold-antique focus:ring-1 focus:ring-gold-antique"
                  >
                    <option value="Morning (9:00 AM – 12:00 PM)" className="bg-burgundy-deep text-ivory">
                      Morning (9:00 AM – 12:00 PM)
                    </option>
                    <option value="Afternoon (12:00 PM – 4:00 PM)" className="bg-burgundy-deep text-ivory">
                      Afternoon (12:00 PM – 4:00 PM)
                    </option>
                    <option value="Evening (4:00 PM – 7:00 PM)" className="bg-burgundy-deep text-ivory">
                      Evening (4:00 PM – 7:00 PM)
                    </option>
                  </select>
                </div>
              </div>

              <div className="pt-3 flex flex-col items-center gap-4">
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full px-10 py-4 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.16em] text-burgundy-deep btn-gold-shimmer shadow-goldGlow hover:-translate-y-0.5 transition-all duration-300"
                >
                  <Sparkles className="w-4 h-4" />
                  Reserve Your Free Demo Class
                </button>
                <p className="text-[11px] text-ivory/60 text-center max-w-lg">
                  Preview mode: no backend server is currently connected. Configure your WhatsApp
                  number in <code className="text-gold-soft">src/config/academy.js</code> to enable
                  direct WhatsApp demo bookings.
                </p>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
