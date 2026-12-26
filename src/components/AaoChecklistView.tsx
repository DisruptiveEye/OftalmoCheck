import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import type { AaoChecklistState, Language } from '../types';
import { AAO_SECTIONS, UI_TEXT } from '../i18n';

interface AaoChecklistViewProps {
  language: Language;
  aaoState: AaoChecklistState;
  onToggleItem: (itemId: string) => void;
  onSelectOption: (itemId: string, optionId: string) => void;
}

export function AaoChecklistView({
  language,
  aaoState,
  onToggleItem,
  onSelectOption,
}: AaoChecklistViewProps) {
  const t = UI_TEXT[language];

  return (
    <div className="flex flex-col gap-8">
      {AAO_SECTIONS.map((section) => {
        const sectionDone = section.items.filter((item) => aaoState[item.id]?.completed).length;
        const sectionTotal = section.items.length;
        const sectionComplete = sectionDone === sectionTotal;

        return (
          <section
            key={section.id}
            aria-labelledby={`aao-section-${section.id}`}
            className="flex flex-col gap-3"
          >
            {/* Section Header */}
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-slate-800/80 pb-3">
              <div className="flex items-baseline gap-3">
                <span
                  className={`font-mono text-xs font-semibold tabular-nums ${
                    sectionComplete ? 'text-emerald-400' : 'text-cyan-400'
                  }`}
                >
                  {section.index}
                </span>
                <h2
                  id={`aao-section-${section.id}`}
                  className="font-display text-lg font-bold tracking-wide text-white"
                >
                  {section.code}
                </h2>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <span className="text-sm font-medium text-slate-300">
                  {section.phase[language]}
                </span>
              </div>

              <span
                className={`font-mono text-xs font-medium tabular-nums ${
                  sectionComplete ? 'text-emerald-300' : 'text-slate-400'
                }`}
              >
                {t.sectionProgress(sectionDone, sectionTotal)}
              </span>
            </div>

            {/* Section Checklist Items */}
            <ul className="flex flex-col gap-2.5">
              {section.items.map((item, idx) => {
                const state = aaoState[item.id] ?? { completed: false };
                const isCompleted = state.completed;
                const selectedOption = state.selectedOption;
                const formattedStep = String(idx + 1).padStart(2, '0');
                const hasOptions = Boolean(item.options && item.options.length > 0);

                return (
                  <li key={item.id} className="list-none">
                    {item.groupLabel && (
                      <p className="mb-2 mt-2 pl-1 font-display text-xs font-semibold tracking-wide text-cyan-300/90">
                        {item.groupLabel[language]}
                      </p>
                    )}

                    <div
                      role="button"
                      tabIndex={0}
                      aria-pressed={isCompleted}
                      onClick={() => onToggleItem(item.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onToggleItem(item.id);
                        }
                      }}
                      className={`group relative flex w-full cursor-pointer flex-col gap-3 overflow-hidden rounded-xl border px-4 py-3.5 text-left transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                        isCompleted
                          ? 'border-emerald-400/75 bg-gradient-to-r from-emerald-950/95 via-emerald-900/85 to-teal-950/90 shadow-[0_0_30px_-6px_rgba(16,185,129,0.55)]'
                          : 'border-slate-800/90 bg-[#0B1221]/95 hover:border-cyan-400/50 hover:bg-[#0E172A]'
                      }`}
                    >
                      {/* Optical laser sweep beam on completion */}
                      {isCompleted && (
                        <motion.div
                          key={`sweep-aao-${item.id}`}
                          aria-hidden="true"
                          initial={{ x: '-110%', opacity: 0.9 }}
                          animate={{ x: '220%', opacity: 0 }}
                          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-emerald-300/30 to-transparent"
                        />
                      )}

                      {/* Primary Row */}
                      <div className="relative z-10 flex items-center justify-between gap-4">
                        <div className="flex min-w-0 flex-1 items-center gap-3.5">
                          {/* Precision Reticle Checkbox */}
                          <div
                            className={`relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                              isCompleted
                                ? 'border-emerald-300 bg-emerald-500 text-slate-950 shadow-[0_0_16px_rgba(16,185,129,0.8)]'
                                : 'border-slate-600 bg-slate-900/90 text-transparent group-hover:border-cyan-400'
                            }`}
                          >
                            {isCompleted ? (
                              <motion.div
                                initial={{ scale: 0.4, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                              >
                                <Check className="h-4 w-4 stroke-[3]" aria-hidden="true" />
                              </motion.div>
                            ) : (
                              <span className="h-1.5 w-1.5 rounded-full bg-slate-600 transition-colors group-hover:bg-cyan-400" />
                            )}
                          </div>

                          {/* Step Number */}
                          <span
                            className={`font-mono text-xs font-medium tabular-nums transition-colors duration-300 shrink-0 ${
                              isCompleted
                                ? 'text-emerald-300'
                                : 'text-slate-500 group-hover:text-cyan-400'
                            }`}
                          >
                            {formattedStep}
                          </span>

                          {/* Item Title */}
                          <span
                            className={`text-sm sm:text-base font-medium leading-snug transition-colors duration-300 ${
                              isCompleted ? 'text-emerald-50' : 'text-slate-100'
                            }`}
                          >
                            {item.title[language]}
                          </span>
                        </div>

                        <span
                          className={`hidden sm:inline-block font-mono text-xs font-medium transition-colors duration-300 whitespace-nowrap shrink-0 ${
                            isCompleted ? 'text-emerald-300' : 'text-slate-500'
                          }`}
                        >
                          {isCompleted ? t.statusCompleted : t.statusPending}
                        </span>
                      </div>

                      {/* Sub-details (clean unboxed typographic list) */}
                      {item.bullets && item.bullets.length > 0 && (
                        <div
                          className={`relative z-10 flex flex-wrap items-center gap-x-2.5 gap-y-1 pl-[4.25rem] text-xs sm:text-sm ${
                            isCompleted ? 'text-emerald-200/90' : 'text-slate-400'
                          }`}
                        >
                          {item.bullets.map((b, bIdx) => (
                            <span key={bIdx} className="inline-flex items-center gap-2.5">
                              {bIdx > 0 && (
                                <span
                                  aria-hidden="true"
                                  className={isCompleted ? 'text-emerald-400/60' : 'text-slate-600'}
                                >
                                  ·
                                </span>
                              )}
                              <span>{b[language]}</span>
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Clinical Choice Controls (for multi-choice AAO items) */}
                      {hasOptions && item.options && (
                        <div
                          className="relative z-10 flex flex-wrap items-center gap-2 pl-[4.25rem]"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {item.options.map((opt) => {
                            const isSelected = isCompleted && selectedOption === opt.id;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                aria-pressed={isSelected}
                                onClick={() => onSelectOption(item.id, opt.id)}
                                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer ${
                                  isSelected
                                    ? 'border-emerald-300 bg-emerald-400 text-slate-950 font-semibold shadow-[0_0_14px_rgba(16,185,129,0.5)]'
                                    : isCompleted
                                      ? 'border-emerald-500/35 bg-emerald-950/60 text-emerald-100 hover:border-emerald-300/70'
                                      : 'border-slate-700/90 bg-slate-900/90 text-slate-300 hover:border-cyan-400/60 hover:text-cyan-200'
                                }`}
                              >
                                {opt.label[language]}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
