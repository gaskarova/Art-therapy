import {useEffect, useMemo, useState, type FormEvent} from 'react';
import {Calendar, CheckCircle2, Clock, MessageCircle} from 'lucide-react';
import type {BookingSummary, Language} from '../types';
import {STUDIO_PROGRAMS, UI_COPY} from '../i18n/translations';
import {
  OSH_TIME_SLOTS,
  formatKgs,
  formatOshClock,
  getUpcomingOshStudioDays,
  normalizeKyrgyzPhone,
  toWhatsAppDigits,
} from '../utils/oshTime';

interface BookingSectionProps {
  lang: Language;
  selectedProgramId: string;
  onSelectProgram: (programId: string) => void;
  studioPhone: string;
}

export function BookingSection({
  lang,
  selectedProgramId,
  onSelectProgram,
  studioPhone,
}: BookingSectionProps) {
  const copy = UI_COPY[lang];
  const b = copy.bookingSection;

  const [oshClock, setOshClock] = useState<string>(() => formatOshClock());
  const days = useMemo(() => getUpcomingOshStudioDays(7), []);

  const firstOpenDay = useMemo(
    () => days.find((d) => !d.isClosed)?.isoDate ?? days[0]?.isoDate ?? '',
    [days]
  );

  const [selectedDate, setSelectedDate] = useState<string>(firstOpenDay);
  const [selectedSlot, setSelectedSlot] = useState<string>(OSH_TIME_SLOTS[1]);
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<BookingSummary | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setOshClock(formatOshClock());
    }, 15_000);
    return () => window.clearInterval(timer);
  }, []);

  const selectedProgram =
    STUDIO_PROGRAMS.find((p) => p.id === selectedProgramId) ?? STUDIO_PROGRAMS[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (clientName.trim().length < 2) {
      setErrorMsg(b.validationName);
      return;
    }

    const normalized = normalizeKyrgyzPhone(clientPhone);
    if (!normalized) {
      setErrorMsg(b.validationPhone);
      return;
    }

    const summary: BookingSummary = {
      id: `OSH-${Math.floor(1000 + Math.random() * 9000)}`,
      clientName: clientName.trim(),
      clientPhone: normalized,
      programId: selectedProgram.id,
      dateIso: selectedDate,
      timeSlot: selectedSlot,
      notes: notes.trim(),
      priceKgs: selectedProgram.priceKgs,
    };

    setConfirmed(summary);
  };

  const buildWhatsAppBookingUrl = (booking: BookingSummary) => {
    const programTitle =
      STUDIO_PROGRAMS.find((p) => p.id === booking.programId)?.titles[lang] ?? '';
    const fee = formatKgs(booking.priceKgs, lang);
    const textByLang: Record<Language, string> = {
      ky: `Саламатсызбы! Ош шаарындагы «Боёк» студиясына жазылгым келет.\nБагыт: ${programTitle} (${fee})\nКүнү: ${booking.dateIso}\nУбактысы: ${booking.timeSlot} (Ош убактысы, UTC+6)\nАты-жөнүм: ${booking.clientName}\nТел: ${booking.clientPhone}${booking.notes ? `\nКошумча: ${booking.notes}` : ''}`,
      ru: `Здравствуйте! Хочу подтвердить запись в арт-студию «Боёк» (г. Ош).\nПрограмма: ${programTitle} (${fee})\nДата: ${booking.dateIso}\nВремя: ${booking.timeSlot} (время Оша, UTC+6)\nИмя: ${booking.clientName}\nТел: ${booking.clientPhone}${booking.notes ? `\nКомментарий: ${booking.notes}` : ''}`,
      en: `Hello! I would like to confirm my session at Boyok Studio in Osh.\nProgram: ${programTitle} (${fee})\nDate: ${booking.dateIso}\nTime: ${booking.timeSlot} (Osh time, UTC+6)\nName: ${booking.clientName}\nPhone: ${booking.clientPhone}${booking.notes ? `\nNotes: ${booking.notes}` : ''}`,
    };

    return `https://wa.me/${toWhatsAppDigits(studioPhone)}?text=${encodeURIComponent(
      textByLang[lang]
    )}`;
  };

  return (
    <section id="booking" className="py-16 sm:py-24 border-t border-[#E2E4DF]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#1D4E6E] mb-2">
              {b.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#181B19] text-balance">
              {b.title}
            </h2>
            <p className="mt-3 text-base text-[#555A56] leading-relaxed max-w-[62ch]">
              {b.subtitle}
            </p>
          </div>

          <div className="bg-white border border-[#E2E4DF] rounded-lg px-4 py-3 flex items-center gap-3 self-start lg:self-auto shrink-0">
            <Clock className="w-4 h-4 text-[#1D4E6E] shrink-0" />
            <div className="text-xs text-[#555A56] whitespace-nowrap">
              <span>{b.liveClockLabel} </span>
              <span className="font-mono-tabular font-semibold text-[#181B19] text-sm">
                {oshClock}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Program, Date & UTC+6 Slot Selection */}
          <div className="lg:col-span-7 bg-white border border-[#E2E4DF] rounded-lg p-6 sm:p-8 space-y-8">
            {/* Step 1: Program selector */}
            <div>
              <label
                htmlFor="program-select"
                className="block text-sm font-semibold text-[#181B19] mb-3"
              >
                {b.stepProgram}
              </label>
              <select
                id="program-select"
                value={selectedProgram.id}
                onChange={(e) => {
                  onSelectProgram(e.target.value);
                  setConfirmed(null);
                }}
                className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F6F6F3] border border-[#D4D7D0] rounded-md text-sm font-medium text-[#181B19] focus:outline-none focus:border-[#1D4E6E]"
              >
                {STUDIO_PROGRAMS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.titles[lang]} — {formatKgs(p.priceKgs, lang)} ({p.durationMinutes}{' '}
                    {copy.programsSection.minutesSuffix})
                  </option>
                ))}
              </select>
            </div>

            {/* Step 2: Osh Date Selector */}
            <div>
              <p className="text-sm font-semibold text-[#181B19] mb-3">{b.stepDay}</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
                {days.map((day) => {
                  const isSelected = selectedDate === day.isoDate;
                  return (
                    <button
                      key={day.isoDate}
                      type="button"
                      disabled={day.isClosed}
                      onClick={() => {
                        setSelectedDate(day.isoDate);
                        setConfirmed(null);
                      }}
                      className={`p-3 rounded-md border text-left transition-colors duration-150 min-h-[72px] flex flex-col justify-between ${
                        day.isClosed
                          ? 'bg-[#F6F6F3] border-[#EAECE7] text-[#8C918D] cursor-not-allowed'
                          : isSelected
                            ? 'bg-[#1D4E6E] border-[#1D4E6E] text-white cursor-pointer'
                            : 'bg-[#F6F6F3] border-[#D4D7D0] text-[#181B19] hover:border-[#1D4E6E] cursor-pointer'
                      }`}
                    >
                      <span
                        className={`text-xs font-medium ${
                          day.isClosed
                            ? 'text-[#8C918D]'
                            : isSelected
                              ? 'text-white/85'
                              : 'text-[#555A56]'
                        }`}
                      >
                        {copy.weekdaysShort[day.dayOfWeek]}
                      </span>
                      <div>
                        <span className="font-mono-tabular text-base font-semibold block">
                          {day.dayNumber}
                        </span>
                        <span
                          className={`text-[11px] block truncate ${
                            day.isClosed
                              ? 'text-[#8C918D]'
                              : isSelected
                                ? 'text-white/85'
                                : 'text-[#555A56]'
                          }`}
                        >
                          {day.isClosed ? b.closedLabel : copy.months[day.monthIndex]}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Osh Time Slots (UTC+6) */}
            <div>
              <p className="text-sm font-semibold text-[#181B19] mb-3">{b.stepTime}</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
                {OSH_TIME_SLOTS.map((slot) => {
                  const isSelected = selectedSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => {
                        setSelectedSlot(slot);
                        setConfirmed(null);
                      }}
                      className={`px-3 py-2.5 min-h-[44px] rounded-md border text-center transition-colors duration-150 cursor-pointer ${
                        isSelected
                          ? 'bg-[#1D4E6E] border-[#1D4E6E] text-white'
                          : 'bg-[#F6F6F3] border-[#D4D7D0] text-[#181B19] hover:border-[#1D4E6E]'
                      }`}
                    >
                      <span className="font-mono-tabular text-sm font-semibold block">
                        {slot}
                      </span>
                      <span
                        className={`text-[11px] block ${
                          isSelected ? 'text-white/85' : 'text-[#555A56]'
                        }`}
                      >
                        {b.utcSuffix}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Client Details & Confirmation */}
          <div className="lg:col-span-5 bg-white border border-[#E2E4DF] rounded-lg p-6 sm:p-8">
            {confirmed ? (
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#2D6A4F] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#181B19]">
                      {b.confirmedTitle}
                    </h3>
                    <p className="mt-1 text-xs font-mono-tabular text-[#555A56]">
                      {confirmed.id} · {confirmed.dateIso} · {confirmed.timeSlot} {b.utcSuffix}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-[#555A56] leading-relaxed">{b.confirmedDesc}</p>

                <div className="p-4 bg-[#F6F6F3] border border-[#E2E4DF] rounded-md space-y-2 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-[#555A56]">{selectedProgram.titles[lang]}</span>
                    <span className="font-mono-tabular font-semibold text-[#181B19] whitespace-nowrap">
                      {formatKgs(confirmed.priceKgs, lang)}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4 text-xs text-[#555A56]">
                    <span>{confirmed.clientName}</span>
                    <span className="font-mono-tabular">{confirmed.clientPhone}</span>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <a
                    href={buildWhatsAppBookingUrl(confirmed)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full px-4 py-3 min-h-[44px] bg-[#1D4E6E] hover:bg-[#163D57] text-white text-sm font-semibold rounded-md flex items-center justify-center gap-2 transition-colors duration-150 whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>{b.whatsappBookBtn}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setConfirmed(null)}
                    className="w-full px-4 py-2.5 min-h-[42px] bg-[#F6F6F3] border border-[#D4D7D0] hover:border-[#181B19] text-[#181B19] text-sm font-medium rounded-md transition-colors duration-150 cursor-pointer"
                  >
                    {b.bookAnother}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="pb-4 border-b border-[#E2E4DF] flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs text-[#555A56]">
                    <Calendar className="w-4 h-4 text-[#1D4E6E] shrink-0" />
                    <span className="font-mono-tabular">
                      {selectedDate} · {selectedSlot} {b.utcSuffix}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[11px] text-[#555A56] block">{b.totalLabel}</span>
                    <span className="font-mono-tabular text-base font-semibold text-[#181B19]">
                      {formatKgs(selectedProgram.priceKgs, lang)}
                    </span>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-xs font-semibold text-[#181B19] mb-1.5"
                  >
                    {b.nameLabel}
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder={b.namePlaceholder}
                    className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F6F6F3] border border-[#D4D7D0] rounded-md text-sm text-[#181B19] placeholder:text-[#8C918D] focus:outline-none focus:border-[#1D4E6E]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs font-semibold text-[#181B19] mb-1.5"
                  >
                    {b.phoneLabel}
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    placeholder={b.phonePlaceholder}
                    className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F6F6F3] border border-[#D4D7D0] rounded-md text-sm font-mono-tabular text-[#181B19] placeholder:text-[#8C918D] focus:outline-none focus:border-[#1D4E6E]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-xs font-semibold text-[#181B19] mb-1.5"
                  >
                    {b.notesLabel}
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={b.notesPlaceholder}
                    className="w-full px-3.5 py-2.5 bg-[#F6F6F3] border border-[#D4D7D0] rounded-md text-sm text-[#181B19] placeholder:text-[#8C918D] focus:outline-none focus:border-[#1D4E6E] resize-none"
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="text-xs font-medium text-[#9B2226]">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full px-4 py-3 min-h-[44px] bg-[#1D4E6E] hover:bg-[#163D57] text-white text-sm font-semibold rounded-md transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4E6E]"
                >
                  {b.submitBtn}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
