import { motion } from 'motion/react';
import type { Language } from '../types';
import { UI_TEXT } from '../i18n';

interface OpticalReticleGaugeProps {
  total: number;
  completed: number;
  language: Language;
}

export function OpticalReticleGauge({
  total,
  completed,
  language,
}: OpticalReticleGaugeProps) {
  const t = UI_TEXT[language];
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
  const allCompleted = total > 0 && completed === total;

  const radius = 84;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const accentStroke = allCompleted ? '#10B981' : '#22D3EE';
  const glowColor = allCompleted ? 'rgba(16, 185, 129, 0.35)' : 'rgba(34, 211, 238, 0.25)';

  return (
    <div className="relative flex flex-col items-center justify-center py-4">
      <div className="relative flex h-56 w-56 items-center justify-center">
        {/* Subtle ambient optical aura behind reticle */}
        <div
          className="pointer-events-none absolute inset-6 rounded-full transition-colors duration-500 blur-2xl"
          style={{ backgroundColor: glowColor }}
        />

        <svg
          viewBox="0 0 220 220"
          className="h-full w-full"
          role="img"
          aria-label={t.gaugeAriaLabel(percentage)}
        >
          {/* Outer corneal axis degree ring (ophthalmology protractor 0-360°) */}
          <g className="origin-center animate-[spin_90s_linear_infinite] motion-reduce:animate-none">
            <circle
              cx="110"
              cy="110"
              r="102"
              fill="none"
              stroke="rgba(148, 163, 184, 0.16)"
              strokeWidth="1"
              strokeDasharray="2 6"
            />
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const x1 = 110 + Math.cos(rad) * 97;
              const y1 = 110 + Math.sin(rad) * 97;
              const x2 = 110 + Math.cos(rad) * 104;
              const y2 = 110 + Math.sin(rad) * 104;
              return (
                <line
                  key={deg}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={deg % 90 === 0 ? 'rgba(34, 211, 238, 0.45)' : 'rgba(148, 163, 184, 0.25)'}
                  strokeWidth={deg % 90 === 0 ? '1.5' : '1'}
                />
              );
            })}
          </g>

          {/* Static surgical crosshair ticks */}
          <line x1="110" y1="16" x2="110" y2="28" stroke="rgba(148, 163, 184, 0.35)" strokeWidth="1.2" />
          <line x1="110" y1="192" x2="110" y2="204" stroke="rgba(148, 163, 184, 0.35)" strokeWidth="1.2" />
          <line x1="16" y1="110" x2="28" y2="110" stroke="rgba(148, 163, 184, 0.35)" strokeWidth="1.2" />
          <line x1="192" y1="110" x2="204" y2="110" stroke="rgba(148, 163, 184, 0.35)" strokeWidth="1.2" />

          {/* Background track ring */}
          <circle
            cx="110"
            cy="110"
            r={radius}
            fill="none"
            stroke="rgba(30, 41, 59, 0.85)"
            strokeWidth="8"
          />

          {/* Inner optical iris guide ring */}
          <circle
            cx="110"
            cy="110"
            r="68"
            fill="none"
            stroke={allCompleted ? 'rgba(16, 185, 129, 0.25)' : 'rgba(34, 211, 238, 0.14)'}
            strokeWidth="1"
          />

          {/* Progress arc */}
          <motion.circle
            cx="110"
            cy="110"
            r={radius}
            fill="none"
            stroke={accentStroke}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={false}
            animate={{ strokeDashoffset }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            transform="rotate(-90 110 110)"
            style={{
              filter: `drop-shadow(0 0 8px ${allCompleted ? 'rgba(16,185,129,0.65)' : 'rgba(34,211,238,0.55)'})`,
            }}
          />
        </svg>

        {/* Center telemetry readout */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span
            className={`font-mono text-4xl font-semibold tracking-tight tabular-nums transition-colors duration-300 ${
              allCompleted ? 'text-emerald-300' : 'text-white'
            }`}
          >
            {percentage}%
          </span>
          <span className="mt-1 font-mono text-xs text-slate-400 tabular-nums">
            {completed} / {total} {t.tasksUnit}
          </span>
        </div>
      </div>

      {/* Explicit accessible state text (non-hue-only) */}
      <div className="mt-2 text-center">
        <p
          className={`font-display text-sm font-semibold tracking-wide transition-colors duration-300 ${
            allCompleted
              ? 'text-emerald-300'
              : total === 0
                ? 'text-slate-400'
                : 'text-cyan-300'
          }`}
        >
          {total === 0 ? t.gaugeEmpty : allCompleted ? t.gaugeDone : t.gaugeInProgress}
        </p>
      </div>
    </div>
  );
}
