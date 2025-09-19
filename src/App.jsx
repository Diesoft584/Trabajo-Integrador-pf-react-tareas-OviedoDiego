import { Container } from '@mui/material'
import { BrowserRouter } from 'react-router-dom'
import Navbar from './components/Navbar'
import AppRouter from './routes/AppRouter'

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Container sx={{ py: 2 }}>
        <AppRouter />
      </Container>
    </BrowserRouter>
  )
}
