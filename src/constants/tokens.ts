export const palette = {
  light: {
    primary: '#245C42',
    background: '#F6F7F2',
    surface: '#FFFFFF',
    text: '#192E26',
    textMuted: '#6B776E',
    border: '#E2E8DF',
    coffee: '#88674F',
    onPrimary: '#FFFFFF',
    error: '#B44239', 
    errorSurface: '#FFF0EC',
    successSurface: '#EAF1E5',
  },
  dark: {
    primary: '#B8D98B',
    background: '#101C17',
    surface: '#192A22',
    text: '#EDF4E8',
    textMuted: '#ADBCB0',
    border: '#304438',
    coffee: '#88674F',
    error: '#F08A80', 
    errorSurface: '#3A211E', 
    successSurface: '#253D2E', 
  },
} as const;

export const radius = {
  card: 16, 
  control: 12, 
  checkbox: 5, 
  photo: 24,
  pill: 100, 
} as const;

export const space = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  huge: 48,

  alertText: 3, 
  field: 7, 
  brand: 9,
  compact: 10, 
  inputX: 14, 
  fieldStack: 17, 
  relaxed: 18,
  controlX: 20, 
  form: 26, 
  section: 28,
  panel: 38, 
  panelPadding: 54,
  formY: 56,
  formX: 110, 
} as const;


export const size = {
  button: 46, 
  input: 48, 
  brandSymbol: 42,
  checkbox: 18, 
  brandPanel: 650, 
  formMax: 570, 
  photo: 390, 
} as const;


export const nutritionColors = {
  light: { kcal: '#A45D23', protein: '#3973B9', carbs: '#8C62B1', fat: '#926811', fiber: '#328273' },
  dark: { kcal: '#EBB275', protein: '#8CB8F2', carbs: '#C5A3E5', fat: '#E7C76D', fiber: '#81CCB7' },
} as const;


export const fontFamily = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
} as const;


export const typography = {
  display: { fontFamily: fontFamily.regular, fontSize: 46, lineHeight: 67 }, 
  title: { fontFamily: fontFamily.regular, fontSize: 30, lineHeight: 44 }, 
  heading: { fontFamily: fontFamily.semibold, fontSize: 21, lineHeight: 30 }, 
  body: { fontFamily: fontFamily.regular, fontSize: 16, lineHeight: 23 }, 
  bodySmall: { fontFamily: fontFamily.regular, fontSize: 14, lineHeight: 20 }, 
  label: { fontFamily: fontFamily.medium, fontSize: 13, lineHeight: 19 }, 
  caption: { fontFamily: fontFamily.regular, fontSize: 12, lineHeight: 17 }, 
  micro: { fontFamily: fontFamily.regular, fontSize: 11, lineHeight: 16 }, 
  // čísla na kartách jedál
  kcal: { fontFamily: fontFamily.semibold, fontSize: 12, lineHeight: 17 }, 
  macro: { fontFamily: fontFamily.regular, fontSize: 11, lineHeight: 16 }, 
  // doplnené pri Registrácii (Figma: Registrácia)
  hero: { fontFamily: fontFamily.semibold, fontSize: 44, lineHeight: 64 }, 
  formTitle: { fontFamily: fontFamily.regular, fontSize: 34, lineHeight: 49 }, 
  brand: { fontFamily: fontFamily.bold, fontSize: 26, lineHeight: 38 }, 
  button: { fontFamily: fontFamily.semibold, fontSize: 14, lineHeight: 20 }, 
  bodyXs: { fontFamily: fontFamily.regular, fontSize: 13, lineHeight: 19 }, 
  bodyXsStrong: { fontFamily: fontFamily.semibold, fontSize: 13, lineHeight: 19 }, 
} as const;