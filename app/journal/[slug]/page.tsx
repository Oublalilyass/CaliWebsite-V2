import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import JournalArticleView from '@/components/JournalArticleView';
import {
  JOURNAL_ARTICLES,
  getJournalArticleWordCount,
} from '@/lib/data/journal';

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return JOURNAL_ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = JOURNAL_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return {
      title: 'Article introuvable | Le Journal CALI Signature',
    };
  }

  const canonicalUrl = `https://calisignature.com/journal/${article.slug}`;

  return {
    title: `${article.seoTitle} | Le Journal CALI Signature`,
    description: article.seoDescription,
    keywords: article.keywords,
    authors: [{ name: article.author }],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: article.seoTitle,
      description: article.seoDescription,
      url: canonicalUrl,
      type: 'article',
      publishedTime: article.publishedIso,
      authors: [article.author],
      locale: 'fr_FR',
      siteName: 'Cali Signature Real Estate',
      images: [
        {
          url: article.image,
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.seoTitle,
      description: article.seoDescription,
      images: [article.image],
    },
    other: {
      'geo.region': 'MA',
      'geo.placename': article.geoLocation,
    },
  };
}

export default async function JournalArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = JOURNAL_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const wordCount = getJournalArticleWordCount(article, 'FR');
  const articleUrl = `https://calisignature.com/journal/${article.slug}`;

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description: article.seoDescription,
      image: [`https://calisignature.com${article.image}`],
      datePublished: article.publishedIso,
      dateModified: article.publishedIso,
      wordCount,
      inLanguage: 'fr-FR',
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': articleUrl,
      },
      author: {
        '@type': 'Person',
        name: article.author,
        jobTitle: article.authorRole,
      },
      publisher: {
        '@type': 'RealEstateAgent',
        name: 'Cali Signature Real Estate',
        url: 'https://calisignature.com',
        areaServed: ['Marrakech', 'Essaouira', 'Morocco'],
      },
      about: {
        '@type': 'Place',
        name: article.geoLocation,
        address: {
          '@type': 'PostalAddress',
          addressLocality: article.geoLocation.includes('Essaouira')
            ? 'Essaouira'
            : 'Marrakech',
          addressCountry: 'MA',
        },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: article.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Accueil',
          item: 'https://calisignature.com/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Le Journal',
          item: 'https://calisignature.com/journal',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: article.title,
          item: articleUrl,
        },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <JournalArticleView article={article} />
    </>
  );
}
