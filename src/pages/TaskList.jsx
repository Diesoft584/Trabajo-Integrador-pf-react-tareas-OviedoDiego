import {
    Grid,
    CircularProgress,
    Alert,
    Stack,
    Button,
    Typography,
    ToggleButton,
    ToggleButtonGroup,
    TextField,
} from '@mui/material'
import { useState, useMemo } from 'react'
import { useTasks } from '../context/TaskContext'
import TaskCard from '../components/TaskCard'
import { useNavigate } from 'react-router-dom'
import { STORAGE_KEY } from '../context/TaskContext'
import { useAlert } from '../context/AlertContext'

export default function TaskList() {
    const { tasks, loading } = useTasks()
    const nav = useNavigate()
    const { enqueue } = useAlert()

    const [status, setStatus] = useState('todas')
    const [prio, setPrio] = useState('todas')
    const [q, setQ] = useState('')

    const filtered = useMemo(() => {
        let list = tasks
        if (status !== 'todas') list = list.filter((t) => (status === 'completas' ? t.completada : !t.completada))
        if (prio !== 'todas') list = list.filter((t) => t.prioridad === prio)
        if (q) list = list.filter((t) => (t.titulo + (t.descripcion || '')).toLowerCase().includes(q.toLowerCase()))
        return list.sort((a, b) => (a.fechaLimite || '').localeCompare(b.fechaLimite || ''))
    }, [tasks, status, prio, q])

    if (loading) return <CircularProgress />
    if (!tasks.length) {
        return (
            <Stack spacing={2}>
                <Alert severity="info">No hay tareas</Alert>
                <Button
                    variant="outlined"
                    onClick={() => {
                        localStorage.removeItem(STORAGE_KEY)
                        enqueue('Demo restaurada: recargando...', 'info')
                        window.location.reload()
                    }}
                >
                    Restaurar demo
                </Button>
            </Stack>
        )
    }

    return (
        <>
            <Stack
                direction={{ xs: 'column', md: 'row' }}
                spacing={2}
                alignItems={{ xs: 'stretch', md: 'center' }}
                justifyContent="space-between"
                sx={{ mb: 2 }}
            >
                <Typography variant="h5">Listado de tareas</Typography>
                <Stack direction={{ xs: 'column', md: 'row' }} spacing={1}>
                    <TextField
                        id="buscar-listado"
                        name="buscar-listado"
                        size="small"
                        placeholder="Buscar..."
                        value={q}
                        onChange={(e) => setQ(e.target.value)}
                    />
                    <ToggleButtonGroup size="small" exclusive value={status} onChange={(_, v) => v && setStatus(v)}>
                        <ToggleButton value="todas">Todas</ToggleButton>
                        <ToggleButton value="pendientes">Pendientes</ToggleButton>
                        <ToggleButton value="completas">Completas</ToggleButton>
                    </ToggleButtonGroup>
                    <ToggleButtonGroup size="small" exclusive value={prio} onChange={(_, v) => v && setPrio(v)}>
                        <ToggleButton value="todas">Prio</ToggleButton>
                        <ToggleButton value="baja">Baja</ToggleButton>
                        <ToggleButton value="media">Media</ToggleButton>
                        <ToggleButton value="alta">Alta</ToggleButton>
                    </ToggleButtonGroup>
                    <Button variant="contained" onClick={() => nav('/tareas/nueva')}>
                        Agregar
                    </Button>
                </Stack>
            </Stack>

            <Grid container spacing={2}>
                {filtered.map((t) => (
                    <Grid key={t._id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                        <TaskCard task={t} />
                    </Grid>
                ))}
            </Grid>
        </>
    )
}
