'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import api from '@/lib/axios';
import { useAuth } from '@/context/AuthContext';
import { bdLocations, bloodGroups } from '@/data/bdLocation';
import Navbar from '@/components/Navbar';
import toast from 'react-hot-toast';

export default function RegisterPage() {
  const { setUser } = useAuth();
  const router = useRouter();
  const [district, setDistrict] = useState('Dhaka');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const password = form.password.value;
    const confirmPassword = form.confirm_password.value;

    if (password !== confirmPassword) {
      return toast.error('Passwords do not match!');
    }

    setLoading(true);
    try {
      let avatarUrl = 'https://i.ibb.co/4pDNDk1/avatar.png';
      const imageFile = form.avatar.files[0];
      if (imageFile) {
        const formData = new FormData();
        formData.append('image', imageFile);
        const imgRes = await axios.post(
          `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`,
          formData
        );
        avatarUrl = imgRes.data.data.display_url;
      }

      const payload = {
        name: form.name.value,
        email: form.email.value,
        avatar: avatarUrl,
        bloodGroup: form.bloodGroup.value,
        district: form.district.value,
        upazila: form.upazila.value,
        password,
      };

      const { data } = await api.post('/auth/register', payload);
      localStorage.setItem('blood_token', data.token);
      setUser(data.user);
      toast.success('Registration successful!');
      router.push('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="max-w-lg mx-auto my-12 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
        <h2 className="text-2xl font-bold text-center text-slate-900 mb-6">Join as a Blood Donor</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input required name="name" placeholder="Full Name" className="w-full px-4 py-2.5 border rounded-lg" />
          <input required name="email" type="email" placeholder="Email Address" className="w-full px-4 py-2.5 border rounded-lg" />
          <div>
            <label className="text-xs text-slate-500 block mb-1">Profile Avatar (ImgBB)</label>
            <input name="avatar" type="file" accept="image/*" className="w-full text-sm border rounded-lg p-2" />
          </div>
          <select required name="bloodGroup" className="w-full px-4 py-2.5 border rounded-lg bg-white">
            <option value="">Select Blood Group</option>
            {bloodGroups.map((bg) => <option key={bg} value={bg}>{bg}</option>)}
          </select>
          <div className="grid grid-cols-2 gap-4">
            <select name="district" value={district} onChange={(e) => setDistrict(e.target.value)} className="w-full px-4 py-2.5 border rounded-lg bg-white">
              {Object.keys(bdLocations).map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
            <select name="upazila" className="w-full px-4 py-2.5 border rounded-lg bg-white">
              {bdLocations[district].map((u) => <option key={u} value={u}>{u}</option>)}
            </select>
          </div>
          <input required name="password" type="password" placeholder="Password" className="w-full px-4 py-2.5 border rounded-lg" />
          <input required name="confirm_password" type="password" placeholder="Confirm Password" className="w-full px-4 py-2.5 border rounded-lg" />
          <button disabled={loading} type="submit" className="w-full bg-rose-600 hover:bg-rose-700 text-white font-semibold py-3 rounded-lg transition">
            {loading ? 'Creating Account...' : 'Register'}
          </button>
        </form>
        <p className="text-center text-sm text-slate-600 mt-4">
          Already have an account? <Link href="/login" className="text-rose-600 font-semibold">Login</Link>
        </p>
      </div>
    </div>
  );
}