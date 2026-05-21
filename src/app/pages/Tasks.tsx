import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import { CheckSquare, Calendar, Folder } from 'lucide-react';
import { Link } from 'react-router';

export function Tasks() {
  const { user } = useAuth();
  const { tasks, projects, updateTaskStatus } = useData();

  // "My Tasks" view
  const myTasks = tasks.filter(t => t.assigneeId === user?.id);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-neutral-900">My Tasks</h1>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-neutral-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-200">
                <th className="px-6 py-4 text-sm font-medium text-neutral-500">Task</th>
                <th className="px-6 py-4 text-sm font-medium text-neutral-500">Project</th>
                <th className="px-6 py-4 text-sm font-medium text-neutral-500">Due Date</th>
                <th className="px-6 py-4 text-sm font-medium text-neutral-500">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {myTasks.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-neutral-500">
                    You have no tasks assigned to you.
                  </td>
                </tr>
              ) : (
                myTasks.map(task => {
                  const project = projects.find(p => p.id === task.projectId);
                  const isOverdue = task.status !== 'Done' && task.dueDate < new Date().toISOString().split('T')[0];

                  return (
                    <tr key={task.id} className="hover:bg-neutral-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className={`font-medium ${task.status === 'Done' ? 'text-neutral-400 line-through' : 'text-neutral-900'}`}>
                            {task.title}
                          </span>
                          <span className="text-xs text-neutral-500 line-clamp-1">{task.description}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        {project ? (
                          <Link to={`/projects/${project.id}`} className="inline-flex items-center gap-1 text-sm text-blue-600 hover:underline">
                            <Folder className="w-4 h-4" />
                            {project.name}
                          </Link>
                        ) : '-'}
                      </td>
                      <td className="px-6 py-4">
                        <div className={`inline-flex items-center gap-1 text-sm ${isOverdue ? 'text-red-600 font-medium' : 'text-neutral-600'}`}>
                          <Calendar className="w-4 h-4" />
                          {task.dueDate}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <select
                          className={`text-sm border rounded-lg px-2 py-1 ${
                            task.status === 'Done' ? 'bg-green-50 border-green-200 text-green-700' :
                            task.status === 'In Progress' ? 'bg-amber-50 border-amber-200 text-amber-700' :
                            'bg-neutral-50 border-neutral-200 text-neutral-700'
                          }`}
                          value={task.status}
                          onChange={(e) => updateTaskStatus(task.id, e.target.value as any)}
                        >
                          <option value="To Do">To Do</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Done">Done</option>
                        </select>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
