import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Trackly',
  description: 'Track your orders easily',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.className}>
      <body className="min-h-screen font-sans bg-gray-100 flex items-center justify-center sm:py-6 sm:px-4">
        {/* Mobile device wrapper */}
        <div className="w-full h-screen sm:h-[850px] sm:max-h-screen sm:max-w-[400px] bg-white sm:rounded-[40px] sm:shadow-2xl overflow-hidden relative flex flex-col sm:border-[8px] border-gray-900 mx-auto">
          {children}
        </div>
      </body>
    </html>
  );
}
