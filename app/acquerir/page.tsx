import type { Metadata } from 'next';
import AcquerirView from '@/components/AcquerirView';

export const metadata: Metadata = {
  title: 'Acquérir — Mandat de Recherche Patrimoniale | Cali Signature',
  description:
    'Mandat de recherche sur-mesure, sourcing confidentiel et négociation de biens d’exception à Marrakech et Essaouira avec la Maison CALI.',
  keywords: [
    'mandat de recherche immobilière Marrakech',
    'acheter villa Marrakech',
    'chasseur de biens luxe Marrakech',
    'Cali Signature Acquérir',
  ],
  alternates: {
    canonical: 'https://calisignature.com/acquerir',
  },
  openGraph: {
    title: 'Acquérir — Mandat de Recherche Patrimoniale | Cali Signature',
    description:
      'Notre méthode d’acquisition sur-mesure et notre sélection de propriétés de prestige à Marrakech et Essaouira.',
    url: 'https://calisignature.com/acquerir',
    type: 'website',
    locale: 'fr_FR',
    siteName: 'Cali Signature Real Estate',
    images: [
      {
        url: '/images/marrakech_villa_pool.jpg',
        width: 1200,
        height: 630,
        alt: 'Acquérir — Mandat de Recherche Patrimoniale | Cali Signature',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Acquérir — Mandat de Recherche Patrimoniale | Cali Signature',
    description:
      'Mandat de recherche sur-mesure et biens de prestige à Marrakech.',
    images: ['/images/marrakech_villa_pool.jpg'],
  },
  other: {
    'geo.region': 'MA',
    'geo.placename': 'Marrakech, Maroc',
  },
};

export default function AcquerirPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Mandat de Recherche Patrimoniale (Acquérir) — Cali Signature',
    serviceType: 'Luxury Real Estate Acquisition & Buyer Advisory',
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
      'Service de recherche immobilière sur-mesure, audit technique, juridique et négociation pour acquéreurs exigeants au Maroc.',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <AcquerirView />
    </>
  );
}
