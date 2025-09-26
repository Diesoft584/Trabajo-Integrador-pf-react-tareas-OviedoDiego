import { useState } from 'react'
import { Box, Button, Grid, MenuItem, TextField, Typography } from '@mui/material'
import { useTasks } from '../context/TaskContext'
import { useAlert } from '../context/AlertContext'
import { useNavigate } from 'react-router-dom'

const initial = { titulo: '', descripcion: '', prioridad: 'media', fechaLimite: '' }

export default function TaskNew() {
    const [form, setForm] = useState(initial)
    const { createTask } = useTasks()
    const { enqueue } = useAlert()
    const nav = useNavigate()

    const onChange = e => setForm({ ...form, [e.target.name]: e.target.value })

    const add = () => {
        if (!form.titulo.trim()) {
            enqueue('El título es obligatorio', 'error')
            return
        }
        const id = createTask(form)
        enqueue('Tarea creada correctamente', 'success')
        nav(`/tareas/${id}`)
    }

    return (
        <Box>
            <Typography variant="h5" sx={{ mb: 2 }}>Nueva tarea</Typography>
            <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                        id="titulo"
                        name="titulo"
                        label="Título *"
                        fullWidth
                        value={form.titulo}
                        onChange={onChange}
                    />
                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                        id="prioridad"
                        select
                        name="prioridad"
                        label="Prioridad"
                        fullWidth
                        value={form.prioridad}
                        onChange={onChange}
                    >
                        <MenuItem value="baja">Baja</MenuItem>
                        <MenuItem value="media">Media</MenuItem>
                        <MenuItem value="alta">Alta</MenuItem>
                    </TextField>
                </Grid>

                <Grid size={{ xs: 12 }}>
                    <TextField
                        id="descripcion"
                        name="descripcion"
                        label="Descripción"
                        fullWidth
                        multiline
                        minRows={3}
                        value={form.descripcion}
                        onChange={onChange}
                    />
                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                        id="fechaLimite"
                        name="fechaLimite"
                        type="date"
                        label="Fecha límite"
                        fullWidth
                        InputLabelProps={{ shrink: true }}
                        value={form.fechaLimite}
                        onChange={onChange}
                    />
                </Grid>

                <Grid size={{ xs: 12 }}>
                    <Button variant="contained" onClick={add}>Guardar</Button>
                </Grid>
            </Grid>
        </Box>
    )
}
