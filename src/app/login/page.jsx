'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import api from '@/lib/axios';
import { useAuth } from '@/context/AuthContext';
import Navbar from '@/components/Navbar';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const { setUser } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', {
        email: e.target.email.value,
        password: e.target.password.value,
      });
      localStorage.setItem('blood_token', data.token);
      setUser(data.user);
      toast.success('Logged in successfully!');
      router.push('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="max-w-md mx-auto my-16 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
        <h2 className="text-2xl font-bold text-center text-slate-900 mb-6">Welcome Back</h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <input required name="email" type="email" placeholder="Email Address" className="w-full px-4 py-2.5 border rounded-lg" />
          <input required name="password" type="password" placeholder="Password" className="w-full px-4 py-2.5 border rounded-lg" />
          <button disabled={loading} type="submit" className="w-full bg-rose-600 hover:bg-rose-700 text-white font-semibold py-3 rounded-lg transition">
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <p className="text-center text-sm text-slate-600 mt-4">
          Don&apos;t have an account? <Link href="/register" className="text-rose-600 font-semibold">Register</Link>
        </p>
      </div>
    </div>
  );
}