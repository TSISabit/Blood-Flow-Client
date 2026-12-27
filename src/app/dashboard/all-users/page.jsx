'use client';
import { useEffect, useState } from 'react';
import api from '@/lib/axios';
import PrivateRoute from '@/components/PrivateRoute';
import toast from 'react-hot-toast';

export default function AllUsersPage() {
  const [users, setUsers] = useState([]);
  const [status, setStatus] = useState('all');

  const load = () => api.get(`/users?status=${status}`).then(({ data }) => setUsers(data.users));
  useEffect(() => { load(); }, [status]);

  const updateUser = async (id, payload) => {
    await api.patch(`/users/${id}`, payload);
    toast.success('User updated');
    load();
  };

  return (
    <PrivateRoute allowedRoles={['admin']}>
      <div className="bg-white p-6 rounded-2xl border space-y-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">All Users</h1>
          <select value={status} onChange={(e) => setStatus(e.target.value)} className="border px-3 py-2 rounded-lg text-sm">
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="blocked">Blocked</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-3">User</th>
                <th className="p-3">Email</th>
                <th className="p-3">Role</th>
                <th className="p-3">Status</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} className="border-t">
                  <td className="p-3 flex items-center gap-2">
                    <img src={u.avatar || 'https://i.ibb.co/4pDNDk1/avatar.png'} alt="" className="w-8 h-8 rounded-full object-cover" />
                    <span className="font-medium">{u.name}</span>
                  </td>
                  <td className="p-3">{u.email}</td>
                  <td className="p-3 uppercase text-xs font-bold">{u.role}</td>
                  <td className="p-3 uppercase text-xs font-bold">{u.status}</td>
                  <td className="p-3 flex flex-wrap gap-2">
                    {u.status === 'active' ? (
                      <button onClick={() => updateUser(u._id, { status: 'blocked' })} className="bg-rose-600 text-white px-2.5 py-1 rounded text-xs">Block</button>
                    ) : (
                      <button onClick={() => updateUser(u._id, { status: 'active' })} className="bg-emerald-600 text-white px-2.5 py-1 rounded text-xs">Unblock</button>
                    )}
                    {u.role === 'donor' && (
                      <button onClick={() => updateUser(u._id, { role: 'volunteer' })} className="bg-blue-600 text-white px-2.5 py-1 rounded text-xs">Make Volunteer</button>
                    )}
                    {u.role !== 'admin' && (
                      <button onClick={() => updateUser(u._id, { role: 'admin' })} className="bg-slate-800 text-white px-2.5 py-1 rounded text-xs">Make Admin</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </PrivateRoute>
  );
}