import type { Metadata } from 'next';
import OffMarketView from '@/components/OffMarketView';

export const metadata: Metadata = {
  title: 'Collection Privée (Off-Market) — Biens d’Exception | Cali Signature',
  description:
    'Propriétés confidentielles et riads historiques à Marrakech réservés à une clientèle qualifiée. Demandez l’accès à notre Collection Privée en toute discrétion.',
  keywords: [
    'immobilier off market Marrakech',
    'collection privée Marrakech',
    'riad historique confidentiel',
    'villa de domaine Marrakech',
    'Cali Signature Off Market',
  ],
  alternates: {
    canonical: 'https://calisignature.com/off-market',
  },
  openGraph: {
    title: 'Collection Privée (Off-Market) — Biens d’Exception | Cali Signature',
    description:
      'Des biens qui ne s’affichent pas : riads historiques et villas de domaine en toute confidentialité.',
    url: 'https://calisignature.com/off-market',
    type: 'website',
    locale: 'fr_FR',
    siteName: 'Cali Signature Real Estate',
    images: [
      {
        url: '/images/marrakech_kasbah_interior.jpg',
        width: 1200,
        height: 630,
        alt: 'Collection Privée Off-Market — Cali Signature Marrakech',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Collection Privée (Off-Market) — Biens d’Exception | Cali Signature',
    description:
      'Propriétés confidentielles et riads historiques réservés à une clientèle qualifiée.',
    images: ['/images/marrakech_kasbah_interior.jpg'],
  },
  other: {
    'geo.region': 'MA',
    'geo.placename': 'Marrakech, Maroc',
  },
};

export default function OffMarketPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Collection Privée (Off-Market) — Cali Signature',
    serviceType: 'Private Confidential Real Estate Portfolio',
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
      'Propriétés confidentielles, riads historiques et villas de domaine à Marrakech accessibles uniquement sur demande qualifiée.',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <OffMarketView />
    </>
  );
}
