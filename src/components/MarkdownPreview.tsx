import { Paper, Typography } from '@mui/material'
import ReactMarkdown from 'react-markdown'

interface MarkdownPreviewProps {
  markdown: string
}

export default function MarkdownPreview({
  markdown,
}: MarkdownPreviewProps) {
  return (
    <Paper
      sx={{
        minHeight: 390,
        p: 3,
        backgroundColor: '#07111f',
        border: '1px solid #263449',
      }}
    >
      {markdown?.trim() ? (
        <ReactMarkdown>{markdown}</ReactMarkdown>
      ) : (
        <Typography color="text.secondary">
          Your Markdown preview will appear here
        </Typography>
      )}
    </Paper>
  )
}
