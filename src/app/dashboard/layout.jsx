'use client';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import PrivateRoute from '@/components/PrivateRoute';
import { Home, User, Droplet, PlusCircle, Users, Menu, X, LogOut } from 'lucide-react';
import { useState } from 'react';

export default function DashboardLayout({ children }) {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <PrivateRoute>
      <div className="min-h-screen flex bg-slate-50">
        {/* Mobile Toggle */}
        <button onClick={() => setOpen(!open)} className="lg:hidden fixed top-4 left-4 z-50 bg-rose-600 text-white p-2 rounded-lg">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Sidebar */}
        <aside className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-slate-900 text-white flex flex-col justify-between p-5 transition-transform ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
          <div>
            <Link href="/" className="text-xl font-bold text-rose-500 block mb-8">🩸 LifeFlow</Link>
            <nav className="space-y-2 text-sm">
              <Link href="/dashboard" className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-800"><Home size={18} /> Dashboard Home</Link>
              <Link href="/dashboard/profile" className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-800"><User size={18} /> My Profile</Link>

              {user?.role === 'donor' && (
                <>
                  <Link href="/dashboard/my-donation-requests" className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-800"><Droplet size={18} /> My Requests</Link>
                  <Link href="/dashboard/create-donation-request" className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-800"><PlusCircle size={18} /> Create Request</Link>
                </>
              )}

              {user?.role === 'admin' && (
                <>
                  <Link href="/dashboard/all-users" className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-800"><Users size={18} /> All Users</Link>
                  <Link href="/dashboard/all-blood-donation-request" className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-800"><Droplet size={18} /> All Donation Requests</Link>
                </>
              )}

              {user?.role === 'volunteer' && (
                <Link href="/dashboard/all-blood-donation-request" className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-800"><Droplet size={18} /> All Donation Requests</Link>
              )}
            </nav>
          </div>
          <button onClick={logout} className="flex items-center gap-3 p-2.5 text-rose-400 hover:bg-slate-800 rounded-lg text-sm">
            <LogOut size={18} /> Logout
          </button>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-10 w-full overflow-x-auto">{children}</main>
      </div>
    </PrivateRoute>
  );
}