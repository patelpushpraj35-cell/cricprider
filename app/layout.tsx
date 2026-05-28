import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import { CodeIcon, BriefcaseIcon } from 'lucide-react';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: "IPL Crunch '26 - Analytics Dashboard",
  description: '19 seasons | 1,218 matches | 289,673 balls analyzed',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-slate-900 text-white min-h-screen flex flex-col`}>
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <footer className="border-t border-slate-800 py-6 mt-12 bg-slate-900/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-slate-400 text-sm">
              Developed by <a href="https://www.linkedin.com/in/pushpraj-patel-16a2843b4/" target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:text-orange-400 font-semibold transition-colors">Pushpraj Patel</a>
            </p>
            <div className="flex items-center space-x-6">
              <a href="https://github.com/patelpushpraj35-cell/cricprider" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors flex items-center space-x-2">
                <CodeIcon className="w-5 h-5" />
                <span className="text-sm font-medium">GitHub</span>
              </a>
              <a href="https://www.linkedin.com/in/pushpraj-patel-16a2843b4/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-500 transition-colors flex items-center space-x-2">
                <BriefcaseIcon className="w-5 h-5" />
                <span className="text-sm font-medium">LinkedIn</span>
              </a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
