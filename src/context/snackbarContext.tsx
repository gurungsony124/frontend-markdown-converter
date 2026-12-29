import {
  createContext,
  useState,
  type ReactNode,
} from 'react'
import AppSnackbar from '../common/AppSnackbar'

export type SnackbarSeverity =
  | 'success'
  | 'error'
  | 'warning'
  | 'info'

interface SnackbarContextType {
  showSnackbar: (
    message: string,
    severity: SnackbarSeverity
  ) => void
}

export const SnackbarContext =
  createContext<SnackbarContextType | undefined>(undefined)

interface SnackbarProviderProps {
  children: ReactNode
}

export function SnackbarProvider({
  children,
}: SnackbarProviderProps) {
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success' as SnackbarSeverity,
  })

  const showSnackbar = (
    message: string,
    severity: SnackbarSeverity
  ) => {
    setSnackbar({
      open: true,
      message,
      severity,
    })
  }

  const handleClose = () => {
    setSnackbar((previous) => ({
      ...previous,
      open: false,
    }))
  }

  return (
    <SnackbarContext.Provider
      value={{ showSnackbar }}
    >
      {children}

      <AppSnackbar
        open={snackbar.open}
        message={snackbar.message}
        severity={snackbar.severity}
        onClose={handleClose}
      />
    </SnackbarContext.Provider>
  )
}
