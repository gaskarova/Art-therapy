export type Language = 'ky' | 'ru' | 'en';

export type ProgramCategory = 'all' | 'individual' | 'group' | 'pass';

export interface StudioProgram {
  id: string;
  number: string;
  category: Exclude<ProgramCategory, 'all'>;
  durationMinutes: number;
  priceKgs: number;
  image?: string;
  titles: Record<Language, string>;
  materials: Record<Language, string>;
  descriptions: Record<Language, string>;
  outcomes: Record<Language, string>;
}

export interface StudioDay {
  isoDate: string;
  dayOfWeek: number; // 0 = Sun, 1 = Mon, ...
  dayNumber: string;
  monthIndex: number;
  isClosed: boolean;
}

export interface BookingSummary {
  id: string;
  clientName: string;
  clientPhone: string;
  programId: string;
  dateIso: string;
  timeSlot: string;
  notes: string;
  priceKgs: number;
}

export interface OshLandmarkResult {
  id: string;
  name: string;
  address: string;
  location: {lat: number; lng: number};
  kind: 'studio' | 'landmark';
}
