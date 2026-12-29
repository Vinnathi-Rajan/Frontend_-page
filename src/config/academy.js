/**
 * Centralized Academy Configuration
 * Update contact details, founder bios, authentic photographs, and event dates here.
 * No qualifications, awards, schedules, fees, phone numbers, or addresses have been invented.
 */

import heroTempleDancer from '../assets/images/hero-temple-dancer.jpg';
import classLittleNrithyas from '../assets/images/class-little-nrithyas.jpg';
import classJuniorDancers from '../assets/images/class-junior-dancers.jpg';
import reel02Grace from '../assets/images/reel-02-grace.jpg';
import gallerySilkJewellery from '../assets/images/gallery-silk-jewellery.jpg';
import eventTempleFestival from '../assets/images/event-temple-festival.jpg';

export const academyConfig = {
  name: 'Nrithya Sakhiss Academy',
  shortName: 'Nrithya Sakhiss',
  danceStyle: 'Bharatanatyam',
  location: 'Kanchipuram, Tamil Nadu, India',
  city: 'Kanchipuram',
  state: 'Tamil Nadu',
  country: 'India',
  tagline: 'Where Tradition Becomes Expression',
  supportingTagline: 'Preserving Heritage. Nurturing Grace. Inspiring Generations.',
  heroSupportingTagline: 'Rooted in Tradition. Inspired by Grace.',
  footerTagline: 'Preserving Heritage. Nurturing Grace.',
  finalBrandMessage:
    'At Nrithya Sakhiss Academy, Every Step Carries Tradition, Every Expression Tells a Story, and Every Dancer Becomes Part of a Beautiful Legacy.',

  social: {
    instagram: 'https://www.instagram.com/nrithya_sakhiss/',
    instagramHandle: '@nrithya_sakhiss',
    facebook: '', // Add official Facebook URL when available
    youtube: '', // Add official YouTube URL when available
  },

  /**
   * Editable Contact Placeholders
   * Leave empty until official academy details are confirmed.
   * When whatsappNumber is set (e.g. '919876543210' with country code, digits only),
   * WhatsApp buttons and registration hand-offs automatically activate.
   */
  contact: {
    phoneDisplay: 'To be added — update in src/config/academy.js',
    phoneRaw: '',
    whatsappNumber: '', // e.g. '919876543210' (country code + digits, no + or spaces)
    email: '', // e.g. 'hello@nrithyasakhiss.com'
    emailDisplay: 'To be added — update in src/config/academy.js',
    address: 'Complete Academy Address (to be updated), Kanchipuram, Tamil Nadu, India',
    googleMapsEmbedUrl: '', // Paste Google Maps iframe embed URL once address is confirmed
    googleMapsDirectionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Kanchipuram,+Tamil+Nadu,+India',
    officeHoursNote: 'Batch timings and visiting hours shared directly upon enquiry.',
  },

  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Our Founders', href: '#founders' },
    { label: 'Classes', href: '#classes' },
    { label: 'Performances', href: '#performances' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Events', href: '#events' },
    { label: 'Contact', href: '#contact' },
  ],

  media: {
    hero: heroTempleDancer,
    about: gallerySilkJewellery,
    aboutAccent: reel02Grace,
    eventFestival: eventTempleFestival,
  },

  founders: [
    {
      id: 'thamarai-selvi',
      name: 'Thamarai Selvi',
      designation: 'Co-Founder & Dance Master',
      portrait: '', // Replace with authentic portrait import once supplied
      bioPlaceholder:
        'Authentic biography placeholder: add Thamarai Selvi’s Bharatanatyam lineage, training background, and artistic journey here once confirmed.',
      philosophyPlaceholder:
        'Teaching philosophy placeholder: share Thamarai Selvi’s personal reflections on nurturing classical dancers with grace, devotion, and discipline.',
      monogram: 'TS',
    },
    {
      id: 'Geetha Lochini',
      name: 'Geetha Lochini',
      designation: 'Co-Founder & Dance Master',
      portrait: '', // Replace with authentic portrait import once supplied
      bioPlaceholder:
        'Authentic biography placeholder: add Geetha Lochini’s Bharatanatyam lineage, training background, and artistic journey here once confirmed.',
      philosophyPlaceholder:
        'Teaching philosophy placeholder: share Geetha Lochini’s personal reflections on guiding students through expression, rhythm, and heritage.',
      monogram: 'G',
    },
  ],

  foundersQuote:
    'Classical dance is not simply learned through movements; it is experienced through dedication, expression, and the love of tradition.',
  foundersSharedMessage:
    'Our vision is to nurture every learner with the beauty of Bharatanatyam, encouraging confidence, discipline, creativity, and respect for our cultural heritage.',

  values: [
    {
      title: 'Tradition & Heritage',
      description:
        'Grounded in the timeless classical grammar, rhythm, and cultural spirit cherished across Kanchipuram and South India.',
    },
    {
      title: 'Discipline & Confidence',
      description:
        'Thoughtful, structured practice that nurtures poise, focus, inner strength, and graceful stage presence.',
    },
    {
      title: 'Creativity & Expression',
      description:
        'Encouraging learners to connect deeply with storytelling, abhinaya, mudras, and soulful musicality.',
    },
  ],

  /**
   * Authentic Instagram Reels supplied by Nrithya Sakhiss Academy
   * Exact URLs preserved verbatim.
   */
  performanceReels: [
    {
      id: 'reel-01',
      shortcode: 'Dg_diznJsbZ',
      url: 'https://www.instagram.com/reel/Dg_diznJsbZ/',
      embedUrl: 'https://www.instagram.com/reel/Dg_diznJsbZ/embed/',
      title: 'Classical Expressions – Performance 01',
      label: 'Performance 01',
      description:
        'An evocative glimpse into traditional Bharatanatyam expression, rhythm, and classical poise by our masters.',
      thumbnail: heroTempleDancer,
      thumbPosition: '76% 24%',
    },
    {
      id: 'reel-02',
      shortcode: 'Dgu0LHJy5OL',
      url: 'https://www.instagram.com/reel/Dgu0LHJy5OL/',
      embedUrl: 'https://www.instagram.com/reel/Dgu0LHJy5OL/embed/',
      title: 'Grace in Motion – Performance 02',
      label: 'Performance 02',
      description:
        'Flowing adavus, measured footwork, and timeless grace brought to life in classical silk and devotion.',
      thumbnail: reel02Grace,
      thumbPosition: '50% 25%',
    },
    {
      id: 'reel-03',
      shortcode: 'DgpiA6Hyj9b',
      url: 'https://www.instagram.com/reel/DgpiA6Hyj9b/',
      embedUrl: 'https://www.instagram.com/reel/DgpiA6Hyj9b/embed/',
      title: 'The Beauty of Bharatanatyam – Performance 03',
      label: 'Performance 03',
      description:
        'Celebrating South Indian heritage through sculptural posture, hand gestures, and heartfelt storytelling.',
      thumbnail: eventTempleFestival,
      thumbPosition: '50% 42%',
    },
  ],

  classes: [
    {
      id: 'little-nrithyas',
      name: 'Little Nrithyas',
      ageGroup: '5–8 years',
      badge: 'Foundation & Joy',
      description:
        'Introduce little ones to the magical world of classical dance through fun movements, rhythm, expressions, and foundational dance steps.',
      highlights: [
        'Joyful rhythmic awareness & basic tala',
        'Gentle posture & warm-up foundations',
        'Playful storytelling & hand mudras',
      ],
      image: classLittleNrithyas,
      imagePosition: '50% 28%',
      imageNote: 'Sample classical visual — replace with academy class photograph.',
    },
    {
      id: 'junior-dancers',
      name: 'Junior Dancers',
      ageGroup: '9–15 years',
      badge: 'Core Technique',
      description:
        'Build a strong foundation in Bharatanatyam through adavus, mudras, rhythm, expressions, and traditional techniques.',
      highlights: [
        'Structured adavu families & araimandi stance',
        'Traditional mudras & rhythmic clarity',
        'Expressive fundamentals & grace',
      ],
      image: classJuniorDancers,
      imagePosition: '50% 28%',
      imageNote: 'Sample classical visual — replace with academy class photograph.',
    },
    {
      id: 'advanced-bharatanatyam',
      name: 'Advanced Bharatanatyam',
      ageGroup: '16+ years',
      badge: 'Mastery & Stagecraft',
      description:
        'Develop advanced dance techniques, expressive storytelling, choreography, and stage performance skills.',
      highlights: [
        'Intricate rhythmic patterns & choreography',
        'Refined abhinaya & classical repertoire',
        'Stage readiness & artistic depth',
      ],
      image: heroTempleDancer,
      imagePosition: '76% 26%',
      imageNote: 'Sample classical visual — replace with academy stage photograph.',
    },
    {
      id: 'adult-beginners',
      name: 'Adult Beginners',
      ageGroup: '18+ years',
      badge: 'Welcoming Start',
      description:
        'Discover your passion for classical dance and begin learning Bharatanatyam in a welcoming and supportive environment.',
      highlights: [
        'Patient step-by-step foundational guidance',
        'Mindful movement, grace & cultural connection',
        'Warm community of fellow learners',
      ],
      image: gallerySilkJewellery,
      imagePosition: '50% 58%',
      imageNote: 'Sample heritage visual — replace with academy adult class photograph.',
    },
  ],

  whyChooseUs: [
    {
      title: 'Traditional Bharatanatyam Training',
      description:
        'Rooted in authentic classical pedagogy honoring the grace, discipline, and lineage of South Indian dance.',
      iconName: 'Flower2',
    },
    {
      title: 'Dedicated Learning Environment',
      description:
        'A calm, culturally inspiring space where students can focus deeply and flourish at every step.',
      iconName: 'Landmark',
    },
    {
      title: 'Individual Student Attention',
      description:
        'Thoughtful personal guidance to help every dancer refine posture, mudras, rhythm, and confidence.',
      iconName: 'Sparkles',
    },
    {
      title: 'Cultural & Artistic Development',
      description:
        'Nurturing appreciation for classical music, storytelling, traditional attire, and heritage values.',
      iconName: 'BookOpen',
    },
    {
      title: 'Stage Performance Opportunities',
      description:
        'Encouraging students to share their learning gracefully through cultural showcases and celebrations.',
      iconName: 'Theater',
    },
    {
      title: 'Confidence Through Classical Dance',
      description:
        'Empowering children and adults alike with poise, self-assurance, and expressive joy on and off stage.',
      iconName: 'Crown',
    },
  ],

  galleryCategories: [
    'All',
    'Our Masters',
    'Dance Practice',
    'Little Dancers',
    'Traditional Costumes',
    'Mudras & Expressions',
    'Stage Performances',
    'Cultural Celebrations',
  ],

  /**
   * Gallery uses clearly labelled sample visuals until authentic academy photos are provided.
   * No image is represented as an actual founder or academy student.
   */
  galleryItems: [
    {
      id: 'gal-1',
      title: 'Temple Mandapam Stance',
      category: 'Stage Performances',
      image: heroTempleDancer,
      imagePosition: '70% 28%',
      aspect: 'aspect-[16/10]',
      caption: 'Sample classical visual — replace with an authentic academy stage photograph.',
    },
    {
      id: 'gal-2',
      title: 'Kanchipuram Silk & Temple Jewellery',
      category: 'Traditional Costumes',
      image: gallerySilkJewellery,
      imagePosition: '50% 45%',
      aspect: 'aspect-[3/4]',
      caption: 'Sample heritage visual — traditional Kanchipuram zari silk, kemp jewellery, and salangai.',
    },
    {
      id: 'gal-3',
      title: 'First Steps in Classical Rhythm',
      category: 'Little Dancers',
      image: classLittleNrithyas,
      imagePosition: '50% 25%',
      aspect: 'aspect-[4/3]',
      caption: 'Sample classical visual — replace with authentic Little Nrithyas moments.',
    },
    {
      id: 'gal-4',
      title: 'Poise & Abhinaya Study',
      category: 'Mudras & Expressions',
      image: reel02Grace,
      imagePosition: '50% 22%',
      aspect: 'aspect-[3/4]',
      caption: 'Sample classical visual — replace with authentic mudra and expression photographs.',
    },
    {
      id: 'gal-5',
      title: 'Synchronized Adavu Practice',
      category: 'Dance Practice',
      image: classJuniorDancers,
      imagePosition: '50% 25%',
      aspect: 'aspect-[4/3]',
      caption: 'Sample classical visual — replace with authentic practice session photographs.',
    },
    {
      id: 'gal-6',
      title: 'Evening Temple Festival',
      category: 'Cultural Celebrations',
      image: eventTempleFestival,
      imagePosition: '50% 40%',
      aspect: 'aspect-[16/10]',
      caption: 'Sample festival visual — inspired by Kanchipuram’s sacred temple courtyard performances.',
    },
    {
      id: 'gal-7',
      title: 'Classical Heritage Archive',
      category: 'Our Masters',
      image: reel02Grace,
      imagePosition: '50% 55%',
      aspect: 'aspect-[4/5]',
      caption: 'Sample visual — view authentic performances by our masters on Instagram.',
    },
    {
      id: 'gal-8',
      title: 'Brass Salangai & Woven Cord',
      category: 'Traditional Costumes',
      image: gallerySilkJewellery,
      imagePosition: '28% 92%',
      aspect: 'aspect-[4/3]',
      caption: 'Sample heritage detail — the iconic rhythm bells of Bharatanatyam.',
    },
    {
      id: 'gal-9',
      title: 'Devotional Stage Presence',
      category: 'Our Masters',
      image: heroTempleDancer,
      imagePosition: '76% 22%',
      aspect: 'aspect-[4/5]',
      caption: 'Sample classical visual — visit the Masters in Motion section for official Reels.',
    },
  ],

  /**
   * Editable Testimonial Placeholders
   * Publish genuine parent, student, and adult learner feedback once received.
   */
  testimonials: [
    {
      id: 'test-parent',
      roleLabel: 'Parent Feedback',
      quote:
        'Reserved for an authentic parent testimonial sharing how Bharatanatyam has nurtured their child’s joy, rhythm, discipline, and confidence at Nrithya Sakhiss Academy.',
      authorPlaceholder: 'Parent Name — Pending Submission',
      category: 'Parent of Little Nrithyas Student',
    },
    {
      id: 'test-student',
      roleLabel: 'Student Experience',
      quote:
        'Reserved for a genuine student voice celebrating classical adavus, expressive storytelling, and cherished memories from classes and cultural showcases.',
      authorPlaceholder: 'Student Name — Pending Submission',
      category: 'Junior / Advanced Learner',
    },
    {
      id: 'test-adult',
      roleLabel: 'Adult Learner',
      quote:
        'Reserved for an authentic reflection from an adult learner discovering or returning to the timeless beauty of Bharatanatyam in a welcoming space.',
      authorPlaceholder: 'Learner Name — Pending Submission',
      category: 'Adult Beginners Batch',
    },
  ],

  events: [
    {
      id: 'annual-day',
      title: 'Annual Day Celebrations',
      dateLabel: 'Date to be announced',
      description:
        'A joyful gathering celebrating student progress, traditional repertoire, and the collective spirit of our academy family.',
      image: classLittleNrithyas,
      imagePosition: '50% 28%',
    },
    {
      id: 'temple-performances',
      title: 'Temple Cultural Performances',
      dateLabel: 'Date to be announced',
      description:
        'Offering classical dance amidst sacred South Indian temple heritage, honoring the devotion and roots of Bharatanatyam.',
      image: eventTempleFestival,
      imagePosition: '50% 45%',
    },
    {
      id: 'arangetram',
      title: 'Arangetram',
      dateLabel: 'Upcoming milestone — TBD',
      description:
        'Marking the cherished solo stage debut of dedicated learners after years of devoted classical training.',
      image: heroTempleDancer,
      imagePosition: '76% 24%',
    },
    {
      id: 'dance-workshops',
      title: 'Dance Workshops',
      dateLabel: 'Schedule to be announced',
      description:
        'Focused learning sessions exploring mudras, abhinaya, rhythmic nuances, and classical dance heritage.',
      image: gallerySilkJewellery,
      imagePosition: '50% 35%',
    },
    {
      id: 'cultural-festivals',
      title: 'Cultural Festivals',
      dateLabel: 'Date to be announced',
      description:
        'Participating in seasonal South Indian celebrations that bring classical arts and community together.',
      image: reel02Grace,
      imagePosition: '50% 25%',
    },
    {
      id: 'student-stage-performances',
      title: 'Student Stage Performances',
      dateLabel: 'Date to be announced',
      description:
        'Opportunities for young and adult learners to experience the poise, grace, and joy of performing before an audience.',
      image: classJuniorDancers,
      imagePosition: '50% 28%',
    },
  ],

  instagramGrid: [
    {
      id: 'ig-1',
      image: heroTempleDancer,
      imagePosition: '76% 25%',
      caption: 'Classical Expressions – Performance 01',
      url: 'https://www.instagram.com/reel/Dg_diznJsbZ/',
      isReel: true,
    },
    {
      id: 'ig-2',
      image: reel02Grace,
      imagePosition: '50% 25%',
      caption: 'Grace in Motion – Performance 02',
      url: 'https://www.instagram.com/reel/Dgu0LHJy5OL/',
      isReel: true,
    },
    {
      id: 'ig-3',
      image: eventTempleFestival,
      imagePosition: '50% 42%',
      caption: 'The Beauty of Bharatanatyam – Performance 03',
      url: 'https://www.instagram.com/reel/DgpiA6Hyj9b/',
      isReel: true,
    },
    {
      id: 'ig-4',
      image: gallerySilkJewellery,
      imagePosition: '50% 45%',
      caption: 'Kanchipuram Silk & Temple Heritage',
      url: 'https://www.instagram.com/nrithya_sakhiss/',
      isReel: false,
    },
    {
      id: 'ig-5',
      image: classLittleNrithyas,
      imagePosition: '50% 25%',
      caption: 'Follow @nrithya_sakhiss for Moments',
      url: 'https://www.instagram.com/nrithya_sakhiss/',
      isReel: false,
    },
    {
      id: 'ig-6',
      image: classJuniorDancers,
      imagePosition: '50% 25%',
      caption: 'Tradition, Rhythm & Grace',
      url: 'https://www.instagram.com/nrithya_sakhiss/',
      isReel: false,
    },
  ],

  faqs: [
    {
      question: 'At what age can children start Bharatanatyam?',
      answer:
        'Our Little Nrithyas program welcomes children from 5 to 8 years old, introducing rhythm, basic movements, and joy for classical dance in an age-appropriate way. We also offer Junior Dancers (9–15 years), Advanced Bharatanatyam (16+ years), and Adult Beginners (18+ years).',
    },
    {
      question: 'Does my child need previous dance experience?',
      answer:
        'Not at all. Beginners are warmly welcomed. Every learner starts with foundational posture, gentle rhythmic awareness, and essential steps taught patiently so confidence grows from the very first class.',
    },
    {
      question: 'What should students wear?',
      answer:
        'Comfortable traditional attire suited for classical movement—such as a cotton practice saree for older learners and adults, or a simple salwar/pavadai with a dupatta tied neatly at the waist for younger students. Specific academy guidance is shared upon enrollment.',
    },
    {
      question: 'How many days per week are classes conducted?',
      answer:
        'Class schedules and weekly session frequencies vary by batch and level. Please submit the Free Demo Class Registration form or contact us directly to receive current batch schedule details from the academy.',
    },
    {
      question: 'Are beginner and advanced batches available?',
      answer:
        'Yes. We structure learning across four welcoming pathways: Little Nrithyas (5–8 years), Junior Dancers (9–15 years), Advanced Bharatanatyam (16+ years), and Adult Beginners (18+ years).',
    },
    {
      question: 'Are there stage performance opportunities?',
      answer:
        'Yes, building poise and stage confidence is an integral part of classical dance growth. Opportunities include annual day celebrations, temple cultural performances, cultural festivals, and student showcases.',
    },
    {
      question: 'Can adults join Bharatanatyam classes?',
      answer:
        'Warmly yes! Our Adult Beginners batch (18+ years) is specially designed for adults taking their first steps into Bharatanatyam or returning to classical dance in a supportive environment.',
    },
    {
      question: 'How can I book a demo class?',
      answer:
        'Simply fill out the Free Demo Class Registration form on this website with your preferred class and contact time. The academy team will follow up once details are submitted to arrange your demo session.',
    },
    {
      question: 'Where is Nrithya Sakhiss Academy located?',
      answer:
        'Nrithya Sakhiss Academy is located in Kanchipuram, Tamil Nadu, India. The complete street address and directions link will be published here once confirmed; you may also request exact directions when booking your demo class.',
    },
  ],
};

/**
 * Construct a prefilled WhatsApp URL when a valid WhatsApp number is configured.
 */
export function buildWhatsAppUrl(message) {
  const digits = (academyConfig.contact.whatsappNumber || '').replace(/\D/g, '');
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
