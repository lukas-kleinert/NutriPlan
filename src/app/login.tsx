// Obrazovka Prihlásenie
import { Link, router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Alert } from '@/components/Alert';
import { AppText } from '@/components/AppText';
import { AuthLayout } from '@/components/AuthLayout';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { TextField } from '@/components/TextField';
import { space } from '@/constants/tokens';
import { translateAuthError } from '@/lib/authErrors';
import { supabase } from '@/lib/supabase';
import { validateLogin, type FormErrors } from '@/lib/validation';
import { useTheme } from '@/theme/ThemeProvider';

export default function LoginScreen() {
  const { colors } = useTheme();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    const formErrors = validateLogin(email, password);
    setErrors(formErrors);
    setServerError('');
    if (Object.keys(formErrors).length > 0) return;

    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setLoading(false);

    if (error) {
      setServerError(translateAuthError(error.code));
      return;
    }

    router.replace('/');
  }

  return (
    <AuthLayout>
      <Link href="/" asChild>
        <Pressable style={styles.backLink}>
          <Icon name="arrow-left" size={16} color={colors.textMuted} />
          <AppText variant="caption" color="textMuted">
            Späť na úvod
          </AppText>
        </Pressable>
      </Link>

      <View style={styles.heading}>
        <AppText variant="formTitle">Prihlásenie</AppText>
        <AppText variant="bodySmall" color="textMuted">
          Prihlás sa do svojho účtu.
        </AppText>
      </View>

      <Button title="Prihlásiť sa cez Google · čoskoro" variant="secondary" icon="circle-user-round" disabled />

      <View style={styles.divider}>
        <View style={[styles.line, { backgroundColor: colors.border }]} />
        <AppText variant="micro" color="textMuted">
          alebo e-mailom
        </AppText>
        <View style={[styles.line, { backgroundColor: colors.border }]} />
      </View>

      <View style={styles.fields}>
        <TextField
          label="E-mail"
          value={email}
          onChangeText={setEmail}
          error={errors.email}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TextField
          label="Heslo"
          value={password}
          onChangeText={setPassword}
          error={errors.password}
          secureTextEntry
          onSubmitEditing={handleSubmit}
        />
      </View>

      {serverError !== '' && <Alert variant="error" title="Prihlásenie sa nepodarilo" message={serverError} />}

      <Button
        title={loading ? 'Prihlasujem…' : 'Prihlásiť sa'}
        icon="arrow-right"
        onPress={handleSubmit}
        loading={loading}
      />

      <View style={styles.bottomRow}>
        <AppText variant="bodyXs" color="textMuted">
          Ešte nemáš účet?{' '}
        </AppText>
        <Link href="/register">
          <AppText variant="bodyXs" color="textMuted">
            Vytvoriť účet
          </AppText>
        </Link>
      </View>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  backLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    alignSelf: 'flex-start',
  },
  heading: {
    gap: space.compact,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
  },
  line: {
    flex: 1,
    height: 1,
  },
  fields: {
    gap: space.fieldStack,
  },
  bottomRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
});
