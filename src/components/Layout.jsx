import { AppBar, Toolbar, Typography, Container, Box, Button, Stack } from '@mui/material';
import { Link } from 'react-router-dom';


export default function Layout({ children }) {
    return (
        <Box sx={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column' }}>
            <AppBar position="sticky">
                <Toolbar>
                    <Typography
                        variant="h6"
                        sx={{ flexGrow: 1 }}
                        component={Link}
                        to="/"
                        style={{ color: 'inherit', textDecoration: 'none' }}
                    >
                        Gestor de Tareas
                    </Typography>
                    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
                        <Button color="inherit" component={Link} to="/tareas">Tareas</Button>
                        <Button color="inherit" component={Link} to="/acerca">Acerca</Button>
                    </Stack>
                </Toolbar>
            </AppBar>


            <Container maxWidth="md" sx={{ py: 3, flex: 1 }}>
                {children}
            </Container>


            <Box component="footer" sx={{ textAlign: 'center', py: 2, opacity: 0.7 }}>
                © {new Date().getFullYear()} PF React
            </Box>
        </Box>
    );
}