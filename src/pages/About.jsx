import { Stack, Typography } from '@mui/material';


export default function About() {
    return (
        <Stack spacing={1}>
            <Typography variant="h5">Acerca</Typography>
            <Typography>App React que consumirá la API de tareas. UI: Material UI. Router: React Router v6.</Typography>
        </Stack>
    );
}