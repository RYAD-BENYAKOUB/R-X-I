import { motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Camera,
  Code2,
  Compass,
  Cpu,
  Database,
  Gamepad2,
  Globe,
  GraduationCap,
  LayoutGrid,
  Mail,
  MessageCircle,
  Monitor,
  Phone,
  Server,
  Sparkles,
  Terminal,
  TrendingUp,
  Wrench,
} from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { ryadContent } from '../data/ryadContent'
import { flagshipProject } from '../data/projects'
import { teamMembers } from '../data/team'
import { Badge, Button, Card, SectionHeader } from '../components/ui'

const TECH_ICONS = {
  frontend: Monitor,
  backend: Server,
  database: Database,
  environment: Wrench,
}

const TOPIC_ICONS = {
  layout: LayoutGrid,
  cpu: Cpu,
  graduation: GraduationCap,
  compass: Compass,
  gamepad: Gamepad2,
  book: BookOpen,
  trending: TrendingUp,
  sparkles: Sparkles,
}

export function RyadPage() {
  const { language, isRTL } = useLanguage()
  const content = ryadContent[language] || ryadContent.en
  const ryad = teamMembers.ryad

  const directChannels = [
    {
      key: 'whatsapp',
      label: content.contact.channels.whatsappLabel,
      value: ryad.contact.whatsappDisplay,
      action: content.contact.channels.whatsappAction,
      href: ryad.contact.whatsappUrl,
      external: true,
      icon: Phone,
      preserveLtr: true,
    },
    {
      key: 'email',
      label: content.contact.channels.emailLabel,
      value: ryad.contact.email,
      action: content.contact.channels.emailAction,
      href: `mailto:${ryad.contact.email}`,
      external: false,
      icon: Mail,
      preserveLtr: true,
    },
    {
      key: 'instagram',
      label: content.contact.channels.instagramLabel,
      value: ryad.contact.instagramHandle,
      action: content.contact.channels.instagramAction,
      href: ryad.contact.instagramUrl,
      external: true,
      icon: Camera,
      preserveLtr: true,
    },
    {
      key: 'github',
      label: content.contact.channels.githubLabel,
      value: 'RYAD-BENYAKOUB',
      action: content.contact.channels.githubAction,
      href: ryad.contact.githubUrl,
      external: true,
      icon: Code2,
      preserveLtr: true,
    },
    {
      key: 'portfolio',
      label: content.contact.channels.portfolioLabel,
      value: 'this-is-ryad-portfolio.vercel.app',
      action: content.contact.channels.portfolioAction,
      href: ryad.contact.portfolioUrl,
      external: true,
      icon: Globe,
      preserveLtr: true,
    },
  ]

  return (
    <div className="flex flex-col w-full text-on-surface">
      {/* =========================================================
          1. PERSONAL HERO
         ========================================================= */}
      <section className="relative w-full overflow-hidden bg-background">
        <div className="absolute -top-32 inset-e-1/4 w-130 h-130 rounded-full bg-primary-container/10 blur-[130px] pointer-events-none" />
        <div className="absolute -bottom-24 inset-s-10 w-105 h-105 rounded-full bg-tertiary-container/10 blur-[110px] pointer-events-none" />

        <div className="w-full max-w-7xl mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop py-12 md:py-16 lg:py-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Editorial Presentation (Cols 1-7) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="lg:col-span-7 flex flex-col space-y-6"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge variant="accent" pulseDot dotColor="bg-primary">
                  {content.hero.badgeName}
                </Badge>
                <span className="text-outline-variant font-mono text-[11px]">•</span>
                <span className="font-mono text-[11px] text-on-surface-variant uppercase tracking-wider">
                  {content.hero.badgeRole}
                </span>
              </div>

              <h1 className="font-heading editorial-display text-[36px] sm:text-[48px] lg:text-[68px] font-semibold text-on-surface tracking-tight leading-[1.08] max-w-2xl">
                {content.hero.headlineBefore}{' '}
                <span className="italic font-normal text-primary">
                  {content.hero.headlineAccent}
                </span>{' '}
                {content.hero.headlineAfter}
              </h1>

              <p className="text-[16px] md:text-[18px] leading-relaxed text-on-surface-variant max-w-xl">
                {content.hero.lead}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Button href="#projects" variant="primary" size="lg">
                  <span>{content.hero.ctaWork}</span>
                  <ArrowDown className="w-4 h-4" />
                </Button>
                <Button href="#contact" variant="ghost" size="lg">
                  <span>{content.hero.ctaContact}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Button>
              </div>

              {/* Metadata Spec Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-6 mt-2 border-t border-outline-variant/25">
                <div className="flex flex-col space-y-1">
                  <span className="font-mono text-[11px] text-outline uppercase tracking-widest">
                    {content.hero.meta.locationLabel}
                  </span>
                  <span className="text-[13px] text-on-surface font-medium">
                    {content.hero.meta.locationValue}
                  </span>
                </div>
                <div className="flex flex-col space-y-1">
                  <span className="font-mono text-[11px] text-outline uppercase tracking-widest">
                    {content.hero.meta.focusLabel}
                  </span>
                  <span className="text-[13px] text-on-surface font-medium">
                    {content.hero.meta.focusValue}
                  </span>
                </div>
                <div className="flex flex-col space-y-1">
                  <span className="font-mono text-[11px] text-outline uppercase tracking-widest">
                    {content.hero.meta.availabilityLabel}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                    <span className="text-[13px] text-on-surface font-medium">
                      {content.hero.meta.availabilityValue}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Visual Portrait Artefact (Cols 8-12) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="lg:col-span-5 relative mt-4 lg:mt-0"
            >
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="absolute inset-0 bg-primary-container/20 rounded-xl blur-3xl -z-10 scale-95 translate-y-4" />

                <div className="relative bg-surface-container-low rounded-xl overflow-hidden border border-border/80 shadow-2xl">
                  <img
                    src={ryad.portrait}
                    alt={content.hero.portraitAlt}
                    className="w-full aspect-4/5 object-cover object-center hover:scale-[1.02] transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-background via-background/25 to-transparent pointer-events-none" />

                  <div className="absolute bottom-4 inset-x-4 p-4 rounded-lg bg-surface-container/90 backdrop-blur-md border border-border/70 shadow-lg flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] text-primary uppercase tracking-widest">
                        {content.hero.dossierTag}
                      </div>
                      <div className="text-[14px] text-on-surface font-semibold tracking-tight truncate ltr-preserve">
                        {content.hero.dossierFile}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={ryad.contact.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="GitHub"
                        aria-label="GitHub"
                        className="w-11 h-11 rounded-lg bg-surface-container-high text-on-surface hover:text-primary transition-colors flex items-center justify-center"
                      >
                        <Terminal className="w-4 h-4" />
                      </a>
                      <a
                        href={ryad.contact.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="WhatsApp"
                        aria-label="WhatsApp"
                        className="w-11 h-11 rounded-lg bg-accent text-text-main hover:bg-accent-hover transition-colors flex items-center justify-center"
                      >
                        <MessageCircle className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================
          2. ABOUT ME
         ========================================================= */}
      <section className="w-full bg-surface py-16 lg:py-28">
        <div className="w-full max-w-7xl mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Pillar Marker */}
            <div className="lg:col-span-4 flex flex-col space-y-4">
              <div className="inline-flex items-center gap-2.5 font-mono text-[11px] text-primary uppercase tracking-widest">
                <span className="w-6 h-px bg-primary" />
                <span>{content.about.eyebrow}</span>
              </div>
              <h2 className="font-heading editorial-display text-3xl sm:text-4xl lg:text-5xl font-medium text-on-surface tracking-tight">
                {content.about.title}
              </h2>
              <p className="text-[13px] leading-relaxed text-on-surface-variant max-w-sm">
                {content.about.subtitle}
              </p>
            </div>

            {/* Right Content & Terminal Code Block */}
            <div className="lg:col-span-8 min-w-0 flex flex-col space-y-6">
              <div className="space-y-4">
                <p className="text-[16px] md:text-[18px] text-on-surface leading-relaxed">
                  {content.about.p1}
                </p>
                <p className="text-[15px] text-on-surface-variant leading-relaxed">
                  {content.about.p2}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {content.about.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3.5 py-1.5 rounded-full bg-surface-container border border-outline-variant/40 text-on-surface font-mono text-[11px] tracking-wider"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Code Identity Block */}
              <div className="mt-2 rounded-xl bg-background border border-border/80 p-5 md:p-6 shadow-xl overflow-hidden ltr-preserve">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-outline-variant/25 text-on-surface-variant font-mono text-[11px]">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-error-container" />
                    <span className="w-3 h-3 rounded-full bg-secondary-container" />
                    <span className="w-3 h-3 rounded-full bg-primary-container" />
                    <span className="ms-2 text-outline">{content.about.codeHeaderFile}</span>
                  </div>
                  <span className="uppercase tracking-widest text-primary">
                    {content.about.codeHeaderStatus}
                  </span>
                </div>

                <pre className="font-mono text-[12px] sm:text-[13px] leading-relaxed text-secondary-fixed overflow-x-auto">
                  <code>
                    <span className="text-primary">const</span>{' '}
                    <span className="text-tertiary">developer</span>:{' '}
                    <span className="text-primary-fixed">SoftwareArchitect</span> = {'{\n'}
                    {'  '}
                    <span className="text-on-surface-variant">name:</span>{' '}
                    <span className="text-emerald-300">"Ryad Benyakoub"</span>,{'\n'}
                    {'  '}
                    <span className="text-on-surface-variant">role:</span>{' '}
                    <span className="text-emerald-300">
                      "Full-Stack Developer &amp; Systems Architect"
                    </span>
                    ,{'\n'}
                    {'  '}
                    <span className="text-on-surface-variant">paradigm:</span> [
                    <span className="text-emerald-300">"Modern Web"</span>,{' '}
                    <span className="text-emerald-300">"Resilient Backend"</span>,{' '}
                    <span className="text-emerald-300">"Data Flow"</span>],{'\n'}
                    {'  '}
                    <span className="text-on-surface-variant">focus:</span>{' '}
                    <span className="text-emerald-300">
                      "Converting abstract complex ideas into ship-ready products"
                    </span>
                    ,{'\n'}
                    {'  '}
                    <span className="text-on-surface-variant">status:</span>{' '}
                    <span className="text-primary">Status</span>.
                    <span className="text-tertiary">DELIVERING_EXCELLENCE</span>
                    {'\n}'};
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          3. TECHNICAL EXPERTISE MATRIX
         ========================================================= */}
      <section className="w-full bg-secondary-surface py-16 lg:py-24 border-y border-outline-variant/25">
        <div className="w-full max-w-7xl mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop">
          <SectionHeader
            align="split"
            eyebrow={content.tech.eyebrow}
            title={content.tech.title}
            subtitle={content.tech.subtitle}
            className="mb-12"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ryad.techMatrix.map((category) => {
              const Icon = TECH_ICONS[category.key] || Monitor
              return (
                <Card
                  key={category.key}
                  tier="base"
                  className="p-6 hover:bg-surface-container-high flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-[11px] text-outline uppercase tracking-wider">
                        {content.tech.layerPrefix} {category.layer}
                      </span>
                    </div>

                    <h3 className="font-heading text-2xl font-medium text-on-surface mb-2">
                      {category.title[language]}
                    </h3>
                    <p className="text-[13px] text-on-surface-variant mb-4 leading-relaxed">
                      {category.description[language]}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {category.items.map((item, idx) => (
                        <span
                          key={item}
                          className={`px-2.5 py-1 rounded bg-background font-mono text-[11px] ${
                            idx === 0
                              ? 'text-primary'
                              : idx === category.items.length - 1
                                ? 'text-on-surface-variant'
                                : 'text-on-surface'
                          }`}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-3 border-t border-outline-variant/20 flex items-center justify-between text-outline font-mono text-[11px]">
                    <span>{category.metricLabel[language]}</span>
                    <span className="text-on-surface ltr-preserve">{category.metricValue}</span>
                  </div>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          4. SELECTED WORKS & IMPLEMENTATIONS
         ========================================================= */}
      <section id="projects" className="w-full bg-surface py-16 lg:py-28">
        <div className="w-full max-w-7xl mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop">
          <SectionHeader
            eyebrow={content.projects.eyebrow}
            title={content.projects.title}
            subtitle={content.projects.subtitle}
            className="mb-12"
          />

          <div className="space-y-12">
            {/* Project 1: Cellular Voyages & Immo */}
            <Card tier="low" className="overflow-hidden shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7 relative min-h-75 sm:min-h-90 lg:min-h-115 overflow-hidden group bg-background">
                  <img
                    src={flagshipProject.images.villa}
                    alt={content.projects.flagship.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div
                    className={`absolute inset-0 bg-linear-to-t from-surface-container-low via-transparent to-transparent ${
                      isRTL
                        ? 'lg:bg-linear-to-l lg:from-transparent lg:to-surface-container-low'
                        : 'lg:bg-linear-to-r lg:from-transparent lg:to-surface-container-low'
                    }`}
                  />
                  <div className="absolute top-4 inset-s-4 z-10">
                    <Badge variant="accent">{content.projects.flagship.badge}</Badge>
                  </div>
                </div>

                <div className="lg:col-span-5 p-6 lg:p-10 flex flex-col justify-between">
                  <div>
                    <div className="font-mono text-[11px] text-outline uppercase tracking-widest mb-1">
                      {content.projects.flagship.eyebrow}
                    </div>
                    <h3 className="font-heading text-3xl font-medium text-on-surface mb-3">
                      {content.projects.flagship.title}
                    </h3>
                    <p className="text-[15px] text-on-surface-variant mb-5 leading-relaxed">
                      {content.projects.flagship.desc}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {content.projects.flagship.tags.map((tag, idx) => (
                        <span
                          key={tag}
                          className={`px-2.5 py-1 rounded bg-surface-container font-mono text-[11px] ${
                            idx === content.projects.flagship.tags.length - 1
                              ? 'text-tertiary'
                              : 'text-on-surface'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2">
                    <Button href={flagshipProject.liveUrl} external variant="primary" size="md">
                      <span>{content.projects.flagship.cta}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>

            {/* Cards 2 & 3 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
              {/* Card 2: Personal Sandbox */}
              <Card
                tier="low"
                className="p-6 lg:p-10 flex flex-col justify-between group hover:bg-surface-container"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-[11px] text-primary uppercase tracking-widest">
                      {content.projects.sandbox.eyebrow}
                    </span>
                    <Terminal className="w-5 h-5 text-outline group-hover:text-primary transition-colors" />
                  </div>
                  <h3 className="font-heading text-2xl font-medium text-on-surface mb-3">
                    {content.projects.sandbox.title}
                  </h3>
                  <p className="text-[15px] text-on-surface-variant mb-5 leading-relaxed">
                    {content.projects.sandbox.desc}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {content.projects.sandbox.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded bg-surface-container-highest text-on-surface font-mono text-[11px]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <Button
                    href={ryad.contact.portfolioUrl}
                    external
                    variant="subtle"
                    size="md"
                    className="w-full sm:w-auto"
                  >
                    <span>{content.projects.sandbox.cta}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Button>
                </div>
              </Card>

              {/* Card 3: GitHub Engineering Labs */}
              <Card
                tier="low"
                className="p-6 lg:p-10 flex flex-col justify-between group hover:bg-surface-container"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-[11px] text-primary uppercase tracking-widest">
                      {content.projects.labs.eyebrow}
                    </span>
                    <Code2 className="w-5 h-5 text-outline group-hover:text-primary transition-colors" />
                  </div>
                  <h3 className="font-heading text-2xl font-medium text-on-surface mb-3">
                    {content.projects.labs.title}
                  </h3>
                  <p className="text-[15px] text-on-surface-variant mb-5 leading-relaxed">
                    {content.projects.labs.desc}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {content.projects.labs.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded bg-surface-container-highest text-on-surface font-mono text-[11px]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <Button
                    href={ryad.contact.githubUrl}
                    external
                    variant="subtle"
                    size="md"
                    className="w-full sm:w-auto"
                  >
                    <span>{content.projects.labs.cta}</span>
                    <ArrowRight className="w-4 h-4 icon-directional" />
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          5. BEYOND DEVELOPMENT — INSIGHTS & CONTENT
         ========================================================= */}
      <section className="w-full bg-background py-16 lg:py-28 border-t border-outline-variant/20">
        <div className="w-full max-w-7xl mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Text & Instagram Highlight */}
            <div className="lg:col-span-5 space-y-5">
              <span className="font-mono text-[11px] text-primary uppercase tracking-widest block">
                {content.insights.eyebrow}
              </span>
              <h2 className="font-heading editorial-display text-3xl sm:text-4xl lg:text-5xl font-medium text-on-surface tracking-tight">
                {content.insights.title}
              </h2>
              <p className="text-[15px] text-on-surface-variant leading-relaxed">
                {content.insights.desc}
              </p>

              <Card tier="low" className="p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-primary shrink-0">
                    <Camera className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[14px] text-on-surface font-semibold truncate ltr-preserve">
                      {ryad.contact.instagramHandle}
                    </div>
                    <div className="text-[13px] text-outline truncate">
                      {content.insights.instagramRole}
                    </div>
                  </div>
                </div>
                <Button href={ryad.contact.instagramUrl} external variant="primary" size="sm">
                  {content.insights.followCta}
                </Button>
              </Card>
            </div>

            {/* 4 Topic Showcase Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {content.insights.topics.map((topic) => {
                const Icon = TOPIC_ICONS[topic.icon] || LayoutGrid
                return (
                  <Card
                    key={topic.label}
                    tier="base"
                    className="p-6 flex flex-col justify-between space-y-4 hover:bg-surface-container-high"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] text-outline uppercase">
                        {topic.label}
                      </span>
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-heading text-xl font-medium text-on-surface mb-1.5">
                        {topic.title}
                      </h3>
                      <p className="text-[13px] text-on-surface-variant leading-relaxed">
                        {topic.desc}
                      </p>
                    </div>
                    <span className="font-mono text-[11px] text-tertiary ltr-preserve">
                      {topic.tag}
                    </span>
                  </Card>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          6. BEYOND THE SCREEN — PERSONAL FACETS
         ========================================================= */}
      <section className="w-full bg-surface py-16 lg:py-24">
        <div className="w-full max-w-7xl mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop">
          <SectionHeader
            align="center"
            eyebrow={content.interests.eyebrow}
            title={content.interests.title}
            subtitle={content.interests.subtitle}
            className="mb-12"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {content.interests.items.map((facet) => {
              const Icon = TOPIC_ICONS[facet.icon] || Cpu
              return (
                <Card
                  key={facet.title}
                  tier="low"
                  className="p-5 flex flex-col items-start space-y-3 hover:bg-surface-container"
                >
                  <div className="w-9 h-9 rounded-lg bg-surface-container-high flex items-center justify-center text-primary">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[14px] text-on-surface font-medium">{facet.title}</span>
                  <p className="text-[13px] text-on-surface-variant leading-relaxed">
                    {facet.desc}
                  </p>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          7. CONTACT & DIRECT CHANNELS
         ========================================================= */}
      <section id="contact" className="w-full bg-secondary-surface py-16 lg:py-28 border-t border-outline-variant/25">
        <div className="w-full max-w-7xl mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Left Statement & CTA Buttons */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="font-mono text-[11px] text-primary uppercase tracking-widest block">
                  {content.contact.eyebrow}
                </span>
                <h2 className="font-heading editorial-display text-3xl sm:text-4xl lg:text-5xl font-medium text-on-surface tracking-tight">
                  {content.contact.title}
                </h2>
                <p className="text-[15px] text-on-surface-variant leading-relaxed">
                  {content.contact.desc}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button href={ryad.contact.whatsappUrl} external variant="primary" size="lg">
                  <MessageCircle className="w-4 h-4" />
                  <span>{content.contact.whatsappBtn}</span>
                </Button>
                <Button href={`mailto:${ryad.contact.email}`} variant="ghost" size="lg">
                  <Mail className="w-4 h-4" />
                  <span>{content.contact.emailBtn}</span>
                </Button>
              </div>
            </div>

            {/* Right: Verified Direct Channels Matrix */}
            <div className="lg:col-span-7 flex flex-col space-y-3">
              {directChannels.map((channel) => {
                const Icon = channel.icon
                const externalProps = channel.external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {}
                return (
                  <a
                    key={channel.key}
                    href={channel.href}
                    {...externalProps}
                    className="min-h-16 p-4 rounded-xl bg-surface-container border border-border/70 hover:bg-surface-container-high hover:border-accent/50 transition-all flex items-center justify-between gap-4 group"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center text-primary group-hover:scale-105 transition-transform shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <span className="font-mono text-[11px] text-outline uppercase tracking-wider block">
                          {channel.label}
                        </span>
                        <span
                          className={`text-[14px] text-on-surface font-semibold block truncate ${
                            channel.preserveLtr ? 'ltr-preserve' : ''
                          }`}
                        >
                          {channel.value}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-primary text-[14px] font-medium shrink-0">
                      <span className="hidden sm:inline">{channel.action}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform icon-directional" />
                    </div>
                  </a>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
