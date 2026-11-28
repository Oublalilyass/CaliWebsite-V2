import type { Metadata } from 'next';
import EvenementView from '@/components/EvenementView';

export const metadata: Metadata = {
  title: 'Événementiel & Privatisation de Domaines à Marrakech | Cali Signature',
  description:
    'Mariages, séminaires, retraites yoga et célébrations privées : louez des lieux et villas d’exception à Marrakech et ses environs avec la Maison CALI.',
  keywords: [
    'mariage villa Marrakech',
    'privatisation domaine Marrakech',
    'séminaire d’entreprise Marrakech',
    'retraite yoga Maroc',
    'location villa événement Marrakech',
    'Cali Signature Events',
  ],
  alternates: {
    canonical: 'https://calisignature.com/evenement',
  },
  openGraph: {
    title: 'Événementiel & Privatisation de Domaines à Marrakech | Cali Signature',
    description:
    'Des lieux d’exception pour vos plus beaux moments : mariages, séminaires et retraites à Marrakech.',
    url: 'https://calisignature.com/evenement',
    type: 'website',
    locale: 'fr_FR',
    siteName: 'Cali Signature Real Estate',
    images: [
      {
        url: '/images/hero_mansion_yt.jpg',
        width: 1200,
        height: 630,
        alt: 'Événementiel et Privatisation de Domaines de Prestige à Marrakech',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Événementiel & Privatisation de Domaines à Marrakech | Cali Signature',
    description:
      'Mariages, séminaires et retraites dans des villas d’exception à Marrakech.',
    images: ['/images/hero_mansion_yt.jpg'],
  },
  other: {
    'geo.region': 'MA',
    'geo.placename': 'Marrakech, Maroc',
  },
};

export default function EvenementPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Événementiel & Privatisation de Domaines — Cali Signature',
    serviceType: 'Luxury Event Venue Rental & Private Buyout',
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
      'Privatisation de villas et riads d’exception à Marrakech pour mariages, séminaires, retraites yoga et célébrations privées.',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <EvenementView />
    </>
  );
}
