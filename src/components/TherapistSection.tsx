import type {Language} from '../types';
import {UI_COPY} from '../i18n/translations';
import {ImageWithFallback} from './ImageWithFallback';

interface TherapistSectionProps {
  lang: Language;
}

export function TherapistSection({lang}: TherapistSectionProps) {
  const copy = UI_COPY[lang];
  const t = copy.therapistSection;

  return (
    <section id="studio" className="py-16 sm:py-24 border-t border-[#E2E4DF] bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Portrait */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="w-full h-full min-h-[380px] rounded-lg overflow-hidden border border-[#E2E4DF]">
              <ImageWithFallback
                src="/src/assets/images/therapist_portrait_osh_1796223743125.jpg"
                alt={t.portraitAlt}
                fallbackTitle={t.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Bio & Claim-to-Proof Metrics */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#1D4E6E] mb-2">
                {t.kicker}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#181B19] text-balance">
                {t.title}
              </h2>

              <div className="mt-6 pt-5 border-t border-[#E2E4DF]">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="text-lg font-semibold text-[#181B19]">{t.name}</h3>
                  <span aria-hidden="true" className="text-[#8C918D]">
                    ·
                  </span>
                  <p className="text-sm text-[#555A56]">{t.role}</p>
                </div>
                <p className="mt-3 text-base text-[#555A56] leading-relaxed max-w-[62ch]">
                  {t.bio}
                </p>

                <ul className="mt-5 space-y-2 text-sm text-[#181B19]">
                  {t.credentials.map((cred) => (
                    <li key={cred} className="flex items-start gap-2.5">
                      <span className="text-[#1D4E6E] font-mono-tabular select-none">—</span>
                      <span>{cred}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Quantified Metrics Row */}
            <div className="mt-8 pt-6 border-t border-[#E2E4DF] grid grid-cols-1 sm:grid-cols-3 gap-6">
              {t.metrics.map((m) => (
                <div key={m.label}>
                  <p className="font-mono-tabular text-2xl font-semibold text-[#181B19]">
                    {m.value}
                  </p>
                  <p className="mt-1 text-xs text-[#555A56] leading-snug">{m.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Adjacent Client Testimonials */}
        <div className="mt-14 pt-12 border-t border-[#E2E4DF]">
          <h3 className="text-sm font-semibold text-[#181B19] mb-6">{t.evidenceTitle}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.testimonials.map((item) => (
              <figure
                key={item.author}
                className="p-6 bg-[#F6F6F3] border border-[#E2E4DF] rounded-lg flex flex-col justify-between"
              >
                <blockquote className="text-sm sm:text-base text-[#181B19] leading-relaxed">
                  «{item.quote}»
                </blockquote>
                <figcaption className="mt-5 pt-4 border-t border-[#E2E4DF] text-xs text-[#555A56]">
                  <span className="font-semibold text-[#181B19]">{item.author}</span>
                  <span className="mx-2" aria-hidden="true">
                    ·
                  </span>
                  <span>{item.context}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
