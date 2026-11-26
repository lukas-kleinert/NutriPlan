const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type FormErrors = {
  name?: string;
  email?: string;
  password?: string;
  consent?: string;
};

export function validateRegistration(name: string, email: string, password: string, consent: boolean) {
  const errors: FormErrors = {};

  if (name.trim() === '') {
    errors.name = 'Doplň svoje meno.';
  }
  if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email = 'Zadaj platnú e-mailovú adresu, napr. luki.kleinert@priklad.sk.';
  }
  if (password.length < 8) {
    errors.password = 'Heslo musí mať aspoň 8 znakov. Skús ho ešte doplniť.';
  }
  if (!consent) {
    errors.consent = 'Pred pokračovaním potvrď súhlas s podmienkami.';
  }

  return errors;
}

export function validateLogin(email: string, password: string) {
  const errors: FormErrors = {};

  if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email = 'Zadaj platnú e-mailovú adresu, napr. luki.kleinert@priklad.sk.';
  }
  if (password === '') {
    errors.password = 'Zadaj heslo.';
  }

  return errors;
}
