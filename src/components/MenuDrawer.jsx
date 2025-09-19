import { Drawer, List, ListItemButton, ListItemText } from '@mui/material'
import { useNavigate } from 'react-router-dom'

export default function MenuDrawer({ open, onClose }) {
    const nav = useNavigate()
    const go = (to) => { onClose(); nav(to); }
    return (
        <Drawer open={open} onClose={onClose}>
            <List sx={{ width: 260 }}>
                <ListItemButton onClick={() => go('/')}>
                    <ListItemText primary="Inicio" />
                </ListItemButton>
                <ListItemButton onClick={() => go('/tareas')}>
                    <ListItemText primary="Listado de tareas" />
                </ListItemButton>
                <ListItemButton onClick={() => go('/tareas/buscar')}>
                    <ListItemText primary="Buscar" />
                </ListItemButton>
                <ListItemButton onClick={() => go('/tareas/nueva')}>
                    <ListItemText primary="Agregar tarea" />
                </ListItemButton>
            </List>
        </Drawer>
    )
}
