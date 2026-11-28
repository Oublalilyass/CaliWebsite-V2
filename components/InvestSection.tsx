'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  ArrowLeft,
  ArrowDown,
  Calculator,
  TrendingUp,
  Search,
  Key,
  Sparkles,
  ClipboardCheck,
  LucideIcon,
} from 'lucide-react';
import { Language } from '@/lib/translations';

interface InvestSectionProps {
  language: Language;
  standalone?: boolean;
  onRequestInvestment: (profileContext?: string) => void;
  onExploreAssets?: () => void;
}

export default function InvestSection({
  language,
  standalone,
  onRequestInvestment,
}: InvestSectionProps) {
  const isFR = language === 'FR';

  const heroSlides = [
    {
      id: 'invest-slide-1',
      image: '/images/kasbah_palace_pool.jpg',
      alt: isFR
        ? 'Domaine d’investissement d’exception à la Palmeraie de Marrakech'
        : 'Luxury investment estate in Marrakech Palmeraie',
    },
    {
      id: 'invest-slide-2',
      image: '/assets/aistudio/WhatsApp_Image_2026-11-22_at_6.46.51_PM__4__6619a8c1.jpeg',
      alt: isFR
        ? 'Villa Zahi — Domaine 4 500 m² avec piscine à 25 minutes de Marrakech'
        : 'Villa Zahi — 4,500 sqm pool estate 25 minutes from Marrakech',
    },
    {
      id: 'invest-slide-3',
      image: '/images/kasbah_grand_salon.jpg',
      alt: isFR
        ? 'Appartement d’investissement et architecture de prestige à Guéliz'
        : 'Prestige investment residence in Guéliz Marrakech',
    },
    {
      id: 'invest-slide-4',
      image: '/assets/aistudio/WhatsApp_Image_2026-11-22_at_6.27.05_PM__8__cc22761a.jpeg',
      alt: isFR
        ? 'Les Portes de la Forêt — Villas d’investissement à Essaouira'
        : 'Les Portes de la Forêt — Investment villas in Essaouira',
    },
  ];

  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isShowcasePaused, setIsShowcasePaused] = useState(false);

  const safeSlideIndex = activeSlideIndex % heroSlides.length;
  const currentSlide = heroSlides[safeSlideIndex];

  useEffect(() => {
    if (isShowcasePaused) return;
    const timer = setInterval(() => {
      setActiveSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isShowcasePaused, heroSlides.length]);

  const handlePrevSlide = () => {
    setActiveSlideIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const handleNextSlide = () => {
    setActiveSlideIndex((prev) => (prev + 1) % heroSlides.length);
  };

  const handleScrollToCalculator = () => {
    const el = document.getElementById('calculateur-rentabilite');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const investmentProperties = isFR
    ? [
        {
          id: 'gueliz-studios-duo',
          badge: 'AIRBNB 5★ · CLÉ EN MAIN',
          location: 'GUÉLIZ · CARRÉ EDEN',
          specs: 'LOT DE 2 STUDIOS MEUBLÉS · 2 × 45 M²',
          title: 'CARRÉ EDEN DUO',
          hook: 'Déjà loués sur Airbnb, notés 5 étoiles à quelques minutes du Carré Eden.',
          description:
            'Deux studios meublés et rénovés exploités en courte durée par CALI Signature. Historique locatif vérifié et revenus immédiats dès l’acte authentique.',
          price: '230 000 €',
          monthlyRevenue: '2 750 € / mois',
          occupancyRate: '80 %',
          image:
            'https://a0.muscache.com/im/pictures/hosting/Hosting-1620986582215440176/original/cd5373a8-0614-4c87-912c-853a51f0d01c.png?im_w=1200',
          alt: 'Lot de deux studios meublés à Guéliz, Marrakech — Airbnb 5 étoiles',
          context: 'Lot de 2 Studios Meublés à Guéliz (Airbnb 5★ · 230 000 €)',
        },
        {
          id: 'portes-foret-essaouira',
          badge: 'LANCEMENT · VEFA',
          location: 'ESSAOUIRA · FORÊT ENDÉMIQUE',
          specs: '16 VILLAS PLAIN-PIED · MARQUE SAKKANE',
          title: 'LES PORTES DE LA FORÊT',
          hook: 'Entre forêt endémique et océan Atlantique, maison témoin visitable.',
          description:
            'Villas contemporaines de 170 m² sur 1 000 m² de terrain avec piscine privée de 7 × 3 m, boiseries en chêne massif et forte demande annuelle.',
          price: '370 000 €',
          monthlyRevenue: '3 200 € / mois',
          occupancyRate: '72 %',
          image:
            '/assets/aistudio/WhatsApp_Image_2026-11-22_at_6.27.05_PM__8__cc22761a.jpeg',
          alt: 'Les Portes de la Forêt — Villas neuves avec piscine privée à Essaouira',
          context: 'Les Portes de la Forêt — Essaouira (370 000 €)',
        },
        {
          id: 'villa-zahi',
          badge: 'COURT SÉJOUR & ÉVÉNEMENTIEL',
          location: 'À 25 MIN DE MARRAKECH · OURIKA',
          specs: '4 500 M² TERRAIN · 450 M² HABITABLES · 6 SUITES',
          title: 'VILLA ZAHI',
          hook: 'Exploitée en location courte durée et événementiel à 25 minutes de Marrakech.',
          description:
            'Domaine arboré de 4 500 m² offrant 450 m² habitables, 6 suites privatives, grande piscine et espaces de réception pour une double performance locative et événementielle.',
          price: '450 000 €',
          monthlyRevenue: '5 800 € / mois',
          occupancyRate: '62 %',
          image: '/assets/aistudio/WhatsApp_Image_2026-11-22_at_6.46.51_PM__3__a31d101a.jpeg',
          alt: 'Villa Zahi — Domaine 4 500 m² avec piscine privée à 25 minutes de Marrakech',
          context: 'Villa Zahi — Location courte durée & événementiel (4 500 m²)',
        },
      ]
    : [
        {
          id: 'gueliz-studios-duo',
          badge: 'AIRBNB 5★ · TURNKEY',
          location: 'GUÉLIZ · CARRÉ EDEN',
          specs: 'TWIN FURNISHED STUDIOS · 2 × 45 SQM',
          title: 'CARRÉ EDEN DUO',
          hook: 'Already active on Airbnb with 5-star reviews steps from Carré Eden.',
          description:
            'Two renovated, turnkey furnished studios actively managed by CALI Signature. Verified booking history with immediate rental cash flow from day one.',
          price: '€230,000',
          monthlyRevenue: '€2,750 / mo',
          occupancyRate: '80%',
          image:
            'https://a0.muscache.com/im/pictures/hosting/Hosting-1620986582215440176/original/cd5373a8-0614-4c87-912c-853a51f0d01c.png?im_w=1200',
          alt: 'Twin furnished studios in Guéliz, Marrakech — 5-star Airbnb',
          context: 'Twin Furnished Studios in Guéliz (5★ Airbnb · €230,000)',
        },
        {
          id: 'portes-foret-essaouira',
          badge: 'LAUNCH · OFF-PLAN',
          location: 'ESSAOUIRA · ENDEMIC FOREST',
          specs: '16 SINGLE-LEVEL VILLAS · BY SAKKANE',
          title: 'LES PORTES DE LA FORÊT',
          hook: 'Between endemic forest and Atlantic breeze, showhouse open by appointment.',
          description:
            'Contemporary 170 sqm residences on 1,000 sqm landscaped plots with private 7 × 3 m heated-ready pool, solid oak joinery, and steady 4-season appeal.',
          price: '€370,000',
          monthlyRevenue: '€3,200 / mo',
          occupancyRate: '72%',
          image:
            '/assets/aistudio/WhatsApp_Image_2026-11-22_at_6.27.05_PM__8__cc22761a.jpeg',
          alt: 'Les Portes de la Forêt — Single-level villas with pool in Essaouira',
          context: 'Les Portes de la Forêt — Essaouira (€370,000)',
        },
        {
          id: 'villa-zahi',
          badge: 'STAY & EVENTS',
          location: '25 MIN FROM MARRAKECH · OURIKA',
          specs: '4,500 SQM PLOT · 450 SQM LIVING · 6 SUITES',
          title: 'VILLA ZAHI',
          hook: 'Operated for luxury short-term stays and private events, 25 minutes from Marrakech.',
          description:
            'Landscaped 4,500 sqm estate offering 450 sqm of living space, 6 private suites, expansive swimming pool, and reception grounds for dual seasonal and event yield.',
          price: '€450,000',
          monthlyRevenue: '€5,800 / mo',
          occupancyRate: '62%',
          image: '/assets/aistudio/WhatsApp_Image_2026-11-22_at_6.46.51_PM__3__a31d101a.jpeg',
          alt: 'Villa Zahi — 4,500 sqm estate with private pool 25 minutes from Marrakech',
          context: 'Villa Zahi — Short-Term Rental & Events (4,500 sqm)',
        },
      ];

  const methodIcons: LucideIcon[] = [
    TrendingUp,
    Search,
    Key,
    Sparkles,
    ClipboardCheck,
  ];

  const accompanimentSteps = isFR
    ? [
        {
          num: '01',
          title: 'Stratégie',
          desc: 'Définition de vos objectifs patrimoniaux, horizon d’investissement et budget.',
        },
        {
          num: '02',
          title: 'Analyse',
          desc: 'Sélection d’actifs vérifiés, modélisation des rendements nets et fiscalité.',
        },
        {
          num: '03',
          title: 'Acquisition',
          desc: 'Négociation au juste prix, audit foncier et signature devant notaire.',
        },
        {
          num: '04',
          title: 'Valorisation',
          desc: 'Ameublement sur mesure, mise en scène et reportage photographique.',
        },
        {
          num: '05',
          title: 'Gestion',
          desc: 'Exploitation locative clé en main, accueil VIP et suivi financier mensuel.',
        },
      ]
    : [
        {
          num: '01',
          title: 'Strategy',
          desc: 'Defining your wealth objectives, investment horizon, and target allocation.',
        },
        {
          num: '02',
          title: 'Analysis',
          desc: 'Vetted asset sourcing, net-yield modeling, operating costs, and tax planning.',
        },
        {
          num: '03',
          title: 'Acquisition',
          desc: 'Price negotiation, title deed verification, and notarial closing support.',
        },
        {
          num: '04',
          title: 'Enhancement',
          desc: 'Bespoke furnishing, interior styling, and editorial property showcase.',
        },
        {
          num: '05',
          title: 'Management',
          desc: 'Turnkey short-term rental operations, guest vetting, and monthly reporting.',
        },
      ];

  return (
    <section
      id="investir"
      className={`${
        standalone
          ? 'pt-[108px] sm:pt-[120px] pb-20'
          : 'py-24 md:py-32 border-t border-[var(--color-border)]/70'
      } bg-[var(--color-background)] text-[var(--color-text)] font-montserrat relative overflow-hidden`}
    >
      {/* ========================================================= */}
      {/* 1. TOP SUB-BAR (Breadcrumb + Wealth Context)              */}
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
              {isFR ? 'Accès Patrimoine · Investir' : 'Wealth Access · Invest'}
            </span>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 2. FULL-BLEED CINEMATIC HERO SLIDE BANNER (White H1)      */}
      {/* ========================================================= */}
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
              {isFR ? 'INVESTIR · ACCÈS PATRIMOINE' : 'INVEST · WEALTH ACCESS'}
            </span>
            <span className="w-8 sm:w-10 h-[1px] bg-white/55" />
          </div>

          {standalone ? (
            <h1 className="title-hero-white font-caudex text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight leading-[1.1] mb-4 drop-shadow-md text-balance">
              {isFR
                ? 'Investir au Maroc avec discernement'
                : 'Invest in Morocco with discernment'}
            </h1>
          ) : (
            <h2 className="font-caudex text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-white !text-white leading-[1.1] mb-4 drop-shadow-md text-balance">
              {isFR
                ? 'Investir au Maroc avec discernement'
                : 'Invest in Morocco with discernment'}
            </h2>
          )}

          <p className="font-caudex italic text-lg sm:text-xl md:text-2xl text-white/95 font-light max-w-2xl leading-relaxed drop-shadow-sm">
            {isFR
              ? 'Un actif immobilier d’exception, rigoureusement sélectionné et géré par la Maison CALI.'
              : 'Exceptional real estate assets, rigorously selected and managed by Maison CALI.'}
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

      {/* ========================================================= */}
      {/* 3. MAIN CONTENT CONTAINER                                 */}
      {/* ========================================================= */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 pt-16 sm:pt-20">
        {/* Section Intro Above the 3 Architectural Cards */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-[var(--color-border)]">
          <div>
            <div className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.25em] font-semibold text-[var(--color-primary)] mb-2">
              <span className="w-6 h-[1px] bg-[var(--color-primary)]/60" />
              <span>
                {isFR
                  ? 'OPPORTUNITÉS SÉLECTIONNÉES'
                  : 'CURATED OPPORTUNITIES'}
              </span>
            </div>
            <h2 className="font-caudex text-3xl sm:text-4xl font-normal text-[var(--color-heading)] tracking-tight">
              {isFR
                ? 'Trois Actifs à Fort Potentiel Locatif'
                : 'Three High-Yield Investment Assets'}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[var(--color-text-muted)] font-light max-w-md md:text-right leading-relaxed">
            {isFR
              ? 'Prix d’acquisition, revenu mensuel brut estimé et taux d’occupation annuels issus de nos données de gestion.'
              : 'Acquisition price, estimated monthly revenue, and annual occupancy rates grounded in live management data.'}
          </p>
        </div>

        {/* ========================================================= */}
        {/* 3-COLUMN LUXURY EDITORIAL CARDS (Exact Screenshot Layout) */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8 mb-10">
          {investmentProperties.map((asset, index) => (
            <motion.article
              key={asset.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              className="bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-primary)]/50 transition-all duration-300 shadow-xs hover:shadow-xl flex flex-col justify-between group"
            >
              {/* Top Photo Block with Inner White Hairline Inset Frame */}
              <div className="relative h-72 sm:h-80 w-full overflow-hidden bg-stone-900">
                <Image
                  src={asset.image}
                  alt={asset.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />

                {/* Subtle Top & Bottom Gradient Scrim */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-black/15 pointer-events-none z-10"
                />

                {/* Signature Inner White Hairline Frame */}
                <div
                  aria-hidden="true"
                  className="absolute inset-3 border border-white/60 pointer-events-none z-20"
                />

                {/* Top-Left Terracotta Badge */}
                <div className="absolute top-6 left-6 z-20 bg-[#C25C36] text-white px-3.5 py-1.5 shadow-sm">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-semibold">
                    {asset.badge}
                  </span>
                </div>

                {/* Bottom-Left Location Stamp */}
                <div className="absolute bottom-6 left-6 right-6 z-20">
                  <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-white font-medium drop-shadow-sm">
                    {asset.location}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-muted)] font-medium mb-2.5">
                    {asset.specs}
                  </p>

                  <h3 className="text-xl sm:text-2xl tracking-[0.16em] uppercase font-normal text-[#1E1916] mb-2">
                    {asset.title}
                  </h3>

                  <p className="font-caudex italic text-[15px] text-[var(--color-text-muted)] leading-snug mb-4">
                    {asset.hook}
                  </p>

                  <p className="text-xs sm:text-[13px] text-[var(--color-text-muted)] font-light leading-relaxed mb-7">
                    {asset.description}
                  </p>
                </div>

                {/* Hairline-Separated Indicators (Price, Est. Monthly Revenue, Occupancy Rate) */}
                <div className="tabular-nums">
                  <div className="border-t border-[var(--color-border)] py-3.5 flex items-baseline justify-between gap-4">
                    <span className="text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-muted)] font-medium">
                      {isFR ? 'À PARTIR DE' : 'PRICE'}
                    </span>
                    <span className="font-light text-2xl sm:text-[26px] tracking-tight text-[#1E1916]">
                      {asset.price}
                    </span>
                  </div>

                  <div className="border-t border-[var(--color-border)] py-3 flex items-baseline justify-between gap-4">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-muted)] font-medium">
                      {isFR ? 'REVENU MENSUEL ESTIMÉ' : 'EST. MONTHLY REVENUE'}
                    </span>
                    <span className="font-light text-lg sm:text-xl text-[var(--color-primary)]">
                      {asset.monthlyRevenue}
                    </span>
                  </div>

                  <div className="border-y border-[var(--color-border)] py-3 flex items-baseline justify-between gap-4">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-muted)] font-medium">
                      {isFR ? 'TAUX D’OCCUPATION' : 'OCCUPANCY RATE'}
                    </span>
                    <span className="font-light text-lg sm:text-xl text-[#1E1916]">
                      {asset.occupancyRate}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRequestInvestment(asset.context)}
                    className="w-full pt-5 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] font-semibold text-[var(--color-primary)] hover:text-[var(--color-primary-hover)] transition-colors cursor-pointer group/cta"
                  >
                    <span>
                      {isFR ? 'Demander le dossier complet' : 'Request full dossier'}
                    </span>
                    <ArrowRight
                      size={14}
                      className="transition-transform duration-300 group-hover/cta:translate-x-1"
                    />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Legal Yield Disclaimer directly under financial metrics */}
        <p className="text-[11px] sm:text-xs italic text-[var(--color-text-muted)] text-center mb-12 font-light">
          {isFR
            ? 'Les rendements indiqués sont des estimations fondées sur des données passées et ne constituent pas une garantie de revenus.'
            : 'The yields shown are estimates based on past data and do not constitute a guarantee of income.'}
        </p>

        {/* ========================================================= */}
        {/* INVESTOR PROFILES DUAL STRIP                              */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <motion.button
            type="button"
            onClick={() => onRequestInvestment('Marocains du Monde (MRE)')}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -2 }}
            className="relative min-h-[190px] rounded-sm overflow-hidden border border-[var(--color-border)] shadow-sm hover:shadow-xl transition-all duration-500 text-left group cursor-pointer bg-stone-900"
          >
            <Image
              src="/images/kasbah_grand_salon.jpg"
              alt={isFR ? 'Marocains du Monde' : 'Moroccans Worldwide'}
              fill
              referrerPolicy="no-referrer"
              className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 flex items-end justify-between gap-4 z-10">
              <div>
                <h3 className="font-caudex text-xl sm:text-2xl font-normal text-white leading-snug">
                  {isFR ? 'Marocains du Monde' : 'Moroccans Worldwide'}
                </h3>
                <p className="text-xs sm:text-sm text-stone-200/90 font-light mt-1">
                  {isFR
                    ? 'Investir au pays en toute sérénité.'
                    : 'Invest back home with complete peace of mind.'}
                </p>
              </div>
              <ArrowRight
                size={16}
                className="text-white/80 group-hover:text-white group-hover:translate-x-1 transition-all duration-300 shrink-0 mb-1"
              />
            </div>
          </motion.button>

          <motion.button
            type="button"
            onClick={() =>
              onRequestInvestment('Investisseur International & Patrimonial')
            }
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ y: -2 }}
            className="relative min-h-[190px] rounded-sm overflow-hidden border border-[var(--color-border)] shadow-sm hover:shadow-xl transition-all duration-500 text-left group cursor-pointer bg-stone-900"
          >
            <Image
              src="/images/kasbah_atlas_view.jpg"
              alt={
                isFR
                  ? 'Investisseurs Internationaux & Patrimoniaux'
                  : 'International & Wealth Investors'
              }
              fill
              referrerPolicy="no-referrer"
              className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 flex items-end justify-between gap-4 z-10">
              <div>
                <h3 className="font-caudex text-xl sm:text-2xl font-normal text-white leading-snug">
                  {isFR
                    ? 'Investisseurs Internationaux & Patrimoniaux'
                    : 'International & Wealth Investors'}
                </h3>
                <p className="text-xs sm:text-sm text-stone-200/90 font-light mt-1">
                  {isFR
                    ? 'Rendement, fiscalité et gestion clé en main.'
                    : 'Yield, tax strategy, and turnkey management.'}
                </p>
              </div>
              <ArrowRight
                size={16}
                className="text-white/80 group-hover:text-white group-hover:translate-x-1 transition-all duration-300 shrink-0 mb-1"
              />
            </div>
          </motion.button>
        </div>

        {/* Simulator Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55 }}
          className="bg-[var(--color-surface)] border border-[var(--color-border)]/80 rounded-sm p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xs mb-24"
        >
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-primary)] flex items-center justify-center shrink-0">
              <Calculator size={20} strokeWidth={1.6} />
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.22em] font-semibold text-[var(--color-primary)] mb-1">
                {isFR
                  ? 'SIMULATEUR DE RENTABILITÉ'
                  : 'PROFITABILITY SIMULATOR'}
              </div>
              <h3 className="font-caudex text-xl sm:text-2xl font-normal text-[var(--color-heading)] leading-snug">
                {isFR
                  ? 'Estimez vos revenus locatifs nets en 2 minutes'
                  : 'Estimate your net rental returns in 2 minutes'}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={handleScrollToCalculator}
            className="shrink-0 w-full md:w-auto py-3.5 px-7 bg-[var(--color-button)] hover:bg-[var(--color-button-hover)] text-[var(--color-button-text)] text-xs uppercase tracking-[0.18em] font-semibold rounded-xs transition-all duration-300 shadow-sm inline-flex items-center justify-center gap-2.5 group cursor-pointer whitespace-nowrap"
          >
            <span>{isFR ? 'Lancer la simulation' : 'Start simulation'}</span>
            <ArrowDown
              size={15}
              className="transition-transform duration-300 group-hover:translate-y-0.5"
            />
          </button>
        </motion.div>

        {/* ========================================================= */}
        {/* 4. NOTRE ACCOMPAGNEMENT (Flowing Wave Timeline Design)    */}
        {/* ========================================================= */}
        <div id="notre-accompagnement" className="pt-4">
          <div className="max-w-3xl mb-10 md:mb-6">
            <div className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.25em] font-semibold text-[var(--color-primary)] mb-3">
              <span className="w-6 h-[1px] bg-[var(--color-primary)]/60" />
              <span>
                {isFR ? 'NOTRE ACCOMPAGNEMENT' : 'OUR ADVISORY PROCESS'}
              </span>
            </div>
            <h2 className="font-caudex text-3xl sm:text-4xl md:text-5xl font-normal text-[var(--color-heading)] mb-3">
              {isFR
                ? 'De la stratégie patrimoniale à la rentabilité locative'
                : 'From wealth strategy to net rental performance'}
            </h2>
            <p className="text-sm sm:text-base text-[var(--color-text-muted)] font-light leading-relaxed">
              {isFR
                ? 'Un accompagnement structuré en 5 étapes, pensé pour sécuriser votre capital et optimiser vos revenus.'
                : 'A disciplined 5-step process designed to protect your capital and optimize annual yields.'}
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

            {accompanimentSteps.map((step, idx) => {
              const IconComponent = methodIcons[idx] || TrendingUp;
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
                      top: coord.isAbove
                        ? `${coord.y - stemLength - 6}px`
                        : `${coord.y + 6}px`,
                      height: `${stemLength}px`,
                    }}
                    className="absolute -translate-x-1/2 w-[1px] bg-[var(--color-primary)]/45 group-hover:bg-[var(--color-primary)] transition-colors duration-300 z-10"
                  />

                  <div
                    style={
                      coord.isAbove
                        ? {
                            left: coord.left,
                            bottom: `${500 - coord.y + stemLength + 14}px`,
                          }
                        : {
                            left: coord.left,
                            top: `${coord.y + stemLength + 14}px`,
                          }
                    }
                    className="absolute -translate-x-1/2 w-[185px] lg:w-[210px] text-center z-20"
                  >
                    <div className="w-9 h-9 mx-auto mb-3 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-primary)] flex items-center justify-center shadow-xs group-hover:bg-[var(--color-primary)] group-hover:text-white group-hover:border-[var(--color-primary)] transition-all duration-300">
                      <IconComponent size={16} strokeWidth={1.6} />
                    </div>
                    <h4 className="font-caudex text-lg lg:text-xl font-normal text-[var(--color-heading)] mb-1.5 leading-snug">
                      <span className="text-[var(--color-primary)] mr-1.5">
                        {step.num} :
                      </span>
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
            {accompanimentSteps.map((step, idx) => {
              const IconComponent = methodIcons[idx] || TrendingUp;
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
                        <span className="text-[var(--color-primary)] mr-1.5">
                          {step.num} :
                        </span>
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
              ? 'Échange de 30 minutes avec notre équipe d’investissement. Les rendements passés ne garantissent pas les revenus futurs.'
              : '30-minute private consultation with our investment advisory team. Past performance does not guarantee future returns.'}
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
              onClick={() => onRequestInvestment()}
              className="inline-flex items-center gap-3 px-7 py-3.5 bg-[var(--color-button)] hover:bg-[var(--color-button-hover)] text-[var(--color-button-text)] text-xs uppercase tracking-[0.2em] font-semibold rounded-xs transition-all duration-300 shadow-lg group cursor-pointer"
            >
              <span>
                {isFR
                  ? 'RÉSERVER UN RENDEZ-VOUS CONSEIL'
                  : 'BOOK AN ADVISORY CONSULTATION'}
              </span>
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
