// Tlačidlo podľa Figmy: primary (zelené), secondary (biele s rámikom), disabled (sivé).
import { ActivityIndicator, Pressable, StyleSheet } from 'react-native';

import { AppText } from '@/components/AppText';
import { Icon, type IconName } from '@/components/Icon';
import { radius, size, space } from '@/constants/tokens';
import { useTheme } from '@/theme/ThemeProvider';

type ButtonProps = {
  title: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary';
  icon?: IconName;
  disabled?: boolean;
  loading?: boolean;
};

export function Button({ title, onPress, variant = 'primary', icon, disabled, loading }: ButtonProps) {
  const { colors } = useTheme();

  const looks = {
    primary: { background: colors.primary, border: 'transparent', text: 'onPrimary' },
    secondary: { background: colors.surface, border: colors.border, text: 'text' },
    disabled: { background: colors.border, border: 'transparent', text: 'textMuted' },
  } as const;
  const look = disabled ? looks.disabled : looks[variant];

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: look.background, borderColor: look.border, opacity: pressed ? 0.85 : 1 },
      ]}
    >
      {loading && <ActivityIndicator size="small" color={colors[look.text]} />}
      {!loading && icon && <Icon name={icon} size={17} color={colors[look.text]} />}
      <AppText variant={disabled ? 'bodySmall' : 'button'} color={look.text}>
        {title}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: size.button,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.sm,
    paddingHorizontal: space.controlX,
    paddingVertical: space.md,
    borderRadius: radius.control,
    borderWidth: 1,
  },
});
