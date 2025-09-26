import { createContext, useContext, useMemo, useState } from 'react'
import { Alert, Snackbar } from '@mui/material'

const AlertContext = createContext()
export const useAlert = () => useContext(AlertContext)

export function AlertProvider({ children }) {
    const [queue, setQueue] = useState([])
    const [current, setCurrent] = useState(null)

    const enqueue = (message, severity = 'info') => {
        const id = crypto.randomUUID()
        setQueue(q => [...q, { id, message, severity }])
        if (!current) setCurrent({ id, message, severity })
    }

    const handleClose = () => {
        setCurrent(null)
        setQueue(q => {
            const [, ...rest] = q
            if (rest.length) setCurrent(rest[0])
            return rest
        })
    }

    const value = useMemo(() => ({ enqueue }), [])

    return (
        <AlertContext.Provider value={value}>
            {children}
            <Snackbar
                open={!!current}
                autoHideDuration={2800}
                onClose={handleClose}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                {current && <Alert onClose={handleClose} severity={current.severity} variant="filled">
                    {current.message}
                </Alert>}
            </Snackbar>
        </AlertContext.Provider>
    )
}
