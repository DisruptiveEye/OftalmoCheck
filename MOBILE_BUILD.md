# Compilación Móvil — OftalmoCheck (Android Studio & Xcode)

Este proyecto está configurado con **Capacitor** para generar y compilar las aplicaciones nativas de **Android** e **iOS**.

- **App ID**: `com.carnielli.oftalmocheck`
- **Nombre de la app**: `OftalmoCheck`
- **Directorio web compilado**: `dist`

---

## Requisitos previos en tu computadora

- **Node.js 20+** y `npm`
- **Para Android**: [Android Studio](https://developer.android.com/studio) (con Android SDK instalado)
- **Para iPhone / iPad (iOS)**: una **Mac** con **Xcode** (Capacitor 8 integra los plugins mediante Swift Package Manager en `ios/App/CapApp-SPM`, sin necesidad de CocoaPods)

---

## Paso 1: Instalar dependencias y sincronizar

En la raíz del proyecto:

```bash
npm install
npm run cap:sync
```

> `npm run cap:sync` ejecuta `vite build` y sincroniza los archivos compilados y plugins dentro de las carpetas `android/` e `ios/`.

---

## Paso 2: Abrir y compilar en Android Studio

```bash
npm run cap:android
```

O manualmente:

```bash
npx cap open android
```

1. Espera a que Gradle sincronice el proyecto en Android Studio.
2. Conecta un dispositivo Android (con Depuración USB activada) o selecciona un emulador.
3. Pulsa **Run ▶** para probar o ve a **Build → Build Bundle(s) / APK(s) → Build APK(s)** para generar el instalador `.apk` (o `.aab` para Google Play).

---

## Paso 3: Abrir y compilar en Xcode (iPhone / iPad)

En una Mac:

```bash
npm run cap:ios
```

O manualmente:

```bash
npx cap open ios
```

1. Xcode resolverá automáticamente los paquetes Swift de `CapApp-SPM` (`@capacitor/status-bar` y `@capacitor/splash-screen`).
2. Selecciona el proyecto **App** en el panel izquierdo y ve a la pestaña **Signing & Capabilities**.
3. Selecciona tu **Team** (cuenta de Apple / Apple Developer) y verifica el Bundle Identifier `com.carnielli.oftalmocheck`.
4. Selecciona tu iPhone conectado o un simulador y pulsa **Run ▶**, o usa **Product → Archive** para distribuir mediante TestFlight / App Store.
