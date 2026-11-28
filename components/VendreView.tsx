'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import VendreSection from '@/components/VendreSection';
import NotreSelection from '@/components/NotreSelection';
import FilterDrawer from '@/components/FilterDrawer';
import PropertyModal from '@/components/PropertyModal';
import ContactForm, { ServiceType } from '@/components/ContactForm';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import FeeScheduleModal from '@/components/FeeScheduleModal';
import LegalNoticeModal from '@/components/LegalNoticeModal';
import { Language } from '@/lib/translations';
import { SELL_PROPERTIES_DATA } from '@/lib/data/sellProperties';
import { Property, SearchFilters, City } from '@/types/property';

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

export default function VendreView() {
  const [language, setLanguage] = useState<Language>('FR');
  const [currency, setCurrency] = useState<'EUR' | 'MAD'>('MAD');
  const [filters, setFilters] = useState<SearchFilters>(initialFilters);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [activeContactService, setActiveContactService] = useState<ServiceType>('vendre');
  const [propertyContext, setPropertyContext] = useState<string>('');
  const [isFeeScheduleOpen, setIsFeeScheduleOpen] = useState(false);
  const [isLegalNoticeOpen, setIsLegalNoticeOpen] = useState(false);

  const handleOpenContactWithService = (service: ServiceType, context?: string) => {
    setActiveContactService(service);
    if (context) {
      setPropertyContext(context);
    }
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCurrencyToggle = () => {
    setCurrency((prev) => (prev === 'EUR' ? 'MAD' : 'EUR'));
  };

  const handleSelectCity = (city: City) => {
    window.location.href = `/?city=${city}`;
  };

  const handleResetFilters = () => {
    setFilters(initialFilters);
  };

  const isFR = language === 'FR';

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)] flex flex-col font-montserrat selection:bg-[var(--color-primary)] selection:text-white">
      <Header
        language={language}
        onLanguageChange={setLanguage}
      />

      <main className="flex-1">
        <VendreSection
          standalone
          language={language}
          onOpenContactWithService={handleOpenContactWithService}
          selectionSlot={
            <NotreSelection
              embedded
              customId="biens-a-vendre"
              customKicker={isFR ? 'BIENS À LA VENTE' : 'PROPERTIES FOR SALE'}
              customTitle={
                isFR
                  ? 'Opportunités Actuellement Commercialisées'
                  : 'Properties Currently Offered for Sale'
              }
              language={language}
              properties={SELL_PROPERTIES_DATA}
              filters={filters}
              onFilterChange={setFilters}
              onOpenFilterDrawer={() => setIsFilterDrawerOpen(true)}
              onViewProperty={(property) => setSelectedProperty(property)}
              currency={currency}
              onCurrencyToggle={handleCurrencyToggle}
              onOpenContactWithService={handleOpenContactWithService}
            />
          }
        />

        <div id="contact">
          <ContactForm
            language={language}
            activeService={activeContactService}
            onServiceChange={setActiveContactService}
            initialPropertyContext={propertyContext}
          />
        </div>
      </main>

      <Footer
        language={language}
        onSelectCity={handleSelectCity}
        onOpenFeeSchedule={() => setIsFeeScheduleOpen(true)}
        onOpenLegalNotice={() => setIsLegalNoticeOpen(true)}
      />

      {/* Filter Drawer tailored to Sell Properties */}
      <FilterDrawer
        key={`${isFilterDrawerOpen}-${filters.city}-${filters.type}-${filters.minPrice}-${filters.options.length}`}
        isOpen={isFilterDrawerOpen}
        onClose={() => setIsFilterDrawerOpen(false)}
        filters={filters}
        onApply={(updated) => setFilters(updated)}
        onReset={handleResetFilters}
        language={language}
        availableCities={['Marrakech', 'Essaouira', 'Casablanca']}
        availableTypes={['Villa', 'Appartement', 'Projets neufs']}
      />

      {/* Property Modal */}
      <PropertyModal
        key={selectedProperty?.id ?? 'closed'}
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
        language={language}
        currency={currency}
        onOpenContactWithService={handleOpenContactWithService}
      />

      <FeeScheduleModal
        isOpen={isFeeScheduleOpen}
        onClose={() => setIsFeeScheduleOpen(false)}
        language={language}
        onLanguageChange={setLanguage}
      />

      <LegalNoticeModal
        isOpen={isLegalNoticeOpen}
        onClose={() => setIsLegalNoticeOpen(false)}
        language={language}
        onLanguageChange={setLanguage}
      />

      <FloatingWhatsApp language={language} />
    </div>
  );
}
