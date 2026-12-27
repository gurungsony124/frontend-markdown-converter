import { Box, Button, Typography } from '@mui/material'

function App() {
  return (
    <Box sx={{ minHeight: '100vh', p: 4 }}>
      <Typography variant="h3">
        Markdown to PDF Converter
      </Typography>

      <Typography
        variant="body1"
        color="text.secondary"
        sx={{ mt: 2 }}
      >
        Convert your Markdown files into PDF documents.
      </Typography>

      <Button
        variant="contained"
        sx={{ mt: 3 }}
      >
        Convert to PDF
      </Button>
    </Box>
  )
}

export default App
