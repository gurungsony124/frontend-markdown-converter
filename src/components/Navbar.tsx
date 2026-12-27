import { AppBar, Toolbar, Typography} from '@mui/material'

export default function Navbar() {
  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        backgroundColor: 'background.default',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Toolbar sx={{ maxWidth: 1400, width: '100%', mx: 'auto' }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700, 
          }}
        >
          Markdown to PDF
        </Typography>


      </Toolbar>
    </AppBar>
  )
}
