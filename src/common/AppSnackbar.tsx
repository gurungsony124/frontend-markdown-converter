import { Alert, Snackbar } from '@mui/material'

interface AppSnackbarProps {
  open: boolean
  message: string
  severity: 'success' | 'error' | 'warning' | 'info'
  onClose: () => void
}

export default function AppSnackbar({
  open,
  message,
  severity,
  onClose,
}: AppSnackbarProps) {
  return (
    <Snackbar
      open={open}
      autoHideDuration={3000}
      onClose={onClose}
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'right',
      }}
    >
      <Alert
        onClose={onClose}
        severity={severity}
        variant="filled"
        sx={{ width: '100%',color:"#fff" }}
      >
        {message}
      </Alert>
    </Snackbar>
  )
}
