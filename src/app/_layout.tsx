// Koreňový layout – obaľuje všetky obrazovky aplikácie.
// Načíta font Inter, zapne tému (svetlý/tmavý režim) a zobrazí navigáciu typu Stack.
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';

import { AppThemeProvider } from '@/theme/ThemeProvider';

// Úvodná obrazovka (splash) ostane viditeľná, kým sa nenačíta font.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  const ready = fontsLoaded || fontError !== null;

  useEffect(() => {
    // Keď je font načítaný (alebo zlyhal – appka sa aj tak spustí so systémovým písmom),
    // skryjeme splash.
    if (ready) SplashScreen.hideAsync();
  }, [ready]);

  if (!ready) return null;

  return (
    // Téma (farby + StatusBar) je dostupná pre všetky obrazovky vo vnútri.
    <AppThemeProvider>
      {/* Stack = obrazovky sa ukladajú na seba (ako karty), hlavičku si každá obrazovka kreslí sama. */}
      <Stack screenOptions={{ headerShown: false }} />
    </AppThemeProvider>
  );
}
