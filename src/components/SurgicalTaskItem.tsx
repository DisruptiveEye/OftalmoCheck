import { useRef, useState } from 'react';
import { motion, Reorder } from 'motion/react';
import { Check, GripVertical, Trash2 } from 'lucide-react';
import type { Language, SurgicalTask } from '../types';
import { DEFAULT_TASK_TITLES, UI_TEXT } from '../i18n';

interface SurgicalTaskItemProps {
  task: SurgicalTask;
  index: number;
  language: Language;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onDragPickup?: () => void;
  onDragDrop?: () => void;
}

export function SurgicalTaskItem({
  task,
  index,
  language,
  onToggle,
  onDelete,
  onDragPickup,
  onDragDrop,
}: SurgicalTaskItemProps) {
  const t = UI_TEXT[language];
  const formattedIndex = String(index + 1).padStart(2, '0');
  const [isDragging, setIsDragging] = useState(false);
  const justDraggedRef = useRef(false);

  const displayTitle =
    task.i18nKey && DEFAULT_TASK_TITLES[task.i18nKey]
      ? DEFAULT_TASK_TITLES[task.i18nKey][language]
      : task.title;

  const handleClick = () => {
    if (justDraggedRef.current) {
      justDraggedRef.current = false;
      return;
    }
    onToggle(task.id);
  };

  return (
    <Reorder.Item
      value={task}
      id={task.id}
      initial={{ opacity: 0, y: 12, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: 24, scale: 0.97 }}
      whileDrag={{
        scale: 1.02,
        zIndex: 40,
        boxShadow: task.completed
          ? '0 18px 40px -10px rgba(16, 185, 129, 0.55)'
          : '0 18px 40px -10px rgba(34, 211, 238, 0.35)',
      }}
      onDragStart={() => {
        setIsDragging(true);
        justDraggedRef.current = true;
        onDragPickup?.();
      }}
      onDragEnd={() => {
        setIsDragging(false);
        onDragDrop?.();
        window.setTimeout(() => {
          justDraggedRef.current = false;
        }, 120);
      }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="relative list-none select-none"
    >
      <div
        role="button"
        tabIndex={0}
        aria-pressed={task.completed}
        onClick={handleClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onToggle(task.id);
          }
        }}
        className={`group relative flex min-h-[68px] w-full items-center justify-between gap-4 overflow-hidden rounded-xl border px-4 py-4 text-left transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
          isDragging ? 'cursor-grabbing' : 'cursor-pointer'
        } ${
          task.completed
            ? 'border-emerald-400/75 bg-gradient-to-r from-emerald-950/95 via-emerald-900/85 to-teal-950/90 shadow-[0_0_30px_-6px_rgba(16,185,129,0.55)]'
            : 'border-slate-800/90 bg-[#0B1221]/95 hover:border-cyan-400/50 hover:bg-[#0E172A]'
        }`}
      >
        {/* Optical laser sweep beam triggered when marked as completed */}
        {task.completed && (
          <motion.div
            key={`sweep-${task.id}`}
            aria-hidden="true"
            initial={{ x: '-110%', opacity: 0.9 }}
            animate={{ x: '220%', opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-emerald-300/30 to-transparent"
          />
        )}

        {/* Left: Drag handle + Optical reticle checkbox + index + task title */}
        <div className="relative z-10 flex min-w-0 flex-1 items-center gap-3.5">
          {/* Tactile Drag Indicator */}
          <span
            aria-hidden="true"
            className={`flex h-7 w-5 shrink-0 items-center justify-center rounded transition-colors ${
              isDragging
                ? 'cursor-grabbing text-cyan-300'
                : task.completed
                  ? 'cursor-grab text-emerald-300/50 group-hover:text-emerald-200'
                  : 'cursor-grab text-slate-600 group-hover:text-cyan-400'
            }`}
          >
            <GripVertical className="h-4 w-4" />
          </span>

          {/* Precision Reticle Checkbox */}
          <div
            className={`relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
              task.completed
                ? 'border-emerald-300 bg-emerald-500 text-slate-950 shadow-[0_0_16px_rgba(16,185,129,0.8)]'
                : 'border-slate-600 bg-slate-900/90 text-transparent group-hover:border-cyan-400'
            }`}
          >
            {task.completed ? (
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

          {/* Step Index */}
          <span
            className={`font-mono text-xs font-medium tabular-nums transition-colors duration-300 shrink-0 ${
              task.completed ? 'text-emerald-300' : 'text-slate-500 group-hover:text-cyan-400'
            }`}
          >
            {formattedIndex}
          </span>

          {/* Task Title */}
          <span
            className={`text-base font-medium leading-snug transition-colors duration-300 ${
              task.completed ? 'text-emerald-50' : 'text-slate-100'
            }`}
          >
            {displayTitle}
          </span>
        </div>

        {/* Right: Explicit State Text + Delete Affordance */}
        <div className="relative z-10 flex items-center gap-4 shrink-0">
          <span
            className={`hidden sm:inline-block font-mono text-xs font-medium transition-colors duration-300 whitespace-nowrap ${
              task.completed ? 'text-emerald-300' : 'text-slate-500'
            }`}
          >
            {task.completed ? t.statusCompleted : t.statusPending}
          </span>

          <button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              onDelete(task.id);
            }}
            aria-label={t.deleteTaskAria(displayTitle)}
            title={t.deleteTaskTitle}
            className={`flex h-9 w-9 items-center justify-center rounded-lg border border-transparent transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 cursor-pointer ${
              task.completed
                ? 'text-emerald-200/70 hover:border-emerald-400/30 hover:bg-emerald-950/70 hover:text-white'
                : 'text-slate-500 hover:border-rose-500/30 hover:bg-rose-950/40 hover:text-rose-300'
            }`}
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </Reorder.Item>
  );
}
