import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ThemeProvider } from '@mui/material/styles'
import { theme } from './theme/theme.ts'
import { CssBaseline } from '@mui/material'
import { QueryClient,QueryClientProvider } from '@tanstack/react-query'
import { SnackbarProvider } from './context/snackbarContext.tsx'

 const queryClient = new QueryClient()
createRoot(document.getElementById('root')!).render(
  <StrictMode>
   <QueryClientProvider client={queryClient}>
      <SnackbarProvider>
      <ThemeProvider theme ={theme}>
      <CssBaseline>
    <App /> 
      </CssBaseline>
      </ThemeProvider>
      </SnackbarProvider>
   </QueryClientProvider> 
  </StrictMode>,
)
