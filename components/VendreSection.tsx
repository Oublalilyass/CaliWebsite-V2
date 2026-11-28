'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import {
  ClipboardCheck,
  Camera,
  Globe2,
  UserCheck,
  PenTool,
  ArrowRight,
  Award,
  Building2,
  ArrowLeft,
  Sparkles,
  LucideIcon,
} from 'lucide-react';
import { Language } from '@/lib/translations';
import { ServiceType } from '@/components/ContactForm';

interface VendreSectionProps {
  language: Language;
  standalone?: boolean;
  onOpenContact?: () => void;
  onOpenContactWithService?: (service: ServiceType, context?: string) => void;
  selectionSlot?: React.ReactNode;
}

export default function VendreSection({
  language,
  standalone,
  onOpenContact,
  onOpenContactWithService,
  selectionSlot,
}: VendreSectionProps) {
  const isFR = language === 'FR';

  // Cover slider images dedicated exclusively to properties listed for sale on /vendre
  // Slide 1 starts with the newly added 7,200,000 MAD Villa exterior pool & garden photo
  const heroSlides = [
    {
      id: 'vendre-slide-1',
      image: '/assets/aistudio/WhatsApp_Image_2026-11-22_at_6.39.12_PM_856048ec.jpeg',
      alt: isFR
        ? 'Villa à vendre et location courte durée — Piscine privée et jardin paysager (7 200 000 MAD)'
        : 'Villa for sale & short-term rental — Private pool and landscaped garden (7,200,000 MAD)',
    },
    {
      id: 'vendre-slide-2',
      image: '/assets/aistudio/WhatsApp_Image_2026-11-22_at_6.39.13_PM__3__16d98957.jpeg',
      alt: isFR
        ? 'Terrasse pergola vue golf et palmeraie — Propriété à vendre à Marrakech'
        : 'Pergola terrace overlooking golf course and palm trees — Property for sale in Marrakech',
    },
    {
      id: 'vendre-slide-3',
      image: '/assets/aistudio/WhatsApp_Image_2026-11-22_at_6.32.47_PM__1__d122e7e2.jpeg',
      alt: isFR
        ? 'Gauthier — 2 studios meublés avec cour privative et fontaine à Casablanca'
        : 'Gauthier — 2 furnished studios with private courtyard in Casablanca',
    },
    {
      id: 'vendre-slide-4',
      image: '/assets/aistudio/WhatsApp_Image_2026-11-22_at_6.39.12_PM__3__99f76c83.jpeg',
      alt: isFR
        ? 'Grand salon de réception — Maison d’exception à la vente (7 200 000 MAD)'
        : 'Grand reception lounge — Exceptional residence for sale (7,200,000 MAD)',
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

  const handleContactAction = (service: ServiceType, context?: string) => {
    if (onOpenContactWithService) {
      onOpenContactWithService(service, context);
    } else if (onOpenContact) {
      onOpenContact();
    } else {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const vendreMethodIcons: LucideIcon[] = [
    ClipboardCheck,
    Camera,
    Globe2,
    UserCheck,
    PenTool,
  ];

  const vendreMethods = isFR
    ? [
        {
          num: '01',
          title: 'Estimation',
          desc: 'Visite du bien et analyse du marché pour une estimation précise et argumentée.',
        },
        {
          num: '02',
          title: 'Mise en valeur',
          desc: 'Photographies, vidéos et présentation professionnelle de votre propriété.',
        },
        {
          num: '03',
          title: 'Diffusion ciblée',
          desc: 'Promotion auprès d’acquéreurs qualifiés, au Maroc et à l’international.',
        },
        {
          num: '04',
          title: 'Commercialisation',
          desc: 'Sélection des acheteurs, visites accompagnées et négociation.',
        },
        {
          num: '05',
          title: 'Signature',
          desc: 'Accompagnement jusqu’à la signature de l’acte authentique.',
        },
      ]
    : [
        {
          num: '01',
          title: 'Valuation',
          desc: 'On-site visit and market analysis for an accurate, data-backed valuation.',
        },
        {
          num: '02',
          title: 'Showcasing',
          desc: 'Professional photography, videography, and bespoke presentation of your property.',
        },
        {
          num: '03',
          title: 'Targeted Reach',
          desc: 'Targeted promotion to qualified buyers across Morocco and internationally.',
        },
        {
          num: '04',
          title: 'Marketing & Sales',
          desc: 'Buyer screening, private accompanied viewings, and skilled negotiation.',
        },
        {
          num: '05',
          title: 'Closing',
          desc: 'Full support through to the signing of the authentic deed of sale.',
        },
      ];

  const exclusivityCards = isFR
    ? [
        {
          title: 'Un prix maîtrisé',
          desc: 'Un bien proposé par une seule maison conserve toute sa valeur. La rareté crée le luxe ; un bien vu partout perd de son attrait.',
          icon: Award,
        },
        {
          title: 'Une seule interlocutrice',
          desc: 'Une communication maîtrisée : vous savez à tout moment ce qui se passe avec votre bien et où en est la vente, grâce à un rapport détaillé et régulier.',
          icon: UserCheck,
        },
        {
          title: 'Un engagement total',
          desc: 'Nous investissons dans votre bien : photos, vidéo, campagne dédiée. Et nous restons ouverts à tous nos confrères, au service de votre propriété.',
          icon: Sparkles,
        },
      ]
    : [
        {
          title: 'Protected Value',
          desc: 'A property represented by a single house retains its full value. Scarcity creates luxury; overexposure diminishes appeal.',
          icon: Award,
        },
        {
          title: 'A Single Point of Contact',
          desc: 'Controlled communication: you always know what is happening with your property and where the sale stands, through detailed regular reports.',
          icon: UserCheck,
        },
        {
          title: 'Total Commitment',
          desc: 'We invest directly in your property: photography, video, and a dedicated campaign. And we remain open to trusted fellow agencies for your property’s benefit.',
          icon: Sparkles,
        },
      ];

  return (
    <section
      id="vendre"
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
      {/* 1. TOP SUB-BAR (Breadcrumb + Vendre Context)              */}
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
              {isFR ? 'Estimation & Mandat Exclusif · Vendre' : 'Valuation & Exclusive Mandate · Sell'}
            </span>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 2. FULL-BLEED CINEMATIC HERO SLIDE BANNER (Vendre Only)   */}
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
                {isFR ? 'VENDRE · MANDAT EXCLUSIF' : 'SELL · EXCLUSIVE MANDATE'}
              </span>
              <span className="w-8 sm:w-10 h-[1px] bg-white/55" />
            </div>

            <h1 className="title-hero-white font-caudex text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight leading-[1.1] mb-4 drop-shadow-md text-balance">
              {isFR
                ? 'Vendre au juste prix, en toute discrétion'
                : 'Selling at fair value, with absolute discretion'}
            </h1>

            <p className="font-caudex italic text-lg sm:text-xl md:text-2xl text-white/95 font-light max-w-2xl leading-relaxed drop-shadow-sm">
              {isFR
                ? 'Nous valorisons votre bien et le présentons à des acquéreurs qualifiés, au Maroc et à l’international.'
                : 'We elevate your property and present it to qualified buyers, across Morocco and internationally.'}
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

      <div className={`max-w-7xl mx-auto px-6 md:px-12 relative z-10 ${standalone ? 'pt-6 sm:pt-8' : ''}`}>
        {/* Homepage Section Header (only when embedded on Home) */}
        {!standalone && (
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-[var(--color-border)] gap-8">
            <div>
              <div className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.25em] font-semibold text-[var(--color-primary)] mb-3">
                <span className="w-6 h-[1px] bg-[var(--color-border)]" />
                <span>{isFR ? 'ESTIMATION & MANDAT EXCLUSIF' : 'VALUATION & EXCLUSIVE MANDATE'}</span>
              </div>
              <h2 className="font-caudex text-3xl sm:text-4xl md:text-5xl font-normal text-[var(--color-heading)] tracking-tight">
                {isFR ? 'Vendre' : 'Sell'}
              </h2>
            </div>
            <div className="max-w-md space-y-2">
              <p className="font-caudex text-xl sm:text-2xl text-[var(--color-primary)] italic font-light leading-snug">
                {isFR
                  ? 'Vendre au juste prix, en toute discrétion.'
                  : 'Selling at fair market value, with absolute discretion.'}
              </p>
              <p className="text-xs sm:text-sm text-[var(--color-text-muted)] font-light leading-relaxed">
                {isFR
                  ? 'Nous valorisons votre bien et le présentons à des acquéreurs qualifiés, au Maroc et à l’international.'
                  : 'We elevate your property and present it to qualified buyers, across Morocco and internationally.'}
              </p>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* 3. BIENS À LA VENTE (Exact NotreSelection Structure)      */}
        {/* ========================================================= */}
        {standalone && selectionSlot && (
          <div className="mb-12">{selectionSlot}</div>
        )}

        {/* ========================================================= */}
        {/* 4. VENDRE -> NOTRE MÉTHODE: Minimalist Flowing Wave       */}
        {/* ========================================================= */}
        <div>
          <div className="max-w-3xl mb-10 md:mb-6">
            <div className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.25em] font-semibold text-[var(--color-primary)] mb-3">
              <span className="w-6 h-[1px] bg-[var(--color-primary)]/60" />
              <span>{isFR ? 'NOTRE MÉTHODE' : 'OUR METHOD'}</span>
            </div>
            <h3 className="font-caudex text-3xl sm:text-4xl font-normal text-[var(--color-heading)] mb-3">
              {isFR
                ? 'De l’estimation à la signature authentique'
                : 'From valuation to authentic deed signing'}
            </h3>
            <p className="text-sm sm:text-base text-[var(--color-text-muted)] font-light leading-relaxed">
              {isFR
                ? 'Un accompagnement structuré en 5 étapes, de la valorisation de votre bien jusqu’à la cession.'
                : 'A structured 5-step process, from property valuation to final closing.'}
            </p>
          </div>

          {/* Desktop Flowing Wave Timeline */}
          <div className="hidden md:block relative w-full h-[500px] select-none">
            <div
              className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-72 rounded-full pointer-events-none opacity-60"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(196, 119, 85, 0.12) 0%, rgba(247, 240, 232, 0) 70%)',
              }}
            />

            <svg
              viewBox="0 0 1000 500"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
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

            {vendreMethods.map((step, idx) => {
              const IconComponent = vendreMethodIcons[idx] || ClipboardCheck;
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
                  <div
                    style={{ left: coord.left, top: `${coord.y}px` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                  >
                    <div className="w-3.5 h-3.5 rounded-full bg-[var(--color-surface)] border-2 border-[var(--color-primary)] shadow-xs group-hover:scale-125 group-hover:bg-[var(--color-primary)] transition-all duration-300" />
                  </div>

                  <div
                    style={{
                      left: coord.left,
                      top: coord.isAbove ? `${coord.y - stemLength - 6}px` : `${coord.y + 6}px`,
                      height: `${stemLength}px`,
                    }}
                    className="absolute -translate-x-1/2 w-[1px] bg-[var(--color-primary)]/45 group-hover:bg-[var(--color-primary)] transition-colors duration-300 z-10"
                  />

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
            {vendreMethods.map((step, idx) => {
              const IconComponent = vendreMethodIcons[idx] || ClipboardCheck;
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

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: 0.25 }}
            className="mt-10 md:mt-6 flex justify-center"
          >
            <button
              type="button"
              onClick={() => handleContactAction('vendre')}
              className="inline-flex items-center gap-3 px-7 py-3.5 bg-[var(--color-button)] hover:bg-[var(--color-button-hover)] text-[var(--color-button-text)] text-xs uppercase tracking-widest font-semibold rounded-sm transition-all duration-300 shadow-xl group cursor-pointer"
            >
              <span>{isFR ? 'DEMANDER UNE ESTIMATION CONFIDENTIELLE' : 'REQUEST A CONFIDENTIAL VALUATION'}</span>
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
          </motion.div>
        </div>

        {/* ========================================================= */}
        {/* 5. L'EXCLUSIVITÉ AU SERVICE DE VOTRE BIEN                 */}
        {/* ========================================================= */}
        <div className="mt-20 pt-14 border-t border-[var(--color-border)]/70">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.25em] font-semibold text-[var(--color-primary)] mb-8"
          >
            <span className="w-6 h-[1px] bg-[var(--color-primary)]/60" />
            <span>
              {isFR
                ? 'L’EXCLUSIVITÉ AU SERVICE DE VOTRE BIEN'
                : 'EXCLUSIVITY IN SERVICE OF YOUR PROPERTY'}
            </span>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {exclusivityCards.map((card, idx) => {
              const CardIcon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.55, delay: idx * 0.12 }}
                  whileHover={{ y: -4 }}
                  className="group relative bg-[var(--color-surface)] border border-[var(--color-border)]/70 rounded-xs p-7 sm:p-8 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between overflow-hidden"
                >
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.65, delay: 0.15 + idx * 0.12, ease: 'easeOut' }}
                    style={{ transformOrigin: 'left' }}
                    className="absolute top-0 left-0 right-0 h-[3px] bg-[var(--color-primary)]"
                  />

                  <div>
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <h4 className="font-caudex text-xl sm:text-2xl font-normal text-[var(--color-heading)] leading-snug group-hover:text-[var(--color-primary)] transition-colors duration-300">
                        {card.title}
                      </h4>
                      <div className="w-8 h-8 rounded-full bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-primary)] flex items-center justify-center shrink-0 group-hover:bg-[var(--color-primary)] group-hover:text-white group-hover:border-[var(--color-primary)] transition-all duration-300">
                        <CardIcon size={14} strokeWidth={1.6} />
                      </div>
                    </div>
                    <p className="text-sm text-[var(--color-text-muted)] font-light leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* LOUER AVANT DE VENDRE ? */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="mt-12 p-6 sm:p-8 bg-[var(--color-surface)]/75 border border-[var(--color-border)]/70 rounded-xs flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          >
            <div className="space-y-2 max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] font-semibold text-[var(--color-primary)]">
                <Building2 size={14} strokeWidth={1.6} />
                <span>{isFR ? 'LOUER AVANT DE VENDRE ?' : 'RENT BEFORE SELLING?'}</span>
              </div>
              <p className="text-sm sm:text-base text-[var(--color-heading)] font-light leading-relaxed">
                {isFR
                  ? 'Votre bien peut être rentabilisé en location courte durée pendant sa commercialisation, le tout au sein de la même maison, sans changer d’interlocuteur.'
                  : 'Your property can generate short-term rental income while on the market, all within the same house and without changing your point of contact.'}
              </p>
            </div>

            <Link
              href="/gestion-locative"
              className="group inline-flex items-center gap-2.5 self-start lg:self-center shrink-0 px-5 py-3 text-xs uppercase tracking-[0.18em] font-semibold text-[var(--color-primary)] border border-[var(--color-primary)]/40 hover:bg-[var(--color-primary)] hover:text-white hover:border-[var(--color-primary)] transition-all duration-300 rounded-xs cursor-pointer"
            >
              <span>{isFR ? 'Gestion locative' : 'Rental Management'}</span>
              <ArrowRight
                size={14}
                strokeWidth={1.8}
                className="group-hover:translate-x-1 transition-transform duration-300"
              />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
