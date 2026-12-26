import { Capacitor } from '@capacitor/core';
import { SplashScreen } from '@capacitor/splash-screen';
import { StatusBar, Style } from '@capacitor/status-bar';

export async function initNativePlatform(): Promise<void> {
  if (!Capacitor.isNativePlatform()) {
    return;
  }

  try {
    await StatusBar.setStyle({ style: Style.Dark });
    if (Capacitor.getPlatform() === 'android') {
      await StatusBar.setBackgroundColor({ color: '#05080F' });
    }
  } catch {
    // Ignore status bar errors on unsupported devices
  }

  try {
    await SplashScreen.hide();
  } catch {
    // Ignore splash screen errors
  }
}
