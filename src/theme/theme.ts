import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
  palette: {
    mode: 'dark',

    background: {
      default: '#020817',
      paper: '#07101f',
    },

    text: {
      primary: '#ffffff',
      secondary: '#9ca3af',
    },

    primary: {
      main: '#60a5fa',
    },

    divider: '#1f2937',
  },

  typography: {
    fontFamily: 'Inter, Arial, sans-serif',
  },

  shape: {
    borderRadius: 10,
  },
})
