import { NextRequest, NextResponse } from 'next/server';

interface GuideDownloadRequestBody {
  firstName?: unknown;
  email?: unknown;
  whatsapp?: unknown;
  consent?: unknown;
  language?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d\s().-]{6,25}$/;

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as GuideDownloadRequestBody;
    const isFR = body.language !== 'ENG';

    const firstName = typeof body.firstName === 'string' ? body.firstName.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const whatsapp = typeof body.whatsapp === 'string' ? body.whatsapp.trim() : '';
    const consent = body.consent === true;

    if (firstName.length < 1 || firstName.length > 100) {
      return NextResponse.json(
        {
          error: isFR
            ? 'Veuillez renseigner votre prénom.'
            : 'Please enter your first name.',
        },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email) || email.length > 160) {
      return NextResponse.json(
        {
          error: isFR
            ? 'Veuillez saisir une adresse e-mail valide.'
            : 'Please enter a valid email address.',
        },
        { status: 400 }
      );
    }

    if (whatsapp && !PHONE_REGEX.test(whatsapp)) {
      return NextResponse.json(
        {
          error: isFR
            ? 'Le numéro WhatsApp indiqué semble invalide.'
            : 'The provided WhatsApp number appears invalid.',
        },
        { status: 400 }
      );
    }

    if (!consent) {
      return NextResponse.json(
        {
          error: isFR
            ? 'Veuillez cocher la case de consentement pour télécharger le guide.'
            : 'Please accept the contact consent box to download the guide.',
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      ok: true,
      downloadUrl: '/downloads/CALI-Signature-Guide-Invest-Marrakech-2026.pdf',
      fileName: 'CALI-Signature-Guide-Invest-Marrakech-2026.pdf',
      recipient: {
        firstName,
        email,
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Guide download API error:', error);
    return NextResponse.json(
      { error: 'Unable to process guide request.' },
      { status: 500 }
    );
  }
}
