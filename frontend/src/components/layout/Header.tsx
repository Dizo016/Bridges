import { AppBar, Toolbar, Typography } from '@mui/material'

function Header() {
    return (
        <AppBar
        position="fixed"
        elevation={0}
        sx={{
            zIndex: (theme) => theme.zIndex.drawer + 1,
            backgroundColor: 'background.paper',
            color: 'text.primary',
            borderBottom: '1px solid',
            borderColor: 'divider',
        }}
        >
            <Toolbar>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Bridges
                </Typography>
            </Toolbar>
        </AppBar>
    )
}

export default Header