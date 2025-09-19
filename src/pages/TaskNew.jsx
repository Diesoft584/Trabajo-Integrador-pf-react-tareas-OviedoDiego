import { useState } from 'react'
import { Box, Button, Grid, MenuItem, TextField, Typography } from '@mui/material'
import { useTasks } from '../context/TaskContext'

const initial = { titulo: '', descripcion: '', prioridad: 'media', fechaLimite: '' }

export default function TaskNew() {
    const [form, setForm] = useState(initial)
    const { setTasks } = useTasks()

    const onChange = e => setForm({ ...form, [e.target.name]: e.target.value })

    const add = () => {
        const _id = crypto.randomUUID()
        setTasks(prev => [...prev, { ...form, _id, completada: false, etiquetas: [] }])
        setForm(initial)
    }

    return (
        <Box>
            <Typography variant="h5" sx={{ mb: 2 }}>Nueva tarea (mock)</Typography>
            <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                    <TextField name="titulo" label="Título" fullWidth value={form.titulo} onChange={onChange} />
                </Grid>
                <Grid item xs={12} md={6}>
                    <TextField select name="prioridad" label="Prioridad" fullWidth value={form.prioridad} onChange={onChange}>
                        <MenuItem value="baja">Baja</MenuItem>
                        <MenuItem value="media">Media</MenuItem>
                        <MenuItem value="alta">Alta</MenuItem>
                    </TextField>
                </Grid>
                <Grid item xs={12}>
                    <TextField name="descripcion" label="Descripción" fullWidth multiline minRows={3} value={form.descripcion} onChange={onChange} />
                </Grid>
                <Grid item xs={12} md={6}>
                    <TextField name="fechaLimite" type="date" label="Fecha límite" fullWidth
                        InputLabelProps={{ shrink: true }} value={form.fechaLimite} onChange={onChange} />
                </Grid>
                <Grid item xs={12}>
                    <Button variant="contained" onClick={add}>Agregar (mock)</Button>
                </Grid>
            </Grid>
        </Box>
    )
}
