'use client';

import React, { useState } from 'react';
import { X, Calendar, CheckCircle, Send, Sparkles, GlassWater, Camera, Users, PhoneCall } from 'lucide-react';
import { Language } from '@/lib/translations';

interface EventModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export default function EventModal({
  isOpen,
  onClose,
  language,
}: EventModalProps) {
  const isFR = language === 'FR';

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: 'Mariage / Célébration privée',
    guestCount: '50 - 150 invités',
    dates: '',
    notes: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 700);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setForm({
      name: '',
      email: '',
      phone: '',
      eventType: 'Mariage / Célébration privée',
      guestCount: '50 - 150 invités',
      dates: '',
      notes: '',
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
        onClick={handleResetAndClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl bg-[#1c1917] text-[#f1ece2] rounded-sm shadow-2xl overflow-hidden z-10 border border-[var(--color-primary)]/40 my-auto">
        {/* Header */}
        <div className="px-6 py-5 bg-[#292524] border-b border-stone-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Sparkles size={16} className="text-[#c5a059]" />
            <span className="text-xs uppercase tracking-widest font-bold text-stone-200">
              {isFR ? 'Cali Signature &middot; Événements & Privatisation' : 'Cali Signature &middot; Private Events & Buyout'}
            </span>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            className="text-stone-400 hover:text-white transition-colors p-1"
            aria-label="Fermer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 max-h-[80vh] overflow-y-auto">
          {submitted ? (
            <div className="py-10 text-center space-y-4">
              <div className="w-14 h-14 bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-2">
                <CheckCircle size={30} />
              </div>
              <h3 className="font-caudex text-2xl text-[var(--color-heading)] text-stone-100">
                {isFR ? 'Votre projet événementiel a été transmis' : 'Event Inquiry Received'}
              </h3>
              <p className="text-xs text-stone-400 max-w-md mx-auto leading-relaxed">
                {isFR
                  ? 'Notre département événementiel privé vous contactera sous 24h avec une sélection exclusive de domaines privatisables adaptés à votre événement.'
                  : 'Our private events department will contact you within 24 hours with an exclusive shortlist of privatizable estates for your occasion.'}
              </p>
              <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="px-6 py-2.5 bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white text-xs font-semibold tracking-widest uppercase transition-colors rounded-xs"
                >
                  {isFR ? 'Fermer' : 'Close'}
                </button>
                <a
                  href="https://wa.me/33745031294?text=Bonjour%20Ahlam,%20je%20recherche%20un%20domaine%20pour%20un%20événement%20privé%20à%20Marrakech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2.5 border border-stone-700 hover:border-[#c5a059] text-stone-300 hover:text-white text-xs font-medium tracking-widest uppercase transition-colors inline-flex items-center justify-center gap-2 rounded-xs"
                >
                  <PhoneCall size={14} className="text-[#c5a059]" />
                  <span>WhatsApp Événementiel</span>
                </a>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div>
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#c5a059] font-semibold">
                  {isFR ? 'PRIVATISATION DE DOMAINES & PALACES' : 'PRIVATE ESTATE BUYOUT & VENUES'}
                </span>
                <h2 className="font-caudex text-2xl sm:text-3xl font-normal text-stone-100 mt-1">
                  {isFR ? 'Événements d’Exception à Marrakech' : 'Exclusive Events in Marrakech'}
                </h2>
                <p className="text-xs text-stone-400 font-light mt-2 leading-relaxed">
                  {isFR
                    ? 'Des kasbahs majestueuses dans la Palmeraie aux palais avec vue sur l’Atlas : privatisez des propriétés d’exception pour vos mariages, retraites d’entreprise, tournages et dîners de gala.'
                    : 'From majestic Kasbahs in the Palmeraie to Atlas-facing palaces: privatize exceptional properties for luxury weddings, executive retreats, film productions, and gala soirees.'}
                </p>
              </div>

              {/* Event Formats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3.5 bg-stone-900/80 border border-stone-800 rounded-xs space-y-1">
                  <div className="text-[#c5a059] font-medium flex items-center gap-1.5">
                    <GlassWater size={13} />
                    <span>{isFR ? 'Mariages & Galas' : 'Weddings & Galas'}</span>
                  </div>
                  <p className="text-[11px] text-stone-400 font-light">
                    {isFR ? 'Parcs arborés de plusieurs hectares, tentes nomades & scénographie lumineuse.' : 'Manicured gardens, luxury nomadic pavilions & bespoke scenography.'}
                  </p>
                </div>

                <div className="p-3.5 bg-stone-900/80 border border-stone-800 rounded-xs space-y-1">
                  <div className="text-[#c5a059] font-medium flex items-center gap-1.5">
                    <Users size={13} />
                    <span>{isFR ? 'Retraites & Séminaires' : 'Executive Retreats'}</span>
                  </div>
                  <p className="text-[11px] text-stone-400 font-light">
                    {isFR ? 'Hébergement de prestige, confidentialité totale & services hôteliers intégrés.' : 'High-capacity luxury lodging, total discretion & hotel-grade staffing.'}
                  </p>
                </div>

                <div className="p-3.5 bg-stone-900/80 border border-stone-800 rounded-xs space-y-1">
                  <div className="text-[#c5a059] font-medium flex items-center gap-1.5">
                    <Camera size={13} />
                    <span>{isFR ? 'Tournages & Shootings' : 'Production & Film'}</span>
                  </div>
                  <p className="text-[11px] text-stone-400 font-light">
                    {isFR ? 'Architectures andalouses, piscines miroirs et décors naturels sublimes.' : 'Moorish architectural gems, mirror pools & cinematic desert vistas.'}
                  </p>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4 pt-2 border-t border-stone-800/80">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-stone-400 mb-1">
                      {isFR ? 'Nom & Prénom / Société *' : 'Full Name / Company *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder={isFR ? 'Ex: Maison Dior ou Marie Laurent' : 'e.g. Luxury Brand or John Doe'}
                      className="w-full bg-[#141210] border border-stone-700/80 focus:border-[#c5a059] px-3 py-2 text-xs text-white rounded-xs outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-stone-400 mb-1">
                      {isFR ? 'Téléphone / WhatsApp *' : 'Phone / WhatsApp *'}
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+33 6 12 34 56 78"
                      className="w-full bg-[#141210] border border-stone-700/80 focus:border-[#c5a059] px-3 py-2 text-xs text-white rounded-xs outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-stone-400 mb-1">
                      {isFR ? 'Email *' : 'Email *'}
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="contact@events.com"
                      className="w-full bg-[#141210] border border-stone-700/80 focus:border-[#c5a059] px-3 py-2 text-xs text-white rounded-xs outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-stone-400 mb-1">
                      {isFR ? 'Type d’événement' : 'Event Type'}
                    </label>
                    <select
                      value={form.eventType}
                      onChange={(e) => setForm({ ...form, eventType: e.target.value })}
                      className="w-full bg-[#141210] border border-stone-700/80 focus:border-[#c5a059] px-3 py-2 text-xs text-white rounded-xs outline-none transition-colors"
                    >
                      <option value="Mariage / Célébration privée">{isFR ? 'Mariage & Célébration' : 'Wedding & Celebration'}</option>
                      <option value="Retraite d’entreprise / Séminaire">{isFR ? 'Retraite d’entreprise / Séminaire' : 'Executive Retreat'}</option>
                      <option value="Tournage / Shooting de mode">{isFR ? 'Tournage & Shooting photo' : 'Film & Photo Shoot'}</option>
                      <option value="Dîner privé / Soirée de gala">{isFR ? 'Dîner privé / Soirée de gala' : 'Private Dinner / Gala'}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-stone-400 mb-1">
                      {isFR ? 'Nombre d’invités' : 'Guests'}
                    </label>
                    <select
                      value={form.guestCount}
                      onChange={(e) => setForm({ ...form, guestCount: e.target.value })}
                      className="w-full bg-[#141210] border border-stone-700/80 focus:border-[#c5a059] px-3 py-2 text-xs text-white rounded-xs outline-none transition-colors"
                    >
                      <option value="Moins de 25 invités">{isFR ? '< 25 invités (Intimiste)' : '< 25 guests (Intimate)'}</option>
                      <option value="25 - 60 invités">{isFR ? '25 à 60 invités' : '25 to 60 guests'}</option>
                      <option value="60 - 150 invités">{isFR ? '60 à 150 invités' : '60 to 150 guests'}</option>
                      <option value="Plus de 150 invités">{isFR ? '150+ invités (Grand format)' : '150+ guests (Grand)'}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-stone-400 mb-1">
                    {isFR ? 'Dates envisagées & vision de votre événement' : 'Dates & Event Vision'}
                  </label>
                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder={
                      isFR
                        ? 'Ex: Mariage sur 3 jours au printemps 2027 avec hébergement pour 20 personnes et soirée de 120 convives...'
                        : 'e.g. 3-day spring 2027 buyout for 20 sleeping guests and a 120-guest evening dinner...'
                    }
                    className="w-full bg-[#141210] border border-stone-700/80 focus:border-[#c5a059] px-3 py-2 text-xs text-white rounded-xs outline-none transition-colors resize-none"
                  />
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <span className="text-[10px] text-stone-500 font-light">
                    {isFR ? 'Sélection sur-mesure & accompagnement dédié' : 'Curated estates & bespoke coordination'}
                  </span>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white text-xs font-semibold tracking-widest uppercase transition-colors rounded-xs shadow-md disabled:opacity-50"
                  >
                    <span>{isSubmitting ? (isFR ? 'Envoi en cours...' : 'Sending...') : (isFR ? 'Privatiser un domaine' : 'Inquire Estate')}</span>
                    <Send size={12} />
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
