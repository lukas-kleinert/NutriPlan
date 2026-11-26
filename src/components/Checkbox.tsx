// Začiarkavacie pole s textom. Pri chybe sa namiesto textu ukáže chybová správa.
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Icon } from '@/components/Icon';
import { radius, size, space } from '@/constants/tokens';
import { useTheme } from '@/theme/ThemeProvider';

type CheckboxProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  error?: string;
};

export function Checkbox({ checked, onChange, label, error }: CheckboxProps) {
  const { colors } = useTheme();

  let borderColor = checked ? colors.primary : colors.border;
  if (error) borderColor = colors.error;

  return (
    <Pressable onPress={() => onChange(!checked)} accessibilityRole="checkbox" style={styles.row}>
      <View style={[styles.box, { borderColor, backgroundColor: checked ? colors.primary : colors.surface }]}>
        {checked && <Icon name="check" size={16} color={colors.onPrimary} />}
      </View>
      <AppText variant="caption" color={error ? 'error' : 'textMuted'} style={styles.label}>
        {error ?? label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: space.compact,
  },
  box: {
    width: size.checkbox,
    height: size.checkbox,
    borderRadius: radius.checkbox,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    flex: 1,
  },
});
