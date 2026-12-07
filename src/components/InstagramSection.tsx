import {ExternalLink, Instagram, Send} from 'lucide-react';
import type {Language} from '../types';
import {UI_COPY} from '../i18n/translations';

export const STUDIO_INSTAGRAM_HANDLE = '@art.therapy.osh';
export const STUDIO_INSTAGRAM_URL = 'https://www.instagram.com/art.therapy.osh/';
export const STUDIO_INSTAGRAM_EMBED_URL = 'https://www.instagram.com/art.therapy.osh/embed';

interface InstagramSectionProps {
  lang: Language;
}

export function InstagramSection({lang}: InstagramSectionProps) {
  const ig = UI_COPY[lang].instagramSection;

  return (
    <section id="instagram" className="py-16 sm:py-24 border-t border-[#E2E4DF]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Official Profile Card & Actions */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#1D4E6E] mb-2">
                {ig.kicker}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#181B19] text-balance">
                {ig.title}
              </h2>
              <p className="mt-3 text-base text-[#555A56] leading-relaxed max-w-[54ch]">
                {ig.subtitle}
              </p>
            </div>

            <div className="p-6 bg-white border border-[#E2E4DF] rounded-lg space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#F6F6F3] border border-[#D4D7D0] flex items-center justify-center shrink-0">
                  <Instagram className="w-5 h-5 text-[#1D4E6E]" strokeWidth={1.75} />
                </div>

                <div className="min-w-0">
                  <h3 className="font-display text-xl font-semibold text-[#181B19] tracking-tight">
                    {ig.profileName}
                  </h3>
                  <a
                    href={STUDIO_INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-flex items-center gap-1.5 font-mono-tabular text-sm font-medium text-[#1D4E6E] hover:underline"
                  >
                    <span>{ig.handle}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                  <p className="mt-1.5 text-xs text-[#555A56]">{ig.profileMeta}</p>
                </div>
              </div>

              <div className="pt-5 border-t border-[#E2E4DF] flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
                <a
                  href={STUDIO_INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 px-4 py-3 min-h-[44px] bg-[#1D4E6E] hover:bg-[#163D57] text-white text-sm font-semibold rounded-md inline-flex items-center justify-center gap-2 transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4E6E]"
                >
                  <Instagram className="w-4 h-4 shrink-0" />
                  <span>{ig.followBtn}</span>
                </a>

                <a
                  href={STUDIO_INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 px-4 py-3 min-h-[44px] bg-[#F6F6F3] hover:bg-[#EAECE7] border border-[#D4D7D0] hover:border-[#1D4E6E] text-[#181B19] text-sm font-semibold rounded-md inline-flex items-center justify-center gap-2 transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4E6E]"
                >
                  <Send className="w-4 h-4 shrink-0 text-[#1D4E6E]" />
                  <span>{ig.messageBtn}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Official Instagram Profile & Posts Embed */}
          <div className="lg:col-span-7 space-y-3">
            <div className="w-full h-[520px] sm:h-[580px] bg-white border border-[#E2E4DF] rounded-lg overflow-hidden">
              <iframe
                title={ig.embedTitle}
                src={STUDIO_INSTAGRAM_EMBED_URL}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <p className="text-xs text-[#555A56]">
              {ig.embedFallbackNote}{' '}
              <a
                href={STUDIO_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#1D4E6E] underline hover:text-[#163D57]"
              >
                {ig.openProfileLink}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
