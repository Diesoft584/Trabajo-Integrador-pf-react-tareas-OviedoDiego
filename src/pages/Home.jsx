import { Box, Button, Stack, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import ReactAtom from "../components/ReactAtom";

export default function Home() {
    const nav = useNavigate();

    return (
        <Box
            sx={{
                minHeight: "calc(100dvh - 64px)",
                display: "grid",
                placeItems: "center",
                px: 2,
                bgcolor: "background.default",
                color: "text.primary",
            }}
        >
            <Stack spacing={3} alignItems="center">
                <Typography variant="h4" component="h1" sx={{ fontWeight: 700 }}>
                    Gestor de Tareas (Mockup)
                </Typography>


                <ReactAtom size={140} speed="16s" />

                <Button variant="contained" onClick={() => nav("/tareas")}>
                    Ir al listado
                </Button>
            </Stack>
        </Box>
    );
}

