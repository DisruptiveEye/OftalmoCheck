# OftalmoCheck

**OftalmoCheck** es una aplicación web y móvil de lista de verificación quirúrgica diseñada específicamente para quirófanos de oftalmología. Combina una interfaz futurista de alto contraste, optimizada tanto para uso diario en sala como para grabación de video, con flujos de verificación simples, rápidos y bilingües (**Español / Inglés**).

Creado por **Dr. Lisandro M. Carnielli, MD**.

---

## Características principales

- **Doble modo de protocolo**:
  - **AAO Checklist**: Protocolo estructurado de seguridad quirúrgica oftalmológica basado en la Academia Americana de Oftalmología (AAO), dividido en tres fases secuenciales:
    - **01 · SIGN IN** (*Antes de la anestesia / Before anesthesia*): confirmaciones de identidad, sitio, procedimiento y consentimiento, marcaje, historia clínica, estudios de imagen, evaluaciones prequirúrgica y preanestésica, y opciones clínicas interactivas (vía aérea/aspiración, Flomax / inhibidor alfa 1-A y anticoagulantes).
    - **02 · TIME OUT** (*Antes de la incisión / Before incision*): presentación del equipo, confirmación verbal conjunta, profilaxis antibiótica, mitomicina-C, lente/implante, dispositivos, tejido, gas, colorantes y revisión de eventos críticos por cirujano, anestesia y enfermería.
    - **03 · SIGN OUT** (*Antes de salir del quirófano / Before leaving operating room*): registro del procedimiento, recuento de instrumental/gasas/cortopunzantes, rotulación de muestras, incidencias de equipamiento y manejo del paciente.
  - **Custom Checklist**: Lista personalizable que permite crear tareas, eliminar elementos individuales, borrar toda la lista, restaurar el protocolo base y reordenar los pasos mediante **drag & drop**.
- **Feedback visual de alta visibilidad**:
  - Al completar cada tarea, la tarjeta cambia de forma fluida a un fondo verde esmeralda luminoso con un efecto de barrido óptico y etiqueta explícita de estado.
  - Medidor óptico circular en el panel lateral que refleja en tiempo real el porcentaje de avance y el conteo de tareas pendientes y completadas (cambiando de cian a verde esmeralda al llegar al 100%).
- **Efectos de sonido quirúrgicos**:
  - Tonos sintetizados mediante Web Audio API para cada interacción (crear, completar, acorde final al 100%, desmarcar, eliminar, resetear y reordenar), con botón **Sonido / Silencio** en la barra superior.
- **Bilingüe (ES / EN)**:
  - Selector en tiempo real entre **Español** e **Inglés** para toda la interfaz, el reloj, el protocolo AAO y las tareas base.
- **Listo para quirófano y grabación**:
  - Reloj en tiempo real con numeración tabular, botón de **Pantalla completa** y persistencia automática en `localStorage` para trabajar sin conexión ni backend.
- **Multiplataforma (Web, Android e iOS)**:
  - Configurado con **Capacitor 8** (`com.carnielli.oftalmocheck`) para compilar como app nativa en **Android Studio** y **Xcode** (mediante Swift Package Manager).

---

## Tecnologías utilizadas

- **React 19** + **TypeScript**
- **Vite 8**
- **Tailwind CSS v4**
- **Motion** (`motion/react`) para animaciones y reordenamiento *drag & drop*
- **Lucide React** para iconografía
- **Web Audio API** para síntesis de sonido sin archivos externos
- **Capacitor 8** (`@capacitor/android`, `@capacitor/ios`, `@capacitor/status-bar`, `@capacitor/splash-screen`)

---

## Estructura del proyecto

```text
.
├── android/                        # Proyecto nativo Android (Gradle / Android Studio)
├── ios/                            # Proyecto nativo iOS (Xcode / Swift Package Manager)
│   └── App/
│       ├── App/
│       ├── App.xcodeproj
│       └── CapApp-SPM/
├── src/
│   ├── components/
│   │   ├── AaoChecklistView.tsx    # Vista de 3 secciones del protocolo AAO
│   │   ├── HeaderBar.tsx           # Barra superior, reloj, idioma, audio y pantalla completa
│   │   ├── OpticalReticleGauge.tsx # Medidor circular corneal de progreso
│   │   └── SurgicalTaskItem.tsx    # Tarjeta interactiva con drag & drop y efecto verde
│   ├── utils/
│   │   ├── nativePlatform.ts       # Inicialización de StatusBar y SplashScreen en Capacitor
│   │   └── surgicalAudio.ts        # Motor de efectos de sonido (Web Audio API)
│   ├── App.tsx                     # Estado principal, modos AAO/Custom y layout
│   ├── i18n.ts                     # Diccionario ES/EN y definición de ítems AAO
│   ├── index.css                   # Estilos base, tipografías y safe-area móvil
│   ├── main.tsx                    # Punto de entrada de React + init nativo
│   └── types.ts                    # Tipos TypeScript y tareas por defecto
├── capacitor.config.ts             # Configuración de Capacitor (iOS & Android)
├── index.html                      # HTML principal y fuentes (Chakra Petch, Plus Jakarta Sans, JetBrains Mono)
├── MOBILE_BUILD.md                 # Guía paso a paso para Android Studio y Xcode
├── package.json
└── vite.config.ts
```

---

## Inicio rápido (Web)

### Requisitos

- **Node.js 20+** y `npm`

### Instalación y desarrollo

```bash
git clone <URL_DEL_REPOSITORIO>
cd oftalmocheck
npm install
npm run dev
```

La aplicación se ejecutará en `http://localhost:3000`.

### Compilación para producción

```bash
npm run build
```

Los archivos estáticos quedarán listos dentro de la carpeta `dist/`. Puedes previsualizar el build localmente con:

```bash
npm run preview
```

Si vas a alojar la aplicación en una **subcarpeta** de tu servidor (por ejemplo `https://tudominio.com/oftalmocheck/`), compila con ruta relativa:

```bash
npx vite build --base=./
```

> **Recomendación**: utiliza **HTTPS** en producción para que los navegadores habiliten sin restricciones el modo de **Pantalla completa** y los **efectos de sonido**.

---

## Compilación móvil (Android Studio & Xcode)

Consulta la guía detallada en [`MOBILE_BUILD.md`](./MOBILE_BUILD.md). En resumen:

```bash
# Compilar web y sincronizar cambios en Android e iOS
npm run cap:sync

# Compilar, sincronizar y abrir en Android Studio
npm run cap:android

# Compilar, sincronizar y abrir en Xcode (solo macOS)
npm run cap:ios
```

---

## Scripts disponibles

| Comando | Descripción |
| :--- | :--- |
| `npm run dev` | Inicia el servidor de desarrollo en el puerto `3000`. |
| `npm run build` | Compila la versión de producción en `dist/`. |
| `npm run preview` | Sirve localmente la versión compilada de `dist/`. |
| `npm run lint` | Ejecuta la verificación de tipos con `tsc --noEmit`. |
| `npm run clean` | Elimina los artefactos de compilación (`dist` y `server.js`). |
| `npm run cap:sync` | Compila la web y sincroniza assets y plugins con Capacitor. |
| `npm run cap:android` | Compila, sincroniza y abre el proyecto en Android Studio. |
| `npm run cap:ios` | Compila, sincroniza y abre el proyecto en Xcode. |

---

## Persistencia y privacidad

La aplicación opera 100% del lado del cliente. Las tareas personalizadas, el estado del checklist AAO, el modo activo, el idioma y la preferencia de sonido se almacenan únicamente en el `localStorage` del dispositivo (no se envían datos de pacientes a servidores externos).

> **Aviso clínico**: OftalmoCheck es una herramienta de apoyo visual y de demostración. Su uso en entornos quirúrgicos reales debe ajustarse siempre a los protocolos institucionales vigentes de cada centro médico.

---

## Autor

**OftalmoCheck — 2026 © by Dr. Lisandro M. Carnielli, MD**
