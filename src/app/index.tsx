// Dočasná úvodná obrazovka – neskôr ju nahradí "Úvodná stránka" z Figmy.
// Zatiaľ slúži na overenie registrácie: ukáže, kto je prihlásený, a umožní odhlásenie.
import type { Session } from '@supabase/supabase-js';
import { Link } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { space } from '@/constants/tokens';
import { supabase } from '@/lib/supabase';
import { useTheme } from '@/theme/ThemeProvider';

export default function IndexScreen() {
  const { colors } = useTheme(); // farby podľa aktuálneho režimu (svetlý/tmavý)
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    // Aktuálne prihlásenie (ak existuje) + odber zmien (prihlásenie/odhlásenie)
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_event, newSession) => setSession(newSession));
    return () => data.subscription.unsubscribe(); // pri odchode z obrazovky odber zrušíme
  }, []);

  const displayName = session?.user.user_metadata?.display_name as string | undefined;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <AppText variant="display" color="primary">
        NutriPlan
      </AppText>

      {session ? (
        <>
          <AppText variant="body">
            Prihlásený ako {displayName ?? session.user.email}
          </AppText>
          <Button title="Odhlásiť sa" variant="secondary" onPress={() => supabase.auth.signOut()} />
        </>
      ) : (
        <>
          <AppText variant="bodySmall" color="textMuted">
            Jedlo v tvojom tempe
          </AppText>
          <Link href="/register">
            <AppText variant="button" color="primary">
              Vytvoriť účet
            </AppText>
          </Link>
          <Link href="/login">
            <AppText variant="button" color="primary">
              Prihlásiť sa
            </AppText>
          </Link>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.lg,
    padding: space.lg,
  },
});
