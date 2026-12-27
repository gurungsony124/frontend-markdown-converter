import { useState } from 'react'
import { Grid, Paper, Typography } from '@mui/material'

import FileUpload from './FileUpload'
import MarkdownEditor from './MarkdownEditor'
import MarkdownPreview from './MarkdownPreview'

export default function ConverterPanel() {
  const [markdown, setMarkdown] = useState('')

  const handleFileSelect = (file: File) => {
    const reader = new FileReader()

    reader.onload = () => {
      const content = reader.result

      if (typeof content === 'string') {
        setMarkdown(content)
      }
    }

    reader.readAsText(file)
  }

  return (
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

          <Typography
            variant="h6"
            sx={{ mt: 4, mb: 2 }}
          >
            Edit Markdown
          </Typography>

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
  )
}
