'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Lock,
  Mail,
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { Language } from '@/lib/translations';
import {
  JOURNAL_ARTICLES,
  JOURNAL_RUBRICS,
  JournalArticle,
  JournalRubric,
  getJournalArticleWordCount,
} from '@/lib/data/journal';

export default function JournalView() {
  const [language, setLanguage] = useState<Language>('FR');
  const [activeRubric, setActiveRubric] = useState<JournalRubric | 'all'>('all');

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const isFR = language === 'FR';

  const currentRubricMeta =
    JOURNAL_RUBRICS.find((r) => r.id === activeRubric) ?? JOURNAL_RUBRICS[0];

  const filteredArticles =
    activeRubric === 'all'
      ? JOURNAL_ARTICLES
      : JOURNAL_ARTICLES.filter((a) => a.rubric === activeRubric);

  // Featured + middle stack + bottom grid for the editorial "all" layout matching the luxury mockup
  const featuredArticle = JOURNAL_ARTICLES[0]; // 01
  const rightStackArticles = [
    JOURNAL_ARTICLES[3], // 04 Riad ou villa
    JOURNAL_ARTICLES[4], // 05 Essaouira
    JOURNAL_ARTICLES[2], // 03 Guéliz short-term rental
  ];
  const lowerGridArticles = [
    JOURNAL_ARTICLES[1], // 02 Acheter quand on est étranger
    JOURNAL_ARTICLES[5], // 06 MRE
    JOURNAL_ARTICLES[6], // 07 Art de vivre Marrakech
    JOURNAL_ARTICLES[7], // 08 Art du patio
  ];

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterError(
        isFR
          ? 'Veuillez saisir une adresse e-mail valide.'
          : 'Please enter a valid email address.'
      );
      return;
    }
    setNewsletterError('');
    setIsSubscribed(true);
  };

  const getLinkedHref = (article: JournalArticle) => {
    const label = isFR ? article.title : article.titleEn;
    return `/?service=${article.linkedService}&context=${encodeURIComponent(
      `Journal : ${label}`
    )}#contact`;
  };

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)] flex flex-col font-montserrat">
      <Header language={language} onLanguageChange={setLanguage} />

      <main className="flex-1 pt-36 sm:pt-40 pb-24 relative overflow-hidden">
        {/* Subtle atmospheric warmth */}
        <div className="absolute top-32 left-1/4 w-[28rem] h-[28rem] bg-[var(--color-primary)]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-40 right-0 w-[26rem] h-[26rem] bg-[var(--color-secondary)]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          {/* ========================================================= */}
          {/* 1. EDITORIAL MASTHEAD                                     */}
          {/* ========================================================= */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="text-center max-w-4xl mx-auto mb-12"
          >
            <div className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.25em] font-semibold text-[var(--color-primary)] mb-3">
              <span className="w-6 h-[1px] bg-[var(--color-primary)]/50" />
              <span>
                {isFR
                  ? 'LE JOURNAL · L’ART DE VIVRE ET D’INVESTIR AU MAROC'
                  : 'THE JOURNAL · ART OF LIVING & INVESTING IN MOROCCO'}
              </span>
              <span className="w-6 h-[1px] bg-[var(--color-primary)]/50" />
            </div>

            <h1 className="font-caudex text-3xl sm:text-5xl md:text-[54px] font-normal tracking-tight leading-tight">
              {isFR ? 'Le Journal CALI Signature' : 'The CALI Signature Journal'}
            </h1>

            <p className="mt-4 text-sm sm:text-base text-[var(--color-text-muted)] font-light leading-relaxed max-w-3xl mx-auto">
              {isFR
                ? 'Conseils d’achat, marché immobilier, rentabilité locative, adresses et culture : le regard de la Maison CALI sur Marrakech, Essaouira et tout le Maroc.'
                : 'Acquisition guidance, real estate intelligence, rental yields, confidential addresses, and culture: Maison CALI’s perspective across Marrakech, Essaouira, and Morocco.'}
            </p>
          </motion.div>

          {/* ========================================================= */}
          {/* 2. RUBRIQUES — TOP PAGE FILTER BAR                        */}
          {/* ========================================================= */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="mb-10 pb-6 border-b border-[var(--color-border)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div
                className="flex flex-wrap items-center gap-2.5"
                role="tablist"
                aria-label={isFR ? 'Rubriques du journal' : 'Journal categories'}
              >
                {JOURNAL_RUBRICS.map((rubric) => {
                  const isActive = activeRubric === rubric.id;
                  return (
                    <button
                      key={rubric.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveRubric(rubric.id)}
                      className={`px-4 py-2 text-xs tracking-[0.08em] font-medium rounded-full border transition-all duration-250 cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-[var(--color-button)] border-[var(--color-button)] text-[var(--color-button-text)] shadow-sm'
                          : 'bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]'
                      }`}
                    >
                      {isFR ? rubric.label : rubric.labelEn}
                    </button>
                  );
                })}
              </div>

              <div className="text-xs text-[var(--color-text-muted)] font-light tracking-wide">
                <span className="font-medium text-[var(--color-heading)] tabular-nums">
                  {filteredArticles.length}
                </span>{' '}
                {isFR
                  ? filteredArticles.length > 1
                    ? 'dossiers publiés'
                    : 'dossier publié'
                  : filteredArticles.length > 1
                    ? 'published guides'
                    : 'published guide'}
              </div>
            </div>

            {/* Active Rubric Editorial Subtitle */}
            <div className="mt-3.5 flex items-center gap-2 text-xs text-[var(--color-text-muted)] font-light">
              <span className="uppercase tracking-[0.18em] text-[10px] font-semibold text-[var(--color-primary)]">
                {isFR ? currentRubricMeta.label : currentRubricMeta.labelEn}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {isFR
                  ? currentRubricMeta.description
                  : currentRubricMeta.descriptionEn}
              </span>
            </div>
          </motion.div>

          {/* ========================================================= */}
          {/* 3. MAIN EDITORIAL GRID + BLOC LETTRE SIDEBAR              */}
          {/* ========================================================= */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT & CENTER: ARTICLES EDITORIAL GRID (8 cols) */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                {activeRubric === 'all' ? (
                  <motion.div
                    key="all-editorial"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35 }}
                    className="space-y-8"
                  >
                    {/* TOP ROW: FEATURED 01 + COMPACT STACK (04, 05, 03) */}
                    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
                      {/* FEATURED 01 */}
                      <article className="xl:col-span-7 relative min-h-[400px] sm:min-h-[430px] rounded-sm overflow-hidden border border-[var(--color-border)] shadow-md group bg-stone-900 flex flex-col justify-end">
                        <Link
                          href={`/journal/${featuredArticle.slug}`}
                          aria-label={
                            isFR ? featuredArticle.title : featuredArticle.titleEn
                          }
                          className="absolute inset-0 z-0"
                        >
                          <Image
                            src={featuredArticle.image}
                            alt={
                              isFR
                                ? featuredArticle.title
                                : featuredArticle.titleEn
                            }
                            fill
                            priority
                            referrerPolicy="no-referrer"
                            className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                            sizes="(max-width: 1280px) 100vw, 45vw"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/48 to-black/15" />
                        </Link>

                        <div className="relative z-10 p-6 sm:p-7 text-white space-y-3 pointer-events-none">
                          <div className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#dfc282] font-semibold">
                            <span className="tabular-nums">
                              {featuredArticle.number}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>
                              {isFR
                                ? featuredArticle.rubricLabel
                                : featuredArticle.rubricLabelEn}
                            </span>
                            {featuredArticle.statusNote && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="text-stone-200 font-medium">
                                  {isFR
                                    ? featuredArticle.statusNote
                                    : featuredArticle.statusNoteEn}
                                </span>
                              </>
                            )}
                          </div>

                          <h2 className="font-caudex text-2xl sm:text-[28px] font-normal text-white leading-tight group-hover:text-[#f5e3ba] transition-colors">
                            <Link
                              href={`/journal/${featuredArticle.slug}`}
                              className="pointer-events-auto"
                            >
                              {isFR
                                ? featuredArticle.title
                                : featuredArticle.titleEn}
                            </Link>
                          </h2>

                          <p className="text-xs sm:text-sm text-stone-200/95 font-light leading-relaxed line-clamp-3">
                            {isFR
                              ? featuredArticle.excerpt
                              : featuredArticle.excerptEn}
                          </p>

                          <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pointer-events-auto">
                            <Link
                              href={`/journal/${featuredArticle.slug}`}
                              className="inline-flex items-center gap-1.5 text-xs font-medium text-white group-hover:text-[#dfc282] transition-colors"
                            >
                              <span>
                                {isFR ? 'Lire le guide complet' : 'Read full guide'}
                              </span>
                              <ArrowRight
                                size={13}
                                className="transition-transform duration-300 group-hover:translate-x-1"
                              />
                            </Link>

                            <Link
                              href={getLinkedHref(featuredArticle)}
                              className="text-[11px] text-[#dfc282] hover:text-white underline underline-offset-4 transition-colors"
                            >
                              {isFR
                                ? featuredArticle.linkedCta
                                : featuredArticle.linkedCtaEn}
                            </Link>
                          </div>
                        </div>
                      </article>

                      {/* COMPACT EDITORIAL STACK (04, 05, 03) */}
                      <div className="xl:col-span-5 flex flex-col justify-between gap-4">
                        {rightStackArticles.map((article) => {
                          const words = getJournalArticleWordCount(
                            article,
                            language
                          );
                          return (
                            <Link
                              key={article.id}
                              href={`/journal/${article.slug}`}
                              className="flex-1 bg-[var(--color-surface)] border border-[var(--color-border)]/85 hover:border-[var(--color-primary)]/60 rounded-sm p-3.5 shadow-xs hover:shadow-md transition-all duration-300 group flex items-center gap-3.5"
                            >
                              <div className="relative w-24 sm:w-28 h-24 rounded-xs overflow-hidden shrink-0 bg-stone-200">
                                <Image
                                  src={article.image}
                                  alt={isFR ? article.title : article.titleEn}
                                  fill
                                  referrerPolicy="no-referrer"
                                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                                  sizes="120px"
                                />
                              </div>

                              <div className="min-w-0 flex-1 space-y-1.5">
                                <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] font-semibold text-[var(--color-primary)]">
                                  <span className="tabular-nums">
                                    {article.number}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span className="truncate">
                                    {isFR
                                      ? article.rubricLabel
                                      : article.rubricLabelEn}
                                  </span>
                                </div>

                                <h3 className="font-caudex text-base font-normal text-[var(--color-heading)] leading-snug group-hover:text-[var(--color-primary)] transition-colors line-clamp-2">
                                  {isFR ? article.title : article.titleEn}
                                </h3>

                                <div className="flex items-center gap-1.5 text-[11px] text-[var(--color-text-muted)] font-light">
                                  <Clock size={11} className="shrink-0" />
                                  <span>
                                    {isFR ? article.readTime : article.readTimeEn}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span className="tabular-nums">
                                    {words} {isFR ? 'mots' : 'words'}
                                  </span>
                                </div>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>

                    {/* LOWER EDITORIAL SECTION: 02, 06, 07, 08 */}
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold text-[var(--color-primary)]">
                          <span className="w-5 h-[1px] bg-[var(--color-primary)]/60" />
                          <span>
                            {isFR
                              ? 'DOSSIERS & ANALYSES PATRIMONIALES'
                              : 'PATRIMONIAL REPORTS & CULTURE'}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {lowerGridArticles.map((article, idx) => {
                          const words = getJournalArticleWordCount(
                            article,
                            language
                          );
                          return (
                            <motion.article
                              key={article.id}
                              initial={{ opacity: 0, y: 16 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true, margin: '-40px' }}
                              transition={{ duration: 0.45, delay: idx * 0.06 }}
                              className="bg-[var(--color-surface)] border border-[var(--color-border)]/85 hover:border-[var(--color-primary)]/60 rounded-sm overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 group flex flex-col"
                            >
                              <Link
                                href={`/journal/${article.slug}`}
                                className="relative h-48 overflow-hidden bg-stone-200 block"
                              >
                                <Image
                                  src={article.image}
                                  alt={isFR ? article.title : article.titleEn}
                                  fill
                                  referrerPolicy="no-referrer"
                                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                                  sizes="(max-width: 768px) 100vw, 35vw"
                                />
                              </Link>

                              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                                <div className="space-y-2">
                                  <div className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.18em] font-semibold text-[var(--color-primary)]">
                                    <span className="tabular-nums">
                                      {article.number}
                                    </span>
                                    <span aria-hidden="true">·</span>
                                    <span>
                                      {isFR
                                        ? article.rubricLabel
                                        : article.rubricLabelEn}
                                    </span>
                                    <span aria-hidden="true">·</span>
                                    <span className="text-[var(--color-text-muted)] font-normal tabular-nums">
                                      {words} {isFR ? 'mots' : 'words'}
                                    </span>
                                  </div>

                                  <h3 className="font-caudex text-xl font-normal text-[var(--color-heading)] leading-snug group-hover:text-[var(--color-primary)] transition-colors">
                                    <Link href={`/journal/${article.slug}`}>
                                      {isFR ? article.title : article.titleEn}
                                    </Link>
                                  </h3>

                                  <p className="text-xs text-[var(--color-text-muted)] font-light leading-relaxed line-clamp-2">
                                    {isFR ? article.excerpt : article.excerptEn}
                                  </p>
                                </div>

                                <div className="pt-3 border-t border-[var(--color-border)]/70 flex items-center justify-between gap-2 text-xs">
                                  <Link
                                    href={`/journal/${article.slug}`}
                                    className="inline-flex items-center gap-1.5 font-medium text-[var(--color-primary)]"
                                  >
                                    <span>
                                      {isFR ? 'Lire l’article' : 'Read article'}
                                    </span>
                                    <ArrowRight
                                      size={13}
                                      className="transition-transform duration-300 group-hover:translate-x-1"
                                    />
                                  </Link>

                                  <Link
                                    href={getLinkedHref(article)}
                                    className="text-[11px] text-[var(--color-text-muted)] hover:text-[var(--color-primary)] underline underline-offset-4 truncate max-w-[55%]"
                                  >
                                    {isFR
                                      ? article.linkedCta
                                      : article.linkedCtaEn}
                                  </Link>
                                </div>
                              </div>
                            </motion.article>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key={activeRubric}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
                  >
                    {filteredArticles.map((article, idx) => {
                      const words = getJournalArticleWordCount(
                        article,
                        language
                      );
                      return (
                        <motion.article
                          key={article.id}
                          initial={{ opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, delay: idx * 0.06 }}
                          className="bg-[var(--color-surface)] border border-[var(--color-border)]/85 hover:border-[var(--color-primary)]/60 rounded-sm overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 group flex flex-col"
                        >
                          <Link
                            href={`/journal/${article.slug}`}
                            className="relative h-52 overflow-hidden bg-stone-200 block"
                          >
                            <Image
                              src={article.image}
                              alt={isFR ? article.title : article.titleEn}
                              fill
                              referrerPolicy="no-referrer"
                              className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                              sizes="(max-width: 768px) 100vw, 35vw"
                            />
                          </Link>

                          <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                            <div className="space-y-2.5">
                              <div className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.18em] font-semibold text-[var(--color-primary)]">
                                <span className="tabular-nums">
                                  {article.number}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span>
                                  {isFR
                                    ? article.rubricLabel
                                    : article.rubricLabelEn}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span className="text-[var(--color-text-muted)] font-normal tabular-nums">
                                  {words} {isFR ? 'mots' : 'words'}
                                </span>
                              </div>

                              <h2 className="font-caudex text-2xl font-normal text-[var(--color-heading)] leading-snug group-hover:text-[var(--color-primary)] transition-colors">
                                <Link href={`/journal/${article.slug}`}>
                                  {isFR ? article.title : article.titleEn}
                                </Link>
                              </h2>

                              <p className="text-xs sm:text-sm text-[var(--color-text-muted)] font-light leading-relaxed">
                                {isFR ? article.excerpt : article.excerptEn}
                              </p>
                            </div>

                            <div className="pt-4 border-t border-[var(--color-border)]/70 flex flex-wrap items-center justify-between gap-2 text-xs">
                              <Link
                                href={`/journal/${article.slug}`}
                                className="inline-flex items-center gap-1.5 font-semibold text-[var(--color-primary)]"
                              >
                                <span>
                                  {isFR
                                    ? 'Lire le dossier'
                                    : 'Read full dossier'}
                                </span>
                                <ArrowRight
                                  size={13}
                                  className="transition-transform duration-300 group-hover:translate-x-1"
                                />
                              </Link>

                              <Link
                                href={getLinkedHref(article)}
                                className="text-[11px] text-[var(--color-text-muted)] hover:text-[var(--color-primary)] underline underline-offset-4"
                              >
                                {isFR
                                  ? article.linkedCta
                                  : article.linkedCtaEn}
                              </Link>
                            </div>
                          </div>
                        </motion.article>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* RIGHT SIDEBAR: BLOC LETTRE — LA LETTRE CALI SIGNATURE (4 cols) */}
            <aside className="lg:col-span-4 lg:sticky lg:top-32">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.15 }}
                className="relative bg-[var(--color-surface)] border border-[var(--color-secondary)]/45 rounded-sm p-2 shadow-md"
              >
                {/* Inner Double Architectural Border */}
                <div className="border border-[var(--color-border)] rounded-xs p-6 sm:p-7 bg-[#FAF6F0]/60 space-y-5 relative">
                  {/* Subtle Moroccan Corner Accents */}
                  <span className="absolute top-2 left-2 w-3 h-3 border-t border-l border-[var(--color-secondary)]/60 pointer-events-none" />
                  <span className="absolute top-2 right-2 w-3 h-3 border-t border-r border-[var(--color-secondary)]/60 pointer-events-none" />
                  <span className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-[var(--color-secondary)]/60 pointer-events-none" />
                  <span className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-[var(--color-secondary)]/60 pointer-events-none" />

                  <div className="text-center space-y-3 pt-1">
                    <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] font-semibold text-[var(--color-primary)]">
                      <Lock size={11} />
                      <span>
                        {isFR
                          ? 'CLUB PRIVÉ & ANALYSES EXCLUSIVES'
                          : 'PRIVATE BRIEFING & MARKET ACCESS'}
                      </span>
                    </div>

                    <h2 className="font-caudex text-2xl sm:text-[28px] font-normal text-[var(--color-heading)] leading-tight">
                      {isFR
                        ? 'La Lettre CALI Signature'
                        : 'The CALI Signature Letter'}
                    </h2>

                    <p className="text-xs sm:text-sm text-[var(--color-text-muted)] font-light leading-relaxed">
                      {isFR
                        ? 'Une fois par mois, nos analyses du marché et un accès en avant-première à nos nouveaux biens.'
                        : 'Once a month, receive our market intelligence and early private access to newly curated properties.'}
                    </p>
                  </div>

                  {/* Editorial Value Bullets */}
                  <ul className="space-y-2.5 pt-2 pb-1 text-xs text-[var(--color-text)] font-light border-t border-b border-[var(--color-border)]/70 py-4">
                    <li className="flex items-start gap-2.5">
                      <Check
                        size={14}
                        className="text-[var(--color-primary)] shrink-0 mt-0.5"
                      />
                      <span>
                        {isFR
                          ? 'Analyses de marché & tendances de prix'
                          : 'Market benchmarks & quarterly price trends'}
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check
                        size={14}
                        className="text-[var(--color-primary)] shrink-0 mt-0.5"
                      />
                      <span>
                        {isFR
                          ? 'Biens confidentiels avant publication'
                          : 'Off-market properties ahead of release'}
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check
                        size={14}
                        className="text-[var(--color-primary)] shrink-0 mt-0.5"
                      />
                      <span>
                        {isFR
                          ? 'Conseils fiscaux, juridiques & investissement'
                          : 'Tax, notarial & yield optimization insights'}
                      </span>
                    </li>
                  </ul>

                  {/* Subscription Form */}
                  {isSubscribed ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="p-4 bg-[var(--color-surface)] border border-[var(--color-success)]/40 rounded-xs text-center space-y-2"
                    >
                      <CheckCircle2
                        size={24}
                        className="text-[var(--color-success)] mx-auto"
                      />
                      <p className="font-caudex text-lg text-[var(--color-heading)]">
                        {isFR ? 'Inscription confirmée' : 'Subscription Confirmed'}
                      </p>
                      <p className="text-xs text-[var(--color-text-muted)] font-light leading-relaxed">
                        {isFR
                          ? `Vous recevrez notre prochaine édition mensuelle sur ${newsletterEmail}.`
                          : `You will receive our next monthly briefing at ${newsletterEmail}.`}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setIsSubscribed(false);
                          setNewsletterEmail('');
                        }}
                        className="text-[11px] text-[var(--color-primary)] hover:underline pt-1 cursor-pointer"
                      >
                        {isFR
                          ? 'Inscrire une autre adresse'
                          : 'Subscribe another email'}
                      </button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                      <div>
                        <label
                          htmlFor="journal-newsletter-email"
                          className="block text-[10px] uppercase tracking-[0.2em] font-semibold text-[var(--color-text-muted)] mb-1.5"
                        >
                          {isFR ? 'VOTRE ADRESSE E-MAIL' : 'YOUR EMAIL ADDRESS'}
                        </label>
                        <div className="relative flex items-center">
                          <Mail
                            size={14}
                            className="absolute left-3.5 text-[var(--color-primary)]/70 pointer-events-none"
                          />
                          <input
                            id="journal-newsletter-email"
                            type="email"
                            value={newsletterEmail}
                            onChange={(e) => {
                              setNewsletterEmail(e.target.value);
                              if (newsletterError) setNewsletterError('');
                            }}
                            placeholder={
                              isFR
                                ? 'Votre adresse e-mail'
                                : 'Enter your email address'
                            }
                            className="w-full pl-10 pr-3.5 py-3 bg-[var(--color-surface)] border border-[var(--color-border)] focus:border-[var(--color-primary)] rounded-xs text-xs text-[var(--color-text)] outline-none transition-colors"
                          />
                        </div>
                        {newsletterError && (
                          <p className="mt-1.5 text-[11px] text-[var(--color-error)]">
                            {newsletterError}
                          </p>
                        )}
                      </div>

                      <button
                        type="submit"
                        className="w-full py-3.5 px-5 bg-[var(--color-button)] hover:bg-[var(--color-button-hover)] text-[var(--color-button-text)] text-xs uppercase tracking-[0.22em] font-semibold rounded-xs shadow-sm transition-all duration-300 inline-flex items-center justify-center gap-2 group cursor-pointer"
                      >
                        <span>{isFR ? 'JE M’INSCRIS' : 'SUBSCRIBE'}</span>
                        <ArrowRight
                          size={14}
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </button>
                    </form>
                  )}

                  <p className="text-[11px] text-[var(--color-text-muted)] font-light text-center leading-relaxed pt-1">
                    {isFR
                      ? 'Vos informations restent strictement confidentielles et ne sont jamais transmises à des tiers. Désinscription en un clic.'
                      : 'Your details remain strictly confidential and are never shared with third parties. Unsubscribe in one click.'}
                  </p>
                </div>
              </motion.div>
            </aside>
          </div>
        </div>
      </main>

      <Footer language={language} />
      <FloatingWhatsApp language={language} />
    </div>
  );
}
