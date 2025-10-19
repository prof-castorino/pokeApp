import { Platform } from 'react-native';
import { Theme } from '@react-navigation/native';

const WEB_FONT_STACK =
'system-ui, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"';

export const fonts = Platform.select({
  web: {
    regular: {
      fontFamily: WEB_FONT_STACK,
      fontWeight: '400',
    },
    medium: {
      fontFamily: WEB_FONT_STACK,
      fontWeight: '500',
    },
    bold: {
      fontFamily: WEB_FONT_STACK,
      fontWeight: '600',
    },
    heavy: {
      fontFamily: WEB_FONT_STACK,
      fontWeight: '700',
    },
  },
  ios: {
    regular: {
      fontFamily: 'System',
      fontWeight: '400',
    },
    medium: {
      fontFamily: 'System',
      fontWeight: '500',
    },
    bold: {
      fontFamily: 'System',
      fontWeight: '600',
    },
    heavy: {
      fontFamily: 'System',
      fontWeight: '700',
    },
  },
  default: {
    regular: {
      fontFamily: 'sans-serif',
      fontWeight: 'normal',
    },
    medium: {
      fontFamily: 'sans-serif-medium',
      fontWeight: 'normal',
    },
    bold: {
      fontFamily: 'sans-serif',
      fontWeight: '600',
    },
    heavy: {
      fontFamily: 'sans-serif',
      fontWeight: '700',
    },
  },
} as const satisfies Record<string, Theme['fonts']>);

export const DarkTheme: Theme = {
  dark: true,
  colors: {
    primary: '#d40b2c',      // Vermelho mais vibrante para contraste
    background: '#121212',   // Fundo escuro padrão
    card: '#1E1E1E',         // Cinza bem escuro para cards / header
    text: '#EAEAEA',         // Texto claro
    border: '#333333',       // Bordas discretas
    notification: '#4A90E2', // Azul mais suave para alertas
  },
  fonts,
};

export const DefaultTheme: Theme = {
  dark: false,
  colors: {
    primary: '#B3A125',
    background: '#29b7b8',
    card: '#d40b2c',
    text: '#EAEAEA',
    border: '#1A1A1A',
    notification: '#FFDE00',
  },
  fonts,
};
