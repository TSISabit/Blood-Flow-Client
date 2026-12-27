'use client';
import { useState, useRef } from 'react';
import api from '@/lib/axios';
import { bdLocations, bloodGroups } from '@/data/bdLocation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export default function SearchPage() {
  const [district, setDistrict] = useState('Dhaka');
  const [donors, setDonors] = useState([]);
  const [searched, setSearched] = useState(false);
  const resultRef = useRef();

  const handleSearch = async (e) => {
    e.preventDefault();
    const { bloodGroup, district: dist, upazila } = e.target;
    const { data } = await api.get('/users/search', {
      params: { bloodGroup: bloodGroup.value, district: dist.value, upazila: upazila.value },
    });
    setDonors(data);
    setSearched(true);
  };

  const downloadPDF = async () => {
    const canvas = await html2canvas(resultRef.current);
    const pdf = new jsPDF('p', 'mm', 'a4');
    pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 10, 10, 190, 0);
    pdf.save('blood-donors.pdf');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-1 max-w-6xl mx-auto px-4 py-12 w-full">
        <h1 className="text-3xl font-bold text-center mb-8">Search Blood Donors</h1>
        <form onSubmit={handleSearch} className="bg-white p-6 rounded-2xl border grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
          <select name="bloodGroup" className="px-4 py-2.5 border rounded-lg">
            <option value="">All Blood Groups</option>
            {bloodGroups.map((bg) => <option key={bg} value={bg}>{bg}</option>)}
          </select>
          <select name="district" value={district} onChange={(e) => setDistrict(e.target.value)} className="px-4 py-2.5 border rounded-lg">
            {Object.keys(bdLocations).map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
          <select name="upazila" className="px-4 py-2.5 border rounded-lg">
            <option value="">All Upazilas</option>
            {bdLocations[district].map((u) => <option key={u} value={u}>{u}</option>)}
          </select>
          <button type="submit" className="bg-rose-600 hover:bg-rose-700 text-white font-semibold rounded-lg py-2.5">Search</button>
        </form>

        {searched && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Found {donors.length} Donors</h2>
              {donors.length > 0 && (
                <button onClick={downloadPDF} className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm">Download PDF</button>
              )}
            </div>
            <div ref={resultRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 p-2">
              {donors.map((d) => (
                <div key={d._id} className="bg-white p-5 rounded-xl border flex items-center gap-4">
                  <img src={d.avatar || 'https://i.ibb.co/4pDNDk1/avatar.png'} alt={d.name} className="w-14 h-14 rounded-full object-cover" />
                  <div>
                    <h3 className="font-bold">{d.name} <span className="text-rose-600">({d.bloodGroup})</span></h3>
                    <p className="text-xs text-slate-500">{d.email}</p>
                    <p className="text-xs text-slate-600">{d.upazila}, {d.district}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}