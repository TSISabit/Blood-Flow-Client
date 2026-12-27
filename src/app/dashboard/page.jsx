'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import api from '@/lib/axios';
import { useAuth } from '@/context/AuthContext';
import { Users, DollarSign, Droplet } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function DashboardHome() {
  const { user } = useAuth();
  const [recent, setRecent] = useState([]);
  const [stats, setStats] = useState({ totalUsers: 0, totalFunding: 0, totalRequests: 0 });

  useEffect(() => {
    if (!user) return;
    if (user.role === 'donor') {
      api.get('/donations/my-requests?limit=3').then(({ data }) => setRecent(data.requests));
    } else {
      api.get('/donations/stats').then(({ data }) => setStats(data));
    }
  }, [user]);

  const chartData = [
    { name: 'Daily', requests: Math.max(1, Math.round(stats.totalRequests / 7)) },
    { name: 'Weekly', requests: Math.max(2, Math.round(stats.totalRequests / 2)) },
    { name: 'Monthly', requests: stats.totalRequests },
  ];

  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-2xl border">
        <h1 className="text-2xl font-bold text-slate-900">Welcome back, {user?.name}! 👋</h1>
        <p className="text-sm text-slate-500 capitalize">Role: {user?.role}</p>
      </div>

      {user?.role === 'donor' ? (
        recent.length > 0 && (
          <div className="bg-white p-6 rounded-2xl border">
            <h2 className="text-lg font-bold mb-4">Your Recent Donation Requests</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-100">
                  <tr>
                    <th className="p-3">Recipient</th>
                    <th className="p-3">Location</th>
                    <th className="p-3">Date & Time</th>
                    <th className="p-3">Blood</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {recent.map((r) => (
                    <tr key={r._id} className="border-t">
                      <td className="p-3 font-medium">{r.recipientName}</td>
                      <td className="p-3">{r.recipientUpazila}, {r.recipientDistrict}</td>
                      <td className="p-3">{r.donationDate} • {r.donationTime}</td>
                      <td className="p-3 font-bold text-rose-600">{r.bloodGroup}</td>
                      <td className="p-3 uppercase text-xs font-bold">{r.status}</td>
                      <td className="p-3"><Link href={`/donation-requests/${r._id}`} className="text-blue-600 underline">View</Link></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Link href="/dashboard/my-donation-requests" className="inline-block mt-4 bg-rose-600 text-white px-5 py-2 rounded-lg text-sm font-semibold">
              View My All Requests
            </Link>
          </div>
        )
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border flex items-center gap-4">
              <Users className="text-rose-600" size={36} />
              <div><p className="text-sm text-slate-500">Total Donors</p><h3 className="text-2xl font-bold">{stats.totalUsers}</h3></div>
            </div>
            <div className="bg-white p-6 rounded-2xl border flex items-center gap-4">
              <DollarSign className="text-emerald-600" size={36} />
              <div><p className="text-sm text-slate-500">Total Funding</p><h3 className="text-2xl font-bold">৳ {stats.totalFunding}</h3></div>
            </div>
            <div className="bg-white p-6 rounded-2xl border flex items-center gap-4">
              <Droplet className="text-blue-600" size={36} />
              <div><p className="text-sm text-slate-500">Total Requests</p><h3 className="text-2xl font-bold">{stats.totalRequests}</h3></div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border h-72">
            <h3 className="font-bold mb-4">Donation Requests Overview</h3>
            <ResponsiveContainer width="100%" height="85%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="requests" fill="#E11D48" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </div>
  );
}