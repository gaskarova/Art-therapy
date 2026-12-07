import type {Language} from '../types';
import {UI_COPY} from '../i18n/translations';

interface HeaderProps {
  lang: Language;
  onBookClick: () => void;
}

export function Header({lang, onBookClick}: HeaderProps) {
  const copy = UI_COPY[lang];

  return (
    <header className="bg-[#F6F6F3]/95 backdrop-blur-sm border-b border-[#E2E4DF]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-semibold tracking-tight text-[#181B19] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4E6E]"
        >
          {copy.brand}
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-[#555A56]"
        >
          <a
            href="#studio"
            className="hover:text-[#181B19] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4E6E]"
          >
            {copy.nav.studio}
          </a>
          <a
            href="#programs"
            className="hover:text-[#181B19] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4E6E]"
          >
            {copy.nav.programs}
          </a>
          <a
            href="#instagram"
            className="hover:text-[#181B19] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4E6E]"
          >
            {copy.nav.instagram}
          </a>
          <a
            href="#booking"
            className="hover:text-[#181B19] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4E6E]"
          >
            {copy.nav.booking}
          </a>
          <a
            href="#location"
            className="hover:text-[#181B19] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4E6E]"
          >
            {copy.nav.contact}
          </a>
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="px-4 py-2.5 min-h-[40px] text-xs sm:text-sm font-semibold text-white bg-[#1D4E6E] hover:bg-[#163D57] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4E6E]"
          >
            {copy.nav.cta}
          </button>
        </div>
      </div>
    </header>
  );
}
