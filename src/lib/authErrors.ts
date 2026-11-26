// Preklad chýb zo Supabase Auth do slovenčiny podľa kódu chyby.

export function translateAuthError(code: string | undefined) {
  switch (code) {
    case 'invalid_credentials':
      return 'Nesprávny e-mail alebo heslo.';
    case 'user_already_exists':
      return 'Účet s týmto e-mailom už existuje. Skús sa prihlásiť.';
    case 'weak_password':
      return 'Heslo je príliš slabé. Použi dlhšie heslo s písmenami aj číslami.';
    case 'over_request_rate_limit':
      return 'Príliš veľa pokusov. Počkaj chvíľu a skús to znova.';
    default:
      return 'Nepodarilo sa to. Skontroluj pripojenie a skús to znova.';
  }
}
