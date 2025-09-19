import { Grid, CircularProgress, Alert, Stack, Button, Typography } from '@mui/material'
import { useTasks } from '../context/TaskContext'
import TaskCard from '../components/TaskCard'
import { useNavigate } from 'react-router-dom'

export default function TaskList() {
    const { tasks, loading } = useTasks()
    const nav = useNavigate()

    if (loading) return <CircularProgress />
    if (!tasks.length) return <Alert severity="info">No hay tareas</Alert>

    return (
        <>
            <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
                <Typography variant="h5">Listado de tareas</Typography>
                <Button variant="contained" onClick={() => nav('/tareas/nueva')}>Agregar</Button>
            </Stack>
            <Grid container spacing={2}>
                {tasks.map(t => (
                    <Grid key={t._id} item xs={12} sm={6} md={4} lg={3}>
                        <TaskCard task={t} />
                    </Grid>
                ))}
            </Grid>
        </>
    )
}
