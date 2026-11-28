'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Sparkles,
  Star,
  Home,
  Utensils,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Camera,
  Globe2,
  UserCheck,
  PenTool,
  LucideIcon,
} from 'lucide-react';
import { Language } from '@/lib/translations';
import { AIRBNB_GALLERIES } from '@/lib/data/airbnbGalleries';

interface EventSectionProps {
  language: Language;
  standalone?: boolean;
  onRequestEvent?: (eventContext?: string) => void;
}

export default function EventSection({
  language,
  standalone,
  onRequestEvent,
}: EventSectionProps) {
  const isFR = language === 'FR';

  const [selectedEventId, setSelectedEventId] = useState('mariages');
  const [zahiPhotoIdx, setZahiPhotoIdx] = useState(0);
  const [heroSlideIndex, setHeroSlideIndex] = useState(0);
  const [isHeroPaused, setIsHeroPaused] = useState(false);

  const heroSlides = [
    {
      id: 'event-slide-1',
      image: '/assets/aistudio/events_a9bde905.webp',
      alt: isFR
        ? 'Dîner aux lanternes sous tente nomade et cercle floral'
        : 'Lanternlit dinner under nomadic tent with floral arch',
    },
    {
      id: 'event-slide-2',
      image: '/assets/aistudio/marriages_97888ede.webp',
      alt: isFR
        ? 'Cérémonie de mariage sous voiles blanches et suspensions en osier'
        : 'Wedding ceremony under white draping and wicker lanterns',
    },
    {
      id: 'event-slide-3',
      image: '/assets/aistudio/marraige_e4f38a6e.webp',
      alt: isFR
        ? 'Réception nocturne au bord du bassin et palmiers illuminés'
        : 'Nighttime poolside reception with illuminated palms',
    },
    {
      id: 'event-slide-4',
      image: '/assets/aistudio/event_7c5768fb.jpg',
      alt: isFR
        ? 'Riad historique et patio aux lanternes pour dîners d’exception'
        : 'Historic riad courtyard with lanterns for exclusive dinners',
    },
    {
      id: 'event-slide-5',
      image: '/assets/aistudio/Se_minaires_2c255a1a.jpg',
      alt: isFR
        ? 'Séminaires et banquets dans les jardins de la Kasbah'
        : 'Corporate seminars and banquets in the Kasbah gardens',
    },
    {
      id: 'event-slide-6',
      image: '/assets/aistudio/Bar-mitsvah_f3e99b84.jpg',
      alt: isFR
        ? 'Célébration de Bar-mitsvah en famille dans un décor arabo-andalou'
        : 'Family Bar Mitzvah celebration in Andalusian setting',
    },
  ];

  const safeHeroIndex = heroSlides.length > 0 ? heroSlideIndex % heroSlides.length : 0;
  const currentHeroSlide = heroSlides[safeHeroIndex] || heroSlides[0];

  React.useEffect(() => {
    if (!standalone || isHeroPaused || heroSlides.length <= 1) return;
    const timer = setInterval(() => {
      setHeroSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [standalone, isHeroPaused, heroSlides.length]);

  const handlePrevHeroSlide = () => {
    setHeroSlideIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const handleNextHeroSlide = () => {
    setHeroSlideIndex((prev) => (prev + 1) % heroSlides.length);
  };

  const villaZahiPhotos = AIRBNB_GALLERIES['villa-zahi'] || [
    '/assets/aistudio/WhatsApp_Image_2026-11-22_at_6.46.51_PM__3__a31d101a.jpeg',
  ];
  const currentZahiPhoto = villaZahiPhotos[zahiPhotoIdx % villaZahiPhotos.length];

  const eventCategories = isFR
    ? [
        {
          id: 'mariages',
          title: 'Mariages & fiançailles',
          desc: 'Cérémonie, dîner et hébergement de vos proches sur un même lieu.',
          image: '/assets/aistudio/marriages_97888ede.webp',
        },
        {
          id: 'anniversaires',
          title: 'Anniversaires & fêtes privées',
          desc: 'Une villa entière pour vous et vos invités.',
          image: '/assets/aistudio/marraige_e4f38a6e.webp',
        },
        {
          id: 'bar-mitsvah',
          title: 'Bar-mitsvah',
          desc: 'Célébrer ce moment en famille, dans un lieu privé.',
          image: '/assets/aistudio/Bar-mitsvah_f3e99b84.jpg',
        },
        {
          id: 'evjf-evg',
          title: 'EVJF & EVG',
          desc: 'Un week-end entre amis, dans une villa rien que pour vous.',
          image: '/assets/aistudio/events_a9bde905.webp',
        },
        {
          id: 'seminaires',
          title: 'Séminaires',
          desc: 'Réunions d’équipe et incentives au calme, hors de la ville.',
          image: '/assets/aistudio/Se_minaires_2c255a1a.jpg',
        },
        {
          id: 'retraites',
          title: 'Retraites yoga & spirituelles',
          desc: 'Un cadre paisible pour se ressourcer en groupe.',
          image: '/assets/aistudio/event_7c5768fb.jpg',
        },
      ]
    : [
        {
          id: 'mariages',
          title: 'Weddings & Engagements',
          desc: 'Ceremony, dinner, and guest accommodation all in one private estate.',
          image: '/assets/aistudio/marriages_97888ede.webp',
        },
        {
          id: 'anniversaires',
          title: 'Birthdays & Private Parties',
          desc: 'An entire luxury villa exclusively for you and your guests.',
          image: '/assets/aistudio/marraige_e4f38a6e.webp',
        },
        {
          id: 'bar-mitsvah',
          title: 'Bar Mitzvah',
          desc: 'Celebrate this milestone with family in an intimate private setting.',
          image: '/assets/aistudio/Bar-mitsvah_f3e99b84.jpg',
        },
        {
          id: 'evjf-evg',
          title: 'Bachelorette & Bachelor',
          desc: 'An unforgettable weekend with friends in your own private villa.',
          image: '/assets/aistudio/events_a9bde905.webp',
        },
        {
          id: 'seminaires',
          title: 'Corporate Retreats',
          desc: 'Executive meetings and incentives in tranquil surroundings.',
          image: '/assets/aistudio/Se_minaires_2c255a1a.jpg',
        },
        {
          id: 'retraites',
          title: 'Yoga & Spiritual Retreats',
          desc: 'A serene sanctuary to reconnect and recharge together.',
          image: '/assets/aistudio/event_7c5768fb.jpg',
        },
      ];

  const selectedEventTitle =
    eventCategories.find((c) => c.id === selectedEventId)?.title ??
    eventCategories[0].title;

  const eventMethodIcons: LucideIcon[] = [ClipboardCheck, Camera, Globe2, UserCheck, PenTool];

  const eventMethods = isFR
    ? [
        {
          num: '01',
          title: 'Votre demande',
          desc: 'Date, type d’événement, nombre d’invités.',
        },
        {
          num: '02',
          title: 'La visite',
          desc: 'Sur place ou en vidéo, pour vous projeter dans le lieu.',
        },
        {
          num: '03',
          title: 'La réservation',
          desc: 'Contrat du lieu et hébergement, acompte de 30 %.',
        },
        {
          num: '04',
          title: 'Coordination',
          desc: 'Vos prestataires choisis librement, coordonnés sur place.',
        },
        {
          num: '05',
          title: 'Le jour J',
          desc: 'Célébration inoubliable dans un cadre privé d’exception.',
        },
      ]
    : [
        {
          num: '01',
          title: 'Your Inquiry',
          desc: 'Date, event type, and estimated guest count.',
        },
        {
          num: '02',
          title: 'Private Tour',
          desc: 'In person or by video call to envision your event.',
        },
        {
          num: '03',
          title: 'Booking',
          desc: 'Venue & accommodation contract with a 30% deposit.',
        },
        {
          num: '04',
          title: 'Coordination',
          desc: 'Freedom to pick your vendors while we coordinate all teams.',
        },
        {
          num: '05',
          title: 'Event Day',
          desc: 'Unforgettable celebration in an exclusive private estate.',
        },
      ];

  const triggerEventContact = (venueLabel?: string) => {
    const contextString = venueLabel ? `Lieu : ${venueLabel} | Type : ${selectedEventTitle}` : `Type d’événement : ${selectedEventTitle}`;
    if (onRequestEvent) {
      onRequestEvent(contextString);
    } else {
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="evenements"
      className={`${
        standalone
          ? 'pt-[108px] sm:pt-[120px] pb-24'
          : 'py-24 md:py-32 border-t border-[var(--color-border)]'
      } bg-[var(--color-background)] text-[var(--color-text)] font-montserrat relative overflow-hidden`}
    >
      {/* Subtle ambient background glow */}
      <div className="absolute top-20 left-0 w-96 h-96 bg-[var(--color-primary)]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-0 w-96 h-96 bg-[var(--color-secondary)]/5 rounded-full blur-3xl pointer-events-none" />

      {/* ========================================================= */}
      {/* 1. TOP SUB-BAR (Breadcrumb + Événementiel Context)         */}
      {/* ========================================================= */}
      {standalone && (
        <div className="w-full bg-[var(--color-background)] border-b border-[var(--color-border)] relative z-20">
          <div className="max-w-7xl mx-auto px-6 md:px-12 py-3.5 flex flex-wrap items-center justify-between gap-4 text-[11px] uppercase tracking-[0.2em]">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-semibold text-[var(--color-heading)] hover:text-[var(--color-primary)] transition-colors"
            >
              <ArrowLeft size={13} />
              <span>{isFR ? 'Retour à l’accueil' : 'Back to Home'}</span>
            </Link>
            <span className="text-[var(--color-text-muted)] font-medium">
              {isFR ? 'Privatisation & Réceptions · Événementiel' : 'Buyout & Receptions · Events'}
            </span>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 2. FULL-BLEED CINEMATIC HERO SLIDE BANNER (Event Assets)  */}
      {/* ========================================================= */}
      {standalone && currentHeroSlide && (
        <div
          onMouseEnter={() => setIsHeroPaused(true)}
          onMouseLeave={() => setIsHeroPaused(false)}
          className="relative w-full h-[420px] sm:h-[500px] md:h-[560px] bg-stone-900 overflow-hidden select-none"
        >
          <AnimatePresence mode="sync">
            <motion.div
              key={currentHeroSlide.id}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.75, ease: 'easeOut' }}
              className="absolute inset-0"
            >
              <Image
                src={currentHeroSlide.image}
                alt={currentHeroSlide.alt}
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
            className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/45 to-black/35 pointer-events-none z-10"
          />

          {/* Centered Editorial Title (White H1) + Italic Subtitle */}
          <div className="relative z-20 h-full max-w-5xl mx-auto px-6 flex flex-col items-center justify-center text-center pb-6">
            <div className="inline-flex items-center gap-3 text-[11px] sm:text-xs uppercase tracking-[0.3em] font-medium text-white/90 mb-4">
              <span className="w-8 sm:w-10 h-[1px] bg-white/55" />
              <span>ÉVÉNEMENTIEL · PRIVATISATION</span>
              <span className="w-8 sm:w-10 h-[1px] bg-white/55" />
            </div>

            <h1 className="title-hero-white font-caudex text-3xl sm:text-5xl md:text-[54px] font-normal tracking-tight leading-[1.12] mb-4 drop-shadow-md text-balance">
              {isFR
                ? 'Des lieux d’exception pour vos plus beaux moments'
                : 'Exceptional venues for your finest moments'}
            </h1>

            <p className="font-caudex italic text-base sm:text-lg md:text-xl text-white/95 font-light max-w-3xl leading-relaxed drop-shadow-sm">
              {isFR
                ? 'Mariages, fiançailles, séminaires et fêtes privées dans nos domaines d’exception à Marrakech et ses environs.'
                : 'Weddings, engagements, corporate retreats, and private celebrations across our exclusive Marrakech estates.'}
            </p>
          </div>

          {/* Bottom Architectural Carousel Controls: ←  • • • •  → */}
          <div className="absolute bottom-6 inset-x-0 z-20">
            <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
              <button
                type="button"
                onClick={handlePrevHeroSlide}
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
                  const isActive = idx === safeHeroIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={slide.alt}
                      onClick={() => setHeroSlideIndex(idx)}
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
                onClick={handleNextHeroSlide}
                aria-label={isFR ? 'Diapositive suivante' : 'Next slide'}
                className="p-2 text-white/80 hover:text-white transition-all hover:translate-x-1 cursor-pointer"
              >
                <ArrowRight size={20} strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </div>
      )}

      <div className={`max-w-7xl mx-auto px-6 md:px-12 relative z-10 ${standalone ? 'pt-14 sm:pt-18' : ''}`}>
        {/* Editorial Section Header (Home Page Embedded Mode) */}
        {!standalone && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55 }}
            className="text-center max-w-4xl mx-auto mb-14"
          >
            <div className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.25em] font-semibold text-[var(--color-primary)] mb-3">
              <span className="w-6 h-[1px] bg-[var(--color-primary)]/50" />
              <span>ÉVÉNEMENTIEL · EVENTS</span>
              <span className="w-6 h-[1px] bg-[var(--color-primary)]/50" />
            </div>

            <h2 className="font-caudex text-3xl sm:text-4xl md:text-5xl font-normal text-[var(--color-heading)] tracking-tight text-balance">
              {isFR
                ? 'Des lieux d’exception pour vos plus beaux moments'
                : 'Exceptional venues for your finest moments'}
            </h2>

            <p className="mt-4 text-sm sm:text-base text-[var(--color-text-muted)] font-light leading-relaxed max-w-3xl mx-auto">
              {isFR
                ? 'Mariages, fiançailles, anniversaires, bar-mitsvah, EVJF et EVG, séminaires, retraites yoga, retraites spirituelles : nous mettons à votre disposition des lieux privés à Marrakech et ses environs, pour recevoir vos invités au calme, dans un cadre qui vous ressemble.'
                : 'Weddings, engagements, birthdays, bar mitzvahs, bachelor/ette weekends, corporate seminars, and yoga or spiritual retreats: we offer private estates across Marrakech and its surroundings to host your guests in serene elegance.'}
            </p>
          </motion.div>
        )}

        {/* ========================================================= */}
        {/* 2. MAIN 2-COLUMN SHOWCASE GRID                            */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-20">
          {/* LEFT COLUMN: VILLA ZAHI SPOTLIGHT + ACCOMMODATION & SERVICES */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold text-[var(--color-primary)]">
              <span className="w-5 h-[1px] bg-[var(--color-primary)]/60" />
              <span>
                {isFR
                  ? 'LA PROPRIÉTÉ DU MOIS : LA VILLA ZAHI'
                  : 'PROPERTY OF THE MONTH: VILLA ZAHI'}
              </span>
            </div>

            {/* Tall Villa Zahi Feature Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6 }}
              className="relative min-h-[450px] sm:min-h-[490px] rounded-sm overflow-hidden border border-[var(--color-border)] shadow-lg group bg-stone-900"
            >
              <Image
                src={currentZahiPhoto}
                alt="Villa Zahi — Location courte durée et événementiel à 25 minutes de Marrakech"
                fill
                referrerPolicy="no-referrer"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/20" />

              {/* Top bar: Capacity tag + Quick gallery arrows */}
              <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-3 z-10 text-white/95">
                <div className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] font-medium bg-black/45 backdrop-blur-md px-3 py-1.5 rounded-xs border border-white/15">
                  <Star size={12} className="text-[var(--color-secondary)] shrink-0" />
                  <span>
                    {isFR
                      ? 'Court séjour & Événementiel · 350 pers.'
                      : 'Short-Term Stay & Events · 350 guests'}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setZahiPhotoIdx((prev) => (prev - 1 + villaZahiPhotos.length) % villaZahiPhotos.length)
                    }
                    aria-label={isFR ? 'Photo précédente' : 'Previous photo'}
                    className="w-8 h-8 rounded-full bg-black/50 hover:bg-black/80 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setZahiPhotoIdx((prev) => (prev + 1) % villaZahiPhotos.length)
                    }
                    aria-label={isFR ? 'Photo suivante' : 'Next photo'}
                    className="w-8 h-8 rounded-full bg-black/50 hover:bg-black/80 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight size={15} />
                  </button>
                </div>
              </div>

              {/* Bottom Content */}
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 text-white z-10 space-y-3.5">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.22em] text-[var(--color-secondary)] font-semibold mb-1.5">
                    {isFR
                      ? 'À 25 MINUTES DE MARRAKECH · PHOTO ' + `${(zahiPhotoIdx % villaZahiPhotos.length) + 1}/${villaZahiPhotos.length}`
                      : '25 MIN FROM MARRAKECH · PHOTO ' + `${(zahiPhotoIdx % villaZahiPhotos.length) + 1}/${villaZahiPhotos.length}`}
                  </div>
                  <h3 className="font-caudex text-2xl sm:text-[26px] font-normal text-white leading-tight">
                    {isFR
                      ? 'Villa Zahi — Location courte durée & Événementiel'
                      : 'Villa Zahi — Short-Term Rental & Events'}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-200/95 font-light leading-relaxed mt-2">
                    {isFR
                      ? '4 500 m² de terrain et 450 m² habitables à 25 minutes de Marrakech : 6 suites privatives pour 12 personnes, grande piscine avec jardin paysager, oliveraie et espaces de réception.'
                      : '4,500 sqm of landscaped grounds and 450 sqm of living space 25 minutes from Marrakech: 6 private suites for 12 guests, expansive pool, olive orchard, and reception lawns.'}
                  </p>
                </div>

                {/* Clean Unboxed Key Specs */}
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-stone-200 font-medium pt-1">
                  <span>{isFR ? '4 500 m² terrain' : '4,500 sqm Plot'}</span>
                  <span aria-hidden="true" className="text-[var(--color-secondary)]">·</span>
                  <span>{isFR ? '450 m² habitables' : '450 sqm Living'}</span>
                  <span aria-hidden="true" className="text-[var(--color-secondary)]">·</span>
                  <span>{isFR ? '6 Suites (12 pers.)' : '6 Suites (12 guests)'}</span>
                  <span aria-hidden="true" className="text-[var(--color-secondary)]">·</span>
                  <span>{isFR ? 'À 25 min de Marrakech' : '25 min to Marrakech'}</span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    triggerEventContact('Villa Zahi — Location courte durée & Événementiel (4 500 m²)')
                  }
                  className="inline-flex items-center gap-2.5 px-6 py-3 bg-[var(--color-button)] hover:bg-[var(--color-button-hover)] text-[var(--color-button-text)] text-xs uppercase tracking-[0.2em] font-semibold rounded-xs shadow-md transition-all duration-300 group/btn cursor-pointer whitespace-nowrap"
                >
                  <span>{isFR ? 'RÉSERVER CE LIEU' : 'RESERVE THIS VENUE'}</span>
                  <ArrowRight
                    size={14}
                    className="transition-transform duration-300 group-hover/btn:translate-x-1"
                  />
                </button>
              </div>
            </motion.div>

            {/* Left Bottom Info Box: Héberger vos invités & Services en plus */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="bg-[var(--color-surface)] border border-[var(--color-border)]/80 rounded-sm p-5 sm:p-6 shadow-xs space-y-4"
            >
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-primary)] flex items-center justify-center shrink-0 mt-0.5">
                  <Home size={14} strokeWidth={1.6} />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[var(--color-heading)] mb-1">
                    {isFR ? 'HÉBERGER VOS INVITÉS' : 'ACCOMMODATING YOUR GUESTS'}
                  </div>
                  <p className="text-xs text-[var(--color-text-muted)] font-light leading-relaxed">
                    {isFR
                      ? 'Pour héberger vos invités, nous vous proposons également l’ensemble de notre catalogue de biens : appartements, riads et villas.'
                      : 'To host all your guests comfortably, we also offer full access to our portfolio of apartments, riads, and private villas.'}
                  </p>
                </div>
              </div>

              <div className="pt-3.5 border-t border-[var(--color-border)]/70 flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-primary)] flex items-center justify-center shrink-0 mt-0.5">
                  <Utensils size={14} strokeWidth={1.6} />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[var(--color-heading)] mb-1">
                    {isFR ? 'LES SERVICES EN PLUS' : 'BESPOKE CONCIERGE EXTRAS'}
                  </div>
                  <p className="text-xs text-[var(--color-text-muted)] font-light leading-relaxed">
                    {isFR
                      ? 'Transferts aéroport pour vos invités, cuisinière à demeure, montgolfière, excursions à Agafay, visites guidées de Marrakech.'
                      : 'Airport transfers for guests, private in-house chef, hot-air balloon flights, Agafay desert excursions, and guided Marrakech tours.'}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: 6 EVENT TYPE CARDS */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold text-[var(--color-primary)] mb-5">
                <span className="w-5 h-[1px] bg-[var(--color-primary)]/60" />
                <span>
                  {isFR
                    ? 'LES ÉVÉNEMENTS QUE NOUS ACCUEILLONS'
                    : 'EVENTS WE HOST'}
                </span>
              </div>

              {/* 6 Event Category Photo Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {eventCategories.map((cat, idx) => {
                  const isActive = selectedEventId === cat.id;
                  return (
                    <motion.button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedEventId(cat.id)}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{ duration: 0.45, delay: idx * 0.08 }}
                      whileHover={{ y: -3 }}
                      className={`group relative h-44 sm:h-48 rounded-sm overflow-hidden border text-left transition-all duration-300 cursor-pointer bg-stone-900 ${
                        isActive
                          ? 'border-[var(--color-primary)] ring-1 ring-[var(--color-primary)] shadow-md'
                          : 'border-[var(--color-border)] shadow-xs hover:shadow-lg'
                      }`}
                    >
                      <Image
                        src={cat.image}
                        alt={cat.title}
                        fill
                        referrerPolicy="no-referrer"
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/15" />

                      <div className="relative z-10 h-full p-4 flex flex-col justify-end text-white">
                        <h3 className="font-caudex text-lg font-normal text-white leading-snug mb-1">
                          {cat.title}
                        </h3>
                        <p className="text-[11px] text-stone-200/90 font-light leading-relaxed line-clamp-2">
                          {cat.desc}
                        </p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Direct Action Button to Contact Form */}
            <div className="pt-4">
              <button
                type="button"
                onClick={() => triggerEventContact()}
                className="w-full py-4 px-6 bg-[var(--color-button)] hover:bg-[var(--color-button-hover)] text-[var(--color-button-text)] text-xs uppercase tracking-[0.2em] font-semibold rounded-xs shadow-md transition-all duration-300 inline-flex items-center justify-center gap-2.5 group cursor-pointer whitespace-nowrap"
              >
                <span>
                  {isFR
                    ? 'ORGANISER MON ÉVÉNEMENT'
                    : 'ORGANIZE MY EVENT'}
                </span>
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* 3. COMMENT ÇA SE PASSE — WAVE TIMELINE (Exact Acquerir Style) */}
        {/* ========================================================= */}
        <div id="notre-methode" className="pt-16 border-t border-[var(--color-border)]/70">
          <div className="max-w-3xl mb-10 md:mb-6">
            <div className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.25em] font-semibold text-[var(--color-primary)] mb-3">
              <span className="w-6 h-[1px] bg-[var(--color-primary)]/60" />
              <span>{isFR ? 'COMMENT ÇA SE PASSE' : 'HOW IT WORKS'}</span>
            </div>
            <h2 className="font-caudex text-3xl sm:text-4xl md:text-5xl font-normal text-[var(--color-heading)] mb-3">
              {isFR ? 'De la demande au jour J' : 'From Inquiry to Event Day'}
            </h2>
            <p className="text-sm sm:text-base text-[var(--color-text-muted)] font-light leading-relaxed">
              {isFR
                ? 'Un accompagnement sur-mesure en 5 étapes pour la privatisation et la réussite de votre réception.'
                : 'A bespoke 5-step process for the exclusive buyout and success of your reception.'}
            </p>
          </div>

          {/* Desktop Flowing Wave Timeline (5 Steps) */}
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

            {eventMethods.map((step, idx) => {
              const IconComponent = eventMethodIcons[idx] || ClipboardCheck;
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
            {eventMethods.map((step, idx) => {
              const IconComponent = eventMethodIcons[idx] || ClipboardCheck;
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
        </div>
      </div>
    </section>
  );
}
