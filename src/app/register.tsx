// Obrazovka Registrácia (Figma: Registrácia, Registrácia · Chyby formulára)
import { Link, router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Alert } from '@/components/Alert';
import { AppText } from '@/components/AppText';
import { AuthLayout } from '@/components/AuthLayout';
import { Button } from '@/components/Button';
import { Checkbox } from '@/components/Checkbox';
import { Icon } from '@/components/Icon';
import { TextField } from '@/components/TextField';
import { space } from '@/constants/tokens';
import { translateAuthError } from '@/lib/authErrors';
import { supabase } from '@/lib/supabase';
import { validateRegistration, type FormErrors } from '@/lib/validation';
import { useTheme } from '@/theme/ThemeProvider';

export default function RegisterScreen() {
  const { colors } = useTheme();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [consent, setConsent] = useState(false);

  const [errors, setErrors] = useState<FormErrors>({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    // 1. skontrolujeme formulár – pri chybe nič neposielame
    const formErrors = validateRegistration(name, email, password, consent);
    setErrors(formErrors);
    setServerError('');
    if (Object.keys(formErrors).length > 0) return;

    // 2. vytvoríme účet; z mena vytvorí trigger v databáze riadok v tabuľke profiles
    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: { data: { display_name: name.trim() } },
    });
    setLoading(false);

    if (error) {
      setServerError(translateAuthError(error.code));
      return;
    }

    // 3. potvrdenie e-mailu je vypnuté, takže používateľ je hneď prihlásený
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
        <AppText variant="formTitle">Vitaj v NutriPlan</AppText>
        <AppText variant="bodySmall" color="textMuted">
          Vytvor si účet a nájdi si vlastnú rovnováhu.
        </AppText>
      </View>

      <Button title="Registrovať sa cez Google · čoskoro" variant="secondary" icon="circle-user-round" disabled />

      <View style={styles.divider}>
        <View style={[styles.line, { backgroundColor: colors.border }]} />
        <AppText variant="micro" color="textMuted">
          alebo e-mailom
        </AppText>
        <View style={[styles.line, { backgroundColor: colors.border }]} />
      </View>

      <View style={styles.fields}>
        <TextField label="Tvoje meno" value={name} onChangeText={setName} error={errors.name} />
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

      <Checkbox
        checked={consent}
        onChange={setConsent}
        label="Súhlasím s podmienkami používania a beriem na vedomie spracúvanie osobných údajov."
        error={errors.consent}
      />

      {serverError !== '' && <Alert variant="error" title="Registrácia sa nepodarila" message={serverError} />}

      <Button
        title={loading ? 'Vytváram účet…' : 'Vytvoriť účet'}
        icon="arrow-right"
        onPress={handleSubmit}
        loading={loading}
      />

      <View style={styles.bottomRow}>
        <AppText variant="bodyXs" color="textMuted">
          Už máš účet?{' '}
        </AppText>
        <Link href="/login">
          <AppText variant="bodyXs" color="textMuted">
            Prihlásiť sa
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
