import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getTasksMockups } from '../mockup/getTasksMockups'

const TaskContext = createContext()
export const useTasks = () => useContext(TaskContext)

export function TaskProvider({ children }) {
    const [tasks, setTasks] = useState([])
    const [taskSelected, setTaskSelected] = useState(null)
    const [loading, setLoading] = useState(false)


    useEffect(() => {
        setLoading(true)
        const t = setTimeout(() => {
            setTasks(getTasksMockups)
            setLoading(false)
        }, 500)
        return () => clearTimeout(t)
    }, [])


    const toggleComplete = (id) => {
        setTasks(prev => prev.map(t => t._id === id ? { ...t, completada: !t.completada } : t))
    }

    const value = useMemo(() => ({
        tasks, setTasks,
        taskSelected, setTaskSelected,
        loading, toggleComplete
    }), [tasks, taskSelected, loading])

    return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>
}
