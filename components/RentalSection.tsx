'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import {
  Building,
  Home,
  Sparkles,
  Key,
  ShieldCheck,
  ChevronRight,
  Maximize2,
  X,
  ChevronLeft,
  ArrowLeft,
  Calendar,
  Users,
  CheckCircle2,
  BedDouble,
  ArrowUpRight,
  ArrowRight,
  ExternalLink,
  CalendarCheck,
  Camera,
  LayoutGrid,
  Grid,
  Tag,
  Wrench,
  FileText,
  Briefcase,
} from 'lucide-react';
import { Language } from '@/lib/translations';
import AirbnbAvailabilityWidget from '@/components/AirbnbAvailabilityWidget';

import { AIRBNB_GALLERIES } from '@/lib/data/airbnbGalleries';

interface RentalProperty {
  id: string;
  category: 'appartement' | 'riad' | 'villa';
  categoryLabel: string;
  categoryLabelEn: string;
  title: string;
  titleEn: string;
  location: string;
  bedrooms: number;
  surface: number;
  landSurface?: number;
  capacity: string;
  capacityEn: string;
  managementType: string;
  managementTypeEn: string;
  nightlyRate: string;
  rating: string;
  description: string;
  descriptionEn: string;
  features: string[];
  featuresEn: string[];
  image: string;
  gallery: string[];
  airbnbUrl: string;
}

const RENTAL_PORTFOLIO: RentalProperty[] = [
  {
    id: 'villa-zahi',
    category: 'villa',
    categoryLabel: 'Location Courte Durée & Événementiel',
    categoryLabelEn: 'Short-Term Stay & Events',
    title: 'Villa Zahi — Domaine 4 500 m² & Piscine Privée',
    titleEn: 'Villa Zahi — 4,500 sqm Estate & Private Pool',
    location: 'À 25 min de Marrakech · Route de l’Ourika',
    bedrooms: 6,
    surface: 450,
    landSurface: 4500,
    capacity: '12 personnes (6 suites)',
    capacityEn: 'Up to 12 guests (6 suites)',
    managementType: 'Location Courte Durée & Privatisation Événementielle',
    managementTypeEn: 'Short-Term Rental & Private Event Buyout',
    nightlyRate: '1 200 € / nuit',
    rating: '★ 5.0 (Airbnb)',
    description:
      'À 25 minutes de Marrakech : 450 m² habitables au cœur d’un terrain arboré de 4 500 m² avec piscine privée, oliveraie et espaces de réception. Disponible en location courte durée et pour vos événements privés.',
    descriptionEn:
      '25 minutes from Marrakech: 450 sqm of living space on a 4,500 sqm landscaped estate with private pool and olive orchard. Available for short-term stays (up to 12 guests) and private events.',
    features: ['4 500 m² de terrain', '450 m² habitables', 'Location courte durée & Événementiel', 'Piscine Privée & 6 Suites'],
    featuresEn: ['4,500 sqm Grounds', '450 sqm Living Area', 'Short-Term Rental & Events', 'Private Pool & 6 Suites'],
    image: '/assets/aistudio/WhatsApp_Image_2026-11-22_at_6.46.51_PM__3__a31d101a.jpeg',
    gallery: AIRBNB_GALLERIES['villa-zahi'] || [],
    airbnbUrl: 'https://www.airbnb.fr/rooms/1469416086790096167?unique_share_id=9be46798-8ff3-460c-bd0d-faf11343fe43&viralityEntryPoint=1&s=76',
  },
  {
    id: 'riad-patio-verriere',
    category: 'riad',
    categoryLabel: 'Riad Confidentiel',
    categoryLabelEn: 'Boutique Riad',
    title: 'Riad Patio Verrière — Rooftop & Cuisine d’été',
    titleEn: 'Riad Patio Verrière — Rooftop & Summer Kitchen',
    location: 'Marrakech - Médina Historique',
    bedrooms: 3,
    surface: 250,
    capacity: '6 personnes (4 lits)',
    capacityEn: 'Up to 6 guests (4 beds)',
    managementType: 'Intendance Globale & Accueil VIP Voyageurs',
    managementTypeEn: 'Global Management & VIP Guest Reception',
    nightlyRate: '450 € / nuit',
    rating: '★ Nouveau (Airbnb)',
    description:
      'Riad d’exception avec patio lumineux sous verrière, rooftop panoramique avec cuisine d’été et 3 suites élégantes au calme de la Médina de Marrakech.',
    descriptionEn:
      'Exceptional riad with a sunlit glass-roof patio, panoramic rooftop terrace with summer kitchen, and 3 elegant suites in the peaceful Medina.',
    features: ['Patio sous Verrière', 'Rooftop & Cuisine d’été', '3 Suites Privées', 'Gouvernante Dédiée'],
    featuresEn: ['Glass Roof Patio', 'Rooftop & Summer Kitchen', '3 Private Suites', 'Dedicated Maid'],
    image: 'https://a0.muscache.com/im/pictures/hosting/Hosting-1809349132864671964/original/cc81d3c2-fb2a-40a0-bfcf-17cd1ccb5516.png?im_w=1200',
    gallery: AIRBNB_GALLERIES['riad-patio-verriere'] || [],
    airbnbUrl: 'https://www.airbnb.fr/rooms/1809349132864671964?unique_share_id=46bff34a-bcab-43c2-b1d7-7810bad14ddf&viralityEntryPoint=1&s=76',
  },
  {
    id: 'ecrin-gueliz',
    category: 'appartement',
    categoryLabel: 'Appartement Prestige',
    categoryLabelEn: 'Luxury Apartment',
    title: 'L’Écrin de Guéliz — À 3 min du Carré Eden',
    titleEn: 'L’Écrin de Guéliz — 3 min from Carré Eden',
    location: 'Marrakech - Guéliz Prestige',
    bedrooms: 1,
    surface: 75,
    capacity: '2 personnes (1 lit)',
    capacityEn: '2 guests (1 bed)',
    managementType: 'Gestion Intégrale 100% & Conciergerie',
    managementTypeEn: '100% Full Management & Concierge',
    nightlyRate: '140 € / nuit',
    rating: '★ 5.0 (Airbnb)',
    description:
      'Appartement de haut standing idéalement situé au cœur de Guéliz à 3 min à pied du Carré Eden. Finitions luxueuses, décoration moderne et sécurité 24/7.',
    descriptionEn:
      'Luxury apartment in the heart of Guéliz, 3 minutes from Carré Eden. Premium finishes, refined design, air conditioning, and 24/7 security.',
    features: ['À 3 min du Carré Eden', 'Finition de Standing', 'Sécurité 24/7', 'Climatisation Centrale'],
    featuresEn: ['3 min to Carré Eden', 'Premium Finishes', '24/7 Security', 'Central AC'],
    image: 'https://a0.muscache.com/im/pictures/hosting/Hosting-1620986582215440176/original/cd5373a8-0614-4c87-912c-853a51f0d01c.png?im_w=1200',
    gallery: AIRBNB_GALLERIES['ecrin-gueliz'] || [],
    airbnbUrl: 'https://www.airbnb.fr/rooms/1620986582215440176?unique_share_id=f6704f4a-4d40-4f94-8b1e-7c96bca01fd8&viralityEntryPoint=1&s=76',
  },
  {
    id: 'havre-palmeraie',
    category: 'appartement',
    categoryLabel: 'Appartement / Duplex Palmeraie',
    categoryLabelEn: 'Palmeraie Duplex Apartment',
    title: 'Havre de Paix Palmeraie — Piscine & 3 Terrasses',
    titleEn: 'Palmeraie Haven — Pool & 3 Terraces',
    location: 'Marrakech - La Palmeraie',
    bedrooms: 2,
    surface: 120,
    capacity: '4 personnes (3 lits)',
    capacityEn: 'Up to 4 guests (3 beds)',
    managementType: 'Gestion Intégrale & Conciergerie Hôtelière',
    managementTypeEn: 'Full Management & Hospitality Care',
    nightlyRate: '180 € / nuit',
    rating: '★ 4.84 (Airbnb)',
    description:
      'Superbe logement niché au calme de la Palmeraie avec piscine de résidence, 3 terrasses privées ensoleillées et cadre verdoyant d’oliviers centenaires.',
    descriptionEn:
      'Exceptional residence in a secured Palmeraie domain with communal pool, 3 private terraces, and lush gardens with ancient olive trees.',
    features: ['Piscine de Résidence', '3 Terrasses Privées', 'Domaine Sécurisé', 'Vue Oliviers'],
    featuresEn: ['Residence Pool', '3 Private Terraces', 'Gated Community', 'Olive Trees View'],
    image:
      (AIRBNB_GALLERIES['havre-palmeraie'] && AIRBNB_GALLERIES['havre-palmeraie'][0]) ||
      'https://a0.muscache.com/im/pictures/hosting/Hosting-708532340805776784/original/de08a01f-7e26-46de-960e-9d23951bc55e.png?im_w=1200',
    gallery: AIRBNB_GALLERIES['havre-palmeraie'] || [],
    airbnbUrl: 'https://www.airbnb.fr/rooms/708532340805776784?unique_share_id=3d2f5f3c-1c4c-43a1-96ea-4b361b0e2f84&viralityEntryPoint=1&s=76',
  },
  {
    id: 'escapade-chic-gueliz',
    category: 'appartement',
    categoryLabel: 'Appartement Residence',
    categoryLabelEn: 'Chic Residence Apartment',
    title: 'Escapade Chic — Guéliz Terrasse & Gare',
    titleEn: 'Chic Escapade — Guéliz Terrace & Station',
    location: 'Marrakech - Guéliz (Gare)',
    bedrooms: 1,
    surface: 85,
    capacity: '3 personnes (2 lits)',
    capacityEn: 'Up to 3 guests (2 beds)',
    managementType: 'Gestion Intégrale & Accueil Voyageurs 24/7',
    managementTypeEn: 'Full Management & 24/7 Guest Check-in',
    nightlyRate: '130 € / nuit',
    rating: '★ 5.0 (Airbnb)',
    description:
      'Appartement moderne et chic avec grande terrasse privée à Guéliz à deux pas de la gare. Idéal pour séjours d’affaires ou escapades citadines de prestige.',
    descriptionEn:
      'Chic modern apartment with spacious private terrace in Guéliz near the train station. Perfect for a stylish and comfortable stay in Marrakech.',
    features: ['Grande Terrasse Privée', 'Proche Gare & Centre', 'Design Contemporain', 'Check-in 24/7'],
    featuresEn: ['Large Private Terrace', 'Near Station & Center', 'Contemporary Design', '24/7 Check-in'],
    image:
      (AIRBNB_GALLERIES['escapade-chic-gueliz'] && AIRBNB_GALLERIES['escapade-chic-gueliz'][0]) ||
      'https://a0.muscache.com/im/pictures/hosting/Hosting-1639320357750541895/original/2f822fd6-5dfb-4d7f-8b11-ef2fac1cda87.png?im_w=1200',
    gallery: AIRBNB_GALLERIES['escapade-chic-gueliz'] || [],
    airbnbUrl: 'https://www.airbnb.fr/rooms/1639320357750541895?unique_share_id=00d8c541-8d18-43df-b75f-47ce0ab00061&viralityEntryPoint=1&s=76',
  },
];

interface RentalSectionProps {
  language: Language;
  onOpenRentalManagement?: () => void;
  standalone?: boolean;
}

export default function RentalSection({
  language,
  onOpenRentalManagement,
  standalone = false,
}: RentalSectionProps) {
  const isFR = language === 'FR';
  const [activeTab, setActiveTab] = useState<'all' | 'appartement' | 'riad' | 'villa'>('all');
  const [cardPhotoIndexes, setCardPhotoIndexes] = useState<Record<string, number>>({});
  const [heroSlideIndex, setHeroSlideIndex] = useState(0);
  const [isHeroPaused, setIsHeroPaused] = useState(false);

  const heroSlides = RENTAL_PORTFOLIO.slice(0, 4).map((item) => ({
    id: item.id,
    image: item.image,
    alt: isFR ? item.title : item.titleEn,
  }));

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

  const [activeLightbox, setActiveLightbox] = useState<{
    images: string[];
    title: string;
    index: number;
    viewMode: 'slideshow' | 'grid';
    airbnbUrl: string;
  } | null>(null);
  const [activeAvailabilityProperty, setActiveAvailabilityProperty] = useState<RentalProperty | null>(null);

  // Keyboard navigation for photo gallery
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!activeLightbox) return;
      if (e.key === 'Escape') {
        setActiveLightbox(null);
      } else if (e.key === 'ArrowRight' && activeLightbox.viewMode === 'slideshow') {
        setActiveLightbox((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.images.length } : null
        );
      } else if (e.key === 'ArrowLeft' && activeLightbox.viewMode === 'slideshow') {
        setActiveLightbox((prev) =>
          prev ? { ...prev, index: (prev.index - 1 + prev.images.length) % prev.images.length } : null
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeLightbox]);

  const filteredPortfolio =
    activeTab === 'all'
      ? RENTAL_PORTFOLIO
      : RENTAL_PORTFOLIO.filter((item) => item.category === activeTab);

  const counts = {
    all: RENTAL_PORTFOLIO.length,
    appartement: RENTAL_PORTFOLIO.filter((i) => i.category === 'appartement').length,
    riad: RENTAL_PORTFOLIO.filter((i) => i.category === 'riad').length,
    villa: RENTAL_PORTFOLIO.filter((i) => i.category === 'villa').length,
  };

  const handleNextPhoto = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!activeLightbox) return;
    setActiveLightbox((prev) =>
      prev ? { ...prev, index: (prev.index + 1) % prev.images.length } : null
    );
  };

  const handlePrevPhoto = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!activeLightbox) return;
    setActiveLightbox((prev) =>
      prev ? { ...prev, index: (prev.index - 1 + prev.images.length) % prev.images.length } : null
    );
  };

  const managementPillars = isFR
    ? [
        {
          title: 'Annonces',
          desc: 'Création et optimisation sur différentes plateformes (Airbnb, Booking et réservation directe), photographies professionnelles, annonces en français et en anglais.',
          icon: Camera,
        },
        {
          title: 'Prix',
          desc: 'Tarification dynamique selon la saison, la demande et les événements.',
          icon: Tag,
        },
        {
          title: 'Voyageurs',
          desc: 'Sélection des voyageurs, aucune réservation instantanée, réponse aux messages dans l’heure, accueil en personne, livret d’accueil, assistance pendant tout le séjour et fidélisation.',
          icon: Briefcase,
        },
        {
          title: 'Ménage et linge',
          desc: 'Préparation hôtelière entre chaque séjour, photos et vidéos horodatées avant chaque arrivée et après chaque départ, 41 points de contrôle après chaque ménage.',
          icon: Sparkles,
        },
        {
          title: 'Entretien',
          desc: 'Suivi technique, réparations, coordination des différents artisans.',
          icon: Wrench,
        },
        {
          title: 'Suivi',
          desc: 'Relevé mensuel clair de vos réservations et de vos revenus.',
          icon: FileText,
        },
      ]
    : [
        {
          title: 'Listings',
          desc: 'Creation and optimization across platforms (Airbnb, Booking & direct booking), professional photography, bilingual listings in French and English.',
          icon: Camera,
        },
        {
          title: 'Pricing',
          desc: 'Dynamic yield-driven pricing adjusted for seasonality, demand, and local events.',
          icon: Tag,
        },
        {
          title: 'Guests',
          desc: 'Careful guest vetting, no instant booking, 1-hour message response, personal check-in, welcome guide, 24/7 stay support, and repeat guest loyalty.',
          icon: Briefcase,
        },
        {
          title: 'Housekeeping & Linen',
          desc: 'Hotel-grade preparation between stays, timestamped photo/video proof before arrival and after departure, 41-point inspection checklist.',
          icon: Sparkles,
        },
        {
          title: 'Maintenance',
          desc: 'Technical oversight, preventive repairs, and coordination with vetted artisans.',
          icon: Wrench,
        },
        {
          title: 'Reporting',
          desc: 'Clear monthly statement detailing your bookings, occupancy, and net revenue.',
          icon: FileText,
        },
      ];

  const managementFormulas = isFR
    ? [
        {
          title: 'Appartements',
          rate: '20 % TTC de commission',
          sub: 'Guéliz · Hivernage',
          image: '/images/marrakech_modern_garden.jpg',
        },
        {
          title: 'Riads',
          rate: '20 % TTC de commission',
          sub: 'Médina Historique',
          image: '/images/marrakech_kasbah_interior.jpg',
        },
        {
          title: 'Villas',
          rate: '20 % TTC · 25 % TTC événementiel',
          sub: 'Palmeraie · Ourika',
          image: '/images/marrakech_kasbah_facade.jpg',
        },
      ]
    : [
        {
          title: 'Apartments',
          rate: '20% incl. VAT commission',
          sub: 'Guéliz · Hivernage',
          image: '/images/marrakech_modern_garden.jpg',
        },
        {
          title: 'Riads',
          rate: '20% incl. VAT commission',
          sub: 'Historic Medina',
          image: '/images/marrakech_kasbah_interior.jpg',
        },
        {
          title: 'Villas',
          rate: '20% incl. VAT · 25% events',
          sub: 'Palmeraie · Ourika',
          image: '/images/marrakech_kasbah_facade.jpg',
        },
      ];

  return (
    <section
      id="gestion-locative"
      className={`${
        standalone
          ? 'pt-[108px] sm:pt-[120px] pb-24'
          : 'py-24 md:py-32 border-t border-[var(--color-border)]'
      } bg-[var(--color-background)] text-[var(--color-text)] relative overflow-hidden`}
    >
      {/* Ambient background glow */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-[var(--color-primary)]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-[var(--color-secondary)]/5 rounded-full blur-3xl pointer-events-none" />

      {/* ========================================================= */}
      {/* 1. TOP SUB-BAR (Breadcrumb + Gestion Locative Context)    */}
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
              {isFR
                ? 'Gestion d’Actifs & Conciergerie · Gestion Locative'
                : 'Asset Management & Concierge · Rental Management'}
            </span>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 2. FULL-BLEED CINEMATIC HERO SLIDE BANNER (Rental Assets) */}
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
              <span>GESTION LOCATIVE · PROPERTY MANAGEMENT</span>
              <span className="w-8 sm:w-10 h-[1px] bg-white/55" />
            </div>

            <h1 className="title-hero-white font-caudex text-3xl sm:text-5xl md:text-[54px] font-normal tracking-tight leading-[1.12] mb-4 drop-shadow-md text-balance">
              {isFR
                ? 'Votre propriété louée, entretenue et valorisée, sans que vous ayez à y penser'
                : 'Your property rented, maintained, and elevated effortlessly'}
            </h1>

            <p className="font-caudex italic text-base sm:text-lg md:text-xl text-white/95 font-light max-w-3xl leading-relaxed drop-shadow-sm">
              {isFR
                ? 'Villas, riads et appartements à Marrakech : nous gérons un actif pour maximiser la performance de votre patrimoine.'
                : 'Villas, riads, and apartments in Marrakech: we manage performing real estate assets to maximize your returns.'}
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
              <span>GESTION LOCATIVE · PROPERTY MANAGEMENT</span>
              <span className="w-6 h-[1px] bg-[var(--color-primary)]/50" />
            </div>

            <h2 className="font-caudex text-3xl sm:text-4xl md:text-5xl font-normal text-[var(--color-heading)] tracking-tight text-balance">
              {isFR
                ? 'Votre propriété louée, entretenue et valorisée, sans que vous ayez à y penser'
                : 'Your property rented, maintained, and elevated effortlessly'}
            </h2>

            <p className="mt-4 text-sm sm:text-base text-[var(--color-text-muted)] font-light leading-relaxed max-w-3xl mx-auto">
              {isFR
                ? 'Villas, riads et appartements à Marrakech : nous ne faisons pas de la conciergerie, nous gérons un actif. Tarification pilotée, taux d’occupation suivi, charges maîtrisées : chaque nuitée louée est pensée pour la performance de votre patrimoine.'
                : 'Villas, riads, and apartments in Marrakech: we do not simply offer concierge services—we manage a performing real estate asset. Dynamic pricing, occupancy tracking, and controlled costs ensure every night maximizes your return.'}
            </p>
          </motion.div>
        )}

          {/* Main 2-Column Property Management Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: Free Profitability Audit Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 bg-[var(--color-surface)] border border-[var(--color-border)]/80 rounded-sm shadow-lg overflow-hidden flex flex-col justify-between group"
            >
              <div className="relative h-64 sm:h-72 lg:h-80 overflow-hidden bg-stone-900">
                <Image
                  src="/images/marrakech_villa_pool.jpg"
                  alt={
                    isFR
                      ? 'Gestion locative villa de luxe à Marrakech'
                      : 'Luxury villa rental management in Marrakech'
                  }
                  fill
                  referrerPolicy="no-referrer"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
              </div>

              <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between gap-6 text-center">
                <div className="space-y-3">
                  <div className="text-xs uppercase tracking-[0.22em] font-semibold text-[var(--color-heading)]">
                    {isFR
                      ? 'VOTRE ÉTUDE DE RENTABILITÉ OFFERTE'
                      : 'YOUR COMPLIMENTARY YIELD STUDY'}
                  </div>
                  <p className="text-sm text-[var(--color-text-muted)] font-light leading-relaxed">
                    {isFR
                      ? 'En rendez-vous ou en visio, nous estimons les revenus de votre bien par saison, son taux d’occupation et vos revenus nets après commission.'
                      : 'In person or by video call, we forecast your property’s seasonal revenue, occupancy rate, and net income after management fees.'}
                  </p>
                </div>

                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => {
                      if (onOpenRentalManagement) onOpenRentalManagement();
                    }}
                    className="w-full py-4 px-6 bg-[var(--color-button)] hover:bg-[var(--color-button-hover)] text-[var(--color-button-text)] text-xs uppercase tracking-[0.2em] font-semibold rounded-xs shadow-md transition-all duration-300 inline-flex items-center justify-center gap-2.5 group/btn cursor-pointer whitespace-nowrap"
                  >
                    <span>
                      {isFR
                        ? 'DEMANDER MON ÉTUDE GRATUITE'
                        : 'REQUEST MY FREE YIELD STUDY'}
                    </span>
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-300 group-hover/btn:translate-x-1"
                    />
                  </button>

                  <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[11px] text-[var(--color-text-muted)] font-light">
                    <span>{isFR ? 'En visio ou sur place' : 'Video or in-person'}</span>
                    <span aria-hidden="true">·</span>
                    <span>{isFR ? 'Sans engagement' : 'No obligation'}</span>
                    <span aria-hidden="true">·</span>
                    <span>{isFR ? 'Analyse de marché locale' : 'Local market benchmark'}</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: 6 Pictograms + 3 Commission Formulas */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-8">
              {/* NOTRE GESTION SUR MESURE */}
              <div>
                <div className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.22em] font-semibold text-[var(--color-primary)] mb-4">
                  <span className="w-5 h-[1px] bg-[var(--color-primary)]/60" />
                  <span>
                    {isFR
                      ? 'NOTRE GESTION SUR MESURE'
                      : 'OUR BESPOKE MANAGEMENT'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {managementPillars.map((pillar, idx) => {
                    const PillarIcon = pillar.icon;
                    return (
                      <motion.div
                        key={pillar.title}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-40px' }}
                        transition={{ duration: 0.45, delay: idx * 0.08 }}
                        whileHover={{ y: -3 }}
                        className="group bg-[var(--color-surface)] border border-[var(--color-border)]/75 rounded-xs p-5 shadow-2xs hover:shadow-md hover:border-[var(--color-primary)]/50 transition-all duration-300 flex flex-col"
                      >
                        <div className="w-9 h-9 rounded-full bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-primary)] flex items-center justify-center mb-3 group-hover:bg-[var(--color-primary)] group-hover:text-white group-hover:border-[var(--color-primary)] transition-all duration-300">
                          <PillarIcon size={16} strokeWidth={1.6} />
                        </div>
                        <h3 className="font-caudex text-lg font-normal text-[var(--color-heading)] mb-1.5">
                          {pillar.title}
                        </h3>
                        <p className="text-xs text-[var(--color-text-muted)] font-light leading-relaxed">
                          {pillar.desc}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* NOS FORMULES */}
              <div>
                <div className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.22em] font-semibold text-[var(--color-primary)] mb-4">
                  <span className="w-5 h-[1px] bg-[var(--color-primary)]/60" />
                  <span>{isFR ? 'NOS FORMULES' : 'OUR FEE STRUCTURES'}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {managementFormulas.map((formula, idx) => (
                    <motion.div
                      key={formula.title}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{ duration: 0.45, delay: 0.1 + idx * 0.08 }}
                      whileHover={{ y: -2 }}
                      className="bg-[var(--color-surface)] border border-[var(--color-border)]/80 rounded-xs p-3.5 shadow-2xs hover:border-[var(--color-primary)]/50 transition-all duration-300 flex items-center gap-3.5"
                    >
                      <div className="relative w-14 h-14 rounded-xs overflow-hidden shrink-0 border border-[var(--color-border)]/60">
                        <Image
                          src={formula.image}
                          alt={formula.title}
                          fill
                          referrerPolicy="no-referrer"
                          className="object-cover"
                          sizes="56px"
                        />
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-caudex text-base font-normal text-[var(--color-heading)] truncate">
                          {formula.title}
                        </h4>
                        <p className="text-xs font-semibold text-[var(--color-primary)] leading-snug mt-0.5 tabular-nums">
                          {formula.rate}
                        </p>
                        <p className="text-[11px] text-[var(--color-text-muted)] font-light truncate mt-0.5">
                          {formula.sub}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom 2 Wide Banners: Conciergerie Privée + Promoteurs & Villas Bientôt Livrées */}
          <div className="mt-10 pt-8 border-t border-[var(--color-border)]/70">
            <div className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.22em] font-semibold text-[var(--color-primary)] mb-5">
              <span className="w-5 h-[1px] bg-[var(--color-primary)]/60" />
              <span>
                {isFR
                  ? 'CONCIERGERIE & LIVRAISON CLÉ EN MAIN'
                  : 'CONCIERGE & TURNKEY LAUNCH'}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Conciergerie Privée pour vos Voyageurs */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55 }}
                whileHover={{ y: -3 }}
                onClick={() => {
                  if (onOpenRentalManagement) onOpenRentalManagement();
                }}
                className="group relative bg-[var(--color-surface)] border border-[var(--color-border)]/80 rounded-sm overflow-hidden shadow-xs hover:shadow-lg hover:border-[var(--color-primary)]/50 transition-all duration-300 cursor-pointer grid grid-cols-1 sm:grid-cols-12 items-stretch"
              >
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.65, delay: 0.1, ease: 'easeOut' }}
                  style={{ transformOrigin: 'left' }}
                  className="absolute top-0 left-0 right-0 h-[2px] bg-[var(--color-primary)] z-20"
                />

                <div className="sm:col-span-5 relative min-h-[190px] sm:min-h-full overflow-hidden">
                  <Image
                    src="/images/kasbah_grand_salon.jpg"
                    alt={
                      isFR
                        ? 'Conciergerie privée pour vos voyageurs'
                        : 'Private concierge for your guests'
                    }
                    fill
                    referrerPolicy="no-referrer"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    sizes="(max-width: 640px) 100vw, 22vw"
                  />
                </div>

                <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-4 bg-[var(--color-surface)]">
                  <div>
                    <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-semibold text-[var(--color-primary)] mb-2">
                      <Sparkles size={13} strokeWidth={1.7} />
                      <span>
                        {isFR
                          ? 'CONCIERGERIE PRIVÉE'
                          : 'PRIVATE CONCIERGE'}
                      </span>
                    </div>
                    <h4 className="font-caudex text-xl font-normal text-[var(--color-heading)] mb-2 leading-snug">
                      {isFR
                        ? 'Pour vos voyageurs'
                        : 'For your guests'}
                    </h4>
                    <p className="text-xs sm:text-sm text-[var(--color-text-muted)] font-light leading-relaxed">
                      {isFR
                        ? 'Transferts aéroport, cuisinière à demeure. Excursions (montgolfière, désert d’Agafay, Palmeraie, visites guidées de la médina, Jardin Majorelle, musée Yves Saint Laurent) et photographe professionnel pour repartir avec un album photo.'
                        : 'Airport transfers, private in-house chef. Curated excursions (hot-air balloon, Agafay desert, Palmeraie, guided Medina, Majorelle Garden & YSL Museum tours) and private photographer for a bespoke travel album.'}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[var(--color-primary)] pt-1">
                    <span>{isFR ? 'Découvrir le service' : 'Explore concierge'}</span>
                    <ArrowRight
                      size={14}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Promoteurs et Villas Bientôt Livrées */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: 0.12 }}
                whileHover={{ y: -3 }}
                onClick={() => {
                  if (onOpenRentalManagement) onOpenRentalManagement();
                }}
                className="group relative bg-[var(--color-surface)] border border-[var(--color-border)]/80 rounded-sm overflow-hidden shadow-xs hover:shadow-lg hover:border-[var(--color-primary)]/50 transition-all duration-300 cursor-pointer grid grid-cols-1 sm:grid-cols-12 items-stretch"
              >
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.65, delay: 0.22, ease: 'easeOut' }}
                  style={{ transformOrigin: 'left' }}
                  className="absolute top-0 left-0 right-0 h-[2px] bg-[var(--color-primary)] z-20"
                />

                <div className="sm:col-span-5 relative min-h-[190px] sm:min-h-full overflow-hidden">
                  <Image
                    src="/images/horizon_villa_interior.jpg"
                    alt={
                      isFR
                        ? 'Promoteurs et villas bientôt livrées'
                        : 'Developers & upcoming villa handovers'
                    }
                    fill
                    referrerPolicy="no-referrer"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    sizes="(max-width: 640px) 100vw, 22vw"
                  />
                </div>

                <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-4 bg-[var(--color-surface)]">
                  <div>
                    <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-semibold text-[var(--color-primary)] mb-2">
                      <Key size={13} strokeWidth={1.7} />
                      <span>
                        {isFR
                          ? 'PROMOTEURS & LIVRAISON'
                          : 'DEVELOPERS & HANDOVER'}
                      </span>
                    </div>
                    <h4 className="font-caudex text-xl font-normal text-[var(--color-heading)] mb-2 leading-snug">
                      {isFR
                        ? 'Villas bientôt livrées'
                        : 'Upcoming villa handovers'}
                    </h4>
                    <p className="text-xs sm:text-sm text-[var(--color-text-muted)] font-light leading-relaxed">
                      {isFR
                        ? 'Nous préparons la mise en location dès la livraison : ameublement, photographies professionnelles, mise en ligne multi-plateformes et premières réservations.'
                        : 'We prepare your property for rental from handover day: bespoke furnishing, editorial photography, multi-platform launch, and initial bookings.'}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[var(--color-primary)] pt-1">
                    <span>{isFR ? 'Préparer mon lancement' : 'Prepare my launch'}</span>
                    <ArrowRight
                      size={14}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* ========================================================= */}
          {/* INTEGRATED LIVE PORTFOLIO: BIENS ACTUELLEMENT GÉRÉS       */}
          {/* ========================================================= */}
          <div className="mt-20 pt-14 border-t border-[var(--color-border)]">
            {/* Unified Split Header + Inline Filter Tabs */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-10 border-b border-[var(--color-border)]/70">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.25em] font-semibold text-[var(--color-primary)] mb-2.5">
                  <span className="w-5 h-[1px] bg-[var(--color-primary)]/60" />
                  <span>{isFR ? 'BIENS ACTUELLEMENT GÉRÉS' : 'LIVE MANAGED ASSETS'}</span>
                </div>
                <h3 className="font-caudex text-2xl sm:text-3xl md:text-4xl font-normal text-[var(--color-heading)] tracking-tight">
                  {isFR ? 'Collection sous Gestion Exclusive' : 'Exclusive Rental Portfolio'}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[var(--color-text-muted)] font-light leading-relaxed">
                  {isFR
                    ? 'Propriétés actuellement pilotées par Cali Signature : disponibilité en temps réel, réservation directe et standards hôteliers.'
                    : 'Properties currently managed by Cali Signature with live availability, direct booking, and hotel-grade hospitality.'}
                </p>
              </div>

              {/* Segmented Interactive Filter Bar */}
              <div className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-sm shadow-2xs self-start lg:self-end">
                <button
                  type="button"
                  onClick={() => setActiveTab('all')}
                  className={`px-4 py-2 text-xs uppercase tracking-widest font-medium rounded-xs transition-all duration-300 cursor-pointer whitespace-nowrap ${
                    activeTab === 'all'
                      ? 'bg-[var(--color-primary)] text-white shadow-xs'
                      : 'text-[var(--color-text-muted)] hover:text-[var(--color-heading)]'
                  }`}
                >
                  {isFR ? `Tous (${counts.all})` : `All (${counts.all})`}
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('appartement')}
                  className={`px-4 py-2 text-xs uppercase tracking-widest font-medium rounded-xs transition-all duration-300 flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                    activeTab === 'appartement'
                      ? 'bg-[var(--color-primary)] text-white shadow-xs'
                      : 'text-[var(--color-text-muted)] hover:text-[var(--color-heading)]'
                  }`}
                >
                  <Building size={13} />
                  <span>{isFR ? `Appartements (${counts.appartement})` : `Apartments (${counts.appartement})`}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('riad')}
                  className={`px-4 py-2 text-xs uppercase tracking-widest font-medium rounded-xs transition-all duration-300 flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                    activeTab === 'riad'
                      ? 'bg-[var(--color-primary)] text-white shadow-xs'
                      : 'text-[var(--color-text-muted)] hover:text-[var(--color-heading)]'
                  }`}
                >
                  <Home size={13} />
                  <span>{isFR ? `Riad (${counts.riad})` : `Riad (${counts.riad})`}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('villa')}
                  className={`px-4 py-2 text-xs uppercase tracking-widest font-medium rounded-xs transition-all duration-300 flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                    activeTab === 'villa'
                      ? 'bg-[var(--color-primary)] text-white shadow-xs'
                      : 'text-[var(--color-text-muted)] hover:text-[var(--color-heading)]'
                  }`}
                >
                  <Sparkles size={13} />
                  <span>{isFR ? `Villas (${counts.villa})` : `Villas (${counts.villa})`}</span>
                </button>
              </div>
            </div>

            {/* Property Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <AnimatePresence mode="popLayout">
                {filteredPortfolio.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-sm overflow-hidden shadow-sm hover:shadow-xl group hover:border-[var(--color-primary)]/60 transition-all duration-500 flex flex-col justify-between"
                  >
                <div>
                  {/* Photo Banner with Interactive Carousel & Lightbox */}
                  {(() => {
                    const currentIdx = cardPhotoIndexes[item.id] || 0;
                    const currentImg = item.gallery[currentIdx] || item.image;
                    return (
                      <>
                        <div
                          className="relative aspect-[16/10] overflow-hidden cursor-pointer"
                          onClick={() =>
                            setActiveLightbox({
                              images: item.gallery,
                              title: isFR ? item.title : item.titleEn,
                              index: currentIdx,
                              viewMode: 'slideshow',
                              airbnbUrl: item.airbnbUrl,
                            })
                          }
                        >
                          <img
                            src={currentImg}
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter saturate-[102%]"
                            referrerPolicy="no-referrer"
                          />

                          {/* Gradient Overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity pointer-events-none" />

                          {/* Category & Status Badges */}
                          <div className="absolute top-4 left-4 flex flex-col gap-1.5 items-start pointer-events-none z-10">
                            <span className="px-3 py-1 bg-black/70 backdrop-blur-md text-[10px] uppercase tracking-widest text-[#dfc282] font-semibold border border-[#dfc282]/40 rounded-xs">
                              {isFR ? item.categoryLabel : item.categoryLabelEn}
                            </span>
                            <span className="px-2.5 py-0.5 bg-emerald-950/80 backdrop-blur-md text-[9px] uppercase tracking-wider text-emerald-300 font-medium border border-emerald-500/40 rounded-xs flex items-center gap-1">
                              <CheckCircle2 size={10} />
                              <span>{isFR ? 'Sous Gestion' : 'Managed'}</span>
                            </span>
                          </div>

                          {/* Airbnb Badge top right */}
                          <div className="absolute top-4 right-4 flex flex-col items-end gap-1 z-10">
                            <a
                              href={item.airbnbUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="px-2.5 py-1 bg-[#FF5A5F] hover:bg-[#E0484D] text-white text-[10px] font-semibold tracking-wider rounded-xs flex items-center gap-1 shadow-md border border-white/20 transition-all hover:scale-105"
                              title={isFR ? 'Voir l’annonce officielle sur Airbnb' : 'View official listing on Airbnb'}
                            >
                              <Sparkles size={11} className="text-white shrink-0" />
                              <span>Airbnb</span>
                            </a>
                            <span className="px-2 py-0.5 bg-black/80 backdrop-blur-md text-[9px] font-semibold text-amber-300 border border-amber-500/30 rounded-xs">
                              {item.rating}
                            </span>
                          </div>

                          {/* Inline Card Prev/Next Buttons */}
                          {item.gallery.length > 1 && (
                            <>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setCardPhotoIndexes((prev) => ({
                                    ...prev,
                                    [item.id]: (currentIdx - 1 + item.gallery.length) % item.gallery.length,
                                  }));
                                }}
                                className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity border border-white/20 shadow-md z-10"
                                aria-label="Photo précédente"
                              >
                                <ChevronLeft size={16} />
                              </button>

                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setCardPhotoIndexes((prev) => ({
                                    ...prev,
                                    [item.id]: (currentIdx + 1) % item.gallery.length,
                                  }));
                                }}
                                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity border border-white/20 shadow-md z-10"
                                aria-label="Photo suivante"
                              >
                                <ChevronRight size={16} />
                              </button>
                            </>
                          )}

                          {/* Lightbox Trigger Badge */}
                          <div
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveLightbox({
                                images: item.gallery,
                                title: isFR ? item.title : item.titleEn,
                                index: currentIdx,
                                viewMode: 'slideshow',
                                airbnbUrl: item.airbnbUrl,
                              });
                            }}
                            className="absolute bottom-3 right-3 px-2.5 py-1 bg-black/80 hover:bg-[var(--color-primary)] hover:text-white backdrop-blur-md text-[10px] text-stone-200 rounded-xs flex items-center gap-1.5 transition-colors cursor-pointer z-10 border border-white/10"
                          >
                            <Camera size={12} />
                            <span>{currentIdx + 1} / {item.gallery.length} photos</span>
                          </div>

                          {/* Rate Banner */}
                          <div className="absolute bottom-3 left-3 text-white pointer-events-none z-10">
                            <p className="text-xs font-serif-luxury text-stone-200 font-medium">
                              {item.nightlyRate}
                            </p>
                          </div>
                        </div>

                        {/* 4-Thumbnail Preview Strip */}
                        {item.gallery.length > 1 && (
                          <div className="grid grid-cols-4 gap-1 p-2 bg-stone-900/60 border-b border-[var(--color-border)]">
                            {item.gallery.slice(0, 4).map((thumb, tIdx) => (
                              <button
                                key={tIdx}
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setCardPhotoIndexes((prev) => ({ ...prev, [item.id]: tIdx }));
                                }}
                                className={`relative aspect-[16/10] overflow-hidden rounded-xs border transition-all ${
                                  currentIdx === tIdx
                                    ? 'border-[var(--color-primary)] ring-1 ring-[var(--color-primary)] scale-[1.02]'
                                    : 'border-transparent opacity-70 hover:opacity-100'
                                }`}
                                title={isFR ? `Afficher la photo ${tIdx + 1}` : `View photo ${tIdx + 1}`}
                              >
                                <img
                                  src={thumb}
                                  alt={`${item.title} miniature ${tIdx + 1}`}
                                  className="w-full h-full object-cover"
                                  referrerPolicy="no-referrer"
                                />
                                {tIdx === 3 && item.gallery.length > 4 && (
                                  <div
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setActiveLightbox({
                                        images: item.gallery,
                                        title: isFR ? item.title : item.titleEn,
                                        index: 0,
                                        viewMode: 'grid',
                                        airbnbUrl: item.airbnbUrl,
                                      });
                                    }}
                                    className="absolute inset-0 bg-black/75 hover:bg-black/60 flex items-center justify-center text-[10px] text-white font-semibold cursor-pointer"
                                  >
                                    +{item.gallery.length - 4}
                                  </div>
                                )}
                              </button>
                            ))}
                          </div>
                        )}
                      </>
                    );
                  })()}

                  {/* Body Content */}
                  <div className="p-6">
                    <p className="text-[10px] uppercase tracking-widest text-[var(--color-primary)] font-semibold mb-1">
                      {item.location}
                    </p>

                    <h3 className="font-serif-luxury text-xl font-normal text-[var(--color-heading)] group-hover:text-[var(--color-primary)] transition-colors">
                      {isFR ? item.title : item.titleEn}
                    </h3>

                    <p className="text-xs text-[var(--color-text-muted)] font-light mt-2.5 line-clamp-3 leading-relaxed">
                      {isFR ? item.description : item.descriptionEn}
                    </p>

                    {/* Key Specs Bar */}
                    <div className="grid grid-cols-3 gap-2 py-3.5 my-4 border-y border-[var(--color-border)] text-[11px] text-[var(--color-text)]">
                      <div className="flex items-center gap-1.5">
                        <BedDouble size={14} className="text-[var(--color-primary)] shrink-0" />
                        <span>{item.bedrooms} {isFR ? 'Suites' : 'Bedrooms'}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Users size={14} className="text-[var(--color-primary)] shrink-0" />
                        <span>{isFR ? item.capacity : item.capacityEn}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Key size={14} className="text-[var(--color-primary)] shrink-0" />
                        <span>
                          {item.landSurface
                            ? `${item.surface} m² / ${item.landSurface.toLocaleString('fr-FR')} m²`
                            : `${item.surface} m²`}
                        </span>
                      </div>
                    </div>

                    {/* Management Features List */}
                    <div className="space-y-1.5">
                      <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold">
                        {isFR ? 'Inclus dans la Gestion' : 'Included Services'}
                      </p>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-[var(--color-text)] font-light">
                        {(isFR ? item.features : item.featuresEn).map((feat, idx) => (
                          <React.Fragment key={idx}>
                            {idx > 0 && (
                              <span aria-hidden="true" className="text-[var(--color-primary)]/60">
                                ·
                              </span>
                            )}
                            <span className="inline-flex items-center gap-1">
                              <ShieldCheck size={11} className="text-[var(--color-primary)] shrink-0" />
                              <span>{feat}</span>
                            </span>
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="p-6 pt-0 border-t border-[var(--color-border)]/50 mt-4 flex flex-col gap-2.5">
                  {/* Primary Direct Booking Button -> https://direct-book.com/ */}
                  <a
                    href="https://direct-book.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 bg-gradient-to-r from-[#d4af37] via-[#c5a059] to-[#b8860b] hover:from-[#e5c158] hover:to-[#c5a059] text-black font-semibold text-xs uppercase tracking-widest rounded-xs shadow-md transition-all flex items-center justify-center gap-2 text-center group"
                  >
                    <CalendarCheck size={15} className="text-black shrink-0" />
                    <span>{isFR ? 'Réserver en Direct' : 'Book Directly'}</span>
                    <ArrowUpRight size={14} className="text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
                  </a>

                  {/* Secondary Airbnb Background Dates & Prices Checker */}
                  <button
                    type="button"
                    onClick={() => setActiveAvailabilityProperty(item)}
                    className="w-full py-2.5 px-3 bg-[#FF5A5F]/10 hover:bg-[#FF5A5F] text-[#FF5A5F] hover:text-white border border-[#FF5A5F]/40 text-[10px] uppercase tracking-wider font-semibold rounded-xs transition-all flex items-center justify-center gap-1.5 text-center"
                  >
                    <Calendar size={12} className="shrink-0" />
                    <span>{isFR ? 'Vérifier la disponibilité' : 'Check availability'}</span>
                    <Sparkles size={11} className="shrink-0 text-[#FF5A5F] group-hover:text-white" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Lightbox Photo Modal */}
      <AnimatePresence>
        {activeLightbox && (
          <div className="fixed inset-0 z-50 flex flex-col bg-black/95 backdrop-blur-md">
            {/* Top Navbar */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-white/10 shrink-0 bg-black/50">
              <div className="flex items-center gap-4 min-w-0">
                <div className="min-w-0">
                  <h3 className="font-serif-luxury text-sm sm:text-base md:text-lg text-[#dfc282] font-normal truncate max-w-xs sm:max-w-md">
                    {activeLightbox.title}
                  </h3>
                  <p className="text-[11px] text-stone-400 font-light">
                    {activeLightbox.viewMode === 'slideshow'
                      ? `${activeLightbox.index + 1} / ${activeLightbox.images.length} photos (Airbnb)`
                      : `${activeLightbox.images.length} photos extraites d’Airbnb`}
                  </p>
                </div>

                {/* Mode Switcher */}
                <div className="hidden sm:flex items-center gap-1 bg-white/10 p-1 rounded-xs border border-white/10 text-xs">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveLightbox((prev) => (prev ? { ...prev, viewMode: 'slideshow' } : null))
                    }
                    className={`px-3 py-1 rounded-xs flex items-center gap-1.5 transition-colors ${
                      activeLightbox.viewMode === 'slideshow'
                        ? 'bg-[var(--color-primary)] text-white font-medium'
                        : 'text-stone-300 hover:text-white'
                    }`}
                  >
                    <Camera size={12} />
                    <span>{isFR ? 'Diaporama' : 'Slideshow'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveLightbox((prev) => (prev ? { ...prev, viewMode: 'grid' } : null))
                    }
                    className={`px-3 py-1 rounded-xs flex items-center gap-1.5 transition-colors ${
                      activeLightbox.viewMode === 'grid'
                        ? 'bg-[var(--color-primary)] text-white font-medium'
                        : 'text-stone-300 hover:text-white'
                    }`}
                  >
                    <LayoutGrid size={12} />
                    <span>{isFR ? `Toutes les photos (${activeLightbox.images.length})` : `All Photos (${activeLightbox.images.length})`}</span>
                  </button>
                </div>
              </div>

              {/* Action Links & Close */}
              <div className="flex items-center gap-2 sm:gap-3">
                <a
                  href="https://direct-book.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-[#d4af37] via-[#c5a059] to-[#b8860b] text-black text-xs font-semibold uppercase tracking-wider rounded-xs shadow"
                >
                  <CalendarCheck size={13} />
                  <span>{isFR ? 'Réserver en Direct' : 'Direct Booking'}</span>
                </a>

                {activeLightbox.airbnbUrl && (
                  <a
                    href={activeLightbox.airbnbUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FF5A5F] hover:bg-[#E0484D] text-white text-xs font-semibold rounded-xs shadow transition-colors"
                    title={isFR ? 'Voir l’annonce officielle sur Airbnb' : 'View on Airbnb'}
                  >
                    <Sparkles size={12} />
                    <span>Airbnb</span>
                    <ExternalLink size={11} />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => setActiveLightbox(null)}
                  className="p-2 text-stone-300 hover:text-white hover:bg-white/10 rounded-full transition-colors"
                  aria-label="Fermer la galerie"
                >
                  <X size={24} />
                </button>
              </div>
            </div>

            {/* Main Content Area */}
            {activeLightbox.viewMode === 'slideshow' ? (
              <div className="flex-1 flex flex-col justify-between overflow-hidden p-3 sm:p-5">
                {/* Main Photo Center Container */}
                <div className="relative flex-1 flex items-center justify-center max-w-6xl w-full mx-auto overflow-hidden">
                  <img
                    src={activeLightbox.images[activeLightbox.index]}
                    alt={`${activeLightbox.title} - Photo ${activeLightbox.index + 1}`}
                    className="max-w-full max-h-[64vh] sm:max-h-[68vh] object-contain rounded-xs shadow-2xl transition-all duration-300 select-none"
                    referrerPolicy="no-referrer"
                  />

                  {/* Left Nav Arrow */}
                  <button
                    type="button"
                    onClick={() => handlePrevPhoto()}
                    className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 bg-black/70 hover:bg-[var(--color-primary)] text-white rounded-full transition-all border border-white/20 shadow-xl"
                    aria-label="Photo précédente"
                  >
                    <ChevronLeft size={22} />
                  </button>

                  {/* Right Nav Arrow */}
                  <button
                    type="button"
                    onClick={() => handleNextPhoto()}
                    className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 bg-black/70 hover:bg-[var(--color-primary)] text-white rounded-full transition-all border border-white/20 shadow-xl"
                    aria-label="Photo suivante"
                  >
                    <ChevronRight size={22} />
                  </button>
                </div>

                {/* Bottom Filmstrip Thumbnails */}
                <div className="mt-2 pt-2 border-t border-white/10">
                  <div className="flex items-center justify-between mb-2 px-2 text-xs text-stone-400">
                    <span className="flex items-center gap-1.5">
                      <Camera size={13} className="text-[#dfc282]" />
                      <span>
                        Photo {activeLightbox.index + 1} / {activeLightbox.images.length}
                      </span>
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        setActiveLightbox((prev) => (prev ? { ...prev, viewMode: 'grid' } : null))
                      }
                      className="text-stone-300 hover:text-[#dfc282] flex items-center gap-1 text-[11px] underline"
                    >
                      <Grid size={12} />
                      <span>{isFR ? 'Afficher toutes les photos en grille' : 'Show all photos in grid'}</span>
                    </button>
                  </div>

                  <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-stone-700 max-w-6xl mx-auto px-2">
                    {activeLightbox.images.map((imgUrl, thumbIdx) => (
                      <button
                        key={thumbIdx}
                        type="button"
                        onClick={() =>
                          setActiveLightbox((prev) =>
                            prev ? { ...prev, index: thumbIdx } : null
                          )
                        }
                        className={`relative shrink-0 w-20 h-14 sm:w-24 sm:h-16 rounded-xs overflow-hidden border transition-all ${
                          activeLightbox.index === thumbIdx
                            ? 'border-[#dfc282] ring-2 ring-[#dfc282] scale-105 opacity-100'
                            : 'border-white/20 opacity-50 hover:opacity-90'
                        }`}
                      >
                        <img
                          src={imgUrl}
                          alt={`Miniature ${thumbIdx + 1}`}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <span className="absolute bottom-0.5 right-1 text-[9px] bg-black/70 px-1 rounded-xs text-white">
                          {thumbIdx + 1}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              /* Grid Mode: Airbnb-Style Photo Wall */
              <div className="flex-1 overflow-y-auto p-4 sm:p-6 max-w-6xl w-full mx-auto">
                <div className="mb-4 flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-stone-200">
                    {isFR
                      ? `Toutes les photos (${activeLightbox.images.length}) issues de l’annonce Airbnb`
                      : `All ${activeLightbox.images.length} photos from the Airbnb listing`}
                  </h4>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveLightbox((prev) => (prev ? { ...prev, viewMode: 'slideshow' } : null))
                    }
                    className="px-3 py-1.5 bg-[var(--color-primary)] text-white text-xs font-semibold rounded-xs shadow"
                  >
                    {isFR ? 'Revenir au diaporama' : 'Back to Slideshow'}
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 pb-12">
                  {activeLightbox.images.map((imgUrl, gIdx) => (
                    <div
                      key={gIdx}
                      onClick={() =>
                        setActiveLightbox((prev) =>
                          prev ? { ...prev, index: gIdx, viewMode: 'slideshow' } : null
                        )
                      }
                      className="group relative aspect-[4/3] rounded-xs overflow-hidden cursor-pointer border border-white/10 hover:border-[#dfc282] transition-all hover:scale-[1.02] shadow-lg"
                    >
                      <img
                        src={imgUrl}
                        alt={`${activeLightbox.title} - photo ${gIdx + 1}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-black/30 group-hover:bg-transparent transition-colors" />
                      <div className="absolute top-2 left-2 px-2 py-0.5 bg-black/75 backdrop-blur-md text-[10px] text-white rounded-xs border border-white/10 font-mono">
                        #{gIdx + 1}
                      </div>
                      <div className="absolute bottom-2 right-2 p-1.5 bg-black/75 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity">
                        <Maximize2 size={12} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </AnimatePresence>

      {/* Background Airbnb Availability Check Modal */}
      <AnimatePresence>
        {activeAvailabilityProperty && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto">
            <div className="relative w-full max-w-lg my-auto animate-in fade-in zoom-in-95 duration-200">
              <button
                type="button"
                onClick={() => setActiveAvailabilityProperty(null)}
                className="absolute top-4 right-4 text-stone-400 hover:text-stone-900 transition-colors p-1.5 z-20 bg-stone-100 rounded-full shadow-md"
                aria-label="Fermer"
              >
                <X size={18} />
              </button>

              <AirbnbAvailabilityWidget
                language={language}
                nightlyRate={parseInt(activeAvailabilityProperty.nightlyRate.replace(/[^0-9]/g, ''), 10) || 350}
                propertyTitle={isFR ? activeAvailabilityProperty.title : activeAvailabilityProperty.titleEn}
                airbnbUrl={activeAvailabilityProperty.airbnbUrl}
              />
            </div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
