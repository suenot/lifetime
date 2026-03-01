// MUI theme configuration
import { createTheme } from '@mui/material/styles';
import type { ColorMode } from './types';

export function createAppTheme(mode: Exclude<ColorMode, 'system'>) {
  return createTheme({
    typography: {
      fontFamily: [
        '-apple-system',
        'BlinkMacSystemFont',
        '"Segoe UI"',
        'Roboto',
        '"Helvetica Neue"',
        'Arial',
        'sans-serif',
        '"Apple Color Emoji"',
        '"Segoe UI Emoji"',
        '"Segoe UI Symbol"',
      ].join(','),
      h3: {
        fontWeight: 500,
        fontSize: '2rem',
        '@media (min-width:600px)': {
          fontSize: '3rem',
        },
      },
    },
    palette: {
      mode,
      ...(mode === 'dark'
        ? {
            background: {
              default: '#0a0a0a',
              paper: '#1a1a1a',
            },
            primary: {
              main: '#64b5f6',
              light: '#90caf9',
              dark: '#42a5f5',
            },
          }
        : {
            primary: {
              main: '#2196f3',
              light: '#64b5f6',
              dark: '#1976d2',
            },
            secondary: {
              main: '#f50057',
              light: '#ff4081',
              dark: '#c51162',
            },
            background: {
              default: '#fafafa',
              paper: '#ffffff',
            },
          }),
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            borderRadius: 8,
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            borderRadius: 8,
          },
        },
      },
      MuiTextField: {
        defaultProps: {
          variant: 'outlined',
          size: 'small',
        },
      },
    },
  });
}

// Default theme for backward compatibility
export default createAppTheme('light');
