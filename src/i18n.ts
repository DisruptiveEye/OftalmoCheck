import type { AaoSectionId, Language } from './types';

export interface LocalizedString {
  es: string;
  en: string;
}

export interface AaoOption {
  id: string;
  label: LocalizedString;
}

export interface AaoChecklistItemDef {
  id: string;
  title: LocalizedString;
  groupLabel?: LocalizedString;
  bullets?: LocalizedString[];
  options?: AaoOption[];
}

export interface AaoSectionDef {
  id: AaoSectionId;
  index: string;
  code: string;
  phase: LocalizedString;
  items: AaoChecklistItemDef[];
}

export const DEFAULT_TASK_TITLES: Record<string, LocalizedString> = {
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

export const AAO_SECTIONS: AaoSectionDef[] = [
  {
    id: 'sign_in',
    index: '01',
    code: 'SIGN IN',
    phase: {
      es: 'Antes de la anestesia',
      en: 'Before anesthesia',
    },
    items: [
      {
        id: 'si_patient_confirmed',
        title: {
          es: 'El paciente ha confirmado',
          en: 'Patient has confirmed',
        },
        bullets: [
          { es: 'Identidad', en: 'Identity' },
          { es: 'Sitio quirúrgico', en: 'Site' },
          { es: 'Procedimiento', en: 'Procedure' },
          { es: 'Consentimiento', en: 'Consent' },
        ],
      },
      {
        id: 'si_site_marked',
        title: {
          es: 'Sitio quirúrgico marcado',
          en: 'Site marked',
        },
      },
      {
        id: 'si_history_physical',
        title: {
          es: 'Historia clínica y examen físico revisados',
          en: 'History & physical reviewed',
        },
      },
      {
        id: 'si_imaging_reviewed',
        title: {
          es: 'Estudios de imagen revisados, si aplica',
          en: 'Imaging reviewed, if applicable',
        },
      },
      {
        id: 'si_presurgical_complete',
        title: {
          es: 'Evaluación prequirúrgica completa',
          en: 'Presurgical assessment complete',
        },
      },
      {
        id: 'si_preanesthesia_complete',
        title: {
          es: 'Evaluación preanestésica completa',
          en: 'Preanesthesia assessment complete',
        },
      },
      {
        id: 'si_anesthesia_check',
        title: {
          es: 'Control de seguridad anestésica realizado',
          en: 'Anesthesia safety check done',
        },
      },
      {
        id: 'si_airway_risk',
        groupLabel: {
          es: '¿El paciente presenta:',
          en: 'Does patient have:',
        },
        title: {
          es: '¿Riesgo de vía aérea difícil / aspiración?',
          en: 'Difficult airway / aspiration risk?',
        },
        options: [
          { id: 'na', label: { es: 'No aplica', en: 'Not applicable' } },
          { id: 'no', label: { es: 'No', en: 'No' } },
          {
            id: 'yes',
            label: {
              es: 'Sí: equipo y asistencia disponibles',
              en: 'Yes: equipment/assistance available',
            },
          },
        ],
      },
      {
        id: 'si_flomax',
        title: {
          es: '¿Antecedente de Flomax / inhibidor alfa 1-A?',
          en: 'History of Flomax / alpha 1-A inhibitor?',
        },
        options: [
          { id: 'no', label: { es: 'No', en: 'No' } },
          { id: 'yes', label: { es: 'Sí', en: 'Yes' } },
        ],
      },
      {
        id: 'si_anticoagulants',
        title: {
          es: '¿Antecedente de anticoagulantes?',
          en: 'History of anticoagulants?',
        },
        options: [
          { id: 'no', label: { es: 'No', en: 'No' } },
          { id: 'yes_continued', label: { es: 'Sí · Continuados', en: 'Yes · Continued' } },
          {
            id: 'yes_stopped',
            label: { es: 'Sí · Suspendidos según indicación', en: 'Yes · Stopped as instructed' },
          },
        ],
      },
    ],
  },
  {
    id: 'time_out',
    index: '02',
    code: 'TIME OUT',
    phase: {
      es: 'Antes de la incisión',
      en: 'Before incision',
    },
    items: [
      {
        id: 'to_team_intro',
        title: {
          es: 'Todos los miembros del equipo se han presentado por nombre y rol',
          en: 'All team members have introduced themselves by name and role',
        },
      },
      {
        id: 'to_orally_confirm_all',
        title: {
          es: 'Cirujano, anestesiólogo y enfermería confirman verbalmente',
          en: 'Surgeon, anesthesia provider, and nurse orally confirm',
        },
        bullets: [
          { es: 'Paciente', en: 'Patient' },
          { es: 'Sitio quirúrgico', en: 'Site' },
          { es: 'Procedimiento', en: 'Procedure' },
          { es: 'Alergias', en: 'Allergies' },
        ],
      },
      {
        id: 'to_orally_confirm_surgeon_nurse',
        title: {
          es: 'Cirujano y enfermería confirman verbalmente',
          en: 'Surgeon and nurse orally confirm',
        },
        bullets: [
          { es: 'Profilaxis antibiótica', en: 'Antibiotic prophylaxis' },
          { es: 'Mitomicina-C / antineoplásicos', en: 'Mitomycin-C / anti-neoplastics' },
          { es: 'Modelo y potencia de implante', en: 'Implant style and power' },
          { es: 'Dispositivos', en: 'Devices' },
          { es: 'Tejido', en: 'Tissue' },
          { es: 'Gas', en: 'Gas' },
          { es: 'Colorantes / tinciones', en: 'Dyes' },
        ],
      },
      {
        id: 'to_surgeon_reviews',
        groupLabel: {
          es: 'Eventos críticos previstos',
          en: 'Anticipated critical events',
        },
        title: {
          es: 'El cirujano revisa',
          en: 'Surgeon reviews',
        },
        bullets: [
          { es: 'Pasos críticos o inesperados', en: 'Critical or unexpected steps' },
        ],
      },
      {
        id: 'to_anesthesia_reviews',
        title: {
          es: 'El proveedor de anestesia revisa',
          en: 'Anesthesia provider reviews',
        },
        bullets: [
          { es: 'Inquietudes específicas del paciente', en: 'Any patient-specific concerns' },
        ],
      },
      {
        id: 'to_nursing_reviews',
        title: {
          es: 'El equipo de enfermería revisa',
          en: 'Nursing team reviews',
        },
        bullets: [
          {
            es: 'Esterilidad (incluidos resultados de indicadores)',
            en: 'Sterility (including indicator results)',
          },
          { es: 'Problemas de equipamiento', en: 'Equipment issues' },
          { es: 'Riesgo de incendio', en: 'Fire risk' },
          { es: 'Observaciones / inquietudes', en: 'Concerns' },
        ],
      },
    ],
  },
  {
    id: 'sign_out',
    index: '03',
    code: 'SIGN OUT',
    phase: {
      es: 'Antes de salir del quirófano',
      en: 'Before leaving operating room',
    },
    items: [
      {
        id: 'so_procedure_recorded',
        groupLabel: {
          es: 'Enfermería confirma verbalmente con el equipo:',
          en: 'Nurse orally confirms with team:',
        },
        title: {
          es: 'Nombre del procedimiento registrado',
          en: 'Name of procedure recorded',
        },
      },
      {
        id: 'so_instrument_count',
        title: {
          es: 'Recuento de instrumental, gasas y material cortopunzante',
          en: 'Instrument, sponge, sharp count',
        },
        options: [
          { id: 'correct', label: { es: 'Correcto', en: 'Correct' } },
          { id: 'na', label: { es: 'No aplica', en: 'Not applicable' } },
        ],
      },
      {
        id: 'so_specimen_labeled',
        title: {
          es: 'Muestra rotulada (incluyendo nombre del paciente)',
          en: 'Specimen labeled (including patient name)',
        },
        options: [
          { id: 'yes', label: { es: 'Sí', en: 'Yes' } },
          { id: 'na', label: { es: 'No aplica', en: 'Not applicable' } },
        ],
      },
      {
        id: 'so_equipment_issues',
        title: {
          es: 'Problemas con equipamiento resueltos / reportados',
          en: 'Equipment issues addressed',
        },
      },
      {
        id: 'so_management_reviewed',
        groupLabel: {
          es: 'Cirujano, anestesiólogo y enfermería confirman:',
          en: 'Surgeon, anesthesia provider, and nurse confirm:',
        },
        title: {
          es: 'Manejo y recuperación del paciente revisados',
          en: 'Management of patient reviewed',
        },
      },
    ],
  },
];

export const UI_TEXT = {
  es: {
    pageTitle: 'OftalmoCheck · Consola Quirúrgica',
    headerSubtitle: 'Quirófano de Oftalmología',
    headerProtocol: 'Protocolo de Verificación',
    soundOn: 'Sonido',
    soundOff: 'Silencio',
    soundTitleOn: 'Silenciar efectos de sonido',
    soundTitleOff: 'Activar efectos de sonido',
    fullscreenEnter: 'Pantalla completa',
    fullscreenExit: 'Salir',
    fullscreenTitleEnter: 'Modo pantalla completa para grabación',
    fullscreenTitleExit: 'Salir de pantalla completa',
    consoleTitleAao: 'Seguridad Quirúrgica AAO',
    consoleTitleCustom: 'Control Preoperatorio',
    consoleDescAao:
      'Lista oficial de verificación quirúrgica oftalmológica de la Academia Americana de Oftalmología (AAO).',
    consoleDescCustom:
      'Verificación visual paso a paso personalizable para sala de cirugía oftalmológica.',
    pending: 'Pendientes',
    completed: 'Completadas',
    resetTasks: 'Resetear tareas',
    clearAll: 'Borrar todas',
    tasksUnit: 'tareas',
    gaugeEmpty: 'Sin tareas en protocolo',
    gaugeDone: 'Protocolo verificado al 100%',
    gaugeInProgress: 'Verificación en curso',
    gaugeAriaLabel: (pct: number) => `Progreso quirúrgico: ${pct}% completado`,
    modeAao: 'AAO Checklist',
    modeCustom: 'Custom Checklist',
    aaoBannerLabel: 'Protocolo Estándar AAO',
    aaoBannerSub: 'Tres fases secuenciales: Sign In · Time Out · Sign Out',
    inputPlaceholder: 'Escribir nueva tarea para el quirófano...',
    addTask: 'Agregar tarea',
    customSectionTitle: 'Secuencia Quirúrgica',
    dragHint: '· Arrastra para reordenar',
    itemSingular: 'elemento',
    itemPlural: 'elementos',
    statusCompleted: 'Completada',
    statusPending: 'Pendiente',
    deleteTaskAria: (title: string) => `Eliminar tarea: ${title}`,
    deleteTaskTitle: 'Eliminar tarea',
    emptyTitle: 'Lista quirúrgica vacía',
    emptyDesc:
      'Agrega una tarea manualmente arriba o carga el protocolo base de oftalmología.',
    loadBaseProtocol: 'Cargar protocolo base',
    sectionProgress: (done: number, total: number) => `${done} / ${total} verificados`,
  },
  en: {
    pageTitle: 'OftalmoCheck · Surgical Console',
    headerSubtitle: 'Ophthalmology Operating Room',
    headerProtocol: 'Safety Protocol',
    soundOn: 'Sound',
    soundOff: 'Mute',
    soundTitleOn: 'Mute sound effects',
    soundTitleOff: 'Enable sound effects',
    fullscreenEnter: 'Fullscreen',
    fullscreenExit: 'Exit',
    fullscreenTitleEnter: 'Fullscreen mode for recording',
    fullscreenTitleExit: 'Exit fullscreen',
    consoleTitleAao: 'AAO Surgical Safety',
    consoleTitleCustom: 'Preoperative Control',
    consoleDescAao:
      'Official Ophthalmic Surgical Safety Checklist based on the American Academy of Ophthalmology (AAO) protocol.',
    consoleDescCustom:
      'Customizable step-by-step visual checklist for the ophthalmology operating room.',
    pending: 'Pending',
    completed: 'Completed',
    resetTasks: 'Reset checklist',
    clearAll: 'Clear all',
    tasksUnit: 'tasks',
    gaugeEmpty: 'No tasks in protocol',
    gaugeDone: 'Protocol 100% verified',
    gaugeInProgress: 'Verification in progress',
    gaugeAriaLabel: (pct: number) => `Surgical progress: ${pct}% completed`,
    modeAao: 'AAO Checklist',
    modeCustom: 'Custom Checklist',
    aaoBannerLabel: 'Standard AAO Protocol',
    aaoBannerSub: 'Three sequential phases: Sign In · Time Out · Sign Out',
    inputPlaceholder: 'Enter a new operating room task...',
    addTask: 'Add task',
    customSectionTitle: 'Surgical Sequence',
    dragHint: '· Drag to reorder',
    itemSingular: 'item',
    itemPlural: 'items',
    statusCompleted: 'Completed',
    statusPending: 'Pending',
    deleteTaskAria: (title: string) => `Delete task: ${title}`,
    deleteTaskTitle: 'Delete task',
    emptyTitle: 'Checklist is empty',
    emptyDesc:
      'Add a task manually above or load the base ophthalmology protocol.',
    loadBaseProtocol: 'Load base protocol',
    sectionProgress: (done: number, total: number) => `${done} / ${total} verified`,
  },
} satisfies Record<Language, Record<string, unknown>>;
