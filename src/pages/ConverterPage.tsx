import { Container, Typography } from '@mui/material'
import ConverterPanel from '../components/ConverterPanel'
import ConversionHistory from '../components/ConversionHistory'
import ConversionTable from '../components/Table/ConverstionTable'

export default function ConverterPage() {
  return (
    <Container maxWidth="xl" sx={{ py: 5 }}>
      <Typography
        variant="h3"
        sx={{fontWeight:600,textAlign:'center'}} 
        gutterBottom
      >
        Markdown to PDF Converter
      </Typography>

      <Typography
        align="center"
        color="text.secondary"
        sx={{ mb: 5 }}
      >
        Convert your Markdown content into a PDF document.
      </Typography>

      <ConverterPanel /> 
      <ConversionHistory/>
      
    </Container>
  )
}
