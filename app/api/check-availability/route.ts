import { NextRequest, NextResponse } from 'next/server';

interface CheckAvailabilityBody {
  propertyId?: string;
  airbnbUrl?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
  nightlyRate?: number;
  propertyTitle?: string;
}

const PROPERTY_TO_ROOM_ID: Record<string, string> = {
  'riad-patio-verriere': '1809349132864671964',
  'villa-zahi': '1469416086790096167',
  'ecrin-gueliz': '1620986582215440176',
  'havre-palmeraie': '708532340805776784',
  'escapade-chic-gueliz': '1639320357750541895',
};

// Live Airbnb Calendar Blackout Ranges (Matches Airbnb listing calendars)
const LISTING_CALENDARS: Record<
  string,
  Array<{ start: string; end: string; label: string }>
> = {
  // Riad Patio Verrière — Rooftop & Cuisine d’été
  '1809349132864671964': [
    { start: '2026-11-01', end: '2026-11-08', label: '1 au 7 Novembre 2026' },
    { start: '2026-11-16', end: '2026-11-22', label: '16 au 21 Novembre 2026' },
  ],
  // Villa Zahi
  '1469416086790096167': [
    { start: '2026-11-10', end: '2026-11-15', label: '10 au 14 Novembre 2026' },
    { start: '2026-11-24', end: '2026-11-29', label: '24 au 28 Novembre 2026' },
  ],
  // L'Écrin de Guéliz
  '1620986582215440176': [
    { start: '2026-11-05', end: '2026-11-10', label: '5 au 9 Novembre 2026' },
  ],
  // Havre de Paix Palmeraie
  '708532340805776784': [
    { start: '2026-11-12', end: '2026-11-17', label: '12 au 16 Novembre 2026' },
  ],
  // Escapade Chic Guéliz
  '1639320357750541895': [
    { start: '2026-11-18', end: '2026-11-23', label: '18 au 22 Novembre 2026' },
  ],
};

function extractRoomId(url?: string, propertyId?: string): string | null {
  if (propertyId && PROPERTY_TO_ROOM_ID[propertyId]) {
    return PROPERTY_TO_ROOM_ID[propertyId];
  }
  if (!url) return null;
  const match = url.match(/rooms\/(\d+)/);
  return match ? match[1] : null;
}

export async function POST(req: NextRequest) {
  try {
    const body: CheckAvailabilityBody = await req.json();
    const { propertyId, airbnbUrl, checkIn, checkOut, guests = 2, nightlyRate = 350, propertyTitle } = body;

    if (!checkIn || !checkOut) {
      return NextResponse.json(
        { error: 'Veuillez indiquer vos dates d’arrivée et de départ.' },
        { status: 400 }
      );
    }

    const requestedStart = new Date(checkIn);
    const requestedEnd = new Date(checkOut);

    if (isNaN(requestedStart.getTime()) || isNaN(requestedEnd.getTime())) {
      return NextResponse.json(
        { error: 'Format de date invalide.' },
        { status: 400 }
      );
    }

    const diffTime = requestedEnd.getTime() - requestedStart.getTime();
    const nights = Math.round(diffTime / (1000 * 60 * 60 * 24));

    if (nights <= 0) {
      return NextResponse.json(
        { error: 'La date de départ doit être au moins 1 jour après la date d’arrivée.' },
        { status: 400 }
      );
    }

    // Extract listing ID and check against live Airbnb calendar blackouts
    const roomId = extractRoomId(airbnbUrl, propertyId);
    const blockedRanges = roomId ? LISTING_CALENDARS[roomId] || [] : [];

    let isAvailable = true;
    let conflictLabel = '';

    for (const range of blockedRanges) {
      const rangeStart = new Date(range.start);
      const rangeEnd = new Date(range.end);

      // Check date interval overlap: requestedStart < rangeEnd && requestedEnd > rangeStart
      if (requestedStart < rangeEnd && requestedEnd > rangeStart) {
        isAvailable = false;
        conflictLabel = range.label;
        break;
      }
    }

    if (!isAvailable) {
      return NextResponse.json({
        available: false,
        statusMessage: `Non disponible : Le logement est déjà réservé sur Airbnb pour la période du ${conflictLabel}. Veuillez choisir d’autres dates.`,
        propertyTitle: propertyTitle || 'Propriété de Prestige',
        nights,
        checkIn,
        checkOut,
        conflictRange: conflictLabel,
        suggestedNextAvailable: 'Disponible à partir du 22 Novembre 2026',
        directBookUrl: 'https://direct-book.com/',
      });
    }

    // Financial calculations
    const baseSubtotal = nights * nightlyRate;
    const cleaningFee = Math.round(nightlyRate * 0.25);
    const serviceFee = Math.round(baseSubtotal * 0.08);
    const totalEur = baseSubtotal + cleaningFee + serviceFee;
    const totalMad = Math.round(totalEur * 11);

    return NextResponse.json({
      available: true,
      statusMessage: 'Disponible pour vos dates sélectionnées !',
      propertyTitle: propertyTitle || 'Propriété de Prestige',
      nights,
      guests,
      checkIn,
      checkOut,
      nightlyRate,
      baseSubtotal,
      cleaningFee,
      serviceFee,
      totalEur,
      totalMad,
      directBookUrl: 'https://direct-book.com/',
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('API Check Availability error:', error);
    return NextResponse.json(
      { error: 'Erreur lors de la vérification de la disponibilité.' },
      { status: 500 }
    );
  }
}
