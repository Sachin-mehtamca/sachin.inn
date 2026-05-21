import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import { CheckCircle2, Clock, AlertCircle, ListTodo } from 'lucide-react';
import { Link } from 'react-router';

export function Dashboard() {
  const { user } = useAuth();
  const { tasks, projects } = useData();

  // Calculate stats
  const userTasks = user?.role === 'Admin' ? tasks : tasks.filter(t => t.assigneeId === user?.id);
  
  const totalTasks = userTasks.length;
  const doneTasks = userTasks.filter(t => t.status === 'Done').length;
  const inProgressTasks = userTasks.filter(t => t.status === 'In Progress').length;
  
  const today = new Date().toISOString().split('T')[0];
  const overdueTasks = userTasks.filter(t => t.status !== 'Done' && t.dueDate < today);

  const stats = [
    { label: 'Total Tasks', value: totalTasks, icon: ListTodo, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'In Progress', value: inProgressTasks, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-100' },
    { label: 'Completed', value: doneTasks, icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-100' },
    { label: 'Overdue', value: overdueTasks.length, icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-100' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-neutral-900">Welcome back, {user?.name}</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-neutral-100">
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-lg ${stat.bg}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-sm font-medium text-neutral-500">{stat.label}</p>
                <p className="text-2xl font-bold text-neutral-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Tasks */}
        <div className="bg-white rounded-xl shadow-sm border border-neutral-100 p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-neutral-900">Recent Tasks</h2>
            <Link to="/tasks" className="text-sm text-blue-600 hover:underline">View All</Link>
          </div>
          <div className="space-y-4">
            {userTasks.slice(0, 5).map(task => {
              const project = projects.find(p => p.id === task.projectId);
              return (
                <div key={task.id} className="flex items-center justify-between p-3 bg-neutral-50 rounded-lg">
                  <div>
                    <h3 className="font-medium text-neutral-900">{task.title}</h3>
                    <p className="text-xs text-neutral-500">{project?.name} • Due: {task.dueDate}</p>
                  </div>
                  <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${
                    task.status === 'Done' ? 'bg-green-100 text-green-700' :
                    task.status === 'In Progress' ? 'bg-amber-100 text-amber-700' :
                    'bg-neutral-200 text-neutral-700'
                  }`}>
                    {task.status}
                  </span>
                </div>
              )
            })}
            {userTasks.length === 0 && (
              <p className="text-neutral-500 text-sm text-center py-4">No tasks found.</p>
            )}
          </div>
        </div>

        {/* Overdue Tasks Alert */}
        <div className="bg-white rounded-xl shadow-sm border border-neutral-100 p-6">
          <h2 className="text-lg font-semibold text-neutral-900 mb-4 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-red-500" />
            Needs Attention
          </h2>
          <div className="space-y-4">
            {overdueTasks.map(task => {
              const project = projects.find(p => p.id === task.projectId);
              return (
                <div key={task.id} className="flex items-center justify-between p-3 border border-red-100 bg-red-50 rounded-lg">
                  <div>
                    <h3 className="font-medium text-red-900">{task.title}</h3>
                    <p className="text-xs text-red-600">{project?.name} • Overdue since: {task.dueDate}</p>
                  </div>
                </div>
              )
            })}
            {overdueTasks.length === 0 && (
              <p className="text-neutral-500 text-sm text-center py-4">You're all caught up! No overdue tasks.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
