import { AppBar, Toolbar, IconButton, Typography, Button } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import { useState } from 'react'
import MenuDrawer from './MenuDrawer'

export default function Navbar() {
    const [open, setOpen] = useState(false)
    return (
        <>
            <AppBar position="sticky">
                <Toolbar>
                    <IconButton color="inherit" onClick={() => setOpen(true)} aria-label="menu">
                        <MenuIcon />
                    </IconButton>
                    <Typography sx={{ flexGrow: 1, ml: 1 }} variant="h6">Tus Tareas</Typography>
                    <Button color="inherit" href="/tareas">Listado</Button>
                </Toolbar>
            </AppBar>
            <MenuDrawer open={open} onClose={() => setOpen(false)} />
        </>
    )
}
