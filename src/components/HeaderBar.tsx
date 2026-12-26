import { useEffect, useState } from 'react';
import { Maximize2, Minimize2, Volume2, VolumeX } from 'lucide-react';
import type { Language } from '../types';
import { UI_TEXT } from '../i18n';

interface HeaderBarProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export function HeaderBar({
  language,
  onChangeLanguage,
  soundEnabled,
  onToggleSound,
}: HeaderBarProps) {
  const t = UI_TEXT[language];
  const locale = language === 'es' ? 'es-ES' : 'en-US';

  const formatTime = () =>
    new Date().toLocaleTimeString(locale, {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });

  const [timeStr, setTimeStr] = useState<string>(formatTime);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    setTimeStr(formatTime());
    const interval = window.setInterval(() => {
      setTimeStr(formatTime());
    }, 1000);
    return () => window.clearInterval(interval);
  }, [locale]);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be restricted in embedded preview iframes
    }
  };

  return (
    <header className="relative z-10 border-b border-slate-800/80 bg-[#070B14]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-3.5 lg:px-10">
        {/* Zone 1: Brand Wordmark + Attribution */}
        <div className="flex items-center gap-3 whitespace-nowrap shrink-0">
          <svg
            viewBox="0 0 32 32"
            className="h-7 w-7 text-cyan-400 shrink-0"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="16" cy="16" r="13" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.4" />
            <circle cx="16" cy="16" r="7.5" stroke="currentColor" strokeWidth="1.75" />
            <circle cx="16" cy="16" r="2.2" fill="currentColor" />
            <path d="M16 1V5M16 27V31M1 16H5M27 16H31" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <span className="font-display text-xl font-bold tracking-wide text-white whitespace-nowrap shrink-0">
            OftalmoCheck
          </span>
          <span className="hidden sm:inline-block text-xs font-normal text-slate-400 whitespace-nowrap shrink-0">
            created by Dr. Lisandro M. Carnielli, MD
          </span>
        </div>

        {/* Zone 2: Clean Contextual Title */}
        <div className="hidden xl:flex items-center gap-3 text-sm text-slate-400 whitespace-nowrap">
          <span className="font-medium text-slate-200">{t.headerSubtitle}</span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span>{t.headerProtocol}</span>
        </div>

        {/* Zone 3: Live OR Clock + Language, Audio & Fullscreen Controls */}
        <div className="flex items-center gap-2.5 shrink-0">
          <time
            dateTime={timeStr}
            className="hidden sm:inline-block pr-1.5 font-mono text-sm font-medium tracking-wider text-cyan-300 tabular-nums whitespace-nowrap"
          >
            {timeStr}
          </time>

          {/* Language Switcher ES / EN */}
          <div
            role="group"
            aria-label={language === 'es' ? 'Idioma de la aplicación' : 'Application language'}
            className="inline-flex items-center rounded-lg border border-slate-700/80 bg-slate-900/90 p-0.5 shrink-0"
          >
            <button
              type="button"
              onClick={() => onChangeLanguage('es')}
              aria-pressed={language === 'es'}
              className={`rounded-md px-2.5 py-1.5 font-mono text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 whitespace-nowrap cursor-pointer ${
                language === 'es'
                  ? 'bg-cyan-500 text-slate-950'
                  : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => onChangeLanguage('en')}
              aria-pressed={language === 'en'}
              className={`rounded-md px-2.5 py-1.5 font-mono text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 whitespace-nowrap cursor-pointer ${
                language === 'en'
                  ? 'bg-cyan-500 text-slate-950'
                  : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 whitespace-nowrap shrink-0 cursor-pointer ${
              soundEnabled
                ? 'border-cyan-500/40 bg-cyan-950/35 text-cyan-200 hover:border-cyan-400/70'
                : 'border-slate-700/80 bg-slate-900/80 text-slate-400 hover:border-slate-600 hover:text-slate-200'
            }`}
            title={soundEnabled ? t.soundTitleOn : t.soundTitleOff}
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
            ) : (
              <VolumeX className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{soundEnabled ? t.soundOn : t.soundOff}</span>
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/80 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors duration-150 hover:border-cyan-500/50 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 whitespace-nowrap shrink-0 cursor-pointer"
            title={isFullscreen ? t.fullscreenTitleExit : t.fullscreenTitleEnter}
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
            )}
            <span className="hidden md:inline">
              {isFullscreen ? t.fullscreenExit : t.fullscreenEnter}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
