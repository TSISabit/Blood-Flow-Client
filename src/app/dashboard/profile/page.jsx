'use client';
import { useState } from 'react';
import api from '@/lib/axios';
import { useAuth } from '@/context/AuthContext';
import { bdLocations, bloodGroups } from '@/data/bdLocation';
import toast from 'react-hot-toast';

export default function ProfilePage() {
  const { user, setUser } = useAuth();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || '',
    avatar: user?.avatar || '',
    bloodGroup: user?.bloodGroup || 'A+',
    district: user?.district || 'Dhaka',
    upazila: user?.upazila || 'Dhanmondi',
  });

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.patch('/users/profile', form);
      setUser(data);
      setEditing(false);
      toast.success('Profile updated!');
    } catch {
      toast.error('Update failed');
    }
  };

  return (
    <div className="max-w-2xl bg-white p-8 rounded-2xl border">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">My Profile</h1>
        {!editing && (
          <button onClick={() => setEditing(true)} className="bg-rose-600 text-white px-4 py-2 rounded-lg text-sm font-semibold">Edit Profile</button>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-4">
        <img src={form.avatar || 'https://i.ibb.co/4pDNDk1/avatar.png'} alt="Avatar" className="w-20 h-20 rounded-full object-cover border" />
        <input disabled value={user?.email || ''} className="w-full px-4 py-2.5 border rounded-lg bg-slate-100 text-slate-500" />
        <input disabled={!editing} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-2.5 border rounded-lg disabled:bg-slate-50" />
        <select disabled={!editing} value={form.bloodGroup} onChange={(e) => setForm({ ...form, bloodGroup: e.target.value })} className="w-full px-4 py-2.5 border rounded-lg disabled:bg-slate-50">
          {bloodGroups.map((bg) => <option key={bg} value={bg}>{bg}</option>)}
        </select>
        <div className="grid grid-cols-2 gap-4">
          <select disabled={!editing} value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value, upazila: bdLocations[e.target.value][0] })} className="w-full px-4 py-2.5 border rounded-lg disabled:bg-slate-50">
            {Object.keys(bdLocations).map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
          <select disabled={!editing} value={form.upazila} onChange={(e) => setForm({ ...form, upazila: e.target.value })} className="w-full px-4 py-2.5 border rounded-lg disabled:bg-slate-50">
            {(bdLocations[form.district] || []).map((u) => <option key={u} value={u}>{u}</option>)}
          </select>
        </div>
        {editing && (
          <button type="submit" className="w-full bg-emerald-600 text-white py-2.5 rounded-lg font-semibold">Save Changes</button>
        )}
      </form>
    </div>
  );
}