import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getTasksMockups } from '../mockup/getTasksMockups'
import { useAlert } from './AlertContext'

const TaskContext = createContext()
export const useTasks = () => useContext(TaskContext)


export const STORAGE_KEY = 'pf_tasks_v1'

export function TaskProvider({ children }) {
    const { enqueue } = useAlert()
    const [tasks, setTasks] = useState([])
    const [taskSelected, setTaskSelected] = useState(null)
    const [loading, setLoading] = useState(false)
    const [persist, setPersist] = useState(true)


    useEffect(() => {
        setLoading(true)
        const t = setTimeout(() => {
            try {
                const raw = localStorage.getItem(STORAGE_KEY)
                const fromStorage = raw ? JSON.parse(raw) : null
                const initial =
                    Array.isArray(fromStorage) && fromStorage.length > 0
                        ? fromStorage
                        : getTasksMockups
                setTasks(initial)
            } catch {
                setTasks(getTasksMockups)
            } finally {
                setLoading(false)
            }
        }, 400)
        return () => clearTimeout(t)
    }, [persist])


    useEffect(() => {
        if (!persist) return
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
        } catch { }
    }, [tasks, persist])


    const createTask = (data) => {
        const newTask = {
            ...data,
            _id: crypto.randomUUID(),
            completada: false,
            etiquetas: data.etiquetas || [],
        }
        setTasks((prev) => [newTask, ...prev])
        enqueue('Tarea creada', 'success')
        return newTask._id
    }

    const updateTask = (id, patch) => {
        setTasks((prev) => prev.map((t) => (t._id === id ? { ...t, ...patch } : t)))
        enqueue('Tarea actualizada', 'info')
    }

    const deleteTask = (id) => {
        setTasks((prev) => prev.filter((t) => t._id !== id))
        enqueue('Tarea eliminada', 'warning')
    }

    const toggleComplete = (id) => {
        setTasks((prev) =>
            prev.map((t) => (t._id === id ? { ...t, completada: !t.completada } : t))
        )
        enqueue('Estado actualizado', 'success')
    }

    const value = useMemo(
        () => ({
            tasks,
            taskSelected,
            setTaskSelected,
            loading,
            createTask,
            updateTask,
            deleteTask,
            toggleComplete,
            persist,
            setPersist,
        }),
        [tasks, taskSelected, loading, persist]
    )

    return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>
}
