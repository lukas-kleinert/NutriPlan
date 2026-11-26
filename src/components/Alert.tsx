// Hlásenie podľa Figmy: červené (chyba) alebo zelené (úspech).
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Icon } from '@/components/Icon';
import { radius, space } from '@/constants/tokens';
import { useTheme } from '@/theme/ThemeProvider';

type AlertProps = {
  variant: 'error' | 'success';
  title: string;
  message?: string;
};

export function Alert({ variant, title, message }: AlertProps) {
  const { colors } = useTheme();
  const isError = variant === 'error';

  return (
    <View style={[styles.box, { backgroundColor: isError ? colors.errorSurface : colors.successSurface }]}>
      <Icon
        name={isError ? 'circle-alert' : 'circle-check'}
        size={20}
        color={isError ? colors.error : colors.primary}
      />
      <View style={styles.texts}>
        <AppText variant="bodyXsStrong">{title}</AppText>
        {message && (
          <AppText variant="caption" color="textMuted">
            {message}
          </AppText>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    gap: space.md,
    padding: space.lg,
    borderRadius: radius.control,
  },
  texts: {
    flex: 1,
    gap: space.alertText,
  },
});
