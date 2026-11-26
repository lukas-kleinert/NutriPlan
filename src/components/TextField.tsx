// Vstupné pole s popisom. Rámik: sivý = normálne, zelený = práve píšem, červený = chyba.
import { useState } from 'react';
import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { AppText } from '@/components/AppText';
import { radius, size, space, typography } from '@/constants/tokens';
import { useTheme } from '@/theme/ThemeProvider';

type TextFieldProps = TextInputProps & {
  label: string;
  error?: string;
};

export function TextField({ label, error, ...inputProps }: TextFieldProps) {
  const { colors } = useTheme();
  const [focused, setFocused] = useState(false);

  let borderColor = colors.border;
  if (focused) borderColor = colors.primary;
  if (error) borderColor = colors.error;

  return (
    <View style={styles.container}>
      <AppText variant="label">{label}</AppText>
      <TextInput
        {...inputProps}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholderTextColor={colors.textMuted}
        style={[
          styles.input,
          {
            backgroundColor: colors.surface,
            color: colors.text,
            borderColor,
            borderWidth: focused && !error ? 2 : 1,
          },
        ]}
      />
      {error && (
        <AppText variant="caption" color="error">
          {error}
        </AppText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: space.field,
  },
  input: {
    ...typography.bodySmall,
    minHeight: size.input,
    paddingHorizontal: space.inputX,
    paddingVertical: space.md,
    borderRadius: radius.control,
    outlineWidth: 0, // na webe skryje modrý obrys prehliadača
  },
});
