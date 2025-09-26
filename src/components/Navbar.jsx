import { useState } from 'react'
import { AppBar, Toolbar, IconButton, Typography, Button } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import { Link as RouterLink } from 'react-router-dom'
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
                    <Typography sx={{ flexGrow: 1, ml: 1 }} variant="h6">
                        Tus Tareas
                    </Typography>


                    <Button color="inherit" component={RouterLink} to="/tareas">
                        Listado
                    </Button>
                </Toolbar>
            </AppBar>

            <MenuDrawer open={open} onClose={() => setOpen(false)} />
        </>
    )
}
