import {
    Box, Button, Chip, Stack, TextField, Typography, MenuItem, CircularProgress
} from '@mui/material'
import { useEffect, useState } from 'react'
import { useTasksSelected } from '../hooks/useTasksSelected'
import { useTasks } from '../context/TaskContext'
import ConfirmDialog from '../components/ConfirmDialog'
import { useNavigate } from 'react-router-dom'

export default function TaskDetail() {
    const nav = useNavigate()
    const { taskSelected, loading, resolved } = useTasksSelected()
    const { toggleComplete, updateTask, deleteTask } = useTasks()
    const [form, setForm] = useState({})
    const [askDelete, setAskDelete] = useState(false)


    useEffect(() => {
        setForm(taskSelected || {})
    }, [taskSelected])


    if (loading) {
        return (
            <Stack alignItems="center" sx={{ mt: 4 }}>
                <CircularProgress />
            </Stack>
        )
    }


    useEffect(() => {
        if (resolved && !taskSelected) {
            nav('/tareas', { replace: true })
        }
    }, [resolved, taskSelected, nav])

    if (!taskSelected) return null

    const { _id, completada, prioridad, etiquetas = [] } = taskSelected

    const onChange = e => setForm({ ...form, [e.target.name]: e.target.value })
    const save = () => updateTask(_id, {
        titulo: form.titulo,
        descripcion: form.descripcion,
        prioridad: form.prioridad,
        fechaLimite: form.fechaLimite,
    })

    return (
        <Box>
            <Stack direction="row" spacing={2} alignItems="center">
                <Typography variant="h4">Detalle de tarea</Typography>
                <Chip label={prioridad} />
                {completada && <Chip color="success" label="Completada" />}
            </Stack>

            <Stack spacing={2} sx={{ mt: 2, maxWidth: 720 }}>
                <TextField
                    id="titulo"
                    name="titulo"
                    label="Título"
                    value={form.titulo || ''}
                    onChange={onChange}
                    fullWidth
                />

                <TextField
                    id="descripcion"
                    name="descripcion"
                    label="Descripción"
                    value={form.descripcion || ''}
                    onChange={onChange}
                    fullWidth
                    multiline
                    minRows={3}
                />

                <TextField
                    id="prioridad"
                    name="prioridad"
                    label="Prioridad"
                    select
                    value={form.prioridad || 'media'}
                    onChange={onChange}
                    fullWidth
                >
                    <MenuItem value="baja">Baja</MenuItem>
                    <MenuItem value="media">Media</MenuItem>
                    <MenuItem value="alta">Alta</MenuItem>
                </TextField>

                <TextField
                    id="fechaLimite"
                    name="fechaLimite"
                    type="date"
                    label="Fecha límite"
                    InputLabelProps={{ shrink: true }}
                    value={form.fechaLimite?.slice(0, 10) || ''}
                    onChange={onChange}
                    fullWidth
                />

                <Stack direction="row" spacing={2}>
                    <Button variant="contained" onClick={save}>Guardar</Button>
                    <Button
                        variant="outlined"
                        color={completada ? 'warning' : 'success'}
                        onClick={() => toggleComplete(_id)}
                    >
                        {completada ? 'Marcar como pendiente' : 'Marcar como completada'}
                    </Button>
                    <Button variant="contained" color="error" onClick={() => setAskDelete(true)}>
                        Eliminar
                    </Button>
                </Stack>

                <Stack direction="row" spacing={1}>
                    {etiquetas.map(e => <Chip key={e} size="small" label={e} />)}
                </Stack>
            </Stack>

            <ConfirmDialog
                open={askDelete}
                title="¿Eliminar tarea?"
                content="Esta acción no se puede deshacer."
                confirmText="Eliminar"
                color="error"
                onClose={setAskDelete}
                onConfirm={() => { deleteTask(_id); nav('/tareas', { replace: true }) }}
            />
        </Box>
    )
}

