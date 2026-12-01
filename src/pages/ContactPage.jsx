import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Camera,
  Clock,
  Globe,
  Languages,
  Lock,
  Mail,
  MailCheck,
  MessageCircle,
  Send,
  Share2,
  ShieldCheck,
  Terminal,
  UserCheck,
  Zap,
} from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { contactContent } from '../data/contactContent'
import { directDesks, teamMembers } from '../data/team'
import { Badge, Button, Card } from '../components/ui'

const ASSURANCE_ICONS = [Clock, UserCheck, ShieldCheck, Languages]
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function buildContactMailto({ deskId, deskLabel, name, email, subject, message }) {
  const desk = directDesks.find((item) => item.id === deskId) || directDesks[0]
  const encodedSubject = encodeURIComponent(`[R × I Inquiry] ${subject} — ${name}`)
  const encodedBody = encodeURIComponent(
    `Selected Desk: ${deskLabel}\n` +
      `Name: ${name}\n` +
      `Email: ${email}\n\n` +
      `Project Scope & Objectives:\n${message}`,
  )
  return `mailto:${desk.emails.join(',')}?subject=${encodedSubject}&body=${encodedBody}`
}

export function ContactPage() {
  const { language } = useLanguage()
  const content = contactContent[language] || contactContent.en
  const ryad = teamMembers.ryad
  const imad = teamMembers.imad

  const [formState, setFormState] = useState({
    recipient: 'both',
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [dispatchInfo, setDispatchInfo] = useState(null)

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
      nextErrors.name = content.form.errors.name
    }
    if (!EMAIL_PATTERN.test(formState.email.trim())) {
      nextErrors.email = content.form.errors.email
    }
    if (!formState.subject.trim()) {
      nextErrors.subject = content.form.errors.subject
    }
    if (!formState.message.trim()) {
      nextErrors.message = content.form.errors.message
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    const selectedDesk =
      content.form.desks.find((d) => d.id === formState.recipient) ||
      content.form.desks[0]

    const mailtoUrl = buildContactMailto({
      deskId: formState.recipient,
      deskLabel: `${selectedDesk.title} (${selectedDesk.subtitle})`,
      name: formState.name.trim(),
      email: formState.email.trim(),
      subject: formState.subject.trim(),
      message: formState.message.trim(),
    })

    setDispatchInfo({
      deskLabel: `${selectedDesk.title} (${selectedDesk.subtitle})`,
      mailtoUrl,
    })
    window.location.href = mailtoUrl
  }

  return (
    <div className="flex flex-col w-full bg-background text-on-surface relative overflow-hidden">
      {/* Top Atmospheric Glows */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-175 h-87.5 bg-primary-container/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-48 inset-e-12 w-72 h-72 bg-tertiary-container/10 rounded-full blur-[90px] pointer-events-none" />

      {/* ========================================================
          1. HERO SECTION
         ======================================================== */}
      <section className="relative z-10 w-full px-margin md:px-margin-tablet lg:px-margin-desktop pt-10 md:pt-14 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="max-w-5xl mx-auto flex flex-col items-start gap-4"
        >
          <Badge variant="accent" pulseDot dotColor="bg-primary-container">
            {content.hero.eyebrow}
          </Badge>

          <h1 className="font-heading editorial-display text-[36px] sm:text-[50px] md:text-[70px] font-semibold text-on-surface tracking-tight leading-[1.08]">
            {content.hero.headlineBefore}{' '}
            <span className="italic font-normal text-primary">
              {content.hero.headlineAccent}
            </span>
          </h1>

          <p className="text-[16px] md:text-[18px] leading-relaxed text-on-surface-variant max-w-2xl">
            {content.hero.subtitle}
          </p>

          {/* Meta Assurance Strip */}
          <div className="w-full pt-3 flex flex-wrap items-center gap-x-5 gap-y-2.5 font-mono text-[11px] uppercase tracking-widest text-outline">
            {content.hero.assurances.map((label, idx) => {
              const Icon = ASSURANCE_ICONS[idx] || Clock
              return (
                <div key={label} className="inline-flex items-center gap-4">
                  {idx > 0 && (
                    <span className="hidden sm:inline-block text-outline-variant">•</span>
                  )}
                  <span className="inline-flex items-center gap-1.5 text-on-surface-variant">
                    <Icon className="w-4 h-4 text-primary shrink-0" />
                    <span>{label}</span>
                  </span>
                </div>
              )
            })}
          </div>
        </motion.div>
      </section>

      {/* ========================================================
          2. DUAL SPECIALIST CONTACT CARDS
         ======================================================== */}
      <section className="relative z-10 w-full px-margin md:px-margin-tablet lg:px-margin-desktop py-6 md:py-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* CARD 1: RYAD */}
          <Card
            tier="base"
            className="min-w-0 group flex flex-col justify-between p-6 md:p-10 shadow-xl"
          >
            <div className="flex flex-col gap-4">
              {/* Specialist Header */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="relative shrink-0 w-16 h-16 rounded-xl overflow-hidden bg-surface-container-high border border-border">
                    <img
                      src={ryad.portrait}
                      alt={ryad.name[language]}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <span
                      className="absolute bottom-1 inset-e-1 w-3 h-3 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"
                      title={content.cards.availableTitle}
                    />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-primary">
                      {content.cards.ryad.eyebrow}
                    </span>
                    <h2 className="font-heading text-2xl text-on-surface font-semibold truncate">
                      {ryad.name[language]}
                    </h2>
                    <span className="text-[13px] text-secondary font-medium">
                      {content.cards.ryad.role}
                    </span>
                  </div>
                </div>
                <span className="font-mono text-[10px] uppercase px-2.5 py-1 rounded bg-surface-container-high text-on-surface-variant shrink-0">
                  {content.cards.ryad.desk}
                </span>
              </div>

              <p className="text-[13px] text-on-surface-variant leading-relaxed">
                {content.cards.ryad.synopsis}
              </p>

              {/* Channels Stack */}
              <div className="flex flex-col gap-2 pt-1">
                <a
                  href={ryad.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-14 flex items-center justify-between p-3 rounded-lg bg-surface-container-low hover:bg-surface-container-high transition-colors group/item"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-md bg-surface-container-highest flex items-center justify-center text-primary shrink-0">
                      <MessageCircle className="w-4 h-4" />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-outline">
                        {content.cards.whatsappLabel}
                      </span>
                      <span className="text-[13px] text-on-surface font-medium ltr-preserve">
                        {ryad.contact.whatsappDisplay}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-outline group-hover/item:text-primary transition-colors shrink-0" />
                </a>

                <a
                  href={`mailto:${ryad.contact.email}`}
                  className="min-h-14 flex items-center justify-between p-3 rounded-lg bg-surface-container-low hover:bg-surface-container-high transition-colors group/item"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-md bg-surface-container-highest flex items-center justify-center text-primary shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-outline">
                        {content.cards.emailLabel}
                      </span>
                      <span className="text-[13px] text-on-surface font-medium truncate ltr-preserve">
                        {ryad.contact.email}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-outline group-hover/item:text-primary transition-colors shrink-0" />
                </a>

                <a
                  href={ryad.contact.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-14 flex items-center justify-between p-3 rounded-lg bg-surface-container-low hover:bg-surface-container-high transition-colors group/item"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-md bg-surface-container-highest flex items-center justify-center text-primary shrink-0">
                      <Globe className="w-4 h-4" />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-outline">
                        {content.cards.ryad.portfolioLabel}
                      </span>
                      <span className="text-[13px] text-on-surface font-medium truncate ltr-preserve">
                        this-is-ryad-portfolio.vercel.app
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-outline group-hover/item:text-primary transition-colors shrink-0" />
                </a>

                {/* Secondary Socials */}
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <a
                    href={ryad.contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-12 flex items-center gap-2.5 p-2.5 rounded-lg bg-surface-container-low hover:bg-surface-container-high transition-colors"
                  >
                    <Terminal className="w-4 h-4 text-primary shrink-0" />
                    <div className="flex flex-col overflow-hidden">
                      <span className="font-mono text-[10px] uppercase text-outline">
                        {content.cards.ryad.codeLabel}
                      </span>
                      <span className="text-[13px] text-on-surface truncate">GitHub</span>
                    </div>
                  </a>

                  <a
                    href={ryad.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-12 flex items-center gap-2.5 p-2.5 rounded-lg bg-surface-container-low hover:bg-surface-container-high transition-colors"
                  >
                    <Camera className="w-4 h-4 text-primary shrink-0" />
                    <div className="flex flex-col overflow-hidden">
                      <span className="font-mono text-[10px] uppercase text-outline">
                        {content.cards.ryad.journalLabel}
                      </span>
                      <span className="text-[13px] text-on-surface truncate ltr-preserve">
                        {ryad.contact.instagramHandle}
                      </span>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            {/* Fast CTA */}
            <div className="pt-6 mt-2 flex gap-2.5">
              <Button
                href={ryad.contact.whatsappUrl}
                external
                variant="primary"
                size="md"
                className="flex-1"
              >
                <span>{content.cards.ryad.cta}</span>
                <Zap className="w-4 h-4" />
              </Button>
              <a
                href={`mailto:${ryad.contact.email}`}
                title={content.cards.ryad.emailTitle}
                aria-label={content.cards.ryad.emailTitle}
                className="inline-flex items-center justify-center w-12 min-h-11 rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-on-surface transition-colors border border-border/60 shrink-0"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </Card>

          {/* CARD 2: IMAD */}
          <Card
            tier="base"
            className="min-w-0 group flex flex-col justify-between p-6 md:p-10 shadow-xl"
          >
            <div className="flex flex-col gap-4">
              {/* Specialist Header */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="relative shrink-0 w-16 h-16 rounded-xl overflow-hidden bg-surface-container-high border border-border">
                    <img
                      src={imad.portrait}
                      alt={imad.name[language]}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <span
                      className="absolute bottom-1 inset-e-1 w-3 h-3 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"
                      title={content.cards.availableTitle}
                    />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-primary">
                      {content.cards.imad.eyebrow}
                    </span>
                    <h2 className="font-heading text-2xl text-on-surface font-semibold truncate">
                      {imad.name[language]}
                    </h2>
                    <span className="text-[13px] text-secondary font-medium">
                      {content.cards.imad.role}
                    </span>
                  </div>
                </div>
                <span className="font-mono text-[10px] uppercase px-2.5 py-1 rounded bg-surface-container-high text-on-surface-variant shrink-0">
                  {content.cards.imad.desk}
                </span>
              </div>

              <p className="text-[13px] text-on-surface-variant leading-relaxed">
                {content.cards.imad.synopsis}
              </p>

              {/* Channels Stack */}
              <div className="flex flex-col gap-2 pt-1">
                <a
                  href={imad.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-14 flex items-center justify-between p-3 rounded-lg bg-surface-container-low hover:bg-surface-container-high transition-colors group/item"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-md bg-surface-container-highest flex items-center justify-center text-primary shrink-0">
                      <MessageCircle className="w-4 h-4" />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-outline">
                        {content.cards.whatsappLabel}
                      </span>
                      <span className="text-[13px] text-on-surface font-medium ltr-preserve">
                        {imad.contact.whatsappDisplay}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-outline group-hover/item:text-primary transition-colors shrink-0" />
                </a>

                <a
                  href={`mailto:${imad.contact.email}`}
                  className="min-h-14 flex items-center justify-between p-3 rounded-lg bg-surface-container-low hover:bg-surface-container-high transition-colors group/item"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-md bg-surface-container-highest flex items-center justify-center text-primary shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-outline">
                        {content.cards.emailLabel}
                      </span>
                      <span className="text-[13px] text-on-surface font-medium truncate ltr-preserve">
                        {imad.contact.email}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-outline group-hover/item:text-primary transition-colors shrink-0" />
                </a>

                <a
                  href={imad.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-14 flex items-center justify-between p-3 rounded-lg bg-surface-container-low hover:bg-surface-container-high transition-colors group/item"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-md bg-surface-container-highest flex items-center justify-center text-primary shrink-0">
                      <Share2 className="w-4 h-4" />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-outline">
                        {content.cards.imad.linkedinLabel}
                      </span>
                      <span className="text-[13px] text-on-surface font-medium truncate ltr-preserve">
                        {imad.contact.linkedinHandle}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-outline group-hover/item:text-primary transition-colors shrink-0" />
                </a>

                {/* Professional Note */}
                <div className="min-h-12 p-3 rounded-lg bg-surface-container-low/70 flex items-center gap-2.5">
                  <Lock className="w-4 h-4 text-tertiary shrink-0" />
                  <span className="text-[13px] text-on-surface-variant leading-snug">
                    {content.cards.imad.note}
                  </span>
                </div>
              </div>
            </div>

            {/* Fast CTA */}
            <div className="pt-6 mt-2 flex gap-2.5">
              <Button
                href={imad.contact.whatsappUrl}
                external
                variant="primary"
                size="md"
                className="flex-1"
              >
                <span>{content.cards.imad.cta}</span>
                <Zap className="w-4 h-4" />
              </Button>
              <a
                href={`mailto:${imad.contact.email}`}
                title={content.cards.imad.emailTitle}
                aria-label={content.cards.imad.emailTitle}
                className="inline-flex items-center justify-center w-12 min-h-11 rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-on-surface transition-colors border border-border/60 shrink-0"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </Card>
        </div>
      </section>

      {/* ========================================================
          3. COLLABORATIVE INQUIRY FORM
         ======================================================== */}
      <section className="relative z-10 w-full px-margin md:px-margin-tablet lg:px-margin-desktop py-8 md:py-12">
        <div className="max-w-5xl mx-auto">
          <Card tier="base" className="p-6 md:p-10 shadow-2xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-outline-variant/25 mb-6">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <span className="font-mono text-[11px] uppercase tracking-widest text-primary">
                    {content.form.eyebrow}
                  </span>
                </div>
                <h2 className="font-heading editorial-display text-2xl md:text-3xl text-on-surface font-semibold">
                  {content.form.title}
                </h2>
              </div>
              <p className="text-[13px] text-on-surface-variant max-w-md leading-relaxed">
                {content.form.description}
              </p>
            </div>

            {/* Honest Mailto Dispatch Notice */}
            {dispatchInfo && (
              <div className="mb-6 p-4 rounded-lg bg-surface-container-high border border-primary/40 space-y-3">
                <div className="flex items-start gap-3">
                  <MailCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-1">
                    <span className="text-[14px] font-semibold text-on-surface">
                      {content.form.alertTitlePrefix} {dispatchInfo.deskLabel}
                    </span>
                    <span className="text-[13px] text-on-surface-variant leading-relaxed">
                      {content.form.alertBody}
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 ps-8">
                  <Button href={dispatchInfo.mailtoUrl} variant="subtle" size="sm">
                    <Mail className="w-4 h-4" />
                    <span>{content.form.openMailCta}</span>
                  </Button>
                  <Button href={ryad.contact.whatsappUrl} external variant="ghost" size="sm">
                    <MessageCircle className="w-4 h-4" />
                    <span>{content.form.whatsappRyadCta}</span>
                  </Button>
                  <Button href={imad.contact.whatsappUrl} external variant="ghost" size="sm">
                    <MessageCircle className="w-4 h-4" />
                    <span>{content.form.whatsappImadCta}</span>
                  </Button>
                </div>
              </div>
            )}

            <form onSubmit={handleFormSubmit} noValidate className="flex flex-col gap-6">
              {/* Target Desk Radio Selector */}
              <div className="flex flex-col gap-2.5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-outline">
                  {content.form.routingLabel}
                </span>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {content.form.desks.map((desk) => {
                    const checked = formState.recipient === desk.id
                    return (
                      <label
                        key={desk.id}
                        className={`min-h-14 relative flex items-center gap-3 p-3.5 rounded-lg border cursor-pointer transition-all ${
                          checked
                            ? 'bg-surface-container-high border-accent/70'
                            : 'bg-surface-container-low border-border/60 hover:bg-surface-container-high'
                        }`}
                      >
                        <input
                          type="radio"
                          name="recipient"
                          value={desk.id}
                          checked={checked}
                          onChange={(e) => handleFieldChange('recipient', e.target.value)}
                          className="w-4 h-4 accent-primary shrink-0"
                        />
                        <div className="flex flex-col min-w-0">
                          <span className="text-[14px] text-on-surface font-semibold">
                            {desk.title}
                          </span>
                          <span className="text-[12px] text-outline">{desk.subtitle}</span>
                        </div>
                      </label>
                    )
                  })}
                </div>
              </div>

              {/* Name & Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-name"
                    className="font-mono text-[11px] uppercase tracking-wider text-outline"
                  >
                    {content.form.nameLabel} <span className="text-primary">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    placeholder={content.form.namePlaceholder}
                    className="w-full min-h-[48px] px-4 py-3 rounded-lg bg-surface-container-low border border-border text-on-surface text-[16px] sm:text-[14px] placeholder:text-outline-variant focus:outline-none focus:border-accent transition-colors"
                  />
                  {errors.name && <span className="text-[12px] text-error">{errors.name}</span>}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-email"
                    className="font-mono text-[11px] uppercase tracking-wider text-outline"
                  >
                    {content.form.emailLabel} <span className="text-primary">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    placeholder={content.form.emailPlaceholder}
                    className="w-full min-h-[48px] px-4 py-3 rounded-lg bg-surface-container-low border border-border text-on-surface text-[16px] sm:text-[14px] placeholder:text-outline-variant focus:outline-none focus:border-accent transition-colors"
                  />
                  {errors.email && <span className="text-[12px] text-error">{errors.email}</span>}
                </div>
              </div>

              {/* Subject */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-subject"
                  className="font-mono text-[11px] uppercase tracking-wider text-outline"
                >
                  {content.form.subjectLabel} <span className="text-primary">*</span>
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={formState.subject}
                  onChange={(e) => handleFieldChange('subject', e.target.value)}
                  placeholder={content.form.subjectPlaceholder}
                  className="w-full min-h-[48px] px-4 py-3 rounded-lg bg-surface-container-low border border-border text-on-surface text-[16px] sm:text-[14px] placeholder:text-outline-variant focus:outline-none focus:border-accent transition-colors"
                />
                {errors.subject && (
                  <span className="text-[12px] text-error">{errors.subject}</span>
                )}
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-message"
                  className="font-mono text-[11px] uppercase tracking-wider text-outline"
                >
                  {content.form.messageLabel} <span className="text-primary">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={formState.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  placeholder={content.form.messagePlaceholder}
                  className="w-full px-4 py-3 rounded-lg bg-surface-container-low border border-border text-on-surface text-[16px] sm:text-[14px] placeholder:text-outline-variant focus:outline-none focus:border-accent transition-colors resize-y"
                />
                {errors.message && (
                  <span className="text-[12px] text-error">{errors.message}</span>
                )}
              </div>

              {/* Reassurance & Submit */}
              <div className="pt-2 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2 text-outline text-[13px]">
                    <Lock className="w-4 h-4 text-primary shrink-0" />
                    <span>{content.form.confidentiality}</span>
                  </div>
                  <span className="font-mono text-[11px] text-outline uppercase tracking-wider">
                    {content.form.noSpam}
                  </span>
                </div>

                <Button type="submit" variant="primary" size="lg" className="w-full md:w-auto">
                  <span>{content.form.submitLabel}</span>
                  <Send className="w-4 h-4 icon-directional" />
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </section>

      {/* ========================================================
          4. PERSISTENT STUDIO ANCHOR INDEX
         ======================================================== */}
      <section className="relative z-10 w-full px-margin md:px-margin-tablet lg:px-margin-desktop py-8 md:py-12">
        <Card
          tier="low"
          className="max-w-5xl mx-auto p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-lg bg-surface-container flex items-center justify-center text-primary font-heading text-xl font-semibold shrink-0 ltr-preserve">
              R×I
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-xl text-on-surface font-medium">
                {content.anchor.title}
              </span>
              <span className="text-[13px] text-on-surface-variant">
                {content.anchor.subtitle}
              </span>
            </div>
          </div>

          <div className="flex items-center flex-wrap gap-2.5">
            <Link
              to="/work"
              className="min-h-11 inline-flex items-center px-4 py-2 rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-on-surface text-[13px] font-medium transition-colors"
            >
              {content.anchor.workCta}
            </Link>
            <Link
              to="/ryad"
              className="min-h-11 inline-flex items-center px-4 py-2 rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-on-surface text-[13px] font-medium transition-colors"
            >
              {content.anchor.ryadCta}
            </Link>
            <Link
              to="/imad"
              className="min-h-11 inline-flex items-center px-4 py-2 rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-on-surface text-[13px] font-medium transition-colors"
            >
              {content.anchor.imadCta}
            </Link>
            <a
              href={ryad.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-11 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary-container/20 text-primary hover:bg-primary-container/30 text-[13px] font-medium transition-colors"
            >
              <span>{content.anchor.chatCta}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </Card>
      </section>
    </div>
  )
}
