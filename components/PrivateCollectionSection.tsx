'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import {
  Lock,
  ArrowRight,
  FileText,
  PhoneCall,
  ShieldCheck,
  ArrowLeft,
} from 'lucide-react';
import { Language } from '@/lib/translations';

interface PrivateCollectionSectionProps {
  language: Language;
  standalone?: boolean;
  onRequestAccess: (propertyTypeContext?: string) => void;
}

export default function PrivateCollectionSection({
  language,
  standalone,
  onRequestAccess,
}: PrivateCollectionSectionProps) {
  const isFR = language === 'FR';

  const heroSlides = [
    {
      id: 'offmarket-slide-1',
      image: '/assets/aistudio/WhatsApp_Image_2026-11-22_at_6.46.51_PM__3__a31d101a.jpeg',
      alt: isFR
        ? 'Villa Zahi — Domaine confidentiel de 4 500 m² à 25 minutes de Marrakech'
        : 'Villa Zahi — Confidential 4,500 sqm estate 25 minutes from Marrakech',
    },
    {
      id: 'offmarket-slide-2',
      image: '/images/kasbah_palace_pool.jpg',
      alt: isFR
        ? 'Palais Kasbah des Cimes — La Palmeraie, Marrakech'
        : 'Kasbah des Cimes Palace — Palmeraie, Marrakech',
    },
    {
      id: 'offmarket-slide-3',
      image: '/images/luxury_villa_showcase_1791478175312.jpg',
      alt: isFR
        ? 'Domaine Secret de l’Amelkis — Collection Off-Market Marrakech'
        : 'Secret Amelkis Estate — Off-Market Collection Marrakech',
    },
    {
      id: 'offmarket-slide-4',
      image: '/images/kasbah_golden_facade.jpg',
      alt: isFR
        ? 'Demeure Andalouse Les Palmiers — Palmeraie Est, Marrakech'
        : 'Les Palmiers Andalusian Estate — Eastern Palmeraie, Marrakech',
    },
  ];

  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isShowcasePaused, setIsShowcasePaused] = useState(false);

  const safeSlideIndex = activeSlideIndex % heroSlides.length;
  const currentSlide = heroSlides[safeSlideIndex];

  useEffect(() => {
    if (!standalone || isShowcasePaused) return;
    const timer = setInterval(() => {
      setActiveSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [standalone, isShowcasePaused, heroSlides.length]);

  const handlePrevSlide = () => {
    setActiveSlideIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const handleNextSlide = () => {
    setActiveSlideIndex((prev) => (prev + 1) % heroSlides.length);
  };

  const vignettes = isFR
    ? [
        {
          id: 'riad-historique',
          title: 'Riad Historique',
          location: 'Médina de Marrakech',
          price: 'Sur demande',
          detailLabel: 'Détail d’arche et boiserie sculptée',
          image: '/images/marrakech_kasbah_interior.jpg',
          objectPos: 'object-[center_25%]',
          context: 'Riad historique — Médina de Marrakech (Collection Privée)',
        },
        {
          id: 'villa-domaine',
          title: 'Villa de Domaine',
          location: 'Palmeraie de Marrakech',
          price: 'Sur demande',
          detailLabel: 'Colonnade privée et bassin miroir',
          image: '/images/marrakech_kasbah_facade.jpg',
          objectPos: 'object-[center_45%]',
          context: 'Villa de domaine — Palmeraie de Marrakech (Collection Privée)',
        },
        {
          id: 'demeure-famille',
          title: 'Demeure de Famille',
          location: 'Guéliz & Environs',
          price: 'Sur demande',
          detailLabel: 'Patio ombragé et jardin confidentiel',
          image: '/images/marrakech_modern_garden.jpg',
          objectPos: 'object-[center_60%]',
          context: 'Demeure de famille — Guéliz & Environs (Collection Privée)',
        },
      ]
    : [
        {
          id: 'riad-historique',
          title: 'Historic Riad',
          location: 'Marrakech Medina',
          price: 'Upon request',
          detailLabel: 'Carved cedarwood and archway detail',
          image: '/images/marrakech_kasbah_interior.jpg',
          objectPos: 'object-[center_25%]',
          context: 'Historic Riad — Marrakech Medina (Private Collection)',
        },
        {
          id: 'villa-domaine',
          title: 'Private Estate Villa',
          location: 'Marrakech Palmeraie',
          price: 'Upon request',
          detailLabel: 'Private colonnade and mirror pool',
          image: '/images/marrakech_kasbah_facade.jpg',
          objectPos: 'object-[center_45%]',
          context: 'Private Estate Villa — Marrakech Palmeraie (Private Collection)',
        },
        {
          id: 'demeure-famille',
          title: 'Family Residence',
          location: 'Guéliz & Surroundings',
          price: 'Upon request',
          detailLabel: 'Shaded courtyard and secluded garden',
          image: '/images/marrakech_modern_garden.jpg',
          objectPos: 'object-[center_60%]',
          context: 'Family Residence — Guéliz & Surroundings (Private Collection)',
        },
      ];

  const steps = isFR
    ? [
        {
          num: '01',
          title: 'Votre demande',
          desc: 'Vous remplissez le formulaire ci-dessous.',
          icon: FileText,
        },
        {
          num: '02',
          title: 'Un échange confidentiel',
          desc: 'Ahlam HAMZAOUI vous appelle pour discuter de votre projet.',
          icon: PhoneCall,
        },
        {
          num: '03',
          title: 'Votre sélection',
          desc: 'Vous recevez les dossiers correspondant à votre recherche, sous engagement de confidentialité.',
          icon: ShieldCheck,
        },
      ]
    : [
        {
          num: '01',
          title: 'Your Request',
          desc: 'Complete the confidential access form below.',
          icon: FileText,
        },
        {
          num: '02',
          title: 'Private Consultation',
          desc: 'Ahlam HAMZAOUI calls you personally to discuss your criteria.',
          icon: PhoneCall,
        },
        {
          num: '03',
          title: 'Curated Dossiers',
          desc: 'You receive private property dossiers tailored to your search under NDA.',
          icon: ShieldCheck,
        },
      ];

  const handleScrollToVendre = () => {
    const el = document.getElementById('vendre');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = '/vendre';
    }
  };

  return (
    <section
      id="collection-privee"
      className={`${
        standalone
          ? 'pt-[108px] sm:pt-[120px] pb-24'
          : 'py-24 md:py-32 border-t border-[var(--color-border)]/70'
      } bg-[var(--color-background)] text-[var(--color-text)] font-montserrat relative overflow-hidden`}
    >
      {/* Subtle ambient background warmth */}
      <div className="absolute top-24 left-0 w-96 h-96 bg-[var(--color-primary)]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-24 right-0 w-96 h-96 bg-[var(--color-secondary)]/5 rounded-full blur-3xl pointer-events-none" />

      {/* ========================================================= */}
      {/* 1. TOP SUB-BAR (Breadcrumb + Off-Market Context)          */}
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
              {isFR ? 'Collection Privée · Off-Market' : 'Private Collection · Off-Market'}
            </span>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 2. FULL-BLEED CINEMATIC HERO SLIDE BANNER (Standalone)    */}
      {/* ========================================================= */}
      {standalone && (
        <div
          onMouseEnter={() => setIsShowcasePaused(true)}
          onMouseLeave={() => setIsShowcasePaused(false)}
          className="relative w-full h-[420px] sm:h-[500px] md:h-[560px] bg-stone-900 overflow-hidden select-none"
        >
          <AnimatePresence mode="sync">
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.75, ease: 'easeOut' }}
              className="absolute inset-0"
            >
              <Image
                src={currentSlide.image}
                alt={currentSlide.alt}
                fill
                priority
                sizes="100vw"
                className="object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </AnimatePresence>

          {/* Cinematic Dark Scrim */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/45 to-black/35 pointer-events-none z-10"
          />

          {/* Centered Editorial Title (White H1) + Italic Subtitle */}
          <div className="relative z-20 h-full max-w-5xl mx-auto px-6 flex flex-col items-center justify-center text-center pb-6">
            <div className="inline-flex items-center gap-3 text-[11px] sm:text-xs uppercase tracking-[0.3em] font-medium text-white/90 mb-4">
              <span className="w-8 sm:w-10 h-[1px] bg-white/55" />
              <span>
                {isFR ? 'COLLECTION PRIVÉE · OFF-MARKET' : 'PRIVATE COLLECTION · OFF-MARKET'}
              </span>
              <span className="w-8 sm:w-10 h-[1px] bg-white/55" />
            </div>

            <h1 className="title-hero-white font-caudex text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight leading-[1.1] mb-4 drop-shadow-md text-balance">
              {isFR
                ? 'Des biens qui ne s’affichent pas'
                : 'Exceptional properties that remain unseen'}
            </h1>

            <p className="font-caudex italic text-lg sm:text-xl md:text-2xl text-white/95 font-light max-w-2xl leading-relaxed drop-shadow-sm">
              {isFR
                ? 'Une discrétion absolue pour nos propriétés les plus confidentielles à Marrakech.'
                : 'Absolute discretion for our most confidential estates in Marrakech.'}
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

              <div
                className="flex items-center gap-2.5"
                role="tablist"
                aria-label={isFR ? 'Sélection du diaporama' : 'Slide selector'}
              >
                {heroSlides.map((slide, idx) => {
                  const isActive = idx === safeSlideIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={slide.alt}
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
      )}

      <div className={`max-w-7xl mx-auto px-6 md:px-12 relative z-10 ${standalone ? 'pt-16 sm:pt-20' : ''}`}>
        {/* ========================================================= */}
        {/* 3. UPPER 2-COLUMN EDITORIAL SPLIT + ARCHITECTURAL VIGNETTES */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Narrative, CTA, and Seller Link */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.25em] font-semibold text-[var(--color-primary)]">
              <span className="w-6 h-[1px] bg-[var(--color-primary)]/60" />
              <span>
                {standalone
                  ? isFR
                    ? 'ACCÈS CONFIDENTIEL'
                    : 'CONFIDENTIAL ACCESS'
                  : isFR
                  ? 'COLLECTION PRIVÉE'
                  : 'PRIVATE COLLECTION'}
              </span>
            </div>

            {standalone ? (
              <h2 className="font-caudex text-3xl sm:text-4xl font-normal text-[var(--color-heading)] tracking-tight leading-[1.15] text-balance">
                {isFR
                  ? 'Des propriétés d’exception réservées à notre cercle privé'
                  : 'Rare estates reserved exclusively for our private circle'}
              </h2>
            ) : (
              <>
                <h2 className="font-caudex text-3xl sm:text-4xl md:text-5xl font-normal text-[var(--color-heading)] tracking-tight leading-[1.12] text-balance">
                  {isFR
                    ? 'Des biens qui ne s’affichent pas'
                    : 'Exceptional properties that remain unseen'}
                </h2>
                <p className="font-caudex text-xl sm:text-2xl text-[var(--color-primary)] italic font-light leading-snug">
                  {isFR
                    ? 'Une discrétion absolue pour nos propriétés les plus confidentielles à Marrakech.'
                    : 'Absolute discretion for our most confidential estates in Marrakech.'}
                </p>
              </>
            )}

            <p className="text-sm sm:text-base text-[var(--color-text-muted)] font-light leading-relaxed">
              {isFR
                ? 'Certains de nos clients ne souhaitent pas que leurs propriétés apparaissent en ligne. Riads historiques, villas de domaine, demeures de famille : ces propriétés sont réservées à une clientèle que nous connaissons.'
                : 'Some of our clients prefer their residences never to appear publicly online. Historic riads, private estates, and family homes: these properties are reserved exclusively for clients we know personally.'}
            </p>

            {/* Primary CTA + Confidentiality Reassurance */}
            <div className="pt-2 space-y-3">
              <div className="inline-block p-1 border border-[var(--color-primary)]/35 rounded-sm">
                <button
                  type="button"
                  onClick={() => onRequestAccess()}
                  className="inline-flex items-center justify-center gap-3 px-6 py-3.5 bg-[var(--color-button)] hover:bg-[var(--color-button-hover)] text-[var(--color-button-text)] text-xs uppercase tracking-[0.18em] font-semibold rounded-xs transition-all duration-300 shadow-md group cursor-pointer whitespace-nowrap"
                >
                  <Lock size={14} strokeWidth={1.8} />
                  <span>
                    {isFR
                      ? 'DEMANDER L’ACCÈS À LA COLLECTION'
                      : 'REQUEST COLLECTION ACCESS'}
                  </span>
                </button>
              </div>

              <p className="text-xs text-[var(--color-text-muted)] font-light leading-relaxed max-w-md">
                {isFR
                  ? 'Vos informations restent strictement confidentielles et ne sont jamais transmises à des tiers.'
                  : 'Your information remains strictly confidential and is never shared with third parties.'}
              </p>
            </div>

            {/* POUR LES VENDEURS */}
            <div className="pt-7 mt-8 border-t border-[var(--color-border)] space-y-2.5">
              <div className="text-xs uppercase tracking-[0.25em] font-semibold text-[var(--color-heading)]">
                {isFR ? 'POUR LES VENDEURS' : 'FOR SELLERS'}
              </div>
              <p className="font-caudex text-base sm:text-lg text-[var(--color-text-muted)] italic font-light leading-relaxed">
                {isFR
                  ? 'Vous souhaitez vendre sans publicité ? Votre bien peut rejoindre la Collection privée.'
                  : 'Looking to sell discreetly without public listings? Your property can join the Private Collection.'}
              </p>
              <button
                type="button"
                onClick={handleScrollToVendre}
                className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[var(--color-primary)] hover:text-[var(--color-heading)] transition-colors pt-1 cursor-pointer"
              >
                <ArrowRight
                  size={14}
                  strokeWidth={1.8}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
                <span>
                  {isFR
                    ? 'Découvrir notre service Vendre'
                    : 'Explore our Selling advisory'}
                </span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: APERÇU VISUEL (3 Soft-Focus Architectural Detail Vignettes) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between mb-2">
              <div className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.25em] font-semibold text-[var(--color-primary)]">
                <span className="w-6 h-[1px] bg-[var(--color-primary)]/60" />
                <span>{isFR ? 'APERÇU VISUEL' : 'VISUAL PREVIEW'}</span>
              </div>
              <span className="text-xs text-[var(--color-text-muted)] font-light hidden sm:inline">
                {isFR
                  ? 'Détails architecturaux — Dossiers complets sur demande'
                  : 'Architectural details — Full dossiers upon request'}
              </span>
            </div>

            <div className="space-y-5">
              {vignettes.map((item, idx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => onRequestAccess(item.context)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.55, delay: idx * 0.12 }}
                  whileHover={{ y: -3 }}
                  className="group relative block w-full h-48 sm:h-52 rounded-sm overflow-hidden border border-[var(--color-border)] shadow-sm hover:shadow-xl transition-all duration-500 text-left cursor-pointer bg-stone-900"
                >
                  {/* Soft-focus architectural detail crop */}
                  <Image
                    src={item.image}
                    alt={`${item.title} — ${item.location}`}
                    fill
                    referrerPolicy="no-referrer"
                    className={`object-cover ${item.objectPos} scale-110 blur-[2.5px] group-hover:scale-105 group-hover:blur-[0.5px] transition-all duration-700 ease-out`}
                    sizes="(max-width: 1024px) 100vw, 58vw"
                  />

                  {/* Measured contrast scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20 group-hover:from-black/80 transition-colors duration-500" />

                  {/* Top-right quiet access indicator (no pill badge) */}
                  <div className="absolute top-4 right-5 flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] font-medium text-white/85">
                    <Lock size={12} strokeWidth={1.7} className="text-[var(--color-secondary)]" />
                    <span>{isFR ? 'Accès Réservé' : 'Private Access'}</span>
                  </div>

                  {/* Bottom metadata */}
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                    <div>
                      <h3 className="font-caudex text-2xl sm:text-[26px] font-normal text-white leading-tight mb-1">
                        {item.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-stone-200/90 font-light">
                        <span>{item.location}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[var(--color-secondary)] font-medium">
                          {item.price}
                        </span>
                      </div>
                    </div>

                    <div className="hidden sm:flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-medium text-white/80 group-hover:text-white transition-colors shrink-0">
                      <span>{isFR ? 'Accès privé' : 'Request'}</span>
                      <ArrowRight
                        size={14}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* 2. COMMENT ACCÉDER À LA COLLECTION (3-Step Protocol)       */}
        {/* ========================================================= */}
        <div className="mt-20 pt-16 border-t border-[var(--color-border)]">
          <div className="max-w-3xl mb-10">
            <div className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.25em] font-semibold text-[var(--color-primary)] mb-3">
              <span className="w-6 h-[1px] bg-[var(--color-primary)]/60" />
              <span>
                {isFR
                  ? 'COMMENT ACCÉDER À LA COLLECTION'
                  : 'HOW TO ACCESS THE COLLECTION'}
              </span>
            </div>
            <h3 className="font-caudex text-2xl sm:text-3xl md:text-4xl font-normal text-[var(--color-heading)] tracking-tight">
              {isFR
                ? 'Un protocole confidentiel en trois étapes'
                : 'A confidential three-step protocol'}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {steps.map((step, idx) => {
              const StepIcon = step.icon;
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: idx * 0.12 }}
                  whileHover={{ y: -3 }}
                  className="group relative bg-[var(--color-surface)] border border-[var(--color-border)]/75 rounded-xs p-7 sm:p-8 shadow-xs hover:shadow-md transition-all duration-300 overflow-hidden"
                >
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.6, delay: 0.1 + idx * 0.12, ease: 'easeOut' }}
                    style={{ transformOrigin: 'left' }}
                    className="absolute top-0 left-0 right-0 h-[2px] bg-[var(--color-primary)]"
                  />

                  <div className="flex items-center justify-between mb-5">
                    <span className="font-caudex text-2xl sm:text-3xl font-normal text-[var(--color-primary)] tabular-nums">
                      {step.num}
                    </span>
                    <div className="w-9 h-9 rounded-full bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-primary)] flex items-center justify-center group-hover:bg-[var(--color-primary)] group-hover:text-white group-hover:border-[var(--color-primary)] transition-all duration-300">
                      <StepIcon size={15} strokeWidth={1.6} />
                    </div>
                  </div>

                  <h4 className="font-caudex text-xl font-normal text-[var(--color-heading)] mb-2 leading-snug">
                    {step.title}
                  </h4>
                  <p className="text-sm text-[var(--color-text-muted)] font-light leading-relaxed">
                    {step.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Centered Bottom CTA to Contact Form (Collection Privée) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="mt-12 flex flex-col items-center text-center gap-3"
          >
            <button
              type="button"
              onClick={() => onRequestAccess()}
              className="inline-flex items-center gap-3 px-7 py-3.5 bg-[var(--color-button)] hover:bg-[var(--color-button-hover)] text-[var(--color-button-text)] text-xs uppercase tracking-widest font-semibold rounded-sm transition-all duration-300 shadow-xl group cursor-pointer whitespace-nowrap"
            >
              <Lock size={14} strokeWidth={1.8} />
              <span>
                {isFR
                  ? 'DEMANDER L’ACCÈS À LA COLLECTION'
                  : 'REQUEST COLLECTION ACCESS'}
              </span>
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
            <p className="text-xs text-[var(--color-text-muted)] font-light max-w-lg">
              {isFR
                ? 'Vos informations restent strictement confidentielles et ne sont jamais transmises à des tiers.'
                : 'Your information remains strictly confidential and is never shared with third parties.'}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
