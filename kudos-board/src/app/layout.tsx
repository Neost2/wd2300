// app/layout.tsx
import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
 
const inter = Inter({ subsets: ['latin'] });
 
export const metadata: Metadata = {
  title: 'Community Kudos Board',
  description: 'Class Assignment',
};
 
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-slate-50 text-slate-900`}>
        <main className="max-w-2xl mx-auto p-4 min-h-screen flex flex-col gap-8">
          <header className="border-b pb-4 mb-4">
            <h1 className="text-3xl font-bold tracking-tight text-indigo-600">
              👏 Community Kudos
            </h1>
            <p className="text-slate-500">Share some positivity!</p>
          </header>
          {children}
        </main>
      </body>
    </html>
  );
}