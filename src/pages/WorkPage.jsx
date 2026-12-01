import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
  Send,
  ShieldCheck,
} from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { workContent } from '../data/workContent'
import { flagshipProject, portfolioEntries } from '../data/projects'
import { teamMembers } from '../data/team'
import { Badge, Button, Card } from '../components/ui'

export function WorkPage() {
  const { language } = useLanguage()
  const content = workContent[language] || workContent.en
  const [activeFilter, setActiveFilter] = useState('all')

  const showFlagship = activeFilter === 'all' || activeFilter === 'client'

  const directoryItems =
    activeFilter === 'all'
      ? portfolioEntries.filter((entry) => entry.id !== 'cellular-voyages')
      : activeFilter === 'client'
        ? []
        : portfolioEntries.filter((entry) => entry.category === activeFilter)

  function getEntryTitle(entry) {
    return typeof entry.title === 'string'
      ? entry.title
      : entry.title[language] || entry.title.en
  }

  function getContributorLabel(contributors) {
    if (contributors.length > 1) return content.directory.contributorsBoth
    return contributors[0] === 'ryad'
      ? content.directory.contributorRyad
      : content.directory.contributorImad
  }

  return (
    <div className="flex flex-col w-full text-on-surface">
      {/* ========================================================
          1. TOP HERO EDITORIAL BANNER
         ======================================================== */}
      <section className="relative w-full pt-12 pb-8 md:pt-20 md:pb-16 px-margin md:px-margin-tablet lg:px-margin-desktop bg-background overflow-hidden">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-180 h-85 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="relative max-w-5xl mx-auto flex flex-col items-center text-center"
        >
          <Badge variant="accent" pulseDot dotColor="bg-primary-container" className="mb-4">
            {content.hero.eyebrow}
          </Badge>

          <h1 className="font-heading editorial-display text-[36px] sm:text-[52px] md:text-[68px] font-semibold text-on-surface tracking-tight leading-[1.08] max-w-4xl">
            {content.hero.title}
          </h1>

          <p className="text-[15px] md:text-[18px] leading-relaxed text-on-surface-variant max-w-2xl mt-4">
            {content.hero.subtitle}
          </p>

          {/* Discipline Filter Pills */}
          <div
            role="group"
            aria-label={content.hero.eyebrow}
            className="flex flex-wrap items-center justify-center gap-2 md:gap-3 mt-7"
          >
            {content.hero.filters.map((filter) => {
              const isActive = activeFilter === filter.id
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`min-h-11 px-4 py-2 rounded-full text-[13px] md:text-[14px] font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'bg-primary-container text-on-primary-container shadow-glow-accent font-semibold'
                      : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface hover:bg-surface-variant'
                  }`}
                >
                  {filter.label}
                </button>
              )
            })}
          </div>
        </motion.div>
      </section>

      {/* ========================================================
          2. FEATURED COLLABORATIVE SHOWCASE: CELLULAR VOYAGES & IMMO
         ======================================================== */}
      {showFlagship && (
        <section className="relative w-full py-12 px-margin md:px-margin-tablet lg:px-margin-desktop bg-background">
          <div className="max-w-7xl mx-auto flex flex-col gap-6">
            {/* Section Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-2">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] text-primary uppercase tracking-widest">
                    {content.flagship.eyebrow}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-outline" />
                  <span className="font-mono text-[11px] text-on-surface-variant uppercase">
                    {content.flagship.caseTag}
                  </span>
                </div>
                <h2 className="font-heading editorial-display text-3xl md:text-5xl font-medium text-on-surface">
                  {content.flagship.title}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1.5 rounded bg-surface-container-high text-on-surface-variant font-mono text-[11px] tracking-wider uppercase">
                  {content.flagship.locationBadge}
                </span>
                <Button href={flagshipProject.liveUrl} external variant="primary" size="md">
                  <span>{content.flagship.visitCta}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Main Visual Showcase Container */}
            <Card tier="low" className="p-4 md:p-6 shadow-xl relative overflow-hidden">
              <div className="absolute -inset-e-20 -bottom-20 w-96 h-96 bg-primary-container/10 rounded-full blur-[100px] pointer-events-none" />

              {/* Dual Asset Presentation Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch relative z-10">
                {/* Primary Architectural Context (Villa) */}
                <div className="lg:col-span-7 flex flex-col justify-between group overflow-hidden rounded-lg bg-surface-container-high relative min-h-85 lg:min-h-115">
                  <img
                    src={flagshipProject.images.villa}
                    alt={content.flagship.villaAlt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-background/95 via-background/30 to-transparent pointer-events-none" />
                  <div className="absolute bottom-0 inset-s-0 w-full p-5 md:p-6 flex flex-col gap-1.5">
                    <span className="font-mono text-[11px] text-primary tracking-widest uppercase">
                      {content.flagship.villaOverlayEyebrow}
                    </span>
                    <p className="font-heading text-xl md:text-2xl text-on-surface font-medium">
                      {content.flagship.villaOverlayTitle}
                    </p>
                    <p className="text-[13px] text-on-surface-variant max-w-lg leading-relaxed">
                      {content.flagship.villaOverlayDesc}
                    </p>
                  </div>
                </div>

                {/* Platform Interface Showcase Mockup */}
                <div className="lg:col-span-5 flex flex-col rounded-lg bg-surface-container-high overflow-hidden relative min-h-85 lg:min-h-115 justify-between p-4 md:p-6 border border-outline-variant/30">
                  <div className="flex items-center justify-between pb-3">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-error/70" />
                      <span className="w-2.5 h-2.5 rounded-full bg-secondary/50" />
                      <span className="w-2.5 h-2.5 rounded-full bg-primary/70" />
                    </div>
                    <span className="font-mono text-[11px] text-outline tracking-wider ltr-preserve">
                      {flagshipProject.displayDomain}
                    </span>
                  </div>

                  <div className="my-auto w-full rounded-lg overflow-hidden border border-border/70 bg-background shadow-2xl">
                    <img
                      src={flagshipProject.images.uiMockup}
                      alt={content.flagship.uiAlt}
                      className="w-full aspect-16/10 object-cover object-center"
                    />
                  </div>

                  <div className="pt-3 flex items-center justify-between font-mono text-[11px] text-on-surface-variant">
                    <span className="ltr-preserve">{content.flagship.uiTagLeft}</span>
                    <span>{content.flagship.uiTagRight}</span>
                  </div>
                </div>
              </div>

              {/* Strategic Objectives 3-Column Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 relative z-10">
                {content.flagship.objectives.map((obj) => (
                  <div
                    key={obj.num}
                    className="flex flex-col gap-2 p-5 rounded-lg bg-surface-container border border-outline-variant/25"
                  >
                    <span className="font-heading text-2xl font-semibold text-primary ltr-preserve">
                      {obj.num}
                    </span>
                    <h3 className="font-heading text-xl font-medium text-on-surface">
                      {obj.title}
                    </h3>
                    <p className="text-[13px] text-on-surface-variant leading-relaxed">
                      {obj.desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* Dual Specialist Contribution Columns */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-8 relative z-10">
                {/* Ryad Engineering */}
                <div className="flex flex-col p-6 rounded-xl bg-surface-container border border-outline-variant/25">
                  <div className="flex items-center gap-4 pb-4">
                    <div className="w-14 h-14 rounded-full overflow-hidden shrink-0 bg-surface-container-high border border-border">
                      <img
                        src={teamMembers.ryad.portrait}
                        alt={teamMembers.ryad.name[language]}
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    <div className="flex flex-col">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[11px] text-primary tracking-widest uppercase">
                          {content.flagship.ryad.roleEyebrow}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary font-mono text-[10px]">
                          {content.flagship.ryad.roleBadge}
                        </span>
                      </div>
                      <h4 className="font-heading text-xl font-medium text-on-surface">
                        {content.flagship.ryad.heading}
                      </h4>
                    </div>
                  </div>

                  <h5 className="text-[14px] text-on-surface font-semibold pt-2">
                    {content.flagship.ryad.subtitle}
                  </h5>
                  <p className="text-[13px] text-on-surface-variant pt-1 pb-4 leading-relaxed">
                    {content.flagship.ryad.desc}
                  </p>

                  <div className="flex flex-col gap-2.5 pt-2">
                    {content.flagship.ryad.bullets.map((bullet) => (
                      <div
                        key={bullet.strong}
                        className="flex items-start gap-2 text-[13px] text-on-surface-variant"
                      >
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-on-surface">{bullet.strong}</strong>{' '}
                          {bullet.text}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto pt-5 flex flex-wrap gap-1.5">
                    {content.flagship.ryad.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded bg-surface-container-high text-on-surface font-mono text-[11px]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Imad Strategy */}
                <div className="flex flex-col p-6 rounded-xl bg-surface-container border border-outline-variant/25">
                  <div className="flex items-center gap-4 pb-4">
                    <div className="w-14 h-14 rounded-full overflow-hidden shrink-0 bg-surface-container-high border border-border">
                      <img
                        src={teamMembers.imad.portrait}
                        alt={teamMembers.imad.name[language]}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="flex flex-col">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[11px] text-secondary tracking-widest uppercase">
                          {content.flagship.imad.roleEyebrow}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-secondary/10 text-secondary font-mono text-[10px]">
                          {content.flagship.imad.roleBadge}
                        </span>
                      </div>
                      <h4 className="font-heading text-xl font-medium text-on-surface">
                        {content.flagship.imad.heading}
                      </h4>
                    </div>
                  </div>

                  <h5 className="text-[14px] text-on-surface font-semibold pt-2">
                    {content.flagship.imad.subtitle}
                  </h5>
                  <p className="text-[13px] text-on-surface-variant pt-1 pb-4 leading-relaxed">
                    {content.flagship.imad.desc}
                  </p>

                  <div className="flex flex-col gap-2.5 pt-2">
                    {content.flagship.imad.bullets.map((bullet) => (
                      <div
                        key={bullet.strong}
                        className="flex items-start gap-2 text-[13px] text-on-surface-variant"
                      >
                        <ShieldCheck className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-on-surface">{bullet.strong}</strong>{' '}
                          {bullet.text}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto pt-5 flex flex-wrap gap-1.5">
                    {content.flagship.imad.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded bg-surface-container-high text-on-surface font-mono text-[11px]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Deliverable Summary Strip */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 mt-6 border-t border-outline-variant/20 text-start relative z-10">
                {content.flagship.metaStrip.map((item) => (
                  <div key={item.label} className="flex flex-col gap-0.5">
                    <span className="font-mono text-[11px] text-outline uppercase">
                      {item.label}
                    </span>
                    <span className="text-[14px] font-medium text-on-surface">
                      {item.value}
                    </span>
                  </div>
                ))}
                <div className="flex flex-col gap-0.5">
                  <span className="font-mono text-[11px] text-outline uppercase">
                    {content.flagship.statusLabel}
                  </span>
                  <span className="text-[14px] font-medium text-primary flex items-center gap-2">
                    <span className="relative flex h-2 w-2 shrink-0">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                    </span>
                    <span>{content.flagship.statusValue}</span>
                  </span>
                </div>
              </div>
            </Card>
          </div>
        </section>
      )}

      {/* ========================================================
          3. PORTFOLIO DIRECTORY: RECENT & EXPLORATORY WORKS
         ======================================================== */}
      {directoryItems.length > 0 && (
        <section className="relative w-full py-12 px-margin md:px-margin-tablet lg:px-margin-desktop bg-background">
          <div className="max-w-7xl mx-auto flex flex-col gap-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="flex flex-col gap-1 max-w-xl">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] text-primary tracking-widest uppercase">
                    {content.directory.eyebrow}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-outline" />
                  <span className="font-mono text-[11px] text-on-surface-variant uppercase">
                    {directoryItems.length} {content.directory.entriesCountLabel}
                  </span>
                </div>
                <h2 className="font-heading editorial-display text-3xl md:text-5xl font-medium text-on-surface">
                  {content.directory.title}
                </h2>
                <p className="text-[15px] text-on-surface-variant leading-relaxed mt-1">
                  {content.directory.subtitle}
                </p>
              </div>
              <span className="font-mono text-[11px] text-outline uppercase tracking-wider hidden sm:inline-block">
                {content.directory.statusTag}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {directoryItems.map((entry) => {
                const isConcept = entry.category === 'concept'
                const isStrategy = entry.category === 'strategy'
                const ctaLabel = isConcept
                  ? content.directory.conceptCta
                  : entry.category === 'engineering'
                    ? content.directory.visitLiveCta
                    : isStrategy
                      ? content.directory.visitLinkedinCta
                      : content.directory.visitWebsiteCta

                return (
                  <Card
                    key={entry.id}
                    as="article"
                    tier="base"
                    className="flex flex-col overflow-hidden shadow-lg group hover:shadow-2xl"
                  >
                    <div
                      className={`w-full overflow-hidden bg-surface-container-high relative ${
                        entry.id === 'imad-commercial-system' ? 'aspect-5/4' : 'h-60'
                      }`}
                    >
                      <img
                        src={entry.image}
                        alt={getEntryTitle(entry)}
                        className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                          entry.id === 'imad-commercial-system'
                            ? 'object-[50%_38%]'
                            : 'object-center'
                        }`}
                      />
                      <div className="absolute top-3 inset-s-3">
                        <span className="px-2.5 py-1 rounded bg-background/85 backdrop-blur-md text-on-surface font-mono text-[10px] uppercase tracking-wider border border-outline-variant/40">
                          {entry.badge[language]}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                      <div className="flex flex-col gap-1.5">
                        <span
                          className={`font-mono text-[11px] tracking-widest uppercase ${
                            isStrategy ? 'text-secondary' : 'text-primary'
                          }`}
                        >
                          {isConcept
                            ? content.directory.conceptDisclaimer
                            : entry.domain[language]}
                        </span>
                        <h3 className="font-heading text-2xl font-medium text-on-surface">
                          {getEntryTitle(entry)}
                        </h3>
                        <p className="text-[13px] text-on-surface-variant leading-relaxed mt-1">
                          {entry.description[language]}
                        </p>
                      </div>

                      <div className="flex flex-col gap-3 pt-3 border-t border-outline-variant/20">
                        <div className="flex items-center justify-between text-[13px]">
                          <span className="font-mono text-[11px] text-outline uppercase">
                            {entry.contributors.length > 1
                              ? content.directory.contributorMulti
                              : content.directory.contributorSingle}
                          </span>
                          <span className="text-on-surface font-medium">
                            {getContributorLabel(entry.contributors)}
                          </span>
                        </div>

                        {entry.externalUrl ? (
                          <a
                            href={entry.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`min-h-11 inline-flex items-center gap-2 text-[14px] font-medium hover:underline transition-all ${
                              isStrategy ? 'text-secondary' : 'text-primary'
                            }`}
                          >
                            <span>{ctaLabel}</span>
                            <ArrowUpRight className="w-4 h-4" />
                          </a>
                        ) : (
                          <Link
                            to="/contact"
                            className="min-h-11 inline-flex items-center gap-2 text-primary text-[14px] font-medium hover:underline transition-all"
                          >
                            <span>{ctaLabel}</span>
                            <ArrowRight className="w-4 h-4 icon-directional" />
                          </Link>
                        )}
                      </div>
                    </div>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* ========================================================
          4. COLLABORATIVE CALL TO ACTION
         ======================================================== */}
      <section className="relative w-full py-12 md:py-16 px-margin md:px-margin-tablet lg:px-margin-desktop bg-background mb-8">
        <div className="max-w-5xl mx-auto rounded-xl bg-surface-container-high border border-border/80 p-6 md:p-12 shadow-2xl relative overflow-hidden text-center flex flex-col items-center">
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 bg-primary/20 rounded-full blur-[90px] pointer-events-none" />

          <Badge variant="accent" pulseDot dotColor="bg-primary-container" className="mb-4 relative z-10">
            {content.cta.badge}
          </Badge>

          <h2 className="font-heading editorial-display text-3xl md:text-5xl font-semibold text-on-surface max-w-2xl relative z-10">
            {content.cta.title}
          </h2>

          <p className="text-[15px] md:text-[18px] text-on-surface-variant max-w-xl mt-3 leading-relaxed relative z-10">
            {content.cta.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 mt-7 w-full sm:w-auto relative z-10">
            <Button to="/contact" variant="primary" size="lg" className="w-full sm:w-auto">
              <span>{content.cta.button}</span>
              <Send className="w-4 h-4 icon-directional" />
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-lg mt-10 pt-6 border-t border-outline-variant/25 relative z-10">
            <a
              href={teamMembers.ryad.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-14 p-3.5 rounded-lg bg-surface-container border border-border/70 flex items-center justify-between gap-3 group hover:bg-surface-variant transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <MessageCircle className="w-5 h-5 text-primary shrink-0" />
                <div className="flex flex-col text-start min-w-0">
                  <span className="text-[12px] font-semibold text-on-surface truncate">
                    {content.cta.ryadRole}
                  </span>
                  <span className="font-mono text-[11px] text-outline ltr-preserve">
                    {teamMembers.ryad.contact.whatsappDisplay}
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-on-surface-variant group-hover:text-primary transition-colors shrink-0" />
            </a>

            <a
              href={teamMembers.imad.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-14 p-3.5 rounded-lg bg-surface-container border border-border/70 flex items-center justify-between gap-3 group hover:bg-surface-variant transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <MessageCircle className="w-5 h-5 text-secondary shrink-0" />
                <div className="flex flex-col text-start min-w-0">
                  <span className="text-[12px] font-semibold text-on-surface truncate">
                    {content.cta.imadRole}
                  </span>
                  <span className="font-mono text-[11px] text-outline ltr-preserve">
                    {teamMembers.imad.contact.whatsappDisplay}
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-on-surface-variant group-hover:text-secondary transition-colors shrink-0" />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
