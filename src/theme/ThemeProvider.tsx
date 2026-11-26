// Téma aplikácie – svetlý alebo tmavý režim.
// Farby sa cez Context dostanú do každej obrazovky: const { colors } = useTheme();
import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { createContext, useContext, useState, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';

import { nutritionColors, palette } from '@/constants/tokens';

export type ThemeMode = 'system' | 'light' | 'dark';

// Všetky farby témy spolu s farbami makroživín (kcal, protein, carbs, fat, fiber)
type ColorName = keyof (typeof palette)['light'] | keyof (typeof nutritionColors)['light'];
export type ThemeColors = Record<ColorName, string>;

type Theme = {
  mode: ThemeMode;
  isDark: boolean;
  colors: ThemeColors;
  setMode: (mode: ThemeMode) => void; // prepínač pridáme neskôr do Profilu
};

const ThemeContext = createContext<Theme | null>(null);

export function AppThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>('system');
  const systemScheme = useColorScheme();

  const isDark = mode === 'dark' || (mode === 'system' && systemScheme === 'dark');
  const scheme = isDark ? 'dark' : 'light';
  const colors: ThemeColors = { ...palette[scheme], ...nutritionColors[scheme] };

  // Farby pre navigáciu, aby pri prechode medzi obrazovkami nepreblikla biela
  const baseNavTheme = isDark ? DarkTheme : DefaultTheme;
  const navTheme = {
    ...baseNavTheme,
    colors: { ...baseNavTheme.colors, background: colors.background, card: colors.surface },
  };

  return (
    <ThemeContext.Provider value={{ mode, isDark, colors, setMode }}>
      <ThemeProvider value={navTheme}>
        <StatusBar style={isDark ? 'light' : 'dark'} />
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const theme = useContext(ThemeContext);
  if (!theme) throw new Error('useTheme() musí byť vo vnútri <AppThemeProvider>');
  return theme;
}
