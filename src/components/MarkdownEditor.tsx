import { TextField } from '@mui/material'

interface MarkdownEditorProps {
  value: string
  onChange: (value: string) => void
}

export default function MarkdownEditor({
  value,
  onChange,
}: MarkdownEditorProps) {
  return (
    <TextField
      fullWidth
      multiline
      minRows={15}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder="# Start writing your Markdown..."
      variant="outlined"
    />
  )
}
