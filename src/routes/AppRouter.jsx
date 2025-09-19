import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import TaskList from '../pages/TaskList'
import TaskSearch from '../pages/TaskSearch'
import TaskNew from '../pages/TaskNew'
import TaskDetail from '../pages/TaskDetail'
import NotFound from '../pages/NotFound'

export default function AppRouter() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tareas" element={<TaskList />} />
            <Route path="/tareas/buscar" element={<TaskSearch />} />
            <Route path="/tareas/nueva" element={<TaskNew />} />
            <Route path="/tareas/:id" element={<TaskDetail />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    )
}
