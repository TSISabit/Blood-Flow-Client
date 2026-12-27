'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import api from '@/lib/axios';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function DonationRequestsPage() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    api.get('/donations/public').then(({ data }) => setRequests(data));
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 py-12 w-full">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">Pending Blood Donation Requests</h1>
        {requests.length === 0 ? (
          <p className="text-slate-500">No pending requests right now.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {requests.map((req) => (
              <div key={req._id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="bg-rose-100 text-rose-700 font-bold px-3 py-1 rounded-full text-sm">{req.bloodGroup}</span>
                    <span className="text-xs text-slate-500">{req.donationDate} • {req.donationTime}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{req.recipientName}</h3>
                  <p className="text-sm text-slate-600 mt-1">{req.recipientUpazila}, {req.recipientDistrict}</p>
                </div>
                <Link href={`/donation-requests/${req._id}`} className="mt-5 block text-center bg-rose-600 hover:bg-rose-700 text-white py-2 rounded-lg text-sm font-semibold">
                  View Details
                </Link>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}