'use client';
import { useEffect, useState } from 'react';
import api from '@/lib/axios';
import { useAuth } from '@/context/AuthContext';
import PrivateRoute from '@/components/PrivateRoute';
import Navbar from '@/components/Navbar';
import toast from 'react-hot-toast';

export default function FundingPage() {
  const { user } = useAuth();
  const [fundings, setFundings] = useState([]);
  const [amount, setAmount] = useState(500);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (user) api.get('/funding').then(({ data }) => setFundings(data));
  }, [user]);

  const handlePay = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/funding/init', { amount, name: user.name, email: user.email });
      if (data.url) window.location.href = data.url;
    } catch {
      toast.error('Payment initiation failed');
    }
  };

  return (
    <PrivateRoute>
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Organization Funding</h1>
          <button onClick={() => setShowModal(true)} className="bg-rose-600 hover:bg-rose-700 text-white px-5 py-2.5 rounded-lg font-semibold">
            + Give Fund
          </button>
        </div>

        <div className="bg-white rounded-xl border overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-100 text-slate-700">
              <tr>
                <th className="p-4">Donor Name</th>
                <th className="p-4">Amount (BDT)</th>
                <th className="p-4">Funding Date</th>
              </tr>
            </thead>
            <tbody>
              {fundings.map((f) => (
                <tr key={f._id} className="border-t">
                  <td className="p-4 font-medium">{f.name}</td>
                  <td className="p-4 font-bold text-emerald-600">৳ {f.amount}</td>
                  <td className="p-4 text-slate-500">{new Date(f.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <form onSubmit={handlePay} className="bg-white p-6 rounded-2xl max-w-sm w-full space-y-4">
            <h3 className="text-lg font-bold">Donate to LifeFlow</h3>
            <input type="number" min="10" required value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full px-4 py-2 border rounded-lg" placeholder="Amount in BDT" />
            <div className="flex gap-3">
              <button type="button" onClick={() => setShowModal(false)} className="flex-1 border py-2 rounded-lg">Cancel</button>
              <button type="submit" className="flex-1 bg-rose-600 text-white py-2 rounded-lg font-semibold">Pay via SSLCommerz</button>
            </div>
          </form>
        </div>
      )}
    </PrivateRoute>
  );
}