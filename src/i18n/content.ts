// All site copy lives here, keyed by locale. Add a language by adding a key.
// TODO: replace placeholder store URLs, social links and legal hrefs with the real ones.

export type Locale = 'de' | 'en'

export const STORE_LINKS = {
  // TODO: swap in the real store listings.
  apple: 'https://apps.apple.com/app/easy-memory-item',
  google: 'https://play.google.com/store/apps/details?id=com.easymemoryitem',
}

export const SOCIAL_LINKS = {
  facebook: 'https://www.facebook.com/easymemoryitem',
  instagram: 'https://www.instagram.com/easymemoryitem',
  youtube: 'https://www.youtube.com/@easymemoryitem',
  linkedin: 'https://www.linkedin.com/company/easymemoryitem',
}

export const CONTACT_EMAIL = 'info@easymemoryitem.com'

interface NavItem {
  id: string
  label: string
}

interface Feature {
  icon: string // lucide icon name, resolved in the component
  title: string
  text: string
}

interface Aircraft {
  flag: string
  category: string
  name: string
  note: string
}

interface Testimonial {
  quote: string
  name: string
  role: string
  company: string
}

interface Stat {
  value: string
  label: string
}

export interface Content {
  nav: NavItem[]
  cta: {
    download: string
    getStarted: string
    learnMore: string
    contactUs: string
  }
  hero: {
    eyebrow: string
    title: string
    titleAccent: string
    subtitle: string
    bullets: string[]
    ratingNote: string
  }
  trust: {
    label: string
  }
  features: {
    eyebrow: string
    title: string
    subtitle: string
    items: Feature[]
  }
  formula: {
    eyebrow: string
    title: string
    subtitle: string
    stats: Stat[]
  }
  aircraft: {
    eyebrow: string
    title: string
    subtitle: string
    items: Aircraft[]
    footnote: string
  }
  testimonials: {
    eyebrow: string
    title: string
    items: Testimonial[]
  }
  business: {
    eyebrow: string
    title: string
    text: string
    bullets: string[]
    cta: string
  }
  pricing: {
    eyebrow: string
    title: string
    subtitle: string
    free: {
      badge: string
      name: string
      price: string
      period: string
      features: string[]
      cta: string
    }
    premium: {
      badge: string
      name: string
      price: string
      period: string
      features: string[]
      cta: string
    }
    note: string
  }
  newsletter: {
    title: string
    text: string
    placeholder: string
    button: string
    disclaimer: string
    success: string
  }
  downloadCta: {
    title: string
    text: string
  }
  footer: {
    tagline: string
    columns: { title: string; links: { label: string; href: string }[] }[]
    legal: { label: string; href: string }[]
    rights: string
  }
}

const de: Content = {
  nav: [
    { id: 'features', label: 'Funktionen' },
    { id: 'training', label: 'Training' },
    { id: 'aircraft', label: 'Flugzeuge' },
    { id: 'testimonials', label: 'Stimmen' },
    { id: 'pricing', label: 'Preise' },
    { id: 'contact', label: 'Kontakt' },
  ],
  cta: {
    download: 'App laden',
    getStarted: 'Kostenlos starten',
    learnMore: 'Mehr erfahren',
    contactUs: 'Kontakt aufnehmen',
  },
  hero: {
    eyebrow: 'Pilotentraining für Memory Items',
    title: 'Minimaler Aufwand.',
    titleAccent: 'Maximale Sicherheit.',
    subtitle:
      'Beherrsche die Memory Items und Limitations deines Flugzeugs — mit strukturiertem Training in unter 20 Minuten im Monat. Digital, offline verfügbar und direkt in der Luftfahrt entstanden.',
    bullets: [
      'Weniger als 20 Minuten pro Monat',
      'Auch offline verfügbar',
      'Für Segelflug, Motorflug und Jets',
    ],
    ratingNote: 'Von Piloten weltweit im Einsatz',
  },
  trust: {
    label: 'Piloten dieser Airlines trainieren mit Easy Memory Item',
  },
  features: {
    eyebrow: 'Was die App kann',
    title: 'Alles, um deine Emergency-Procedures sitzen zu lassen',
    subtitle:
      'Easy Memory Item verbindet digitales Lernen mit praxisnahem Testen — für sicheres Wissen, das im entscheidenden Moment abrufbar ist.',
    items: [
      {
        icon: 'CalendarClock',
        title: 'Kontinuierliches Training',
        text: 'Geplante Übungen halten dein Wissen frisch — in weniger als 20 Minuten pro Monat.',
      },
      {
        icon: 'ListChecks',
        title: 'Mehrere Lernmethoden',
        text: 'Quizze, das Ordnen von Checklisten und interaktive Übungen sorgen für Abwechslung.',
      },
      {
        icon: 'BookOpenText',
        title: 'Aufbereitete Materialien',
        text: 'Visuelle Darstellungen der Memory Items mit ausführlichen Erklärungen.',
      },
      {
        icon: 'PenLine',
        title: 'Persönliche Notizen',
        text: 'Ergänze eigene digitale Anmerkungen direkt bei jedem Memory Item.',
      },
      {
        icon: 'WifiOff',
        title: 'Offline verfügbar',
        text: 'Trainiere jederzeit — auch ohne Internetverbindung im Cockpit oder unterwegs.',
      },
      {
        icon: 'TrendingUp',
        title: 'Fortschritt im Blick',
        text: 'Persönliche Statistiken zeigen, wie sich deine Fitness Schritt für Schritt verbessert.',
      },
    ],
  },
  formula: {
    eyebrow: 'Die Trainingsformel',
    title: 'Perfekt vorbereitet in unter 30 Minuten im Monat',
    subtitle:
      'Kurze, regelmäßige Einheiten schlagen seltenes Pauken. Easy Memory Item verteilt dein Training so, dass Wissen dauerhaft sitzt.',
    stats: [
      { value: '< 20', label: 'Minuten Training pro Monat' },
      { value: '100%', label: 'Memory Items abgedeckt' },
      { value: '24/7', label: 'Offline verfügbar' },
    ],
  },
  aircraft: {
    eyebrow: 'Abgedeckte Muster',
    title: 'Vom Segelflugzeug bis zum Jet',
    subtitle:
      'Trainiere flugzeugspezifische Memory Items und Limitations — passend zu deinem Muster.',
    items: [
      {
        flag: '🛩️',
        category: 'Segelflug',
        name: 'Segelflugzeuge',
        note: 'Emergency Procedures für Glider-Piloten.',
      },
      {
        flag: '✈️',
        category: 'Motorflug',
        name: 'Einmotorige',
        note: 'Memory Items für Single-Engine-Muster.',
      },
      {
        flag: '🛫',
        category: 'Airline',
        name: 'Jets',
        note: 'Verfahren für Verkehrsflugzeuge und Business Jets.',
      },
    ],
    footnote: 'Neue Flugzeugmuster kommen regelmäßig dazu.',
  },
  testimonials: {
    eyebrow: 'Was Piloten sagen',
    title: 'Vertraut von Cockpit-Crews weltweit',
    items: [
      {
        quote:
          'Endlich eine App, die meine Memory Items wirklich sitzen lässt — ganz ohne stundenlanges Pauken.',
        name: 'Captain',
        role: 'Airline Pilot',
        company: 'Air Canada',
      },
      {
        quote:
          'Die kurzen monatlichen Einheiten passen perfekt in meinen Dienstplan. Kleiner Aufwand, großer Effekt.',
        name: 'First Officer',
        role: 'Airline Pilot',
        company: 'easyJet',
      },
      {
        quote:
          'Übersichtlich, praxisnah und sicherheitsrelevant. Genau so sollte modernes Training aussehen.',
        name: 'Captain',
        role: 'Airline Pilot',
        company: 'Juneyao Airlines',
      },
    ],
  },
  business: {
    eyebrow: 'Für Organisationen',
    title: 'Gruppentraining für Flugschulen & Airlines',
    text: 'Flugschulen, Vereine und Unternehmen setzen Easy Memory Item ein, um ganze Teams auf einem einheitlich hohen Sicherheitsniveau zu halten.',
    bullets: [
      'Zentrale Verwaltung für Gruppen und Teams',
      'Einheitliche Inhalte für alle Piloten',
      'Individuelle Muster und Verfahren auf Anfrage',
    ],
    cta: 'Angebot anfragen',
  },
  pricing: {
    eyebrow: 'Preise',
    title: 'Werde in unter 30 Minuten im Monat zum perfekten Piloten',
    subtitle: 'Starte kostenlos — und rüste auf, wenn du mehr Muster brauchst.',
    free: {
      badge: 'Immer kostenlos',
      name: 'Glider PREMIUM',
      price: '0 €',
      period: 'für immer',
      features: [
        'Voller Zugang für Segelflug-Piloten',
        'Alle Lernmethoden inklusive',
        'Offline-Training',
        'Persönliche Fortschrittsstatistik',
      ],
      cta: 'Kostenlos laden',
    },
    premium: {
      badge: 'Beliebt',
      name: 'Premium',
      price: 'ab €',
      period: 'pro Muster',
      features: [
        'Alles aus dem kostenlosen Plan',
        'Motorflug- und Jet-Muster',
        'Erweiterte Materialien & Notizen',
        'Neue Muster laufend inklusive',
      ],
      cta: 'In der App freischalten',
    },
    note: 'Details und aktuelle Muster findest du direkt in der App.',
  },
  newsletter: {
    title: 'Bleib startklar',
    text: 'Erhalte einmal im Monat neue Muster, Trainings-Tipps und Updates rund um Easy Memory Item.',
    placeholder: 'Deine E-Mail-Adresse',
    button: 'Abonnieren',
    disclaimer: 'Kein Spam. Abmeldung jederzeit möglich.',
    success: 'Danke! Bitte bestätige die E-Mail in deinem Postfach.',
  },
  downloadCta: {
    title: 'Bereit für minimalen Aufwand und maximale Sicherheit?',
    text: 'Lade Easy Memory Item und mach deine Memory Items zur Selbstverständlichkeit.',
  },
  footer: {
    tagline: 'Minimaler Aufwand. Maximale Sicherheit.',
    columns: [
      {
        title: 'Produkt',
        links: [
          { label: 'Funktionen', href: '#features' },
          { label: 'Flugzeuge', href: '#aircraft' },
          { label: 'Preise', href: '#pricing' },
          { label: 'App laden', href: '#download' },
        ],
      },
      {
        title: 'Ressourcen',
        links: [
          { label: 'Presse', href: '#' },
          { label: 'Podcasts', href: '#' },
          { label: 'Newsletter', href: '#newsletter' },
          { label: 'Kontakt', href: '#contact' },
        ],
      },
    ],
    legal: [
      { label: 'Impressum', href: '#' },
      { label: 'AGB', href: '#' },
      { label: 'Datenschutz', href: '#' },
    ],
    rights: 'Alle Rechte vorbehalten.',
  },
}

const en: Content = {
  nav: [
    { id: 'features', label: 'Features' },
    { id: 'training', label: 'Training' },
    { id: 'aircraft', label: 'Aircraft' },
    { id: 'testimonials', label: 'Voices' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'contact', label: 'Contact' },
  ],
  cta: {
    download: 'Get the app',
    getStarted: 'Start for free',
    learnMore: 'Learn more',
    contactUs: 'Get in touch',
  },
  hero: {
    eyebrow: 'Pilot training for memory items',
    title: 'Minimum effort.',
    titleAccent: 'Maximum safety.',
    subtitle:
      'Master your aircraft’s memory items and limitations with structured training in under 20 minutes a month. Digital, available offline, and built by people from aviation.',
    bullets: [
      'Less than 20 minutes per month',
      'Works fully offline',
      'For gliders, single-engine planes and jets',
    ],
    ratingNote: 'Used by pilots around the world',
  },
  trust: {
    label: 'Pilots from these airlines train with Easy Memory Item',
  },
  features: {
    eyebrow: 'What the app does',
    title: 'Everything you need to keep emergency procedures sharp',
    subtitle:
      'Easy Memory Item combines digital learning with practical testing — so your knowledge is there the moment it matters.',
    items: [
      {
        icon: 'CalendarClock',
        title: 'Continuous training',
        text: 'Scheduled exercises keep your knowledge fresh in under 20 minutes a month.',
      },
      {
        icon: 'ListChecks',
        title: 'Multiple learning methods',
        text: 'Quizzes, checklist ordering and interactive exercises keep training engaging.',
      },
      {
        icon: 'BookOpenText',
        title: 'Enhanced materials',
        text: 'Visual representations of each memory item with detailed explanations.',
      },
      {
        icon: 'PenLine',
        title: 'Personal notes',
        text: 'Add your own digital annotations right next to every memory item.',
      },
      {
        icon: 'WifiOff',
        title: 'Offline access',
        text: 'Train anywhere — no internet connection required in the cockpit or on the go.',
      },
      {
        icon: 'TrendingUp',
        title: 'Progress tracking',
        text: 'Personal statistics show how your fitness improves step by step.',
      },
    ],
  },
  formula: {
    eyebrow: 'The training formula',
    title: 'Fully prepared in under 30 minutes a month',
    subtitle:
      'Short, regular sessions beat rare cramming. Easy Memory Item spaces your training so knowledge sticks for good.',
    stats: [
      { value: '< 20', label: 'minutes of training per month' },
      { value: '100%', label: 'of memory items covered' },
      { value: '24/7', label: 'available offline' },
    ],
  },
  aircraft: {
    eyebrow: 'Aircraft covered',
    title: 'From gliders to jets',
    subtitle:
      'Train aircraft-specific memory items and limitations — matched to the type you fly.',
    items: [
      {
        flag: '🛩️',
        category: 'Gliding',
        name: 'Gliders',
        note: 'Emergency procedures for glider pilots.',
      },
      {
        flag: '✈️',
        category: 'GA',
        name: 'Single-engine',
        note: 'Memory items for single-engine types.',
      },
      {
        flag: '🛫',
        category: 'Airline',
        name: 'Jets',
        note: 'Procedures for airliners and business jets.',
      },
    ],
    footnote: 'New aircraft types are added regularly.',
  },
  testimonials: {
    eyebrow: 'What pilots say',
    title: 'Trusted by cockpit crews worldwide',
    items: [
      {
        quote:
          'Finally an app that actually makes my memory items stick — without hours of cramming.',
        name: 'Captain',
        role: 'Airline Pilot',
        company: 'Air Canada',
      },
      {
        quote:
          'The short monthly sessions fit perfectly into my roster. Small effort, big effect.',
        name: 'First Officer',
        role: 'Airline Pilot',
        company: 'easyJet',
      },
      {
        quote:
          'Clear, practical and safety-relevant. This is exactly what modern training should look like.',
        name: 'Captain',
        role: 'Airline Pilot',
        company: 'Juneyao Airlines',
      },
    ],
  },
  business: {
    eyebrow: 'For organizations',
    title: 'Group training for flight schools & airlines',
    text: 'Flight schools, clubs and companies use Easy Memory Item to keep entire teams at a consistently high level of safety.',
    bullets: [
      'Central management for groups and teams',
      'Consistent content for every pilot',
      'Custom types and procedures on request',
    ],
    cta: 'Request an offer',
  },
  pricing: {
    eyebrow: 'Pricing',
    title: 'Become a perfect pilot in less than 30 minutes a month',
    subtitle: 'Start for free — and upgrade when you need more aircraft types.',
    free: {
      badge: 'Always free',
      name: 'Glider PREMIUM',
      price: '€0',
      period: 'forever',
      features: [
        'Full access for glider pilots',
        'All learning methods included',
        'Offline training',
        'Personal progress statistics',
      ],
      cta: 'Download free',
    },
    premium: {
      badge: 'Popular',
      name: 'Premium',
      price: 'from €',
      period: 'per type',
      features: [
        'Everything in the free plan',
        'Single-engine and jet types',
        'Enhanced materials & notes',
        'New types added continuously',
      ],
      cta: 'Unlock in the app',
    },
    note: 'Details and current aircraft types are available directly in the app.',
  },
  newsletter: {
    title: 'Stay ready',
    text: 'Get new aircraft types, training tips and Easy Memory Item updates once a month.',
    placeholder: 'Your email address',
    button: 'Subscribe',
    disclaimer: 'No spam. Unsubscribe any time.',
    success: 'Thanks! Please confirm the email in your inbox.',
  },
  downloadCta: {
    title: 'Ready for minimum effort and maximum safety?',
    text: 'Download Easy Memory Item and make your memory items second nature.',
  },
  footer: {
    tagline: 'Minimum effort. Maximum safety.',
    columns: [
      {
        title: 'Product',
        links: [
          { label: 'Features', href: '#features' },
          { label: 'Aircraft', href: '#aircraft' },
          { label: 'Pricing', href: '#pricing' },
          { label: 'Get the app', href: '#download' },
        ],
      },
      {
        title: 'Resources',
        links: [
          { label: 'Press', href: '#' },
          { label: 'Podcasts', href: '#' },
          { label: 'Newsletter', href: '#newsletter' },
          { label: 'Contact', href: '#contact' },
        ],
      },
    ],
    legal: [
      { label: 'Imprint', href: '#' },
      { label: 'Terms', href: '#' },
      { label: 'Privacy', href: '#' },
    ],
    rights: 'All rights reserved.',
  },
}

export const content: Record<Locale, Content> = { de, en }
