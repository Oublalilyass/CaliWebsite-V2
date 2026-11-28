'use client';

import React, { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import FilterDrawer from '@/components/FilterDrawer';
import AboutFounder from '@/components/AboutFounder';
import VillaSection from '@/components/VillaSection';
import Destinations from '@/components/Destinations';
import NotreSelection from '@/components/NotreSelection';
import MoroccoMap from '@/components/MoroccoMap';
import InvestGuideSection from '@/components/InvestGuideSection';
import ProfitabilityCalculator from '@/components/ProfitabilityCalculator';
import ContactForm, { ServiceType } from '@/components/ContactForm';
import Footer from '@/components/Footer';
import PropertyModal from '@/components/PropertyModal';
import OffMarketModal from '@/components/OffMarketModal';
import FeeScheduleModal from '@/components/FeeScheduleModal';
import LegalNoticeModal from '@/components/LegalNoticeModal';
import RentalManagementModal from '@/components/RentalManagementModal';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';

import { Language } from '@/lib/translations';
import { PROPERTIES_DATA } from '@/lib/data/properties';
import { Property, SearchFilters, City, PropertyType } from '@/types/property';

const initialFilters: SearchFilters = {
  city: '',
  type: '',
  minPrice: 0,
  maxPrice: 10000000,
  minBedrooms: 0,
  minSurface: 0,
  maxSurface: 5000,
  options: [],
};

export default function HomePage() {
  const [language, setLanguage] = useState<Language>('FR');
  const [currency, setCurrency] = useState<'EUR' | 'MAD'>('EUR');
  const [filters, setFilters] = useState<SearchFilters>(initialFilters);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [isOffMarketOpen, setIsOffMarketOpen] = useState(false);
  const [isFeeScheduleOpen, setIsFeeScheduleOpen] = useState(false);
  const [isLegalNoticeOpen, setIsLegalNoticeOpen] = useState(false);
  const [isRentalManagementOpen, setIsRentalManagementOpen] = useState(false);
  const [activeContactService, setActiveContactService] = useState<ServiceType>('acquerir');
  const [contactPropertyContext, setContactPropertyContext] = useState<string>('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get('service') as ServiceType | null;
    const contextParam = params.get('context');
    const validServices: ServiceType[] = [
      'acquerir',
      'visite',
      'vendre',
      'collection-privee',
      'investir',
      'gestion-locative',
    ];
    if (serviceParam && validServices.includes(serviceParam)) {
      const timer = setTimeout(() => {
        setActiveContactService(serviceParam);
        if (contextParam) {
          setContactPropertyContext(contextParam);
        }
        const el = document.getElementById('contact');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleOpenContactWithService = (service: ServiceType, contextText?: string) => {
    setActiveContactService(service);
    if (contextText) {
      setContactPropertyContext(contextText);
    }
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCurrencyToggle = () => {
    setCurrency((prev) => (prev === 'EUR' ? 'MAD' : 'EUR'));
  };

  const handleSearchFromHero = () => {
    const el = document.getElementById('notre-selection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCity = (city: City) => {
    setFilters((prev) => ({
      ...prev,
      city,
    }));
    const el = document.getElementById('notre-selection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCategory = (category: PropertyType | 'ALL') => {
    if (category === 'ALL') {
      setFilters((prev) => ({ ...prev, type: '' }));
    } else {
      setFilters((prev) => ({ ...prev, type: category }));
    }
  };

  const handleExploreVillas = () => {
    setFilters((prev) => ({ ...prev, type: 'Villa' }));
    const el = document.getElementById('notre-selection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleResetFilters = () => {
    setFilters(initialFilters);
  };

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)] flex flex-col font-sans selection:bg-[var(--color-primary)] selection:text-white">
      {/* 1. Header / Navigation */}
      <Header
        language={language}
        onLanguageChange={setLanguage}
        onSelectCategory={handleSelectCategory}
        onOpenOffMarket={() => handleOpenContactWithService('collection-privee')}
        onOpenRentalManagement={() => handleOpenContactWithService('gestion-locative')}
        onOpenContact={() => handleOpenContactWithService('acquerir')}
      />

      <main className="flex-1">
        {/* 2. Hero — Accueil */}
        <Hero
          language={language}
          filters={filters}
          onFilterChange={setFilters}
          onOpenFilterDrawer={() => setIsFilterDrawerOpen(true)}
          onSearch={handleSearchFromHero}
        />

        {/* 3. À propos */}
        <AboutFounder
          language={language}
          onOpenContact={() => {
            const el = document.getElementById('contact');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* 4. Luxury Villas Section */}
        <VillaSection
          language={language}
          onExploreVillas={handleExploreVillas}
        />

        {/* 5. Destinations / Cities */}
        <Destinations
          language={language}
          onSelectCity={handleSelectCity}
        />

        {/* 6. Notre Sélection */}
        <NotreSelection
          language={language}
          properties={PROPERTIES_DATA}
          filters={filters}
          onFilterChange={setFilters}
          onOpenFilterDrawer={() => setIsFilterDrawerOpen(true)}
          onViewProperty={(property) => setSelectedProperty(property)}
          currency={currency}
          onCurrencyToggle={handleCurrencyToggle}
          onOpenContactWithService={handleOpenContactWithService}
        />

        {/* 8.5. Guide Investissement Exclusif (Lead Gate) */}
        <InvestGuideSection language={language} />

        {/* 9. Profitability Calculator */}
        <ProfitabilityCalculator language={language} />

        {/* 9. Morocco Map — GÉOGRAPHIE DU LUXE */}
        <MoroccoMap
          language={language}
          onSelectCity={handleSelectCity}
        />

        {/* 10. Contact / CTA — Unified Dynamic Contact Form */}
        <ContactForm
          language={language}
          activeService={activeContactService}
          onServiceChange={setActiveContactService}
          initialPropertyContext={contactPropertyContext}
        />
      </main>

      {/* 9. Footer */}
      <Footer
        language={language}
        onSelectCity={handleSelectCity}
        onOpenOffMarket={() => handleOpenContactWithService('collection-privee')}
        onOpenFeeSchedule={() => setIsFeeScheduleOpen(true)}
        onOpenLegalNotice={() => setIsLegalNoticeOpen(true)}
      />

      {/* Filter Drawer (Slides from Right) */}
      <FilterDrawer
        key={`${isFilterDrawerOpen}-${filters.city}-${filters.type}-${filters.minPrice}-${filters.options.length}`}
        isOpen={isFilterDrawerOpen}
        onClose={() => setIsFilterDrawerOpen(false)}
        filters={filters}
        onApply={(updated) => setFilters(updated)}
        onReset={handleResetFilters}
        language={language}
      />

      {/* Detailed Property Modal */}
      <PropertyModal
        key={selectedProperty?.id ?? 'closed'}
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
        language={language}
        currency={currency}
        onOpenContactWithService={handleOpenContactWithService}
      />

      {/* Off-Market Confidential Access Modal */}
      <OffMarketModal
        isOpen={isOffMarketOpen}
        onClose={() => setIsOffMarketOpen(false)}
        language={language}
      />

      {/* Barème des Honoraires Modal */}
      <FeeScheduleModal
        isOpen={isFeeScheduleOpen}
        onClose={() => setIsFeeScheduleOpen(false)}
        language={language}
        onLanguageChange={setLanguage}
      />

      {/* Mentions Légales Modal */}
      <LegalNoticeModal
        isOpen={isLegalNoticeOpen}
        onClose={() => setIsLegalNoticeOpen(false)}
        language={language}
        onLanguageChange={setLanguage}
      />

      {/* Rental Management (Gestion Locative) Modal */}
      <RentalManagementModal
        isOpen={isRentalManagementOpen}
        onClose={() => setIsRentalManagementOpen(false)}
        language={language}
      />

      {/* Floating WhatsApp Quick Connect to Ahlam */}
      <FloatingWhatsApp language={language} />
    </div>
  );
}
