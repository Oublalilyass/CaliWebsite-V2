import type { Metadata } from 'next';
import InvestirView from '@/components/InvestirView';

export const metadata: Metadata = {
  title: 'Investir au Maroc — Rendement & Accès Patrimoine | Cali Signature',
  description:
    'Opportunités d’investissement locatif à Marrakech et Essaouira : rendements nets vérifiés, fiscalité avantageuse et gestion clé en main pour résidents et MRE.',
  keywords: [
    'investir immobilier Marrakech',
    'rentabilité locative Marrakech',
    'investir Essaouira',
    'MRE investir immobilier Maroc',
    'fiscalité immobilière Maroc investissement',
    'Cali Signature Investir',
  ],
  alternates: {
    canonical: 'https://calisignature.com/investir',
  },
  openGraph: {
    title: 'Investir au Maroc — Rendement & Accès Patrimoine | Cali Signature',
    description:
      'Un actif immobilier d’exception, rigoureusement sélectionné et géré par la Maison CALI. Simulation et conseil patrimonial.',
    url: 'https://calisignature.com/investir',
    type: 'website',
    locale: 'fr_FR',
    siteName: 'Cali Signature Real Estate',
    images: [
      {
        url: '/images/kasbah_palace_pool.jpg',
        width: 1200,
        height: 630,
        alt: 'Investir au Maroc avec discernement — Cali Signature',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Investir au Maroc — Rendement & Accès Patrimoine | Cali Signature',
    description:
      'Opportunités d’investissement locatif à fort rendement et conseil patrimonial à Marrakech.',
    images: ['/images/kasbah_palace_pool.jpg'],
  },
  other: {
    'geo.region': 'MA',
    'geo.placename': 'Marrakech, Essaouira, Maroc',
  },
};

export default function InvestirPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Investir au Maroc avec discernement — Cali Signature',
    serviceType: 'Luxury Real Estate Investment Advisory & Portfolio Management',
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
      'Conseil en investissement immobilier de prestige, sélection d’actifs à haut rendement locatif et accompagnement patrimonial au Maroc.',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <InvestirView />
    </>
  );
}
