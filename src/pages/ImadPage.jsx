import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  Globe,
  Handshake,
  Headphones,
  Mail,
  Megaphone,
  MessageCircle,
  RefreshCw,
  Route,
  Send,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react'
import monogramImg from '../assets/branding/r-x-i-monogram.png'
import { useLanguage } from '../context/useLanguage'
import { imadContent } from '../data/imadContent'
import { flagshipProject } from '../data/projects'
import { teamMembers } from '../data/team'
import { Badge, Button, Card } from '../components/ui'

const EXPERTISE_ICONS = {
  megaphone: Megaphone,
  trending: TrendingUp,
  handshake: Handshake,
  target: Target,
  users: Users,
  chart: BarChart3,
}

const CONTRIBUTION_ICONS = {
  globe: Globe,
  route: Route,
  headset: Headphones,
  sync: RefreshCw,
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function LinkedInMark({ className = 'w-5 h-5' }) {
  return (
    <svg className={`${className} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.25a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28Z" />
    </svg>
  )
}

function buildImadMailto({ name, org, email, nature, scope }) {
  const subject = encodeURIComponent(`[R × I / Imad] ${nature} — ${name}`)
  const body = encodeURIComponent(
    `Name: ${name}\n` +
      `Company / Venture: ${org || 'N/A'}\n` +
      `Email: ${email}\n` +
      `Nature of Inquiry: ${nature}\n\n` +
      `Project Scope & Objectives:\n${scope}`,
  )
  return `mailto:${teamMembers.imad.contact.email}?subject=${subject}&body=${body}`
}

export function ImadPage() {
  const { language } = useLanguage()
  const content = imadContent[language] || imadContent.en
  const imad = teamMembers.imad

  const [formState, setFormState] = useState({
    name: '',
    org: '',
    email: '',
    nature: 'strategy',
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
      nextErrors.name = content.contact.form.errors.name
    }
    if (!EMAIL_PATTERN.test(formState.email.trim())) {
      nextErrors.email = content.contact.form.errors.email
    }
    if (!formState.scope.trim()) {
      nextErrors.scope = content.contact.form.errors.scope
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    const natureLabel =
      content.contact.form.natureOptions[formState.nature] || formState.nature
    const mailtoUrl = buildImadMailto({
      name: formState.name.trim(),
      org: formState.org.trim(),
      email: formState.email.trim(),
      nature: natureLabel,
      scope: formState.scope.trim(),
    })

    setPreparedMailto(mailtoUrl)
    window.location.href = mailtoUrl
  }

  return (
    <div className="flex flex-col w-full text-on-surface">
      {/* ========================================================
          1. PERSONAL HERO
         ======================================================== */}
      <section className="relative w-full bg-surface overflow-hidden">
        <div className="absolute -top-32 -inset-s-32 w-96 h-96 rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
        <div className="absolute top-1/2 inset-e-0 w-125 h-125 rounded-full bg-primary-container/10 blur-[150px] pointer-events-none" />

        <div className="w-full max-w-7xl mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop py-12 md:py-16 lg:py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Editorial Positioning */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="lg:col-span-7 flex flex-col space-y-6"
            >
              <Badge variant="tertiary" pulseDot dotColor="bg-primary" className="w-fit">
                {content.hero.badge}
              </Badge>

              <h1 className="font-heading editorial-display text-[36px] sm:text-[48px] md:text-[68px] font-semibold text-on-surface tracking-tight leading-[1.08]">
                {content.hero.headlineBefore}{' '}
                <span className="italic font-normal text-primary underline decoration-primary/40 decoration-1 underline-offset-8">
                  {content.hero.headlineAccent}
                </span>
              </h1>

              <p className="text-[16px] md:text-[18px] text-on-surface-variant max-w-2xl leading-relaxed">
                {content.hero.lead}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Button href="#expertise" variant="primary" size="lg">
                  <span>{content.hero.ctaExpertise}</span>
                  <ArrowDown className="w-4 h-4" />
                </Button>
                <Button href="#contact" variant="ghost" size="lg">
                  <span>{content.hero.ctaContact}</span>
                  <ArrowRight className="w-4 h-4 icon-directional" />
                </Button>
              </div>

              {/* Dossier Metadata Pill Bar */}
              <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3 rounded-lg bg-surface-container-low border border-outline-variant/25 flex flex-col justify-center">
                  <span className="font-mono text-[10px] text-outline uppercase tracking-wider">
                    {content.hero.meta.locationLabel}
                  </span>
                  <span className="text-[13px] text-on-surface font-medium mt-1">
                    {content.hero.meta.locationValue}
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-surface-container-low border border-outline-variant/25 flex flex-col justify-center">
                  <span className="font-mono text-[10px] text-outline uppercase tracking-wider">
                    {content.hero.meta.disciplineLabel}
                  </span>
                  <span className="text-[13px] text-on-surface font-medium mt-1">
                    {content.hero.meta.disciplineValue}
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-surface-container-low border border-outline-variant/25 flex flex-col justify-center">
                  <span className="font-mono text-[10px] text-outline uppercase tracking-wider">
                    {content.hero.meta.statusLabel}
                  </span>
                  <span className="text-[13px] text-primary font-medium mt-1 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                    <span>{content.hero.meta.statusValue}</span>
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Imad's Verified Editorial Portrait Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="lg:col-span-5 relative flex justify-center lg:justify-end"
            >
              <div className="relative w-full max-w-md bg-surface-container rounded-xl p-2 border border-border/80 shadow-2xl">
                <div className="absolute -inset-1 bg-linear-to-tr from-primary/20 via-transparent to-primary/10 rounded-xl blur-lg pointer-events-none" />

                <div className="relative w-full overflow-hidden rounded-lg bg-background">
                  {/* Top Dossier Bar */}
                  <div className="flex items-center justify-between px-4 py-2.5 bg-surface-container-high/90 backdrop-blur-md">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-primary" />
                      <span className="font-mono text-[10px] text-on-surface tracking-wider uppercase">
                        {content.hero.dossierTag}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-tertiary ltr-preserve">
                      {content.hero.dossierFile}
                    </span>
                  </div>

                  {/* Portrait */}
                  <div className="relative aspect-4/5 w-full overflow-hidden bg-background">
                    <img
                      src={imad.portrait}
                      alt={content.hero.portraitAlt}
                      className="w-full h-full object-cover object-top hover:scale-[1.02] transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent opacity-80 pointer-events-none" />
                  </div>

                  {/* Bottom Card Strip */}
                  <div className="p-4 bg-surface-container-high flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="font-heading text-xl font-semibold text-on-surface truncate">
                        {imad.name[language]}
                      </div>
                      <div className="text-[13px] text-tertiary truncate">
                        {content.hero.cardRole}
                      </div>
                    </div>
                    <a
                      href={imad.contact.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={content.hero.linkedinTitle}
                      aria-label={content.hero.linkedinTitle}
                      className="w-11 h-11 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shadow-md hover:bg-primary transition-colors shrink-0"
                    >
                      <LinkedInMark className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========================================================
          2. ABOUT ME ("A little about me.")
         ======================================================== */}
      <section className="w-full bg-background py-16 lg:py-24 border-t border-outline-variant/20">
        <div className="w-full max-w-7xl mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Title & R × I Synergy Badge */}
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2">
                <span className="font-heading text-2xl text-primary font-semibold ltr-preserve">
                  {content.about.index}
                </span>
                <span className="font-mono text-[11px] text-outline uppercase tracking-widest">
                  / {content.about.eyebrow}
                </span>
              </div>
              <h2 className="font-heading editorial-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-on-surface tracking-tight">
                {content.about.title}
              </h2>
              <p className="text-[15px] text-tertiary leading-relaxed">
                {content.about.subtitle}
              </p>

              <div className="pt-2">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-surface-container-low border border-outline-variant/30 max-w-sm">
                  <img
                    src={monogramImg}
                    alt="R × I"
                    className="h-9 w-auto object-contain shrink-0 ltr-preserve"
                  />
                  <div className="text-[12px] text-on-surface-variant leading-snug">
                    <span className="font-semibold text-on-surface block">
                      {content.about.synergyTitle}
                    </span>
                    <span>{content.about.synergyDesc}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Narrative & Commercial Config Object */}
            <div className="lg:col-span-7 min-w-0 space-y-6">
              <Card tier="low" className="p-6 md:p-8 space-y-5">
                <p className="text-[16px] md:text-[18px] text-on-surface leading-relaxed">
                  {content.about.bio}
                </p>
                <div className="flex flex-wrap gap-2">
                  {content.about.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-surface-container-high text-primary font-mono text-[11px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Card>

              <div className="rounded-xl overflow-hidden bg-surface-container border border-border/80 shadow-xl ltr-preserve">
                <div className="flex items-center justify-between px-4 py-3 bg-surface-container-high border-b border-outline-variant/25">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-error/70 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-tertiary-container/70 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-primary/70 inline-block" />
                    <span className="font-mono text-[11px] text-outline ms-2">
                      {content.about.codeFile}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-primary uppercase">
                    {content.about.codeStatus}
                  </span>
                </div>
                <pre className="p-5 md:p-6 text-[12px] sm:text-[13px] font-mono text-secondary overflow-x-auto leading-relaxed">
                  <code>
                    <span className="text-primary font-semibold">const</span>{' '}
                    <span className="text-on-surface">commercialLead</span> = {'{\n'}
                    {'  '}
                    <span className="text-tertiary">name</span>:{' '}
                    <span className="text-primary">"Imad Souak"</span>,{'\n'}
                    {'  '}
                    <span className="text-tertiary">role</span>:{' '}
                    <span className="text-primary">"Marketing &amp; Business Development Lead"</span>,
                    {'\n'}
                    {'  '}
                    <span className="text-tertiary">focus</span>: [{'\n'}
                    {'    '}
                    <span className="text-primary">"Client Acquisition"</span>,{'\n'}
                    {'    '}
                    <span className="text-primary">"Market Positioning"</span>,{'\n'}
                    {'    '}
                    <span className="text-primary">"Commercial Funnels"</span>
                    {'\n  '}],{'\n'}
                    {'  '}
                    <span className="text-tertiary">partnership</span>:{' '}
                    <span className="text-primary">"R × I Collaborative Studio"</span>,{'\n'}
                    {'  '}
                    <span className="text-tertiary">mandate</span>:{' '}
                    <span className="text-primary">
                      "Translating digital capability into commercial scale"
                    </span>
                    {'\n}'};
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          3. AREAS OF EXPERTISE (3x2 Grid)
         ======================================================== */}
      <section id="expertise" className="w-full bg-surface py-16 lg:py-24">
        <div className="w-full max-w-7xl mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop">
          <div className="flex flex-col space-y-3 mb-12 max-w-3xl">
            <div className="inline-flex items-center gap-2">
              <span className="font-heading text-2xl text-primary font-semibold ltr-preserve">
                {content.expertise.index}
              </span>
              <span className="font-mono text-[11px] text-outline uppercase tracking-widest">
                / {content.expertise.eyebrow}
              </span>
            </div>
            <h2 className="font-heading editorial-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-on-surface tracking-tight">
              {content.expertise.title}
            </h2>
            <p className="text-[16px] md:text-[18px] text-on-surface-variant leading-relaxed">
              {content.expertise.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {content.expertise.items.map((item) => {
              const Icon = EXPERTISE_ICONS[item.icon] || Megaphone
              return (
                <Card
                  key={item.num}
                  tier="base"
                  className="group p-6 hover:bg-surface-container-high"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-lg bg-surface-container-high text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-on-primary transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-[11px] text-outline group-hover:text-primary transition-colors uppercase">
                      {content.expertise.domainPrefix} {item.num}
                    </span>
                  </div>
                  <h3 className="font-heading text-2xl font-semibold text-on-surface mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[14px] text-on-surface-variant leading-relaxed">
                    {item.desc}
                  </p>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* ========================================================
          4. PROFESSIONAL JOURNEY (Timeline)
         ======================================================== */}
      <section className="w-full bg-background py-16 lg:py-24 border-y border-outline-variant/20">
        <div className="w-full max-w-4xl mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop">
          <div className="flex flex-col space-y-3 mb-12 text-center items-center">
            <div className="inline-flex items-center gap-2">
              <span className="font-heading text-2xl text-primary font-semibold ltr-preserve">
                {content.journey.index}
              </span>
              <span className="font-mono text-[11px] text-outline uppercase tracking-widest">
                / {content.journey.eyebrow}
              </span>
            </div>
            <h2 className="font-heading editorial-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-on-surface tracking-tight">
              {content.journey.title}
            </h2>
            <p className="text-[15px] text-on-surface-variant max-w-xl leading-relaxed">
              {content.journey.subtitle}
            </p>
          </div>

          <div className="relative ps-6 md:ps-10 space-y-8 before:content-[''] before:absolute before:inset-s-2.5 md:before:inset-s-4 before:top-3 before:bottom-3 before:w-0.5 before:bg-outline-variant/40">
            {content.journey.items.map((item) => (
              <div key={item.title} className="relative group">
                <div className="absolute -inset-s-7.5 md:-inset-s-9.5 top-1.5 w-6 h-6 rounded-full bg-background flex items-center justify-center">
                  <span
                    className={`rounded-full ${
                      item.active
                        ? 'w-3 h-3 bg-primary ring-4 ring-primary/20'
                        : 'w-2.5 h-2.5 bg-secondary'
                    }`}
                  />
                </div>

                <Card
                  tier={item.active ? 'base' : 'low'}
                  className="p-6 group-hover:bg-surface-container-high"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <span
                      className={`font-mono text-[11px] px-2.5 py-1 rounded-full uppercase ${
                        item.active
                          ? 'bg-primary-container text-on-primary-container font-semibold'
                          : 'bg-surface-container-high text-on-surface-variant'
                      }`}
                    >
                      {item.badge}
                    </span>
                    <span
                      className={`font-mono text-[11px] ${
                        item.active ? 'text-tertiary' : 'text-outline'
                      }`}
                    >
                      {item.period}
                    </span>
                  </div>

                  <h3 className="font-heading text-2xl font-medium text-on-surface">
                    {item.title}
                  </h3>
                  <div
                    className={`text-[13px] font-medium mb-3 ${
                      item.active ? 'text-primary' : 'text-tertiary'
                    }`}
                  >
                    {item.org}
                  </div>
                  <p className="text-[14px] text-on-surface-variant leading-relaxed">
                    {item.desc}
                  </p>

                  {item.tags.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-outline-variant/20 flex flex-wrap gap-2 font-mono text-[11px] text-outline">
                      {item.tags.map((tag) => (
                        <span key={tag} className="px-2.5 py-0.5 rounded bg-background">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          5. COLLABORATIVE PROJECT ("Turning opportunities...")
         ======================================================== */}
      <section className="w-full bg-surface py-16 lg:py-24">
        <div className="w-full max-w-7xl mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop">
          <div className="flex flex-col space-y-3 mb-12 max-w-3xl">
            <div className="inline-flex items-center gap-2">
              <span className="font-heading text-2xl text-primary font-semibold ltr-preserve">
                {content.project.index}
              </span>
              <span className="font-mono text-[11px] text-outline uppercase tracking-widest">
                / {content.project.eyebrow}
              </span>
            </div>
            <h2 className="font-heading editorial-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-on-surface tracking-tight">
              {content.project.title}
            </h2>
            <p className="text-[16px] md:text-[18px] text-on-surface-variant leading-relaxed">
              {content.project.subtitle}
            </p>
          </div>

          <Card tier="base" className="rounded-2xl overflow-hidden shadow-2xl">
            <div className="relative w-full h-72 sm:h-96 md:h-115 overflow-hidden bg-background group">
              <img
                src={flagshipProject.images.villa}
                alt={content.project.imageAlt}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-linear-to-t from-surface-container via-surface-container/30 to-transparent pointer-events-none" />

              <div className="absolute top-5 inset-s-5 max-w-[calc(100%-2.5rem)]">
                <Badge variant="accent" pulseDot dotColor="bg-primary">
                  {content.project.flagshipBadge}
                </Badge>
              </div>

              <a
                href={flagshipProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-5 inset-e-5 hidden sm:inline-flex items-center gap-2 min-h-11 px-4 py-2 rounded-lg bg-background/85 backdrop-blur-md text-on-surface hover:text-primary text-[13px] font-medium border border-border/70 shadow-xl transition-colors"
              >
                <span className="ltr-preserve">{flagshipProject.displayDomain}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="p-6 md:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                {/* Client Overview */}
                <div className="lg:col-span-5 space-y-4">
                  <div>
                    <span className="font-mono text-[11px] text-primary tracking-widest uppercase">
                      {content.project.category}
                    </span>
                    <h3 className="font-heading text-2xl md:text-3xl font-semibold text-on-surface mt-1">
                      {content.project.name}
                    </h3>
                  </div>

                  <p className="text-[15px] text-on-surface-variant leading-relaxed">
                    {content.project.desc}
                  </p>

                  <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/25 space-y-1.5">
                    <div className="font-mono text-[11px] text-tertiary uppercase">
                      {content.project.mandateTitle}
                    </div>
                    <p className="text-[13px] text-on-surface leading-relaxed">
                      {content.project.mandateDesc}
                    </p>
                  </div>

                  <div className="pt-1">
                    <Button href={flagshipProject.liveUrl} external variant="primary" size="md">
                      <span>{content.project.visitCta}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Strategic Contributions 2x2 */}
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {content.project.contributions.map((contrib) => {
                    const Icon = CONTRIBUTION_ICONS[contrib.icon] || Globe
                    return (
                      <div
                        key={contrib.title}
                        className="p-5 rounded-xl bg-surface-container-high border border-outline-variant/25"
                      >
                        <div className="flex items-center gap-2 mb-2 text-primary">
                          <Icon className="w-4 h-4 shrink-0" />
                          <span className="font-mono text-[11px] uppercase">
                            {contrib.eyebrow}
                          </span>
                        </div>
                        <h4 className="text-[16px] font-semibold text-on-surface mb-1">
                          {contrib.title}
                        </h4>
                        <p className="text-[13px] text-on-surface-variant leading-relaxed">
                          {contrib.desc}
                        </p>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* ========================================================
          6. PROFESSIONAL NETWORK (LinkedIn Spotlight)
         ======================================================== */}
      <section className="w-full bg-background py-16 lg:py-24 border-t border-outline-variant/20">
        <div className="w-full max-w-4xl mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop">
          <div className="flex flex-col space-y-3 mb-10 text-center items-center">
            <div className="inline-flex items-center gap-2">
              <span className="font-heading text-2xl text-primary font-semibold ltr-preserve">
                {content.network.index}
              </span>
              <span className="font-mono text-[11px] text-outline uppercase tracking-widest">
                / {content.network.eyebrow}
              </span>
            </div>
            <h2 className="font-heading editorial-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-on-surface tracking-tight">
              {content.network.title}
            </h2>
            <p className="text-[15px] text-on-surface-variant max-w-xl">
              {content.network.subtitle}
            </p>
          </div>

          <Card tier="base" className="p-6 md:p-10 rounded-2xl shadow-xl">
            <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
              <div className="relative w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden shrink-0 bg-background border border-border">
                <img
                  src={imad.portrait}
                  alt={content.network.avatarAlt}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute bottom-1 inset-e-1 w-6 h-6 rounded-full bg-primary flex items-center justify-center text-on-primary">
                  <Check className="w-3.5 h-3.5" />
                </div>
              </div>

              <div className="flex-1 text-center md:text-start space-y-2">
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5">
                  <h3 className="font-heading text-2xl font-semibold text-on-surface">
                    {imad.name[language]}
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#0A66C2]/20 text-[#70B5F9] font-mono text-[11px] inline-flex items-center gap-1.5">
                    <LinkedInMark className="w-3.5 h-3.5" />
                    <span>{content.network.verifiedBadge}</span>
                  </span>
                </div>

                <p className="text-[15px] text-primary font-medium">{content.network.role}</p>
                <p className="text-[13px] text-on-surface-variant max-w-xl leading-relaxed">
                  {content.network.desc}
                </p>

                <div className="pt-3 flex flex-wrap items-center justify-center md:justify-start gap-4">
                  <a
                    href={imad.contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-11 inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#0A66C2] text-white hover:bg-[#004182] text-[14px] font-medium transition-all shadow-md active:scale-[0.99]"
                  >
                    <span>{content.network.visitLinkedin}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <span className="font-mono text-[11px] text-outline">
                    {content.network.note}
                  </span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* ========================================================
          7. CONTACT SECTION & DIRECT INQUIRY DISPATCH
         ======================================================== */}
      <section id="contact" className="w-full bg-surface py-16 lg:py-24">
        <div className="w-full max-w-5xl mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop">
          <div className="flex flex-col space-y-3 mb-12 text-center items-center">
            <div className="inline-flex items-center gap-2">
              <span className="font-heading text-2xl text-primary font-semibold ltr-preserve">
                {content.contact.index}
              </span>
              <span className="font-mono text-[11px] text-outline uppercase tracking-widest">
                / {content.contact.eyebrow}
              </span>
            </div>
            <h2 className="font-heading editorial-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-on-surface tracking-tight">
              {content.contact.title}
            </h2>
            <p className="text-[16px] md:text-[18px] text-on-surface-variant max-w-xl">
              {content.contact.subtitle}
            </p>
          </div>

          {/* 3 Direct Channel Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
            <a
              href={imad.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-xl bg-surface-container border border-border/70 hover:bg-surface-container-high hover:border-accent/50 transition-all shadow-md group flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-lg bg-[#25D366]/15 text-[#25D366] flex items-center justify-center group-hover:scale-105 transition-transform">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <span className="font-mono text-[11px] text-primary">
                  {content.contact.cards.whatsappBadge}
                </span>
              </div>
              <div>
                <span className="font-mono text-[11px] text-outline uppercase tracking-wider block">
                  {content.contact.cards.whatsappTitle}
                </span>
                <div className="font-heading text-xl font-semibold text-on-surface mt-1 group-hover:text-primary transition-colors ltr-preserve">
                  {imad.contact.whatsappDisplay}
                </div>
                <p className="text-[13px] text-on-surface-variant mt-1">
                  {content.contact.cards.whatsappDesc}
                </p>
              </div>
            </a>

            <a
              href={`mailto:${imad.contact.email}`}
              className="min-w-0 p-6 rounded-xl bg-surface-container border border-border/70 hover:bg-surface-container-high hover:border-accent/50 transition-all shadow-md group flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-lg bg-primary-container/20 text-primary flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Mail className="w-6 h-6" />
                </div>
                <span className="font-mono text-[11px] text-tertiary">
                  {content.contact.cards.emailBadge}
                </span>
              </div>
              <div className="min-w-0">
                <span className="font-mono text-[11px] text-outline uppercase tracking-wider block">
                  {content.contact.cards.emailTitle}
                </span>
                <div className="font-heading text-lg font-semibold text-on-surface mt-1 group-hover:text-primary transition-colors truncate ltr-preserve">
                  {imad.contact.email}
                </div>
                <p className="text-[13px] text-on-surface-variant mt-1">
                  {content.contact.cards.emailDesc}
                </p>
              </div>
            </a>

            <a
              href={imad.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-xl bg-surface-container border border-border/70 hover:bg-surface-container-high hover:border-accent/50 transition-all shadow-md group flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-lg bg-[#0A66C2]/20 text-[#70B5F9] flex items-center justify-center group-hover:scale-105 transition-transform">
                  <LinkedInMark className="w-6 h-6" />
                </div>
                <span className="font-mono text-[11px] text-secondary">
                  {content.contact.cards.linkedinBadge}
                </span>
              </div>
              <div>
                <span className="font-mono text-[11px] text-outline uppercase tracking-wider block">
                  {content.contact.cards.linkedinTitle}
                </span>
                <div className="font-heading text-xl font-semibold text-on-surface mt-1 group-hover:text-primary transition-colors ltr-preserve">
                  souak-imadeddine
                </div>
                <p className="text-[13px] text-on-surface-variant mt-1">
                  {content.contact.cards.linkedinDesc}
                </p>
              </div>
            </a>
          </div>

          {/* Direct Inquiry Dispatch Form (Honest mailto preparation) */}
          <Card tier="base" className="rounded-2xl p-6 md:p-10 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-outline-variant/30">
              <div>
                <h3 className="font-heading text-2xl font-semibold text-on-surface">
                  {content.contact.form.title}
                </h3>
                <p className="text-[13px] text-on-surface-variant mt-1">
                  {content.contact.form.subtitle}
                </p>
              </div>
              <Badge variant="accent">{content.contact.form.badge}</Badge>
            </div>

            <form onSubmit={handleFormSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="imad-name"
                    className="block font-mono text-[11px] text-outline uppercase"
                  >
                    {content.contact.form.nameLabel}
                  </label>
                  <input
                    id="imad-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    placeholder={content.contact.form.namePlaceholder}
                    className="w-full min-h-[48px] px-4 py-3 rounded-lg bg-surface-container-low border border-border text-on-surface text-[16px] sm:text-[14px] placeholder:text-outline-variant focus:outline-none focus:border-accent transition-colors"
                  />
                  {errors.name && <p className="text-[12px] text-error">{errors.name}</p>}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="imad-org"
                    className="block font-mono text-[11px] text-outline uppercase"
                  >
                    {content.contact.form.orgLabel}
                  </label>
                  <input
                    id="imad-org"
                    type="text"
                    value={formState.org}
                    onChange={(e) => handleFieldChange('org', e.target.value)}
                    placeholder={content.contact.form.orgPlaceholder}
                    className="w-full min-h-[48px] px-4 py-3 rounded-lg bg-surface-container-low border border-border text-on-surface text-[16px] sm:text-[14px] placeholder:text-outline-variant focus:outline-none focus:border-accent transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="imad-email"
                    className="block font-mono text-[11px] text-outline uppercase"
                  >
                    {content.contact.form.emailLabel}
                  </label>
                  <input
                    id="imad-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    placeholder={content.contact.form.emailPlaceholder}
                    className="w-full min-h-[48px] px-4 py-3 rounded-lg bg-surface-container-low border border-border text-on-surface text-[16px] sm:text-[14px] placeholder:text-outline-variant focus:outline-none focus:border-accent transition-colors"
                  />
                  {errors.email && <p className="text-[12px] text-error">{errors.email}</p>}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="imad-nature"
                    className="block font-mono text-[11px] text-outline uppercase"
                  >
                    {content.contact.form.natureLabel}
                  </label>
                  <select
                    id="imad-nature"
                    value={formState.nature}
                    onChange={(e) => handleFieldChange('nature', e.target.value)}
                    className="w-full min-h-[48px] px-4 py-3 rounded-lg bg-surface-container-low border border-border text-on-surface text-[16px] sm:text-[14px] focus:outline-none focus:border-accent transition-colors"
                  >
                    <option value="strategy">{content.contact.form.natureOptions.strategy}</option>
                    <option value="partnership">
                      {content.contact.form.natureOptions.partnership}
                    </option>
                    <option value="studio">{content.contact.form.natureOptions.studio}</option>
                    <option value="advisory">{content.contact.form.natureOptions.advisory}</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="imad-scope"
                  className="block font-mono text-[11px] text-outline uppercase"
                >
                  {content.contact.form.scopeLabel}
                </label>
                <textarea
                  id="imad-scope"
                  rows={4}
                  required
                  value={formState.scope}
                  onChange={(e) => handleFieldChange('scope', e.target.value)}
                  placeholder={content.contact.form.scopePlaceholder}
                  className="w-full px-4 py-3 rounded-lg bg-surface-container-low border border-border text-on-surface text-[16px] sm:text-[14px] placeholder:text-outline-variant focus:outline-none focus:border-accent transition-colors resize-y"
                />
                {errors.scope && <p className="text-[12px] text-error">{errors.scope}</p>}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                <div className="text-[13px] text-outline">{content.contact.form.assurance}</div>
                <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
                  <span>{content.contact.form.submitLabel}</span>
                  <Send className="w-4 h-4 icon-directional" />
                </Button>
              </div>

              {preparedMailto && (
                <div className="p-4 rounded-lg bg-surface-container-low border border-primary/40 space-y-3">
                  <div className="text-[14px] font-semibold text-primary">
                    {content.contact.form.noticeTitle}
                  </div>
                  <p className="text-[13px] text-on-surface-variant leading-relaxed">
                    {content.contact.form.noticeBody}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Button href={preparedMailto} variant="subtle" size="sm">
                      <Mail className="w-4 h-4" />
                      <span>{content.contact.form.openMailCta}</span>
                    </Button>
                    <Button href={imad.contact.whatsappUrl} external variant="ghost" size="sm">
                      <MessageCircle className="w-4 h-4" />
                      <span>{content.contact.form.whatsappCta}</span>
                    </Button>
                  </div>
                </div>
              )}
            </form>
          </Card>
        </div>
      </section>
    </div>
  )
}
