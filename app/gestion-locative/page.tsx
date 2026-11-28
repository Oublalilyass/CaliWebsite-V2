import type { Metadata } from 'next';
import GestionLocativeView from '@/components/GestionLocativeView';

export const metadata: Metadata = {
  title: 'Gestion Locative & Conciergerie à Marrakech | Cali Signature',
  description:
    'Villas, riads et appartements à Marrakech : gestion d’actifs complète, tarification dynamique, 41 points de contrôle, conciergerie VIP et étude de rentabilité offerte.',
  keywords: [
    'gestion locative Marrakech',
    'conciergerie luxe Marrakech',
    'gestion villa Airbnb Marrakech',
    'gestion riad Marrakech',
    'Cali Signature Property Management',
  ],
  alternates: {
    canonical: 'https://calisignature.com/gestion-locative',
  },
  openGraph: {
    title: 'Gestion Locative & Conciergerie à Marrakech | Cali Signature',
    description:
      'Votre propriété louée, entretenue et valorisée à Marrakech. Demandez votre étude de rentabilité offerte.',
    url: 'https://calisignature.com/gestion-locative',
    type: 'website',
    locale: 'fr_FR',
    siteName: 'Cali Signature Real Estate',
    images: [
      {
        url: '/images/marrakech_villa_pool.jpg',
        width: 1200,
        height: 630,
        alt: 'Gestion Locative et Conciergerie de Prestige à Marrakech',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gestion Locative & Conciergerie à Marrakech | Cali Signature',
    description:
      'Villas, riads et appartements à Marrakech : gestion locative complète et conciergerie privée.',
    images: ['/images/marrakech_villa_pool.jpg'],
  },
  other: {
    'geo.region': 'MA',
    'geo.placename': 'Marrakech, Maroc',
  },
};

export default function GestionLocativePage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Gestion Locative & Conciergerie de Prestige — Cali Signature',
    serviceType: 'Luxury Property Management & Concierge',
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
      'Gestion locative intégrale pour appartements, riads et villas à Marrakech : annonces bilingues, tarification dynamique, contrôle 41 points, entretien et conciergerie VIP.',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <GestionLocativeView />
    </>
  );
}
