import { Button, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';


export default function NotFound() {
    return (
        <Stack spacing={2}>
            <Typography variant="h4">404</Typography>
            <Typography>Página no encontrada</Typography>
            <Button component={Link} to="/" variant="contained">Volver al inicio</Button>
        </Stack>
    );
}