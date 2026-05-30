'use client';

import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from 'next/navigation';
import { ShieldCheck, User, Globe, LogIn } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AuthPage() {
  const { user, loginWithGoogle, loginAsGuest } = useAuth();
  const [guestName, setGuestName] = useState('');
  const router = useRouter();

  // Redirect if logged in already
  React.useEffect(() => {
    if (user) {
      router.push('/setup');
    }
  }, [user, router]);

  const handleGoogleLogin = async () => {
    try {
      await loginWithGoogle();
      router.push('/setup');
    } catch (err) {
      console.error(err);
    }
  };

  const handleGuestLogin = (e: React.FormEvent) => {
    e.preventDefault();
    loginAsGuest(guestName.trim() || undefined);
    router.push('/setup');
  };

  return (
    <div className="flex-1 flex items-center justify-center px-4 py-16">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md glass-panel border border-white/10 rounded-3xl p-6 sm:p-8 relative shadow-2xl overflow-hidden"
      >
        {/* Glow decoration */}
        <div className="absolute -top-12 -left-12 w-32 h-32 bg-cyber-blue rounded-full blur-[80px] opacity-15" />
        <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-cyber-pink rounded-full blur-[80px] opacity-15" />

        <div className="flex flex-col items-center text-center mb-8 relative">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyber-blue to-cyber-purple flex items-center justify-center text-black mb-4">
            <LogIn size={24} />
          </div>
          <h2 className="text-2xl font-black uppercase tracking-wider text-white">
            Enter The Arena
          </h2>
          <p className="text-xs text-gray-400 mt-1 max-w-xs">
            Log in to save debates, cast permanent votes, and track your leaderboard score.
          </p>
        </div>

        <div className="space-y-6 relative">
          {/* Google Sign In */}
          <button
            onClick={handleGoogleLogin}
            className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl text-xs font-black uppercase bg-white text-black hover:bg-gray-100 transition-all duration-200 shadow-lg shadow-white/5"
          >
            <Globe size={16} />
            Continue with Google
          </button>

          {/* Divider */}
          <div className="flex items-center justify-between text-xs text-gray-500 font-mono tracking-widest uppercase">
            <span className="h-[1px] bg-white/10 flex-1" />
            <span className="px-4">OR</span>
            <span className="h-[1px] bg-white/10 flex-1" />
          </div>

          {/* Guest Mode Sign In Form */}
          <form onSubmit={handleGuestLogin} className="space-y-4">
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1.5 pl-1">
                Guest Gladiator Nickname
              </label>
              <div className="relative">
                <input
                  type="text"
                  maxLength={15}
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="e.g. CyberSamurai"
                  className="w-full bg-black/60 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-xs font-semibold text-white placeholder-gray-600 focus:outline-none focus:border-cyber-purple focus:ring-1 focus:ring-cyber-purple transition-all"
                />
                <User size={14} className="absolute left-3.5 top-3.5 text-gray-500" />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl text-xs font-bold uppercase border border-cyber-purple/40 bg-cyber-purple/10 text-cyber-purple hover:bg-cyber-purple/20 hover:border-cyber-purple transition-all duration-200"
            >
              Enter as Guest
            </button>
          </form>
        </div>

        {/* Security / System Footer badge */}
        <div className="mt-8 text-center text-[9px] font-mono text-gray-500 flex items-center justify-center gap-1.5 border-t border-white/5 pt-4">
          <ShieldCheck size={12} className="text-cyber-blue" />
          Secured with Google Cloud & Firebase Auth
        </div>
      </motion.div>
    </div>
  );
}
