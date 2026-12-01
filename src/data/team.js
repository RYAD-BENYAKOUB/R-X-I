import ryadPortrait from '../assets/portraits/ryad.webp'
import imadEditorialPortrait from '../assets/portraits/imad-editorial-portrait.png'

export const teamMembers = {
  ryad: {
    id: 'ryad',
    desk: '01',
    route: '/ryad',
    name: {
      en: 'Ryad Benyakoub',
      fr: 'Ryad Benyakoub',
      ar: 'رياض بن يعقوب',
    },
    shortName: {
      en: 'Ryad',
      fr: 'Ryad',
      ar: 'رياض',
    },
    role: {
      en: 'Full-Stack Developer & Cloud Systems',
      fr: 'Développeur Full-Stack & Systèmes Cloud',
      ar: 'مطور واجهات وخلفيات متكاملة وهندسة سحابية',
    },
    discipline: {
      en: 'Engineering & Architecture',
      fr: 'Ingénierie & Architecture',
      ar: 'الهندسة والمعمارية البرمجية',
    },
    location: {
      en: 'Algeria & Worldwide (Remote)',
      fr: 'Algérie & International (À distance)',
      ar: 'الجزائر والعالم (عن بُعد)',
    },
    portrait: ryadPortrait,
    contact: {
      email: 'ryadbenyakoub@gmail.com',
      whatsappUrl: 'https://wa.me/213780721801',
      whatsappDisplay: '+213 780 721 801',
      githubUrl: 'https://github.com/RYAD-BENYAKOUB',
      portfolioUrl: 'https://this-is-ryad-portfolio.vercel.app/',
      instagramUrl: 'https://www.instagram.com/this.is.ryad',
      instagramHandle: '@this.is.ryad',
    },
    tags: [
      'Full-Stack Architecture',
      'Next.js & Web Apps',
      'Laravel & REST APIs',
      'Cloud Infrastructure',
    ],
    techMatrix: [
      {
        layer: '01',
        key: 'frontend',
        title: { en: 'Frontend', fr: 'Frontend', ar: 'الواجهات الأمامية' },
        description: {
          en: 'High-performance reactive interfaces and fluid layouts.',
          fr: 'Interfaces réactives haute performance et mises en page fluides.',
          ar: 'واجهات تفاعلية عالية الأداء وتصاميم متجاوبة بدقة.',
        },
        items: ['Next.js', 'React', 'Tailwind CSS', 'HTML5 / CSS3'],
        metricLabel: { en: 'Rendering', fr: 'Rendu', ar: 'العرض' },
        metricValue: 'SSR · CSR · ISR',
      },
      {
        layer: '02',
        key: 'backend',
        title: { en: 'Backend', fr: 'Backend', ar: 'الخلفية البرمجية' },
        description: {
          en: 'Robust server pipelines, auth guards, and enterprise micro-apis.',
          fr: 'Pipelines serveur robustes, authentification et micro-APIs.',
          ar: 'أنظمة خوادم متينة وحماية وتكامل واجهات برمجة التطبيقات.',
        },
        items: ['Laravel', 'PHP', 'REST APIs', 'Microservices'],
        metricLabel: { en: 'Throughput', fr: 'Débit', ar: 'الأداء' },
        metricValue: 'High Concurrency',
      },
      {
        layer: '03',
        key: 'database',
        title: { en: 'Database', fr: 'Base de données', ar: 'قواعد البيانات' },
        description: {
          en: 'Relational integrity, real-time syncing, and cloud storage.',
          fr: 'Intégrité relationnelle, synchronisation temps réel et stockage cloud.',
          ar: 'تكامل علائقي ومزامنة فورية وتخزين سحابي موثوق.',
        },
        items: ['PostgreSQL', 'MySQL', 'Supabase', 'Prisma / ORM'],
        metricLabel: { en: 'Integrity', fr: 'Intégrité', ar: 'الموثوقية' },
        metricValue: 'ACID Compliant',
      },
      {
        layer: '04',
        key: 'environment',
        title: { en: 'Environment', fr: 'Environnement', ar: 'بيئة العمل' },
        description: {
          en: 'Disciplined versioning, CI/CD automation, and dev speed.',
          fr: 'Gestion de versions rigoureuse, automatisation CI/CD et vélocité.',
          ar: 'إدارة إصدارات منضبطة وأتمتة النشر المستمر.',
        },
        items: ['Git', 'GitHub Actions', 'VS Code', 'Vercel Deploy'],
        metricLabel: { en: 'Lifecycle', fr: 'Cycle', ar: 'المنهجية' },
        metricValue: 'Agile / Continuous',
      },
    ],
  },
  imad: {
    id: 'imad',
    desk: '02',
    route: '/imad',
    name: {
      en: 'Imad Souak',
      fr: 'Imad Souak',
      ar: 'عماد سواك',
    },
    shortName: {
      en: 'Imad',
      fr: 'Imad',
      ar: 'عماد',
    },
    role: {
      en: 'Marketing & Business Development Lead',
      fr: 'Responsable Marketing & Développement Commercial',
      ar: 'مسؤول التسويق وتطوير الأعمال والاستراتيجية',
    },
    discipline: {
      en: 'Commercial Discipline & Growth',
      fr: 'Stratégie Commerciale & Croissance',
      ar: 'الانضباط التجاري والنمو',
    },
    location: {
      en: 'Algeria & Global (Remote)',
      fr: 'Algérie & International (À distance)',
      ar: 'الجزائر والعالم (عن بُعد)',
    },
    portrait: imadEditorialPortrait,
    contact: {
      email: 'imadsouak.pro@gmail.com',
      whatsappUrl: 'https://wa.me/213675072162',
      whatsappDisplay: '+213 675 072 162',
      linkedinUrl: 'https://www.linkedin.com/in/souak-imadeddine-329a03279/',
      linkedinHandle: 'linkedin.com/in/souak-imadeddine',
    },
    tags: [
      'Market Strategy',
      'Client Acquisition',
      'Commercial Scaling',
      'B2B Partnerships',
    ],
  },
}

export const directDesks = [
  {
    id: 'both',
    emails: ['ryadbenyakoub@gmail.com', 'imadsouak.pro@gmail.com'],
  },
  {
    id: 'ryad',
    emails: ['ryadbenyakoub@gmail.com'],
  },
  {
    id: 'imad',
    emails: ['imadsouak.pro@gmail.com'],
  },
]
