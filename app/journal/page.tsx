import type { Metadata } from 'next';
import JournalView from '@/components/JournalView';
import { JOURNAL_ARTICLES } from '@/lib/data/journal';

export const metadata: Metadata = {
  title: 'Le Journal CALI Signature | Immobilier & Art de Vivre au Maroc',
  description:
    'Conseils d’achat à Marrakech, rentabilité locative à Guéliz, immobilier à Essaouira et art de vivre : nos dossiers patrimoniaux par la Maison CALI.',
  keywords: [
    'acheter villa Marrakech',
    'investir immobilier Maroc',
    'location courte durée Guéliz',
    'riad ou villa Marrakech',
    'immobilier Essaouira investisseurs',
    'MRE investir au Maroc',
    'Cali Signature Journal',
  ],
  alternates: {
    canonical: 'https://calisignature.com/journal',
  },
  openGraph: {
    title: 'Le Journal CALI Signature | Immobilier & Art de Vivre au Maroc',
    description:
      'Guides d’achat, analyses de rentabilité à Marrakech et Essaouira, et regards sur l’art de vivre marocain.',
    url: 'https://calisignature.com/journal',
    type: 'website',
    locale: 'fr_FR',
    siteName: 'Cali Signature Real Estate',
    images: [
      {
        url: '/images/marrakech_villa_pool.jpg',
        width: 1200,
        height: 630,
        alt: 'Le Journal CALI Signature — Immobilier de Prestige à Marrakech',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Le Journal CALI Signature | Immobilier & Art de Vivre au Maroc',
    description:
      'Guides d’achat, rentabilité locative à Marrakech et Essaouira, et art de vivre marocain.',
    images: ['/images/marrakech_villa_pool.jpg'],
  },
  other: {
    'geo.region': 'MA',
    'geo.placename': 'Marrakech, Essaouira, Maroc',
  },
};

export default function JournalPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Le Journal CALI Signature',
    description:
      'Conseils d’achat, marché immobilier, rentabilité locative, adresses et culture : le regard de la Maison CALI sur Marrakech, Essaouira et tout le Maroc.',
    url: 'https://calisignature.com/journal',
    inLanguage: 'fr-FR',
    publisher: {
      '@type': 'RealEstateAgent',
      name: 'Cali Signature Real Estate',
      url: 'https://calisignature.com',
      areaServed: ['Marrakech', 'Essaouira', 'Morocco'],
    },
    blogPost: JOURNAL_ARTICLES.map((article) => ({
      '@type': 'BlogPosting',
      headline: article.title,
      description: article.seoDescription,
      url: `https://calisignature.com/journal/${article.slug}`,
      datePublished: article.publishedIso,
      image: `https://calisignature.com${article.image}`,
      author: {
        '@type': 'Person',
        name: article.author,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <JournalView />
    </>
  );
}
