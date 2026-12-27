import { Inter } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { Toaster } from 'react-hot-toast';
import ChatbotWidget from '@/components/ChatbotWidget';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'LifeFlow | Blood Donation Platform',
  description: 'Connect blood donors with patients in need seamlessly.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-slate-50 text-slate-900`}>
        <AuthProvider>
          <Toaster position="top-right" />
          {children}
          <ChatbotWidget />
        </AuthProvider>
      </body>
    </html>
  );
}