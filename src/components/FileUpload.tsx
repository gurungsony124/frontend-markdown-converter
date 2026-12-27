import { Button, Stack, Typography } from '@mui/material'
import CloudUploadIcon from '@mui/icons-material/CloudUpload'

interface FileUploadProps {
  onFileSelect: (file: File) => void
}

export default function FileUpload({
  onFileSelect,
}: FileUploadProps) {
  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0]
    if (!file) return

    onFileSelect(file)
  }

  return (
    <Stack spacing={2} sx={{alignItems:"center"}}>
      <CloudUploadIcon sx={{ fontSize: 50 }} />

      <Typography variant="h6">
        Upload Markdown File
      </Typography>

      <Typography color="text.secondary">
        Select a .md or .markdown file
      </Typography>

      <Button
        component="label"
        variant="contained"
        startIcon={<CloudUploadIcon />}
      >
        Browse File

        <input
          hidden
          type="file"
          accept=".md,.markdown"
          onChange={handleFileChange}
        />
      </Button>
    </Stack>
  )
}
