export const Colors = {
  primary: {
    50: '#EBF8FF',
    100: '#BEE3F8',
    200: '#90CDF4',
    300: '#63B3ED',
    400: '#4299E1',
    500: '#3182CE',
    600: '#2B6CB0',
    700: '#1A365D', // Deep navy
    800: '#153E75',
    900: '#1A365D',
  },
  neutral: {
    50: '#F7FAFC',
    100: '#EDF2F7',
    200: '#E2E8F0',
    300: '#CBD5E0',
    400: '#A0AEC0',
    500: '#718096',
    600: '#4A5568',
    700: '#2D3748',
    800: '#1A202C',
    900: '#171923',
  },
  accent: {
    300: '#F6E05E',
    400: '#ECC94B',
    500: '#D69E2E', // Gold
    600: '#B7791F',
    700: '#975A16',
  },
  success: {
    100: '#C6F6D5',
    500: '#38A169',
    700: '#276749',
  },
  warning: {
    100: '#FEEBC8',
    500: '#DD6B20',
    700: '#9C4221',
  },
  error: {
    100: '#FEB2B2',
    500: '#E53E3E',
    700: '#9B2C2C',
  },
  transparent: 'transparent',
  white: '#FFFFFF',
  black: '#000000',
};

export const ThemeColors = {
  background: Colors.neutral[50],
  card: Colors.white,
  text: Colors.neutral[800],
  border: Colors.neutral[200],
  notification: Colors.primary[500],
  primaryText: Colors.primary[700],
  secondaryText: Colors.neutral[600],
  accent: Colors.accent[500],
};