import { useState } from 'react'
import { Grid, TextField, Typography } from '@mui/material'
import { useTasks } from '../context/TaskContext'
import TaskCard from '../components/TaskCard'

export default function TaskSearch() {
    const { tasks } = useTasks()
    const [q, setQ] = useState('')

    const filtered = tasks.filter(t =>
        (t.titulo + (t.descripcion || '')).toLowerCase().includes(q.toLowerCase())
    )

    return (
        <>
            <Typography variant="h5" sx={{ mb: 2 }}>Buscar tareas</Typography>

            <Grid container spacing={2} sx={{ mb: 2 }}>
                <Grid size={{ xs: 12, sm: 8, md: 6 }}>
                    <TextField
                        id="buscar"
                        name="buscar"
                        fullWidth
                        size="small"
                        label="Buscar por título o descripción"
                        value={q}
                        onChange={(e) => setQ(e.target.value)}
                    />
                </Grid>
            </Grid>

            <Grid container spacing={2}>
                {filtered.map(t => (
                    <Grid key={t._id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                        <TaskCard task={t} />
                    </Grid>
                ))}
            </Grid>
        </>
    )
}
