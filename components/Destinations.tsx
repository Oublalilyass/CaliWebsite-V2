'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Language, translations } from '@/lib/translations';
import { City } from '@/types/property';
import { PROPERTIES_DATA } from '@/lib/data/properties';

interface DestinationsProps {
  language: Language;
  onSelectCity: (city: City) => void;
}

export default function Destinations({ language, onSelectCity }: DestinationsProps) {
  const t = translations[language].destinations;

  const destinationsList: {
    city: City;
    title: string;
    lead: string;
    body: string;
    images: {
      src: string;
      alt: string;
      classes: string;
      arch?: boolean;
    }[];
  }[] = [
    // 1. Marrakech (Text on Left, Photos on Right)
    {
      city: 'Marrakech',
      title: 'MARRAKECH',
      lead:
        language === 'FR'
          ? 'La magie impériale et les palais de légende.'
          : 'Imperial enchantment and legendary palace sanctuaries.',
      body:
        language === 'FR'
          ? 'Domaines séculaires dans la Palmeraie, parcs clos d’oliviers centenaires et demeures de haute facture protégées des regards indiscrets.'
          : 'Century-old estates in the Palmeraie, private walled parks with ancient olive groves, and trophy residences secluded from all sight.',
      images: [
        {
          src: '/images/marrakech_kasbah_facade.jpg',
          alt: 'Palais Kasbah traditionnel Palmeraie Marrakech',
          classes:
            'w-[48%] h-[50%] top-0 left-0 z-10 shadow-lg rounded-t-[32px] sm:rounded-t-[40px]',
          arch: true,
        },
        {
          src: '/images/marrakech_villa_pool.jpg',
          alt: 'Villa contemporaine avec piscine mosaïque Marrakech',
          classes:
            'w-[44%] h-[68%] top-0 right-0 z-0 shadow-md rounded-t-[28px] sm:rounded-t-[36px]',
          arch: true,
        },
        {
          src: '/images/marrakech_kasbah_interior.jpg',
          alt: 'Arcades mauresques et terrasse privée',
          classes:
            'w-[46%] h-[40%] top-[26%] left-[26%] z-20 shadow-2xl rounded-sm border-2 border-white/80',
          arch: false,
        },
        {
          src: '/images/marrakech_modern_garden.jpg',
          alt: 'Villa cubique et jardin méditerranéen',
          classes:
            'w-[44%] h-[46%] bottom-0 left-[4%] z-10 shadow-lg rounded-t-[24px]',
          arch: true,
        },
        {
          src: '/images/villas_collection_privee.jpg',
          alt: 'Salon de maître et bibliothèque d’art Marrakech',
          classes:
            'w-[34%] h-[48%] bottom-0 right-[2%] z-15 shadow-md rounded-sm',
          arch: false,
        },
      ],
    },
    // 2. Essaouira (Photos on Left, Text on Right)
    {
      city: 'Essaouira',
      title: 'ESSAOUIRA',
      lead:
        language === 'FR'
          ? 'La brise atlantique, la forêt de thuyas et l’art de vivre côtier.'
          : 'Atlantic ocean breeze, thuya forest retreats, and coastal serenity.',
      body:
        language === 'FR'
          ? 'Villas d’architecte de plain-pied nichées au cœur d’une forêt endémique, domaines paysagers à quelques minutes des plages sauvages et de la médina blanche classée par l’UNESCO.'
          : 'Single-level architect villas secluded within endemic forests, private landscaped estates moments away from wild Atlantic beaches and the UNESCO-listed medina.',
      images: [
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-22_at_6.27.05_PM__8__cc22761a.jpeg',
          alt: 'Villa contemporaine avec piscine privée Les Portes de la Forêt Essaouira',
          classes:
            'w-[48%] h-[50%] top-0 left-0 z-10 shadow-lg rounded-t-[32px] sm:rounded-t-[40px]',
          arch: true,
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-22_at_6.27.05_PM__9__4d027812.jpeg',
          alt: 'Salon chaleureux avec suspensions tressées et plafond traditionnel',
          classes:
            'w-[44%] h-[68%] top-0 right-0 z-0 shadow-md rounded-t-[28px] sm:rounded-t-[36px]',
          arch: true,
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-22_at_6.27.05_PM__7__9d8453fb.jpeg',
          alt: 'Cuisine moderne en chêne massif et voûte traditionnelle Essaouira',
          classes:
            'w-[46%] h-[40%] top-[26%] left-[26%] z-20 shadow-2xl rounded-sm border-2 border-white/80',
          arch: false,
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-22_at_6.27.05_PM__6__76d37339.jpeg',
          alt: 'Suite parentale baignée de lumière avec tête de lit en bois sculpté',
          classes:
            'w-[44%] h-[46%] bottom-0 left-[4%] z-10 shadow-lg rounded-t-[24px]',
          arch: true,
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-22_at_6.27.05_PM__3__3757240b.jpeg',
          alt: 'Dressing sur mesure en chêne massif et fenêtre cintrée Essaouira',
          classes:
            'w-[34%] h-[48%] bottom-0 right-[2%] z-15 shadow-md rounded-sm',
          arch: false,
        },
      ],
    },
  ];

  const handleDiscover = (city: City) => {
    onSelectCity(city);
    const el = document.getElementById('notre-selection');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="destinations" className="py-24 md:py-36 bg-[var(--color-background)] text-[var(--color-text)] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 md:mb-28">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] font-semibold text-[var(--color-primary)] mb-3">
            <span className="w-6 h-[1px] bg-[var(--color-border)]" />
            <span>{t.kicker}</span>
            <span className="w-6 h-[1px] bg-[var(--color-border)]" />
          </div>
          <h2 className="font-caudex text-3xl sm:text-4xl md:text-5xl font-normal text-[var(--color-heading)] tracking-tight">
            {t.title}
          </h2>
        </div>

        {/* Zigzag Blocks (One Next to Other Alternating) */}
        <div className="space-y-24 md:space-y-36">
          {destinationsList.map((dest, index) => {
            const isReversed = index % 2 === 1; // Alternating layout: Photos on Left, Text on Right
            const count = PROPERTIES_DATA.filter((p) => p.city === dest.city).length;

            return (
              <motion.div
                key={dest.city}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.8 }}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center ${
                  isReversed ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Text Content Column */}
                <div
                  className={`lg:col-span-5 flex flex-col justify-center ${
                    isReversed ? 'lg:order-2 lg:pl-6' : 'lg:order-1 lg:pr-6'
                  }`}
                >
                  {/* Spaced Kicker */}
                  <p className="text-[11px] sm:text-xs uppercase tracking-[0.35em] text-[var(--color-primary)] font-medium mb-2">
                    COLLECTION
                  </p>

                  {/* Grand Serif City Title */}
                  <h3 className="font-caudex text-4xl sm:text-5xl lg:text-6xl font-normal tracking-[0.16em] text-[var(--color-heading)] uppercase">
                    {dest.title}
                  </h3>

                  {/* Elegant Golden Line Under Title (as in sketch) */}
                  <div className="w-24 h-[1.5px] bg-[var(--color-border)] my-5" />

                  {/* Bold Lead Sentence */}
                  <p className="text-sm sm:text-base font-semibold text-[var(--color-heading)] leading-relaxed mb-3">
                    {dest.lead}
                  </p>

                  {/* Editorial Description Paragraph */}
                  <p className="text-xs sm:text-sm font-light text-[var(--color-text-muted)] leading-relaxed mb-8 max-w-md">
                    {dest.body}
                  </p>

                  {/* Outlined DÉCOUVRIR Button (as in sketch) */}
                  <div>
                    <button
                      type="button"
                      onClick={() => handleDiscover(dest.city)}
                      className="px-8 py-3.5 border border-[var(--color-border)] hover:border-[var(--color-button)] hover:bg-[var(--color-button)] text-[var(--color-text)] hover:text-[var(--color-button-text)] rounded-sm text-xs uppercase tracking-[0.28em] font-medium transition-all duration-300 shadow-sm"
                    >
                      {language === 'FR' ? 'DÉCOUVRIR' : 'DISCOVER'}
                    </button>
                    <span className="ml-4 text-[11px] text-[var(--color-text-muted)] font-light tracking-wider">
                      ({count} {language === 'FR' ? 'adresses' : 'properties'})
                    </span>
                  </div>
                </div>

                {/* Picture Collage Column (with Moroccan Touch) */}
                <div
                  className={`lg:col-span-7 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="relative w-full h-[400px] sm:h-[480px] md:h-[520px] select-none">
                    {dest.images.map((img, imgIdx) => (
                      <motion.div
                        key={imgIdx}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: imgIdx * 0.08 }}
                        className={`absolute overflow-hidden ${img.classes} group border border-[#c5a059]/35 bg-stone-200 transition-transform duration-500 hover:scale-[1.02] hover:z-30`}
                      >
                        <img
                          src={img.src}
                          alt={img.alt}
                          className="w-full h-full object-cover object-center"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300" />
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
