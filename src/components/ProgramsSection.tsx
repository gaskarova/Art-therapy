import {useState} from 'react';
import {Check} from 'lucide-react';
import type {Language, ProgramCategory} from '../types';
import {CATEGORY_LABELS, STUDIO_PROGRAMS, UI_COPY} from '../i18n/translations';
import {formatKgs} from '../utils/oshTime';
import {ImageWithFallback} from './ImageWithFallback';

interface ProgramsSectionProps {
  lang: Language;
  selectedProgramId: string;
  onSelectProgram: (programId: string) => void;
}

const CATEGORIES: ProgramCategory[] = ['all', 'individual', 'group', 'pass'];

export function ProgramsSection({
  lang,
  selectedProgramId,
  onSelectProgram,
}: ProgramsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProgramCategory>('all');
  const copy = UI_COPY[lang];
  const categoryLabels = CATEGORY_LABELS[lang];

  const filteredPrograms =
    activeCategory === 'all'
      ? STUDIO_PROGRAMS
      : STUDIO_PROGRAMS.filter((p) => p.category === activeCategory);

  return (
    <section id="programs" className="py-16 sm:py-24 border-t border-[#E2E4DF]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#1D4E6E] mb-2">
              {copy.programsSection.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#181B19] text-balance">
              {copy.programsSection.title}
            </h2>
            <p className="mt-3 text-base text-[#555A56] leading-relaxed max-w-[62ch]">
              {copy.programsSection.subtitle}
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label={copy.programsSection.kicker}
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EAECE7] rounded-lg self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1D4E6E] ${
                    isActive
                      ? 'bg-white text-[#181B19] shadow-xs'
                      : 'text-[#555A56] hover:text-[#181B19]'
                  }`}
                >
                  {categoryLabels[category]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Program Cards Grid — asymmetric visual hierarchy for primary formats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPrograms.map((program, idx) => {
            const isSelected = selectedProgramId === program.id;
            const isFeaturedWide = idx === 0 && filteredPrograms.length >= 4;

            return (
              <article
                key={program.id}
                className={`bg-white border rounded-lg overflow-hidden flex flex-col justify-between transition-colors duration-150 ${
                  isSelected ? 'border-[#1D4E6E]' : 'border-[#E2E4DF]'
                } ${isFeaturedWide ? 'md:col-span-2 lg:col-span-2' : ''}`}
              >
                <div>
                  {program.image && (
                    <div
                      className={`w-full overflow-hidden border-b border-[#E2E4DF] ${
                        isFeaturedWide ? 'h-56 sm:h-64' : 'h-48'
                      }`}
                    >
                      <ImageWithFallback
                        src={program.image}
                        alt={program.titles[lang]}
                        fallbackTitle={program.titles[lang]}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <div className="p-6">
                    {/* Clean unboxed metadata row */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#555A56] mb-3">
                      <div className="flex items-center gap-2">
                        <span className="font-mono-tabular font-medium text-[#1D4E6E]">
                          {program.number}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{categoryLabels[program.category]}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {program.durationMinutes} {copy.programsSection.minutesSuffix}
                        </span>
                      </div>
                      <span className="font-mono-tabular text-sm font-semibold text-[#181B19]">
                        {formatKgs(program.priceKgs, lang)}
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#181B19] tracking-tight">
                      {program.titles[lang]}
                    </h3>

                    <p className="mt-2.5 text-sm text-[#555A56] leading-relaxed">
                      {program.descriptions[lang]}
                    </p>

                    <div className="mt-4 pt-4 border-t border-[#EAECE7] space-y-1.5 text-xs text-[#555A56]">
                      <p>{program.materials[lang]}</p>
                      <p className="text-[#181B19] font-medium">{program.outcomes[lang]}</p>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() => onSelectProgram(program.id)}
                    className={`w-full px-4 py-2.5 min-h-[42px] text-sm font-semibold rounded-md flex items-center justify-center gap-2 transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4E6E] ${
                      isSelected
                        ? 'bg-[#1D4E6E] text-white'
                        : 'bg-[#F6F6F3] text-[#181B19] border border-[#D4D7D0] hover:border-[#1D4E6E] hover:text-[#1D4E6E]'
                    }`}
                  >
                    {isSelected && <Check className="w-4 h-4 shrink-0" />}
                    <span>
                      {isSelected
                        ? copy.programsSection.selectedBtn
                        : copy.programsSection.selectBtn}
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
