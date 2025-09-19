import { Box, Button, Chip, Stack, Typography } from '@mui/material'
import { useTasksSelected } from '../hooks/useTasksSelected'
import { useTasks } from '../context/TaskContext'

export default function TaskDetail() {
    const { taskSelected } = useTasksSelected()
    const { toggleComplete } = useTasks()
    if (!taskSelected) return null

    const { _id, titulo, descripcion, prioridad, completada, fechaLimite, etiquetas = [] } = taskSelected
    return (
        <Box>
            <Stack direction="row" alignItems="center" spacing={2}>
                <Typography variant="h4">{titulo}</Typography>
                <Chip label={prioridad} />
                {completada && <Chip color="success" label="Completada" />}
            </Stack>
            <Typography sx={{ mt: 1 }}>{descripcion || '—'}</Typography>
            <Typography variant="body2" sx={{ mt: .5 }}>
                Fecha límite: {fechaLimite ? new Date(fechaLimite).toLocaleDateString() : '—'}
            </Typography>
            <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                {etiquetas.map(e => <Chip key={e} size="small" label={e} />)}
            </Stack>

            <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                <Button variant="contained" onClick={() => toggleComplete(_id)}>
                    {completada ? 'Marcar como pendiente' : 'Marcar como completada'}
                </Button>
                {/* botones PRESTAR/DEVOLVER del ejemplo de libros se traducen aquí a completar/pendiente */}
            </Stack>
        </Box>
    )
}
