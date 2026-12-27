import Link from "next/link";
import { Droplet, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-slate-800">
        <div>
          <Link
            href="/"
            className="flex items-center gap-2 text-2xl font-bold text-rose-500 mb-3"
          >
            <Droplet className="fill-rose-500" size={24} />
            <span>LifeFlow</span>
          </Link>
          <p className="text-sm text-slate-400 leading-relaxed">
            A trusted clinical blood donation network connecting verified donors
            with patients in emergencies across Bangladesh.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/donation-requests" className="hover:text-rose-400">
                Blood Donation Requests
              </Link>
            </li>
            <li>
              <Link href="/search" className="hover:text-rose-400">
                Search Donors
              </Link>
            </li>
            <li>
              <Link href="/register" className="hover:text-rose-400">
                Join as a Donor
              </Link>
            </li>
            <li>
              <Link href="/funding" className="hover:text-rose-400">
                Support / Funding
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Emergency Contact</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li className="flex items-center gap-2">
              <Phone size={15} className="text-rose-500" /> +880 1700-123456
            </li>
            <li className="flex items-center gap-2">
              <Mail size={15} className="text-rose-500" /> support@lifeflow.org
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={15} className="text-rose-500" /> Mirpur, Dhaka,
              Bangladesh
            </li>
          </ul>
          <div className="flex items-center gap-4 mt-4">
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              aria-label="X"
              className="hover:text-white"
            >
              {/* New X Logo */}
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
      <p className="text-center text-xs text-slate-500 mt-6">
        © 2026 LifeFlow Blood Bank. All rights reserved.
      </p>
    </footer>
  );
}
