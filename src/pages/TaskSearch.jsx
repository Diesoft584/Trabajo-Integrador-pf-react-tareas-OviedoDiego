import { useState } from 'react'
import { TextField, Grid, Typography } from '@mui/material'
import { useTasks } from '../context/TaskContext'
import TaskCard from '../components/TaskCard'

export default function TaskSearch() {
    const { tasks } = useTasks()
    const [q, setQ] = useState('')
    const filtered = tasks.filter(t =>
        t.titulo.toLowerCase().includes(q.toLowerCase()) ||
        (t.descripcion || '').toLowerCase().includes(q.toLowerCase())
    )
    return (
        <>
            <Typography variant="h5" sx={{ mb: 2 }}>Buscá una tarea</Typography>
            <TextField fullWidth label="Buscar por título o descripción" value={q} onChange={e => setQ(e.target.value)} sx={{ mb: 2 }} />
            <Grid container spacing={2}>
                {filtered.map(t => (
                    <Grid key={t._id} item xs={12} sm={6} md={4} lg={3}>
                        <TaskCard task={t} />
                    </Grid>
                ))}
            </Grid>
        </>
    )
}
