import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User } from './AuthContext';

export interface Project {
  id: string;
  name: string;
  description: string;
  createdAt: string;
}

export type TaskStatus = 'To Do' | 'In Progress' | 'Done';

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description: string;
  assigneeId: string | null;
  status: TaskStatus;
  dueDate: string;
}

export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Alice Admin', email: 'alice@admin.com', role: 'Admin' },
  { id: 'u2', name: 'Bob Member', email: 'bob@team.com', role: 'Member' },
  { id: 'u3', name: 'Charlie Member', email: 'charlie@team.com', role: 'Member' },
];

const INITIAL_PROJECTS: Project[] = [
  { id: 'p1', name: 'Website Redesign', description: 'Revamp corporate website', createdAt: '2026-05-01' },
  { id: 'p2', name: 'Mobile App Launch', description: 'Prepare for app store release', createdAt: '2026-05-10' },
];

const INITIAL_TASKS: Task[] = [
  { id: 't1', projectId: 'p1', title: 'Design Homepage', description: 'Create Figma mocks', assigneeId: 'u2', status: 'In Progress', dueDate: '2026-05-25' },
  { id: 't2', projectId: 'p1', title: 'Write Copy', description: 'Draft landing page copy', assigneeId: 'u3', status: 'To Do', dueDate: '2026-05-22' },
  { id: 't3', projectId: 'p2', title: 'Final QA', description: 'Test on iOS and Android', assigneeId: 'u2', status: 'To Do', dueDate: '2026-05-20' }, // Overdue
];

interface DataContextType {
  projects: Project[];
  tasks: Task[];
  users: User[];
  addProject: (p: Omit<Project, 'id' | 'createdAt'>) => void;
  addTask: (t: Omit<Task, 'id'>) => void;
  updateTaskStatus: (taskId: string, status: TaskStatus) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [users] = useState<User[]>(MOCK_USERS);

  const addProject = (p: Omit<Project, 'id' | 'createdAt'>) => {
    const newProject: Project = {
      ...p,
      id: `p${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setProjects([...projects, newProject]);
  };

  const addTask = (t: Omit<Task, 'id'>) => {
    const newTask: Task = {
      ...t,
      id: `t${Date.now()}`,
    };
    setTasks([...tasks, newTask]);
  };

  const updateTaskStatus = (taskId: string, status: TaskStatus) => {
    setTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, status } : t)));
  };

  return (
    <DataContext.Provider value={{ projects, tasks, users, addProject, addTask, updateTaskStatus }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
