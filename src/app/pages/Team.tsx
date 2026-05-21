import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import { Shield, User as UserIcon, Mail } from 'lucide-react';
import { Navigate } from 'react-router';

export function Team() {
  const { isAdmin } = useAuth();
  const { users } = useData();

  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Team Management</h1>
          <p className="text-sm text-neutral-500 mt-1">Manage team members and their roles</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-neutral-200">
        <ul className="divide-y divide-neutral-100">
          {users.map(u => (
            <li key={u.id} className="p-4 sm:p-6 flex items-center justify-between hover:bg-neutral-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-lg">
                  {u.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 flex items-center gap-2">
                    {u.name}
                    {u.role === 'Admin' && <Shield className="w-4 h-4 text-blue-600" title="Admin" />}
                  </h3>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-sm text-neutral-500 flex items-center gap-1">
                      <Mail className="w-3 h-3" />
                      {u.email}
                    </span>
                  </div>
                </div>
              </div>
              
              <div>
                <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                  u.role === 'Admin' ? 'bg-blue-100 text-blue-700' : 'bg-neutral-100 text-neutral-700'
                }`}>
                  {u.role}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
