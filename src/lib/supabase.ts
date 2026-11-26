// Supabase klient – jediné miesto, kde aplikácia vytvára spojenie s backendom.
// Postup podľa oficiálnej Expo dokumentácie: https://docs.expo.dev/guides/using-supabase/

// Doplní globálny `localStorage` aj na Android/iOS (údaje ukladá do SQLite).
// Na webe už localStorage existuje v prehliadači.
import 'expo-sqlite/localStorage/install';

import { createClient } from '@supabase/supabase-js';
import { AppState, Platform } from 'react-native';

// Premenné s prefixom EXPO_PUBLIC_ Expo vloží do aplikácie pri builde.
// Je tu iba verejný (publishable/anon) kľúč – bezpečnosť dát zabezpečuje RLS v databáze.
const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Chýba EXPO_PUBLIC_SUPABASE_URL alebo EXPO_PUBLIC_SUPABASE_ANON_KEY v súbore .env');
}

// Pri generovaní webu na serveri (Node.js) localStorage neexistuje,
// preto vtedy úložisko nepoužijeme (session sa aj tak rieši až v prehliadači).
const storage = typeof localStorage !== 'undefined' ? localStorage : undefined;

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    storage, // kam sa ukladá prihlásenie, aby používateľ ostal prihlásený aj po reštarte
    persistSession: true,
    autoRefreshToken: true, // automaticky obnovuje prístupový token pred vypršaním
    detectSessionInUrl: false, // v mobilnej appke nie je URL, z ktorej by sa session čítala
  },
});

// Na mobile obnovujeme token len vtedy, keď je aplikácia na popredí (šetrí batériu).
// Prehliadač si toto rieši sám, preto len pre Android/iOS.
if (Platform.OS !== 'web') {
  AppState.addEventListener('change', (state) => {
    if (state === 'active') {
      supabase.auth.startAutoRefresh();
    } else {
      supabase.auth.stopAutoRefresh();
    }
  });
}
