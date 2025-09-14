import { createBrowserRouter } from 'react-router-dom';
import Layout from '../components/Layout';
import Home from '../pages/Home';
import TasksPlaceholder from '../pages/TasksPlaceholder';
import About from '../pages/About';
import NotFound from '../pages/NotFound';


const withLayout = (element) => ({ element: <Layout>{element}</Layout> });


export const router = createBrowserRouter([
    { path: '/', ...withLayout(<Home />) },
    { path: '/tareas', ...withLayout(<TasksPlaceholder />) },
    { path: '/acerca', ...withLayout(<About />) },
    { path: '*', ...withLayout(<NotFound />) },
]);