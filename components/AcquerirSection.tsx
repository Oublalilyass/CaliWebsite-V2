'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  Layers,
  ShieldCheck,
  Key,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  LucideIcon,
} from 'lucide-react';
import { Language, translations } from '@/lib/translations';
import { ServiceType } from '@/components/ContactForm';
import { Property } from '@/types/property';
import { PROPERTIES_DATA } from '@/lib/data/properties';

interface AcquerirSectionProps {
  language: Language;
  standalone?: boolean;
  featuredProperties?: Property[];
  onOpenContact?: () => void;
  onOpenContactWithService?: (service: ServiceType, context?: string) => void;
  selectionSlot?: React.ReactNode;
}

export default function AcquerirSection({
  language,
  standalone,
  featuredProperties,
  onOpenContact,
  onOpenContactWithService,
  selectionSlot,
}: AcquerirSectionProps) {
  const t = translations[language].acquerir;
  const isFR = language === 'FR';

  const slides =
    featuredProperties && featuredProperties.length > 0
      ? featuredProperties.slice(0, 4)
      : PROPERTIES_DATA.filter((p) => !p.isOffMarket && p.type !== 'OFF Market').slice(0, 4);

  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isShowcasePaused, setIsShowcasePaused] = useState(false);

  const safeSlideIndex = slides.length > 0 ? activeSlideIndex % slides.length : 0;
  const currentProperty = slides[safeSlideIndex] || PROPERTIES_DATA[0];

  useEffect(() => {
    if (isShowcasePaused || slides.length <= 1) return;
    const timer = setInterval(() => {
      setActiveSlideIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isShowcasePaused, slides.length]);

  const methodIcons: LucideIcon[] = [Search, Layers, ShieldCheck, Key, Sparkles];

  const handlePrevSlide = () => {
    setActiveSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNextSlide = () => {
    setActiveSlideIndex((prev) => (prev + 1) % slides.length);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="acquerir"
      className={`${
        standalone ? 'pt-[108px] sm:pt-[120px] pb-20' : 'py-24 md:py-32 border-t border-[var(--color-border)]/70'
      } bg-[var(--color-background)] text-[var(--color-text)] font-montserrat relative z-10 overflow-hidden`}
    >
      {/* ========================================================= */}
      {/* 1. TOP SUB-BAR (Breadcrumb + Mandate Context)             */}
      {/* ========================================================= */}
      {standalone && (
        <div className="w-full bg-[var(--color-background)] border-b border-[var(--color-border)]">
          <div className="max-w-7xl mx-auto px-6 md:px-12 py-3.5 flex flex-wrap items-center justify-between gap-4 text-[11px] uppercase tracking-[0.2em]">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-semibold text-[var(--color-heading)] hover:text-[var(--color-primary)] transition-colors"
            >
              <ArrowLeft size={13} />
              <span>{isFR ? 'Retour à l’accueil' : 'Back to Home'}</span>
            </Link>
            <span className="text-[var(--color-text-muted)] font-medium">
              {isFR ? 'Mandat de Recherche Patrimoniale · Acquérir' : 'Search Mandate · Acquire'}
            </span>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 2. FULL-BLEED CINEMATIC PORTFOLIO HERO SLIDE BANNER       */}
      {/* ========================================================= */}
      <div
        id="galerie-signature"
        onMouseEnter={() => setIsShowcasePaused(true)}
        onMouseLeave={() => setIsShowcasePaused(false)}
        className="relative w-full h-[420px] sm:h-[500px] md:h-[560px] bg-stone-900 overflow-hidden select-none"
      >
        {/* Cross-fading Full-Bleed Architectural Images */}
        <AnimatePresence mode="sync">
          <motion.div
            key={currentProperty.id}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
            className="absolute inset-0"
          >
            <Image
              src={currentProperty.image}
              alt={isFR ? currentProperty.title : currentProperty.titleEn}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </AnimatePresence>

        {/* Cinematic Dark Scrim for High Contrast Readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/30 pointer-events-none z-10"
        />

        {/* Centered Editorial Title Lockup */}
        <div className="relative z-20 h-full max-w-5xl mx-auto px-6 flex flex-col items-center justify-center text-center pb-6">
          <div className="inline-flex items-center gap-3 text-[11px] sm:text-xs uppercase tracking-[0.3em] font-medium text-white/90 mb-4">
            <span className="w-8 sm:w-10 h-[1px] bg-white/55" />
            <span>{t.kicker}</span>
            <span className="w-8 sm:w-10 h-[1px] bg-white/55" />
          </div>

          {standalone ? (
            <h1 className="title-hero-white font-caudex text-5xl sm:text-6xl md:text-7xl font-normal tracking-tight leading-none mb-4 drop-shadow-md">
              {t.title}
            </h1>
          ) : (
            <h2 className="font-caudex text-5xl sm:text-6xl md:text-7xl font-normal tracking-tight text-white !text-white leading-none mb-4 drop-shadow-md">
              {t.title}
            </h2>
          )}

          <p className="font-caudex italic text-lg sm:text-xl md:text-2xl text-white/95 font-light max-w-2xl leading-relaxed drop-shadow-sm">
            {t.heading}
          </p>
        </div>

        {/* Bottom Architectural Carousel Controls: ←  • • • •  → */}
        <div className="absolute bottom-6 inset-x-0 z-20">
          <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
            <button
              type="button"
              onClick={handlePrevSlide}
              aria-label={isFR ? 'Diapositive précédente' : 'Previous slide'}
              className="p-2 text-white/80 hover:text-white transition-all hover:-translate-x-1 cursor-pointer"
            >
              <ArrowLeft size={20} strokeWidth={1.6} />
            </button>

            <div className="flex items-center gap-2.5" role="tablist" aria-label={isFR ? 'Sélection du diaporama' : 'Slide selector'}>
              {slides.map((slide, idx) => {
                const isActive = idx === safeSlideIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`${isFR ? 'Bien' : 'Property'} ${idx + 1}: ${isFR ? slide.title : slide.titleEn}`}
                    onClick={() => setActiveSlideIndex(idx)}
                    className={`rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'w-3 h-3 bg-[var(--color-primary)] shadow-md ring-2 ring-white/30'
                        : 'w-2 h-2 bg-white/60 hover:bg-white'
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleNextSlide}
              aria-label={isFR ? 'Diapositive suivante' : 'Next slide'}
              className="p-2 text-white/80 hover:text-white transition-all hover:translate-x-1 cursor-pointer"
            >
              <ArrowRight size={20} strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* 3. MAIN CONTENT CONTAINER (NOTRE MÉTHODE + PORTFOLIO)     */}
      {/* ========================================================= */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 pt-16 sm:pt-20">
        {/* ========================================================= */}
        {/* STAGE 03: NOTRE MÉTHODE (Wave Timeline Preserved)         */}
        {/* ========================================================= */}
        <div id="notre-methode" className="mb-20">
          <div className="max-w-3xl mb-10 md:mb-6">
            <div className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.25em] font-semibold text-[var(--color-primary)] mb-3">
              <span className="w-6 h-[1px] bg-[var(--color-primary)]/60" />
              <span>{t.methodKicker}</span>
            </div>
            <h2 className="font-caudex text-3xl sm:text-4xl md:text-5xl font-normal text-[var(--color-heading)] mb-3">
              {t.methodTitle}
            </h2>
            <p className="text-sm sm:text-base text-[var(--color-text-muted)] font-light leading-relaxed">
              {t.methodSubtitle}
            </p>
          </div>

          {/* Desktop Flowing Wave Timeline */}
          <div className="hidden md:block relative w-full h-[500px] select-none">
            {/* Subtle warm radial glow behind the timeline */}
            <div
              className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-72 rounded-full pointer-events-none opacity-60"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(196, 119, 85, 0.12) 0%, rgba(247, 240, 232, 0) 70%)',
              }}
            />

            {/* Flowing SVG Wave Curves */}
            <svg
              viewBox="0 0 1000 500"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              {/* Subtle secondary accent wave */}
              <motion.path
                d="M 0,235 C 90,195 190,295 320,255 C 470,210 620,315 800,245 C 895,208 955,220 1000,195"
                fill="none"
                stroke="var(--color-secondary)"
                strokeWidth="1.2"
                strokeOpacity="0.32"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 1.5, ease: 'easeInOut' }}
              />
              {/* Primary flowing timeline wave */}
              <motion.path
                d="M 0,265 C 45,240 60,210 100,210 C 180,210 220,295 300,295 C 380,295 420,215 500,215 C 580,215 620,295 700,295 C 780,295 820,205 900,205 C 945,205 975,175 1000,150"
                fill="none"
                stroke="var(--color-primary)"
                strokeWidth="1.75"
                strokeOpacity="0.7"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 1.3, ease: 'easeInOut' }}
              />
            </svg>

            {/* 5 Timeline Nodes & Alternating Content Blocks */}
            {t.methods.map((step, idx) => {
              const IconComponent = methodIcons[idx] || Search;
              const nodeCoords = [
                { left: '10%', y: 210, isAbove: true },
                { left: '30%', y: 295, isAbove: false },
                { left: '50%', y: 215, isAbove: true },
                { left: '70%', y: 295, isAbove: false },
                { left: '90%', y: 205, isAbove: true },
              ];
              const coord = nodeCoords[idx];
              const stemLength = 38;

              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: coord.isAbove ? -12 : 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.55, delay: 0.15 + idx * 0.1 }}
                  className="group"
                >
                  {/* Node Circle directly on the wave */}
                  <div
                    style={{ left: coord.left, top: `${coord.y}px` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                  >
                    <div className="w-3.5 h-3.5 rounded-full bg-[var(--color-surface)] border-2 border-[var(--color-primary)] shadow-xs group-hover:scale-125 group-hover:bg-[var(--color-primary)] transition-all duration-300" />
                  </div>

                  {/* Thin Vertical Stem */}
                  <div
                    style={{
                      left: coord.left,
                      top: coord.isAbove ? `${coord.y - stemLength - 6}px` : `${coord.y + 6}px`,
                      height: `${stemLength}px`,
                    }}
                    className="absolute -translate-x-1/2 w-[1px] bg-[var(--color-primary)]/45 group-hover:bg-[var(--color-primary)] transition-colors duration-300 z-10"
                  />

                  {/* Minimalist Content Block */}
                  <div
                    style={
                      coord.isAbove
                        ? { left: coord.left, bottom: `${500 - coord.y + stemLength + 14}px` }
                        : { left: coord.left, top: `${coord.y + stemLength + 14}px` }
                    }
                    className="absolute -translate-x-1/2 w-[185px] lg:w-[210px] text-center z-20"
                  >
                    <div className="w-9 h-9 mx-auto mb-3 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-primary)] flex items-center justify-center shadow-xs group-hover:bg-[var(--color-primary)] group-hover:text-white group-hover:border-[var(--color-primary)] transition-all duration-300">
                      <IconComponent size={16} strokeWidth={1.6} />
                    </div>
                    <h4 className="font-caudex text-lg lg:text-xl font-normal text-[var(--color-heading)] mb-1.5 leading-snug">
                      <span className="text-[var(--color-primary)] mr-1.5">{step.num} :</span>
                      <span>{step.title}</span>
                    </h4>
                    <p className="text-xs text-[var(--color-text-muted)] font-light leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Mobile Vertical Minimalist Timeline */}
          <div className="md:hidden relative pl-8 space-y-8 before:content-[''] before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[1px] before:bg-[var(--color-primary)]/35">
            {t.methods.map((step, idx) => {
              const IconComponent = methodIcons[idx] || Search;
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="relative"
                >
                  <div className="absolute -left-[27px] top-1 w-3.5 h-3.5 rounded-full bg-[var(--color-surface)] border-2 border-[var(--color-primary)]" />
                  <div className="flex items-start gap-3.5">
                    <div className="w-8 h-8 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-primary)] flex items-center justify-center shrink-0 mt-0.5">
                      <IconComponent size={14} strokeWidth={1.6} />
                    </div>
                    <div>
                      <h4 className="font-caudex text-lg font-normal text-[var(--color-heading)] mb-1">
                        <span className="text-[var(--color-primary)] mr-1.5">{step.num} :</span>
                        <span>{step.title}</span>
                      </h4>
                      <p className="text-xs text-[var(--color-text-muted)] font-light leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="mt-10 md:mt-6 max-w-3xl mx-auto text-center font-caudex text-xl sm:text-2xl md:text-[26px] font-normal text-[var(--color-heading)] leading-relaxed"
          >
            {isFR
              ? 'De Marrakech à Essaouira, nous trouvons, vérifions et négocions le bien idéal au juste prix.'
              : 'From Marrakech to Essaouira, we source, inspect, and negotiate the ideal property at fair market value.'}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: 0.25 }}
            className="mt-8 flex justify-center"
          >
            <button
              type="button"
              onClick={() => {
                if (onOpenContactWithService) {
                  onOpenContactWithService('acquerir');
                } else if (onOpenContact) {
                  onOpenContact();
                } else {
                  scrollToSection('contact');
                }
              }}
              className="inline-flex items-center gap-3 px-7 py-3.5 bg-[var(--color-button)] hover:bg-[var(--color-button-hover)] text-[var(--color-button-text)] text-xs uppercase tracking-widest font-semibold rounded-xs transition-all duration-300 shadow-lg group cursor-pointer"
            >
              <span>{isFR ? 'Confier ma recherche' : 'Start Your Acquisition'}</span>
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
          </motion.div>
        </div>

        {/* ========================================================= */}
        {/* STAGE 04: PORTFOLIO DE PRESTIGE — NOTRE SÉLECTION         */}
        {/* ========================================================= */}
        {selectionSlot}
      </div>
    </section>
  );
}
