'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import api from '@/lib/axios';
import { useAuth } from '@/context/AuthContext';
import PrivateRoute from '@/components/PrivateRoute';
import toast from 'react-hot-toast';

export default function AllBloodRequestsPage() {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [status, setStatus] = useState('all');

  const load = () => api.get(`/donations/all?status=${status}`).then(({ data }) => setRequests(data.requests));
  useEffect(() => { if (user) load(); }, [status, user]);

  const updateStatus = async (id, newStatus) => {
    await api.patch(`/donations/${id}/status`, { status: newStatus });
    toast.success(`Status updated to ${newStatus}`);
    load();
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this request?')) return;
    await api.delete(`/donations/${id}`);
    toast.success('Deleted');
    load();
  };

  return (
    <PrivateRoute allowedRoles={['admin', 'volunteer']}>
      <div className="bg-white p-6 rounded-2xl border space-y-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">All Blood Donation Requests</h1>
          <select value={status} onChange={(e) => setStatus(e.target.value)} className="border px-3 py-2 rounded-lg text-sm">
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="inprogress">Inprogress</option>
            <option value="done">Done</option>
            <option value="canceled">Canceled</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-3">Recipient</th>
                <th className="p-3">Location</th>
                <th className="p-3">Date & Time</th>
                <th className="p-3">Blood</th>
                <th className="p-3">Status</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((r) => (
                <tr key={r._id} className="border-t">
                  <td className="p-3 font-medium">{r.recipientName}</td>
                  <td className="p-3">{r.recipientUpazila}, {r.recipientDistrict}</td>
                  <td className="p-3">{r.donationDate} • {r.donationTime}</td>
                  <td className="p-3 font-bold text-rose-600">{r.bloodGroup}</td>
                  <td className="p-3 uppercase text-xs font-bold">{r.status}</td>
                  <td className="p-3 flex flex-wrap gap-2">
                    {r.status === 'inprogress' && (
                      <>
                        <button onClick={() => updateStatus(r._id, 'done')} className="bg-emerald-600 text-white px-2 py-1 rounded text-xs">Done</button>
                        <button onClick={() => updateStatus(r._id, 'canceled')} className="bg-amber-600 text-white px-2 py-1 rounded text-xs">Cancel</button>
                      </>
                    )}
                    {/* Volunteer restricted to status update only; Admin gets View & Delete */}
                    {user?.role === 'admin' && (
                      <>
                        <Link href={`/donation-requests/${r._id}`} className="bg-blue-600 text-white px-2 py-1 rounded text-xs">View</Link>
                        <button onClick={() => handleDelete(r._id)} className="bg-rose-600 text-white px-2 py-1 rounded text-xs">Delete</button>
                      </>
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