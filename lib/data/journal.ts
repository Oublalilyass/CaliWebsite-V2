import { ServiceType } from '@/components/ContactForm';

export type JournalRubric = 'acheter' | 'investir' | 'louer-gerer' | 'art-de-vivre';

export interface JournalSectionBlock {
  heading: string;
  headingEn: string;
  paragraphs: string[];
  paragraphsEn: string[];
  highlights?: {
    label: string;
    labelEn: string;
    value: string;
    valueEn: string;
  }[];
}

export interface JournalFaqItem {
  question: string;
  questionEn: string;
  answer: string;
  answerEn: string;
}

export interface JournalArticle {
  id: string;
  number: string;
  slug: string;
  rubric: JournalRubric;
  rubricLabel: string;
  rubricLabelEn: string;
  title: string;
  titleEn: string;
  seoTitle: string;
  seoTitleEn: string;
  seoDescription: string;
  seoDescriptionEn: string;
  keywords: string[];
  keywordsEn: string[];
  geoLocation: string;
  geoLocationEn: string;
  geoSummary: string;
  geoSummaryEn: string;
  excerpt: string;
  excerptEn: string;
  readTime: string;
  readTimeEn: string;
  image: string;
  featured?: boolean;
  statusNote?: string;
  statusNoteEn?: string;
  publishedDate: string;
  publishedDateEn: string;
  publishedIso: string;
  author: string;
  authorRole: string;
  authorRoleEn: string;
  lead: string;
  leadEn: string;
  sections: JournalSectionBlock[];
  faqs: JournalFaqItem[];
  linkedService: ServiceType;
  linkedPrompt: string;
  linkedPromptEn: string;
  linkedCta: string;
  linkedCtaEn: string;
}

export const JOURNAL_RUBRICS: {
  id: JournalRubric | 'all';
  label: string;
  labelEn: string;
  description: string;
  descriptionEn: string;
}[] = [
  {
    id: 'all',
    label: 'Tous les articles',
    labelEn: 'All Articles',
    description:
      'L’ensemble de nos guides patrimoniaux, analyses de rendement et regards sur l’art de vivre marocain.',
    descriptionEn:
      'All of our patrimonial buying guides, yield analyses, and perspectives on Moroccan art of living.',
  },
  {
    id: 'acheter',
    label: 'Acheter',
    labelEn: 'Buying',
    description: 'Guides d’achat, étapes, frais, pièges à éviter.',
    descriptionEn: 'Buying guides, legal steps, closing costs, pitfalls to avoid.',
  },
  {
    id: 'investir',
    label: 'Investir',
    labelEn: 'Investing',
    description: 'Rentabilité, quartiers, fiscalité, analyses d’actifs.',
    descriptionEn: 'Yields, prime districts, taxation, and asset performance.',
  },
  {
    id: 'louer-gerer',
    label: 'Louer & gérer',
    labelEn: 'Rent & Manage',
    description: 'Courte durée, conseils aux propriétaires.',
    descriptionEn: 'Short-term rentals and dedicated guidance for property owners.',
  },
  {
    id: 'art-de-vivre',
    label: 'Art de vivre',
    labelEn: 'Art of Living',
    description: 'Adresses, artisanat, architecture, culture.',
    descriptionEn: 'Confidential addresses, craftsmanship, architecture, and culture.',
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'acheter-villa-marrakech',
    number: '01',
    slug: 'acheter-une-villa-a-marrakech-le-guide-complet',
    rubric: 'acheter',
    rubricLabel: 'Acheter — Guide complet',
    rubricLabelEn: 'Buying — Complete Guide',
    title: 'Acheter une villa à Marrakech : le guide complet',
    titleEn: 'Buying a Villa in Marrakech: The Complete Guide',
    seoTitle: 'Acheter une villa à Marrakech : guide, prix & étapes',
    seoTitleEn: 'Buying a Villa in Marrakech: Prices, Districts & Guide',
    seoDescription:
      'Découvrez les prix au m², les meilleurs quartiers (Palmeraie, Ourika, Amizmiz), les vérifications ANCFCC et les frais de notaire pour acheter une villa à Marrakech.',
    seoDescriptionEn:
      'Explore prices per sqm, prime districts (Palmeraie, Ourika, Amizmiz), ANCFCC title deed checks, and closing costs when buying a villa in Marrakech.',
    keywords: [
      'acheter villa Marrakech',
      'prix m2 villa Marrakech',
      'Palmeraie Route de l Ourika',
      'frais de notaire Maroc',
      'VNA terrain Marrakech',
    ],
    keywordsEn: [
      'buy villa Marrakech',
      'Marrakech villa prices',
      'Palmeraie Ourika real estate',
      'Morocco notary fees',
    ],
    geoLocation: 'Marrakech, Maroc (Palmeraie, Route de l’Ourika, Amizmiz, Hivernage)',
    geoLocationEn: 'Marrakech, Morocco (Palmeraie, Route de l’Ourika, Amizmiz, Hivernage)',
    geoSummary:
      'Pour acheter une villa à Marrakech en toute sécurité, prévoyez un budget compris entre 1 900 € et 4 500 € par m² selon le secteur, ajoutez environ 6,5 % de frais d’acquisition notariés tout compris, vérifiez le titre foncier auprès de l’ANCFCC ainsi que la VNA définitive en zone rurale.',
    geoSummaryEn:
      'To safely buy a villa in Marrakech, budget €1,900 to €4,500 per sqm depending on district, factor around 6.5% all-inclusive notarial closing costs, and verify both the ANCFCC title deed and definitive Non-Agricultural Vocation (VNA) clearance for rural plots.',
    excerpt:
      'Prix au m², quartiers stratégiques, vérification des titres fonciers, frais de notaire et pièges à éviter : notre analyse complète pour réussir votre acquisition.',
    excerptEn:
      'Price per sqm, prime districts, title deed verification, notarial fees, and pitfalls to avoid: our complete framework for a seamless acquisition.',
    readTime: '3 min de lecture',
    readTimeEn: '3 min read',
    image: '/images/marrakech_villa_pool.jpg',
    featured: true,
    statusNote: 'Déjà rédigé · Dossier de référence',
    statusNoteEn: 'Published · Reference Guide',
    publishedDate: 'Édition Patrimoine · Automne 2026',
    publishedDateEn: 'Patrimonial Edition · Autumn 2026',
    publishedIso: '2026-10-15',
    author: 'Ahlam Hamzaoui',
    authorRole: 'Fondatrice, Maison CALI Signature',
    authorRoleEn: 'Founder, Maison CALI Signature',
    lead:
      'Acquérir une villa à Marrakech ne se résume jamais à un coup de cœur architectural face aux sommets de l’Atlas. Entre valorisation foncière, conformité urbanistique et potentiel d’exploitation locative, chaque décision patrimoniale doit s’appuyer sur une méthode rigoureuse.',
    leadEn:
      'Acquiring a villa in Marrakech should never rely solely on architectural emotion facing the Atlas Mountains. Between long-term land appreciation, urban compliance, and rental yield capacity, every patrimonial choice demands disciplined due diligence.',
    sections: [
      {
        heading: '1. Sélectionner le bon secteur à Marrakech selon votre objectif',
        headingEn: '1. Selecting the Right Marrakech Sector for Your Strategy',
        paragraphs: [
          'La Palmeraie et Bab Atlas demeurent les adresses historiques pour les grands domaines arborés de plus d’un hectare offrant intimité absolue et potentiel événementiel. La Route de l’Ourika et la Route d’Amizmiz attirent une clientèle internationale séduite par les vues dégagées sur l’Atlas et la proximité des parcours de golf.',
          'Pour conjuguer vie citadine et calme résidentiel, les quartiers de l’Hivernage, d’Agdal et de Targa assurent une liquidité remarquable lors de la revente. En moyenne, les villas de prestige se négocient entre 1 900 € et 4 500 € par mètre carré construit selon l’adresse et la qualité des prestations.',
        ],
        paragraphsEn: [
          'La Palmeraie and Bab Atlas remain iconic addresses for expansive one-hectare estates delivering complete privacy and event potential. Route de l’Ourika and Route d’Amizmiz attract international buyers seeking panoramic Atlas views and proximity to premier golf clubs.',
          'For buyers balancing urban amenities with quiet privacy, Hivernage, Agdal, and Targa provide standout liquidity at resale. Prime villas generally trade between €1,900 and €4,500 per square meter depending on exact location and finishes.',
        ],
        highlights: [
          {
            label: 'Palmeraie & Bab Atlas',
            labelEn: 'Palmeraie & Bab Atlas',
            value: '2 400 – 4 500 € / m²',
            valueEn: '€2,400 – €4,500 / sqm',
          },
          {
            label: 'Ourika & Amizmiz',
            labelEn: 'Ourika & Amizmiz',
            value: '1 900 – 3 400 € / m²',
            valueEn: '€1,900 – €3,400 / sqm',
          },
          {
            label: 'Frais d’acquisition notariés',
            labelEn: 'Notarial Closing Costs',
            value: 'Environ 6,5 %',
            valueEn: 'Approx. 6.5%',
          },
        ],
      },
      {
        heading: '2. Vérifications juridiques et pièges à éviter avant de signer',
        headingEn: '2. Essential Legal Audits and Pitfalls to Avoid',
        paragraphs: [
          'Avant tout engagement, exigez un certificat de propriété actualisé délivré par l’ANCFCC (Conservation Foncière), vérifiez l’absence d’hypothèque ou de saisie, et contrôlez le permis d’habiter ainsi que la conformité des plans autorisés ne varietur.',
          'Sur les terrains situés hors périmètre urbain, l’acquéreur étranger doit impérativement vérifier l’obtention de la Vocation Non Agricole (VNA) définitive. Faire transiter l’intégralité des fonds par le compte séquestre du notaire à la Caisse de Dépôt et de Gestion (CDG) protège totalement la transaction.',
        ],
        paragraphsEn: [
          'Before signing a preliminary agreement, obtain an updated title certificate from the ANCFCC (Land Registry), confirm zero liens or mortgages, and verify the occupancy permit alongside approved as-built architectural plans.',
          'For plots located outside urban boundaries, foreign buyers must confirm definitive Non-Agricultural Vocation (VNA) clearance. Channeling every payment through the notary’s official escrow account at the CDG ensures complete legal protection.',
        ],
      },
      {
        heading: '3. Anticiper la rentabilité locative dès l’acquisition',
        headingEn: '3. Factoring Rental Yield from Day One',
        paragraphs: [
          'Une villa de 4 à 6 suites équipée d’une piscine chauffée et gérée professionnellement génère entre 7 % et 10 % de rendement locatif brut annuel sur le marché saisonnier de Marrakech.',
        ],
        paragraphsEn: [
          'A refined 4-to-6-suite villa featuring a heated pool and professional asset management consistently produces 7% to 10% gross annual yield across Marrakech’s seasonal rental market.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Quels sont les frais de notaire et d’enregistrement pour une villa à Marrakech ?',
        questionEn: 'What are the total closing costs when buying a villa in Marrakech?',
        answer:
          'Les frais d’acquisition s’élèvent à environ 6,5 % du prix du bien : 4 % de droits d’enregistrement pour un bien bâti, 1,5 % de Conservation Foncière ANCFCC plus 200 MAD, et environ 1 % HT d’honoraires de notaire encadrés par la Loi 32-09.',
        answerEn:
          'Total buyer closing costs average roughly 6.5% of the purchase price: 4% registration tax for built property, 1.5% ANCFCC Land Registry fee plus 200 MAD, and approximately 1% excl. VAT in regulated notarial fees under Law 32-09.',
      },
      {
        question: 'Un acquéreur étranger peut-il acheter une villa en périphérie de Marrakech ?',
        questionEn: 'Can a foreign buyer purchase a villa outside central Marrakech?',
        answer:
          'Oui, à condition que la parcelle ne relève plus du domaine agricole et dispose d’une attestation définitive de Vocation Non Agricole (VNA) annexée au titre foncier.',
        answerEn:
          'Yes, provided the land parcel is no longer classified as agricultural and holds a definitive Non-Agricultural Vocation (VNA) certificate attached to the title deed.',
      },
    ],
    linkedService: 'acquerir',
    linkedPrompt: 'Vous envisagez d’acquérir une villa à Marrakech ?',
    linkedPromptEn: 'Considering acquiring a villa in Marrakech?',
    linkedCta: 'Confier ma recherche (Acquérir)',
    linkedCtaEn: 'Entrust My Search (Acquire)',
  },
  {
    id: 'acheter-etranger-etapes-frais',
    number: '02',
    slug: 'acheter-au-maroc-quand-on-est-etranger-etapes-et-frais',
    rubric: 'acheter',
    rubricLabel: 'Acheter',
    rubricLabelEn: 'Buying',
    title: 'Acheter au Maroc quand on est étranger : les étapes et les frais',
    titleEn: 'Buying Property in Morocco as a Foreigner: Steps & Costs',
    seoTitle: 'Acheter au Maroc en tant qu’étranger : étapes, frais & rapatriement',
    seoTitleEn: 'Buying Property in Morocco as a Foreigner: Legal Steps & Fees',
    seoDescription:
      'Guide juridique pour acheter un bien immobilier au Maroc quand on est étranger : compte en dirhams convertibles, Office des Changes, notaire Loi 32-09 et fiscalité.',
    seoDescriptionEn:
      'Legal roadmap for foreign buyers in Morocco: convertible dirham account, Office des Changes repatriation guarantee, Law 32-09 notary escrow, and closing taxes.',
    keywords: [
      'acheter au Maroc étranger',
      'compte dirhams convertibles',
      'garantie rapatriement Maroc',
      'notaire Marrakech loi 32-09',
    ],
    keywordsEn: [
      'foreigner buy property Morocco',
      'convertible dirham account',
      'Morocco capital repatriation',
    ],
    geoLocation: 'Marrakech, Essaouira & Royaume du Maroc',
    geoLocationEn: 'Marrakech, Essaouira & Kingdom of Morocco',
    geoSummary:
      'Un ressortissant étranger peut acheter librement tout bien titré en zone urbaine au Maroc. En transférant le prix d’achat en devises via un compte en dirhams convertibles, l’Office des Changes garantit intégralement le rapatriement du capital et des plus-values nettes lors de la revente.',
    geoSummaryEn:
      'Foreign nationals can freely purchase titled urban real estate anywhere in Morocco. By wiring acquisition funds in foreign currency into a convertible dirham account, the Foreign Exchange Office guarantees full repatriation of initial capital and net capital gains upon resale.',
    excerpt:
      'Compromis de vente, compte en dirhams convertibles, garantie de rapatriement et détail des droits d’enregistrement : le parcours balisé de A à Z.',
    excerptEn:
      'Preliminary deed, convertible dirham accounts, capital repatriation guarantee, and registration duties: your step-by-step roadmap.',
    readTime: '3 min de lecture',
    readTimeEn: '3 min read',
    image: '/images/horizon_villa_interior.jpg',
    publishedDate: 'Édition Juridique · Automne 2026',
    publishedDateEn: 'Legal Edition · Autumn 2026',
    publishedIso: '2026-10-12',
    author: 'Ahlam Hamzaoui',
    authorRole: 'Fondatrice, Maison CALI Signature',
    authorRoleEn: 'Founder, Maison CALI Signature',
    lead:
      'Contrairement à certaines idées reçues, le cadre juridique marocain protège rigoureusement les investisseurs internationaux. Tout acquéreur étranger, résident ou non-résident, jouit exactement des mêmes droits de propriété pleine et entière que les citoyens marocains sur les biens titrés urbains.',
    leadEn:
      'Contrary to common misconceptions, Moroccan property law strongly protects international buyers. Foreign individuals, whether resident or non-resident, enjoy full freehold ownership rights identical to Moroccan citizens on titled urban properties.',
    sections: [
      {
        heading: '1. Les quatre étapes officielles de votre acquisition au Maroc',
        headingEn: '1. The Four Official Stages of Your Moroccan Acquisition',
        paragraphs: [
          'Le processus débute par la signature d’un compromis de vente notarié précisant le prix, les conditions suspensives et le calendrier de libération. L’acquéreur verse généralement un acompte de 10 % bloqué sur le compte séquestre du notaire auprès de la CDG.',
          'Après vérification complète du titre foncier auprès de l’ANCFCC et purge des éventuels droits de préemption ou charges fiscales, l’acte authentique de vente est signé en présence du notaire conformément à la Loi 32-09. La remise des clés intervient le jour même.',
        ],
        paragraphsEn: [
          'The process opens with a notarized preliminary sale agreement specifying the price, suspensive conditions, and completion timeline. A 10% deposit is typically placed into the notary’s protected CDG escrow account, safeguarding both parties while administrative and tax clearances proceed.',
          'Once the ANCFCC title audit, urban zoning check, and municipal tax clearances are finalized, the authentic deed of transfer is executed before a licensed Moroccan notary under Law 32-09. Keys and full legal possession are handed over immediately upon signature.',
        ],
        highlights: [
          {
            label: 'Droits d’enregistrement (bâti)',
            labelEn: 'Registration Duty (Built)',
            value: '4 %',
            valueEn: '4%',
          },
          {
            label: 'Conservation Foncière (ANCFCC)',
            labelEn: 'Land Registry Fee',
            value: '1,5 % + 200 MAD',
            valueEn: '1.5% + 200 MAD',
          },
          {
            label: 'Honoraires Notaire (Loi 32-09)',
            labelEn: 'Notary Fees (Law 32-09)',
            value: 'Environ 1 % HT',
            valueEn: 'Approx. 1% excl. tax',
          },
        ],
      },
      {
        heading: '2. Compte en dirhams convertibles et garantie de rapatriement',
        headingEn: '2. Convertible Dirham Account and Repatriation Guarantee',
        paragraphs: [
          'Pour bénéficier du régime de convertibilité garanti par l’Office des Changes, il suffit d’ouvrir un compte bancaire en dirhams convertibles au Maroc et d’y virer vos fonds en euros, dollars ou francs suisses depuis votre banque étrangère.',
          'Cette formalité simple vous délivre une fiche d’investissement officielle. Elle garantit le droit de retransférer librement vers votre pays d’origine l’intégralité des loyers perçus, du capital investi et de la plus-value nette après paiement de la Taxe sur les Profits Immobiliers.',
        ],
        paragraphsEn: [
          'To qualify for automatic currency convertibility under Moroccan Foreign Exchange Office regulations, simply open a convertible dirham bank account locally and wire your acquisition capital in euros, dollars, or pounds directly from your overseas bank.',
          'Your Moroccan bank then issues an official foreign investment certificate alongside the title registration. This essential document guarantees the unrestricted legal right to repatriate future rental income, original purchase capital, and net capital gains abroad upon resale after statutory capital gains settlement.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Peut-on acheter un bien immobilier au Maroc à distance sans se déplacer ?',
        questionEn: 'Can a foreigner complete a Moroccan property purchase remotely?',
        answer:
          'Oui. Après des visites en vidéo en direct et l’audit complet du dossier, la signature de l’acte authentique peut être effectuée par procuration authentique établie devant notaire ou consulat du Maroc.',
        answerEn:
          'Yes. Following live video viewings and full legal due diligence, final deed execution can be completed via an authenticated power of attorney signed before a notary or Moroccan consulate.',
      },
      {
        question: 'Combien de temps faut-il pour finaliser une vente immobilière à Marrakech ?',
        questionEn: 'How long does closing a property purchase in Marrakech take?',
        answer:
          'Pour un bien titré sans condition complexe, le délai moyen entre le compromis et la signature de l’acte définitif se situe entre quatre et huit semaines.',
        answerEn:
          'For a clean titled urban property, completion between the preliminary contract and final deed typically takes four to eight weeks.',
      },
    ],
    linkedService: 'acquerir',
    linkedPrompt: 'Besoin d’un accompagnement complet pour acheter depuis l’étranger ?',
    linkedPromptEn: 'Need complete support to purchase remotely from abroad?',
    linkedCta: 'Réserver un rendez-vous Acquérir',
    linkedCtaEn: 'Book an Acquisition Consultation',
  },
  {
    id: 'location-courte-duree-gueliz',
    number: '03',
    slug: 'location-courte-duree-marrakech-rendement-appartement-gueliz',
    rubric: 'louer-gerer',
    rubricLabel: 'Louer & gérer',
    rubricLabelEn: 'Rent & Manage',
    title: 'Location courte durée à Marrakech : combien rapporte un appartement à Guéliz ?',
    titleEn: 'Short-Term Rentals in Marrakech: What Yield for a Guéliz Apartment?',
    seoTitle: 'Rentabilité location courte durée à Guéliz, Marrakech : chiffres réels',
    seoTitleEn: 'Marrakech Short-Term Rental Yield in Guéliz: Real ADR & ROI',
    seoDescription:
      'Analyse chiffrée des revenus Airbnb et Booking d’un appartement à Guéliz, Marrakech : tarif moyen à la nuitée, taux d’occupation de 72 % et rendement net après gestion.',
    seoDescriptionEn:
      'Data-backed breakdown of Airbnb and Booking revenues for a Guéliz apartment in Marrakech: average nightly rates, 72% occupancy, and net yield after management.',
    keywords: [
      'location courte durée Guéliz',
      'rendement appartement Marrakech',
      'gestion locative Marrakech',
      'Airbnb Guéliz rentabilité',
    ],
    keywordsEn: [
      'Guéliz short term rental yield',
      'Marrakech apartment Airbnb ROI',
      'property management Marrakech',
    ],
    geoLocation: 'Guéliz & Victor Hugo, Marrakech, Maroc',
    geoLocationEn: 'Guéliz & Victor Hugo, Marrakech, Morocco',
    geoSummary:
      'Un appartement haut de gamme à Guéliz (Marrakech) se loue en moyenne entre 115 € et 165 € la nuitée avec un taux d’occupation annuel autour de 72 %. Après déduction des charges et de la commission de gestion complète à 20 % TTC, la rentabilité nette propriétaire atteint généralement 7,5 % à 8,8 %.',
    geoSummaryEn:
      'A prime apartment in Guéliz, Marrakech achieves €115 to €165 average nightly ADR with roughly 72% annual occupancy. After HOA charges and a 20% incl. VAT full-management fee, net owner yields typically reach 7.5% to 8.8%.',
    excerpt:
      'Taux d’occupation annuel, tarif moyen par nuitée, saisonnalité et rendement net réel après gestion : les chiffres constatés sur nos actifs gérés à Guéliz.',
    excerptEn:
      'Annual occupancy rates, average nightly ADR, seasonality, and true net yield after management: real performance metrics from our Guéliz portfolio.',
    readTime: '3 min de lecture',
    readTimeEn: '3 min read',
    image: '/images/marrakech_modern_garden.jpg',
    publishedDate: 'Édition Gestion · Automne 2026',
    publishedDateEn: 'Management Edition · Autumn 2026',
    publishedIso: '2026-10-08',
    author: 'Pôle Asset Management',
    authorRole: 'Gestion Patrimoniale, Maison CALI',
    authorRoleEn: 'Asset Management Desk, Maison CALI',
    lead:
      'Porté par une demande internationale qui dépasse désormais dix mois sur douze entre séjours d’affaires, golfeurs et clientèle européenne, le quartier central de Guéliz offre l’un des meilleurs équilibres entre rendement locatif immédiat et liquidité patrimoniale à Marrakech.',
    leadEn:
      'Sustained by year-round demand spanning ten months out of twelve across business travelers, golfers, and European leisure guests, central Guéliz delivers one of Marrakech’s strongest combinations of immediate rental cash flow and resale liquidity.',
    sections: [
      {
        heading: '1. Revenus constatés pour un appartement T2 / T3 à Guéliz',
        headingEn: '1. Actual Revenue Benchmarks for a Prime Guéliz Residence',
        paragraphs: [
          'Sur un appartement de 75 à 110 m² doté d’une belle terrasse ou d’une piscine de résidence, la tarification dynamique permet d’ajuster chaque nuitée entre 95 € en basse saison estivale et plus de 190 € durant les pics printaniers, les congrès et les fêtes de fin d’année.',
          'Avec 22 nuits louées en moyenne par mois, le chiffre d’affaires brut annuel oscille entre 29 000 € et 38 000 € pour un actif acquis entre 250 000 € et 320 000 €, soit une performance nette comprise entre 7,5 % et 8,8 % une fois les charges et honoraires déduits.',
        ],
        paragraphsEn: [
          'For a well-located 75 to 110 sqm apartment offering a private terrace or residence pool, algorithmic dynamic pricing adjusts nightly rates from €95 during quiet mid-summer weeks to over €190 across peak spring holidays, international conferences, and New Year festivities.',
          'Averaging 22 booked nights per month across the year, gross annual revenue consistently ranges between €29,000 and €38,000 on an asset valued at €250,000 to €320,000—translating to 7.5% to 8.8% net owner yield once co-ownership dues, upkeep, and management fees are settled.',
        ],
        highlights: [
          {
            label: 'Tarif moyen par nuitée (ADR)',
            labelEn: 'Average Daily Rate (ADR)',
            value: '115 € – 165 €',
            valueEn: '€115 – €165',
          },
          {
            label: 'Taux d’occupation annuel',
            labelEn: 'Annual Occupancy',
            value: '72 % en moyenne',
            valueEn: '72% average',
          },
          {
            label: 'Rendement net estimé',
            labelEn: 'Estimated Net Yield',
            value: '7,5 % – 8,8 %',
            valueEn: '7.5% – 8.8%',
          },
        ],
      },
      {
        heading: '2. Pourquoi une gestion d’actif protège votre patrimoine',
        headingEn: '2. Why Asset Management Protects Long-Term Value',
        paragraphs: [
          'Louer sans sélection dégrade rapidement un bien. Chez Maison CALI, aucune réservation instantanée n’est activée : chaque voyageur est validé manuellement, accueilli en personne, puis un contrôle hôtelier sur 41 points avec photos horodatées sécurise l’appartement après chaque séjour.',
          'Nos propriétaires perçoivent leurs revenus nets accompagnés d’un relevé mensuel limpide couvrant l’occupation, la maintenance technique et les optimisations tarifaires.',
        ],
        paragraphsEn: [
          'Unfiltered short-term rentals rapidly erode finishes and furnishings. At Maison CALI, instant booking is strictly disabled: every prospective guest is vetted personally, welcomed in person at check-in, and followed by a rigorous 41-point hospitality inspection backed by timestamped photo and video logs after every departure.',
          'Property owners receive their net rental distributions alongside a transparent monthly asset statement detailing occupancy metrics, preventive artisan maintenance, and forward revenue pacing across platforms.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Quel est le taux d’occupation réel d’un appartement géré à Guéliz ?',
        questionEn: 'What annual occupancy rate does a managed Guéliz apartment achieve?',
        answer:
          'Grâce à la diffusion multi-plateformes (Airbnb, Booking et réservation directe) et à la clientèle d’affaires hors vacances scolaires, nos appartements à Guéliz atteignent entre 70 % et 76 % d’occupation annuelle.',
        answerEn:
          'Through multi-channel distribution (Airbnb, Booking, and direct bookings) plus mid-week business travelers, our managed Guéliz residences consistently reach 70% to 76% annual occupancy.',
      },
      {
        question: 'Que couvre la commission de gestion locative de 20 % TTC ?',
        questionEn: 'What does the 20% incl. VAT rental management fee include?',
        answer:
          'Elle inclut la création des annonces bilingues, les photographies professionnelles, la tarification dynamique quotidienne, l’accueil physique des voyageurs, la coordination du ménage hôtelier et le relevé mensuel détaillé.',
        answerEn:
          'It covers bilingual listing optimization, professional photography, daily revenue pricing, personal guest check-in, hotel-grade housekeeping oversight, and transparent monthly statements.',
      },
    ],
    linkedService: 'gestion-locative',
    linkedPrompt: 'Vous possédez un bien à Marrakech et souhaitez estimer ses revenus ?',
    linkedPromptEn: 'Own a property in Marrakech and want a tailored revenue projection?',
    linkedCta: 'Demander mon étude de rentabilité gratuite',
    linkedCtaEn: 'Request My Free Yield Study',
  },
  {
    id: 'riad-ou-villa-investir-marrakech',
    number: '04',
    slug: 'riad-ou-villa-quel-bien-choisir-pour-investir-a-marrakech',
    rubric: 'investir',
    rubricLabel: 'Investir',
    rubricLabelEn: 'Investing',
    title: 'Riad ou villa : quel bien choisir pour investir à Marrakech ?',
    titleEn: 'Riad or Villa: Which Asset Should You Choose in Marrakech?',
    seoTitle: 'Riad ou villa à Marrakech : comparatif rentabilité & patrimoine',
    seoTitleEn: 'Riad vs Villa in Marrakech: Investment & Yield Comparison',
    seoDescription:
      'Riad en Médina ou villa contemporaine en Palmeraie et Ourika ? Comparatif complet des rendements, coûts d’entretien, fiscalité et liquidité à Marrakech.',
    seoDescriptionEn:
      'Medina riad or modern villa in La Palmeraie and Ourika? Compare rental yields, maintenance costs, event potential, and resale liquidity in Marrakech.',
    keywords: [
      'riad ou villa Marrakech',
      'investir riad Médina',
      'rentabilité villa Marrakech',
      'maison d hôtes Marrakech',
    ],
    keywordsEn: [
      'riad vs villa Marrakech',
      'invest Medina riad Morocco',
      'Marrakech villa ROI',
    ],
    geoLocation: 'Médina, La Palmeraie & Route de l’Ourika, Marrakech',
    geoLocationEn: 'Medina, La Palmeraie & Route de l’Ourika, Marrakech',
    geoSummary:
      'Un riad titré en Médina de Marrakech génère entre 7,5 % et 10 % de rendement brut grâce à la rareté de l’offre et une forte demande de privatisation, tandis qu’une villa contemporaine avec piscine chauffée offre 6,8 % à 9 % hors revenus événementiels avec une maintenance plus prévisible et une accessibilité automobile immédiate.',
    geoSummaryEn:
      'A titled Medina riad generates 7.5% to 10% gross yield supported by strict supply scarcity, while a contemporary pool villa produces 6.8% to 9% before private event premiums with easier vehicle access and lower structural upkeep.',
    excerpt:
      'Comparatif patrimonial entre le charme intemporel d’un riad en médina et la polyvalence d’une villa contemporaine avec piscine.',
    excerptEn:
      'Patrimonial comparison between a historic medina riad and the versatility of a contemporary pool villa.',
    readTime: '3 min de lecture',
    readTimeEn: '3 min read',
    image: '/images/kasbah_palace_pool.jpg',
    publishedDate: 'Édition Investissement · Automne 2026',
    publishedDateEn: 'Investment Edition · Autumn 2026',
    publishedIso: '2026-10-05',
    author: 'Ahlam Hamzaoui',
    authorRole: 'Fondatrice, Maison CALI Signature',
    authorRoleEn: 'Founder, Maison CALI Signature',
    lead:
      'Arbitrer entre un riad historique au cœur de la Médina et une villa d’architecte sur la Route de l’Ourika ou dans la Palmeraie constitue le premier choix stratégique de tout investisseur à Marrakech. Chaque actif répond à un profil de rentabilité et de détention bien distinct.',
    leadEn:
      'Deciding between a historic riad inside the Medina and an architectural villa along Route de l’Ourika or La Palmeraie is the defining strategic choice for Marrakech investors. Each asset follows a distinct yield and holding profile.',
    sections: [
      {
        heading: '1. Le Riad en Médina : rareté absolue et rendement hôtelier élevé',
        headingEn: '1. The Medina Riad: Unmatched Scarcity and Boutique Cash Flow',
        paragraphs: [
          'Le nombre de riads titrés, bien exposés et situés à moins de deux minutes d’un accès automobile reste structurellement limité. Cette rareté foncière protège remarquablement la valeur du capital sur le long terme.',
          'Exploité en privatisation intégrale ou en maison d’hôtes classée de 5 à 7 suites, un riad capte une clientèle culturelle et internationale prête à réserver toute l’année. En contrepartie, son architecture traditionnelle en pisé exige un audit technique approfondi de l’étanchéité, des boiseries et des réseaux avant acquisition.',
        ],
        paragraphsEn: [
          'The supply of titled historic riads enjoying abundant natural light within a two-minute walk of vehicular drop-off access is permanently finite. That built-in architectural scarcity delivers remarkable capital preservation over multi-decade holding periods.',
          'Operated either as a full private residence buyout or a licensed 5-to-7-suite boutique guesthouse, a curated riad captures strong year-round cultural demand. Prospective buyers must nonetheless budget for thorough structural due diligence covering waterproofing, carved cedar joinery, and historical plumbing.',
        ],
        highlights: [
          {
            label: 'Riad Médina (5–6 suites)',
            labelEn: 'Medina Riad (5–6 suites)',
            value: '7,5 % – 10 % brut',
            valueEn: '7.5% – 10% gross',
          },
          {
            label: 'Villa Contemporaine',
            labelEn: 'Contemporary Villa',
            value: '6,8 % – 9 % + événementiel',
            valueEn: '6.8% – 9% + events',
          },
          {
            label: 'Ticket d’entrée conseillé',
            labelEn: 'Recommended Entry',
            value: '450 k€ – 1,5 M€+',
            valueEn: '€450k – €1.5M+',
          },
        ],
      },
      {
        heading: '2. La Villa de Domaine : confort moderne, familles et événementiel',
        headingEn: '2. The Estate Villa: Modern Comfort, Families, and Events',
        paragraphs: [
          'Implantée sur un terrain paysager en Palmeraie ou face à l’Atlas, la villa séduit les familles, les groupes de golfeurs et les séjours bien-être recherchant grands espaces, calme et piscine chauffée de dimension généreuse.',
          'Son autre atout majeur réside dans la valorisation événementielle : mariages intimes, retraites yoga ou séminaires d’entreprise permettent d’optimiser les tarifs hors saison haute tout en conservant des coûts de maintenance technique prévisibles.',
        ],
        paragraphsEn: [
          'Set across landscaped acreage in La Palmeraie or overlooking the snow-dusted Atlas Mountains along Route de l’Ourika, private villas appeal strongly to international families, golf groups, and wellness travelers seeking expansive gardens, tranquil privacy, and generous heated swimming pools.',
          'Another compelling upside lies in curated event monetization: private weddings, yoga retreats, and executive offsites significantly boost shoulder-season revenues while modern architectural construction ensures highly predictable annual technical upkeep.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Quel actif se revend le plus facilement à Marrakech : un riad ou une villa ?',
        questionEn: 'Which resells faster in Marrakech: a riad or a villa?',
        answer:
          'Un riad titré avec accès facile séduit immédiatement les opérateurs hôteliers et collectionneurs, tandis qu’une villa contemporaine titrée de 4 à 5 suites bénéficie d’un vivier d’acquéreurs résidentiels et familiaux plus large.',
        answerEn:
          'A titled riad with easy access draws rapid interest from boutique operators and collectors, whereas a contemporary 4-to-5-suite villa commands the broadest pool of residential and family buyers.',
      },
      {
        question: 'Faut-il privilégier l’achat d’un riad déjà exploité ou à rénover ?',
        questionEn: 'Should investors buy an operating riad or renovate from scratch?',
        answer:
          'Un riad déjà rénové selon les normes récentes offre une mise en revenu immédiate et évite les aléas de chantier en médina, à condition de vérifier l’ensemble des autorisations et bilans d’exploitation.',
        answerEn:
          'A recently renovated riad delivers immediate cash flow and avoids medina construction delays, provided existing permits and historical occupancy records are carefully audited.',
      },
    ],
    linkedService: 'investir',
    linkedPrompt: 'Vous hésitez entre plusieurs typologies d’actifs à Marrakech ?',
    linkedPromptEn: 'Weighing different asset classes for your Marrakech allocation?',
    linkedCta: 'Réserver un rendez-vous conseil',
    linkedCtaEn: 'Book an Advisory Call',
  },
  {
    id: 'essaouira-nouvelle-destination-investisseurs',
    number: '05',
    slug: 'essaouira-la-nouvelle-destination-des-investisseurs',
    rubric: 'investir',
    rubricLabel: 'Investir',
    rubricLabelEn: 'Investing',
    title: 'Essaouira, la nouvelle destination des investisseurs',
    titleEn: 'Essaouira: The New Frontier for Discerning Investors',
    seoTitle: 'Investir à Essaouira : pourquoi la côte atlantique séduit',
    seoTitleEn: 'Investing in Essaouira: Real Estate Yields & Market Growth',
    seoDescription:
      'Pourquoi investir à Essaouira en 2026 ? Prix d’entrée attractifs, villas durables en forêt d’arganiers, Les Portes de la Forêt et rendement locatif autour de 7,8 %.',
    seoDescriptionEn:
      'Why invest in Essaouira in 2026? Compelling entry pricing, argan-forest villas such as Les Portes de la Forêt, direct European flights, and 7.8% target yields.',
    keywords: [
      'investir Essaouira immobilier',
      'Les Portes de la Forêt Essaouira',
      'rendement locatif Essaouira',
      'villa forêt d arganiers',
    ],
    keywordsEn: [
      'invest Essaouira real estate',
      'Les Portes de la Foret Essaouira',
      'Essaouira property yield',
    ],
    geoLocation: 'Essaouira & Côte Atlantique, Maroc',
    geoLocationEn: 'Essaouira & Atlantic Coast, Morocco',
    geoSummary:
      'À 2 h 30 de Marrakech et reliée par vols directs européens, Essaouira attire les investisseurs grâce à des valeurs d’entrée encore inférieures de 25 % à 35 % à Marrakech, une saisonnalité tempérée toute l’année et des villas architecturales visant environ 7,8 % de rendement locatif.',
    geoSummaryEn:
      'Just 2.5 hours from Marrakech with direct European flights, Essaouira attracts investors through entry prices 25% to 35% below Marrakech, mild year-round weather, and curated architectural villas targeting around 7.8% rental yield.',
    excerpt:
      'Tickets d’entrée encore raisonnables, essor des résidences durables en lisière d’arganiers et clientèle européenne en quête d’authenticité atlantique.',
    excerptEn:
      'Attractive entry valuations, sustainable argan-forest estates, and strong European demand seeking Atlantic tranquility.',
    readTime: '3 min de lecture',
    readTimeEn: '3 min read',
    image: '/images/horizon_villa_facade.jpg',
    publishedDate: 'Édition Marché · Automne 2026',
    publishedDateEn: 'Market Watch · Autumn 2026',
    publishedIso: '2026-10-01',
    author: 'Ahlam Hamzaoui',
    authorRole: 'Fondatrice, Maison CALI Signature',
    authorRoleEn: 'Founder, Maison CALI Signature',
    lead:
      'Longtemps perçue comme une escapade côtière confidentielle, Essaouira s’impose désormais comme l’un des marchés immobiliers les plus prometteurs du Maroc. Son microclimat tempéré et sa qualité de vie préservée séduisent une nouvelle génération d’investisseurs internationaux.',
    leadEn:
      'Long cherished as a discreet Atlantic retreat, Essaouira is rapidly emerging as one of Morocco’s most compelling real estate markets. Its temperate year-round climate and unspoiled lifestyle now attract discerning international capital.',
    sections: [
      {
        heading: '1. Un potentiel de plus-value foncière porté par la rareté écologique',
        headingEn: '1. Capital Appreciation Backed by Environmental Scarcity',
        paragraphs: [
          'Contrairement aux stations balnéaires saturées de béton, l’arrière-pays d’Essaouira bénéficie d’un urbanisme respectueux des forêts d’arganiers et de thuyas. Cette maîtrise stricte de l’offre soutient mécaniquement la valeur des programmes architecturaux de qualité, tout en préservant l’authenticité qui fait la renommée de l’ancienne Mogador.',
          'Là où les quartiers établis de Marrakech ont déjà intégré une hausse significative, Essaouira permet encore d’entrer à des niveaux de valorisation inférieurs de 25 % à 35 %, tout en profitant de vols directs depuis Paris, Lyon, Londres ou Bruxelles et d’une liaison routière fluide vers Marrakech.',
        ],
        paragraphsEn: [
          'Unlike overbuilt coastal resorts, Essaouira’s serene countryside enforces low-density architectural guidelines around its UNESCO-protected argan and thuya forests. This disciplined preservation naturally anchors long-term capital appreciation for thoughtfully integrated residential estates.',
          'While prime Marrakech districts already reflect mature pricing, Essaouira enables discerning investors to acquire titled architectural villas at entry multiples 25% to 35% lower, supported by convenient direct international flights from Paris, Lyon, London, and Brussels.',
        ],
        highlights: [
          {
            label: 'Rendement locatif cible',
            labelEn: 'Target Rental Yield',
            value: '7,8 % annuel',
            valueEn: '7.8% annual',
          },
          {
            label: 'Décote vs Marrakech',
            labelEn: 'Entry vs Marrakech',
            value: '-25 % à -35 %',
            valueEn: '25% – 35% lower',
          },
          {
            label: 'Programme phare',
            labelEn: 'Flagship Estate',
            value: 'Les Portes de la Forêt',
            valueEn: 'Les Portes de la Forêt',
          },
        ],
      },
      {
        heading: '2. Une demande locative lissée sur douze mois',
        headingEn: '2. Balanced Twelve-Month Rental Demand',
        paragraphs: [
          'En été, lorsque les températures grimpent dans les terres, Essaouira devient le refuge privilégié des familles marocaines et expatriées grâce à la fraîcheur des alizés. Hors saison, les télétravailleurs européens, retraites bien-être et amateurs de kitesurf maintiennent un flux régulier de séjours de moyenne et longue durée, offrant une stabilité précieuse aux propriétaires bailleurs.',
        ],
        paragraphsEn: [
          'During peak summer heat across inland cities, cooling Atlantic trade winds turn Essaouira into a preferred coastal sanctuary for international families and Casablanca or Marrakech residents. Throughout autumn, winter, and spring, remote European executives, yoga retreats, and ocean sports travelers sustain steady multi-week occupancy.',
          'This natural twelve-month balance avoids the steep off-season vacancy gaps seen elsewhere, ensuring predictable annual rental yields while preserving tranquil living standards across the surrounding countryside.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Quels secteurs privilégier pour acheter une villa à Essaouira ?',
        questionEn: 'Which locations are best when buying a villa in Essaouira?',
        answer:
          'Les zones boisées de Ghazoua, Id Ougourd et la route de Marrakech concentrent les domaines résidentiels titrés les plus recherchés, à dix minutes des plages et de la médina classée à l’UNESCO.',
        answerEn:
          'The wooded residential enclaves of Ghazoua, Id Ougourd, and the Marrakech road corridor hold the finest titled villa estates in Essaouira, located just ten minutes from sandy Atlantic beaches, championship golf, and the UNESCO-listed historic medina.',
      },
      {
        question: 'La gestion locative à Essaouira est-elle assurée par Maison CALI ?',
        questionEn: 'Does Maison CALI manage rental properties in Essaouira?',
        answer:
          'Oui. Notre équipe accompagne l’acquisition sur place — notamment sur le programme neuf Les Portes de la Forêt — et déploie nos standards hôteliers de commercialisation et de suivi technique.',
        answerEn:
          'Yes. Our advisory team oversees local acquisitions from legal due diligence through closing—including the Les Portes de la Forêt development—and extends our full hospitality marketing, pricing, and preventive property maintenance standards.',
      },
    ],
    linkedService: 'investir',
    linkedPrompt: 'Souhaitez-vous étudier nos opportunités sélectionnées à Essaouira ?',
    linkedPromptEn: 'Interested in exploring our curated opportunities in Essaouira?',
    linkedCta: 'Réserver un rendez-vous conseil',
    linkedCtaEn: 'Book an Advisory Call',
  },
  {
    id: 'mre-investir-maroc-securite',
    number: '06',
    slug: 'mre-investir-au-maroc-depuis-etranger-en-toute-securite',
    rubric: 'investir',
    rubricLabel: 'Investir · MRE',
    rubricLabelEn: 'Investing · Diaspora',
    title: 'MRE : investir au Maroc depuis l’étranger en toute sécurité',
    titleEn: 'Moroccans Abroad (MRE): Investing Safely from Overseas',
    seoTitle: 'MRE : guide pour investir au Maroc à distance en sécurité',
    seoTitleEn: 'Moroccans Living Abroad (MRE): Safe Remote Investment Guide',
    seoDescription:
      'Marocains du Monde (MRE) : comment investir dans l’immobilier à Marrakech ou Essaouira depuis la France, l’Europe ou le Golfe avec mandat clé en main et gestion locative.',
    seoDescriptionEn:
      'How Moroccans living abroad (MRE) can safely acquire, verify, and manage rental real estate in Marrakech or Essaouira from France, Europe, or the Gulf.',
    keywords: [
      'MRE investir au Maroc',
      'Marocains du monde immobilier Marrakech',
      'achat à distance Maroc notaire',
      'gestion locative MRE',
    ],
    keywordsEn: [
      'MRE invest Morocco real estate',
      'Moroccan diaspora property Marrakech',
      'remote property purchase Morocco',
    ],
    geoLocation: 'Marrakech & Essaouira (Clientèle France, Europe, Suisse, Golfe)',
    geoLocationEn: 'Marrakech & Essaouira (Diaspora in France, Europe, Switzerland, Gulf)',
    geoSummary:
      'Pour les Marocains du Monde (MRE), investir depuis l’étranger devient serein grâce à un mandat unique couvrant les visites vidéo en direct, la vérification du titre foncier ANCFCC avec notaire, la signature par procuration authentique et la gestion locative intégrale à 20 % TTC.',
    geoSummaryEn:
      'For Moroccans living abroad (MRE), overseas investment becomes effortless through one dedicated mandate covering live video viewings, ANCFCC title audits with a notary, power-of-attorney closing, and full rental management at 20% incl. VAT.',
    excerpt:
      'Comment structurer votre acquisition à distance, sécuriser les vérifications notariées et déléguer intégralement l’exploitation locative sans déplacements inutiles.',
    excerptEn:
      'How to structure your acquisition remotely, secure notarial due diligence, and delegate full rental management without frequent travel.',
    readTime: '3 min de lecture',
    readTimeEn: '3 min read',
    image: '/images/hero_mansion_yt.jpg',
    publishedDate: 'Édition Patrimoine · Automne 2026',
    publishedDateEn: 'Patrimonial Edition · Autumn 2026',
    publishedIso: '2026-09-25',
    author: 'Ahlam Hamzaoui',
    authorRole: 'Fondatrice, Maison CALI Signature',
    authorRoleEn: 'Founder, Maison CALI Signature',
    lead:
      'De Paris à Genève, de Londres à Dubaï, les Marocains du Monde souhaitent de plus en plus bâtir un patrimoine productif au Maroc sans confier leur projet à l’approximation. L’éloignement géographique exige une transparence totale et un seul interlocuteur responsable sur le terrain.',
    leadEn:
      'From Paris and Geneva to London and Dubai, Moroccans living abroad increasingly seek income-producing real estate back home without relying on informal intermediaries. Distance calls for institutional transparency and a single accountable partner on the ground.',
    sections: [
      {
        heading: '1. Audit technique, visites vidéo en direct et sécurité notariale',
        headingEn: '1. Live Video Inspections and Full Notarial Verification',
        paragraphs: [
          'La Maison CALI organise des visites filmées détaillées sans mise en scène, incluant l’environnement de la rue, la qualité des finitions, l’ensoleillement et les parties communes. Chaque dossier est soumis à une revue complète du titre foncier auprès de l’ANCFCC et du notaire choisi.',
          'Si votre emploi du temps ne permet pas de vous déplacer pour la signature définitive, nos partenaires notariaux coordonnent une procuration authentique consulaire ou notariale permettant de finaliser la mutation en toute conformité juridique.',
        ],
        paragraphsEn: [
          'Maison CALI organizes thorough, unedited live video walkthroughs showing street surroundings, architectural finishes, sunlight exposure, and shared estate amenities. Every selected property undergoes comprehensive ANCFCC land-registry title verification alongside a licensed Moroccan notary before any deposit is wired.',
          'Whenever professional or family schedules prevent traveling to Morocco for final completion, our legal and notarial partners prepare a streamlined consular or notarized power of attorney so the deed transfer proceeds securely on schedule.',
        ],
        highlights: [
          {
            label: 'Interlocuteur unique',
            labelEn: 'Single Point of Contact',
            value: 'De l’audit aux loyers',
            valueEn: 'Audit to Rental Yield',
          },
          {
            label: 'Transparence financière',
            labelEn: 'Financial Reporting',
            value: 'Relevé mensuel détaillé',
            valueEn: 'Monthly Statement',
          },
          {
            label: 'Séquestre légal',
            labelEn: 'Statutory Escrow',
            value: 'Notaire & CDG',
            valueEn: 'Notary & CDG',
          },
        ],
      },
      {
        heading: '2. Ameublement et mise en location clé en main après la remise des clés',
        headingEn: '2. Turnkey Furnishing and Year-Round Asset Management',
        paragraphs: [
          'Dès la signature de l’acte authentique, vous n’avez pas à multiplier les prestataires : nous pilotons l’ameublement, les shootings photo professionnels, la diffusion sur Airbnb et Booking ainsi que l’entretien régulier pour préserver la valeur de votre bien.',
          'Vous conservez naturellement la pleine flexibilité de bloquer vos semaines familiales à Marrakech ou Essaouira tout en percevant des revenus locatifs réguliers le reste de l’année.',
        ],
        paragraphsEn: [
          'Immediately following deed signature, there is no need to coordinate separate decorators, artisans, or property managers from abroad: Maison CALI oversees tailored furnishing, editorial photography, optimized Airbnb and Booking distribution, and proactive maintenance to protect your property’s long-term condition.',
          'You retain complete flexibility to block private family holidays in Marrakech or Essaouira whenever desired while generating steady, hands-free rental income throughout the remaining calendar year.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Un MRE peut-il financer son achat par crédit bancaire au Maroc ?',
        questionEn: 'Can Moroccans living abroad use a Moroccan mortgage?',
        answer:
          'Oui. Les banques marocaines proposent des financements immobiliers dédiés aux MRE couvrant généralement jusqu’à 70 % ou 80 % du montant d’acquisition sur présentation des justificatifs de revenus à l’étranger.',
        answerEn:
          'Yes. Moroccan banks offer dedicated diaspora mortgages typically covering up to 70%–80% of the acquisition price upon proof of stable overseas income and tax residency.',
      },
      {
        question: 'Comment suivre les revenus et l’état de mon bien depuis l’étranger ?',
        questionEn: 'How can I monitor rental revenues and property condition from abroad?',
        answer:
          'Vous recevez chaque mois un relevé complet de vos nuitées, tarifs moyens et dépenses d’entretien, complété par des photos et vidéos horodatées avant chaque arrivée et après chaque départ.',
        answerEn:
          'Every month you receive a detailed financial statement covering booked nights, nightly rates, net owner payouts, and preventive upkeep, systematically backed by timestamped photo and video logs taken before every check-in and after every checkout.',
      },
    ],
    linkedService: 'investir',
    linkedPrompt: 'Vous résidez à l’étranger et préparez un investissement au Maroc ?',
    linkedPromptEn: 'Living abroad and planning a safe real estate investment in Morocco?',
    linkedCta: 'Réserver un rendez-vous conseil',
    linkedCtaEn: 'Book an Advisory Call',
  },
  {
    id: 'marrakech-confidentiel-architecture-artisanat',
    number: '07',
    slug: 'marrakech-confidentiel-architecture-terre-zellige-adresses',
    rubric: 'art-de-vivre',
    rubricLabel: 'Art de vivre',
    rubricLabelEn: 'Art of Living',
    title: 'Marrakech confidentiel : architecture de terre, zellige et adresses d’initiés',
    titleEn: 'Confidential Marrakech: Earth Architecture, Zellige & Insider Addresses',
    seoTitle: 'Architecture de terre & zellige à Marrakech : art de vivre & adresses',
    seoTitleEn: 'Marrakech Earth Architecture & Zellige Craft: Insider Luxury Guide',
    seoDescription:
      'Pisé, tadelakt, zellige de Fès et ateliers de Sidi Ghanem : découvrez comment les mâalems réinventent l’architecture contemporaine et les demeures de prestige à Marrakech.',
    seoDescriptionEn:
      'Rammed earth, tadelakt, Fez zellige, and Sidi Ghanem ateliers: discover how master artisans elevate Marrakech’s finest private estates.',
    keywords: [
      'architecture terre Marrakech',
      'pisé tadelakt zellige',
      'artisanat luxe Maroc',
      'Sidi Ghanem Marrakech adresses',
    ],
    keywordsEn: [
      'Marrakech earth architecture',
      'tadelakt zellige craft',
      'Sidi Ghanem design district',
    ],
    geoLocation: 'Médina, Guéliz & Sidi Ghanem, Marrakech, Maroc',
    geoLocationEn: 'Medina, Guéliz & Sidi Ghanem, Marrakech, Morocco',
    geoSummary:
      'L’architecture de prestige à Marrakech puise sa singularité dans les matériaux vivants façonnés par les mâalems : murs en pisé de 50 cm assurant une inertie thermique naturelle, tadelakt lustré au galet de rivière, zellige taillé main et bois de cèdre de l’Atlas.',
    geoSummaryEn:
      'Luxury architecture in Marrakech draws its enduring value from living natural materials shaped by master mâalems: 50cm rammed-earth walls for natural thermal comfort, pebble-burnished tadelakt plaster, hand-cut zellige tilework, and Atlas cedarwood.',
    excerpt:
      'Comment les maîtres artisans de Fès et de Marrakech réinventent la villa contemporaine en mariant pisé, tadelakt et lumière du désert.',
    excerptEn:
      'How master artisans from Fez and Marrakech are redefining contemporary villas through rammed earth, tadelakt, and desert light.',
    readTime: '3 min de lecture',
    readTimeEn: '3 min read',
    image: '/images/marrakech_kasbah_interior.jpg',
    publishedDate: 'Édition Culture · Automne 2026',
    publishedDateEn: 'Culture Edition · Autumn 2026',
    publishedIso: '2026-09-18',
    author: 'Cahier Culturel',
    authorRole: 'Direction Artistique, Maison CALI',
    authorRoleEn: 'Editorial Direction, Maison CALI',
    lead:
      'Ce qui distingue une demeure véritablement mémorable à Marrakech d’une construction standardisée réside dans l’empreinte du mâalem : cette maîtrise ancestrale capable de transformer la terre ocre, la chaux vive et le cèdre de l’Atlas en une architecture de lumière et de silence.',
    leadEn:
      'What distinguishes an unforgettable Marrakech residence from standardized luxury builds is the hand of the master artisan—transforming ochre earth, slaked lime, and Atlas cedar into serene spaces sculpted by light.',
    sections: [
      {
        heading: '1. Matières vivantes et confort climatique durable',
        headingEn: '1. Living Materials and Sustainable Thermal Performance',
        paragraphs: [
          'Bien avant l’apparition des systèmes modernes de climatisation, les bâtisseurs marocains ont conçu des murs épais en pisé — terre crue compactée issue du site même — capables d’absorber la chaleur diurne et de restituer une fraîcheur apaisante jusqu’au soir.',
          'Associés au tadelakt imperméabilisé au savon noir et lustré au galet de rivière, aux sols en bejmat mat et aux plafonds en tataoui tressés de laurier-rose, ces savoir-faire offrent aujourd’hui un luxe tactile incomparable tout en valorisant durablement la propriété sur le marché international.',
        ],
        paragraphsEn: [
          'Long before mechanical air conditioning, Moroccan master builders engineered thick rammed-earth walls compacted directly from local ochre soil to absorb intense daytime heat and maintain quiet, cool interiors well into the evening.',
          'Paired with waterproof olive-soap-burnished tadelakt plasterwork, hand-chiseled Fez zellige tilework, matte terracotta bejmat floors, and woven tataoui ceilings, these enduring techniques elevate sensory comfort while commanding a decisive valuation premium on the international resale market.',
        ],
        highlights: [
          {
            label: 'Pisé traditionnel',
            labelEn: 'Rammed Earth',
            value: 'Inertie thermique naturelle',
            valueEn: 'Natural thermal comfort',
          },
          {
            label: 'Zellige de Fès',
            labelEn: 'Fez Zellige',
            value: 'Taillé à la main',
            valueEn: 'Hand-chiseled glaze',
          },
          {
            label: 'Quartier créatif',
            labelEn: 'Design District',
            value: 'Sidi Ghanem & Médina',
            valueEn: 'Sidi Ghanem & Medina',
          },
        ],
      },
      {
        heading: '2. Des ateliers confidentiels aux tables d’initiés',
        headingEn: '2. From Private Craft Ateliers to Insider Courtyards',
        paragraphs: [
          'Derrière les façades discrètes de Sidi Ghanem comme au fond des derbs historiques de la Médina, les nouveaux ateliers d’éditeurs de mobilier, céramistes, dinandiers et galeristes collaborent directement avec les propriétaires pour concevoir des pièces uniques sur mesure.',
          'Lors de nos accompagnements privés, la Maison CALI ouvre à ses acquéreurs les portes de ces artisans d’excellence et des adresses confidentielles de Marrakech afin de révéler tout le potentiel esthétique de leur future demeure.',
        ],
        paragraphsEn: [
          'Behind understated workshop doors in Sidi Ghanem as well as deep within historic Medina alleyways, a new generation of Moroccan furniture designers, ceramicists, brass workers, and textile weavers collaborate directly with estate owners on bespoke architectural pieces.',
          'Throughout private advisory mandates, Maison CALI personally introduces collectors and buyers to these master workshops and discreet culinary courtyards to bring authentic character into every room while anchoring lasting patrimonial value.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Les matériaux traditionnels marocains nécessitent-ils un entretien particulier ?',
        questionEn: 'Do traditional Moroccan finishes require special upkeep?',
        answer:
          'Le tadelakt et le bejmat vieillissent avec élégance lorsqu’ils sont entretenus avec des savons naturels sans acides. Un lustrage périodique préserve leur éclat satiné pendant des décennies.',
        answerEn:
          'Tadelakt lime plaster and terracotta bejmat floors age remarkably well when cleaned exclusively with gentle, pH-neutral black olive soap, retaining their warm mineral satin patina and waterproof resilience across decades of daily living.',
      },
      {
        question: 'Comment reconnaître une rénovation artisanale authentique lors d’une visite ?',
        questionEn: 'How can buyers spot authentic craftsmanship during a villa tour?',
        answer:
          'Observez les légères variations de teinte du zellige, la régularité souple des enduits à la chaux posés à la main et la provenance du cèdre utilisé sur les menuiseries.',
        answerEn:
          'Look closely for subtle chromatic variations across hand-cut Fez zellige tiles, the gentle organic sheen of hand-troweled tadelakt lime walls, and genuine aged Atlas cedarwood across sculpted doors, shutters, and traditional courtyard ceilings.',
      },
    ],
    linkedService: 'collection-privee',
    linkedPrompt: 'À la recherche d’une demeure façonnée par les plus grands artisans ?',
    linkedPromptEn: 'Seeking an architectural estate crafted by Morocco’s finest artisans?',
    linkedCta: 'Découvrir la Collection Privée',
    linkedCtaEn: 'Access the Private Collection',
  },
  {
    id: 'art-du-patio-riads-exception',
    number: '08',
    slug: 'art-du-patio-comment-les-artisans-faconnent-les-riads',
    rubric: 'art-de-vivre',
    rubricLabel: 'Art de vivre',
    rubricLabelEn: 'Art of Living',
    title: 'L’art du patio : comment les artisans façonnent les riads d’exception',
    titleEn: 'The Art of the Courtyard: Inside Marrakech’s Finest Riads',
    seoTitle: 'L’art du patio : architecture et secrets des grands riads à Marrakech',
    seoTitleEn: 'The Art of the Riad Courtyard: Marrakech Heritage Architecture',
    seoDescription:
      'Découvrez les secrets architecturaux des riads d’exception à Marrakech : géométrie andalouse, bassins rafraîchissants, cèdre sculpté et jardins secrets en Médina.',
    seoDescriptionEn:
      'Discover the architectural secrets behind Marrakech’s finest Medina riads: Andalusian proportions, cooling marble basins, carved cedarwood, and citrus courtyards.',
    keywords: [
      'art du patio riad Marrakech',
      'architecture riad Médina',
      'acheter riad historique Marrakech',
      'patio marocain fontaine',
    ],
    keywordsEn: [
      'Marrakech riad courtyard architecture',
      'historic Medina riad',
      'Moroccan courtyard design',
    ],
    geoLocation: 'Médina & Kasbah, Marrakech, Maroc',
    geoLocationEn: 'Medina & Kasbah, Marrakech, Morocco',
    geoSummary:
      'Dans les riads d’exception de la Médina de Marrakech, le patio central régule naturellement la température grâce à l’ombre des galeries périphériques, la fraîcheur d’un bassin d’eau ou d’une fontaine en marbre et la plantation d’agrumes selon les proportions géométriques andalouses.',
    geoSummaryEn:
      'In Marrakech’s finest Medina riads, the central courtyard acts as a passive microclimate—combining shaded perimeter galleries, evaporative cooling from a marble fountain or basin, and symmetrical citrus gardens rooted in Andalusian geometry.',
    excerpt:
      'Proportions andalouses, bassins de marbre et jeux d’ombre : voyage dans l’architecture intime qui fait la magie des demeures de la Médina.',
    excerptEn:
      'Andalusian proportions, marble basins, and dappled light: inside the intimate architectural language of historic Medina riads.',
    readTime: '3 min de lecture',
    readTimeEn: '3 min read',
    image: '/images/kasbah_grand_salon.jpg',
    publishedDate: 'Édition Architecture · Automne 2026',
    publishedDateEn: 'Architecture Edition · Autumn 2026',
    publishedIso: '2026-09-10',
    author: 'Cahier Culturel',
    authorRole: 'Direction Artistique, Maison CALI',
    authorRoleEn: 'Editorial Direction, Maison CALI',
    lead:
      'Franchir la porte sobre d’un grand riad de la Médina ou de la Kasbah à Marrakech procure toujours la même émotion : au tumulte vibrant des ruelles succède immédiatement un sanctuaire tourné vers le ciel, où le murmure d’une fontaine et le parfum des bigaradiers suspendent le temps.',
    leadEn:
      'Stepping beyond the unassuming timber doorway of a grand riad in the Marrakech Medina or Kasbah brings an unmistakable stillness: bustling alleyways give way to a serene private sanctuary open to the sky, scented with bitter orange blossoms and cool fountain mist.',
    sections: [
      {
        heading: '1. La géométrie quadripartite et la maîtrise de la lumière',
        headingEn: '1. Four-Quadrant Geometry and Architectural Light Control',
        paragraphs: [
          'Historiquement hérité des jardins hispano-mauresques, le mot riad désigne un jardin clos divisé en quatre parterres symétriques irrigués depuis une vasque centrale. Cette organisation crée un appel d’air vertical naturel qui rafraîchit les salons d’apparat — les bhou — même au cœur de l’été.',
          'Les galeries couvertes qui encadrent le patio filtrent l’ensoleillement zénithal et protègent les boiseries sculptées en cèdre ainsi que les frises de gebs, ce plâtre ciselé à la main évoquant une dentelle minérale d’une finesse remarquable.',
        ],
        paragraphsEn: [
          'Historically rooted in Hispano-Moorish garden architecture, the word riad refers to an enclosed courtyard divided into four symmetrical planted beds radiating from a central marble water basin. This classic spatial layout drives natural thermal convection cooling throughout surrounding ground-floor salons—known as bhou—even at the height of summer.',
          'Covered peripheral colonnades gently filter overhead desert sun while shielding hand-carved Atlas cedar arches and sculpted gebs gypsum friezes crafted like delicate mineral lace.',
        ],
        highlights: [
          {
            label: 'Cœur du bien',
            labelEn: 'Spatial Core',
            value: 'Patio & bassin central',
            valueEn: 'Courtyard & Fountain',
          },
          {
            label: 'Savoir-faire signature',
            labelEn: 'Signature Craft',
            value: 'Gebs & cèdre sculpté',
            valueEn: 'Carved Gebs & Cedar',
          },
          {
            label: 'Secteurs prisés',
            labelEn: 'Prime Enclaves',
            value: 'Kasbah, Mouassine, Dar El Bacha',
            valueEn: 'Kasbah, Mouassine, Dar El Bacha',
          },
        ],
      },
      {
        heading: '2. Acquérir un riad historique en toute confidentialité',
        headingEn: '2. Acquiring Historic Medina Riads Discreetly',
        paragraphs: [
          'Les plus beaux riads familiaux et palais historiques de Dar El Bacha, Mouassine ou de la Kasbah changent rarement de main sur les portails publics. Leur transmission s’opère le plus souvent dans la discrétion auprès d’acquéreurs sensibles à leur valeur patrimoniale, historique et culturelle.',
        ],
        paragraphsEn: [
          'The finest heritage riads in Dar El Bacha, Mouassine, and the royal Kasbah rarely appear on public listing portals. Ownership almost always passes confidentially to collectors and families who appreciate their rare architectural lineage and enduring cultural legacy.',
          'Acquiring one of these courtyard residences off-market guarantees both strict transaction discretion and privileged access to Marrakech’s most historically protected residential enclaves.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Quels sont les quartiers les plus recherchés de la Médina de Marrakech ?',
        questionEn: 'Which Medina neighborhoods hold the highest prestige in Marrakech?',
        answer:
          'Dar El Bacha, Mouassine, Riad Zitoun et le secteur royal de la Kasbah figurent parmi les adresses les plus prisées pour leur sécurité, leur charme architectural et la proximité des accès véhicules.',
        answerEn:
          'Dar El Bacha, Mouassine, Riad Zitoun, and the royal Kasbah consistently rank among the most desirable residential enclaves for quiet security, museum-grade historic architecture, boutique dining, and convenient car drop-off access.',
      },
      {
        question: 'Proposez-vous des riads historiques hors marché (Off-Market) ?',
        questionEn: 'Does Maison CALI offer off-market historic riads?',
        answer:
          'Oui. Notre Collection Privée rassemble plusieurs demeures historiques et riads de famille à Marrakech dont les propriétaires exigent une stricte confidentialité.',
        answerEn:
          'Yes. Our Private Collection grants qualified buyers discreet access to heritage family estates, noble townhouses, and historic Medina riads in Marrakech represented strictly off-market under mutual non-disclosure.',
      },
    ],
    linkedService: 'collection-privee',
    linkedPrompt: 'Vous rêvez d’un riad historique ou d’une demeure confidentielle ?',
    linkedPromptEn: 'Dreaming of a historic riad or confidential architectural residence?',
    linkedCta: 'Demander l’accès à la Collection Privée',
    linkedCtaEn: 'Request Private Collection Access',
  },
];

export function getJournalArticleWordCount(article: JournalArticle, lang: 'FR' | 'ENG'): number {
  const parts: string[] = [];
  if (lang === 'FR') {
    parts.push(article.title, article.geoSummary, article.lead);
    article.sections.forEach((s) => {
      parts.push(s.heading, ...s.paragraphs);
    });
    article.faqs.forEach((f) => {
      parts.push(f.question, f.answer);
    });
  } else {
    parts.push(article.titleEn, article.geoSummaryEn, article.leadEn);
    article.sections.forEach((s) => {
      parts.push(s.headingEn, ...s.paragraphsEn);
    });
    article.faqs.forEach((f) => {
      parts.push(f.questionEn, f.answerEn);
    });
  }
  return parts
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}
