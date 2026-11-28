'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import PrivateCollectionSection from '@/components/PrivateCollectionSection';
import ContactForm, { ServiceType } from '@/components/ContactForm';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import FeeScheduleModal from '@/components/FeeScheduleModal';
import LegalNoticeModal from '@/components/LegalNoticeModal';
import { Language } from '@/lib/translations';
import { City } from '@/types/property';

export default function OffMarketView() {
  const [language, setLanguage] = useState<Language>('FR');
  const [activeContactService, setActiveContactService] = useState<ServiceType>('collection-privee');
  const [propertyContext, setPropertyContext] = useState<string>('');
  const [isFeeScheduleOpen, setIsFeeScheduleOpen] = useState(false);
  const [isLegalNoticeOpen, setIsLegalNoticeOpen] = useState(false);

  const handleRequestAccess = (contextText?: string) => {
    setActiveContactService('collection-privee');
    if (contextText) {
      setPropertyContext(contextText);
    }
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCity = (city: City) => {
    window.location.href = `/?city=${city}`;
  };

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)] flex flex-col font-montserrat selection:bg-[var(--color-primary)] selection:text-white">
      <Header
        language={language}
        onLanguageChange={setLanguage}
      />

      <main className="flex-1">
        <PrivateCollectionSection
          standalone
          language={language}
          onRequestAccess={handleRequestAccess}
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
