import cellularVillaImg from '../assets/projects/cellular-voyages-villa.png'
import cellularUiImg from '../assets/projects/cellular-voyages-ui.png'
import auraPortalImg from '../assets/projects/aura-ventures-portal.png'
import ryadPortrait from '../assets/portraits/ryad.webp'
import imadEditorialPortrait from '../assets/portraits/imad-editorial-portrait.png'

export const flagshipProject = {
  id: 'cellular-voyages-immo',
  caseNumber: '01',
  category: 'client',
  title: 'Cellular Voyages & Immo',
  location: {
    en: 'Évreux, Normandy, France',
    fr: 'Évreux, Normandie, France',
    ar: 'إيفرو، نورماندي، فرنسا',
  },
  territory: {
    en: 'Évreux, France • Global GCC',
    fr: 'Évreux, France • Europe & Golfe',
    ar: 'إيفرو، فرنسا • دول الخليج وأوروبا',
  },
  liveUrl: 'https://www.cellularvoyages-immo.com/en',
  displayDomain: 'cellularvoyages-immo.com',
  images: {
    villa: cellularVillaImg,
    uiMockup: cellularUiImg,
  },
  stack: [
    'Next.js',
    'React',
    'Tailwind CSS',
    'Supabase',
    'Multilingual Routing (EN / FR / AR)',
  ],
  strategyTags: [
    'Brand Positioning',
    'B2B Lead Architecture',
    'Investor Funnels',
    'WhatsApp Concierge',
  ],
  summary: {
    en: 'A comprehensive digital platform for a real estate agency operating in France (Évreux, Paris, Normandy), supporting property purchase, sale, rental, property management, renovation, and advisory across French, English, and Arabic.',
    fr: 'Plateforme digitale complète pour une agence immobilière opérant en France (Évreux, Paris, Normandie), couvrant l’achat, la vente, la location, la gestion locative, la rénovation et le conseil en français, anglais et arabe.',
    ar: 'منصة رقمية متكاملة لوكالة عقارية تعمل في فرنسا (إيفرو، باريس، نورماندي)، تدعم الشراء والبيع والتأجير وإدارة الممتلكات والترميم والاستشارات باللغات الفرنسية والإنجليزية والعربية.',
  },
}

export const portfolioEntries = [
  {
    id: 'cellular-voyages',
    category: 'client',
    badge: {
      en: 'Client Flagship',
      fr: 'Projet Phare Client',
      ar: 'مشروع عميل رئيسي',
    },
    title: 'Cellular Voyages & Immo',
    domain: {
      en: 'Real Estate Platform',
      fr: 'Plateforme Immobilière',
      ar: 'منصة عقارية متعددة اللغات',
    },
    description: {
      en: 'Trilingual real estate web platform (FR/EN/AR) with dynamic property filtering by category, region, and availability, paired with direct WhatsApp and consultation workflows.',
      fr: 'Plateforme immobilière trilingue (FR/EN/AR) avec filtrage dynamique par catégorie, région et disponibilité, couplée à un tunnel direct WhatsApp et prise de rendez-vous.',
      ar: 'منصة عقارية ثلاثية اللغات (FR/EN/AR) مع تصفية فورية حسب الفئة والمنطقة والتوافر وقنوات تواصل مباشرة عبر واتساب.',
    },
    image: cellularVillaImg,
    contributors: ['ryad', 'imad'],
    externalUrl: 'https://www.cellularvoyages-immo.com/en',
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Multilingual Routing'],
  },
  {
    id: 'ryad-portfolio',
    category: 'engineering',
    badge: {
      en: 'Lab Environment',
      fr: 'Laboratoire Technique',
      ar: 'بيئة تطوير شخصية',
    },
    title: {
      en: 'Ryad Developer Sandbox',
      fr: 'Portfolio & Sandbox de Ryad',
      ar: 'معرض ومختبر أعمال رياض',
    },
    domain: {
      en: 'Full-Stack Labs & Sandbox',
      fr: 'Développement Full-Stack',
      ar: 'مختبر تطوير الويب المتكامل',
    },
    description: {
      en: 'Personal developer showcase featuring modern UI interactions, project architecture breakdowns, and full-stack software experiments.',
      fr: 'Vitrine personnelle de développement explorant les interactions UI modernes, les architectures projets et le prototypage full-stack.',
      ar: 'منصة شخصية تستعرض التفاعلات الحديثة للواجهات وهيكلة المشاريع والتجارب البرمجية المتكاملة.',
    },
    image: ryadPortrait,
    contributors: ['ryad'],
    externalUrl: 'https://this-is-ryad-portfolio.vercel.app/',
    stack: ['React', 'Next.js', 'Tailwind CSS', 'Vercel'],
  },
  {
    id: 'imad-commercial-system',
    category: 'strategy',
    badge: {
      en: 'B2B Advisory',
      fr: 'Conseil B2B',
      ar: 'استشارات أعمال B2B',
    },
    title: {
      en: 'Commercial Prospecting & Deal Pipeline',
      fr: 'Prospection Commerciale & Pipeline B2B',
      ar: 'نظام الاستقطاب التجاري وعلاقات العملاء',
    },
    domain: {
      en: 'B2B Commercial Architecture',
      fr: 'Architecture Commerciale B2B',
      ar: 'هيكلة تطوير الأعمال B2B',
    },
    description: {
      en: 'Structured B2B acquisition, market positioning, and client relationship stewardship for European and international ventures.',
      fr: 'Acquisition B2B structurée, positionnement marché et accompagnement client pour les entreprises européennes et internationales.',
      ar: 'منهجية منظمة لاكتساب عملاء الأعمال وتحديد التموضع التسويقي وإدارة العلاقات التجارية الدولية.',
    },
    image: imadEditorialPortrait,
    contributors: ['imad'],
    externalUrl: 'https://www.linkedin.com/in/souak-imadeddine-329a03279/',
    stack: ['Market Strategy', 'B2B Sales', 'Client Stewardship'],
  },
  {
    id: 'aura-ventures-concept',
    category: 'concept',
    badge: {
      en: 'Venture Concept',
      fr: 'Concept Explorer',
      ar: 'نموذج استكشافي',
    },
    title: {
      en: 'Aura Ventures — Asset Portal',
      fr: 'Aura Ventures — Portail d’Actifs',
      ar: 'أورا فينتشرز — بوابة الأصول',
    },
    domain: {
      en: 'Real Estate Tech / Design Concept',
      fr: 'PropTech / Concept Design',
      ar: 'تقنية عقارية / نموذج تصميمي',
    },
    description: {
      en: 'Exploratory architectural visualization concept included in the Stitch design archive pairing dark-glass telemetry UI with venture positioning.',
      fr: 'Concept exploratoire issu de l’archive Stitch combinant interface de télémétrie en verre sombre et positionnement immobilier haut de gamme.',
      ar: 'نموذج تصميمي استكشافي من أرشيف Stitch يجمع بين واجهات البيانات الداكنة والتموضع العقاري الفاخر.',
    },
    image: auraPortalImg,
    contributors: ['ryad', 'imad'],
    externalUrl: null,
    stack: ['Design Concept', 'UI Architecture'],
  },
]
