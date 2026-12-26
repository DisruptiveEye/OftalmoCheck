import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, Reorder } from 'motion/react';
import { Eye, ListChecks, Plus, RotateCcw, ShieldCheck, Trash2 } from 'lucide-react';
import { AaoChecklistView } from './components/AaoChecklistView';
import { HeaderBar } from './components/HeaderBar';
import { OpticalReticleGauge } from './components/OpticalReticleGauge';
import { SurgicalTaskItem } from './components/SurgicalTaskItem';
import { AAO_SECTIONS, UI_TEXT } from './i18n';
import {
  createDefaultTasks,
  type AaoChecklistState,
  type ChecklistMode,
  type Language,
  type SurgicalTask,
} from './types';
import { surgicalAudio } from './utils/surgicalAudio';

const STORAGE_KEY = 'oftalmocheck_tasks_v1';
const AAO_STORAGE_KEY = 'oftalmocheck_aao_v1';
const MODE_STORAGE_KEY = 'oftalmocheck_mode_v1';
const SOUND_STORAGE_KEY = 'oftalmocheck_sound_v1';
const LANG_STORAGE_KEY = 'oftalmocheck_lang_v1';

const ALL_AAO_ITEM_IDS = AAO_SECTIONS.flatMap((sec) => sec.items.map((item) => item.id));

function loadInitialLanguage(): Language {
  try {
    const raw = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (raw === 'es' || raw === 'en') return raw;
  } catch {
    // Default to Spanish
  }
  return 'es';
}

function loadInitialMode(): ChecklistMode {
  try {
    const raw = window.localStorage.getItem(MODE_STORAGE_KEY);
    if (raw === 'aao' || raw === 'custom') return raw;
  } catch {
    // Default to custom
  }
  return 'custom';
}

function loadInitialTasks(lang: Language): SurgicalTask[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as SurgicalTask[];
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch {
    // Fallback to default protocol tasks
  }
  return createDefaultTasks(lang);
}

function loadInitialAaoState(): AaoChecklistState {
  try {
    const raw = window.localStorage.getItem(AAO_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as AaoChecklistState;
      if (parsed && typeof parsed === 'object') {
        return parsed;
      }
    }
  } catch {
    // Default to empty state
  }
  return {};
}

function loadInitialSoundEnabled(): boolean {
  try {
    const raw = window.localStorage.getItem(SOUND_STORAGE_KEY);
    if (raw !== null) {
      return raw === 'true';
    }
  } catch {
    // Default to enabled
  }
  return true;
}

export default function App() {
  const [language, setLanguage] = useState<Language>(loadInitialLanguage);
  const [mode, setMode] = useState<ChecklistMode>(loadInitialMode);
  const [tasks, setTasks] = useState<SurgicalTask[]>(() => loadInitialTasks(loadInitialLanguage()));
  const [aaoState, setAaoState] = useState<AaoChecklistState>(loadInitialAaoState);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(loadInitialSoundEnabled);
  const inputRef = useRef<HTMLInputElement>(null);

  const t = UI_TEXT[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t.pageTitle;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // Ignore storage quota errors
    }
  }, [language, t.pageTitle]);

  useEffect(() => {
    try {
      window.localStorage.setItem(MODE_STORAGE_KEY, mode);
    } catch {
      // Ignore storage quota errors
    }
  }, [mode]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Ignore storage quota errors
    }
  }, [tasks]);

  useEffect(() => {
    try {
      window.localStorage.setItem(AAO_STORAGE_KEY, JSON.stringify(aaoState));
    } catch {
      // Ignore storage quota errors
    }
  }, [aaoState]);

  useEffect(() => {
    surgicalAudio.setEnabled(soundEnabled);
    try {
      window.localStorage.setItem(SOUND_STORAGE_KEY, String(soundEnabled));
    } catch {
      // Ignore storage quota errors
    }
  }, [soundEnabled]);

  const { activeTotal, activeCompleted } = useMemo(() => {
    if (mode === 'aao') {
      const done = ALL_AAO_ITEM_IDS.filter((id) => aaoState[id]?.completed).length;
      return { activeTotal: ALL_AAO_ITEM_IDS.length, activeCompleted: done };
    }
    const done = tasks.filter((item) => item.completed).length;
    return { activeTotal: tasks.length, activeCompleted: done };
  }, [mode, tasks, aaoState]);

  const activePending = activeTotal - activeCompleted;

  const handleChangeLanguage = (nextLang: Language) => {
    if (nextLang !== language) {
      surgicalAudio.playReorder('pickup');
      setLanguage(nextLang);
    }
  };

  const handleChangeMode = (nextMode: ChecklistMode) => {
    if (nextMode !== mode) {
      surgicalAudio.playReorder('drop');
      setMode(nextMode);
    }
  };

  const handleToggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      surgicalAudio.setEnabled(next);
      if (next) {
        surgicalAudio.playCreate();
      }
      return next;
    });
  };

  // Custom Checklist Handlers
  const handleCreateTask = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newTaskTitle.trim();
    if (!trimmed) {
      inputRef.current?.focus();
      return;
    }

    const created: SurgicalTask = {
      id: `task-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title: trimmed,
      completed: false,
      createdAt: Date.now(),
    };

    setTasks((prev) => [...prev, created]);
    setNewTaskTitle('');
    surgicalAudio.playCreate();
    inputRef.current?.focus();
  };

  const handleToggleCustomTask = (id: string) => {
    setTasks((prev) => {
      const target = prev.find((item) => item.id === id);
      if (!target) return prev;

      const nextCompleted = !target.completed;
      const nextTasks = prev.map((task) =>
        task.id === id ? { ...task, completed: nextCompleted } : task
      );

      if (nextCompleted) {
        const allDone = nextTasks.length > 0 && nextTasks.every((item) => item.completed);
        surgicalAudio.playComplete(allDone);
      } else {
        surgicalAudio.playUncheck();
      }

      return nextTasks;
    });
  };

  const handleDeleteCustomTask = (id: string) => {
    surgicalAudio.playDelete();
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const handleClearAllCustomTasks = () => {
    surgicalAudio.playDelete();
    setTasks([]);
  };

  const handleRestoreDefaults = () => {
    surgicalAudio.playCreate();
    setTasks(createDefaultTasks(language));
  };

  // AAO Checklist Handlers
  const handleToggleAaoItem = (itemId: string) => {
    setAaoState((prev) => {
      const current = prev[itemId];
      const nextCompleted = !(current?.completed ?? false);

      const nextState: AaoChecklistState = {
        ...prev,
        [itemId]: {
          completed: nextCompleted,
          selectedOption: nextCompleted ? current?.selectedOption : undefined,
        },
      };

      if (nextCompleted) {
        const allDone = ALL_AAO_ITEM_IDS.every((id) => nextState[id]?.completed);
        surgicalAudio.playComplete(allDone);
      } else {
        surgicalAudio.playUncheck();
      }

      return nextState;
    });
  };

  const handleSelectAaoOption = (itemId: string, optionId: string) => {
    setAaoState((prev) => {
      const current = prev[itemId];
      const isDeselecting = current?.completed && current?.selectedOption === optionId;

      const nextState: AaoChecklistState = {
        ...prev,
        [itemId]: isDeselecting
          ? { completed: false, selectedOption: undefined }
          : { completed: true, selectedOption: optionId },
      };

      if (!isDeselecting) {
        const allDone = ALL_AAO_ITEM_IDS.every((id) => nextState[id]?.completed);
        surgicalAudio.playComplete(allDone);
      } else {
        surgicalAudio.playUncheck();
      }

      return nextState;
    });
  };

  // Unified Reset Handler for Active Checklist Mode
  const handleResetActiveChecklist = () => {
    surgicalAudio.playReset();
    if (mode === 'aao') {
      setAaoState({});
    } else {
      setTasks((prev) => prev.map((task) => ({ ...task, completed: false })));
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-[#05080F] text-slate-100">
      {/* Optical Coordinate Grid & Calibrated Ambient Lighting */}
      <div
        aria-hidden="true"
        className="surgical-grid-bg pointer-events-none fixed inset-0 z-0 opacity-75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[420px] bg-[radial-gradient(ellipse_75%_60%_at_50%_0%,rgba(6,182,212,0.12),transparent)]"
      />

      <HeaderBar
        language={language}
        onChangeLanguage={handleChangeLanguage}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
      />

      <main className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 py-8 lg:px-10 lg:py-10">
        <div className="grid flex-1 grid-cols-1 items-start gap-8 lg:grid-cols-[360px_1fr]">
          {/* Left Console: Optical Reticle Telemetry & Reset/Clear Controls */}
          <aside className="flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-[#090F1D]/90 p-7 lg:sticky lg:top-8">
            <div>
              <div className="border-b border-slate-800/80 pb-5">
                <h1 className="font-display text-2xl font-bold tracking-tight text-white">
                  {mode === 'aao' ? t.consoleTitleAao : t.consoleTitleCustom}
                </h1>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                  {mode === 'aao' ? t.consoleDescAao : t.consoleDescCustom}
                </p>
              </div>

              <div className="my-4">
                <OpticalReticleGauge
                  total={activeTotal}
                  completed={activeCompleted}
                  language={language}
                />
              </div>

              {/* Unboxed Precision Metrics */}
              <div className="grid grid-cols-2 divide-x divide-slate-800/80 border-t border-slate-800/80 pt-5">
                <div className="pr-4">
                  <span className="block text-xs font-medium text-slate-400">
                    {t.pending}
                  </span>
                  <span className="mt-1 block font-mono text-2xl font-semibold text-white tabular-nums">
                    {activePending}
                  </span>
                </div>
                <div className="pl-5">
                  <span className="block text-xs font-medium text-slate-400">
                    {t.completed}
                  </span>
                  <span className="mt-1 block font-mono text-2xl font-semibold text-emerald-400 tabular-nums">
                    {activeCompleted}
                  </span>
                </div>
              </div>
            </div>

            {/* Reset & Delete Controls */}
            <div className="mt-8 flex flex-col gap-3 border-t border-slate-800/80 pt-6">
              <button
                type="button"
                onClick={handleResetActiveChecklist}
                disabled={activeCompleted === 0}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-slate-700/80 bg-slate-900/90 px-4 py-3 text-sm font-medium text-slate-200 transition-colors duration-150 hover:border-cyan-400/50 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="h-4 w-4 text-cyan-400 shrink-0" aria-hidden="true" />
                <span>{t.resetTasks}</span>
              </button>

              {mode === 'custom' && (
                <button
                  type="button"
                  onClick={handleClearAllCustomTasks}
                  disabled={tasks.length === 0}
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-rose-500/30 bg-rose-950/25 px-4 py-3 text-sm font-medium text-rose-200 transition-colors duration-150 hover:border-rose-400/60 hover:bg-rose-950/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 disabled:cursor-not-allowed disabled:opacity-35 whitespace-nowrap cursor-pointer"
                >
                  <Trash2 className="h-4 w-4 text-rose-400 shrink-0" aria-hidden="true" />
                  <span>{t.clearAll}</span>
                </button>
              )}
            </div>
          </aside>

          {/* Right Stage: Mode Selector + Active Checklist */}
          <section
            aria-label={mode === 'aao' ? t.modeAao : t.modeCustom}
            className="flex flex-col rounded-2xl border border-slate-800/80 bg-[#090F1D]/90 p-7"
          >
            {/* Mode Selector right at the top before "Agregar tarea" */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
              <div
                role="tablist"
                aria-label={language === 'es' ? 'Tipo de checklist' : 'Checklist type'}
                className="inline-flex w-full sm:w-auto items-center gap-1.5 rounded-xl border border-slate-800 bg-[#05080F] p-1.5"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'aao'}
                  onClick={() => handleChangeMode('aao')}
                  className={`inline-flex flex-1 sm:flex-initial items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 whitespace-nowrap cursor-pointer ${
                    mode === 'aao'
                      ? 'bg-cyan-500 text-slate-950 shadow-[0_0_20px_-4px_rgba(6,182,212,0.55)]'
                      : 'text-slate-400 hover:bg-slate-900/80 hover:text-slate-100'
                  }`}
                >
                  <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.modeAao}</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'custom'}
                  onClick={() => handleChangeMode('custom')}
                  className={`inline-flex flex-1 sm:flex-initial items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 whitespace-nowrap cursor-pointer ${
                    mode === 'custom'
                      ? 'bg-cyan-500 text-slate-950 shadow-[0_0_20px_-4px_rgba(6,182,212,0.55)]'
                      : 'text-slate-400 hover:bg-slate-900/80 hover:text-slate-100'
                  }`}
                >
                  <ListChecks className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.modeCustom}</span>
                </button>
              </div>

              {mode === 'aao' && (
                <div className="flex flex-col sm:items-end text-left sm:text-right">
                  <span className="font-display text-sm font-semibold text-cyan-300">
                    {t.aaoBannerLabel}
                  </span>
                  <span className="text-xs text-slate-400">
                    {t.aaoBannerSub}
                  </span>
                </div>
              )}
            </div>

            {mode === 'aao' ? (
              <AaoChecklistView
                language={language}
                aaoState={aaoState}
                onToggleItem={handleToggleAaoItem}
                onSelectOption={handleSelectAaoOption}
              />
            ) : (
              <>
                {/* Create Task Form */}
                <form onSubmit={handleCreateTask} className="flex flex-col gap-3 sm:flex-row">
                  <div className="relative flex-1">
                    <label htmlFor="new-surgical-task" className="sr-only">
                      {t.addTask}
                    </label>
                    <input
                      ref={inputRef}
                      id="new-surgical-task"
                      type="text"
                      value={newTaskTitle}
                      onChange={(e) => setNewTaskTitle(e.target.value)}
                      placeholder={t.inputPlaceholder}
                      maxLength={140}
                      className="h-13 w-full rounded-xl border border-slate-700/90 bg-[#060A14] px-4 text-base text-white placeholder-slate-500 transition-colors duration-150 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/25"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex h-13 items-center justify-center gap-2 rounded-xl bg-cyan-500 px-6 text-sm font-semibold text-slate-950 shadow-[0_0_24px_-4px_rgba(6,182,212,0.6)] transition-all duration-150 hover:bg-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 active:scale-[0.99] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Plus className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                    <span>{t.addTask}</span>
                  </button>
                </form>

                {/* Section Header */}
                <div className="mt-7 mb-4 flex items-center justify-between gap-4 border-b border-slate-800/80 pb-3">
                  <div className="flex items-center gap-3">
                    <h2 className="font-display text-lg font-semibold tracking-wide text-slate-100">
                      {t.customSectionTitle}
                    </h2>
                    {tasks.length > 1 && (
                      <span className="hidden sm:inline-block text-xs text-slate-500">
                        {t.dragHint}
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0">
                    {tasks.length} {tasks.length === 1 ? t.itemSingular : t.itemPlural}
                  </span>
                </div>

                {/* Drag-and-Drop Task List or Empty State */}
                {tasks.length > 0 ? (
                  <Reorder.Group
                    axis="y"
                    values={tasks}
                    onReorder={setTasks}
                    className="surgical-scroll flex flex-1 flex-col gap-3 overflow-y-auto pr-1"
                  >
                    <AnimatePresence initial={false}>
                      {tasks.map((task, index) => (
                        <SurgicalTaskItem
                          key={task.id}
                          task={task}
                          index={index}
                          language={language}
                          onToggle={handleToggleCustomTask}
                          onDelete={handleDeleteCustomTask}
                          onDragPickup={() => surgicalAudio.playReorder('pickup')}
                          onDragDrop={() => surgicalAudio.playReorder('drop')}
                        />
                      ))}
                    </AnimatePresence>
                  </Reorder.Group>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.25 }}
                    className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-slate-800 bg-[#060A14]/60 px-6 py-16 text-center"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border border-slate-800 bg-slate-900/70 text-cyan-400">
                      <Eye className="h-7 w-7" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-white">
                      {t.emptyTitle}
                    </h3>
                    <p className="mt-1.5 max-w-sm text-sm text-slate-400">
                      {t.emptyDesc}
                    </p>
                    <button
                      type="button"
                      onClick={handleRestoreDefaults}
                      className="mt-6 inline-flex items-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-950/30 px-4 py-2.5 text-sm font-medium text-cyan-200 transition-colors duration-150 hover:border-cyan-400 hover:bg-cyan-900/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 whitespace-nowrap cursor-pointer"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>{t.loadBaseProtocol}</span>
                    </button>
                  </motion.div>
                )}
              </>
            )}
          </section>
        </div>
      </main>

      <footer className="relative z-10 border-t border-slate-800/70 bg-[#070B14]/80 px-6 py-4 text-center">
        <p className="text-xs text-slate-400">
          OftalmoCheck - 2026 © by Dr. Lisandro M. Carnielli, MD
        </p>
      </footer>
    </div>
  );
}
