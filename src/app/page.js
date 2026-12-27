'use client';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { HeartPulse, ShieldCheck, Clock, PhoneCall } from 'lucide-react';
import toast from 'react-hot-toast';

export default function HomePage() {
  const handleContact = (e) => {
    e.preventDefault();
    toast.success('Message sent! Our medical team will contact you shortly.');
    e.target.reset();
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Banner */}
      <section className="bg-gradient-to-br from-rose-50 via-white to-slate-100 py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <span className="inline-block bg-rose-100 text-rose-700 text-xs font-semibold px-3 py-1 rounded-full mb-4">
            24/7 Emergency Blood Network
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
            One Drop of Blood Can <span className="text-rose-600">Save a Life</span>
          </h1>
          <p className="max-w-2xl mx-auto text-slate-600 text-lg mb-8">
            Join thousands of verified blood donors across Bangladesh. Find matching blood groups in seconds or register to become a lifesaver today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/register" className="bg-rose-600 hover:bg-rose-700 text-white font-semibold px-7 py-3.5 rounded-xl shadow-md transition">
              Join as a Donor
            </Link>
            <Link href="/search" className="bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 font-semibold px-7 py-3.5 rounded-xl transition">
              Search Donors
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-16 max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">Why Choose LifeFlow?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
            <HeartPulse className="text-rose-600 mb-4" size={36} />
            <h3 className="text-xl font-bold mb-2">Verified Donors</h3>
            <p className="text-slate-600 text-sm">Every donor profile is organized by blood group, district, and upazila for rapid emergency matching.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
            <Clock className="text-rose-600 mb-4" size={36} />
            <h3 className="text-xl font-bold mb-2">Real-Time Requests</h3>
            <p className="text-slate-600 text-sm">Post urgent hospital blood requests and track live donation status from pending to completed.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
            <ShieldCheck className="text-rose-600 mb-4" size={36} />
            <h3 className="text-xl font-bold mb-2">Safe & Transparent</h3>
            <p className="text-slate-600 text-sm">Role-based management by dedicated admins and volunteers ensures secure and reliable coordination.</p>
          </div>
        </div>
      </section>

      {/* Contact Us Section */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Contact Us</h2>
            <p className="text-slate-600 mb-6">Need urgent blood assistance or have questions about organizing a donation camp? Reach out anytime.</p>
            <div className="flex items-center gap-3 text-rose-600 font-bold text-lg">
              <PhoneCall size={22} /> +880 1700-123456 (24/7 Hotline)
            </div>
          </div>
          <form onSubmit={handleContact} className="space-y-4 bg-slate-50 p-6 rounded-2xl border border-slate-200">
            <input required type="text" placeholder="Your Name" className="w-full px-4 py-2.5 border rounded-lg bg-white" />
            <input required type="email" placeholder="Your Email" className="w-full px-4 py-2.5 border rounded-lg bg-white" />
            <textarea required rows="3" placeholder="How can we help?" className="w-full px-4 py-2.5 border rounded-lg bg-white" />
            <button type="submit" className="w-full bg-rose-600 hover:bg-rose-700 text-white font-semibold py-2.5 rounded-lg transition">
              Send Message
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
}