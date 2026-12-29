import { useState } from 'react'
import { Button, Grid, Paper, Typography,Box } from '@mui/material'

import FileUpload from './FileUpload'
import MarkdownEditor from './MarkdownEditor'
import MarkdownPreview from './MarkdownPreview'
import { convertMarkdown } from '../services/conversion.service'
import { useSnackbar } from '../hooks/useSnackbar'

export default function ConverterPanel() {
  const {showSnackbar} = useSnackbar()
  const [markdown, setMarkdown] = useState('')
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
   const handleFileSelect = (file: File) => {
    setSelectedFile(file)
    const reader = new FileReader()

    reader.onload = () => {
      const content = reader.result

      if (typeof content === 'string') {
        setMarkdown(content)
      }
    }

    reader.readAsText(file)
  }
const handleConvert = async () => {
  if (!selectedFile) return

  try {
    const markdownFile = new File([markdown], selectedFile.name, { type: 'text/markdown' })
    const pdfBlob = await convertMarkdown(markdownFile)

    const url = URL.createObjectURL(pdfBlob)

    const link = document.createElement('a')

    link.href = url
    link.download = selectedFile.name.replace(
      /\.(md|markdown)$/i,
      '.pdf'
    )

    document.body.appendChild(link)
    link.click()
    link.remove()

    URL.revokeObjectURL(url)
      showSnackbar(
      'PDF converted successfully',
      'success')
  } catch (error) {
    console.error('PDF conversion failed:', error)
       showSnackbar(
      'Failed to convert Markdown to PDF',
      'error'
    )
        }
}

  return (
    <>
    <Paper
      sx={{
        p: 3,
        backgroundColor: '#050b16',
        border: '1px solid #263449',
      }}
    >
      <Grid container spacing={3}>

        {/* Left side */}
        <Grid size={{ xs: 12, md: 6 }}>
          <FileUpload onFileSelect={handleFileSelect} />
         <Box sx={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
           <Typography
            variant="h6"
            sx={{ mt: 4, mb: 2 }}
           >
            Edit Markdown
           </Typography>
       <Button
        variant="contained"
        onClick={handleConvert}
        disabled={!selectedFile}
        >
         Convert to PDF
        </Button>

          </Box>
         

          <MarkdownEditor
            value={markdown}
            onChange={setMarkdown}
          />
        </Grid>

        {/* Right side */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography
            variant="h6"
            sx={{ mb: 2 }}
          >
            Live Preview
          </Typography>

          <MarkdownPreview markdown={markdown} />
        </Grid>

      </Grid>
  
        </Paper>
  
  </>
  )
}
