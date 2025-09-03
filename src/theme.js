import { createTheme } from '@mui/material/styles';

export const themes = {
  modernBlue: createTheme({
    palette: {
      mode: 'light',
      primary: { main: '#2563eb' }, // Blau
      secondary: { main: '#06b6d4' }, // Türkis
      background: { default: '#f6f7fb', paper: '#fff' },
      text: { primary: '#1e293b', secondary: '#64748b' },
    },
    shape: { borderRadius: 12 },
    typography: {
      fontFamily: 'Inter, Roboto, Arial, sans-serif',
      h4: { fontWeight: 600 },
      h5: { fontWeight: 600 },
      h6: { fontWeight: 600 },
    },
  }),
  dark: createTheme({
    palette: {
      mode: 'dark',
      primary: { main: '#0ea5e9' },
      secondary: { main: '#fbbf24' },
      background: { default: '#18181b', paper: '#23232a' },
      text: { primary: '#f3f4f6', secondary: '#a1a1aa' },
    },
    shape: { borderRadius: 12 },
    typography: {
      fontFamily: 'Inter, Roboto, Arial, sans-serif',
      h4: { fontWeight: 600 },
      h5: { fontWeight: 600 },
      h6: { fontWeight: 600 },
    },
  }),
  corporate: createTheme({
    palette: {
      mode: 'light',
      primary: { main: '#003366' }, // Dunkelblau
      secondary: { main: '#ff6600' }, // Orange
      background: { default: '#f4f6f8', paper: '#fff' },
      text: { primary: '#222', secondary: '#666' },
    },
    shape: { borderRadius: 8 },
    typography: {
      fontFamily: 'Open Sans, Arial, sans-serif',
      h4: { fontWeight: 700 },
      h5: { fontWeight: 700 },
      h6: { fontWeight: 700 },
    },
  }),
};

export const themeNames = Object.keys(themes); 