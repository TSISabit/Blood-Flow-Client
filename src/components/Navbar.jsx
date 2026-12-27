'use client';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useState } from 'react';
import { Droplet, Menu, X } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [dropdown, setDropdown] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-2xl font-bold text-rose-600">
          <Droplet className="fill-rose-600" size={26} />
          <span>LifeFlow</span>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-700">
          <Link href="/donation-requests" className="hover:text-rose-600 transition">Donation Requests</Link>
          <Link href="/search" className="hover:text-rose-600 transition">Search Donors</Link>
          {user ? (
            <>
              <Link href="/funding" className="hover:text-rose-600 transition">Funding</Link>
              <div className="relative">
                <button onClick={() => setDropdown(!dropdown)} className="flex items-center gap-2 focus:outline-none">
                  <img
                    src={user.avatar || 'https://i.ibb.co/4pDNDk1/avatar.png'}
                    alt={user.name}
                    className="w-9 h-9 rounded-full object-cover border-2 border-rose-500"
                  />
                </button>
                {dropdown && (
                  <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-lg py-2 z-50">
                    <div className="px-4 py-2 border-b text-xs text-slate-500 truncate">{user.name}</div>
                    <Link href="/dashboard" onClick={() => setDropdown(false)} className="block px-4 py-2 text-sm hover:bg-slate-50">
                      Dashboard
                    </Link>
                    <button
                      onClick={() => { logout(); setDropdown(false); }}
                      className="w-full text-left px-4 py-2 text-sm text-rose-600 hover:bg-rose-50"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <Link href="/login" className="bg-rose-600 hover:bg-rose-700 text-white px-5 py-2 rounded-lg transition">
              Login
            </Link>
          )}
        </nav>

        {/* Mobile Toggle */}
        <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden text-slate-700">
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b px-4 py-4 space-y-3 text-sm font-medium">
          <Link href="/donation-requests" onClick={() => setMobileOpen(false)} className="block">Donation Requests</Link>
          <Link href="/search" onClick={() => setMobileOpen(false)} className="block">Search Donors</Link>
          {user ? (
            <>
              <Link href="/funding" onClick={() => setMobileOpen(false)} className="block">Funding</Link>
              <Link href="/dashboard" onClick={() => setMobileOpen(false)} className="block">Dashboard</Link>
              <button onClick={() => { logout(); setMobileOpen(false); }} className="block text-rose-600">Logout</button>
            </>
          ) : (
            <Link href="/login" onClick={() => setMobileOpen(false)} className="block text-rose-600 font-semibold">Login</Link>
          )}
        </div>
      )}
    </header>
  );
}