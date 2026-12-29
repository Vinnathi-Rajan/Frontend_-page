import React from 'react';

/**
 * Circular ornamental gold Bharatanatyam dancer emblem used in Navbar, Footer, and Founder placeholders.
 */
export function AcademyLogoMark({ className = 'w-11 h-11' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="30" fill="#3A111D" stroke="#D6B56D" strokeWidth="1.5" />
      <circle
        cx="32"
        cy="32"
        r="25.5"
        stroke="#C9A45C"
        strokeWidth="0.75"
        strokeDasharray="2.5 2.5"
      />
      {/* Delicate temple arch petals around ring */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <circle
          key={angle}
          cx={32 + 28 * Math.cos((angle * Math.PI) / 180)}
          cy={32 + 28 * Math.sin((angle * Math.PI) / 180)}
          r="1"
          fill="#E8D5A8"
        />
      ))}
      {/* Graceful Bharatanatyam dancer silhouette */}
      <g fill="#D6B56D">
        {/* Crown / headpiece & jasmine */}
        <path d="M32 10.5l1.6 3.2h-3.2L32 10.5z" />
        {/* Head */}
        <circle cx="32" cy="17.8" r="3.4" />
        {/* Arms in graceful Nataraja/Alarippu curve */}
        <path
          d="M21 20.8c1.9 2.3 5.2 5.4 11 5.4s9.1-3.1 11-5.4c.5-.6 1.5-.3 1.4.5-.3 2.5-3.2 7.2-8.7 8.4v4.7l6.6 6.2c.6.6.7 1.5.2 2.1l-1.5 1.8c-.4.5-1.2.5-1.6 0L34.5 39h-5l-4.9 5.5c-.4.5-1.2.5-1.6 0l-1.5-1.8c-.5-.6-.4-1.5.2-2.1l6.6-6.2v-4.7c-5.5-1.2-8.4-5.9-8.7-8.4-.1-.8.9-1.1 1.4-.5z"
        />
        {/* Fanned pleated silk skirt accent */}
        <path
          d="M26.5 35.8L22 46.8c3.2 1.8 6.5 2.7 10 2.7s6.8-.9 10-2.7l-4.5-11h-11z"
          fill="#C9A45C"
          fillOpacity="0.4"
        />
        {/* Lotus base line */}
        <path
          d="M22.5 51c3.1 1.2 6.3 1.8 9.5 1.8s6.4-.6 9.5-1.8"
          stroke="#E8D5A8"
          strokeWidth="1"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </svg>
  );
}

/**
 * Delicate gold ornamental divider with central lotus diamond motif.
 */
export function GoldDivider({ className = '', dark = false }) {
  const lineColor = dark ? 'from-transparent via-gold-antique/60 to-gold-antique/80' : 'from-transparent via-gold/55 to-gold';
  const lineColorRev = dark ? 'from-gold-antique/80 via-gold-antique/60 to-transparent' : 'from-gold via-gold/55 to-transparent';

  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className={`h-px w-14 sm:w-24 bg-gradient-to-r ${lineColor}`} />
      <svg viewBox="0 0 36 16" className="w-8 h-3.5 text-gold-antique shrink-0" fill="none">
        <path d="M18 1L23 8L18 15L13 8L18 1Z" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="18" cy="8" r="2" fill="currentColor" />
        <circle cx="6" cy="8" r="1.4" fill="currentColor" fillOpacity="0.8" />
        <circle cx="30" cy="8" r="1.4" fill="currentColor" fillOpacity="0.8" />
      </svg>
      <span className={`h-px w-14 sm:w-24 bg-gradient-to-r ${lineColorRev}`} />
    </div>
  );
}

/**
 * Subtle rotating mandala watermark used sparingly as editorial backdrop texture.
 */
export function MandalaWatermark({ className = 'w-96 h-96 opacity-[0.06]' }) {
  const petals = Array.from({ length: 16 }, (_, i) => i * 22.5);
  return (
    <svg
      viewBox="0 0 200 200"
      className={`pointer-events-none select-none ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <circle cx="100" cy="100" r="92" stroke="currentColor" strokeWidth="0.7" />
      <circle cx="100" cy="100" r="78" stroke="currentColor" strokeWidth="0.6" strokeDasharray="3 4" />
      <circle cx="100" cy="100" r="56" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="100" cy="100" r="32" stroke="currentColor" strokeWidth="0.7" />
      {petals.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 100 100)`}>
          <path
            d="M100 8 C108 26, 108 42, 100 56 C92 42, 92 26, 100 8 Z"
            stroke="currentColor"
            strokeWidth="0.6"
          />
          <path
            d="M100 44 C105 56, 105 68, 100 78 C95 68, 95 56, 100 44 Z"
            stroke="currentColor"
            strokeWidth="0.5"
          />
          <circle cx="100" cy="18" r="1.4" fill="currentColor" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Reusable eyebrow + serif heading + subtitle header block.
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  dark = false,
  align = 'center',
  className = '',
}) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';
  return (
    <div className={`max-w-3xl ${alignment} ${className}`}>
      {eyebrow && (
        <p
          className={`font-display-serif text-[11px] sm:text-xs uppercase tracking-[0.28em] mb-3 ${
            dark ? 'text-gold-antique' : 'text-maroon/80'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-3xl sm:text-4xl lg:text-[2.9rem] font-semibold leading-[1.15] tracking-tight ${
          dark ? 'text-ivory' : 'text-burgundy'
        }`}
      >
        {title}
      </h2>
      {align === 'center' ? (
        <GoldDivider className="mt-5 mb-5" dark={dark} />
      ) : (
        <div className="mt-5 mb-5 h-px w-24 bg-gradient-to-r from-gold via-gold-antique to-transparent" />
      )}
      {subtitle && (
        <p
          className={`text-base sm:text-lg leading-relaxed font-light ${
            dark ? 'text-ivory/80' : 'text-umber/80'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

/**
 * Ornamental corner filigree for royal temple-inspired frames.
 */
export function CornerFiligree({ position = 'tl', className = 'w-6 h-6 text-gold-antique/75' }) {
  const rotations = {
    tl: '',
    tr: 'rotate-90',
    br: 'rotate-180',
    bl: '-rotate-90',
  };
  return (
    <svg
      viewBox="0 0 28 28"
      className={`${className} ${rotations[position]} pointer-events-none select-none`}
      fill="none"
      aria-hidden="true"
    >
      <path d="M2 26V4C2 2.9 2.9 2 4 2H26" stroke="currentColor" strokeWidth="1.2" />
      <path d="M6 20V8C6 6.9 6.9 6 8 6H20" stroke="currentColor" strokeWidth="0.7" opacity="0.65" />
      <circle cx="6" cy="6" r="1.6" fill="currentColor" />
    </svg>
  );
}
