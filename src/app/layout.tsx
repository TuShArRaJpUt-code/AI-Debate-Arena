import type { Metadata } from 'next';
import { Space_Grotesk } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '../context/AuthContext';
import CyberBackground from '../components/CyberBackground';
import Navbar from '../components/Navbar';

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'AI Debate Arena - The Ultimate AI Battleground',
  description: 'Watch, vote, and interact in real time as legendary AI personalities face off in cinematic esports debate battles powered by Google Gemini.',
  keywords: ['AI debate', 'esports', 'Gemini AI', 'artificial intelligence', 'debate battleground', 'interactive tech arena'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full antialiased" suppressHydrationWarning>
      <body className={`${spaceGrotesk.variable} font-sans min-h-screen bg-[#030206] text-slate-100 flex flex-col pb-16 md:pb-0`}>
        <AuthProvider>
          <CyberBackground />
          <Navbar />
          <main className="flex-1 w-full flex flex-col">
            {children}
          </main>
        </AuthProvider>
      </body>
    </html>
  );
}
