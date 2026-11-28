import type { Metadata } from 'next';
import VendreView from '@/components/VendreView';

export const metadata: Metadata = {
  title: 'Vendre un Bien de Prestige à Marrakech | Cali Signature',
  description:
    'Estimation, mise en valeur et mandat exclusif pour votre villa, riad ou appartement à Marrakech. Vendez au juste prix en toute discrétion avec la Maison CALI.',
  keywords: [
    'vendre villa Marrakech',
    'estimation riad Marrakech',
    'mandat exclusif immobilier luxe',
    'vendre appartement Guéliz',
    'Cali Signature Vendre',
  ],
  alternates: {
    canonical: 'https://calisignature.com/vendre',
  },
  openGraph: {
    title: 'Vendre un Bien de Prestige à Marrakech | Cali Signature',
    description:
      'Estimation professionnelle et mandat exclusif pour votre propriété à Marrakech.',
    url: 'https://calisignature.com/vendre',
    type: 'website',
    locale: 'fr_FR',
    siteName: 'Cali Signature Real Estate',
    images: [
      {
        url: '/images/marrakech_villa_pool.jpg',
        width: 1200,
        height: 630,
        alt: 'Vendre un Bien de Prestige à Marrakech | Cali Signature',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vendre un Bien de Prestige à Marrakech | Cali Signature',
    description:
      'Estimation et mandat exclusif pour votre villa ou riad à Marrakech.',
    images: ['/images/marrakech_villa_pool.jpg'],
  },
  other: {
    'geo.region': 'MA',
    'geo.placename': 'Marrakech, Maroc',
  },
};

export default function VendrePage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Estimation & Mandat Exclusif (Vendre) — Cali Signature',
    serviceType: 'Luxury Real Estate Selling & Valuation',
    provider: {
      '@type': 'RealEstateAgent',
      name: 'Cali Signature Real Estate',
      url: 'https://calisignature.com',
      areaServed: ['Marrakech', 'Essaouira', 'Morocco'],
    },
    areaServed: {
      '@type': 'City',
      name: 'Marrakech',
    },
    description:
      'Service d’estimation et de commercialisation haut de gamme pour villas, riads et appartements à Marrakech.',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <VendreView />
    </>
  );
}
