import type {Language, StudioDay} from '../types';

export const DEFAULT_OSH_PHONE = '+996 555 24 08 90';
export const STUDIO_PHONE_STORAGE_KEY = 'boyok_osh_studio_phone';

const OSH_UTC_OFFSET_MS = 6 * 60 * 60 * 1000;

export function getOshNow(now: Date = new Date()): Date {
  return new Date(now.getTime() + OSH_UTC_OFFSET_MS);
}

export function formatOshClock(now: Date = new Date()): string {
  const osh = getOshNow(now);
  const hh = String(osh.getUTCHours()).padStart(2, '0');
  const mm = String(osh.getUTCMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

export function getUpcomingOshStudioDays(count = 7, now: Date = new Date()): StudioDay[] {
  const oshBase = getOshNow(now);
  const days: StudioDay[] = [];

  for (let i = 0; i < count; i++) {
    const candidate = new Date(
      Date.UTC(
        oshBase.getUTCFullYear(),
        oshBase.getUTCMonth(),
        oshBase.getUTCDate() + i,
        12,
        0,
        0
      )
    );
    const dayOfWeek = candidate.getUTCDay();
    const yyyy = candidate.getUTCFullYear();
    const mm = String(candidate.getUTCMonth() + 1).padStart(2, '0');
    const dd = String(candidate.getUTCDate()).padStart(2, '0');

    days.push({
      isoDate: `${yyyy}-${mm}-${dd}`,
      dayOfWeek,
      dayNumber: dd,
      monthIndex: candidate.getUTCMonth(),
      // Studio closed on Mondays for ceramic firing and material prep
      isClosed: dayOfWeek === 1,
    });
  }

  return days;
}

export const OSH_TIME_SLOTS = ['09:30', '11:30', '14:00', '16:30', '18:30'] as const;

export function formatKgs(amount: number, lang: Language): string {
  const formatted = amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return lang === 'en' ? `${formatted} KGS` : `${formatted} сом`;
}

export function normalizeKyrgyzPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, '');
  let national = '';

  if (digits.startsWith('996') && digits.length === 12) {
    national = digits.slice(3);
  } else if (digits.startsWith('0') && digits.length === 10) {
    national = digits.slice(1);
  } else if (digits.length === 9) {
    national = digits;
  } else {
    return null;
  }

  return `+996 ${national.slice(0, 3)} ${national.slice(3, 5)} ${national.slice(5, 7)} ${national.slice(7, 9)}`;
}

export function toWhatsAppDigits(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.startsWith('996')) {
    return digits;
  }
  if (digits.startsWith('0') && digits.length === 10) {
    return `996${digits.slice(1)}`;
  }
  return `996${digits}`;
}

export function toTelHref(phone: string): string {
  return `tel:+${toWhatsAppDigits(phone)}`;
}
