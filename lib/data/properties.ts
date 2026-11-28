import { Property } from '@/types/property';

export const ALL_OPTIONS = [
  'Rénové',
  'Meublé',
  'Gardien',
  'Digicode',
  'Interphone',
  'Ascenseur',
  'Cave',
  'Alarme',
  'Accès handicapé',
  'Calme',
  'Vue dégagée',
  'Climatisation',
  'Piscine',
  'Cheminée',
  'TV',
  'Four',
  'Lave-vaisselle',
  'Micro-ondes',
  'Placards',
  'Téléphone',
  'Congélateur',
  'Proche du lac',
  'Proche du tennis',
  'Proche des pistes de ski',
] as const;

export const PROPERTIES_DATA: Property[] = [
  {
    id: 'cali-001',
    reference: 'CS-MRK-084',
    title: 'Palais Kasbah des Cimes — Palmeraie',
    titleEn: 'Kasbah des Cimes Palace — Palmeraie',
    city: 'Marrakech',
    district: 'La Palmeraie',
    type: 'Villa',
    priceEUR: 4250000,
    priceMAD: 45900000,
    bedrooms: 7,
    bathrooms: 8,
    surface: 950,
    landSurface: 12000,
    shortDescription:
      'Demeure princière entourée d’un parc centenaire d’oliviers avec vue panoramique sur la chaîne de l’Atlas.',
    shortDescriptionEn:
      'Princely estate surrounded by century-old olive groves with panoramic views of the Atlas mountain range.',
    fullDescription:
      'Située dans la zone la plus préservée de la Palmeraie de Marrakech, cette propriété d’exception conjugue architecture arabo-andalouse et prestations contemporaines de grand luxe. Elle dispose d’un vaste salon cathédrale avec cheminée en pierre taillée, de sept suites avec patios privatifs, d’un spa avec hammam traditionnel en marbre de Carrare et d’un bassin de nage de 25 mètres.',
    fullDescriptionEn:
      'Located in the most preserved sanctuary of Marrakech’s Palmeraie, this trophy estate combines Moorish-Andalusian craftsmanship with world-class contemporary comforts. Featuring soaring reception halls with hand-carved stone fireplaces, seven suites with private riad courtyards, a Carrara marble traditional hammam spa, and a 25-meter heated swimming pool.',
    image: '/images/kasbah_palace_pool.jpg',
    gallery: [
      '/images/kasbah_palace_pool.jpg',
      '/images/kasbah_golden_facade.jpg',
      '/images/kasbah_atlas_view.jpg',
      '/images/kasbah_grand_salon.jpg',
    ],
    options: [
      'Rénové',
      'Meublé',
      'Gardien',
      'Alarme',
      'Calme',
      'Vue dégagée',
      'Climatisation',
      'Piscine',
      'Cheminée',
      'Placards',
      'Proche du tennis',
      'Four',
      'Lave-vaisselle',
    ],
    isFeatured: true,
    yearBuilt: 2022,
  },
  {
    id: 'cali-002',
    reference: 'CS-MRK-112',
    title: 'Villa Minimaliste Horizon — Route de l’Ourika',
    titleEn: 'Horizon Minimalist Villa — Ourika Road',
    city: 'Marrakech',
    district: 'Ourika',
    type: 'Villa',
    priceEUR: 2800000,
    priceMAD: 30240000,
    bedrooms: 5,
    bathrooms: 6,
    surface: 680,
    landSurface: 5500,
    shortDescription:
      'Chef-d’œuvre d’architecture contemporaine en pisé et verre avec piscine miroir et patio d’eau.',
    shortDescriptionEn:
      'Masterpiece of contemporary rammed-earth and glass architecture with infinity reflection pool and water patio.',
    fullDescription:
      'Conçue par un architecte de renommée internationale, cette villa s’efface dans la nature tout en offrant des volumes spectaculaires. Grandes baies vitrées toute hauteur, sol en travertin poli, cuisine Boffi équipée, salon d’été encastré dans la terrasse extérieure et suites ouvertes sur un verger privatif.',
    fullDescriptionEn:
      'Envisioned by an internationally renowned architect, this villa dissolves into nature while offering breathtaking proportions. Full-height pocket glass walls, polished travertine flooring, chef’s Boffi kitchen, sunken outdoor fire lounge, and master suites opening to an aromatic citrus orchard.',
    image: '/images/horizon_villa_pool.jpg',
    gallery: [
      '/images/horizon_villa_pool.jpg',
      '/images/horizon_villa_facade.jpg',
      '/images/horizon_villa_interior.jpg',
      '/images/horizon_villa_suite.jpg',
    ],
    options: [
      'Rénové',
      'Meublé',
      'Gardien',
      'Digicode',
      'Interphone',
      'Alarme',
      'Calme',
      'Vue dégagée',
      'Climatisation',
      'Piscine',
      'Cheminée',
      'TV',
      'Four',
      'Lave-vaisselle',
      'Micro-ondes',
      'Placards',
    ],
    isFeatured: true,
    yearBuilt: 2024,
  },
  {
    id: 'cali-003',
    reference: 'CS-MRK-041',
    title: 'Penthouse d’Exception — L’Hivernage',
    titleEn: 'Exceptional Penthouse — L’Hivernage',
    city: 'Marrakech',
    district: 'L’Hivernage',
    type: 'Penthouse',
    priceEUR: 3200000,
    priceMAD: 34560000,
    bedrooms: 4,
    bathrooms: 5,
    surface: 460,
    shortDescription:
      'Penthouse triplex d’exception avec terrasse panoramique suspendue face aux cimes enneigées de l’Atlas.',
    shortDescriptionEn:
      'Exceptional triplex penthouse with a suspended terrace commanding panoramic views over the snow-capped Atlas.',
    fullDescription:
      'Au sommet d’un des immeubles les plus prestigieux de l’Hivernage à Marrakech, ce penthouse offre 200 m² de terrasses privatives avec jacuzzi face à l’Atlas. Ascenseur privatif codé, domotique intégrale, marbre Statuario et cave à vin climatisée.',
    fullDescriptionEn:
      'Crowning one of L’Hivernage’s most distinguished buildings in Marrakech, this penthouse boasts 200 sqm of private terraces with an Atlas-facing jacuzzi and lush gardens. Direct private keyed elevator, comprehensive smart-home automation, Statuario marble, and climate-controlled wine cellar.',
    image: '/images/hero_mansion_yt.jpg',
    gallery: [
      '/images/hero_mansion_yt.jpg',
      '/images/horizon_villa_suite.jpg',
      '/images/luxury_villa.jpg',
    ],
    options: [
      'Rénové',
      'Meublé',
      'Gardien',
      'Digicode',
      'Interphone',
      'Ascenseur',
      'Cave',
      'Alarme',
      'Accès handicapé',
      'Calme',
      'Vue dégagée',
      'Climatisation',
      'Cheminée',
      'TV',
      'Four',
      'Lave-vaisselle',
      'Micro-ondes',
      'Placards',
    ],
    isFeatured: true,
    yearBuilt: 2023,
  },
  {
    id: 'cali-004',
    reference: 'CS-MRK-019',
    title: 'Demeure Andalouse Les Palmiers — Palmeraie Est',
    titleEn: 'Les Palmiers Andalusian Estate — Eastern Palmeraie',
    city: 'Marrakech',
    district: 'La Palmeraie',
    type: 'Villa',
    priceEUR: 4800000,
    priceMAD: 51840000,
    bedrooms: 6,
    bathrooms: 7,
    surface: 820,
    landSurface: 4200,
    shortDescription:
      'Propriété de haute représentation dans l’enclave la plus secrète de la Palmeraie.',
    shortDescriptionEn:
      'High-representation stately residence set within the most secluded sanctuary of the Palmeraie.',
    fullDescription:
      'Bâtie sur un parc clos et arboré de palmiers et d’oliviers séculaires dans la Palmeraie de Marrakech, cette demeure offre de grands salons de réception, un patio andalou avec fontaine en zellige sculpté, un pavillon d’invités indépendant et un système de sécurité périmétrique certifié.',
    fullDescriptionEn:
      'Set within a private secured park of palms and ancient olive trees in Marrakech’s Palmeraie, this stately mansion offers majestic reception salons, an Andalusian courtyard garden with hand-carved zellige fountains, an independent guest lodge, and certified perimeter security.',
    image: '/images/kasbah_golden_facade.jpg',
    gallery: [
      '/images/kasbah_golden_facade.jpg',
      '/images/marrakech_kasbah_facade.jpg',
      '/images/hero_marrakech.jpg',
    ],
    options: [
      'Rénové',
      'Gardien',
      'Alarme',
      'Calme',
      'Vue dégagée',
      'Climatisation',
      'Piscine',
      'Cheminée',
      'Placards',
      'Cave',
      'Four',
      'Lave-vaisselle',
      'Proche du tennis',
    ],
    isFeatured: true,
    yearBuilt: 2021,
  },
  {
    id: 'cali-005',
    reference: 'CS-MRK-033',
    title: 'Riad Dar Al-Noor — Médina Historique (Kaat Benahid)',
    titleEn: 'Dar Al-Noor Riad — Historic Medina (Kaat Benahid)',
    city: 'Marrakech',
    district: 'Médina',
    type: 'Riad',
    priceEUR: 1650000,
    priceMAD: 17820000,
    bedrooms: 6,
    bathrooms: 6,
    surface: 420,
    shortDescription:
      'Riad d’art du XVIIe siècle restauré avec cour intérieure arborée, piscine chauffée et rooftop vue Koutoubia.',
    shortDescriptionEn:
      '17th-century historic riad lovingly restored with shaded orange patio, heated plunge pool and Koutoubia view rooftop.',
    fullDescription:
      'Véritable havre de paix au cœur de la cité ocre, ce riad titré présente des plafonds peints en zouak d’origine, des boiseries en cèdre de l’Atlas et un patio central baigné de lumière avec orangers en fleurs. Terrasse panoramique à 360° avec cuisine d’été, solarium et espace bien-être.',
    fullDescriptionEn:
      'A true oasis in the heart of the red city, this titled riad features original historic zouak ceilings, Atlas cedar woodwork, and a sun-drenched central patio with blossoming orange trees. 360-degree panoramic terrace with summer kitchen, solarium, and private wellness retreat.',
    image: '/images/destination_rabat_1791478195245.jpg',
    gallery: [
      '/images/destination_rabat_1791478195245.jpg',
      '/images/hero_marrakech.jpg',
      '/images/luxury_villa.jpg',
    ],
    options: [
      'Rénové',
      'Meublé',
      'Gardien',
      'Interphone',
      'Alarme',
      'Calme',
      'Vue dégagée',
      'Climatisation',
      'Piscine',
      'Cheminée',
      'TV',
      'Placards',
    ],
    isFeatured: false,
    yearBuilt: 2020,
  },
  {
    id: 'cali-006',
    reference: 'CS-MRK-078',
    title: 'Appartement Contemporain d’Art — Guéliz Triangle d’Or',
    titleEn: 'Contemporary Art Apartment — Golden Triangle Guéliz',
    city: 'Marrakech',
    district: 'Guéliz',
    type: 'Appartement',
    priceEUR: 890000,
    priceMAD: 9612000,
    bedrooms: 3,
    bathrooms: 3,
    surface: 245,
    shortDescription:
      'Élégance urbaine et architecture d’inspiration contemporaine avec terrasse ensoleillée au cœur de Guéliz.',
    shortDescriptionEn:
      'Urban elegance with refined craftsmanship, bright open spaces, and sun-drenched private terrace in Guéliz.',
    fullDescription:
      'Situé dans une rue arborée et calme du Triangle d’Or de Guéliz à Marrakech, cet appartement traversant de 245 m² allie le charme des hauts plafonds aux équipements les plus modernes. Vaste double réception, suite parentale avec dressing sur-mesure et salle de bain en marbre noir Marquina.',
    fullDescriptionEn:
      'Nestled in a peaceful avenue in Marrakech’s coveted Guéliz Golden Triangle, this 245 sqm dual-aspect residence merges grand ceiling heights with state-of-the-art amenities. Double reception room, primary suite with bespoke walnut dressing room and Marquina black marble bath.',
    image: '/images/kasbah_grand_salon.jpg',
    gallery: [
      '/images/kasbah_grand_salon.jpg',
      '/images/horizon_villa_interior.jpg',
      '/images/luxury_villa.jpg',
    ],
    options: [
      'Rénové',
      'Gardien',
      'Digicode',
      'Interphone',
      'Ascenseur',
      'Cave',
      'Alarme',
      'Calme',
      'Climatisation',
      'Cheminée',
      'Four',
      'Lave-vaisselle',
      'Micro-ondes',
      'Placards',
    ],
    isFeatured: false,
    yearBuilt: 2023,
  },
  {
    id: 'cali-007',
    reference: 'CS-OFF-001',
    title: 'Domaine Secret de l’Amelkis — Collection Off-Market',
    titleEn: 'Secret Amelkis Estate — Off-Market Collection',
    city: 'Marrakech',
    district: 'Amelkis',
    type: 'OFF Market',
    priceEUR: 6200000,
    priceMAD: 66960000,
    bedrooms: 8,
    bathrooms: 9,
    surface: 1250,
    landSurface: 15000,
    shortDescription:
      'Propriété ultra-confidentielle en première ligne de golf avec héliport privé et spa complet.',
    shortDescriptionEn:
      'Ultra-confidential first-line golf estate featuring private helipad, indoor pool and bespoke wellness sanctuary.',
    fullDescription:
      'Ce domaine d’exception n’est divulgué que sur mandat privé et accord de confidentialité mutuel. Niché au sein d’une oasis privée sans aucun vis-à-vis, il comprend une villa de maître, deux pavillons d’invités, une piscine chauffée de 30m, un terrain de padel privé et une collection d’art intégrée.',
    fullDescriptionEn:
      'This exceptional trophy property is revealed strictly under private mandate and mutual non-disclosure agreement. Tucked in a secluded sanctuary with zero overlooking neighbors, it features a grand manor villa, two guest pavilions, a 30m heated swimming pool, private padel court, and integrated art installations.',
    image: '/images/luxury_villa_showcase_1791478175312.jpg',
    gallery: [
      '/images/luxury_villa_showcase_1791478175312.jpg',
      '/images/hero_marrakech_palace_1791478154071.jpg',
    ],
    options: [
      'Rénové',
      'Meublé',
      'Gardien',
      'Alarme',
      'Calme',
      'Vue dégagée',
      'Climatisation',
      'Piscine',
      'Cheminée',
      'Cave',
      'Proche du tennis',
      'Placards',
    ],
    isFeatured: true,
    isOffMarket: true,
    yearBuilt: 2025,
  },
  {
    id: 'cali-008',
    reference: 'CS-MRK-055',
    title: 'Villa d’Architecte Olympe — Targa',
    titleEn: 'Olympe Architectural Villa — Targa',
    city: 'Marrakech',
    district: 'Targa',
    type: 'Villa',
    priceEUR: 2450000,
    priceMAD: 26460000,
    bedrooms: 5,
    bathrooms: 5,
    surface: 580,
    landSurface: 1800,
    shortDescription:
      'Lignes géométriques pures, cour intérieure végétale et prestations domotiques d’avant-garde.',
    shortDescriptionEn:
      'Geometric purity, lush landscaped inner patio, and cutting-edge home automation in prestigious Targa, Marrakech.',
    fullDescription:
      'Propriété contemporaine neuve au cœur du secteur résidentiel calme de Targa à Marrakech. Panneaux photovoltaïques intégrés, piscine à débordement au sel, suite master avec terrasse privative et garage sous-terrain pour 4 véhicules.',
    fullDescriptionEn:
      'Brand-new contemporary estate in the premier residential enclave of Targa, Marrakech. Integrated solar power system, salt-water infinity pool, master sanctuary with private terrace, and secure subterranean 4-vehicle showroom garage.',
    image: '/images/marrakech_villa_pool.jpg',
    gallery: [
      '/images/marrakech_villa_pool.jpg',
      '/images/marrakech_modern_garden.jpg',
      '/images/luxury_villa.jpg',
    ],
    options: [
      'Rénové',
      'Gardien',
      'Digicode',
      'Interphone',
      'Alarme',
      'Accès handicapé',
      'Calme',
      'Vue dégagée',
      'Climatisation',
      'Piscine',
      'Cheminée',
      'Cave',
      'Placards',
    ],
    isFeatured: false,
    yearBuilt: 2024,
  },
  {
    id: 'cali-009',
    reference: 'CS-MRK-201',
    title: 'Terrain Constructible d’Exception — Route d’Amizmiz',
    titleEn: 'Exceptional Building Land — Amizmiz Road',
    city: 'Marrakech',
    district: 'Amizmiz',
    type: 'Terrains',
    priceEUR: 1350000,
    priceMAD: 14580000,
    bedrooms: 0,
    bathrooms: 0,
    surface: 0,
    landSurface: 25000,
    shortDescription:
      'Parcelle exclusive de 2,5 hectares titrée avec permis de construire pour domaine d’exception face à l’Atlas.',
    shortDescriptionEn:
      'Exclusive 2.5-hectare titled parcel with approved building permit for a luxury estate facing the snow-capped Atlas.',
    fullDescription:
      'Rare opportunité foncière à 18 minutes du centre de Guéliz. Végétation mature comprenant plus de 150 oliviers centenaires, raccordements eau et électricité réalisés, vue imprenable à 180° sur le massif de l’Atlas sans aucune servitude.',
    fullDescriptionEn:
      'Rare land opportunity situated 18 minutes from downtown Guéliz. Mature landscape featuring over 150 century-old olive trees, installed water and high-capacity electrical connections, and unhindered 180° views of the High Atlas.',
    image: '/images/hero_marrakech_palace_1791478154071.jpg',
    gallery: [
      '/images/hero_marrakech_palace_1791478154071.jpg',
      '/images/luxury_villa.jpg',
    ],
    options: ['Calme', 'Vue dégagée', 'Proche du lac', 'Proche du tennis'],
    isFeatured: false,
    yearBuilt: 2024,
  },
  {
    id: 'cali-010',
    reference: 'CS-MRK-099',
    title: 'Programme Neuf Les Terrasses de l’Atlas — Amelkis Golf',
    titleEn: 'Les Terrasses de l’Atlas New Development — Amelkis Golf',
    city: 'Marrakech',
    district: 'Amelkis',
    type: 'Projets neufs',
    priceEUR: 1150000,
    priceMAD: 12420000,
    bedrooms: 3,
    bathrooms: 3,
    surface: 210,
    shortDescription:
      'Résidence d’architecte intimiste avec concierge 24/7, salle de sport privée et vues sur le golf et l’Atlas.',
    shortDescriptionEn:
      'Intimate boutique development featuring 24/7 concierge, private gym, and golf and Atlas mountain views.',
    fullDescription:
      'Programme ultra-confidentiel de 12 appartements seulement au cœur d’Amelkis à Marrakech, au design épuré signé par un grand atelier d’architecture. Isolation phonique et thermique haut de gamme, matériaux nobles (noyer d’Amérique, pierre de Taza), terrasses profondes plein sud face aux montagnes.',
    fullDescriptionEn:
      'Ultra-exclusive boutique collection of just 12 apartments in Amelkis, Marrakech, designed by a leading architectural studio. Superior thermal and acoustic acoustics, noble finishes (American walnut, honed Taza stone), and deep south-facing terraces overlooking the Atlas.',
    image: '/images/kasbah_palace_pool.jpg',
    gallery: [
      '/images/kasbah_palace_pool.jpg',
      '/images/villas_collection_privee.jpg',
    ],
    options: [
      'Gardien',
      'Digicode',
      'Interphone',
      'Ascenseur',
      'Cave',
      'Alarme',
      'Accès handicapé',
      'Calme',
      'Climatisation',
      'Placards',
      'Four',
      'Lave-vaisselle',
      'Micro-ondes',
    ],
    isFeatured: false,
    yearBuilt: 2025,
  },
  {
    id: 'cali-011',
    reference: 'CS-ESS-001',
    title: 'Les Portes de la Forêt — Essaouira (SAKKANE)',
    titleEn: 'Les Portes de la Forêt — Essaouira (SAKKANE)',
    city: 'Essaouira',
    district: 'Forêt Endémique & Littoral',
    type: 'Projets neufs',
    priceEUR: 370000,
    priceMAD: 4000000,
    bedrooms: 3,
    bathrooms: 3,
    surface: 170,
    landSurface: 1000,
    shortDescription:
      'Villas en lancement de commercialisation, maison témoin visitable sur rendez-vous. 16 villas de plain-pied signées SAKKANE entre forêt et océan.',
    shortDescriptionEn:
      'Villas at commercial launch, model home visitable by appointment. 16 single-level residences by SAKKANE nestled between forest and ocean.',
    fullDescription:
      `Une maison de plain-pied, entre la forêt et l’océan, où chaque détail a été pensé pour durer.

Villas en lancement de commercialisation — Maison témoin visitable sur rendez-vous. Ce projet exclusif de 16 villas de plain-pied est porté par la marque SAKKANE. Il se trouve au cœur d’une forêt endémique, à quelques minutes des plages et de la médina d’Essaouira.

• LES VILLAS :
– À partir de 4 000 000 DH
– À partir de 170 m² habitables, de plain-pied
– Terrains d’environ 1 000 m²
– Piscine privée de 7 × 3 m, terrasses et jardin paysager
– 3 chambres, dont une suite parentale avec dressing
– 3 salles de bains et des toilettes pour invités
– Salon, cuisine et salle à manger ouverts sur la piscine, arrière-cuisine
– Patio intérieur planté

• LES FINITIONS :
– Toutes les boiseries en chêne massif
– Fenêtres en acier, double vitrage
– Portail électrique
– Murs d’enceinte en pierre, entrée en arc traditionnel

• LA CONCEPTION :
L’architecture reprend la maison marocaine traditionnelle. Elle s’appuie sur la ventilation naturelle, l’isolation acoustique et thermique, des matériaux écologiques et des plantes locales. Vous gagnez en confort toute l’année, avec moins d’entretien.`,
    fullDescriptionEn:
      `A single-level home between forest and ocean, where every detail has been thoughtfully designed to endure.

Villas at commercial launch — Model home visitable by private appointment. This exclusive project of 16 single-level villas by SAKKANE sits in the heart of an endemic forest, just minutes from Essaouira's beaches and historic medina.

• THE VILLAS:
– Starting from 4,000,000 MAD
– From 170 sqm of single-level living space
– Landscaped plots of approximately 1,000 sqm
– Private 7 × 3 m swimming pool, terraces, and landscaped garden
– 3 bedrooms including a master suite with walk-in dressing room
– 3 bathrooms plus guest powder room
– Open-plan living room, kitchen, and dining area opening onto the pool, with utility scullery
– Landscaped interior patio

• FINISHES:
– Solid oak woodwork throughout
– Double-glazed steel-framed windows
– Automated electric gate
– Stone perimeter walls with traditional arched entrance

• ARCHITECTURE & DESIGN:
Inspired by traditional Moroccan domestic architecture, incorporating natural cross-ventilation, acoustic and thermal insulation, eco-conscious materials, and native flora for year-round comfort with minimal maintenance.`,
    image: '/assets/aistudio/WhatsApp_Image_2026-11-22_at_6.27.05_PM__8__cc22761a.jpeg',
    gallery: [
      '/assets/aistudio/WhatsApp_Image_2026-11-22_at_6.27.05_PM__8__cc22761a.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-11-22_at_6.27.05_PM__9__4d027812.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-11-22_at_6.27.05_PM__7__9d8453fb.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-11-22_at_6.27.05_PM__6__76d37339.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-11-22_at_6.27.05_PM__3__3757240b.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-11-22_at_6.27.05_PM__5__bc87d5c5.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-11-22_at_6.27.05_PM__4__50ccc315.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-11-22_at_6.27.05_PM__2__fa08b081.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-11-22_at_6.27.05_PM__1__a3a2ad03.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-11-22_at_6.27.05_PM_4b21131d.jpeg',
    ],
    options: [
      'Meublé',
      'Gardien',
      'Calme',
      'Vue dégagée',
      'Climatisation',
      'Piscine',
      'Placards',
      'Four',
      'Lave-vaisselle',
    ],
    isFeatured: true,
    yearBuilt: 2026,
  },
];
