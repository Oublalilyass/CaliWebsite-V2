'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Phone,
  Mail,
  MessageCircle,
  Instagram,
  Linkedin,
  Facebook,
  CheckCircle,
  Send,
  MapPin,
  Clock,
  Calendar,
  Building2,
  Key,
  Shield,
  Briefcase,
  Users,
  Check,
  ChevronDown,
} from 'lucide-react';
import { Language, translations } from '@/lib/translations';

export type ServiceType =
  | 'acquerir'
  | 'visite'
  | 'vendre'
  | 'collection-privee'
  | 'investir'
  | 'gestion-locative';

interface ContactFormProps {
  language: Language;
  activeService?: ServiceType;
  onServiceChange?: (service: ServiceType) => void;
  initialPropertyContext?: string;
}

export default function ContactForm({
  language,
  activeService = 'acquerir',
  onServiceChange,
  initialPropertyContext = '',
}: ContactFormProps) {
  const t = translations[language].contact;
  const isFR = language === 'FR';

  const [internalService, setInternalService] = useState<ServiceType>(activeService);
  const service = activeService || internalService;

  // Baseline Common Fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  // 1. Acquérir Fields
  const [buyCity, setBuyCity] = useState('Marrakech');
  const [buyType, setBuyType] = useState('Villa');
  const [buyBudget, setBuyBudget] = useState('1M€ - 2.5M€');
  const [buyUsage, setBuyUsage] = useState('Résidence principale');
  const [buyDelay, setBuyDelay] = useState('Moins de 3 mois');

  // 1b. Réserver une visite Fields
  const [visitPropertyCustom, setVisitPropertyCustom] = useState<string | null>(null);
  const visitProperty =
    visitPropertyCustom ??
    (initialPropertyContext || 'Les Portes de la Forêt — Essaouira (SAKKANE)');

  const [visitCityCustom, setVisitCityCustom] = useState<string | null>(null);
  const defaultCity = initialPropertyContext.toLowerCase().includes('marrakech')
    ? 'Marrakech'
    : 'Essaouira';
  const visitCity = visitCityCustom ?? defaultCity;

  const [visitDate, setVisitDate] = useState('');
  const [visitSlot, setVisitSlot] = useState('Après-midi (14h - 17h)');
  const [visitVisitors, setVisitVisitors] = useState('2 personnes');

  // 2. Vendre Fields
  const [sellCityDistrict, setSellCityDistrict] = useState('');
  const [sellType, setSellType] = useState('Villa');
  const [sellSurface, setSellSurface] = useState('');
  const [sellBedrooms, setSellBedrooms] = useState('4');
  const [sellPool, setSellPool] = useState<'oui' | 'non'>('oui');
  const [sellDelay, setSellDelay] = useState('Moins de 3 mois');

  // 3. Collection privée Fields
  const [offMarketCountry, setOffMarketCountry] = useState('France');
  const [offMarketType, setOffMarketType] = useState('Villa contemporaine');
  const [offMarketBudget, setOffMarketBudget] = useState('À partir de 2.5M€');
  const [offMarketDelay, setOffMarketDelay] = useState('Projet discrétionnaire');
  const [offMarketFunding, setOffMarketFunding] = useState('Fonds propres');

  // 4. Investir Fields
  const [investCountry, setInvestCountry] = useState('France');
  const [investProfile, setInvestProfile] = useState('Investisseur');
  const [investBudget, setInvestBudget] = useState('500k€ - 1M€');
  const [investObjective, setInvestObjective] = useState('Rendement locatif');
  const [investSlot, setInvestSlot] = useState('Visioconférence');

  // 5. Gestion locative Fields
  const [eventType, setEventType] = useState('Mariage');
  const [eventDate, setEventDate] = useState('');
  const [eventGuests, setEventGuests] = useState('50 à 100 invités');
  const [eventLodging, setEventLodging] = useState<'oui' | 'non'>('oui');
  const [eventLodgingCount, setEventLodgingCount] = useState('20 personnes');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSelectService = (newService: ServiceType) => {
    setInternalService(newService);
    if (onServiceChange) {
      onServiceChange(newService);
    }
  };

  const serviceOptions: { key: ServiceType; label: string; shortLabel: string; icon: any }[] = [
    {
      key: 'acquerir',
      label: isFR ? '1. Acquérir (Recherche & Mandat sur-mesure)' : '1. Acquire (Bespoke Search Mandate)',
      shortLabel: isFR ? 'Acquérir' : 'Acquire',
      icon: Key,
    },
    {
      key: 'visite',
      label: isFR ? '★ Réserver une visite (Maison témoin & Propriété)' : '★ Book a Visit (Showhouse & Villa)',
      shortLabel: isFR ? 'Réserver une visite' : 'Book a Visit',
      icon: Calendar,
    },
    {
      key: 'vendre',
      label: isFR ? '2. Vendre (Estimation confidentielle & Mandat)' : '2. Sell (Valuation & Exclusive Mandate)',
      shortLabel: isFR ? 'Vendre' : 'Sell',
      icon: Building2,
    },
    {
      key: 'collection-privee',
      label: isFR ? '3. Collection privée (Accès Off-Market confidentiel)' : '3. Private Collection (Off-Market)',
      shortLabel: isFR ? 'Collection privée' : 'Private Collection',
      icon: Shield,
    },
    {
      key: 'investir',
      label: isFR ? '4. Investir (Conseil patrimonial & Rentabilité)' : '4. Invest (Yield & Wealth)',
      shortLabel: isFR ? 'Investir' : 'Invest',
      icon: Briefcase,
    },
    {
      key: 'gestion-locative',
      label: isFR ? '5. Gestion locative & Événements' : '5. Rental Management & Events',
      shortLabel: isFR ? 'Gestion locative' : 'Rental Management',
      icon: Users,
    },
  ];

  // Build clean WhatsApp message based on active service
  const buildWhatsAppMessage = () => {
    let text = `Bonjour Ahlam (Cali Signature),\nJe vous contacte au sujet de : ${
      serviceOptions.find((s) => s.key === service)?.shortLabel || service
    }\n\n`;
    text += `• Nom : ${name || 'Non spécifié'}\n`;
    text += `• Téléphone : ${phone || 'Non spécifié'}\n`;
    text += `• Email : ${email || 'Non spécifié'}\n\n`;

    if (service === 'acquerir') {
      text += `[Cahier des charges Acquérir]\n`;
      text += `• Ville souhaitée : ${buyCity}\n`;
      text += `• Type de bien : ${buyType}\n`;
      text += `• Budget : ${buyBudget}\n`;
      text += `• Usage : ${buyUsage}\n`;
      text += `• Délai : ${buyDelay}\n`;
    } else if (service === 'visite') {
      text += `[Demande de Visite]\n`;
      text += `• Bien / Programme : ${visitProperty}\n`;
      text += `• Ville : ${visitCity}\n`;
      text += `• Date souhaitée : ${visitDate || 'À convenir'}\n`;
      text += `• Créneau : ${visitSlot}\n`;
      text += `• Visiteurs : ${visitVisitors}\n`;
    } else if (service === 'vendre') {
      text += `[Projet de Vente]\n`;
      text += `• Ville et quartier : ${sellCityDistrict || 'Non renseigné'}\n`;
      text += `• Type : ${sellType}\n`;
      text += `• Surface : ${sellSurface ? `${sellSurface} m²` : 'Non précisée'}\n`;
      text += `• Chambres : ${sellBedrooms}\n`;
      text += `• Piscine : ${sellPool}\n`;
      text += `• Délai de vente : ${sellDelay}\n`;
    } else if (service === 'collection-privee') {
      text += `[Accès Collection Privée Off-Market]\n`;
      text += `• Pays de résidence : ${offMarketCountry}\n`;
      text += `• Type recherché : ${offMarketType}\n`;
      text += `• Budget : ${offMarketBudget}\n`;
      text += `• Financement : ${offMarketFunding}\n`;
      text += `• Délai : ${offMarketDelay}\n`;
    } else if (service === 'investir') {
      text += `[Conseil Investissement & Patrimoine]\n`;
      text += `• Pays de résidence : ${investCountry}\n`;
      text += `• Profil : ${investProfile}\n`;
      text += `• Budget : ${investBudget}\n`;
      text += `• Objectif : ${investObjective}\n`;
      text += `• Créneau : ${investSlot}\n`;
    } else if (service === 'gestion-locative') {
      text += `[Gestion Locative & Événements]\n`;
      text += `• Type : ${eventType}\n`;
      text += `• Date souhaitée : ${eventDate || 'Flexible'}\n`;
      text += `• Invités : ${eventGuests}\n`;
      text += `• Hébergement : ${eventLodging === 'oui' ? `Oui (${eventLodgingCount})` : 'Non'}\n`;
    }

    if (message.trim()) {
      text += `\n• Message : ${message.trim()}\n`;
    }

    return encodeURIComponent(text);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 750);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-[#1c1917] text-[#f1ece2] relative overflow-hidden font-montserrat">
      {/* Background architectural ambiance */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <img
          src="/images/luxury_villa.jpg"
          alt=""
          className="w-full h-full object-cover filter blur-sm"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] font-semibold text-[var(--color-primary)] mb-3">
            <span className="w-6 h-[1px] bg-[var(--color-primary)]" />
            <span>{isFR ? 'FORMULAIRE DE CONTACT UNIQUE' : 'UNIFIED CONTACT INQUIRY'}</span>
          </div>
          <h2
            className="font-caudex text-3xl sm:text-5xl md:text-6xl font-normal leading-[1.15] text-white mb-5"
            style={{ color: '#FFFFFF' }}
          >
            {isFR ? 'Confiez Votre Projet à Notre Direction' : 'Entrust Your Project to Our Advisory'}
          </h2>
          <p className="text-stone-300 text-xs sm:text-sm font-light leading-relaxed max-w-2xl">
            {isFR
              ? 'Un interlocuteur unique pour l’ensemble de nos services : acquisition, réservation de visite, vente confidentielle, collection privée off-market, investissement patrimonial et conciergerie.'
              : 'A single point of contact for all services: acquisition, private tour booking, confidential sale, off-market collection, wealth investment, and luxury concierge.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Unified Dynamic Form */}
          <div className="lg:col-span-7 bg-[#292524]/95 backdrop-blur-md p-6 sm:p-9 md:p-10 rounded-sm border border-stone-700/70 shadow-2xl">
            {isSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-10 text-center space-y-5"
              >
                <div className="w-16 h-16 bg-[var(--color-primary)]/20 text-[var(--color-secondary)] rounded-full flex items-center justify-center mx-auto mb-3">
                  <CheckCircle size={36} />
                </div>
                <h3 className="font-caudex text-2xl sm:text-3xl font-medium text-white">
                  {isFR ? 'Votre demande a bien été enregistrée' : 'Inquiry Successfully Received'}
                </h3>
                <p className="text-stone-300 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
                  {isFR
                    ? 'Ahlam HAMZAOUI ou l’un de nos directeurs de clientèle vous contactera sous 2 heures avec la plus stricte discrétion.'
                    : 'Ahlam HAMZAOUI or a senior private client advisor will reach out within 2 hours with utmost discretion.'}
                </p>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={`https://wa.me/33745031294?text=${buildWhatsAppMessage()}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-6 py-3.5 bg-[#128C7E] hover:bg-[#075E54] text-white text-xs uppercase tracking-wider font-semibold rounded-xs transition-colors flex items-center justify-center gap-2 shadow-md"
                  >
                    <MessageCircle size={15} />
                    <span>{isFR ? 'Ouvrir sur WhatsApp (+33 7 45 03 12 94)' : 'Open via WhatsApp'}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setIsSuccess(false)}
                    className="w-full sm:w-auto px-6 py-3.5 bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs uppercase tracking-wider font-semibold rounded-xs transition-colors border border-stone-600"
                  >
                    {isFR ? 'Nouvelle demande' : 'New inquiry'}
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* 1. SERVICE SELECTOR (Interactive Dropdown & Quick Badges) */}
                <div className="space-y-3 pb-5 border-b border-stone-700/60">
                  <label className="block text-[11px] uppercase tracking-[0.2em] text-[#dfc282] font-semibold">
                    {isFR ? '1. Sélectionnez votre service' : '1. Select Your Service'} *
                  </label>

                  {/* Main Dropdown */}
                  <div className="relative">
                    <select
                      value={service}
                      onChange={(e) => handleSelectService(e.target.value as ServiceType)}
                      className="w-full bg-[#1c1917] border-2 border-[var(--color-primary)] text-stone-100 rounded-xs px-4 py-3.5 text-xs sm:text-sm font-medium focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)] cursor-pointer appearance-none pr-10 shadow-inner"
                    >
                      {serviceOptions.map((opt) => (
                        <option key={opt.key} value={opt.key}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--color-primary)]">
                      <ChevronDown size={18} />
                    </div>
                  </div>

                  {/* Quick-switch Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {serviceOptions.map((opt) => {
                      const isSelected = service === opt.key;
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => handleSelectService(opt.key)}
                          className={`px-3 py-1.5 text-[11px] uppercase tracking-wider rounded-xs border transition-all cursor-pointer flex items-center gap-1.5 ${
                            isSelected
                              ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)] font-semibold shadow-xs'
                              : 'bg-stone-900/80 text-stone-400 border-stone-800 hover:border-stone-600 hover:text-stone-200'
                          }`}
                        >
                          <opt.icon size={12} className={isSelected ? 'text-white' : 'text-stone-500'} />
                          <span>{opt.shortLabel}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. BASELINE CONTACT DETAILS (Always shown, clean & grouped) */}
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-stone-400 font-semibold mb-3">
                    {isFR ? '2. Vos Coordonnées' : '2. Contact Information'}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {/* Nom */}
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                        {t.name} *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder={isFR ? 'Ex: Charles de Montmirail' : 'e.g. John Sterling'}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-[#1c1917]/90 border border-stone-700 rounded-xs px-3.5 py-2.5 text-xs text-stone-100 placeholder-stone-600 focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                        {t.email} *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="contact@domaine.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-[#1c1917]/90 border border-stone-700 rounded-xs px-3.5 py-2.5 text-xs text-stone-100 placeholder-stone-600 focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                      />
                    </div>

                    {/* Téléphone / WhatsApp */}
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                        {isFR ? 'Téléphone / WhatsApp' : 'Phone / WhatsApp'} *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+33 6... / +212 6..."
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-[#1c1917]/90 border border-stone-700 rounded-xs px-3.5 py-2.5 text-xs text-stone-100 placeholder-stone-600 focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* 3. DYNAMIC SERVICE-SPECIFIC FIELDS */}
                <div className="pt-2">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#dfc282] font-semibold mb-3">
                    {isFR ? '3. Détails de Votre Demande' : '3. Inquiry Specifics'}
                  </p>

                  <AnimatePresence mode="wait">
                    
                    {/* CASE 1: ACQUÉRIR */}
                    {service === 'acquerir' && (
                      <motion.div
                        key="acquerir"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-4"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                          {/* Ville souhaitée */}
                          <div>
                            <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                              {isFR ? 'Ville souhaitée' : 'Target City'}
                            </label>
                            <select
                              value={buyCity}
                              onChange={(e) => setBuyCity(e.target.value)}
                              className="w-full bg-[#1c1917]/90 border border-stone-700 rounded-xs px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-[var(--color-primary)] transition-colors cursor-pointer"
                            >
                              <option value="Marrakech">Marrakech (Palmeraie, Hivernage, Guéliz)</option>
                              <option value="Essaouira">Essaouira (Front de mer & Forêt)</option>
                              <option value="Autre au Maroc">{isFR ? 'Autre région au Maroc' : 'Other region in Morocco'}</option>
                            </select>
                          </div>

                          {/* Type de bien */}
                          <div>
                            <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                              {isFR ? 'Type de bien' : 'Property Type'}
                            </label>
                            <select
                              value={buyType}
                              onChange={(e) => setBuyType(e.target.value)}
                              className="w-full bg-[#1c1917]/90 border border-stone-700 rounded-xs px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-[var(--color-primary)] transition-colors cursor-pointer"
                            >
                              <option value="Villa">{isFR ? 'Villa d’exception' : 'Luxury Villa'}</option>
                              <option value="Riad">{isFR ? 'Riad en Médina' : 'Medina Riad'}</option>
                              <option value="Appartement">{isFR ? 'Appartement / Penthouse' : 'Apartment / Penthouse'}</option>
                              <option value="Programme Neuf">{isFR ? 'Programme Neuf (VEFA)' : 'New Development'}</option>
                              <option value="Terrain">{isFR ? 'Terrain / Domaine' : 'Land Parcel / Estate'}</option>
                            </select>
                          </div>

                          {/* Budget */}
                          <div>
                            <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                              {isFR ? 'Budget indicatif' : 'Indicative Budget'}
                            </label>
                            <select
                              value={buyBudget}
                              onChange={(e) => setBuyBudget(e.target.value)}
                              className="w-full bg-[#1c1917]/90 border border-stone-700 rounded-xs px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-[var(--color-primary)] transition-colors cursor-pointer"
                            >
                              <option value="Moins de 500k €">{isFR ? 'Jusqu’à 500 000 €' : 'Up to €500,000'}</option>
                              <option value="500k€ - 1M€">500 000 € – 1 000 000 €</option>
                              <option value="1M€ - 2.5M€">1 000 000 € – 2 500 000 €</option>
                              <option value="2.5M€ - 5M€">2 500 000 € – 5 000 000 €</option>
                              <option value="Plus de 5M€">{isFR ? 'Plus de 5 000 000 €' : 'Over €5,000,000'}</option>
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {/* Usage */}
                          <div>
                            <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                              {isFR ? 'Usage prévu' : 'Intended Use'}
                            </label>
                            <select
                              value={buyUsage}
                              onChange={(e) => setBuyUsage(e.target.value)}
                              className="w-full bg-[#1c1917]/90 border border-stone-700 rounded-xs px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-[var(--color-primary)] transition-colors cursor-pointer"
                            >
                              <option value="Résidence principale">{isFR ? 'Résidence principale' : 'Primary Residence'}</option>
                              <option value="Résidence secondaire">{isFR ? 'Résidence secondaire' : 'Secondary Residence'}</option>
                              <option value="Investissement locatif">{isFR ? 'Investissement locatif & patrimonial' : 'Rental Investment & Wealth'}</option>
                            </select>
                          </div>

                          {/* Délai */}
                          <div>
                            <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                              {isFR ? 'Délai d’acquisition' : 'Acquisition Timeframe'}
                            </label>
                            <select
                              value={buyDelay}
                              onChange={(e) => setBuyDelay(e.target.value)}
                              className="w-full bg-[#1c1917]/90 border border-stone-700 rounded-xs px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-[var(--color-primary)] transition-colors cursor-pointer"
                            >
                              <option value="Immédiat">{isFR ? 'Immédiat' : 'Immediate'}</option>
                              <option value="Moins de 3 mois">{isFR ? 'Moins de 3 mois' : 'Under 3 months'}</option>
                              <option value="3 à 6 mois">{isFR ? '3 à 6 mois' : '3 to 6 months'}</option>
                              <option value="Plus de 6 mois">{isFR ? 'Plus de 6 mois' : 'Over 6 months'}</option>
                            </select>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* CASE 1b: RÉSERVER UNE VISITE */}
                    {service === 'visite' && (
                      <motion.div
                        key="visite"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-4"
                      >
                        <div className="p-3.5 bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/30 rounded-xs">
                          <p className="text-xs text-white font-medium flex items-center gap-2">
                            <Calendar size={14} className="text-[var(--color-primary)]" />
                            <span>
                              {isFR
                                ? 'Visite privée sur rendez-vous avec la direction Cali Signature'
                                : 'Private appointment tour with Cali Signature senior advisory'}
                            </span>
                          </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                          {/* Bien / Programme visé */}
                          <div className="sm:col-span-2">
                            <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                              {isFR ? 'Bien ou Programme concerné' : 'Target Property or Development'} *
                            </label>
                            <input
                              type="text"
                              required
                              value={visitProperty}
                              onChange={(e) => setVisitPropertyCustom(e.target.value)}
                              placeholder={isFR ? 'Ex: Les Portes de la Forêt — Essaouira (SAKKANE)' : 'e.g. Les Portes de la Forêt — Essaouira'}
                              className="w-full bg-[#1c1917]/90 border border-stone-700 rounded-xs px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                            />
                          </div>

                          {/* Ville */}
                          <div>
                            <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                              {isFR ? 'Ville' : 'City'}
                            </label>
                            <select
                              value={visitCity}
                              onChange={(e) => setVisitCityCustom(e.target.value)}
                              className="w-full bg-[#1c1917]/90 border border-stone-700 rounded-xs px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-[var(--color-primary)] transition-colors cursor-pointer"
                            >
                              <option value="Essaouira">Essaouira (Maison témoin)</option>
                              <option value="Marrakech">Marrakech</option>
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          {/* Date souhaitée */}
                          <div>
                            <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                              {isFR ? 'Date ou période souhaitée' : 'Preferred Date / Period'}
                            </label>
                            <input
                              type="text"
                              value={visitDate}
                              onChange={(e) => setVisitDate(e.target.value)}
                              placeholder={isFR ? 'Ex: Samedi 12 Décembre ou Flexible' : 'e.g. Next Saturday or Flexible'}
                              className="w-full bg-[#1c1917]/90 border border-stone-700 rounded-xs px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                            />
                          </div>

                          {/* Créneau horaire */}
                          <div>
                            <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                              {isFR ? 'Créneau préféré' : 'Preferred Time Slot'}
                            </label>
                            <select
                              value={visitSlot}
                              onChange={(e) => setVisitSlot(e.target.value)}
                              className="w-full bg-[#1c1917]/90 border border-stone-700 rounded-xs px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-[var(--color-primary)] transition-colors cursor-pointer"
                            >
                              <option value="Matinée (10h - 13h)">{isFR ? 'Matinée (10h - 13h)' : 'Morning (10am - 1pm)'}</option>
                              <option value="Après-midi (14h - 17h)">{isFR ? 'Après-midi (14h - 17h)' : 'Afternoon (2pm - 5pm)'}</option>
                              <option value="Fin de journée (17h - 19h)">{isFR ? 'Fin de journée (17h - 19h)' : 'Late Afternoon (5pm - 7pm)'}</option>
                            </select>
                          </div>

                          {/* Nombre de personnes */}
                          <div>
                            <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                              {isFR ? 'Nombre de visiteurs' : 'Number of Visitors'}
                            </label>
                            <select
                              value={visitVisitors}
                              onChange={(e) => setVisitVisitors(e.target.value)}
                              className="w-full bg-[#1c1917]/90 border border-stone-700 rounded-xs px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-[var(--color-primary)] transition-colors cursor-pointer"
                            >
                              <option value="1 personne">{isFR ? '1 personne' : '1 person'}</option>
                              <option value="2 personnes">{isFR ? '2 personnes' : '2 persons'}</option>
                              <option value="3 à 4 personnes">{isFR ? '3 à 4 personnes' : '3 to 4 persons'}</option>
                              <option value="Famille / Groupe (5+)">{isFR ? 'Famille (5+ personnes)' : 'Family (5+ persons)'}</option>
                            </select>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* CASE 2: VENDRE */}
                    {service === 'vendre' && (
                      <motion.div
                        key="vendre"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-4"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {/* Ville et quartier */}
                          <div>
                            <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                              {isFR ? 'Ville et quartier' : 'City & Neighborhood'} *
                            </label>
                            <input
                              type="text"
                              required
                              value={sellCityDistrict}
                              onChange={(e) => setSellCityDistrict(e.target.value)}
                              placeholder={isFR ? 'Ex: Marrakech — Palmeraie / Essaouira' : 'e.g. Marrakech Palmeraie'}
                              className="w-full bg-[#1c1917]/90 border border-stone-700 rounded-xs px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                            />
                          </div>

                          {/* Type de bien */}
                          <div>
                            <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                              {isFR ? 'Type de bien' : 'Property Type'}
                            </label>
                            <select
                              value={sellType}
                              onChange={(e) => setSellType(e.target.value)}
                              className="w-full bg-[#1c1917]/90 border border-stone-700 rounded-xs px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-[var(--color-primary)] transition-colors cursor-pointer"
                            >
                              <option value="Villa">{isFR ? 'Villa' : 'Villa'}</option>
                              <option value="Riad">{isFR ? 'Riad' : 'Riad'}</option>
                              <option value="Appartement">{isFR ? 'Appartement' : 'Apartment'}</option>
                              <option value="Penthouse">{isFR ? 'Penthouse' : 'Penthouse'}</option>
                              <option value="Terrain">{isFR ? 'Terrain / Domaine' : 'Land parcel'}</option>
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                          {/* Surface */}
                          <div>
                            <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                              {isFR ? 'Surface (m²)' : 'Surface (sqm)'}
                            </label>
                            <input
                              type="number"
                              value={sellSurface}
                              onChange={(e) => setSellSurface(e.target.value)}
                              placeholder="Ex: 350"
                              className="w-full bg-[#1c1917]/90 border border-stone-700 rounded-xs px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                            />
                          </div>

                          {/* Nombre de chambres */}
                          <div>
                            <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                              {isFR ? 'Chambres' : 'Bedrooms'}
                            </label>
                            <select
                              value={sellBedrooms}
                              onChange={(e) => setSellBedrooms(e.target.value)}
                              className="w-full bg-[#1c1917]/90 border border-stone-700 rounded-xs px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-[var(--color-primary)] transition-colors cursor-pointer"
                            >
                              <option value="1">1</option>
                              <option value="2">2</option>
                              <option value="3">3</option>
                              <option value="4">4</option>
                              <option value="5">5</option>
                              <option value="6+">6+</option>
                            </select>
                          </div>

                          {/* Piscine (oui / non) */}
                          <div>
                            <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                              {isFR ? 'Piscine' : 'Swimming Pool'}
                            </label>
                            <select
                              value={sellPool}
                              onChange={(e) => setSellPool(e.target.value as 'oui' | 'non')}
                              className="w-full bg-[#1c1917]/90 border border-stone-700 rounded-xs px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-[var(--color-primary)] transition-colors cursor-pointer"
                            >
                              <option value="oui">{isFR ? 'Oui' : 'Yes'}</option>
                              <option value="non">{isFR ? 'Non' : 'No'}</option>
                            </select>
                          </div>

                          {/* Délai de vente souhaité */}
                          <div>
                            <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                              {isFR ? 'Délai de vente' : 'Sale Timeframe'}
                            </label>
                            <select
                              value={sellDelay}
                              onChange={(e) => setSellDelay(e.target.value)}
                              className="w-full bg-[#1c1917]/90 border border-stone-700 rounded-xs px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-[var(--color-primary)] transition-colors cursor-pointer"
                            >
                              <option value="Moins de 3 mois">{isFR ? 'Moins de 3 mois' : 'Under 3 months'}</option>
                              <option value="3 à 6 mois">{isFR ? '3 à 6 mois' : '3 to 6 months'}</option>
                              <option value="Plus de 6 mois">{isFR ? 'Plus de 6 mois' : 'Over 6 months'}</option>
                              <option value="Simple estimation">{isFR ? 'Simple estimation' : 'Valuation only'}</option>
                            </select>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* CASE 3: COLLECTION PRIVÉE */}
                    {service === 'collection-privee' && (
                      <motion.div
                        key="collection-privee"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-4"
                      >
                        <div className="p-3.5 bg-stone-900 border border-[#dfc282]/30 rounded-xs text-[11px] text-stone-300 flex items-center gap-2">
                          <Shield size={14} className="text-[#dfc282] shrink-0" />
                          <span>
                            {isFR
                              ? 'Accès exclusif sous accord de confidentialité (NDA) aux domaines et riads non publiés.'
                              : 'Exclusive confidential access to unlisted properties under mutual Non-Disclosure Agreement.'}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                          {/* Pays de résidence */}
                          <div>
                            <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                              {isFR ? 'Pays de résidence' : 'Country of Residence'} *
                            </label>
                            <input
                              type="text"
                              required
                              value={offMarketCountry}
                              onChange={(e) => setOffMarketCountry(e.target.value)}
                              placeholder={isFR ? 'Ex: France, Suisse, Maroc, EAU...' : 'e.g. France, UK, Switzerland'}
                              className="w-full bg-[#1c1917]/90 border border-stone-700 rounded-xs px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                            />
                          </div>

                          {/* Type de bien recherché */}
                          <div>
                            <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                              {isFR ? 'Type de bien recherché' : 'Target Property'}
                            </label>
                            <select
                              value={offMarketType}
                              onChange={(e) => setOffMarketType(e.target.value)}
                              className="w-full bg-[#1c1917]/90 border border-stone-700 rounded-xs px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-[var(--color-primary)] transition-colors cursor-pointer"
                            >
                              <option value="Villa contemporaine">{isFR ? 'Villa d’architecte' : 'Architect Villa'}</option>
                              <option value="Palais / Grand Domaine">{isFR ? 'Palais / Grand Domaine' : 'Grand Estate / Palace'}</option>
                              <option value="Riad d’exception">{isFR ? 'Riad d’exception' : 'Master Riad'}</option>
                              <option value="Penthouse">{isFR ? 'Penthouse de prestige' : 'Prestige Penthouse'}</option>
                            </select>
                          </div>

                          {/* Budget (à partir de...) */}
                          <div>
                            <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                              {isFR ? 'Budget (à partir de...)' : 'Budget (Starting from...)'}
                            </label>
                            <select
                              value={offMarketBudget}
                              onChange={(e) => setOffMarketBudget(e.target.value)}
                              className="w-full bg-[#1c1917]/90 border border-stone-700 rounded-xs px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-[var(--color-primary)] transition-colors cursor-pointer"
                            >
                              <option value="À partir de 1M€">{isFR ? 'À partir de 1 000 000 €' : 'From €1,000,000'}</option>
                              <option value="À partir de 2.5M€">{isFR ? 'À partir de 2 500 000 €' : 'From €2,500,000'}</option>
                              <option value="À partir de 5M€">{isFR ? 'À partir de 5 000 000 €' : 'From €5,000,000'}</option>
                              <option value="Plus de 10M€">{isFR ? 'Plus de 10 000 000 €' : 'Above €10,000,000'}</option>
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {/* Délai */}
                          <div>
                            <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                              {isFR ? 'Délai envisagé' : 'Project Timeframe'}
                            </label>
                            <select
                              value={offMarketDelay}
                              onChange={(e) => setOffMarketDelay(e.target.value)}
                              className="w-full bg-[#1c1917]/90 border border-stone-700 rounded-xs px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-[var(--color-primary)] transition-colors cursor-pointer"
                            >
                              <option value="Immédiat">{isFR ? 'Immédiat' : 'Immediate'}</option>
                              <option value="Moins de 3 mois">{isFR ? 'Moins de 3 mois' : 'Under 3 months'}</option>
                              <option value="3 à 6 mois">{isFR ? '3 à 6 mois' : '3 to 6 months'}</option>
                              <option value="Projet discrétionnaire">{isFR ? 'Projet discrétionnaire' : 'Discretionary project'}</option>
                            </select>
                          </div>

                          {/* Financement */}
                          <div>
                            <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                              {isFR ? 'Mode de financement' : 'Funding Structure'}
                            </label>
                            <select
                              value={offMarketFunding}
                              onChange={(e) => setOffMarketFunding(e.target.value)}
                              className="w-full bg-[#1c1917]/90 border border-stone-700 rounded-xs px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-[var(--color-primary)] transition-colors cursor-pointer"
                            >
                              <option value="Fonds propres">{isFR ? 'Fonds propres (100%)' : 'Equity only (100%)'}</option>
                              <option value="Crédit bancaire">{isFR ? 'Financement bancaire / Crédit' : 'Bank Financing / Mortgage'}</option>
                              <option value="Mixte">{isFR ? 'Mixte (Fonds propres & Emprunt)' : 'Mixed Equity & Debt'}</option>
                            </select>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* CASE 4: INVESTIR */}
                    {service === 'investir' && (
                      <motion.div
                        key="investir"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-4"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                          {/* Pays de résidence */}
                          <div>
                            <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                              {isFR ? 'Pays de résidence' : 'Country of Residence'} *
                            </label>
                            <input
                              type="text"
                              required
                              value={investCountry}
                              onChange={(e) => setInvestCountry(e.target.value)}
                              placeholder={isFR ? 'Ex: France, Royaume-Uni, Maroc...' : 'e.g. France, UK, UAE'}
                              className="w-full bg-[#1c1917]/90 border border-stone-700 rounded-xs px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                            />
                          </div>

                          {/* Profil */}
                          <div>
                            <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                              {isFR ? 'Profil investisseur' : 'Investor Profile'}
                            </label>
                            <select
                              value={investProfile}
                              onChange={(e) => setInvestProfile(e.target.value)}
                              className="w-full bg-[#1c1917]/90 border border-stone-700 rounded-xs px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-[var(--color-primary)] transition-colors cursor-pointer"
                            >
                              <option value="MRE">{isFR ? 'MRE (Marocain Résidant à l’Étranger)' : 'Moroccan Residing Abroad (MRE)'}</option>
                              <option value="Expatrié">{isFR ? 'Expatrié' : 'Expatriate'}</option>
                              <option value="Investisseur">{isFR ? 'Investisseur privé / Family Office' : 'Private Investor / Family Office'}</option>
                            </select>
                          </div>

                          {/* Budget */}
                          <div>
                            <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                              {isFR ? 'Budget d’investissement' : 'Investment Budget'}
                            </label>
                            <select
                              value={investBudget}
                              onChange={(e) => setInvestBudget(e.target.value)}
                              className="w-full bg-[#1c1917]/90 border border-stone-700 rounded-xs px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-[var(--color-primary)] transition-colors cursor-pointer"
                            >
                              <option value="250k€ - 500k€">250 000 € – 500 000 €</option>
                              <option value="500k€ - 1M€">500 000 € – 1 000 000 €</option>
                              <option value="1M€ - 2.5M€">1 000 000 € – 2 500 000 €</option>
                              <option value="Plus de 2.5M€">{isFR ? 'Plus de 2 500 000 €' : 'Above €2,500,000'}</option>
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {/* Objectif */}
                          <div>
                            <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                              {isFR ? 'Objectif patrimonial' : 'Primary Objective'}
                            </label>
                            <select
                              value={investObjective}
                              onChange={(e) => setInvestObjective(e.target.value)}
                              className="w-full bg-[#1c1917]/90 border border-stone-700 rounded-xs px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-[var(--color-primary)] transition-colors cursor-pointer"
                            >
                              <option value="Rendement locatif">{isFR ? 'Rendement locatif (Airbnb / Conciergerie)' : 'Rental Yield (Airbnb & Concierge)'}</option>
                              <option value="Patrimoine">{isFR ? 'Valorisation patrimoniale long terme' : 'Long-term Capital Preservation'}</option>
                              <option value="Usage mixte">{isFR ? 'Usage mixte (Plaisir + Rendement)' : 'Mixed Use (Lifestyle & Income)'}</option>
                            </select>
                          </div>

                          {/* Créneau souhaité */}
                          <div>
                            <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                              {isFR ? 'Format de rendez-vous souhaité' : 'Preferred Meeting Format'}
                            </label>
                            <select
                              value={investSlot}
                              onChange={(e) => setInvestSlot(e.target.value)}
                              className="w-full bg-[#1c1917]/90 border border-stone-700 rounded-xs px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-[var(--color-primary)] transition-colors cursor-pointer"
                            >
                              <option value="Présentiel">{isFR ? 'Présentiel (Salon privé Marrakech / Essaouira)' : 'In-person (Private Lounge Marrakech)'}</option>
                              <option value="Visioconférence">{isFR ? 'Visioconférence privée (Google Meet / WhatsApp)' : 'Private Video Call (Meet / WhatsApp)'}</option>
                            </select>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* CASE 5: GESTION LOCATIVE & ÉVÉNEMENTS */}
                    {service === 'gestion-locative' && (
                      <motion.div
                        key="gestion-locative"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-4"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                          {/* Type d'événement */}
                          <div>
                            <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                              {isFR ? 'Type d’événement ou service' : 'Event or Service Type'} *
                            </label>
                            <select
                              value={eventType}
                              onChange={(e) => setEventType(e.target.value)}
                              className="w-full bg-[#1c1917]/90 border border-stone-700 rounded-xs px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-[var(--color-primary)] transition-colors cursor-pointer"
                            >
                              <option value="Mariage">{isFR ? 'Mariage d’exception' : 'Luxury Wedding'}</option>
                              <option value="Séminaire">{isFR ? 'Séminaire de direction / Entreprise' : 'Executive Corporate Retreat'}</option>
                              <option value="Anniversaire">{isFR ? 'Anniversaire & Célébration' : 'Anniversary & Private Celebration'}</option>
                              <option value="Séjour privé">{isFR ? 'Séjour privé en villa de prestige' : 'Private Villa Stay'}</option>
                              <option value="Gestion locative complète">{isFR ? 'Confier ma villa en gestion locative' : 'Entrust Villa for Management'}</option>
                            </select>
                          </div>

                          {/* Date souhaitée */}
                          <div>
                            <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                              {isFR ? 'Date souhaitée' : 'Target Date'}
                            </label>
                            <input
                              type="text"
                              value={eventDate}
                              onChange={(e) => setEventDate(e.target.value)}
                              placeholder={isFR ? 'Ex: Automne 2026 ou dates précises' : 'e.g. Fall 2026 or exact dates'}
                              className="w-full bg-[#1c1917]/90 border border-stone-700 rounded-xs px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                            />
                          </div>

                          {/* Nombre d'invités */}
                          <div>
                            <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                              {isFR ? 'Nombre d’invités' : 'Number of Guests'}
                            </label>
                            <select
                              value={eventGuests}
                              onChange={(e) => setEventGuests(e.target.value)}
                              className="w-full bg-[#1c1917]/90 border border-stone-700 rounded-xs px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-[var(--color-primary)] transition-colors cursor-pointer"
                            >
                              <option value="Moins de 20">{isFR ? 'Jusqu’à 20 convives' : 'Up to 20 guests'}</option>
                              <option value="20 à 50">{isFR ? '20 à 50 convives' : '20 to 50 guests'}</option>
                              <option value="50 à 100">{isFR ? '50 à 100 convives' : '50 to 100 guests'}</option>
                              <option value="100 à 250">{isFR ? '100 à 250 convives' : '100 to 250 guests'}</option>
                              <option value="Plus de 250">{isFR ? 'Plus de 250 convives' : 'Over 250 guests'}</option>
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {/* Besoin d'hébergement */}
                          <div>
                            <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                              {isFR ? 'Besoin d’hébergement sur place' : 'On-site Accommodation Needed'}
                            </label>
                            <select
                              value={eventLodging}
                              onChange={(e) => setEventLodging(e.target.value as 'oui' | 'non')}
                              className="w-full bg-[#1c1917]/90 border border-stone-700 rounded-xs px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-[var(--color-primary)] transition-colors cursor-pointer"
                            >
                              <option value="oui">{isFR ? 'Oui (hébergement requis)' : 'Yes (lodging needed)'}</option>
                              <option value="non">{isFR ? 'Non (privatisation sans nuitées)' : 'No (venue only)'}</option>
                            </select>
                          </div>

                          {/* Nombre de personnes à loger */}
                          {eventLodging === 'oui' && (
                            <div>
                              <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                                {isFR ? 'Nombre de personnes à loger' : 'Guests to Lodge'}
                              </label>
                              <input
                                type="text"
                                value={eventLodgingCount}
                                onChange={(e) => setEventLodgingCount(e.target.value)}
                                placeholder="Ex: 12 à 20 personnes"
                                className="w-full bg-[#1c1917]/90 border border-stone-700 rounded-xs px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                              />
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}

                  </AnimatePresence>
                </div>

                {/* 4. MESSAGE (Commentaires & Besoins Particuliers) */}
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-semibold mb-1.5">
                    {isFR ? '4. Message / Précisions particulières' : '4. Additional Details & Message'}
                  </label>
                  <textarea
                    rows={3}
                    placeholder={
                      isFR
                        ? 'Décrivez vos souhaits particuliers, contraintes de dates, critères architecturaux ou questions spécifiques...'
                        : 'Describe your preferences, timing, architectural style, or any specific questions...'
                    }
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-[#1c1917]/90 border border-stone-700 rounded-xs px-3.5 py-2.5 text-xs text-stone-100 placeholder-stone-600 focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                  />
                </div>

                {/* 5. SUBMIT ACTIONS (Direct Form & Direct WhatsApp) */}
                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 py-4 px-6 bg-[var(--color-button)] hover:bg-[var(--color-button-hover)] text-[var(--color-button-text)] text-xs uppercase tracking-[0.25em] font-semibold rounded-xs transition-all duration-300 flex items-center justify-center gap-2 shadow-lg cursor-pointer disabled:opacity-70 group"
                  >
                    <Send size={14} className="group-hover:translate-x-0.5 transition-transform" />
                    <span>
                      {isSubmitting
                        ? isFR
                          ? 'Transmission en cours...'
                          : 'Sending...'
                        : isFR
                        ? 'Envoyer ma demande'
                        : 'Submit Inquiry'}
                    </span>
                  </button>

                  <a
                    href={`https://wa.me/33745031294?text=${buildWhatsAppMessage()}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-4 px-5 bg-[#128C7E] hover:bg-[#075E54] text-white text-xs uppercase tracking-[0.2em] font-semibold rounded-xs transition-colors flex items-center justify-center gap-2 shadow-md shrink-0"
                  >
                    <MessageCircle size={15} />
                    <span>{isFR ? 'WhatsApp Privé' : 'Private WhatsApp'}</span>
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Direct Contact & Office Details */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-10">
            <div>
              <h3
                className="font-caudex text-2xl sm:text-3xl text-white mb-6"
                style={{ color: '#FFFFFF' }}
              >
                Maison Cali Signature
              </h3>

              <div className="space-y-6 text-sm text-stone-300">
                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xs bg-stone-800 border border-stone-700 flex items-center justify-center shrink-0 text-[var(--color-primary)]">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-stone-400 font-semibold">
                      {t.phoneLabel}
                    </p>
                    <a
                      href="tel:+33745031294"
                      className="text-base text-white hover:text-[var(--color-primary)] transition-colors font-medium"
                    >
                      +33 7 45 03 12 94 (Direct & WhatsApp)
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xs bg-stone-800 border border-stone-700 flex items-center justify-center shrink-0 text-[var(--color-primary)]">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-stone-400 font-semibold">
                      {t.emailLabel}
                    </p>
                    <a
                      href="mailto:contact@calisignature.com"
                      className="text-base text-white hover:text-[var(--color-primary)] transition-colors font-medium"
                    >
                      contact@calisignature.com
                    </a>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xs bg-stone-800 border border-stone-700 flex items-center justify-center shrink-0 text-emerald-400">
                    <MessageCircle size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-stone-400 font-semibold">
                      {t.whatsappLabel}
                    </p>
                    <a
                      href={`https://wa.me/33745031294?text=${buildWhatsAppMessage()}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base text-emerald-300 hover:text-emerald-200 transition-colors font-medium"
                    >
                      +33 7 45 03 12 94 (Ahlam Hamzaoui &middot; Privé)
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-4 pt-4 border-t border-stone-800">
                  <div className="w-10 h-10 rounded-xs bg-stone-800 border border-stone-700 flex items-center justify-center shrink-0 text-[var(--color-primary)]">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-stone-400 font-semibold">
                      Siège & Salon Privé
                    </p>
                    <p className="text-xs text-stone-300 leading-relaxed">
                      {t.address}
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xs bg-stone-800 border border-stone-700 flex items-center justify-center shrink-0 text-[var(--color-primary)]">
                    <Clock size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-stone-400 font-semibold">
                      Horaires d’Accueil
                    </p>
                    <p className="text-xs text-stone-300">
                      {t.hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media Channels */}
            <div className="pt-6 border-t border-stone-800">
              <p className="text-[10px] uppercase tracking-widest text-stone-400 font-semibold mb-4">
                Suivez Nos Publications Privées
              </p>
              <div className="flex items-center space-x-4">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xs bg-stone-800 hover:bg-[var(--color-primary)] text-[#ffffff] hover:text-white flex items-center justify-center transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram size={18} />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xs bg-stone-800 hover:bg-[var(--color-primary)] text-[#ffffff] hover:text-white flex items-center justify-center transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xs bg-stone-800 hover:bg-[var(--color-primary)] text-[#ffffff] hover:text-white flex items-center justify-center transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
