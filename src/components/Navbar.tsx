'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '../context/AuthContext';
import { Swords, Trophy, Eye, LogOut, ShieldAlert } from 'lucide-react';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const { user, loginWithGoogle, logout, isMock } = useAuth();
  const pathname = usePathname();

  const navLinks = [
    { href: '/setup', label: 'Start Arena', icon: Swords },
    { href: '/spectate', label: 'Spectate', icon: Eye },
    { href: '/leaderboard', label: 'Leaderboard', icon: Trophy },
  ];

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-white/10 backdrop-blur-md px-4 sm:px-8 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-xl sm:text-2xl font-black tracking-wider uppercase bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-pink bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300">
            AI DEBATE <span className="text-white glow-text-cyan">ARENA</span>
          </span>
          <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-bold tracking-widest bg-cyan-500/10 text-cyber-blue border border-cyber-blue/30 rounded uppercase">
            BETA
          </span>
        </Link>

        {/* Navigation links */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-2 text-sm font-medium tracking-wide uppercase transition-all duration-200 hover:text-cyber-blue ${
                  isActive 
                    ? 'text-cyber-blue glow-text-cyan border-b border-cyber-blue/50 pb-0.5' 
                    : 'text-gray-400'
                }`}
              >
                <Icon size={16} />
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* User / Authentication Actions */}
        <div className="flex items-center gap-3">
          {isMock && (
            <span className="hidden lg:flex items-center gap-1.5 px-2 py-1 text-[10px] bg-amber-500/10 text-amber-400 border border-amber-500/30 rounded font-semibold">
              <ShieldAlert size={12} />
              Offline Mode
            </span>
          )}

          {user ? (
            <div className="flex items-center gap-3 pl-3 border-l border-white/10">
              <div className="flex flex-col items-end hidden sm:flex">
                <span className="text-xs font-semibold text-gray-200">{user.displayName}</span>
                <span className="text-[10px] text-gray-500">{user.email || 'Guest Profile'}</span>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={user.photoURL}
                alt={user.displayName}
                className="w-8 h-8 rounded-full border border-cyber-purple/50 bg-gray-900"
              />
              <button
                onClick={logout}
                className="p-1.5 text-gray-400 hover:text-cyber-pink hover:bg-white/5 rounded-lg transition-all duration-200"
                title="Log Out"
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/auth"
                className="relative inline-flex items-center justify-center p-0.5 overflow-hidden text-xs font-bold text-gray-200 rounded-lg group bg-gradient-to-br from-cyber-blue via-cyber-purple to-cyber-pink hover:text-white dark:text-white focus:ring-2 focus:outline-none focus:ring-cyber-blue/80"
              >
                <span className="relative px-3 py-1.5 transition-all ease-in duration-75 bg-[#0a0a0a] rounded-md group-hover:bg-opacity-0">
                  LOGIN ARENA
                </span>
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Mobile navigation bottom bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#07060a]/90 backdrop-blur-lg border-t border-white/10 py-2.5 px-6 flex justify-around items-center">
        {navLinks.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex flex-col items-center gap-1 text-[10px] font-medium tracking-widest uppercase transition-colors duration-200 ${
                isActive ? 'text-cyber-blue glow-text-cyan' : 'text-gray-500'
              }`}
            >
              <Icon size={18} />
              {link.label}
            </Link>
          );
        })}
      </div>
    </header>
  );
}
