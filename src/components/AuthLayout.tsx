// Rozloženie Registrácie a Prihlásenia: vľavo panel so značkou, vpravo formulár.
// Na úzkej obrazovke (mobil) ľavý panel skryjeme.
import { Image } from 'expo-image';
import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Icon } from '@/components/Icon';
import { radius, size, space } from '@/constants/tokens';
import { useTheme } from '@/theme/ThemeProvider';

export function AuthLayout({ children }: { children: ReactNode }) {
  const { colors } = useTheme();
  const { width } = useWindowDimensions();
  const isWide = width >= 900;

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      {isWide && (
        <View style={[styles.brandPanel, { backgroundColor: colors.successSurface }]}>
          <Logo />
          <View style={styles.invitation}>
            <AppText variant="hero">Dobrý deň sa začína dobrým plánom.</AppText>
            <AppText variant="body" color="textMuted">
              Jedlo pre tvoj život. Nie život podľa jedálnička.
            </AppText>
          </View>
          <Image source={require('@/assets/images/register-food.png')} style={styles.photo} />
          <View style={styles.valueRow}>
            <Icon name="leaf" size={20} color={colors.primary} />
            <AppText variant="bodyXs" color="primary">
              Osobné ciele. Skutočné jedlá. Viac pokoja.
            </AppText>
          </View>
          <AppText variant="micro" color="textMuted">
            © 2026 NutriPlan · Súkromie · Podmienky používania
          </AppText>
        </View>
      )}

      <ScrollView contentContainerStyle={[styles.formContent, { paddingHorizontal: isWide ? space.formX : space.lg }]}>
        <View style={styles.form}>
          {!isWide && <Logo />}
          {children}
        </View>
      </ScrollView>
    </View>
  );
}

function Logo() {
  const { colors } = useTheme();
  return (
    <View style={styles.logo}>
      <View style={[styles.logoSymbol, { backgroundColor: colors.primary }]}>
        <Icon name="sprout" size={26} color={colors.onPrimary} />
      </View>
      <AppText variant="brand">NutriPlan</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    flexDirection: 'row',
  },
  brandPanel: {
    width: size.brandPanel,
    padding: space.panelPadding,
    gap: space.panel,
  },
  logo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.brand,
  },
  logoSymbol: {
    width: size.brandSymbol,
    height: size.brandSymbol,
    borderRadius: radius.control,
    alignItems: 'center',
    justifyContent: 'center',
  },
  invitation: {
    gap: space.relaxed,
  },
  photo: {
    width: '100%',
    height: size.photo,
    borderRadius: radius.photo,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
  },
  formContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: space.formY,
  },
  form: {
    width: '100%',
    maxWidth: size.formMax,
    gap: space.form,
  },
});
