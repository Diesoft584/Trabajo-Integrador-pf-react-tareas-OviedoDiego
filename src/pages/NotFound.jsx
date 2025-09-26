import { Box, Button, Stack, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import NotFoundArt from '../assets/404-not-found.svg'

export default function NotFound() {
    const nav = useNavigate()

    return (
        <Box
            sx={{
                minHeight: 'calc(100dvh - 64px)',
                display: 'grid',
                placeItems: 'center',
                px: 2,
                py: { xs: 4, md: 6 },
                bgcolor: 'background.default',
                color: 'text.primary',
            }}
        >
            <Stack spacing={3} alignItems="center" sx={{ width: 'min(960px, 100%)' }}>
                <Box
                    component="img"
                    src={NotFoundArt}
                    alt="404 - Página no encontrada"
                    sx={{
                        width: '100%',
                        maxWidth: 960,
                        height: 'auto',
                        borderRadius: 2,
                        boxShadow: (theme) => theme.shadows[4],
                    }}
                />
                <Typography variant="body2" color="text.secondary" align="center">
                    No pudimos encontrar lo que buscabas.
                </Typography>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
                    <Button variant="contained" onClick={() => nav('/')}>Ir al inicio</Button>
                    <Button variant="outlined" onClick={() => nav('/tareas')}>Ver listado de tareas</Button>
                </Stack>
            </Stack>
        </Box>
    )
}
