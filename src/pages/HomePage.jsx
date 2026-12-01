import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Blocks,
  CheckCircle2,
  Code2,
  Compass,
  Globe,
  Handshake,
  LayoutGrid,
  Lightbulb,
  Mail,
  Megaphone,
  MessageCircle,
  PenTool,
  Rocket,
  Send,
  Target,
  Terminal,
  TrendingUp,
  Users,
} from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { homeContent } from '../data/homeContent'
import { flagshipProject } from '../data/projects'
import { teamMembers } from '../data/team'
import { Badge, Button, Card, MetricBlock, SectionHeader } from '../components/ui'

const PILLAR_ICONS = {
  code: Code2,
  globe: Globe,
  layout: LayoutGrid,
  pen: PenTool,
  blocks: Blocks,
  megaphone: Megaphone,
  handshake: Handshake,
  target: Target,
  users: Users,
  chart: BarChart3,
  lightbulb: Lightbulb,
  compass: Compass,
  rocket: Rocket,
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function buildMailtoUrl({ recipient, name, org, email, scope }) {
  const to =
    recipient === 'ryad'
      ? teamMembers.ryad.contact.email
      : recipient === 'imad'
        ? teamMembers.imad.contact.email
        : `${teamMembers.ryad.contact.email},${teamMembers.imad.contact.email}`

  const subject = encodeURIComponent(`[R × I Inquiry] ${name}${org ? ` — ${org}` : ''}`)
  const body = encodeURIComponent(
    `Name: ${name}\n` +
      `Organization: ${org || 'N/A'}\n` +
      `Email: ${email}\n` +
      `Requested Lead: ${recipient}\n\n` +
      `Project Scope:\n${scope}`,
  )
  return `mailto:${to}?subject=${subject}&body=${body}`
}

export function HomePage() {
  const { language, isRTL } = useLanguage()
  const content = homeContent[language] || homeContent.en

  const [formState, setFormState] = useState({
    name: '',
    org: '',
    email: '',
    lead: 'both',
    scope: '',
  })
  const [errors, setErrors] = useState({})
  const [preparedMailto, setPreparedMailto] = useState('')

  function handleFieldChange(field, value) {
    setFormState((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  function handleFormSubmit(event) {
    event.preventDefault()
    const nextErrors = {}

    if (!formState.name.trim()) {
      nextErrors.name = content.contactCta.form.errors.name
    }
    if (!EMAIL_PATTERN.test(formState.email.trim())) {
      nextErrors.email = content.contactCta.form.errors.email
    }
    if (!formState.scope.trim()) {
      nextErrors.scope = content.contactCta.form.errors.scope
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    const mailtoUrl = buildMailtoUrl({
      recipient: formState.lead,
      name: formState.name.trim(),
      org: formState.org.trim(),
      email: formState.email.trim(),
      scope: formState.scope.trim(),
    })

    setPreparedMailto(mailtoUrl)
    window.location.href = mailtoUrl
  }

  return (
    <div className="flex flex-col w-full text-on-surface">
      {/* =========================================================
          1. HERO SECTION: Monumental Nocturne Editorial Composition
         ========================================================= */}
      <section className="relative w-full overflow-hidden bg-background px-margin md:px-margin-tablet lg:px-margin-desktop py-16 md:py-28 flex flex-col items-center justify-center text-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-135 h-80 md:w-220 md:h-120 bg-primary-container/15 rounded-full blur-[120px] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="relative z-10 max-w-4xl mx-auto flex flex-col items-center"
        >
          <Badge variant="accent" pulseDot className="mb-6">
            {content.hero.eyebrow}
          </Badge>

          <h1 className="font-heading editorial-display text-[36px] sm:text-[54px] md:text-[72px] font-semibold text-on-surface tracking-tight leading-[1.08] mb-2">
            {content.hero.headlineMain}
          </h1>

          <h2 className="font-heading editorial-display italic text-[24px] sm:text-[34px] md:text-[48px] font-normal text-on-surface-variant/90 leading-[1.18] mb-6">
            {content.hero.headlineAccent}
          </h2>

          <p className="text-[15px] md:text-[18px] leading-relaxed text-on-surface-variant max-w-2xl mx-auto mb-10">
            {content.hero.description}
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <Button to="/work" variant="primary" size="lg" className="w-full sm:w-auto group">
              <span>{content.hero.ctaPrimary}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 icon-directional" />
            </Button>
            <Button href="#contact" variant="ghost" size="lg" className="w-full sm:w-auto">
              {content.hero.ctaSecondary}
            </Button>
          </div>

          {/* Architectural Micro-Metric Matrix */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-14 pt-10 border-t border-outline-variant/25 w-full max-w-3xl text-start">
            {content.hero.metrics.map((item) => (
              <MetricBlock
                key={item.label}
                value={item.value}
                label={item.label}
                description={item.desc}
                tone={item.tone}
              />
            ))}
          </div>

          {/* Scroll Indicator */}
          <a
            href="#partnership"
            className="mt-12 flex flex-col items-center gap-2 opacity-70 hover:opacity-100 transition-opacity min-h-11 justify-center"
          >
            <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-outline">
              {content.hero.scrollLabel}
            </span>
            <div className="w-px h-8 bg-linear-to-b from-primary to-transparent" />
          </a>
        </motion.div>
      </section>

      {/* =========================================================
          2. MEET THE MINDS: Two Asymmetric Profile Dossiers
         ========================================================= */}
      <section
        id="partnership"
        className="w-full bg-surface px-margin md:px-margin-tablet lg:px-margin-desktop py-16 md:py-28"
      >
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            align="split"
            eyebrow={content.partnership.eyebrow}
            title={content.partnership.title}
            subtitle={content.partnership.subtitle}
            className="mb-14 md:mb-16"
          />

          <div className="space-y-12">
            {/* IMAD BLOCK */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45 }}
            >
              <Card
                tier="low"
                className="overflow-hidden border-outline-variant/30 hover:border-tertiary-container/60 shadow-xl"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  {/* Portrait */}
                  <div className="lg:col-span-5 relative min-h-85 sm:min-h-100 lg:min-h-full overflow-hidden bg-background">
                    <img
                      src={teamMembers.imad.portrait}
                      alt={teamMembers.imad.name[language]}
                      className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
                    />
                    <div
                      className={`absolute inset-0 bg-linear-to-t from-surface-container-low via-transparent to-transparent ${
                        isRTL
                          ? 'lg:bg-linear-to-l lg:from-transparent lg:to-surface-container-low'
                          : 'lg:bg-linear-to-r lg:from-transparent lg:to-surface-container-low'
                      }`}
                    />
                    <div className="absolute top-4 inset-s-4">
                      <Badge variant="tertiary">{content.partnership.imad.badge}</Badge>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="lg:col-span-7 p-6 md:p-10 lg:p-12 flex flex-col justify-between">
                    <div>
                      <span className="font-mono text-[11px] text-tertiary uppercase tracking-[0.14em] block mb-2">
                        {content.partnership.imad.eyebrow}
                      </span>
                      <h3 className="font-heading text-3xl md:text-4xl font-semibold text-on-surface tracking-tight mb-1">
                        {content.partnership.imad.name}
                      </h3>
                      <p className="text-[14px] font-medium text-secondary mb-6">
                        {content.partnership.imad.role}
                      </p>
                      <p className="text-[15px] text-on-surface-variant mb-8 leading-relaxed">
                        {content.partnership.imad.bio}
                      </p>

                      <div className="flex flex-wrap gap-2.5 mb-8">
                        {content.partnership.imad.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3.5 py-1.5 rounded-full bg-surface-container text-on-surface-variant font-mono text-[11px] border border-outline-variant/40"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-5 border-t border-outline-variant/25">
                      <Link
                        to="/imad"
                        className="inline-flex items-center gap-2 min-h-11 text-on-surface text-[14px] font-medium group hover:text-tertiary transition-colors"
                      >
                        <span>{content.partnership.imad.cta}</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 icon-directional" />
                      </Link>
                      <span className="font-mono text-[11px] text-outline uppercase">
                        {content.partnership.imad.meta}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* RYAD BLOCK */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45 }}
            >
              <Card
                tier="low"
                className="overflow-hidden border-outline-variant/30 hover:border-primary-container/60 shadow-xl"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  {/* Content */}
                  <div className="order-2 lg:order-1 lg:col-span-7 p-6 md:p-10 lg:p-12 flex flex-col justify-between">
                    <div>
                      <span className="font-mono text-[11px] text-primary uppercase tracking-[0.14em] block mb-2">
                        {content.partnership.ryad.eyebrow}
                      </span>
                      <h3 className="font-heading text-3xl md:text-4xl font-semibold text-on-surface tracking-tight mb-1">
                        {content.partnership.ryad.name}
                      </h3>
                      <p className="text-[14px] font-medium text-primary-fixed-dim mb-6">
                        {content.partnership.ryad.role}
                      </p>
                      <p className="text-[15px] text-on-surface-variant mb-8 leading-relaxed">
                        {content.partnership.ryad.bio}
                      </p>

                      <div className="flex flex-wrap gap-2.5 mb-8">
                        {content.partnership.ryad.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3.5 py-1.5 rounded-full bg-surface-container text-on-surface-variant font-mono text-[11px] border border-outline-variant/40"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-5 border-t border-outline-variant/25">
                      <Link
                        to="/ryad"
                        className="inline-flex items-center gap-2 min-h-11 text-on-surface text-[14px] font-medium group hover:text-primary transition-colors"
                      >
                        <span>{content.partnership.ryad.cta}</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 icon-directional" />
                      </Link>
                      <span className="font-mono text-[11px] text-outline uppercase">
                        {content.partnership.ryad.meta}
                      </span>
                    </div>
                  </div>

                  {/* Portrait */}
                  <div className="order-1 lg:order-2 lg:col-span-5 relative min-h-85 sm:min-h-100 lg:min-h-full overflow-hidden bg-background">
                    <img
                      src={teamMembers.ryad.portrait}
                      alt={teamMembers.ryad.name[language]}
                      className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                    />
                    <div
                      className={`absolute inset-0 bg-linear-to-b from-surface-container-low/50 via-transparent to-transparent ${
                        isRTL
                          ? 'lg:bg-linear-to-r lg:from-transparent lg:to-surface-container-low'
                          : 'lg:bg-linear-to-l lg:from-transparent lg:to-surface-container-low'
                      }`}
                    />
                    <div className="absolute top-4 inset-e-4">
                      <Badge variant="accent">{content.partnership.ryad.badge}</Badge>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================
          3. WHAT WE DO: Dual-Pillar Service Grid
         ========================================================= */}
      <section className="w-full bg-background px-margin md:px-margin-tablet lg:px-margin-desktop py-16 md:py-28 border-y border-outline-variant/25">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            align="center"
            eyebrow={content.pillars.eyebrow}
            title={content.pillars.title}
            subtitle={content.pillars.subtitle}
            className="mb-14 md:mb-16"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            {/* Pillar 1: Technology */}
            <Card tier="low" className="p-6 md:p-8 border-outline-variant/30 hover:border-primary/40">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center border border-outline-variant/40 text-primary shrink-0">
                  <Terminal className="w-6 h-6" />
                </div>
                <div>
                  <span className="font-mono text-[11px] text-primary uppercase tracking-[0.14em] block">
                    {content.pillars.technology.domain}
                  </span>
                  <h3 className="font-heading text-2xl font-semibold text-on-surface">
                    {content.pillars.technology.title}
                  </h3>
                </div>
              </div>

              <p className="text-[13px] leading-relaxed text-on-surface-variant mb-7 pb-4 border-b border-outline-variant/25">
                {content.pillars.technology.subtitle}
              </p>

              <div className="space-y-3.5">
                {content.pillars.technology.items.map((item) => {
                  const Icon = PILLAR_ICONS[item.icon] || Code2
                  return (
                    <div
                      key={item.num}
                      className="p-4 rounded-lg bg-surface-container/60 hover:bg-surface-container border border-outline-variant/25 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-heading text-[15px] font-semibold text-on-surface flex items-center gap-2">
                          <span className="text-xs text-primary ltr-preserve">{item.num}</span>
                          <span>{item.title}</span>
                        </span>
                        <Icon className="w-4 h-4 text-outline shrink-0" />
                      </div>
                      <p className="text-[13px] leading-relaxed text-on-surface-variant">
                        {item.desc}
                      </p>
                    </div>
                  )
                })}
              </div>
            </Card>

            {/* Pillar 2: Business */}
            <Card tier="low" className="p-6 md:p-8 border-outline-variant/30 hover:border-tertiary/40">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center border border-outline-variant/40 text-tertiary shrink-0">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <span className="font-mono text-[11px] text-tertiary uppercase tracking-[0.14em] block">
                    {content.pillars.business.domain}
                  </span>
                  <h3 className="font-heading text-2xl font-semibold text-on-surface">
                    {content.pillars.business.title}
                  </h3>
                </div>
              </div>

              <p className="text-[13px] leading-relaxed text-on-surface-variant mb-7 pb-4 border-b border-outline-variant/25">
                {content.pillars.business.subtitle}
              </p>

              <div className="space-y-3.5">
                {content.pillars.business.items.map((item) => {
                  const Icon = PILLAR_ICONS[item.icon] || TrendingUp
                  return (
                    <div
                      key={item.num}
                      className="p-4 rounded-lg bg-surface-container/60 hover:bg-surface-container border border-outline-variant/25 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-heading text-[15px] font-semibold text-on-surface flex items-center gap-2">
                          <span className="text-xs text-tertiary ltr-preserve">{item.num}</span>
                          <span>{item.title}</span>
                        </span>
                        <Icon className="w-4 h-4 text-outline shrink-0" />
                      </div>
                      <p className="text-[13px] leading-relaxed text-on-surface-variant">
                        {item.desc}
                      </p>
                    </div>
                  )
                })}
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* =========================================================
          4. FEATURED PROJECT: Cellular Voyages & Immo
         ========================================================= */}
      <section
        id="work"
        className="w-full bg-surface px-margin md:px-margin-tablet lg:px-margin-desktop py-16 md:py-28"
      >
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            align="split"
            eyebrow={content.featured.eyebrow}
            title={content.featured.title}
            subtitle={content.featured.subtitle}
            className="mb-10 md:mb-12"
          />

          <Card tier="low" className="overflow-hidden border-outline-variant/30 shadow-2xl">
            {/* Villa Hero Banner */}
            <div className="relative w-full aspect-16/10 sm:aspect-video md:aspect-21/9 overflow-hidden bg-background">
              <img
                src={flagshipProject.images.villa}
                alt={content.featured.imageAlt}
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-surface-container-low via-surface-container-low/30 to-transparent" />

              <div className="absolute top-4 inset-s-4 flex flex-wrap gap-2">
                <Badge variant="accent">{content.featured.tagCategory}</Badge>
                <Badge variant="default" className="hidden sm:inline-flex">
                  {content.featured.tagLocation}
                </Badge>
              </div>

              <div className="absolute bottom-4 inset-x-4 md:bottom-6 md:inset-x-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="max-w-xl">
                  <span className="font-mono text-[11px] text-primary uppercase tracking-[0.12em] block mb-1">
                    {content.featured.deliverableEyebrow}
                  </span>
                  <p className="font-heading text-xl sm:text-2xl text-on-surface font-medium">
                    {content.featured.deliverableTitle}
                  </p>
                </div>
                <Button
                  href={flagshipProject.liveUrl}
                  external
                  variant="primary"
                  size="md"
                  className="w-full sm:w-auto"
                >
                  <span>{content.featured.visitCta}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Case Study Breakdown */}
            <div className="p-6 md:p-10 lg:p-12 space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                <div className="md:col-span-4">
                  <span className="font-mono text-[11px] text-outline uppercase tracking-[0.14em] block mb-2">
                    {content.featured.contextEyebrow}
                  </span>
                  <h3 className="font-heading text-xl font-medium text-on-surface mb-2">
                    {content.featured.contextTitle}
                  </h3>
                  <p className="text-[13px] leading-relaxed text-on-surface-variant">
                    {content.featured.contextDesc}
                  </p>
                </div>

                <div className="md:col-span-8 bg-surface-container/50 p-6 rounded-lg border border-outline-variant/25">
                  <span className="font-mono text-[11px] text-primary uppercase tracking-[0.14em] block mb-4">
                    {content.featured.directivesLabel}
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    {content.featured.directives.map((dir) => (
                      <div key={dir.num}>
                        <span
                          className={`font-heading text-2xl font-semibold block ${
                            dir.tone === 'tertiary'
                              ? 'text-tertiary'
                              : dir.tone === 'primary'
                                ? 'text-primary'
                                : 'text-on-surface'
                          }`}
                        >
                          {dir.num}
                        </span>
                        <span className="text-[14px] font-medium text-on-surface block mt-1">
                          {dir.title}
                        </span>
                        <span className="text-[13px] text-on-surface-variant block mt-1 leading-relaxed">
                          {dir.desc}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Dual Execution Split */}
              <div className="pt-8 border-t border-outline-variant/25">
                <span className="font-mono text-[11px] text-outline uppercase tracking-[0.14em] block mb-6">
                  {content.featured.executionLabel}
                </span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-6 rounded-lg bg-surface-container border border-outline-variant/30 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="w-2 h-2 rounded-full bg-primary" />
                        <span className="font-mono text-[11px] text-primary uppercase">
                          {content.featured.ryadExec.eyebrow}
                        </span>
                      </div>
                      <h4 className="font-heading text-lg font-medium text-on-surface mb-2.5">
                        {content.featured.ryadExec.title}
                      </h4>
                      <p className="text-[13px] text-on-surface-variant leading-relaxed mb-4">
                        {content.featured.ryadExec.desc}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-outline">
                      {content.featured.ryadExec.tags.map((tag, idx) => (
                        <span key={tag} className="inline-flex items-center gap-2">
                          {idx > 0 && <span>•</span>}
                          <span>{tag}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-6 rounded-lg bg-surface-container border border-outline-variant/30 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="w-2 h-2 rounded-full bg-tertiary" />
                        <span className="font-mono text-[11px] text-tertiary uppercase">
                          {content.featured.imadExec.eyebrow}
                        </span>
                      </div>
                      <h4 className="font-heading text-lg font-medium text-on-surface mb-2.5">
                        {content.featured.imadExec.title}
                      </h4>
                      <p className="text-[13px] text-on-surface-variant leading-relaxed mb-4">
                        {content.featured.imadExec.desc}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-outline">
                      {content.featured.imadExec.tags.map((tag, idx) => (
                        <span key={tag} className="inline-flex items-center gap-2">
                          {idx > 0 && <span>•</span>}
                          <span>{tag}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Meta Bar */}
              <div className="p-4 rounded-lg bg-background/90 border border-outline-variant/30 flex flex-col md:flex-row md:items-center justify-between gap-4 text-[13px]">
                <div className="flex items-center gap-2.5 text-on-surface font-medium">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  <span>{content.featured.metaBar.client}</span>
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-on-surface-variant">
                  <span>{content.featured.metaBar.location}</span>
                  <span className="hidden sm:inline text-outline">•</span>
                  <span>{content.featured.metaBar.scope}</span>
                </div>
                <Link
                  to="/work"
                  className="text-primary hover:underline inline-flex items-center gap-1.5 font-medium min-h-11 md:min-h-0"
                >
                  <span>{content.featured.metaBar.cta}</span>
                  <ArrowRight className="w-4 h-4 icon-directional" />
                </Link>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* =========================================================
          5. OUR APPROACH: Four-Step Methodology
         ========================================================= */}
      <section className="w-full bg-background px-margin md:px-margin-tablet lg:px-margin-desktop py-16 md:py-28 border-t border-outline-variant/25">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            eyebrow={content.approach.eyebrow}
            title={content.approach.title}
            subtitle={content.approach.subtitle}
            className="mb-14 md:mb-16"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {content.approach.steps.map((step) => {
              const Icon = PILLAR_ICONS[step.icon] || Lightbulb
              return (
                <Card
                  key={step.num}
                  tier="low"
                  className="p-6 border-outline-variant/30 hover:border-primary/50 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-heading text-3xl text-primary font-semibold ltr-preserve">
                        {step.num}
                      </span>
                      <span className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-outline">
                        <Icon className="w-4 h-4" />
                      </span>
                    </div>
                    <h3 className="font-heading text-lg font-medium text-on-surface mb-2">
                      {step.title}
                    </h3>
                    <p className="text-[13px] text-on-surface-variant leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] text-outline uppercase tracking-wider block mt-8 pt-4 border-t border-outline-variant/20">
                    {step.tag}
                  </span>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          6. CONTACT CTA & DIRECT STUDIO DISPATCH
         ========================================================= */}
      <section
        id="contact"
        className="w-full bg-surface px-margin md:px-margin-tablet lg:px-margin-desktop py-16 md:py-28 relative overflow-hidden"
      >
        <div className="absolute -bottom-20 inset-e-1/4 w-125 h-75 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          <SectionHeader
            eyebrow={content.contactCta.eyebrow}
            title={content.contactCta.title}
            subtitle={content.contactCta.subtitle}
            className="mb-12 md:mb-16"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Dual Direct Founder Channels */}
            <div className="lg:col-span-5 min-w-0 space-y-6">
              {/* Imad Channel Card */}
              <Card
                tier="low"
                className="p-6 border-outline-variant/30 hover:border-tertiary-container"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-surface-container shrink-0 border border-border">
                    <img
                      src={teamMembers.imad.portrait}
                      alt={teamMembers.imad.name[language]}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <span className="font-mono text-[11px] text-tertiary uppercase block">
                      {content.contactCta.imadCard.eyebrow}
                    </span>
                    <h3 className="font-heading text-lg font-semibold text-on-surface">
                      {content.contactCta.imadCard.name}
                    </h3>
                  </div>
                </div>
                <p className="text-[13px] text-on-surface-variant mb-4 leading-relaxed">
                  {content.contactCta.imadCard.desc}
                </p>
                <div className="space-y-1.5 pt-3 border-t border-outline-variant/25">
                  <a
                    href={`mailto:${teamMembers.imad.contact.email}`}
                    className="min-h-11 flex items-center justify-between gap-2 text-[13px] text-on-surface hover:text-tertiary transition-colors"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <Mail className="w-4 h-4 text-tertiary shrink-0" />
                      <span className="truncate ltr-preserve">
                        {teamMembers.imad.contact.email}
                      </span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0 icon-directional" />
                  </a>
                  <a
                    href={teamMembers.imad.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-11 flex items-center justify-between gap-2 text-[13px] text-on-surface hover:text-tertiary transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <MessageCircle className="w-4 h-4 text-tertiary shrink-0" />
                      <span>{content.contactCta.imadCard.whatsappLabel}</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>
              </Card>

              {/* Ryad Channel Card */}
              <Card
                tier="low"
                className="p-6 border-outline-variant/30 hover:border-primary-container"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-surface-container shrink-0 border border-border">
                    <img
                      src={teamMembers.ryad.portrait}
                      alt={teamMembers.ryad.name[language]}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div>
                    <span className="font-mono text-[11px] text-primary uppercase block">
                      {content.contactCta.ryadCard.eyebrow}
                    </span>
                    <h3 className="font-heading text-lg font-semibold text-on-surface">
                      {content.contactCta.ryadCard.name}
                    </h3>
                  </div>
                </div>
                <p className="text-[13px] text-on-surface-variant mb-4 leading-relaxed">
                  {content.contactCta.ryadCard.desc}
                </p>
                <div className="space-y-1.5 pt-3 border-t border-outline-variant/25">
                  <a
                    href={`mailto:${teamMembers.ryad.contact.email}`}
                    className="min-h-11 flex items-center justify-between gap-2 text-[13px] text-on-surface hover:text-primary transition-colors"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <Mail className="w-4 h-4 text-primary shrink-0" />
                      <span className="truncate ltr-preserve">
                        {teamMembers.ryad.contact.email}
                      </span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0 icon-directional" />
                  </a>
                  <a
                    href={teamMembers.ryad.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-11 flex items-center justify-between gap-2 text-[13px] text-on-surface hover:text-primary transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <MessageCircle className="w-4 h-4 text-primary shrink-0" />
                      <span>{content.contactCta.ryadCard.whatsappLabel}</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>
              </Card>
            </div>

            {/* Right: Studio Dispatch Form (Honest mailto preparation) */}
            <Card tier="low" className="lg:col-span-7 p-6 md:p-10 border-outline-variant/30 shadow-2xl">
              <div className="mb-6">
                <span className="font-mono text-[11px] text-outline uppercase tracking-wider block mb-1">
                  {content.contactCta.form.eyebrow}
                </span>
                <h3 className="font-heading text-2xl font-medium text-on-surface">
                  {content.contactCta.form.title}
                </h3>
              </div>

              <form onSubmit={handleFormSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="home-name"
                      className="block font-mono text-[11px] text-on-surface-variant uppercase tracking-wider mb-2"
                    >
                      {content.contactCta.form.nameLabel}
                    </label>
                    <input
                      id="home-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      placeholder={content.contactCta.form.namePlaceholder}
                      className="w-full min-h-[48px] px-4 py-3 rounded-lg bg-surface-container border border-border text-on-surface placeholder:text-outline text-[16px] sm:text-[14px] focus:outline-none focus:border-accent transition-colors"
                    />
                    {errors.name && (
                      <p className="text-[12px] text-error mt-1.5">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="home-org"
                      className="block font-mono text-[11px] text-on-surface-variant uppercase tracking-wider mb-2"
                    >
                      {content.contactCta.form.orgLabel}
                    </label>
                    <input
                      id="home-org"
                      type="text"
                      value={formState.org}
                      onChange={(e) => handleFieldChange('org', e.target.value)}
                      placeholder={content.contactCta.form.orgPlaceholder}
                      className="w-full min-h-[48px] px-4 py-3 rounded-lg bg-surface-container border border-border text-on-surface placeholder:text-outline text-[16px] sm:text-[14px] focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="home-email"
                    className="block font-mono text-[11px] text-on-surface-variant uppercase tracking-wider mb-2"
                  >
                    {content.contactCta.form.emailLabel}
                  </label>
                  <input
                    id="home-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    placeholder={content.contactCta.form.emailPlaceholder}
                    className="w-full min-h-[48px] px-4 py-3 rounded-lg bg-surface-container border border-border text-on-surface placeholder:text-outline text-[16px] sm:text-[14px] focus:outline-none focus:border-accent transition-colors"
                  />
                  {errors.email && (
                    <p className="text-[12px] text-error mt-1.5">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="home-lead"
                    className="block font-mono text-[11px] text-on-surface-variant uppercase tracking-wider mb-2"
                  >
                    {content.contactCta.form.leadLabel}
                  </label>
                  <select
                    id="home-lead"
                    value={formState.lead}
                    onChange={(e) => handleFieldChange('lead', e.target.value)}
                    className="w-full min-h-[48px] px-4 py-3 rounded-lg bg-surface-container border border-border text-on-surface text-[16px] sm:text-[14px] focus:outline-none focus:border-accent transition-colors"
                  >
                    <option value="both">{content.contactCta.form.leadOptions.both}</option>
                    <option value="ryad">{content.contactCta.form.leadOptions.ryad}</option>
                    <option value="imad">{content.contactCta.form.leadOptions.imad}</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="home-scope"
                    className="block font-mono text-[11px] text-on-surface-variant uppercase tracking-wider mb-2"
                  >
                    {content.contactCta.form.scopeLabel}
                  </label>
                  <textarea
                    id="home-scope"
                    rows={4}
                    required
                    value={formState.scope}
                    onChange={(e) => handleFieldChange('scope', e.target.value)}
                    placeholder={content.contactCta.form.scopePlaceholder}
                    className="w-full px-4 py-3 rounded-lg bg-surface-container border border-border text-on-surface placeholder:text-outline text-[16px] sm:text-[14px] focus:outline-none focus:border-accent transition-colors resize-y"
                  />
                  {errors.scope && (
                    <p className="text-[12px] text-error mt-1.5">{errors.scope}</p>
                  )}
                </div>

                <div className="pt-2">
                  <Button type="submit" variant="primary" size="lg" className="w-full">
                    <span>{content.contactCta.form.submitLabel}</span>
                    <Send className="w-4 h-4 icon-directional" />
                  </Button>
                </div>

                {preparedMailto && (
                  <div className="p-4 rounded-lg bg-surface-container border border-primary/40 space-y-3">
                    <div className="text-[14px] font-semibold text-primary">
                      {content.contactCta.form.noticeTitle}
                    </div>
                    <p className="text-[13px] text-on-surface-variant leading-relaxed">
                      {content.contactCta.form.noticeBody}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <Button href={preparedMailto} variant="subtle" size="sm">
                        <Mail className="w-4 h-4" />
                        <span>{content.contactCta.form.openMailCta}</span>
                      </Button>
                      <Button
                        href={teamMembers.ryad.contact.whatsappUrl}
                        external
                        variant="ghost"
                        size="sm"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>{content.contactCta.ryadCard.name}</span>
                      </Button>
                      <Button
                        href={teamMembers.imad.contact.whatsappUrl}
                        external
                        variant="ghost"
                        size="sm"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>{content.contactCta.imadCard.name}</span>
                      </Button>
                    </div>
                  </div>
                )}
              </form>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
