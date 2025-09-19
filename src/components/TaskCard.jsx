import { Card, CardActionArea, CardContent, Chip, Stack, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'

export default function TaskCard({ task }) {
    const nav = useNavigate()
    const due = task.fechaLimite ? new Date(task.fechaLimite).toLocaleDateString() : '—'
    return (
        <Card sx={{ height: '100%' }}>
            <CardActionArea onClick={() => nav(`/tareas/${task._id}`)}>
                <CardContent>
                    <Stack direction="row" spacing={1} alignItems="center" justifyContent="space-between">
                        <Typography variant="h6" noWrap>{task.titulo}</Typography>
                        <Chip size="small" label={task.prioridad} />
                    </Stack>
                    <Typography variant="body2" sx={{ mt: .5 }}>{task.descripcion || 'Sin descripción'}</Typography>
                    <Typography variant="caption">Vence: {due}</Typography>
                </CardContent>
            </CardActionArea>
        </Card>
    )
}
