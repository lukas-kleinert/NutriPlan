import { Text, type TextProps } from 'react-native';

import { typography } from '@/constants/tokens';
import { useTheme, type ThemeColors } from '@/theme/ThemeProvider';

type AppTextProps = TextProps & {
  variant?: keyof typeof typography;
  color?: keyof ThemeColors;
};

export function AppText({ variant = 'body', color = 'text', style, ...rest }: AppTextProps) {
  const { colors } = useTheme();
  return <Text style={[typography[variant], { color: colors[color] }, style]} {...rest} />;
}
