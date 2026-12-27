'use client';
import { Suspense, useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import api from '@/lib/axios';
import { useAuth } from '@/context/AuthContext';
import PrivateRoute from '@/components/PrivateRoute';
import Navbar from '@/components/Navbar';
import toast from 'react-hot-toast';

function DonationDetailsContent() {
  const { id } = useParams();
  const { user } = useAuth();
  const [reqData, setReqData] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const loadData = () => api.get(`/donations/${id}`).then(({ data }) => setReqData(data));
  useEffect(() => { if (user && id) loadData(); }, [id, user]);

  const handleDonate = async (e) => {
    e.preventDefault();
    try {
      await api.patch(`/donations/${id}/donate`, { donorName: user.name, donorEmail: user.email });
      toast.success('Thank you! Status updated to Inprogress.');
      setModalOpen(false);
      loadData();
    } catch {
      toast.error('Failed to confirm donation');
    }
  };

  return (
    <PrivateRoute>
      <Navbar />
      <div className="max-w-3xl mx-auto my-12 px-4">
        {!reqData ? <p>Loading...</p> : (
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex justify-between items-center border-b pb-4">
              <h1 className="text-2xl font-bold text-slate-900">Recipient: {reqData.recipientName}</h1>
              <span className="bg-rose-600 text-white px-4 py-1 rounded-full font-bold">{reqData.bloodGroup}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-700">
              <p><strong>Hospital:</strong> {reqData.hospitalName}</p>
              <p><strong>Location:</strong> {reqData.recipientUpazila}, {reqData.recipientDistrict}</p>
              <p><strong>Full Address:</strong> {reqData.fullAddress}</p>
              <p><strong>Date & Time:</strong> {reqData.donationDate} at {reqData.donationTime}</p>
              <p><strong>Requester:</strong> {reqData.requesterName} ({reqData.requesterEmail})</p>
              <p><strong>Status:</strong> <span className="uppercase font-bold text-rose-600">{reqData.status}</span></p>
            </div>
            <p className="text-sm bg-slate-50 p-4 rounded-xl border"><strong>Message:</strong> {reqData.requestMessage}</p>

            {reqData.status === 'pending' && (
              <button onClick={() => setModalOpen(true)} className="w-full bg-rose-600 hover:bg-rose-700 text-white font-semibold py-3 rounded-xl">
                Donate Blood
              </button>
            )}
          </div>
        )}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <form onSubmit={handleDonate} className="bg-white p-6 rounded-2xl max-w-md w-full space-y-4">
            <h3 className="text-xl font-bold">Confirm Blood Donation</h3>
            <input readOnly value={user.name} className="w-full px-4 py-2 border rounded-lg bg-slate-100" />
            <input readOnly value={user.email} className="w-full px-4 py-2 border rounded-lg bg-slate-100" />
            <div className="flex gap-3">
              <button type="button" onClick={() => setModalOpen(false)} className="flex-1 border py-2 rounded-lg">Cancel</button>
              <button type="submit" className="flex-1 bg-rose-600 text-white py-2 rounded-lg font-semibold">Confirm</button>
            </div>
          </form>
        </div>
      )}
    </PrivateRoute>
  );
}

export default function DonationDetailsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-rose-600 font-semibold">Loading...</div>}>
      <DonationDetailsContent />
    </Suspense>
  );
}