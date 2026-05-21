import React, { useState } from 'react';
import { useParams, Link } from 'react-router';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import { ArrowLeft, Plus, Calendar } from 'lucide-react';

export function ProjectDetails() {
  const { id } = useParams<{ id: string }>();
  const { projects, tasks, users, addTask, updateTaskStatus } = useData();
  const { isAdmin, user } = useAuth();
  
  const project = projects.find(p => p.id === id);
  const projectTasks = tasks.filter(t => t.projectId === id);
  
  const [isAddingTask, setIsAddingTask] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', description: '', assigneeId: '', dueDate: '' });

  if (!project) return <div>Project not found</div>;

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTask.title && newTask.dueDate) {
      addTask({
        projectId: project.id,
        title: newTask.title,
        description: newTask.description,
        assigneeId: newTask.assigneeId || null,
        status: 'To Do',
        dueDate: newTask.dueDate
      });
      setIsAddingTask(false);
      setNewTask({ title: '', description: '', assigneeId: '', dueDate: '' });
    }
  };

  const columns = ['To Do', 'In Progress', 'Done'] as const;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/projects" className="p-2 hover:bg-neutral-200 rounded-full transition-colors">
          <ArrowLeft className="w-5 h-5 text-neutral-600" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">{project.name}</h1>
          <p className="text-sm text-neutral-500">{project.description}</p>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold">Task Board</h2>
        {isAdmin && (
          <button
            onClick={() => setIsAddingTask(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors text-sm font-medium"
          >
            <Plus className="w-4 h-4" />
            Add Task
          </button>
        )}
      </div>

      {isAddingTask && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-neutral-200">
          <h3 className="text-md font-semibold mb-4">New Task</h3>
          <form onSubmit={handleAddTask} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Title</label>
                <input required type="text" className="w-full px-3 py-2 border rounded-lg" value={newTask.title} onChange={e => setNewTask({...newTask, title: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Assignee</label>
                <select className="w-full px-3 py-2 border rounded-lg" value={newTask.assigneeId} onChange={e => setNewTask({...newTask, assigneeId: e.target.value})}>
                  <option value="">Unassigned</option>
                  {users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea className="w-full px-3 py-2 border rounded-lg" rows={2} value={newTask.description} onChange={e => setNewTask({...newTask, description: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Due Date</label>
                <input required type="date" className="w-full px-3 py-2 border rounded-lg" value={newTask.dueDate} onChange={e => setNewTask({...newTask, dueDate: e.target.value})} />
              </div>
            </div>
            <div className="flex gap-2">
              <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm">Save Task</button>
              <button type="button" onClick={() => setIsAddingTask(false)} className="bg-neutral-100 text-neutral-700 px-4 py-2 rounded-lg text-sm">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {columns.map(status => (
          <div key={status} className="bg-neutral-100 rounded-xl p-4 flex flex-col h-[600px]">
            <h3 className="font-semibold text-neutral-700 mb-4 flex items-center justify-between">
              {status}
              <span className="bg-neutral-200 text-neutral-600 text-xs px-2 py-1 rounded-full">
                {projectTasks.filter(t => t.status === status).length}
              </span>
            </h3>
            <div className="flex-1 overflow-y-auto space-y-3">
              {projectTasks.filter(t => t.status === status).map(task => {
                const assignee = users.find(u => u.id === task.assigneeId);
                const canEdit = isAdmin || task.assigneeId === user?.id;
                
                return (
                  <div key={task.id} className="bg-white p-4 rounded-lg shadow-sm border border-neutral-200 cursor-default hover:border-blue-300 transition-colors">
                    <h4 className="font-medium text-neutral-900 mb-1">{task.title}</h4>
                    <p className="text-xs text-neutral-500 mb-3 line-clamp-2">{task.description}</p>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center gap-2">
                        {assignee ? (
                          <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-xs font-bold" title={assignee.name}>
                            {assignee.name.charAt(0)}
                          </div>
                        ) : (
                          <div className="w-6 h-6 rounded-full bg-neutral-200 flex items-center justify-center text-neutral-500 text-xs font-bold" title="Unassigned">
                            ?
                          </div>
                        )}
                        <span className="text-xs text-neutral-500 flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {task.dueDate}
                        </span>
                      </div>
                      
                      {canEdit && (
                        <select 
                          className="text-xs border-neutral-300 rounded bg-neutral-50 py-1"
                          value={task.status}
                          onChange={(e) => updateTaskStatus(task.id, e.target.value as any)}
                        >
                          <option value="To Do">To Do</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Done">Done</option>
                        </select>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
