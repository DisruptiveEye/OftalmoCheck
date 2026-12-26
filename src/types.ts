export type Language = 'es' | 'en';

export type ChecklistMode = 'aao' | 'custom';

export interface SurgicalTask {
  id: string;
  title: string;
  i18nKey?: string;
  completed: boolean;
  createdAt: number;
}

export type AaoSectionId = 'sign_in' | 'time_out' | 'sign_out';

export interface AaoItemState {
  completed: boolean;
  selectedOption?: string;
}

export type AaoChecklistState = Record<string, AaoItemState>;

export const DEFAULT_CUSTOM_TASK_KEYS = [
  'custom_task_1',
  'custom_task_2',
  'custom_task_3',
  'custom_task_4',
  'custom_task_5',
] as const;

export function createDefaultTasks(lang: Language = 'es'): SurgicalTask[] {
  const now = Date.now();
  const titles: Record<(typeof DEFAULT_CUSTOM_TASK_KEYS)[number], Record<Language, string>> = {
    custom_task_1: {
      es: 'Calibrar microscopio quirúrgico y enfoque coaxial',
      en: 'Calibrate surgical microscope and coaxial focus',
    },
    custom_task_2: {
      es: 'Verificar potencia y biometría del lente intraocular (LIO)',
      en: 'Verify intraocular lens (IOL) power and biometry',
    },
    custom_task_3: {
      es: 'Comprobar parámetros de facoemulsificación e irrigación',
      en: 'Check phacoemulsification and irrigation parameters',
    },
    custom_task_4: {
      es: 'Confirmar asepsia ocular y marcaje del ojo a intervenir',
      en: 'Confirm ocular asepsis and operative eye site marking',
    },
    custom_task_5: {
      es: 'Validar solución viscoelástica y set de microincisión',
      en: 'Validate viscoelastic solution and microincision set',
    },
  };

  return DEFAULT_CUSTOM_TASK_KEYS.map((key, idx) => ({
    id: `task-init-${now}-${idx}`,
    i18nKey: key,
    title: titles[key][lang],
    completed: false,
    createdAt: now + idx,
  }));
}
