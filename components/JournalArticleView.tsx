'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Clock,
  HelpCircle,
  MapPin,
  Sparkles,
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { Language } from '@/lib/translations';
import {
  JOURNAL_ARTICLES,
  JournalArticle,
  getJournalArticleWordCount,
} from '@/lib/data/journal';

interface JournalArticleViewProps {
  article: JournalArticle;
}

export default function JournalArticleView({ article }: JournalArticleViewProps) {
  const [language, setLanguage] = useState<Language>('FR');
  const isFR = language === 'FR';

  const wordCount = getJournalArticleWordCount(article, language);
  const relatedArticles = JOURNAL_ARTICLES.filter(
    (a) => a.id !== article.id
  ).slice(0, 3);

  const getLinkedHref = (target: JournalArticle) => {
    const label = isFR ? target.title : target.titleEn;
    return `/?service=${target.linkedService}&context=${encodeURIComponent(
      `Journal : ${label}`
    )}#contact`;
  };

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)] flex flex-col font-montserrat">
      <Header language={language} onLanguageChange={setLanguage} />

      <main className="flex-1 pt-36 sm:pt-40 pb-24">
        <article className="max-w-4xl mx-auto px-6 md:px-10">
          {/* Breadcrumb & Back Link */}
          <nav
            aria-label={isFR ? 'Fil d’Ariane' : 'Breadcrumb'}
            className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[var(--color-border)] text-xs"
          >
            <Link
              href="/journal"
              className="inline-flex items-center gap-2 uppercase tracking-[0.18em] font-semibold text-[var(--color-primary)] hover:text-[var(--color-primary-hover)] transition-colors"
            >
              <ArrowLeft size={14} />
              <span>{isFR ? 'Retour au Journal' : 'Back to Journal'}</span>
            </Link>

            <div className="flex items-center gap-2 text-[11px] text-[var(--color-text-muted)] font-light">
              <MapPin size={12} className="text-[var(--color-primary)] shrink-0" />
              <span>{isFR ? article.geoLocation : article.geoLocationEn}</span>
            </div>
          </nav>

          {/* Editorial Masthead (On Ivory Background for #A37409 h1 Contrast) */}
          <motion.header
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="space-y-4 mb-8"
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] uppercase tracking-[0.2em] font-semibold text-[var(--color-primary)]">
              <span className="inline-flex items-center gap-1.5">
                <BookOpen size={12} />
                <span className="tabular-nums">{article.number}</span>
                <span aria-hidden="true">·</span>
                <span>{isFR ? article.rubricLabel : article.rubricLabelEn}</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-[var(--color-text-muted)] font-normal">
                <Clock size={11} />
                <span>{isFR ? article.readTime : article.readTimeEn}</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-[var(--color-text-muted)] font-normal tabular-nums">
                {wordCount} {isFR ? 'mots' : 'words'}
              </span>
            </div>

            <h1 className="font-caudex text-3xl sm:text-4xl md:text-[46px] font-normal tracking-tight leading-[1.15]">
              {isFR ? article.title : article.titleEn}
            </h1>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--color-text-muted)] pt-1">
              <span>
                {isFR ? 'Par' : 'By'}{' '}
                <strong className="font-semibold text-[var(--color-heading)]">
                  {article.author}
                </strong>{' '}
                — {isFR ? article.authorRole : article.authorRoleEn}
              </span>
              <span>{isFR ? article.publishedDate : article.publishedDateEn}</span>
            </div>
          </motion.header>

          {/* Architectural Hero Image */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="relative h-64 sm:h-80 md:h-[420px] rounded-sm overflow-hidden border border-[var(--color-border)] shadow-lg mb-10 bg-stone-900"
          >
            <Image
              src={article.image}
              alt={isFR ? article.title : article.titleEn}
              fill
              priority
              referrerPolicy="no-referrer"
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 900px"
            />
          </motion.div>

          {/* Main Editorial Card */}
          <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-sm p-6 sm:p-10 md:p-14 shadow-sm space-y-9">
            {/* Editorial Lead with Drop Cap */}
            <p className="text-base sm:text-lg text-[var(--color-heading)] font-light leading-relaxed first-letter:font-caudex first-letter:text-5xl first-letter:float-left first-letter:mr-3 first-letter:leading-none first-letter:text-[var(--color-primary)]">
              {isFR ? article.lead : article.leadEn}
            </p>

            {/* GEO Answer-First Executive Summary ("L'essentiel en bref") */}
            <aside
              aria-label={isFR ? 'L’essentiel en bref' : 'Executive Summary'}
              className="p-5 sm:p-6 bg-[#FAF6F0] border-l-3 border-[var(--color-primary)] rounded-xs space-y-2"
            >
              <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-semibold text-[var(--color-primary)]">
                <Sparkles size={13} />
                <span>
                  {isFR
                    ? 'L’ESSENTIEL EN BREF · REPÈRES CLÉS'
                    : 'KEY TAKEAWAYS · DIRECT BRIEFING'}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[var(--color-text)] font-normal leading-relaxed">
                {isFR ? article.geoSummary : article.geoSummaryEn}
              </p>
            </aside>

            {/* Structured Sections */}
            <div className="space-y-8">
              {article.sections.map((section, idx) => (
                <section key={idx} className="space-y-4">
                  <h2 className="font-caudex text-xl sm:text-2xl font-normal text-[var(--color-heading)]">
                    {isFR ? section.heading : section.headingEn}
                  </h2>

                  <div className="space-y-3.5 text-sm text-[var(--color-text)] font-light leading-relaxed">
                    {(isFR ? section.paragraphs : section.paragraphsEn).map(
                      (para, pIdx) => (
                        <p key={pIdx}>{para}</p>
                      )
                    )}
                  </div>

                  {section.highlights && section.highlights.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
                      {section.highlights.map((item, hIdx) => (
                        <div
                          key={hIdx}
                          className="p-4 bg-[var(--color-background)] border border-[var(--color-border)]/85 rounded-xs"
                        >
                          <div className="text-[10px] uppercase tracking-[0.16em] text-[var(--color-text-muted)] font-semibold mb-1">
                            {isFR ? item.label : item.labelEn}
                          </div>
                          <div className="font-caudex text-lg text-[var(--color-primary)] tabular-nums">
                            {isFR ? item.value : item.valueEn}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* Structured FAQ Section (SEO & GEO Rich Answers) */}
            {article.faqs && article.faqs.length > 0 && (
              <section className="pt-8 border-t border-[var(--color-border)] space-y-4">
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[var(--color-primary)]">
                  <HelpCircle size={14} />
                  <span>
                    {isFR
                      ? 'QUESTIONS FRÉQUENTES · CONSEIL PATRIMONIAL'
                      : 'FREQUENTLY ASKED QUESTIONS'}
                  </span>
                </div>

                <div className="space-y-3">
                  {article.faqs.map((faq, fIdx) => (
                    <div
                      key={fIdx}
                      className="p-4 sm:p-5 bg-[var(--color-background)]/65 border border-[var(--color-border)]/80 rounded-xs space-y-1.5"
                    >
                      <h3 className="font-caudex text-lg font-normal text-[var(--color-heading)]">
                        {isFR ? faq.question : faq.questionEn}
                      </h3>
                      <p className="text-xs sm:text-sm text-[var(--color-text-muted)] font-light leading-relaxed">
                        {isFR ? faq.answer : faq.answerEn}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* EN BAS DE CHAQUE ARTICLE: Linked Service Callout */}
            <div className="mt-8 p-6 sm:p-8 bg-[#FAF6F0] border border-[var(--color-secondary)]/45 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <div className="text-[10px] uppercase tracking-[0.22em] font-semibold text-[var(--color-primary)]">
                  {isFR
                    ? 'PASSER À L’ACTION · MAISON CALI'
                    : 'NEXT STEP · MAISON CALI'}
                </div>
                <h3 className="font-caudex text-xl sm:text-2xl font-normal text-[var(--color-heading)]">
                  {isFR ? article.linkedPrompt : article.linkedPromptEn}
                </h3>
              </div>

              <Link
                href={getLinkedHref(article)}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[var(--color-button)] hover:bg-[var(--color-button-hover)] text-[var(--color-button-text)] text-xs uppercase tracking-[0.2em] font-semibold rounded-xs shadow-md transition-all duration-300 shrink-0 whitespace-nowrap group"
              >
                <span>{isFR ? article.linkedCta : article.linkedCtaEn}</span>
                <ArrowRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>

          {/* Related Articles for SEO Internal Linking */}
          <section className="mt-14 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold text-[var(--color-primary)]">
              <span className="w-5 h-[1px] bg-[var(--color-primary)]/60" />
              <span>
                {isFR ? 'À LIRE ÉGALEMENT DANS LE JOURNAL' : 'FURTHER READING'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/journal/${rel.slug}`}
                  className="bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-primary)]/60 rounded-sm overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 group flex flex-col"
                >
                  <div className="relative h-36 bg-stone-200 overflow-hidden">
                    <Image
                      src={rel.image}
                      alt={isFR ? rel.title : rel.titleEn}
                      fill
                      referrerPolicy="no-referrer"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 300px"
                    />
                  </div>
                  <div className="p-4 space-y-1.5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.18em] font-semibold text-[var(--color-primary)] mb-1">
                        {rel.number} · {isFR ? rel.rubricLabel : rel.rubricLabelEn}
                      </div>
                      <h3 className="font-caudex text-base font-normal text-[var(--color-heading)] group-hover:text-[var(--color-primary)] transition-colors line-clamp-2">
                        {isFR ? rel.title : rel.titleEn}
                      </h3>
                    </div>
                    <span className="text-[11px] text-[var(--color-text-muted)] pt-1 inline-flex items-center gap-1">
                      <span>{isFR ? rel.readTime : rel.readTimeEn}</span>
                      <ArrowRight size={11} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </article>
      </main>

      <Footer language={language} />
      <FloatingWhatsApp language={language} />
    </div>
  );
}
