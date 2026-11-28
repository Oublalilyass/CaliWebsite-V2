'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import RentalSection from '@/components/RentalSection';
import ContactForm, { ServiceType } from '@/components/ContactForm';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import FeeScheduleModal from '@/components/FeeScheduleModal';
import LegalNoticeModal from '@/components/LegalNoticeModal';
import { Language } from '@/lib/translations';
import { City } from '@/types/property';

export default function GestionLocativeView() {
  const [language, setLanguage] = useState<Language>('FR');
  const [activeContactService, setActiveContactService] = useState<ServiceType>('gestion-locative');
  const [isFeeScheduleOpen, setIsFeeScheduleOpen] = useState(false);
  const [isLegalNoticeOpen, setIsLegalNoticeOpen] = useState(false);

  const handleOpenRentalManagement = () => {
    setActiveContactService('gestion-locative');
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCity = (city: City) => {
    // If city is selected, navigate to home selection
    window.location.href = `/?city=${city}`;
  };

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)] flex flex-col font-montserrat selection:bg-[var(--color-primary)] selection:text-white">
      <Header
        language={language}
        onLanguageChange={setLanguage}
        onOpenRentalManagement={handleOpenRentalManagement}
      />

      <main className="flex-1">
        <RentalSection
          standalone
          language={language}
          onOpenRentalManagement={handleOpenRentalManagement}
        />

        <div id="contact">
          <ContactForm
            language={language}
            activeService={activeContactService}
            onServiceChange={setActiveContactService}
          />
        </div>
      </main>

      <Footer
        language={language}
        onSelectCity={handleSelectCity}
        onOpenFeeSchedule={() => setIsFeeScheduleOpen(true)}
        onOpenLegalNotice={() => setIsLegalNoticeOpen(true)}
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
