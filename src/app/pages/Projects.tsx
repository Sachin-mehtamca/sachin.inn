import React, { useState } from 'react';
import { Link } from 'react-router';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import { Plus, Folder } from 'lucide-react';

export function Projects() {
  const { projects, addProject, tasks } = useData();
  const { isAdmin } = useAuth();
  const [isAdding, setIsAdding] = useState(false);
  const [newProject, setNewProject] = useState({ name: '', description: '' });

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (newProject.name) {
      addProject(newProject);
      setNewProject({ name: '', description: '' });
      setIsAdding(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-neutral-900">Projects</h1>
        {isAdmin && (
          <button
            onClick={() => setIsAdding(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors text-sm font-medium"
          >
            <Plus className="w-4 h-4" />
            New Project
          </button>
        )}
      </div>

      {isAdding && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-neutral-200">
          <h2 className="text-lg font-semibold mb-4">Create New Project</h2>
          <form onSubmit={handleAddProject} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Project Name</label>
              <input
                type="text"
                required
                className="w-full px-4 py-2 border border-neutral-300 rounded-lg"
                value={newProject.name}
                onChange={e => setNewProject({...newProject, name: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Description</label>
              <textarea
                className="w-full px-4 py-2 border border-neutral-300 rounded-lg"
                rows={3}
                value={newProject.description}
                onChange={e => setNewProject({...newProject, description: e.target.value})}
              />
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium"
              >
                Save Project
              </button>
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                className="bg-neutral-100 text-neutral-700 px-4 py-2 rounded-lg text-sm font-medium"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map(project => {
          const projectTasks = tasks.filter(t => t.projectId === project.id);
          const progress = projectTasks.length === 0 ? 0 : 
            Math.round((projectTasks.filter(t => t.status === 'Done').length / projectTasks.length) * 100);

          return (
            <Link key={project.id} to={`/projects/${project.id}`} className="block">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-neutral-200 hover:border-blue-300 hover:shadow-md transition-all">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-blue-50 rounded-lg">
                    <Folder className="w-5 h-5 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-neutral-900">{project.name}</h3>
                </div>
                <p className="text-sm text-neutral-500 mb-4 line-clamp-2 min-h-[40px]">
                  {project.description}
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-neutral-500">
                    <span>Progress</span>
                    <span>{progress}%</span>
                  </div>
                  <div className="w-full bg-neutral-100 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${progress}%` }} />
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-neutral-100 flex justify-between text-xs text-neutral-500">
                  <span>{projectTasks.length} tasks</span>
                  <span>Created: {project.createdAt}</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
