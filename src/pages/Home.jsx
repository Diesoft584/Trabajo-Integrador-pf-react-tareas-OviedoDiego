import { Button, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';


export default function Home() {
    return (
        <Stack spacing={2}>
            <Typography variant="h4">Bienvenido/a</Typography>
            <Typography>Primera entrega: estructura + rutas + barra de navegación.</Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <Button component={Link} to="/tareas" variant="contained">Ver Tareas</Button>
                <Button component={Link} to="/acerca" variant="outlined">Acerca</Button>
            </Stack>
        </Stack>
    );
}