import { createBrowserRouter, Navigate } from 'react-router';
import { AppLayout } from './layouts/AppLayout';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Projects } from './pages/Projects';
import { ProjectDetails } from './pages/ProjectDetails';
import { Tasks } from './pages/Tasks';
import { Team } from './pages/Team';

export const router = createBrowserRouter([
  {
    path: '/login',
    Component: Login,
  },
  {
    path: '/',
    Component: AppLayout,
    children: [
      { index: true, Component: Dashboard },
      { path: 'projects', Component: Projects },
      { path: 'projects/:id', Component: ProjectDetails },
      { path: 'tasks', Component: Tasks },
      { path: 'team', Component: Team },
      { path: '*', Component: () => <Navigate to="/" replace /> },
    ],
  },
]);
