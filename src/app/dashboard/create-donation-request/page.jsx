'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/axios';
import { useAuth } from '@/context/AuthContext';
import { bdLocations, bloodGroups } from '@/data/bdLocation';
import toast from 'react-hot-toast';

export default function CreateDonationRequest() {
  const { user } = useAuth();
  const router = useRouter();
  const [district, setDistrict] = useState('Dhaka');

  if (user?.status === 'blocked') {
    return <div className="bg-rose-50 text-rose-700 p-6 rounded-xl border border-rose-200 font-semibold">Your account is blocked. You cannot create donation requests.</div>;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const f = e.target;
    try {
      await api.post('/donations', {
        recipientName: f.recipientName.value,
        recipientDistrict: f.recipientDistrict.value,
        recipientUpazila: f.recipientUpazila.value,
        hospitalName: f.hospitalName.value,
        fullAddress: f.fullAddress.value,
        bloodGroup: f.bloodGroup.value,
        donationDate: f.donationDate.value,
        donationTime: f.donationTime.value,
        requestMessage: f.requestMessage.value,
      });
      toast.success('Donation request created!');
      router.push('/dashboard/my-donation-requests');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create request');
    }
  };

  return (
    <div className="max-w-2xl bg-white p-8 rounded-2xl border">
      <h1 className="text-2xl font-bold mb-6">Create Blood Donation Request</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <input readOnly value={user?.name || ''} className="px-4 py-2.5 border rounded-lg bg-slate-100" />
          <input readOnly value={user?.email || ''} className="px-4 py-2.5 border rounded-lg bg-slate-100" />
        </div>
        <input required name="recipientName" placeholder="Recipient Name" className="w-full px-4 py-2.5 border rounded-lg" />
        <div className="grid grid-cols-2 gap-4">
          <select name="recipientDistrict" value={district} onChange={(e) => setDistrict(e.target.value)} className="px-4 py-2.5 border rounded-lg">
            {Object.keys(bdLocations).map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
          <select name="recipientUpazila" className="px-4 py-2.5 border rounded-lg">
            {bdLocations[district].map((u) => <option key={u} value={u}>{u}</option>)}
          </select>
        </div>
        <input required name="hospitalName" placeholder="Hospital Name (e.g., Dhaka Medical College)" className="w-full px-4 py-2.5 border rounded-lg" />
        <input required name="fullAddress" placeholder="Full Address Line" className="w-full px-4 py-2.5 border rounded-lg" />
        <div className="grid grid-cols-3 gap-4">
          <select required name="bloodGroup" className="px-4 py-2.5 border rounded-lg">
            {bloodGroups.map((bg) => <option key={bg} value={bg}>{bg}</option>)}
          </select>
          <input required type="date" name="donationDate" className="px-4 py-2.5 border rounded-lg" />
          <input required type="time" name="donationTime" className="px-4 py-2.5 border rounded-lg" />
        </div>
        <textarea required name="requestMessage" rows="3" placeholder="Why do you need blood?" className="w-full px-4 py-2.5 border rounded-lg" />
        <button type="submit" className="w-full bg-rose-600 hover:bg-rose-700 text-white py-3 rounded-lg font-semibold">Request Blood</button>
      </form>
    </div>
  );
}