import {useEffect, useState} from 'react';
import {ArrowDownRight, Instagram, MessageCircle, Phone} from 'lucide-react';
import type {Language} from './types';
import {STUDIO_PROGRAMS, UI_COPY} from './i18n/translations';
import {
  DEFAULT_OSH_PHONE,
  STUDIO_PHONE_STORAGE_KEY,
  formatOshClock,
  toTelHref,
  toWhatsAppDigits,
} from './utils/oshTime';
import {Header} from './components/Header';
import {ImageWithFallback} from './components/ImageWithFallback';
import {ProgramsSection} from './components/ProgramsSection';
import {TherapistSection} from './components/TherapistSection';
import {
  InstagramSection,
  STUDIO_INSTAGRAM_HANDLE,
  STUDIO_INSTAGRAM_URL,
} from './components/InstagramSection';
import {BookingSection} from './components/BookingSection';
import {OshLocationSection} from './components/OshLocationSection';
import {ArtTherapyChatbot} from './components/ArtTherapyChatbot';

const LANGUAGE_OPTIONS: {code: Language; label: string}[] = [
  {code: 'ky', label: 'Кыргызча'},
  {code: 'ru', label: 'Русский'},
  {code: 'en', label: 'English'},
];

export default function App() {
  const [lang, setLang] = useState<Language>('ky');
  const [selectedProgramId, setSelectedProgramId] = useState<string>(
    STUDIO_PROGRAMS[0].id
  );
  const [studioPhone, setStudioPhone] = useState<string>(() => {
    try {
      const saved = window.localStorage.getItem(STUDIO_PHONE_STORAGE_KEY);
      return saved || DEFAULT_OSH_PHONE;
    } catch {
      return DEFAULT_OSH_PHONE;
    }
  });
  const [oshClock, setOshClock] = useState<string>(() => formatOshClock());
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  // Listen for Demo Key Google Maps quota exhaustion
  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  // Sync <html lang> attribute with selected language
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Keep Osh UTC+6 clock fresh
  useEffect(() => {
    const timer = window.setInterval(() => {
      setOshClock(formatOshClock());
    }, 15_000);
    return () => window.clearInterval(timer);
  }, []);

  const handleUpdatePhone = (nextPhone: string) => {
    setStudioPhone(nextPhone);
    try {
      window.localStorage.setItem(STUDIO_PHONE_STORAGE_KEY, nextPhone);
    } catch {
      // Ignore storage write errors in restricted browsing modes
    }
  };

  const handleResetPhone = () => {
    handleUpdatePhone(DEFAULT_OSH_PHONE);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  const handleSelectProgramForBooking = (programId: string) => {
    setSelectedProgramId(programId);
    scrollToSection('booking');
  };

  const copy = UI_COPY[lang];
  const whatsappFooterUrl = `https://wa.me/${toWhatsAppDigits(studioPhone)}`;

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F6F6F3] text-[#181B19]">
      {/* Demo Key Quota Banner (Section 8 Case A) */}
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header lang={lang} onBookClick={() => scrollToSection('booking')} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="pt-8 pb-14 sm:pt-12 sm:pb-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
            {/* Location line + Language Switcher Row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-[#E2E4DF]">
              <p className="text-xs sm:text-sm font-medium text-[#555A56]">
                {copy.hero.locationLine}
              </p>

              <div
                role="group"
                aria-label="Language selector"
                className="inline-flex items-center gap-1 p-1 bg-[#EAECE7] rounded-lg self-start sm:self-auto"
              >
                {LANGUAGE_OPTIONS.map((option) => {
                  const isActive = lang === option.code;
                  return (
                    <button
                      key={option.code}
                      type="button"
                      onClick={() => setLang(option.code)}
                      aria-pressed={isActive}
                      className={`px-3 py-1.5 min-h-[36px] text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1D4E6E] ${
                        isActive
                          ? 'bg-white text-[#181B19] shadow-xs'
                          : 'text-[#555A56] hover:text-[#181B19]'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2-Column Hero Split */}
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.1] font-semibold tracking-tight text-[#181B19] text-balance">
                    {copy.hero.headline}
                  </h1>
                  <p className="mt-5 text-base sm:text-lg text-[#555A56] leading-relaxed max-w-[54ch]">
                    {copy.hero.subcopy}
                  </p>
                </div>

                <div className="mt-8 pt-6 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => scrollToSection('booking')}
                    className="px-6 py-3 min-h-[44px] bg-[#1D4E6E] hover:bg-[#163D57] text-white text-sm font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4E6E]"
                  >
                    {copy.hero.primaryCta}
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection('programs')}
                    className="px-4 py-3 min-h-[44px] text-sm font-semibold text-[#181B19] hover:text-[#1D4E6E] inline-flex items-center gap-1.5 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{copy.hero.secondaryCta}</span>
                    <ArrowDownRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative w-full h-full min-h-[300px] sm:min-h-[380px] rounded-lg overflow-hidden border border-[#E2E4DF]">
                  <ImageWithFallback
                    src="/src/assets/images/hero_osh_studio_1796223742533.jpg"
                    alt={copy.hero.imageAlt}
                    fallbackTitle={copy.hero.imageCaption}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5">
                    <p className="text-xs sm:text-sm font-medium text-white">
                      {copy.hero.imageCaption}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 4-Column Summary Strip Below Hero Split */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 bg-white border border-[#E2E4DF] rounded-lg">
                <p className="text-xs text-[#555A56]">{copy.strip.timeLabel}</p>
                <p className="mt-1.5 font-mono-tabular text-base font-semibold text-[#181B19]">
                  {oshClock} · {copy.strip.timeValuePrefix}
                </p>
              </div>
              <div className="p-5 bg-white border border-[#E2E4DF] rounded-lg">
                <p className="text-xs text-[#555A56]">{copy.strip.priceLabel}</p>
                <p className="mt-1.5 font-mono-tabular text-base font-semibold text-[#181B19]">
                  {copy.strip.priceValue}
                </p>
              </div>
              <div className="p-5 bg-white border border-[#E2E4DF] rounded-lg">
                <p className="text-xs text-[#555A56]">{copy.strip.addressLabel}</p>
                <p className="mt-1.5 text-sm font-semibold text-[#181B19]">
                  {copy.strip.addressValue}
                </p>
              </div>
              <div className="p-5 bg-white border border-[#E2E4DF] rounded-lg">
                <p className="text-xs text-[#555A56]">{copy.strip.langLabel}</p>
                <p className="mt-1.5 text-sm font-semibold text-[#181B19]">
                  {copy.strip.langValue}
                </p>
              </div>
            </div>
          </div>
        </section>

        <ProgramsSection
          lang={lang}
          selectedProgramId={selectedProgramId}
          onSelectProgram={handleSelectProgramForBooking}
        />

        <TherapistSection lang={lang} />

        <InstagramSection lang={lang} />

        <BookingSection
          lang={lang}
          selectedProgramId={selectedProgramId}
          onSelectProgram={setSelectedProgramId}
          studioPhone={studioPhone}
        />

        <OshLocationSection
          lang={lang}
          studioPhone={studioPhone}
          onUpdatePhone={handleUpdatePhone}
          onResetPhone={handleResetPhone}
        />
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#E2E4DF] bg-[#F6F6F3] py-10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <p className="text-sm font-semibold text-[#181B19]">{copy.footer.studioLine}</p>
            <p className="text-xs text-[#555A56]">{copy.footer.rights}</p>
            <p className="text-xs text-[#555A56]">
              {copy.footer.mapsTerms}{' '}
              <a
                href="https://maps.google.com/help/terms_maps/?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#181B19]"
              >
                Google Maps Terms
              </a>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <a
              href={toTelHref(studioPhone)}
              className="inline-flex items-center gap-1.5 font-mono-tabular font-semibold text-[#181B19] hover:text-[#1D4E6E] whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#1D4E6E]" />
              <span>{studioPhone}</span>
            </a>

            <span aria-hidden="true" className="text-[#8C918D]">
              ·
            </span>

            <a
              href={whatsappFooterUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[#1D4E6E] hover:underline whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp (+996)</span>
            </a>

            <span aria-hidden="true" className="text-[#8C918D]">
              ·
            </span>

            <a
              href={STUDIO_INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[#1D4E6E] hover:underline whitespace-nowrap"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>{STUDIO_INSTAGRAM_HANDLE}</span>
            </a>
          </div>
        </div>
      </footer>

      <ArtTherapyChatbot
        lang={lang}
        studioPhone={studioPhone}
        onJumpToBooking={() => scrollToSection('booking')}
      />
    </div>
  );
}
