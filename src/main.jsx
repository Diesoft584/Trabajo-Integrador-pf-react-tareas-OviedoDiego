import React from 'react'
import ReactDOM from 'react-dom/client'
import { ThemeProvider, CssBaseline } from '@mui/material'
import { theme } from './theme/muiTheme'
import { TaskProvider } from './context/TaskContext'
import App from './App'
import './styles/globals.css'
import { AlertProvider } from './context/AlertContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AlertProvider>
        <TaskProvider>
          <App />
        </TaskProvider>
      </AlertProvider>
    </ThemeProvider>
  </React.StrictMode>
)
